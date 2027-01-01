# The review of an increment

The reviewer reads the change without having written it, so it sees what the author takes for granted. It
gets the facts, never the author's opinion of the work ("this part is solid", "just check the tests").

## Start it

1. Write the diff of the increment to a file in the session's temporary folder: from the commit before its
   first task to the last one. The reviewer has no shell.
2. Start a fresh agent with the prompt below: the agent whose type ends in `work-reviewer`
   (`bogoskills:work-reviewer`), or, when it is not available, a generic subagent told to change nothing.
   Without subagents, do the review yourself in a separate pass, with the same prompt, and say in the
   delivery that it was not independent.
3. For a second or third round, start a new agent, with the new diff and the findings to check again.

## The prompt

```text
Review a change. You can read, not modify.

What it must do: <increment and its "done when", paths of plan.md and of the design>
Constraints: <from the plan, or their path>
Project rules: <paths of the instruction files and DoD.md>
The change: <path of the diff file>; repository at <path>
<Second round: the findings to check again>

Read the diff, then the files around it as far as needed. Look for, in this order:
1. what the plan or the design asks for and the change does not do, or does differently;
2. what breaks: wrong results, lost data, errors ignored, limits and unusual input, security;
3. checks that would pass even if the code were wrong, and important behaviour with no check;
4. what was added and nobody asked for.
Leave out style, unless a project rule covers it, and defects that were there before.

For each finding: severity (critical: data loss, security, unusable; serious: a requirement missed or a
wrong result; minor: the rest), file:line, what happens and with which input, how to check it. Report only
what you can point to in the files. Then list what you could not judge by reading. If you find nothing, say
what you looked at.
```

## After it

| Finding | What to do |
|---|---|
| Confirmed, critical or serious | Write the check that shows it, fix it, close it |
| Confirmed, minor | Note it in `progress.md`, or in the answer when there is none; fix it only if it costs a line |
| Not confirmed | Note why, in a line; to a person, answer with the evidence |
| Changes a decision of the user | Do not fix it: ask |
