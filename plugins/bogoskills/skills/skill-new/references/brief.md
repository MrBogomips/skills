# The brief

Whoever drafts the skill, a tool or you, works from this brief. The official tools know none of these
rules, so a brief that leaves one out gets a draft that breaks it. State what must be true of the
result; do not tell a tool which of its own files or scripts to use.

Give, in this order:

1. **The task and who starts it**, in two sentences (step 1).
2. **What the skill holds**: the list of step 5, one line per failure seen in the baseline, each with
   how tightly it constrains (V7), and the sentences "everything else the model already does: leave it
   out" (V4) and, when the model masters the domain, "steer and stabilize; do not explain the domain:
   no definitions, concepts or tutorials" (V7).
3. **The baseline requests and the criterion**, as the test cases to reuse (step 2).
4. **The constraints**:
   - Frontmatter: `name` equal to the folder name, in lowercase with hyphens, and `description`; other
     keys only from the list of rule S12. No `version` key.
   - Description: third person; what it does, when to use it, what it is not for; no summary of the
     steps; 100 to 200 words at most, within 1024 characters (S1). For a skill started by the human,
     the only triggers are its exact trigger words, or it has `disable-model-invocation: true` in
     Claude Code (V4).
   - Language: English for a public skill; for a custom one, the language of the project's instruction
     file (S3).
   - Body: under 500 lines, and as short as the list in point 2 allows; reasons instead of capitals;
     one worked example at most, from a different domain than the test cases (S4, S5, S6). One term
     for each thing (S14); the current way of doing the task, never a branch on a date (S13); a check,
     fix and re-check loop for output that is costly to get wrong (S15).
   - Scripts: none, unless step 5 named one. A script is called through its interpreter with a path
     relative to the skill folder (S7).
   - Test material: outside the skill folder (T7).
   - Minimum model: `metadata.minimum-model`, when step 5 set one (V6).
5. **Where it goes**: the folder the project's instruction files give for a new skill. For a new plugin, a
   folder that holds only what it ships, `plugins/<name>/` unless the project says otherwise, never the root
   of the repository (P7).
