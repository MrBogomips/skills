#!/usr/bin/env bash
# bogoskills SessionStart hook: puts the method guide and the project's open work in the context.
#
# - The guide is the "The guide" section of skills/method-guide/SKILL.md, without the lines whose skill
#   is not installed.
# - The open work is every work/<name>/status.md and older design-<name>/status.md of the project.
# - "Bogoskills guide: off" on a line of AGENTS.md or CLAUDE.md turns it all off; with superpowers
#   enabled, whose own guide would give other orders, it says so in one line.
# Reads only, never blocks the session: on any failure it prints one line and exits 0.
# bash 3.2 and BSD/GNU tools; no jq or python.
exec 2>/dev/null

MAX_WORKS=10 MAX_DEPTH=6 MAX_LINE=300 MAX_CHARS=9500

cat >/dev/null   # the event is not needed: the project comes from the environment
HERE="$(cd "$(dirname "$0")/.." && pwd)"
PLUGIN="${CLAUDE_PLUGIN_ROOT:-$HERE}"
PROJECT="${CLAUDE_PROJECT_DIR:-$PWD}"
CONFIG="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
GUIDE="$PLUGIN/skills/method-guide/SKILL.md"

problem() { echo "bogoskills: the method guide could not be shown ($1); the session is not affected."; exit 0; }

guide_is_off() {
    local file
    for file in "$PROJECT/AGENTS.md" "$PROJECT/CLAUDE.md" "$PROJECT/.claude/CLAUDE.md"; do
        [ -r "$file" ] && grep -qiE '^[^[:alnum:]]*Bogoskills guide: *off[^[:alnum:]]*$' "$file" && return 0
    done
    return 1
}

# plugin_state <regex of the plugin id>: prints true or false from the first settings file that names
# it, the most specific first; nothing when none does.
plugin_state() {
    local file found
    for file in "$PROJECT/.claude/settings.local.json" "$PROJECT/.claude/settings.json" "$CONFIG/settings.json"; do
        [ -r "$file" ] || continue
        found="$(tr -d ' \t\r\n' < "$file" | grep -oE "\"$1\":(true|false)" | sed 's/.*://' | sort -r | head -n 1)"
        [ -n "$found" ] && { echo "$found"; return; }
    done
}

# Succeeds when the skill is in this plugin, in the user's or the project's skills, or in an enabled plugin.
skill_installed() {
    local dir plugin market
    for dir in "$PLUGIN" "$PROJECT/.claude" "$CONFIG"; do
        [ -f "$dir/skills/$1/SKILL.md" ] && return 0
    done
    for dir in "$CONFIG"/plugins/cache/*/*/*/skills/"$1"; do
        [ -f "$dir/SKILL.md" ] || continue
        dir="${dir#"$CONFIG"/plugins/cache/}"
        market="${dir%%/*}"; dir="${dir#*/}"; plugin="${dir%%/*}"
        [ "$(plugin_state "$plugin@$market")" = true ] && return 0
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

# Prints "<mtime> <path>" of every status file, the most recent first.
status_files() {
    local file stamp
    find "$PROJECT" -maxdepth "$MAX_DEPTH" \
        \( -name .git -o -name node_modules -o -name archive -o -name .venv -o -name dist -o -name build \) -prune -o \
        -type f -name status.md \( -path '*/work/*/status.md' -o -path '*/design-*/status.md' \) -print |
    while IFS= read -r file; do
        case "$(dirname "$(dirname "$file")")/" in
            */work/) ;;
            *) case "$(basename "$(dirname "$file")")" in design-*) ;; *) continue ;; esac ;;
        esac
        # GNU first: BSD stat fails on -c, while GNU stat reads -f as another option.
        stamp="$(stat -c %Y "$file" || stat -f %m "$file")"
        printf '%s %s\n' "$stamp" "$file"
    done | sort -rn
}

print_open_work() {
    local shown=0 more=0 file state now name
    while read -r _ file; do
        [ -n "$file" ] || continue
        state="$(sed -n 's/^State: *//p' "$file" | head -n 1 | tr -d '\r')"
        case "$state" in closed*|abandoned*) continue ;; esac
        if [ "$shown" -ge "$MAX_WORKS" ]; then more=$((more + 1)); continue; fi
        now="$(grep -m 1 -iE '\*\*Now:?\*\*' "$file" | sed -E 's/^.*\*\*[Nn]ow:?\*\*:? *//' | tr -d '\r' | cut -c "1-$MAX_LINE")"
        name="${file#"$PROJECT"/}"
        [ "$shown" -eq 0 ] && printf '\nOpen work in this project:\n'
        printf -- '- %s (%s): %s\n' "${name%/status.md}" "${state:-no state}" "${now:-no Now line}"
        shown=$((shown + 1))
    done <<EOF
$(status_files)
EOF
    if [ "$more" -gt 0 ]; then echo "- and $more more, older"; fi
}

guide_is_off && exit 0
if [ "$(plugin_state 'superpowers@[^"]*')" = true ]; then
    echo "bogoskills: the method guide is not shown because superpowers is enabled and has its own."
    exit 0
fi
[ -r "$GUIDE" ] || problem "skills/method-guide/SKILL.md is missing"
text="$(print_guide)"
[ -n "$text" ] || problem "its text was not found"
printf '%s\n%s\n' "$text" "$(print_open_work)" | head -c "$MAX_CHARS"
exit 0
