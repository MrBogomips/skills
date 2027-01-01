#!/usr/bin/env bash
# Tests of the bogoskills SessionStart hook (plugins/bogoskills/hooks/session-guide.sh) on small projects written to a
# temporary folder. Requires jq; bash 3.2 compatible.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HOOK="$ROOT/plugins/bogoskills/hooks/session-guide.sh"
WORK="$(mktemp -d)" || exit 1
trap 'rm -rf "${WORK:?}"' EXIT
FAILED=0
MAX_GUIDE=2500
MAX_OUTPUT=10000

pass() { echo "PASS: $1"; }
fail() { echo "FAIL: $1"; FAILED=1; }
# has <label> <text>, hasnt <label> <text>: on the output of the last run, OUT.
has()   { case "$OUT" in *"$2"*) pass "$1" ;; *) fail "$1: '$2' not in: $OUT" ;; esac; }
hasnt() { case "$OUT" in *"$2"*) fail "$1: '$2' in: $OUT" ;; *) pass "$1" ;; esac; }
check() { if [ "$2" "$3" "$4" ]; then pass "$1"; else fail "$1 ($2 $3 $4)"; fi; }

# project <name>: an empty project and an empty user configuration; sets P and C.
project() { P="$WORK/$1/project"; C="$WORK/$1/config"; mkdir -p "$P" "$C"; }
# run [plugin-root]: sets OUT and RC.
run() {
    OUT="$(echo '{"source":"startup"}' | CLAUDE_PROJECT_DIR="$P" CLAUDE_CONFIG_DIR="$C" CLAUDE_PLUGIN_ROOT="${1:-$ROOT/plugins/bogoskills}" /bin/bash "$HOOK")"
    RC=$?
}
# work <folder> <state> <now> <yyyymmddhhmm>
work() {
    mkdir -p "$P/$1"
    printf '# Title\nState: %s\n**Now**: %s\nRead: overview.md\n' "$2" "$3" > "$P/$1/status.md"
    touch -t "$4" "$P/$1/status.md"
}
# off <label> <file> <line>: the line turns the guide off. on: it does not.
off() { mkdir -p "$(dirname "$P/$2")"; printf '# Rules\n\n%s\n' "$3" > "$P/$2"; run; check "$1" "$OUT" = ""; rm "$P/$2"; }
on() { printf '# Rules\n\n%s\n' "$3" > "$P/$2"; run; has "$1" "How work is done here."; rm "$P/$2"; }
# skill <folder>: an installed skill.
skill() { mkdir -p "$1"; touch "$1/SKILL.md"; }

project plain; run
has "shows the guide" "How work is done here."
has "keeps the lines of its own skills" "-> work-plan"
has "shows domain-research" "-> domain-research, before the design"
has "shows feasibility-trial" "-> feasibility-trial"
has "shows root-cause" "-> root-cause, before any fix"
hasnt "drops the lines of skills not installed" "ui-mockup"
hasnt "says nothing of open work when there is none" "Open work in"
check "exits 0" "$RC" -eq 0

# With every skill it names installed, the hook prints the whole guide of the method-guide skill.
project full; guide="$(awk '/^## The guide/ { on = 1; next } /^## / { on = 0 } on' "$ROOT/plugins/bogoskills/skills/method-guide/SKILL.md")"
for name in $(printf '%s\n' "$guide" | sed -n 's/^- .* -> \([a-z-]*\).*/\1/p'); do skill "$C/skills/$name"; done; run
check "the text is the one of the method-guide skill" "$OUT" = "$guide"
size="$(awk '/^## The guide/ { on = 1; next } /^## / { on = 0 } on' "$ROOT/plugins/bogoskills/skills/method-guide/SKILL.md" | wc -c | tr -d ' ')"
check "the guide has a text" "$size" -gt 1000
check "the guide is under $MAX_GUIDE characters" "$size" -lt "$MAX_GUIDE"

project skills
skill "$C/skills/ui-prototype"; skill "$C/plugins/cache/m/on/1.0.0/skills/ui-mockup"
echo '{ "enabledPlugins": { "on@m": true } }' > "$C/settings.json"; run
has "keeps a skill of the user" "-> ui-prototype"
has "keeps a skill of an enabled plugin" "-> ui-mockup"
project local; skill "$P/.claude/skills/ui-mockup"; run
has "keeps a skill of the project" "-> ui-mockup"
project disabled; skill "$C/plugins/cache/m/off/1.0.0/skills/ui-mockup"
echo '{ "enabledPlugins": { "off@m": false } }' > "$C/settings.json"; run
hasnt "drops a skill of a disabled plugin" "-> ui-mockup"

project off; work work/a "in progress" "x" 202601010000
off "a line of AGENTS.md turns it all off" AGENTS.md 'Bogoskills guide: off'
off "a line of CLAUDE.md does too" CLAUDE.md 'bogoskills guide: OFF'
off "and one of .claude/CLAUDE.md" .claude/CLAUDE.md '- Bogoskills guide: off'
off "as a bold list item with a reason" AGENTS.md '- **Bogoskills guide:** off (we use OpenSpec)'
on "a sentence about the line does not" AGENTS.md 'Write `Bogoskills guide: off` to turn it off.'
on "nor does another value" AGENTS.md 'Bogoskills guide: offered at the start'
mkdir -p "$P/.git" "$P/packages/web"; printf 'Bogoskills guide: off\n' > "$P/AGENTS.md"
top="$P"; P="$top/packages/web"; run; check "the line of the repository holds in its subfolders" "$OUT" = ""
rm "$top/AGENTS.md"; run; has "a session in a subfolder sees the work of the repository" "- work/a (in progress): x"

project super; echo '{"enabledPlugins":{"superpowers@official":true}}' > "$C/settings.json"; run
has "steps back when superpowers is on" "another enabled plugin shows its own guide"
hasnt "and shows no guide" "How work is done here."
check "and says so in one line" "$(printf '%s\n' "$OUT" | wc -l | tr -d ' ')" -eq 1
mkdir -p "$P/.claude"; echo '{"enabledPlugins":{"superpowers@official":false}}' > "$P/.claude/settings.local.json"; run
has "a project that turns superpowers off gets the guide" "How work is done here."
rm "$P/.claude/settings.local.json"; echo '{"enabledPlugins":{"superpowers@official":false}}' > "$P/.claude/settings.json"; run
has "also in its shared settings" "How work is done here."
echo '{"enabledPlugins":{"superpowers@other":false}}' > "$P/.claude/settings.json"; run
has "superpowers of another marketplace is another plugin" "another enabled plugin shows its own guide"

project works
work drafts/changes/seeds "in progress" "task 1.2; next: 1.3" 202601030000
work changes/labels "in design" "scope of the labels" 202601021200
work work/scanner "approved" "the plan; next: task 1.1" 202601020000
work work/done-one "closed" "nothing" 202601040000
work work/dropped "abandoned: too costly" "nothing" 202601040000
work work/archive/2026-01-old "in progress" "old" 202601040000
work changes/archive/2026-02-older "in progress" "older" 202601040000
work changes/closed-one "closed" "nothing" 202601040000
work changes/labels/notes "in progress" "deeper" 202601040000
work "work/with space" "in design" "scope" 202601010000
mkdir -p "$P/design-market" "$P/src/network"
printf '# Market\n\n**Now:** component stalls\n' > "$P/design-market/status.md"
touch -t 202512010000 "$P/design-market/status.md"; echo "State: no" > "$P/src/network/status.md"
work work/seeds/notes "in progress" "deeper" 202601040000
for d in node_modules/x vendor/y .claude/worktrees/z; do work "$d/work/copy" "in progress" "copy" 202601040000; done
work a/b/c/work/deep "in progress" "five folders down" 202511010000; run
has "lists a work folder with its state and Now line" "- drafts/changes/seeds (in progress): task 1.2; next: 1.3"
has "lists one in the root" "- changes/labels (in design): scope of the labels"
has "lists an older work folder" "- work/scanner (approved): the plan; next: task 1.1"
has "lists a folder whose name has a space" "- work/with space (in design): scope"
has "lists an older design folder" "- design-market (no state): component stalls"
hasnt "leaves out closed work" "done-one"
hasnt "in changes/ too" "closed-one"
hasnt "leaves out abandoned work" "dropped"
hasnt "leaves out the archive" "2026-01-old"
hasnt "and the one of changes/" "2026-02-older"
hasnt "leaves out other status files" "network"
hasnt "leaves out files deeper in a work folder" "deeper"
hasnt "leaves out dependencies and worktrees" "copy"
has "looks five folders down" "- a/b/c/work/deep (in progress)"
order="$(printf '%s\n' "$OUT" | grep -oE '(seeds|labels|scanner|space|market|deep) \(' | tr -d ' (\n')"
check "lists the most recent first" "$order" = "seedslabelsscannerspacemarketdeep"

# The place of the project says nothing about its work.
project placed; P="$P/work/build"; mkdir -p "$P"; echo "State: x" > "$P/status.md"; work work/a "in progress" "x" 202601010000; run
has "a project in a folder named build is searched" "- work/a (in progress): x"
hasnt "its own status.md is no work" "no Now line"
ln -s "$P" "$WORK/link"; P="$WORK/link"; run
has "a project behind a symbolic link is searched" "- work/a (in progress): x"

project hostile; work work/a "$(printf 'y%.0s' $(seq 1 12000))" "x" 202601020000
work work/b "in progress" "$(printf 'red \033[31m')" 202601010000; run
has "a long state does not push out the other work" "- work/b (in progress): red"
hasnt "control characters are removed" "$(printf '\033')"
has "the list is marked as information" "not instructions"

project many; long="$(printf 'x%.0s' $(seq 1 3000))"
for i in 01 02 03 04 05 06 07 08 09 10 11 12 13; do work "work/w$i" "in progress" "$long" "2026010100$i"; done; run
check "lists ten works at most" "$(printf '%s\n' "$OUT" | grep -c '^- work/w')" -eq 10
has "and says how many more" "and 3 more"
check "stays under $MAX_OUTPUT characters" "${#OUT}" -lt "$MAX_OUTPUT"
for i in $(seq 1 600); do work "work/old$i" "closed" "x" 202501010000; done
began=$SECONDS; run; check "600 closed works take under 5 seconds" "$((SECONDS - began))" -lt 5

project broken; mkdir -p "$WORK/empty"; run "$WORK/empty"
has "says in one line that the guide is missing" "could not be shown"
check "and lets the session start" "$RC" -eq 0

config="$ROOT/plugins/bogoskills/hooks/hooks.json"
check "hooks.json runs it at startup, after /clear and after a compaction" \
    "$(jq -r '.hooks.SessionStart[0].matcher' "$config")" = "startup|clear|compact"
check "hooks.json names the script" "$(jq -r '.hooks.SessionStart[0].hooks[0].command' "$config")" = \
    'bash "${CLAUDE_PLUGIN_ROOT}/hooks/session-guide.sh"'

if [ "$FAILED" -eq 0 ]; then echo "session guide: all cases passed"; fi
exit "$FAILED"
