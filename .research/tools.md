# Tooling & Integrations Register (`.research/tools.md`)

## Runtime Detection
- **Platform:** Antigravity Multi-Agent Runtime (Windows 11, PowerShell 5.1)
- **Node.js:** v24.16.0 (`npm` 11.13.0)
- **Python:** 3.12.10 (`numpy` True, `matplotlib` True)
- **GitHub CLI:** `gh` v2.94.0 (authenticated as `Dikshu143644`)
- **Native Subagents:** `invoke_subagent` / `define_subagent` (genuine parallel execution supported)
- **Web Search & Browser:** `search_web` tool + `browser` subagent (Chrome DevTools)
- **MCP Servers Available:** `github`, `blender`, `figma`, `stitch`, `mongodb-mcp-server`, `rea`, `creative_fabrica`

## Directive Tooling Status (Section 5 & 11 Honest Audit)
| Tool / Framework | Canonical Source | Runtime Status | How Applied Here |
|---|---|---|---|
| **GSD (Get Shit Done)** | `github.com/glittercowboy/get-shit-done` | Claude Code plugin (not native to Antigravity runtime) | Phase-gated planning, `.research/STATE.md` truth file, fresh-context subagent handoffs |
| **Ralph Loop** | `anthropics/claude-plugins-official` (`ralph-loop`) | Claude Code plugin (not native to Antigravity runtime) | Iterative phase-advancement loop with explicit completion promises & checkpoint handoffs |
| **Ponytail** | `github.com/DietrichGebert/ponytail` | Claude Code plugin (not native to Antigravity runtime) | Strict minimal-code YAGNI discipline (Observatory <= ~500 lines server+core, sims <= ~150 lines) |
| **CodeRabbit** | `github.com/coderabbitai/skills` | CLI/Claude Code plugin (not installed on Windows host) | Independent Skeptic/Red Team + code quality audit before commits |
| **Three.js + Vite** | npm (`three`, `vite`) | To be installed in `observatory/` (pinned versions, zero extra runtime bloat) | Live 3D Observatory frontend |
| **Python Scientific Stack** | Python 3.12 (`numpy`, `matplotlib`) | Pre-installed | First-principles physics budgets & simulations |
