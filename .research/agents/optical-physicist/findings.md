# Optical & Photophoretic Feasibility Findings (`optical-physicist`)

## 1. Photometric Link Budget at the Human Pupil
- **Ambient ($E_{\text{amb}} = 300\text{ lx}$, $\rho=0.2\text{–}0.7$):** $L_{\text{bg}} = 19.1\text{–}66.8\text{ cd/m}^2$. Target voxel luminance for Weber contrast $C \approx 6.3$: **$L_v = 300\text{ cd/m}^2$**.
- **Per-Voxel ($d_v = 1.5\text{ m}$, $d_p = 3\text{–}4\text{ mm}$):**
  - $0.25\text{ mm}$ voxel: $I_v = 1.47\times 10^{-5}\text{ cd}$, $I_e = 2.44\times 10^{-8}\text{ W/sr}$ ($532\text{ nm}$), $2.05\text{–}3.65\times 10^5\text{ photons/s}$ ($3.4\text{–}6.1\times 10^3$/frame).
  - $1.00\text{ mm}$ voxel: $I_v = 2.36\times 10^{-4}\text{ cd}$, $I_e = 3.90\times 10^{-7}\text{ W/sr}$ ($532\text{ nm}$), $3.28\text{–}5.83\times 10^6\text{ photons/s}$ ($5.5\text{–}9.7\times 10^4$/frame).
- **Whole-Globe Output ($D = 10\text{ cm}$):** $\Phi_v = \mathbf{29.6\text{ lm}} \implies \mathbf{49.0\text{ mW}}$ ($532\text{ nm}$) or **$\mathbf{113.9\text{ mW}}$** (D65 RGB).
- **Rayleigh vs. Mie:**
  - STP Air ($532\text{ nm}$): $\sigma_{\text{Ray}} = 5.17\times 10^{-31}\text{ m}^2\text{ mol}^{-1}$, $\beta_{\text{Ray}} = 1.30\times 10^{-5}\text{ m}^{-1} \implies$ `BLOCKED(Air Rayleigh requires P_avg = 3.78 MW at 532 nm for 49 mW scattered from 1 mm path)`.
  - Mie ($10\,\mu\text{m}$ sphere): $\sigma_{\text{ext}} \approx 1.57\times 10^{-10}\text{ m}^2$, $\sigma_{\text{wide}} \approx 5\times 10^{-11}\text{ m}^2$ ($10^{20}\times$ air molecule; $\mathbf{2\text{–}3\text{ W}}$ RGB in $20\,\mu\text{m}$ waist).

## 2. Route A1: Photophoretic Optical Trap Scanning
- $10\,\mu\text{m}$ cellulose ($0.785\text{ ng}$) / hollow glass ($0.105\text{ ng}$); $F_{\text{ph,max}} \sim 4\text{–}10\text{ nN}$ balanced by Schiller-Naumann drag ($4.0\text{–}6.2\text{ nN}$) at **$v_{\max} \approx 1.8\text{–}3.0\text{ m/s}$**.
- $D = 10\text{ cm}$ @ $60\text{ Hz}$ ($p=1\text{–}2\text{ mm}$): $L_{\text{path}} = 15.71\text{–}31.42\text{ m/frame} \implies v_{\text{req},1} = 942.5\text{–}1,885\text{ m/s}$.
  - `BLOCKED(Single-particle photophoretic scan speed v_req = 943-1,885 m/s vs v_max = 1.8-3.0 m/s: 315x-1,047x deficit)`
  - Swarm size: **$N = 315\text{–}524$** ($2\text{ mm}$) or **$629\text{–}1,048$** ($1\text{ mm}$), $6\text{–}94\text{ W}$ across $\ge 315$ dynamic 3D traps.
  - Draft limit: `BLOCKED(Unenclosed trap stability fails at v_draft > 0.5-1.0 m/s and collective thermal plume 0.3-0.7 m/s)`.

## 3. Route E: Aerial Real-Image Optics
- Étendue ($D = 10\text{ cm}$, $\Omega = 2.094\text{–}3.142\text{ sr}$): $G = 2.09\times 10^{-2}\text{–}3.14\times 10^{-2}\text{ m}^2\cdot\text{sr}$; SBP at $532\text{ nm}$: $S = 7.40\times 10^{10}\text{–}1.11\times 10^{11}$ modes ($1.55\times 10^{11}$ at $450\text{ nm}$).
- **SLM-CGH:** `BLOCKED(SBP gap = 8,900x-18,700x vs 8.29Mpix 4K SLM; 13-21 Terapixels/s at 60 Hz RGB)`.
- **AIRR:** $90^\circ\text{–}120^\circ$ FWHM, $\eta = 7.7\%\text{–}19.3\%$, `BLOCKED(External half-mirror + retroreflector footprint >= 62-79 cm + separate 3D source)`.
- **DCRA / ASKA3D:** `BLOCKED(Viewing cone 40-80 deg vs >=120 deg requirement + >=40-65 cm 45-deg plate)`.
- **HOE:** `BLOCKED(Bragg selectivity 2-10 deg requires >=60-120 multiview projectors + >=60 cm combiner)`.
- **Metasurfaces:** `BLOCKED(Active tunable metasurfaces <=1e4 pixels vs 7.4e10 dynamic modes)`.
