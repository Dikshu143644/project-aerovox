# SAFETY CHARTER — PROGRAMME AERIAL-VOXEL / PROJECT AEROVOX
**Authority:** Safety and Ethics Officer (holds VETO over any physical build step)
**Status:** ACTIVE — P0 Bootstrap

## 1. Mandatory Gate Rule
- Computation, mathematical derivation, and numerical simulation FIRST.
- No physical build step may be proposed or executed without: (a) quantitative hazard analysis, (b) engineering/administrative/PPE mitigations, (c) explicit label `REQUIRES QUALIFIED SUPERVISION`, (d) failure & emergency-stop criteria.
- Biological media (Route H): **ANALYSIS ON PAPER ONLY**. Zero cultivation, aerosolisation, genetic modification, or release instructions.
- Chemical media: **NO synthesis procedures** for toxic, pyrophoric, explosive, or hazardous substances. Chemistry is restricted to benign, commercially characterised, SDS-reviewed materials evaluated theoretically.

## 2. Hazard Taxonomy & Thresholds
| Hazard Class | Applicable Routes | Primary Risks | Mandatory Controls (Paper/Lab Spec) |
|---|---|---|---|
| **Class 3B / Class 4 Lasers** (CW & pulsed) | A (photophoretic), B (plasma), C (upconversion), E (CGH) | Permanent retinal/corneal injury (400–1400 nm retinal hazard), skin burn, specular reflection fire | IEC 60825-1 / ANSI Z136.1 enclosure, beam dumps, interlocks, OD-rated eyewear, MPE calculation |
| **Femtosecond / Nanosecond Air Plasma** | B (Fairy Lights, Aerial Burton) | UV-C emission, O3 (ozone) & NOx generation, acoustic shockwave (>120 dB), RF EMI | Enclosed exhaust/ventilation, O3/NOx gas sensors, UV shielding, hearing protection |
| **High-Intensity Ultrasound** (40 kHz phased arrays) | A (Hirayama MATD), D (acoustic refractive index) | High SPL (>110–160 dB ultrasonic/subharmonic), thermal heating of transducers/tissue | Acoustic shielding, exposure-duration limits, SPL dosimetry |
| **High Voltage / Electrodynamic Traps** | A (Paul trap, electrostatic) | Electric shock (>50 VDC / >30 VAC RMS), corona ozone, dielectric breakdown | Current-limited HV supplies, HV interlocks, insulated barriers |
| **Inhalable Particles & Aerosols** | A (solid scatterers), F (mist/aerosol) | Respiratory deposition (PM2.5/PM10/nanoparticles), lung inflammation | HEPA containment, benign GRAS/water/food-grade media only, particle sizing |
| **Drone / UAV Subsystem** (Secondary) | Subsystem A | Rotor injury, flyaway, airspace violation | Independent RC override, ArduPilot geofence/RTL failsafes, aviation compliance |

## 3. Veto Record
- No vetoes triggered yet during P0 computational phase. Any route proposing unenclosed Class 4 open-air laser scanning near human eyes without MPE compliance or active eye-tracking interlock will receive an automatic **SAFETY VETO** pending mitigation.
