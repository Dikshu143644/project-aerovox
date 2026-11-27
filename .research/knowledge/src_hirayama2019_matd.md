# Source Note: Hirayama et al. (2019) — Multimodal Acoustic Trap Display (MATD)

- **Citation:** Hirayama, R., Martinez Plasencia, D., Masuda, N., & Subramanian, S. (2019). *A volumetric display for visual, tactile and audio presentation using acoustic trapping*. Nature, 575(7782), 320–323.
- **DOI / URL:** `10.1038/s41586-019-1739-5` | https://doi.org/10.1038/s41586-019-1739-5
- **Retrieval Date:** 2026-11-28
- **Status:** `DEMONSTRATED` (extended in Hirayama et al. 2022, *Sci. Adv.* 8(24):eabn7614)

## 5-Line Summary
1. Demonstrates the Multimodal Acoustic Trap Display (MATD), using two opposed 40 kHz ultrasonic phased arrays to acoustophoretically levitate and scan a lightweight particle in free air.
2. Synchronized RGB LED illumination paints full-color 3D persistence-of-vision imagery inside an open workspace between the arrays.
3. Time-multiplexing and phase minimization simultaneously generate focal acoustic radiation pressure for bare-hand tactile haptics and parametric audible sound.
4. Achieves substantially larger working volumes (~10 x 10 x 10 cm) and higher particle speeds than single-beam photophoretic traps.
5. Limited to sparse/wireframe trajectories because a single swept particle cannot traverse dense solid-surface paths within a 60 Hz POV budget, and requires enclosing opposed transducer arrays.

## Key Measured Metrics & Limitations
- **Array Architecture:** Two opposed 16 x 16 ultrasonic phased arrays (512 transducers total, 40 kHz, e.g., Murata MA40S4S 10 mm units).
- **Particle:** Expanded polystyrene (EPS) bead, ~0.75–1 mm radius (~1.5–2 mm diameter).
- **Peak Scanning Speed:** Up to 8.75 m/s vertical and 3.75 m/s horizontal.
- **Workspace Volume:** ~10 x 10 x 10 cm between opposed arrays.
- **AEROVOX Gap:** At 8.75 m/s max vertical speed and 60 Hz refresh, total path length per frame is <= 0.146 m (far too short to densely rasterize a >= 10 cm globe surface with 1 particle).
