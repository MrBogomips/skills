#!/usr/bin/env bash
# Tests of the bogoskills SessionStart hook (hooks/session-guide.sh) on small projects written to a
# temporary folder. bash 3.2 compatible.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HOOK="$ROOT/hooks/session-guide.sh"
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
    OUT="$(echo '{"source":"startup"}' | CLAUDE_PROJECT_DIR="$P" CLAUDE_CONFIG_DIR="$C" CLAUDE_PLUGIN_ROOT="${1:-$ROOT}" /bin/bash "$HOOK")"
    RC=$?
}
# work <folder> <state> <now> <yyyymmddhhmm>
work() {
    mkdir -p "$P/$1"
    printf '# Title\nState: %s\n**Now**: %s\nRead: overview.md\n' "$2" "$3" > "$P/$1/status.md"
    touch -t "$4" "$P/$1/status.md"
}
# skill <folder>: an installed skill.
skill() { mkdir -p "$1"; touch "$1/SKILL.md"; }

project plain; run
has "shows the guide" "How work is done here."
has "keeps the lines of its own skills" "-> work-plan"
hasnt "drops the lines of skills not installed" "ui-mockup"
hasnt "says nothing of open work when there is none" "Open work in"
check "exits 0" "$RC" -eq 0

# The hook prints the text of the method-guide skill: every line of its output is in the skill.
missing="$(printf '%s\n' "$OUT" | grep -v '^$' | grep -vxFf "$ROOT/skills/method-guide/SKILL.md")"
check "the text is the one of the method-guide skill" "$missing" = ""
size="$(awk '/^## The guide/ { on = 1; next } /^## / { on = 0 } on' "$ROOT/skills/method-guide/SKILL.md" | wc -c | tr -d ' ')"
check "the guide has a text" "$size" -gt 1000
check "the guide is under $MAX_GUIDE characters" "$size" -lt "$MAX_GUIDE"

project skills
skill "$C/skills/ui-prototype"; skill "$P/.claude/skills/ui-mockup"
skill "$C/plugins/cache/m/on/1.0.0/skills/root-cause"; skill "$C/plugins/cache/m/off/1.0.0/skills/domain-research"
echo '{ "enabledPlugins": { "on@m": true, "off@m": false } }' > "$C/settings.json"; run
has "keeps a skill of the user" "-> ui-prototype"
has "keeps a skill of the project" "-> ui-mockup"
has "keeps a skill of an enabled plugin" "-> root-cause"
hasnt "drops a skill of a disabled plugin" "-> domain-research"

project off; printf '# Rules\n\n- Bogoskills guide: off\n' > "$P/AGENTS.md"; work work/a "in progress" "x" 202601010000; run
check "a project turns it off" "$OUT" = ""
printf 'Write `Bogoskills guide: off` to turn it off.\n' > "$P/AGENTS.md"; run
has "a sentence about the line does not turn it off" "How work is done here."

project super; echo '{"enabledPlugins":{"superpowers@official":true}}' > "$C/settings.json"; run
has "steps back when superpowers is on" "superpowers is enabled"
hasnt "and shows no guide" "How work is done here."
check "and says so in one line" "$(printf '%s\n' "$OUT" | wc -l | tr -d ' ')" -eq 1
mkdir -p "$P/.claude"; echo '{"enabledPlugins":{"superpowers@official":false}}' > "$P/.claude/settings.local.json"; run
has "a project that turns superpowers off gets the guide" "How work is done here."

project works
work drafts/work/seeds "in progress" "task 1.2; next: 1.3" 202601030000
work work/scanner "approved" "the plan; next: task 1.1" 202601020000
work work/done-one "closed" "nothing" 202601040000
work work/dropped "abandoned: too costly" "nothing" 202601040000
work work/archive/2026-01-old "in progress" "old" 202601040000
work "work/with space" "in design" "scope" 202601010000
mkdir -p "$P/design-market" "$P/src/network"
printf '# Market\n\n**Now:** component stalls\n' > "$P/design-market/status.md"
touch -t 202512010000 "$P/design-market/status.md"; echo "State: no" > "$P/src/network/status.md"; run
has "lists a work folder with its state and Now line" "- drafts/work/seeds (in progress): task 1.2; next: 1.3"
has "lists a folder whose name has a space" "- work/with space (in design): scope"
has "lists an older design folder" "- design-market (no state): component stalls"
hasnt "leaves out closed work" "done-one"
hasnt "leaves out abandoned work" "dropped"
hasnt "leaves out the archive" "2026-01-old"
hasnt "leaves out other status files" "network"
order="$(printf '%s\n' "$OUT" | grep -oE '(seeds|scanner|space|market) \(' | tr -d ' (\n')"
check "lists the most recent first" "$order" = "seedsscannerspacemarket"

project many; long="$(printf 'x%.0s' $(seq 1 3000))"
for i in 01 02 03 04 05 06 07 08 09 10 11 12 13; do work "work/w$i" "in progress" "$long" "2026010100$i"; done; run
check "lists ten works at most" "$(printf '%s\n' "$OUT" | grep -c '^- work/w')" -eq 10
has "and says how many more" "and 3 more"
check "stays under $MAX_OUTPUT characters" "${#OUT}" -lt "$MAX_OUTPUT"

project broken; mkdir -p "$WORK/empty"; run "$WORK/empty"
has "says in one line that the guide is missing" "could not be shown"
check "and lets the session start" "$RC" -eq 0

if [ "$FAILED" -eq 0 ]; then echo "session guide: all cases passed"; fi
exit "$FAILED"
