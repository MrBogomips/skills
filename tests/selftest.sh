#!/usr/bin/env bash
# Self-test for tests/validate.sh: builds throwaway repositories and checks
# that the validator accepts the good ones and rejects each kind of drift.
set -euo pipefail

TESTS_DIR="$(cd "$(dirname "$0")" && pwd)"
VALIDATE="$TESTS_DIR/validate.sh"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
FAILURES=0

# --- fixture builders -------------------------------------------------------

# A repository given to a builder stands for its plugin plugins/bogoskills; any other folder for itself.
base_of() { if [[ -d "$1/plugins" ]]; then printf '%s\n' "$1/plugins/bogoskills"; else printf '%s\n' "$1"; fi; }

new_repo() {
    local dir="$WORK/$1"
    mkdir -p "$dir/plugins/bogoskills/.claude-plugin"
    printf '%s\n' "$dir"
}

write_plugin() {
    local dir name="${2:-bogoskills}" version="${3:-0.1.0}" extra="${4:-}"
    dir="$(base_of "$1")"
    printf '{"name":"%s","version":"%s","description":"d"%s}\n' "$name" "$version" "$extra" \
        > "$dir/.claude-plugin/plugin.json"
}

write_skill() {
    local dir folder="$2" name="${3:-$2}" description="${4:-Does a thing. Use when testing.}"
    dir="$(base_of "$1")"
    mkdir -p "$dir/skills/$folder"
    printf -- '---\nname: %s\ndescription: %s\n---\n\n# %s\n' "$name" "$description" "$name" \
        > "$dir/skills/$folder/SKILL.md"
}

# --- assertions -------------------------------------------------------------

expect_pass() {
    local label="$1" dir="$2" out
    if out="$(bash "$VALIDATE" "$dir" 2>&1)"; then
        echo "PASS: $label"
    else
        echo "FAIL: $label (expected success)"; echo "$out" | sed 's/^/    /'
        FAILURES=$((FAILURES + 1))
    fi
}

expect_fail() {
    local label="$1" dir="$2" pattern="$3" out
    if out="$(bash "$VALIDATE" "$dir" 2>&1)"; then
        echo "FAIL: $label (expected failure)"
        FAILURES=$((FAILURES + 1))
    elif ! printf '%s\n' "$out" | grep -qE "$pattern"; then
        echo "FAIL: $label (no line matching /$pattern/)"; echo "$out" | sed 's/^/    /'
        FAILURES=$((FAILURES + 1))
    else
        echo "PASS: $label"
    fi
}

# --- cases ------------------------------------------------------------------

d="$(new_repo empty)"; write_plugin "$d"
expect_pass "plugin with no skills" "$d"

d="$(new_repo valid)"; write_skill "$d" alpha; write_skill "$d" beta-two; write_plugin "$d" bogoskills 1.2.3
expect_pass "two valid skills" "$d"

d="$(new_repo folded)"; mkdir -p "$d/plugins/bogoskills/skills/folded"
printf -- '---\nname: folded\ndescription: >\n  Spans two lines.\n  Use when testing.\n---\n' > "$d/plugins/bogoskills/skills/folded/SKILL.md"
write_plugin "$d"
expect_pass "folded multi-line description" "$d"

d="$(new_repo missing)"; mkdir -p "$d/plugins/bogoskills/skills/ghost"; write_plugin "$d"
expect_fail "skill directory without SKILL.md" "$d" "MISSING"

d="$(new_repo mismatch)"; write_skill "$d" alpha renamed; write_plugin "$d"
expect_fail "frontmatter name differs from directory" "$d" "NAME MISMATCH"

d="$(new_repo badname)"; write_skill "$d" Bad_Name; write_plugin "$d"
expect_fail "skill name not lowercase-hyphen" "$d" "lowercase letters"

d="$(new_repo longdesc)"; write_skill "$d" alpha alpha "$(printf 'x%.0s' $(seq 1 1025))"; write_plugin "$d"
expect_fail "description over 1024 characters" "$d" "description is 1025 characters"

d="$(new_repo nodesc)"; mkdir -p "$d/plugins/bogoskills/skills/alpha"
printf -- '---\nname: alpha\n---\n' > "$d/plugins/bogoskills/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "missing description" "$d" "description missing"

d="$(new_repo version)"; write_skill "$d" alpha; write_plugin "$d" bogoskills v1
expect_fail "non-semver plugin version" "$d" "is not semver"

d="$(new_repo pluginname)"; write_skill "$d" alpha; write_plugin "$d" Test_Skills
expect_fail "plugin name not lowercase-hyphen" "$d" "plugin.json: name 'Test_Skills'"

d="$(new_repo reserved)"; write_skill "$d" alpha; write_plugin "$d" claude-tools
expect_fail "plugin name with a reserved prefix" "$d" "reserved prefix"

d="$(new_repo skillsfield)"; write_skill "$d" alpha; write_plugin "$d" bogoskills 0.1.0 ',"skills":["plugins/bogoskills/skills/alpha"]'
expect_fail "plugin.json declares skills" "$d" "remove the skills field"

d="$(new_repo stray)"; write_skill "$d" alpha; write_plugin "$d"
printf '{"name":"m","owner":{"name":"o"},"plugins":[]}\n' > "$d/plugins/bogoskills/.claude-plugin/marketplace.json"
expect_fail "marketplace.json next to the plugin" "$d" "STRAY marketplace.json"

d="$(new_repo nomanifest)"; write_skill "$d" alpha
expect_fail "missing plugin.json" "$d" "MISSING plugins/bogoskills/.claude-plugin/plugin.json"

d="$(new_repo badjson)"; printf '{ not json' > "$d/plugins/bogoskills/.claude-plugin/plugin.json"
expect_fail "invalid plugin.json" "$d" "not valid JSON"

# --- several plugins -----------------------------------------------

write_subplugin() {
    local dir="$1" folder="$2" name="${3:-$2}" extra="${4:-}"
    mkdir -p "$dir/plugins/$folder/.claude-plugin"
    printf '{"name":"%s","version":"1.0.0","description":"d"%s}\n' "$name" "$extra" \
        > "$dir/plugins/$folder/.claude-plugin/plugin.json"
}

d="$(new_repo subvalid)"; write_plugin "$d"; write_skill "$d" alpha
write_subplugin "$d" extra; write_skill "$d/plugins/extra" extra-skill
expect_pass "two valid plugins" "$d"

d="$(new_repo subname)"; write_plugin "$d"; write_subplugin "$d" extra other-name
expect_fail "plugin folder named differently from its plugin" "$d" "PLUGIN NAME MISMATCH"

d="$(new_repo subskill)"; write_plugin "$d"; write_subplugin "$d" extra; write_skill "$d/plugins/extra" alpha renamed
expect_fail "plugin folder skill name differs from directory" "$d" "NAME MISMATCH plugins/extra/skills/alpha"

d="$(new_repo subjson)"; write_plugin "$d"; mkdir -p "$d/plugins/extra/.claude-plugin"
printf '{ not json' > "$d/plugins/extra/.claude-plugin/plugin.json"
expect_fail "plugin folder with invalid plugin.json" "$d" "plugins/extra/.claude-plugin/plugin.json: not valid JSON"

d="$(new_repo subfield)"; write_plugin "$d"; write_subplugin "$d" extra extra ',"skills":["plugins/bogoskills/skills/x"]'
expect_fail "plugin folder declares skills" "$d" "plugins/extra/.claude-plugin/plugin.json: remove the skills field"

d="$(new_repo submarket)"; write_plugin "$d"; write_subplugin "$d" extra
printf '{"name":"m","owner":{"name":"o"},"plugins":[]}\n' > "$d/plugins/extra/.claude-plugin/marketplace.json"
expect_fail "marketplace.json inside a plugin folder" "$d" "STRAY marketplace.json next to plugins/extra"

# A plugin installs its whole folder, so none sits at the repository root or beside plugins/.
d="$(new_repo atroot)"; write_plugin "$d"; mkdir -p "$d/.claude-plugin"; printf '{}' > "$d/.claude-plugin/plugin.json"
expect_fail "plugin at the repository root" "$d" "PLUGIN OUTSIDE plugins/ .claude-plugin/plugin.json"
d="$(new_repo beside)"; write_plugin "$d"; mkdir -p "$d/extra/.claude-plugin"; printf '{}' > "$d/extra/.claude-plugin/plugin.json"
expect_fail "plugin beside plugins/" "$d" "PLUGIN OUTSIDE plugins/ extra/.claude-plugin/plugin.json"

d="$(new_repo rootmarket)"; write_plugin "$d"; mkdir -p "$d/.claude-plugin"; printf '{}' > "$d/.claude-plugin/marketplace.json"
expect_fail "marketplace.json at the repository root" "$d" "STRAY .claude-plugin/marketplace.json"
d="$(new_repo rootskill)"; write_plugin "$d"; mkdir -p "$d/skills/alpha"
expect_fail "skills at the repository root" "$d" "OUTSIDE plugins/ skills/"

# --- plugin-only skills ---------------------------------------

# write_plugin_skill <repo> <folder> <extra frontmatter> <body>
write_plugin_skill() {
    local dir; dir="$(base_of "$1")"
    mkdir -p "$dir/skills/$2"
    printf -- '---\nname: %s\ndescription: d\n%b---\n\n%s\n' "$2" "$3" "$4" > "$dir/skills/$2/SKILL.md"
}
USES='Read `${CLAUDE_PLUGIN_ROOT}/shared/rules.md`.'
MARK='metadata:\n  minimum-model: Sonnet\n  internal: true\n'

d="$(new_repo onlyok)"; write_plugin "$d"; write_plugin_skill "$d" alpha "$MARK" "$USES"
expect_pass "marked skill that reads the plugin's folder" "$d"

d="$(new_repo onlyunmarked)"; write_plugin "$d"; write_plugin_skill "$d" alpha "" "$USES"
expect_fail "unmarked skill that reads the plugin's folder" "$d" "PLUGIN FILES plugins/bogoskills/skills/alpha"

d="$(new_repo onlysettings)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/plugins/bogoskills/skills/alpha/references"
printf 'Read ${user_config.store_dir}.\n' > "$d/plugins/bogoskills/skills/alpha/references/store.md"
expect_fail "unmarked skill whose reference reads the plugin's settings" "$d" "PLUGIN FILES plugins/bogoskills/skills/alpha"

d="$(new_repo onlyneedless)"; write_plugin "$d"; write_plugin_skill "$d" alpha "$MARK" "Nothing."
expect_fail "marked skill that needs nothing from the plugin" "$d" "NEEDLESS MARK plugins/bogoskills/skills/alpha"

d="$(new_repo onlyother)"; write_plugin "$d"; write_plugin_skill "$d" alpha 'license: internal\nmetadata:\n  internal: false\n' "$USES"
expect_fail "metadata.internal: false is not the mark" "$d" "PLUGIN FILES plugins/bogoskills/skills/alpha"

d="$(new_repo onlycomment)"; write_plugin "$d"; write_plugin_skill "$d" alpha 'metadata:\n  # internal: true\n  minimum-model: Sonnet\n' "$USES"
expect_fail "a commented-out mark is not the mark" "$d" "PLUGIN FILES plugins/bogoskills/skills/alpha"

d="$(new_repo onlyenv)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/plugins/bogoskills/skills/alpha/scripts"
printf 'os.environ["CLAUDE_PLUGIN_ROOT"]\n' > "$d/plugins/bogoskills/skills/alpha/scripts/x.py"
expect_fail "unmarked skill whose script reads the plugin's environment" "$d" "PLUGIN FILES plugins/bogoskills/skills/alpha"

# Every plugin is held to it, because the CLI lists the skills of them all.
d="$(new_repo onlyfolder)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/plugins/studio/.claude-plugin"
write_plugin "$d/plugins/studio" studio; write_plugin_skill "$d/plugins/studio" beta "" "$USES"
expect_fail "unmarked skill of another plugin" "$d" "PLUGIN FILES plugins/studio/skills/beta"

# --- value-gate outcome (only in repositories that keep tests/scenarios) ------

d="$(new_repo gatemissing)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios"
expect_fail "skill with no recorded gate outcome" "$d" "NO GATE OUTCOME plugins/bogoskills/skills/alpha"

d="$(new_repo gateok)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios/alpha"
printf '# alpha baseline\n\n**Value gate: go.**\n' > "$d/tests/scenarios/alpha/baseline.md"
expect_pass "skill with a recorded gate outcome" "$d"

d="$(new_repo gateprocedure)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios/alpha"
printf '# alpha\n\n**Outcome: go, operating procedure.**\n' > "$d/tests/scenarios/alpha/baseline.md"
expect_pass "operating procedure recorded as a go" "$d"

d="$(new_repo gateempty)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios/alpha"
printf '# alpha baseline\n\nNotes only.\n' > "$d/tests/scenarios/alpha/baseline.md"
expect_fail "baseline file without an outcome line" "$d" "NO GATE OUTCOME plugins/bogoskills/skills/alpha"

d="$(new_repo gateexempt)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios"
printf '# older skills\nalpha\n' > "$d/tests/scenarios/gate-pending.txt"
expect_pass "skill listed in gate-pending.txt" "$d"

d="$(new_repo gatestale)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/tests/scenarios/alpha"
printf '**Value gate: go.**\n' > "$d/tests/scenarios/alpha/baseline.md"
printf 'alpha\n' > "$d/tests/scenarios/gate-pending.txt"
expect_fail "exempt skill that now has an outcome" "$d" "STALE EXEMPTION alpha"

# --- Related skills and workflows -----------------------------------------------

# write_related <skill-dir> <line>...: a README whose Related skills section holds the lines.
write_related() {
    local dir="$1"; shift
    { printf -- '---\nsummary: s\n---\n\n# x\n\n## Usage\n\nRun it.\n\n## Related skills\n\n'
      printf '%s\n' "$@"; } > "$dir/README.md"
}

related_repo() {
    local d; d="$(new_repo "$1")"; write_plugin "$d"; write_skill "$d" alpha; write_skill "$d" beta
    printf '%s\n' "$d"
}

d="$(related_repo relok)"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Alternative**: [`beta`](../beta/README.md): when you need beta.'
write_related "$d/plugins/bogoskills/skills/beta" '- **Alternative**: [`alpha`](../alpha/README.md): when you need alpha.'
expect_pass "reciprocal Alternative" "$d"

d="$(related_repo reloneway)"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Pairs with**: [`beta`](../beta/README.md): then beta.'
write_related "$d/plugins/bogoskills/skills/beta"
expect_fail "Pairs with without the reverse line" "$d" "ONE-WAY RELATION alpha -> beta"

d="$(related_repo relmixed)"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Pairs with**: [`beta`](../beta/README.md): then beta.'
write_related "$d/plugins/bogoskills/skills/beta" '- **Alternative**: [`alpha`](../alpha/README.md): or alpha.'
expect_fail "reverse line with another relation type" "$d" "ONE-WAY RELATION alpha -> beta \(Pairs with\)"

d="$(related_repo relbroken)"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Alternative**: [`gamma`](../gamma/README.md): gone.'
expect_fail "relation to a missing README" "$d" "BROKEN RELATION alpha"

d="$(related_repo rellabel)"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Similar to**: [`beta`](../beta/README.md): like beta.'
expect_fail "unknown relation type" "$d" "UNKNOWN RELATION alpha: 'Similar to'"

d="$(related_repo relcross)"; write_subplugin "$d" extra; write_skill "$d/plugins/extra" gamma
write_related "$d/plugins/bogoskills/skills/alpha" '- **Pairs with**: [`gamma`](../../../extra/skills/gamma/README.md): then gamma.'
write_related "$d/plugins/extra/skills/gamma" '- **Pairs with**: [`alpha`](../../../bogoskills/skills/alpha/README.md): before alpha.'
expect_pass "reciprocal relation across plugin folders" "$d"

workflow_readme() {
    printf '# repo\n\n## Workflows\n\n### Ship a thing\n\n1. [`alpha`](plugins/bogoskills/skills/alpha/README.md)\n2. [`beta`](plugins/bogoskills/skills/beta/README.md)\n\n## License\n' > "$1/README.md"
}

d="$(related_repo wfok)"; workflow_readme "$d"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 1.'
write_related "$d/plugins/bogoskills/skills/beta" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 2.'
expect_pass "workflow and its skills point at each other" "$d"

d="$(related_repo wfslash)"; workflow_readme "$d"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 1.'
write_related "$d/plugins/bogoskills/skills/beta" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 2.'
expect_pass "workflow check with a root given with a trailing slash and a dot segment" "$d/./"

d="$(related_repo wfmissing)"; workflow_readme "$d"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 1.'
expect_fail "skill of a workflow without a Workflow line" "$d" "WORKFLOW NOT LINKED beta"

d="$(related_repo wfunknown)"; workflow_readme "$d"
write_related "$d/plugins/bogoskills/skills/alpha" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 1.' \
    '- **Workflow**: [Other](../../../../README.md#other): nowhere.'
write_related "$d/plugins/bogoskills/skills/beta" '- **Workflow**: [Ship a thing](../../../../README.md#ship-a-thing): step 2.'
expect_fail "Workflow line to a workflow that does not list the skill" "$d" "UNKNOWN WORKFLOW alpha: '#other'"

# --- the work folder: one contract in every skill that describes it -----------------
FOLDER='\n## The work folder\n\nOne folder.\n\n## Steps\n\n'
d="$(new_repo workok)"; write_plugin "$d"; write_skill "$d" alpha; write_skill "$d" beta; write_skill "$d" gamma
printf "${FOLDER}1. Alpha.\n" >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"; printf "${FOLDER}1. Beta.\n" >> "$d/plugins/bogoskills/skills/beta/SKILL.md"
expect_pass "same work folder section in two skills" "$d"
printf '\n## The work folder\n\nAnother folder.\n' >> "$d/plugins/bogoskills/skills/gamma/SKILL.md"
expect_fail "work folder section that differs" "$d" "WORK FOLDER plugins/bogoskills/skills/gamma/SKILL.md"
d="$(new_repo worknone)"; write_plugin "$d"; write_skill "$d" alpha; write_skill "$d" method-guide
printf '\nLook in `changes/<name>/`.\n' >> "$d/plugins/bogoskills/skills/method-guide/SKILL.md"
expect_pass "method-guide names the work folder without describing it" "$d"
printf '\nWrite `changes/<name>/notes.md`.\n' >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"
expect_fail "work folder named and not described" "$d" "WORK FOLDER plugins/bogoskills/skills/alpha/SKILL.md"
d="$(new_repo workread)"; write_plugin "$d"; write_skill "$d" alpha; write_skill "$d" done
printf '\n## The work folder\n\n`changes/<name>/` holds `progress.md`.\n' >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"
printf '\nRead `changes/<name>/progress.md`.\n' >> "$d/plugins/bogoskills/skills/done/SKILL.md"
expect_pass "a reader names a file of the work folder" "$d"
printf '\nRead `changes/<name>/log.md`.\n' >> "$d/plugins/bogoskills/skills/done/SKILL.md"
expect_fail "a reader names a file the folder does not have" "$d" "WORK FOLDER plugins/bogoskills/skills/done"
d="$(new_repo lasts)"; write_plugin "$d"; write_skill "$d" alpha
printf '\n- D1: metric. Lasts -> docs/units.md\n' >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"; expect_pass "the mark of what lasts" "$d"
printf '\n- D2: offline. Lasts: docs/desk.md\n' >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"
expect_fail "the mark in another form" "$d" "LASTS plugins/bogoskills/skills/alpha/SKILL.md"
d="$(new_repo workold)"; write_plugin "$d"; write_skill "$d" alpha; printf '\nLook in `work/<name>/`.\n' >> "$d/plugins/bogoskills/skills/alpha/SKILL.md"
expect_fail "the older name of the folder, without the section" "$d" "WORK FOLDER plugins/bogoskills/skills/alpha/SKILL.md"
d="$(new_repo workown2)"; write_plugin "$d"; write_skill "$d" domain-research; write_skill "$d" feasibility-trial
expect_fail "domain-research without the section" "$d" "WORK FOLDER plugins/bogoskills/skills/domain-research/SKILL.md: has no section"
expect_fail "feasibility-trial without the section" "$d" "WORK FOLDER plugins/bogoskills/skills/feasibility-trial/SKILL.md: has no section"
d="$(new_repo workown)"; write_plugin "$d"; write_skill "$d" work-plan
expect_fail "an owner of the folder without the section" "$d" "WORK FOLDER plugins/bogoskills/skills/work-plan/SKILL.md: has no section"
awk '/^## / { on = ($0 == "## The work folder") } on' "$TESTS_DIR/../plugins/bogoskills/skills/work-plan/SKILL.md" > "$WORK/folder.md"
cat "$WORK/folder.md" >> "$d/plugins/bogoskills/skills/work-plan/SKILL.md"
expect_pass "an owner of the folder with the section" "$d"
for change in 's/`plan.md`/`steps.md`/' 's/closed | abandoned/done | dropped/' 's,changes/archive/,changes/old/,' 's/Lasts -> docs/Keep -> docs/'; do
    d="$(new_repo "workterm$RANDOM")"; write_plugin "$d"; write_skill "$d" work-plan
    sed "$change" "$WORK/folder.md" >> "$d/plugins/bogoskills/skills/work-plan/SKILL.md"
    expect_fail "a term of the folder renamed: $change" "$d" "which other skills or the hook use"
done

echo ""
# the map of the skills
write_map() { mkdir -p "$1/plugins/bogoskills/skills/method-guide/references"; printf '%s\n' "$2" > "$1/plugins/bogoskills/skills/method-guide/references/skill-map.json"; }
map_repo() {
    local dir; dir="$(new_repo "$1")"; write_plugin "$dir"; write_skill "$dir" method-guide; write_skill "$dir" alpha
    echo 'Writes `plan.md`, then calls method-guide.' >> "$dir/plugins/bogoskills/skills/alpha/SKILL.md"; printf '%s\n' "$dir"
}
GOOD_MAP='{"artifacts":{"plan":{"path":"plan.md","readers":"the person"},"code":{"path":"code and commits","origin":"the project","unchanged":"x"}},"skills":{"method-guide":{"plugin":"bogoskills"},"other":{"plugin":"ui"},"alpha":{"plugin":"bogoskills","reads":{"code":"x"},"creates":{"plan":"until the yes"},"updates":{"plan":"after it"},"calls":{"method-guide":"x"},"next":{"other":"x"}}}}'
d="$(map_repo map-good)"; write_map "$d" "$GOOD_MAP"; expect_pass "a skill map that agrees with the skills" "$d"
d="$(map_repo map-lacks)"; write_map "$d" "$GOOD_MAP"; write_skill "$d" beta; expect_fail "a skill missing from the map" "$d" "SKILL MAP lacks the skill beta"
d="$(map_repo map-gone)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"ui"/"bogoskills"/')"; expect_fail "a skill of the map that is gone" "$d" "SKILL MAP lists other"
d="$(map_repo map-target)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"next":{"other"/"next":{"nobody"/')"; expect_fail "a relation to nothing" "$d" "SKILL MAP alpha: next names 'nobody'"
d="$(map_repo map-says)"; write_map "$d" "${GOOD_MAP/plan.md/trial-<doubt>.md}"; expect_fail "a file the skill does not name" "$d" "SKILL MAP alpha: creates names 'plan'"
write_map_it() { mkdir -p "$1/site/i18n/it"; printf '%s\n' "$2" > "$1/site/i18n/it/skill-map.json"; }
d="$(map_repo map-origin)"; write_map "$d" "${GOOD_MAP/\"origin\":\"the project\",/}"; expect_fail "a file nobody creates" "$d" "code: no skill creates it"
d="$(map_repo map-unchanged)"; write_map "$d" "${GOOD_MAP/,\"unchanged\":\"x\"/}"; expect_fail "a file nobody updates, without a reason" "$d" "code: no skill updates it"
d="$(map_repo map-readers)"; write_map "$d" "${GOOD_MAP/,\"readers\":\"the person\"/}"; expect_fail "a file nobody reads" "$d" "plan: no skill reads it"
d="$(map_repo map-creates)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"creates":{"plan":"until the yes"},"updates":{"plan":"after it"}/"updates":{"plan":"creates it; the state of each component"}/; s/"path":"plan.md"/"path":"plan.md","origin":"x"/')"; expect_fail "an update whose note says it creates" "$d" "alpha only updates plan, and its note says that it creates it"
d="$(map_repo map-updates)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/until the yes/rewritten after each round/; s/,"updates":{"plan":"after it"}//; s/"path":"plan.md"/"path":"plan.md","unchanged":"x"/')"; expect_fail "a creation whose note says it updates" "$d" "alpha only creates plan, and its note says that it updates it"
d="$(map_repo map-it)"; write_map "$d" "$GOOD_MAP"; write_map_it "$d" "$GOOD_MAP"; expect_pass "the same map in Italian" "$d"
d="$(map_repo map-it-creates)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"creates":{"plan":"until the yes"},//; s/"path":"plan.md"/"path":"plan.md","origin":"x"/')"; write_map_it "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"creates":{"plan":"until the yes"},"updates":{"plan":"after it"}/"updates":{"plan":"lo crea; lo stato dei componenti"}/; s/"path":"plan.md"/"path":"plan.md","origin":"x"/')"; expect_fail "the same mistake in Italian" "$d" "site/i18n/it/skill-map.json: alpha only updates plan"
d="$(map_repo map-it-differs)"; write_map "$d" "$GOOD_MAP"; write_map_it "$d" "${GOOD_MAP/,\"next\":{\"other\":\"x\"\}/}"; expect_fail "an Italian map that lacks a relation" "$d" "do not hold the same skills"
d="$(map_repo map-it-where)"; write_map "$d" "${GOOD_MAP/\"path\":\"plan.md\"/\"path\":\"plan.md\",\"where\":\"folder\"}"; write_map_it "$d" "${GOOD_MAP/\"path\":\"plan.md\"/\"path\":\"plan.md\",\"where\":\"docs\"}"; expect_fail "an Italian map that puts a file elsewhere" "$d" "do not hold the same skills"
d="$(map_repo map-itself)"; write_map "$d" "$(printf '%s' "$GOOD_MAP" | sed 's/"method-guide":{"plugin":"bogoskills"}/"method-guide":{"plugin":"bogoskills","reads":{"plan":"x"}}/')"; expect_fail "a relation of method-guide that only the map names" "$d" "SKILL MAP method-guide: reads names 'plan'"

if [[ $FAILURES -gt 0 ]]; then
    echo "selftest: $FAILURES case(s) failed"
    exit 1
fi
echo "selftest: all cases passed"
