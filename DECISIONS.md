# TECHNICAL DECISIONS LOG (`DECISIONS.md`)

- **D-001 (Observatory Stack):** Selected single-file Node v24 HTTP+SSE server (`observatory/server.mjs`, zero npm server dependencies) + Vite + plain Three.js (`three`). Rejects Redis/Kafka/SQLite/Express overhead per Ponytail YAGNI discipline.
- **D-002 (GitHub Open-Truth Policy):** Per user directive, all research outputs—including blocked, disproved, and negative results—are committed and pushed to `Dikshu143644/project-aerovox` (`main`).
- **D-003 (Runtime Transparency):** Antigravity native subagents (`invoke_subagent`) provide genuine parallel research execution; Claude Code CLI slash-commands (`/ralph-loop`, `/gsd:help`, `/ponytail-review`, `/coderabbit:review`) are unavailable on this host and their workflows are implemented natively via `.research/` state files and adversarial Red Team subagents.
