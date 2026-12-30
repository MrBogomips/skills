#!/usr/bin/env bash
# Structural validation: .claude-plugin/plugin.json describes the root plugin that ships
# every skill under skills/; each top-level folder with its own .claude-plugin/plugin.json
# is a separate plugin named after its folder; every skill has Agent Skills-compliant
# frontmatter. Catches what `claude plugin validate --strict` does not: a skill directory
# without a SKILL.md, frontmatter names that differ from their directory, a `skills` field
# that would stop Claude Code from loading all of a plugin's skills/, a plugin folder whose
# name differs from its plugin, a stray marketplace.json. In a repository that keeps
# tests/scenarios/, also a skill with no recorded value-gate outcome (rule V1). Also a root skill
# that needs the plugin's own files or settings without the mark that keeps it out of the `skills`
# CLI (metadata.internal: true), or that carries the mark without needing them. Also the
# "Related skills" sections of the skill READMEs: links resolve, Alternative and Pairs with are
# reciprocal, and workflows of the repository README and their skills point at each other.
#
# Usage: bash tests/validate.sh [repo-root]    (requires jq; bash 3.2 compatible)
set -euo pipefail

ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
MANIFEST="$ROOT/.claude-plugin/plugin.json"
RESERVED_PREFIX_RE='^(claude|anthropic|anthropics|cc-plugin)-'
NAME_RE='^[a-z0-9]+(-[a-z0-9]+)*$'
SEMVER_RE='^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$'
MAX_NAME=64
MAX_DESCRIPTION=1024
SCENARIOS="$ROOT/tests/scenarios"
GATE_PENDING="$SCENARIOS/gate-pending.txt"
GATE_OUTCOME_RE='(outcome|value gate): *(go|reshape)'
PLUGIN_FILES_RE='CLAUDE_PLUGIN_(ROOT|DATA|OPTION_)|\$[{]user_config[.]'
STANDALONE_RE='^\*\*Standalone skills: yes\.\*\*'
ERRORS=0
TAB="$(printf '\t')"

error() { echo "ERROR: $*"; ERRORS=$((ERRORS + 1)); }
fatal() { echo "ERROR: $*"; exit 1; }

# Prints a top-level scalar from SKILL.md frontmatter; folded/literal blocks are joined.
frontmatter_value() {
    local key="$1" file="$2"
    awk -v key="$key" -v q="'" '
        NR == 1 { if ($0 != "---") exit; next }
        /^---[ \t]*$/ { exit }
        block && /^[ \t]/ { line = $0; sub(/^[ \t]+/, "", line); out = out (out == "" ? "" : " ") line; next }
        block { exit }
        index($0, key ":") == 1 {
            v = substr($0, length(key) + 2); sub(/^[ \t]+/, "", v); sub(/[ \t]+$/, "", v)
            if (v ~ /^[>|][-+]?$/) { block = 1; next }
            gsub("^[\"" q "]|[\"" q "]$", "", v); print v; exit
        }
        END { if (block) print out }
    ' "$file"
}

check_skill() {
    local dir="$1" rel="$2" file="$1/SKILL.md" name description
    if [[ ! -f "$file" ]]; then error "MISSING $rel/SKILL.md"; return; fi
    if [[ "$(head -1 "$file")" != "---" ]]; then error "$rel/SKILL.md: no YAML frontmatter"; return; fi

    name="$(frontmatter_value name "$file")"
    description="$(frontmatter_value description "$file")"

    if [[ -z "$name" ]]; then
        error "$rel/SKILL.md: frontmatter name missing"
    elif [[ "$name" != "$(basename "$dir")" ]]; then
        error "NAME MISMATCH $rel/SKILL.md: name '$name' differs from directory '$(basename "$dir")'"
    fi
    if [[ -n "$name" ]] && { ! [[ "$name" =~ $NAME_RE ]] || [[ ${#name} -gt $MAX_NAME ]]; }; then
        error "$rel/SKILL.md: name '$name' must be lowercase letters, digits and single hyphens, max $MAX_NAME"
    fi
    if [[ -z "$description" ]]; then
        error "$rel/SKILL.md: frontmatter description missing"
    elif [[ ${#description} -gt $MAX_DESCRIPTION ]]; then
        error "$rel/SKILL.md: description is ${#description} characters (max $MAX_DESCRIPTION)"
    fi
}

# Succeeds when the SKILL.md frontmatter has `internal: true` under `metadata:`.
is_plugin_only() {
    awk '
        NR == 1 { if ($0 != "---") exit; next }
        /^---[ \t]*$/ { exit }
        /^[^ \t]/ { inside = ($0 ~ /^metadata:/) }
        /^[ \t]*#/ { next }
        inside && /(^|[ \t{,])internal:[ \t]*["\047]?true(["\047 \t,}]|$)/ { found = 1; exit }
        END { exit !found }
    ' "$1"
}

# check_channel <dir> <rel>: a skill that installs alone, or sits beside skills that do, reads the plugin's folder or settings if and only if it
# is marked plugin-only, because the `skills` CLI installs the skill's folder alone.
check_channel() {
    local dir="$1" rel="$2" uses=0 marked=0
    [[ -f "$dir/SKILL.md" ]] || return 0
    if grep -rqE --exclude='README.md' --exclude-dir='__pycache__' "$PLUGIN_FILES_RE" "$dir"; then uses=1; fi
    if is_plugin_only "$dir/SKILL.md"; then marked=1; fi
    if [[ $uses -eq 1 && $marked -eq 0 ]]; then
        error "PLUGIN FILES $rel: it reads the plugin's folder or settings, so mark it with metadata.internal: true"
    elif [[ $uses -eq 0 && $marked -eq 1 ]]; then
        error "NEEDLESS MARK $rel: it needs nothing from the plugin, so remove metadata.internal and let it install alone"
    fi
}

# check_gate <skill-name> <rel>: the skill's baseline.md records a value-gate outcome, unless
# the skill is listed in gate-pending.txt (skills older than the check). Skipped in a
# repository without tests/scenarios/.
check_gate() {
    local name="$1" rel="$2" baseline="$SCENARIOS/$1/baseline.md" pending=0 recorded=0
    [[ -d "$SCENARIOS" ]] || return 0
    if [[ -f "$GATE_PENDING" ]] && grep -qx "$name" "$GATE_PENDING"; then pending=1; fi
    if [[ -f "$baseline" ]] && grep -qiE "$GATE_OUTCOME_RE" "$baseline"; then recorded=1; fi
    if [[ $recorded -eq 1 && $pending -eq 1 ]]; then
        error "STALE EXEMPTION $name: remove it from tests/scenarios/gate-pending.txt, its outcome is recorded"
    elif [[ $recorded -eq 0 && $pending -eq 0 ]]; then
        error "NO GATE OUTCOME $rel: record 'Outcome: go' or 'Outcome: reshape' in tests/scenarios/$name/baseline.md"
    fi
}

# check_plugin <manifest> <label> [expected-name]: prints name@version on success.
check_plugin() {
    local manifest="$1" label="$2" expected="${3:-}" name version
    if ! jq empty "$manifest" 2>/dev/null; then error "$label: not valid JSON"; return; fi
    if ! jq -e 'type == "object"' "$manifest" >/dev/null; then error "$label: must be a JSON object"; return; fi
    name="$(jq -r '.name // empty' "$manifest")"
    version="$(jq -r '.version // empty' "$manifest")"
    LAST_PLUGIN="$name@$version"

    if [[ -z "$name" ]]; then
        error "$label: name missing"
    elif ! [[ "$name" =~ $NAME_RE ]]; then
        error "$label: name '$name' must be lowercase letters, digits and single hyphens"
    elif [[ "$name" =~ $RESERVED_PREFIX_RE ]]; then
        error "$label: name '$name' starts with a reserved prefix (claude-, anthropic-, anthropics-, cc-plugin-)"
    elif [[ -n "$expected" && "$name" != "$expected" ]]; then
        error "PLUGIN NAME MISMATCH $label: name '$name' differs from folder '$expected'"
    fi
    if ! [[ "$version" =~ $SEMVER_RE ]]; then error "$label: version '$version' is not semver"; fi
    if [[ -z "$(jq -r '.description // empty' "$manifest")" ]]; then error "$label: description missing"; fi
    if jq -e 'has("skills")' "$manifest" >/dev/null; then
        error "$label: remove the skills field, so Claude Code loads every skill under skills/"
    fi
    if [[ -e "$(dirname "$manifest")/marketplace.json" ]]; then
        error "STRAY marketplace.json next to $label: the marketplace lives in its own repository"
    fi
}

# check_skills <plugin-dir> <rel-prefix>: sets COUNT to the number of skill folders.
check_skills() {
    local base="$1" prefix="$2" d
    COUNT=0
    for d in "$base"/skills/*/; do
        [[ -d "$d" ]] || continue
        d="${d%/}"
        check_skill "$d" "$prefix/skills/$(basename "$d")"
        check_gate "$(basename "$d")" "$prefix/skills/$(basename "$d")"
        COUNT=$((COUNT + 1))
    done
}

command -v jq >/dev/null 2>&1 || fatal "jq is required (brew install jq / apt-get install jq)"
ROOT="$(cd "$ROOT" 2>/dev/null && pwd)" || fatal "not a directory: ${1:-}"
MANIFEST="$ROOT/.claude-plugin/plugin.json"
SCENARIOS="$ROOT/tests/scenarios"
GATE_PENDING="$SCENARIOS/gate-pending.txt"
[[ -f "$MANIFEST" ]] || fatal "missing $MANIFEST"
jq empty "$MANIFEST" 2>/dev/null || fatal "plugin.json is not valid JSON"

check_plugin "$MANIFEST" "plugin.json"
ROOT_PLUGIN="$LAST_PLUGIN"
check_skills "$ROOT" "."
SUMMARY="OK: $COUNT skill(s) in plugin $ROOT_PLUGIN"
for d in "$ROOT"/skills/*/; do
    [[ -d "$d" ]] && check_channel "${d%/}" "./skills/$(basename "$d")"
done

# Top-level plugin folders: <folder>/.claude-plugin/plugin.json, named after the folder.
for m in "$ROOT"/*/.claude-plugin/plugin.json; do
    [[ -f "$m" ]] || continue
    dir="$(dirname "$(dirname "$m")")"
    folder="$(basename "$dir")"
    check_plugin "$m" "$folder/.claude-plugin/plugin.json" "$folder"
    check_skills "$dir" "./$folder"
    if [[ -f "$dir/README.md" ]] && grep -qE "$STANDALONE_RE" "$dir/README.md"; then
        for d in "$dir"/skills/*/; do
            [[ -d "$d" ]] && check_channel "${d%/}" "./$folder/skills/$(basename "$d")"
        done
    fi
    SUMMARY="$SUMMARY; plugin $LAST_PLUGIN with $COUNT skill(s)"
done

# --- Related skills and workflows ---------------------------------------------
# A skill README may end with a "## Related skills" list whose lines start with
# "- **Alternative**:", "- **Pairs with**:" or "- **Workflow**:" and whose first link is the target:
# another skill's README, or a workflow (an H3 under "## Workflows" of the repository README).
# Alternative and Pairs with are reciprocal; a workflow and the skills it lists point at each other.

# Prints "label<TAB>target" for each line of the Related skills section of a README.
related_lines() {
    awk '
        /^## / { inside = ($0 ~ /^## Related skills[ \t]*$/); next }
        inside && /^- \*\*[^*]+\*\*:/ {
            label = $0; sub(/^- \*\*/, "", label); sub(/\*\*:.*$/, "", label)
            target = ""
            if (match($0, /\]\([^) ]+\)/)) target = substr($0, RSTART + 2, RLENGTH - 3)
            print label "\t" target
        }
    ' "$1"
}

# GitHub anchor of a heading: lowercase, punctuation dropped, spaces to hyphens.
anchor_of() {
    printf '%s' "$1" | tr 'A-Z' 'a-z' | sed -e 's/`//g' -e 's/[^a-z0-9 _-]//g' -e 's/ /-/g'
}

# Prints "anchor<TAB>skill" for every skill README linked in a workflow of the repository README.
workflow_members() {
    awk '
        /^## / { inside = ($0 ~ /^## Workflows[ \t]*$/); title = ""; next }
        inside && /^### / { title = substr($0, 5); next }
        inside && title != "" {
            line = $0
            while (match(line, /\]\([^) ]+\/README\.md\)/)) {
                path = substr(line, RSTART + 2, RLENGTH - 3)
                n = split(path, parts, "/")
                print title "\t" parts[n - 1]
                line = substr(line, RSTART + RLENGTH)
            }
        }
    ' "$1" | while IFS="$TAB" read -r title skill; do
        printf '%s\t%s\n' "$(anchor_of "$title")" "$skill"
    done
}

check_relations() {
    local rels members readme skill dir label target path resolved other anchor
    rels="$(mktemp)"; members="$(mktemp)"
    [[ -f "$ROOT/README.md" ]] && workflow_members "$ROOT/README.md" | sort -u > "$members"
    for readme in "$ROOT"/skills/*/README.md "$ROOT"/*/skills/*/README.md; do
        [[ -f "$readme" ]] || continue
        dir="$(dirname "$readme")"; skill="$(basename "$dir")"
        while IFS="$TAB" read -r label target; do
            [[ -n "$label" ]] || continue
            path="${target%%#*}"; anchor=""
            [[ "$target" == *"#"* ]] && anchor="${target#*#}"
            case "$label" in
                Alternative|"Pairs with")
                    resolved="$(cd "$dir/$(dirname "$path")" 2>/dev/null && pwd)/$(basename "$path")"
                    if [[ -z "$path" || "$(basename "$path")" != README.md || ! -f "$resolved" ]]; then
                        error "BROKEN RELATION $skill: $label link '$target' is not another skill's README"
                        continue
                    fi
                    other="$(basename "$(dirname "$resolved")")"
                    printf '%s\t%s\t%s\n' "$label" "$skill" "$other" >> "$rels" ;;
                Workflow)
                    resolved="$(cd "$dir/$(dirname "$path")" 2>/dev/null && pwd)/$(basename "$path")"
                    if [[ "$resolved" != "$ROOT/README.md" || -z "$anchor" ]]; then
                        error "BROKEN RELATION $skill: Workflow link '$target' does not point to a workflow of the repository README"
                    elif ! grep -Fqx "$anchor$TAB$skill" "$members"; then
                        error "UNKNOWN WORKFLOW $skill: '#$anchor' is not a workflow of README.md that lists $skill"
                    else
                        printf 'Workflow\t%s\t%s\n' "$skill" "$anchor" >> "$rels"
                    fi ;;
                *) error "UNKNOWN RELATION $skill: '$label' (use Alternative, Pairs with or Workflow)" ;;
            esac
        done < <(related_lines "$readme")
    done
    while IFS="$TAB" read -r label skill other; do
        [[ "$label" == Workflow ]] && continue
        grep -Fqx "$label$TAB$other$TAB$skill" "$rels" ||
            error "ONE-WAY RELATION $skill -> $other ($label): add the reverse line to $other's README"
    done < "$rels"
    while IFS="$TAB" read -r anchor skill; do
        grep -Fqx "Workflow$TAB$skill$TAB$anchor" "$rels" ||
            error "WORKFLOW NOT LINKED $skill: README.md workflow '#$anchor' lists it, its README has no Workflow line to it"
    done < "$members"
    rm -f "$rels" "$members"
}

check_relations

# --- The work folder ------------------------------------------------------------
# The skills that read or write a work folder each describe it in a "## The work folder" section, since
# a skill cannot read another one's files. The sections are one contract, so they must be identical.
# FOLDER_OWNERS must have it. FOLDER_READERS use the folder without describing it: every file of the folder they
# name must be in the section, which must keep the terms that they and hooks/session-guide.sh rely on.
FOLDER_OWNERS=" solution-shaping domain-research feasibility-trial work-plan work-execution "
FOLDER_TERMS=('`status.md`' '`overview.md`' '`decisions.md`' '`plan.md`' '`progress.md`' '`changes/archive/<YYYY-MM>-<name>/`'
    '`work/<name>/`' '`design-<name>/`'
    'State: in design | approved | in progress | closed | abandoned' '**Now**:' 'Read:' '`Lasts -> docs/<area>.md`')
FOLDER_READERS=" method-guide maieutic done pause handoff root-cause "
work_folder() { awk '/^## / { inside = ($0 ~ /^## The work folder[ \t]*$/) } inside' "$1"; }

check_work_folder() {
    local file skill first="" expected="" text name term
    for file in "$ROOT"/skills/*/SKILL.md; do
        [[ -f "$file" ]] || continue
        skill="$(basename "$(dirname "$file")")"
        text="$(work_folder "$file")"
        if [[ -z "$text" ]]; then
            if [[ "$FOLDER_OWNERS" == *" $skill "* ]]; then
                error "WORK FOLDER ${file#"$ROOT"/}: has no section 'The work folder'"
            elif [[ "$FOLDER_READERS" != *" $skill "* ]] && grep -qE '(changes|work)/<name>/' "$file"; then
                error "WORK FOLDER ${file#"$ROOT"/}: names the folder of a piece of work and has no section 'The work folder'"
            fi
            continue
        fi
        if [[ "$FOLDER_OWNERS" == *" $skill "* ]]; then
            for term in "${FOLDER_TERMS[@]}"; do
                [[ "$text" == *"$term"* ]] ||
                    error "WORK FOLDER ${file#"$ROOT"/}: its section 'The work folder' lacks $term, which other skills or the hook use"
            done
        fi
        if [[ -z "$first" ]]; then
            first="${file#"$ROOT"/}"; expected="$text"
        elif [[ "$text" != "$expected" ]]; then
            error "WORK FOLDER ${file#"$ROOT"/}: its section 'The work folder' differs from the one in $first"
        fi
    done
    [[ -n "$expected" ]] || return 0
    for skill in $FOLDER_READERS; do
        [[ -d "$ROOT/skills/$skill" ]] || continue
        for name in $(grep -rhoE '(changes|work)/<name>/[A-Za-z0-9<>./-]+[A-Za-z0-9>]' "$ROOT/skills/$skill" | sort -u); do
            name="${name#*/<name>/}"
            [[ "$expected" == *"\`$name\`"* ]] ||
                error "WORK FOLDER skills/$skill: names $name in the work folder, which is not in the section of $first"
        done
    done
}

check_work_folder

# The mark of what outlives a piece of work has one form, because `done` searches for it.
if [[ -d "$ROOT/skills" ]]; then
    while IFS= read -r line; do
        [[ -n "$line" ]] && error "LASTS ${line#"$ROOT"/}: the mark is written 'Lasts -> <file>'"
    done <<< "$(grep -rnE --include='*.md' 'Lasts' "$ROOT/skills" | sed 's/Lasts -> *//g; s/`Lasts ->`//g' | grep 'Lasts' | cut -d: -f1,2)"
fi

if [[ $ERRORS -gt 0 ]]; then
    echo "FAILED: $ERRORS error(s)"
    exit 1
fi
echo "$SUMMARY"
