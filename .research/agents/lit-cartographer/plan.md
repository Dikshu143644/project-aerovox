# Literature Cartographer Plan — Programme AERIAL-VOXEL / Project AEROVOX

## Objective
Verify all 6 seed works, key patents, and historical/multilingual prior art via web search (`search_web`), distinguishing strictly between DEMONSTRATED, REPLICATED, THEORETICAL, SIMULATION, and PATENT.

## Seed Works to Verify
1. Smalley et al., *Nature* 553:486–490 (2018) — Photophoretic-trap display
2. Hirayama et al., *Nature* 575 (2019) — Multimodal Acoustic Trap Display (MATD)
3. Ochiai et al., "Fairy Lights in Femtoseconds" (`arXiv:1506.06668` / ACM TOG)
4. Sahoo et al., JOLED (UIST 2016)
5. Aerial Burton (Kimura et al. / Burton Inc. laser-plasma air display)
6. March 2026 feasibility study on ultrasonically induced refractive-index gradients in free air (exhaustive search across arXiv / Optica / Nature / web)

## Additional Prior Art & Patents
- Patents: Aerial Burton (Burton Inc. / Kimura), Asukanet AI-plate / DCRA (NICT / Yamamoto), Smalley / BYU photophoretic trap, MATD (Sussex / Hirayama).
- Historical / Multilingual prior art: Gabor (1948), Leith & Upatnieks (1962–1964), Downing et al. 1996 (two-step two-frequency upconversion 3D display in Science), 1990s swept-volume displays (e.g., Favalora / Actuality Systems / Ketchpel).

## Deliverables
- `.research/agents/lit-cartographer/status.json`
- `.research/knowledge/src_<slug>.md` (per verified source)
- `.research/agents/lit-cartographer/findings.md`
- `.research/agents/lit-cartographer/handoff.md`
- Append single-line JSON entries to `.research/bus/messages.jsonl` and `.research/ledger.jsonl`
- `send_message` summary to `orchestrator` (`4e922ba8-70bf-458a-9c0b-a4c37509c4ea`)
