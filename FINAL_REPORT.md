# FINAL REPORT — PROGRAMME AERIAL-VOXEL & PROJECT AEROVOX
**Repository:** https://github.com/Dikshu143644/project-aerovox  
**Live 3D Observatory:** http://localhost:4173  
**Date:** 2026-11-28 | **Status:** P0–P5 Complete (All negative/blocked results preserved)

---

## 1. Executive Verdict
Rendering a full-colour, $\ge 10\text{ cm}$ rotating Earth globe in open air ($\ge 120^\circ$ azimuth, $\ge 60\text{ Hz}$ POV, $L_v = 300\text{ cd/m}^2$, zero screens/glass/enclosures) **cannot be solved by clean-air molecular scattering, ultrasonic refractive-index gradients, unenclosed air plasma, or bioluminescence**:
- **Clean-air Rayleigh scattering** requires **$3.78\text{ MW}$** average $532\text{ nm}$ power for $49\text{ mW}$ scattered output (`BLOCKED`).
- **Particle-free fs/ns air plasma (Route B)** is monochrome $\text{N}_2/\text{O}_2$ blue-white (no RGB), breaches IEC 60825-1 retinal MPE by **$448\text{–}16{,}662\times$** (NOHD $10\text{–}122\text{ m}$), and hits the $0.10\text{ ppm}$ NIOSH $\text{O}_3$ ceiling in **$0.7\text{–}3.6\text{ min}$** (**SAFETY VETO** open-air).
- **Ultrasonic refractive-index gradients (Route D)** yield $\Delta n \le 9.65 \times 10^{-6}$ at $165\text{ dB SPL}$ and Fresnel $R \le 2.33 \times 10^{-11}$ ($>400\times$ dimmer than clean-air Rayleigh scatter) (`BLOCKED`).
- **Bio/chemiluminescence (Route H, paper-only)** peaks at $0.04\text{–}3.02\text{ cd/m}^2$ ($99\text{–}7{,}500\times$ below $300\text{ cd/m}^2$) with $\ge 25\text{ ms}$ kinetics (`BLOCKED` + **PERMANENT SAFETY VETO**).

**The winning physically defensible open-air architecture is `H-G2` (Hybrid 40 kHz Multi-Node Standing-Wave Acoustic Lattice + Global Phase Dither + Fast Galvo/AOD RGB Projection)**, using benign $0.8\text{–}1.5\text{ mm}$ EPS beads or $65\,\mu\text{m}$ 3M Scotchlite K1 hollow glass microspheres (non-inhalable, Mie scatter gain $\sim 10^{20}\times$ over air) paired with an IR/ToF proximity safety mute ($<115\text{ dB SPL}$ on hand approach).

---

## 2. Quantitative Feasibility Budgets (Verified via Python Kernels)

| Parameter | Target / Value | Kernel / Agent Source |
|---|---|---|
| Whole-globe luminous flux ($D=10\text{ cm}$, $300\text{ cd/m}^2$) | **$29.6\text{ lm}$** ($49\text{ mW}$ @ $532\text{ nm}$, $113.9\text{ mW}$ D65 RGB) | `optical-physicist`, `sim_photometric_link.py` |
| Pupil flux ($1\text{ mm}$ voxel @ $1.5\text{ m}$, $4\text{ mm}$ pupil) | **$5.83 \times 10^6\text{ photons/s}$** ($9.72 \times 10^4\text{/frame}$) | `sim_photometric_link.py` |
| $10\,\mu\text{m}$ Mie vs $1\text{ mm}^3$ STP air scattering gain | **$1.23 \times 10^4\times$** per volume ($10^{20}\times$ per particle) | `sim_photometric_link.py` |
| CGH 4K-SLM Space-Bandwidth deficit ($10\text{ cm}$, $120^\circ$) | **$6{,}863\text{–}18{,}700\times$** ($5.69\text{–}11.1 \times 10^{10}$ modes) | `sim_photometric_link.py`, `optical-physicist` |
| A1 Photophoretic single-particle speed deficit ($60\text{ Hz}$) | **$315\text{–}1{,}047\times$** (needs $N=315\text{–}1{,}048$ traps) | `sim_particle_trap_scan.py`, `optical-physicist` |
| A2 40 kHz MATD single-bead speed & frame path ($160\text{ dB}$) | $v_{\text{lat}}=4.15\text{ m/s}$, $6.91\text{ cm/frame}$ (**$35\text{–}150\times$ deficit**) | `acoustics-fluid`, `verify_acoustics_fluid.py` |
| B1 Air plasma power ($10\text{k}$ voxels @ $60\text{ Hz} = 600\text{ kHz}$) | **$58.9\text{ W}$** ($100\text{ fs}$) / **$5.89\text{ kW}$** ($5\text{ ns}$) | `sim_plasma_and_refractive.py`, `plasma-nonlinear` |
| D1 Ultrasonic $\Delta n$ ($145\text{–}165\text{ dB SPL}$) | **$9.65 \times 10^{-7}$ to $9.65 \times 10^{-6}$** | `sim_plasma_and_refractive.py`, `acoustics-fluid` |

---

## 3. Minimal Working Simulations (All Analytic Checks PASS)
- [sim_photometric_link.py](simulations/sim_photometric_link.py) — Rayleigh $r^6$ & Mie geometric limits `PASS` -> `.research/results/sim_photometric_link.json`
- [sim_particle_trap_scan.py](simulations/sim_particle_trap_scan.py) — Centripetal $60\text{ Hz}$ $1\text{ cm}$ & sphere norm `PASS` -> `.research/results/sim_particle_trap_scan.json`
- [sim_plasma_and_refractive.py](simulations/sim_plasma_and_refractive.py) — $94\text{ dB} \approx 1\text{ Pa}$ analytic limit `PASS` -> `.research/results/sim_plasma_and_refractive.json`
- [thermal_voxel_mapper.py](simulations/thermal_voxel_mapper.py) — AEROVOX Kelvin calibration & 16-particle band schedule -> `.research/results/thermal_voxel_map.json`
- [verify_acoustics_fluid.py](.research/agents/acoustics-fluid/verify_acoustics_fluid.py) — Gor'kov potential, nonlinear shock distance ($x_s=5.7\text{ cm}$ @ $160\text{ dB}$), & Rayleigh/Eckart streaming (`exit code 0`).

---

## 4. Reference Architecture (`H-G2`), INR BOM & Staged Lab Plan
> **SAFETY NOTICE:** All physical hardware stages below carry the mandatory label **`REQUIRES QUALIFIED SUPERVISION`** per [SAFETY.md](SAFETY.md).

### Architecture Summary
- **Acoustic Subsystem:** Opposed $16 \times 16$ ($512\text{ Tx}$ total) $40\text{ kHz}$ ultrasonic phased array ($12\text{–}20\text{ cm}$ cavity, FPGA phase controller at $10\text{–}20\text{ kHz}$ frame rate) generating a passive standing-wave lattice of $32\text{–}64$ nodes spaced $\ge \lambda_a = 8.58\text{ mm}$ apart (suppressing secondary Bjerknes coalescence), driven with small $O(1)$ global phase dither to trace local loops without $1/N_p$ focal splitting.
- **Optical Illumination:** $30\text{ kpps}$ XY galvo scanner + RGB diode laser ($450/520/638\text{ nm}$, Class 3B enclosed/baffled beam dump, $<2\text{ W}$ total) synchronized to bead phase coordinates.
- **Safety Interlock:** Dual-zone IR/ToF proximity curtain around the $10\text{ cm}$ volume dropping acoustic output below $115\text{ dB SPL}$ and shuttering RGB lasers within $<5\text{ ms}$ on hand entry.
- **Estimated Benchtop BOM (India):** ₹55,000 – ₹1,45,000 ($512\times$ MSO40/MA40S4S transducers ~₹28k, FPGA/STM32 + MOSFET drivers ~₹15k, PSU + 3D frame ~₹8k, RGB laser + galvo + ToF interlock ~₹35k–₹80k, EPS/Scotchlite K1 media <₹1.5k).

### Staged Lab Plan (`REQUIRES QUALIFIED SUPERVISION`)
1. **Stage L1:** Single-axis 1D standing-wave tube + $1.5\text{ mm}$ EPS bead acoustic stiffness & streaming measurement (SPL microphone $<115\text{ dB}$ outside guard).
2. **Stage L2:** $16 \times 16$ opposed $40\text{ kHz}$ array trapping $8\text{–}32$ EPS beads simultaneously; verify $\ge 8.6\text{ mm}$ anti-coalescence spacing and ToF mute latency ($<5\text{ ms}$).
3. **Stage L3:** Synchronized galvo RGB illumination of global phase-dithered lattice rendering a sparse $10\text{ cm}$ Earth wireframe at $\ge 60\text{ Hz}$ POV.
4. **Stage L4 (AEROVOX Thermal Integration):** Feed calibrated WebODM thermal GLB/OBJ output through `simulations/thermal_voxel_mapper.py` to render radiometric Kelvin hotspots with preserved temperature metadata.

---

## 5. Live 3D Observatory & Verification Status
- **URL:** `http://localhost:4173` ([observatory/server.mjs](observatory/server.mjs) + Three.js `0.170.0` SSE client).
- **Verified:** All static/vendor/API routes (`/`, `/src/main.js`, `/src/style.css`, `/vendor/three/build/three.module.js`, `/vendor/three/examples/jsm/controls/OrbitControls.js`, `/api/state`) returned **200 OK** with live snapshot (`8` ledger events, `17` bus messages, `5` agents, `9` hypotheses, `4` simulation results, `10` knowledge notes before final P5 append).
- **Host Limitation:** Automated Chrome browser check (`browser` subagent) could not attach because Chrome remote debugging (`DevToolsActivePort`) was not enabled on the host.
