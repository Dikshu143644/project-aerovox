Observatory URL: http://localhost:4173
Repository: https://github.com/Dikshu143644/project-aerovox
Phase: P5 Design & P6 GitHub Sync (All P0-P5 Criteria Met)
Last Updated: 2026-11-28T04:06:00+05:30

## Mission & Reference Target
- Display: >=10 cm full-colour 3D Earth globe in open air (>=120 deg azimuth, >=60 Hz POV) with NO screen/glass/enclosure at image location.
- Secondary Integration: AEROVOX drone thermal photogrammetry (GLB/OBJ) -> calibrated Kelvin voxel trajectories.

## Top Ranked Architectures (Evidence-Locked)
1. **H-G2 (Best Particle-Assisted / Overall Open-Air):** Multi-node 40 kHz standing-wave acoustic lattice (32-128 EPS/K1 beads, global O(1) phase dither) + fast galvo/AOD RGB laser + ToF proximity mute (<115 dB). Conf: 0.82.
2. **H-A2 (Baseline MATD):** 40 kHz phased-array single/few-bead POV (`v_lat=4.15 m/s`, 35-150x path deficit for dense 10 cm globe). Conf: 0.78.
3. **H-E1 (External Optics — Excluded by Strict Open-Air Rule):** pAIRR retroreflective (`eta=7.7-19.3%`, >=62-79 cm plate). Conf: 0.85.
4. **H-B1 (Best Particle-Free — SAFETY VETOED Open-Air):** 100 fs air plasma (11.8-58.9 W, monochrome N2/O2, NOHD 10-22 m, O3 ceiling 0.7-3.6 min).

## Active Blockers & Safety Vetoes
- Open-air Route B plasma, Route C/H-G4 980nm UCNPs, and Route H bio/chemiluminescence are VETOED for unenclosed human-accessible builds.
- Chrome remote-debugging port not enabled on host (`DevToolsActivePort` ENOENT); HTTP/SSE/Three.js asset endpoints verified 200 OK via Python.
