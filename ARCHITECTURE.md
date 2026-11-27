# ARCHITECTURE (`ARCHITECTURE.md`)

## 1. Research & Telemetry Architecture
- `.research/ledger.jsonl` & `.research/bus/messages.jsonl` -> watched by `observatory/server.mjs` -> streamed via SSE (`/api/events`) to Three.js Mission Control.
- `.research/agents/<id>/{plan.md, handoff.md, status.json}` -> persistent agent memory & checkpointing.

## 2. Target Free-Space Display Reference Architecture
*Populated during Phase 4–5 after quantitative budgets and simulations converge on the top-ranked route/hybrid.*

## 3. Secondary AEROVOX Drone-Thermal Integration Pipeline
- **Subsystem A:** ArduPilot MAVLink drone + independent RC safety override.
- **Subsystem B:** Synchronized radiometric thermal + RGB camera (emissivity & calibration preserved).
- **Subsystem C:** WebODM photogrammetry -> georeferenced GLB/OBJ + Kelvin scalar attribute.
- **Subsystem D:** `simulations/thermal_voxel_mapper.py` -> surface/volume voxel downsampler + trajectory TSP/spiral planner -> display controller packet stream.
