# Sahoo et al. (2016) — JOLED: Electrostatic Rotation of Levitated Janus Objects

- **Citation:** Sahoo, D. R., Nakamura, T., Marzo, A., Omirou, T., Asakawa, M., & Subramanian, S. (2016). "JOLED: A Mid-air Display based on Electrostatic Rotation of Levitated Janus Objects." *Proceedings of the 29th Annual ACM Symposium on User Interface Software and Technology (UIST '16)*, pp. 437–448.
- **DOI / URL:** `10.1145/2984511.2984549` | https://doi.org/10.1145/2984511.2984549
- **Retrieval Date:** 2026-11-28
- **Status:** `DEMONSTRATED`

## Summary
1. Combines ultrasonic acoustic levitation with external electrostatic fields to hold and rotate two-toned (Janus) spherical display elements in mid-air.
2. Each physical voxel is an expanded polystyrene (EPS) sphere coated on one hemisphere to create an electrical dipole response while remaining optically two-sided.
3. Acoustic standing-wave nodes suspend arrays of Janus beads in free space without physical tethers.
4. High-voltage external electrodes apply electrostatic torque to flip the beads, changing their visible color/state toward the viewer.
5. Demonstrates dynamic mid-air physical pixel arrays capable of low-frame-rate animated patterns.

## Key Measured Metrics
- **Particle Diameter:** 3.5 mm Janus-coated EPS beads.
- **Electrostatic Drive Voltage:** 6 kV across external electrodes.
- **Angular Flipping Speed:** Max 4.76 deg/ms.
- **Refresh Rate:** Up to 26.44 flips/s (~26.4 Hz).

## Limitations & AERIAL-VOXEL Relevance
- **Refresh & Color Limits:** 26.4 Hz flipping falls short of >=60 Hz POV, and two-hemisphere Janus beads only provide binary/limited color rather than continuous RGB.
- **Resolution & Safety:** 3.5 mm bead size + minimum acoustic node spacing yield coarse spatial resolution, while 6 kV electrodes introduce severe electrical safety/arcing risks and acoustic trap destabilization.
