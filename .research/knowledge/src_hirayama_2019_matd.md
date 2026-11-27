# Hirayama et al. (2019) — Multimodal Acoustic Trap Display (MATD)

- **Citation:** Hirayama, R., Martinez Plasencia, D., Masuda, N., & Subramanian, S. (2019). "A volumetric display for visual, tactile and audio presentation using acoustic trapping." *Nature*, 575(7782), 320–323.
- **DOI / URL:** `10.1038/s41586-019-1739-5` | https://doi.org/10.1038/s41586-019-1739-5 (extended in Hirayama et al., *Sci. Adv.* 2022, `eabn7614`)
- **Retrieval Date:** 2026-11-28
- **Status:** `DEMONSTRATED`

## Summary
1. Introduces the Multimodal Acoustic Trap Display (MATD), delivering visual 3D imagery, tactile haptics, and parametric audio from one ultrasonic system.
2. Uses two opposed 16x16 phased arrays (512 transducers total) operating at 40 kHz to generate rapidly updateable Gor'kov acoustic potential wells.
3. Traps a lightweight expanded polystyrene (EPS) bead in free air and propels it along 3D trajectories at high speed.
4. Synchronized RGB LED illumination paints full-color persistence-of-vision (POV) 3D shapes around the trapped bead.
5. Time-multiplexing and phase optimization allow secondary focal pressure points to produce mid-air tactile sensation and audible sound concurrently.

## Key Measured Metrics
- **Transducer Hardware:** Two opposed 16x16 arrays (512 transducers) at 40 kHz.
- **Particle:** Expanded polystyrene (EPS) bead, ~1 mm radius (~1.5–2 mm diameter).
- **Peak Particle Speed:** Up to 8.75 m/s vertical; up to 3.75 m/s horizontal.
- **Working Volume:** ~10 x 10 x 10 cm³ between opposed arrays.
- **Modalities:** Full-color RGB visual POV + mid-air haptics + parametric audio.

## Limitations & AERIAL-VOXEL Relevance
- **Path-Length vs. 60 Hz Bottleneck:** Even at 8.75 m/s, one bead travels only ~14.6 cm per 60 Hz frame—insufficient to render a dense >=10 cm Earth globe without multi-bead arrays.
- **Geometry & Drag:** Fluid drag and bead inertia limit sharp trajectory corners; opposed arrays partially constrain open-air boundary access.
