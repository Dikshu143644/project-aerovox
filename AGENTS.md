# AGENTS & STANDING ROSTER (`AGENTS.md`)

Communication is mirrored between native Antigravity subagent messaging and the append-only shared bus at `.research/bus/messages.jsonl` (`{ts, from, to, type, refs, summary}`).

| ID | Role | Primary Remit | Runtime Implementation |
|---|---|---|---|
| `orchestrator` | Principal Investigator & Chief Systems Architect | Phase gating, spawning, peer-review verification, synthesis, GitHub sync | Parent Agent (Antigravity) |
| `lit-cartographer` | Literature Cartographer | Verify seed papers (Smalley 2018, Hirayama 2019, Ochiai 2015, Sahoo 2016, Aerial Burton, March 2026 ultrasonic refractive study), patents, multilingual prior art | Parallel `research` / custom subagent |
| `optical-physicist` | Optical & Photophoretic Physicist | Route A (photophoretic/optical trap), Route E (aerial optics, retroreflectors, CGH, light-field), photon budgets, Mie/Rayleigh scattering | Parallel `research` / custom subagent |
| `acoustics-fluid` | Acoustics & Fluid Dynamicist | Route A (MATD acoustophoretic), Route D (ultrasonic refractive-index gradients), Route F (vortex-ring/laminar aerosol curtains), Gor'kov potential & streaming | Parallel `research` / custom subagent |
| `plasma-nonlinear` | Plasma, Nonlinear & Medium Physicist | Route B (fs/ns laser-plasma, filaments), Route C (two-step/two-photon upconversion), breakdown thresholds, UV/O3/NOx, repetition rates | Parallel `research` / custom subagent |
| `materials-safety-redteam` | Materials Scout, Safety Officer (VETO) & Red Team Auditor | Route H (paper-only bio/chemiluminescence), phosphors/upconversion nanoparticles, Safety Gate enforcement, adversarial falsification of every claim | Parallel `research` / custom subagent |
| `sim-engineer` | Simulation & Systems Engineer | Dimensional analysis, Python physics kernels (<=150 lines), thermal-voxel pipeline architecture, BOM & staged lab plan | Orchestrator + `self` subagent |
| `observatory-engineer` | Live 3D Observatory Engineer | Real-time Node SSE server + Vite + Three.js Mission Control dashboard streaming `.research/ledger.jsonl` and `.research/bus/` | Orchestrator + `browser` verification |
