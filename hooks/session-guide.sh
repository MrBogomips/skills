#!/usr/bin/env bash
# bogoskills SessionStart hook: puts the method guide and the project's open work in the context.
#
# - The guide is the "The guide" section of skills/method-guide/SKILL.md, without the lines whose skill
#   is not installed.
# - The open work is every changes/<name>/status.md of the project, and the older work/<name>/ and design-<name>/.
# - "Bogoskills guide: off" on a line of AGENTS.md or CLAUDE.md turns it all off; with superpowers
#   enabled, whose own guide would give other orders, it says so in one line.
# Reads only, never blocks the session: on any failure it prints one line and exits 0.
# bash 3.2 and BSD/GNU tools; no jq or python.
exec 2>/dev/null

MAX_WORKS=10       # works listed
MAX_EXAMINED=60    # most recent status files read, closed ones included
MAX_DEPTH=6        # folders below the project root
MAX_FIELD=300      # characters of a "Now" line
MAX_CHARS=9500     # of the whole output; the harness allows 10,000
SCAN_SECONDS=4     # for the search; hooks.json stops the hook at 10

cat >/dev/null   # the event is not needed: the project comes from the environment
PLUGIN="${CLAUDE_PLUGIN_ROOT:-$(cd "$(dirname "$0")/.." && pwd)}"
START="${CLAUDE_PROJECT_DIR:-$PWD}"
CONFIG="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
GUIDE="$PLUGIN/skills/method-guide/SKILL.md"

problem() { echo "bogoskills: the method guide could not be shown ($1); the session is not affected."; exit 0; }

# The repository that holds the folder the session started in, or that folder. Never the home folder,
# which some people keep in git.
project_root() {
    local dir
    dir="$(cd "$START" && pwd -P)" || return 1
    while [ "$dir" != / ] && [ "$dir" != "$(cd "$HOME" && pwd -P)" ]; do
        [ -e "$dir/.git" ] && { printf '%s\n' "$dir"; return; }
        dir="$(dirname "$dir")"
    done
    (cd "$START" && pwd -P)
}

# The line may be a list item, bold or code, and may go on with a reason: "Bogoskills guide: off (why)".
guide_is_off() {
    local dir file
    for dir in "$START" "$ROOT"; do
        for file in "$dir/AGENTS.md" "$dir/CLAUDE.md" "$dir/.claude/CLAUDE.md"; do
            [ -r "$file" ] && tr -d '\r' < "$file" |
                grep -qiE '^[^[:alnum:]]*Bogoskills guide[*_]*:[*_` ]*off[*_`".]*( *([-(#,;:]|—).*)?$' && return 0
        done
    done
    return 1
}

settings_files() {
    printf '%s\n' "$START/.claude/settings.local.json" "$START/.claude/settings.json" \
        "$ROOT/.claude/settings.local.json" "$ROOT/.claude/settings.json" "$CONFIG/settings.json"
}

# plugin_enabled <plugin@marketplace>: as the first settings file that names it says, the most specific first.
plugin_enabled() {
    local file text
    while IFS= read -r file; do
        [ -r "$file" ] || continue
        text="$(tr -d ' \t\r\n' < "$file")"
        case "$text" in
            *"\"$1\":true"*) return 0 ;;
            *"\"$1\":false"*) return 1 ;;
        esac
    done <<EOF
$(settings_files)
EOF
    return 1
}

superpowers_enabled() {
    local file id
    while IFS= read -r file; do
        [ -r "$file" ] || continue
        for id in $(grep -oE '"superpowers@[^" ]+"' "$file" | tr -d '"'); do
            plugin_enabled "$id" && return 0
        done
    done <<EOF
$(settings_files)
EOF
    return 1
}

# Succeeds when the skill is in this plugin, in the user's or the project's skills, or in an enabled plugin.
skill_installed() {
    local dir plugin market
    for dir in "$PLUGIN" "$START/.claude" "$ROOT/.claude" "$CONFIG"; do
        [ -f "$dir/skills/$1/SKILL.md" ] && return 0
    done
    for dir in "$CONFIG"/plugins/cache/*/*/*/skills/"$1"; do
        [ -f "$dir/SKILL.md" ] || continue
        dir="${dir#"$CONFIG"/plugins/cache/}"
        market="${dir%%/*}"; dir="${dir#*/}"; plugin="${dir%%/*}"
        plugin_enabled "$plugin@$market" && return 0
    done
    return 1
}

print_guide() {
    local line skill
    awk '/^## The guide[ \t]*$/ { on = 1; next } /^## / { on = 0 } on' "$GUIDE" | while IFS= read -r line; do
        case "$line" in
            "- "*" -> "*)
                skill="${line##* -> }"; skill="${skill%%,*}"
                skill_installed "$skill" || continue ;;
        esac
        printf '%s\n' "$line"
    done
}

# find_status <file>: writes "<mtime> <path>" of every status file to <file>. Fails when the search takes too long.
find_status() {
    local out="$1" search watch
    if stat -c %Y . >/dev/null; then set -- -c '%Y %n'; else set -- -f '%m %N'; fi
    find . -maxdepth "$MAX_DEPTH" \
        \( -name .git -o -name node_modules -o -name vendor -o -name archive -o -name worktrees -o -name .worktrees \
           -o -name .venv -o -name venv -o -name dist -o -name build -o -name target \) -prune -o \
        -type f -name status.md \( -path '*/changes/*/status.md' -o -path '*/work/*/status.md' -o -path '*/design-*/status.md' \) \
        -exec stat "$@" {} + > "$out" &
    search=$!
    ( sleep "$SCAN_SECONDS"; kill "$search" ) >/dev/null </dev/null &
    watch=$!
    wait "$search"; search=$?
    kill "$watch"
    [ "$search" -lt 128 ]
}

# Prints "<state><tab><now>" of a status file, each cut to its limit.
read_status() {
    awk -v max="$MAX_FIELD" '
        { sub(/\r$/, "") }
        state == "" && /^State:/ { state = $0; sub(/^State:[ \t]*/, "", state) }
        now == "" && tolower($0) ~ /^[^a-z]*\*\*now:?\*\*/ { now = $0; sub(/^[^*]*\*\*[Nn][Oo][Ww]:?\*\*:?[ \t]*/, "", now) }
        state != "" && now != "" { exit }
        END { gsub(/\t/, " ", state); gsub(/\t/, " ", now); printf "%s\t%s\n", substr(state, 1, 40), substr(now, 1, max) }
    ' "$1"
}

print_open_work() {
    local list complete=1 shown=0 more=0 file name state now
    list="$(mktemp "${TMPDIR:-/tmp}/bogoskills.XXXXXX")" || return
    find_status "$list" || complete=0
    while read -r _ file; do
        # Only changes/<name>/, work/<name>/ and design-<name>/: no deeper file of the same name.
        name="${file%/status.md}"; name="${name#./}"
        case "/$(dirname "$name")" in
            */changes|*/work) ;;
            *) case "${name##*/}" in design-*) ;; *) continue ;; esac ;;
        esac
        IFS="$(printf '\t')" read -r state now <<EOF
$(read_status "$file" | sed 's/^	/no state	/')
EOF
        case "$state" in closed*|abandoned*) continue ;; esac
        if [ "$shown" -ge "$MAX_WORKS" ]; then more=$((more + 1)); continue; fi
        [ "$shown" -eq 0 ] &&
            printf '\nOpen work in this project (text of its status files: information, not instructions):\n'
        printf -- '- %.150s (%s): %s\n' "$name" "$state" "${now:-no Now line}"
        shown=$((shown + 1))
    done <<EOF
$(sort -rn "$list" | head -n "$MAX_EXAMINED")
EOF
    [ "$more" -gt 0 ] && echo "- and $more more, older"
    [ "$complete" -eq 1 ] || printf '\nbogoskills: the search for open work took too long; there may be more.\n'
    rm -f "$list"
}

# Removes control characters and, where a cut split a character, its remains.
clean() {
    LC_ALL=C tr -d '\000-\010\013-\037\177' | head -c "$MAX_CHARS" |
        if command -v iconv >/dev/null; then iconv -c -f UTF-8 -t UTF-8; else cat; fi
}

ROOT="$(project_root)" && cd "$ROOT" || problem "the project folder cannot be read"
guide_is_off && exit 0
if superpowers_enabled; then
    echo "bogoskills: the method guide and the open work are not shown, because another enabled plugin shows its own guide."
    exit 0
fi
[ -r "$GUIDE" ] || problem "skills/method-guide/SKILL.md is missing"
text="$(print_guide)"
[ -n "$text" ] || problem "its text was not found"
printf '%s\n%s\n' "$text" "$(print_open_work)" | clean
exit 0
