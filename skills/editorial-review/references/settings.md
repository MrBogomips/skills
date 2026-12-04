# Settings

Change the settings only through the script, never by editing the files, and show the user the output of
`config` after a change.

```bash
python3 scripts/editorial_review.py config                               # values, origins, file paths
python3 scripts/editorial_review.py config set harness claude             # user default
python3 scripts/editorial_review.py config set agy_model gemini-4-argon-high --project
python3 scripts/editorial_review.py config unset harness --project
```

| Key | Default | Meaning |
|---|---|---|
| `harness` | `agy` | the agent CLI that runs the editor: `agy`, `claude` or `codex` |
| `agy_model`, `agy_effort` | `gemini-4-neon-high`, `high` | model id from `agy models`; a `-low` to `-max` suffix in the id sets the effort |
| `claude_model`, `claude_effort` | `opus`, `high` | Claude Code model alias or id, and effort |
| `codex_model`, `codex_effort` | `default`, `high` | `default` leaves the model to codex |
| `codex_user_config` | `ignore` | `keep` loads the user's codex configuration: provider routing, but also its MCP servers and hooks |
| `timeout` | `900` | seconds allowed for one review |

Precedence: default < user file < project file (`.editorial-review.json` at the repository root) <
`EDITORIAL_REVIEW_HARNESS` < flags. A project file is part of the repository: say so, and let the user
decide whether to commit it.

Choosing codex as the default sends every review through it with the residue the result reports (the
user's own codex instructions file reaches the editor). Say so when the user asks for it.
