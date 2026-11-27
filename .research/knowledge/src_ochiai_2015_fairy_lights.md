# Ochiai et al. (2015/2016) — Fairy Lights in Femtoseconds

- **Citation:** Ochiai, Y., Kumagai, K., Hoshi, T., Rekimoto, J., Hasegawa, S., & Hayasaki, Y. (2016; arXiv 2015). "Fairy Lights in Femtoseconds: Aerial and Volumetric Graphics Rendered by Focused Femtosecond Laser Combined with Computational Holographic Fields." *ACM Transactions on Graphics (TOG)*, 35(2), Article 17; `arXiv:1506.06668`.
- **DOI / URL:** `10.1145/2850414` | https://arxiv.org/abs/1506.06668 (SIGGRAPH 2015 DOIs: `10.1145/2782782.2792492`, `10.1145/2787626.2792630`)
- **Retrieval Date:** 2026-11-28
- **Status:** `DEMONSTRATED`

## Summary
1. Uses tightly focused femtosecond laser pulses combined with spatial light modulators (computational holography) and galvano mirrors to ionize air into plasma voxels.
2. Replaces hazardous nanosecond-pulse plasma with ultrashort femtosecond pulses, enabling brief human skin contact with tangible plasma shockwave haptics.
3. Benchmarks two ultrafast laser regimes: high-energy/low-rep-rate (30–100 fs, up to 7 mJ at 1 kHz) and lower-energy/high-rep-rate (269 fs, up to 50 µJ at 200 kHz).
4. Demonstrates centimeter-scale (~1 cm³) volumetric graphics viewable from all angles with zero physical screen or medium enclosure.
5. Incorporates active contact detection with plasma shut-off within a 17 ms frame to prevent thermal skin injury.

## Key Measured Metrics
- **Pulse Regimes:** (a) 30–100 fs, up to 7 mJ/pulse at 1,000 pulses/s; (b) 269 fs, up to 50 µJ/pulse at 200,000 pulses/s (200k voxels/s).
- **Display Volume:** ~1 cm³ in initial tabletop demonstrations.
- **Safety Interlock:** Plasma cutoff within 17 ms upon finger contact detection.
- **Interaction:** Direct touch produces localized plasma shockwave haptic pulse.

## Limitations & AERIAL-VOXEL Relevance
- **Monochrome Emission:** Air plasma emits broadband bluish-white light (N2/O2 lines); cannot render native full-color RGB Earth globe.
- **Safety & Volume Scaling:** Scaling to >=10 cm requires high average laser power and wide-aperture focusing, exacerbating Class 4 eye/skin hazards, audible crackle, and O3/NOx generation.
