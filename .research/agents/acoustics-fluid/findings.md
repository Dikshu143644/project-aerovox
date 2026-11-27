# Acoustics & Fluid Dynamics Findings (`acoustics-fluid`)

**Programme:** AERIAL-VOXEL / Project AEROVOX  
**Target Benchmark:** Full-colour 3D luminous Earth globe, $D \ge 10\text{ cm}$, azimuth $\ge 120^\circ$ (goal $360^\circ$), refresh $\ge 60\text{ Hz}$ ($T_{\text{frame}} = 16.67\text{ ms}$) in unenclosed open air  
**Ambient Baseline:** Dry/room air at $T_0 = 293.15\text{ K}$ ($20^\circ\text{C}$), $P_0 = 101{,}325\text{ Pa}$, $\gamma = 1.4$, $\rho_0 = 1.204\text{ kg/m}^3$, $c_0 = 343.0\text{ m/s}$, $Z_0 = \rho_0 c_0 = 413.0\text{ Rayl}$, $\mu_a = 1.825 \times 10^{-5}\text{ Pa}\cdot\text{s}$, $\nu_a = 1.516 \times 10^{-5}\text{ m}^2/\text{s}$, $p_{\text{ref}} = 20\,\mu\text{Pa}$.  
**Verification Code:** [`verify_acoustics_fluid.py`](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/acoustics-fluid/verify_acoustics_fluid.py) (all numbers below verified by execution on 2026-11-28).

---

## Executive Summary & Hypothesis Verdicts

| Route / ID | Mechanism | Verdict Status | Confidence | Primary Quantified Physical Barrier (for $\ge 10\text{ cm}$, 60 Hz Globe) |
|---|---|---|---|---|
| **Route A2 (`H-A2`)** | 40 kHz MATD Acoustophoretic Trap | `PLAUSIBLE` (with parallel swarm / reduced duty) | `0.85` | **Single-particle path-speed ceiling:** Lateral 3D twin-trap acceleration $a_{\text{lat}} \approx 135\text{--}338\text{ m/s}^2$ ($158\text{--}162\text{ dB SPL}$) limits drag-saturated speed to $3.3\text{--}5.2\text{ m/s}$, giving $L_{\max} \le 5.5\text{--}8.7\text{ cm}$ per $16.67\text{ ms}$ frame vs. $31.4\text{ cm}$ (1 equator) or $2.98\text{--}10.5\text{ m}$ (globe surface) — a **$35\text{--}150\times$ single-particle deficit**. Fixed-array $N_p$-splitting scales total swarm path only as $\sqrt{N_p}$ ($a_{\text{lat}} \propto 1/N_p$). |
| **Route D (`H-D1`)** | Ultrasonic Refractive-Index Gradients ($\Delta n$ in Air) | `BLOCKED(ewald-sphere-momentum-mismatch-and-sub-ppm-delta-n)` | `0.90` | **Visibility without rear Schlieren knife-edge:** Even at $160\text{--}165\text{ dB SPL}$, $\Delta n_{\text{pk}} = 5.4 \times 10^{-6}\text{--}9.7 \times 10^{-6}$, deflection $\theta_{\text{defl}} \le 7.1 \times 10^{-5}\text{ rad}$ ($0.004^\circ$), and 1st-order diffraction angle at $40\text{ kHz}$ is $0.0036^\circ$. Wide-angle ($\ge 30^\circ$) Bragg scattering of $532\text{ nm}$ light requires $f_a \approx 334\text{ MHz}$ (attenuated in $\mu\text{m}$); upper-bound Fresnel interface reflectivity $R \sim (\Delta n/2)^2 \le 2.3 \times 10^{-11}$, buried beneath clean-air Rayleigh scattering ($\sim 10^{-8}\text{ sr}^{-1}$ over 1 cm). |
| **Route F (`H-F1`)** | Laminar Aerosol Curtains & Vortex-Ring Mist | `BLOCKED(planar-topology-and-evaporation-vs-haze-catch22)` | `0.85` | **2D sheet topology + droplet lifetime/haze catch-22:** Unshrouded $3\text{ mm}$ jets ($\text{Re}_b = 198$) trip to Kelvin–Helmholtz turbulence above $\text{Re}_{\text{crit}} \approx 30\text{--}50$ ($2.5\text{--}6.9\text{ cm}$ wide at $10\text{--}30\text{ cm}$ throw). Pure $\text{H}_2\text{O}$ droplets ($1\text{--}3\,\mu\text{m}$) evaporate in $1.6\text{--}14.3\text{ ms}$ at $50\%\text{ RH}$, while persistent glycol droplets accumulate room haze; a $10\text{ cm}$ 3D mist volume at sheet-level density ($\tau_{\text{sheet}} = 0.05\text{--}0.15$) reaches $\tau_{\text{10cm}} = 1.0\text{--}3.0$ ($T = 5\text{--}37\%$, opaque cloud). |

---

## 1. Route A2 — MATD 40 kHz Acoustophoretic Trap (`H-A2`)

### 1.1 Gor'kov Radiation Potential & Peak Trapping Force
At $f_a = 40.0\text{ kHz}$, the acoustic wavelength in $20^\circ\text{C}$ air is $\lambda_a = c_0 / f_a = 8.575\text{ mm}$ and wavenumber $k_a = 2\pi / \lambda_a = 732.73\text{ rad/m}$. For a sphere of radius $a$ in a time-harmonic acoustic field (Gor'kov 1962, verified in Hirayama et al., *Nature* **575**, 320–323, 2019, DOI: [`10.1038/s41586-019-1739-5`](https://doi.org/10.1038/s41586-019-1739-5), retrieved 2026-11-28):

$$U(\mathbf{r}) = 2\pi a^3 \rho_0 \left[ \frac{f_1}{3 \rho_0^2 c_0^2} \langle p^2 \rangle - \frac{f_2}{2} \langle v^2 \rangle \right], \qquad \mathbf{F}(\mathbf{r}) = -\nabla U(\mathbf{r})$$

where the monopole and dipole scattering contrast factors are:

$$f_1 = 1 - \frac{\rho_0 c_0^2}{\rho_p c_p^2}, \qquad f_2 = \frac{2(\rho_p - \rho_0)}{2\rho_p + \rho_0}$$

For an expanded polystyrene (EPS) sphere ($\rho_p = 20\text{ kg/m}^3$, effective cellular sound speed $c_p \approx 500\text{ m/s}$):
- $f_1 = 0.9717$, $f_2 = 0.9123$, and combined contrast factor $\Phi = \frac{f_1}{3} + \frac{f_2}{2} = 0.7801$.
- For a $d_p = 2.0\text{ mm}$ ($a = 1.0\text{ mm}$) bead: mass $m_p = 83.78\,\mu\text{g}$, dimensionless size parameter $k_a a = 0.733$. Because the bead spans $46.7\%$ of a $\lambda_a/2 = 4.288\text{ mm}$ half-wave cell, spatial averaging across the sphere volume reduces the point-Rayleigh Gor'kov force by finite-$k_a a$ factor $S(k_a a) = 3[\sin(2k_a a) - 2k_a a\cos(2k_a a)]/(2k_a a)^3 = 0.801$.

In an ideal 1D standing wave $p(z,t) = P_{\text{pk}} \cos(k_a z)\cos(\omega_a t)$ (where $P_{\text{pk}} = \sqrt{2}\,P_{\text{rms}}$ is the antinode peak pressure), the bead traps at pressure nodes ($\sin^2(k_a z) = 1$) with potential well depth $\Delta U$ and peak axial restoring force $F_{z,\max}$ (at $\lambda_a/8 = 1.07\text{ mm}$ from the node):

$$\Delta U = \frac{\pi a^3 P_{\text{pk}}^2}{\rho_0 c_0^2} \Phi \, S(k_a a), \qquad F_{z,\max} = k_a \Delta U = \frac{\pi a^3 k_a P_{\text{pk}}^2}{\rho_0 c_0^2} \Phi \, S(k_a a)$$

Because a 3D **twin-trap** or focused bottle-trap must sacrifice part of the coherent aperture to form a phase vortex / lateral waist $w_0 \sim \lambda_a$ (vs. axial scale $1/(2k_a) = \lambda_a / 4\pi$), the **lateral** trapping force is empirically and geometrically weaker than the ideal 1D axial standing wave by $\eta_{\text{lat}} \approx 0.22\times$ (matching Hirayama et al. 2019's observed $v_{\text{ax}}/v_{\text{lat}} = 8.75/3.75 = 2.33 \implies F_{\text{ax}}/F_{\text{lat}} \approx 2.33^2 = 5.4\times$).

### 1.2 SPL Sweep, Max Acceleration, Drag-Limited Speed & 60 Hz Closed-Loop Path
In motion, a $2.0\text{ mm}$ bead at $v = 2\text{--}9\text{ m/s}$ has particle Reynolds number $\text{Re}_p = d_p v / \nu_a \approx 260\text{--}1200$ ($C_D \approx 0.55$). Equating quadratic drag $F_D = \frac{1}{2}\rho_0 C_D (\pi a^2) v^2$ to $m_p a_{\max}$ gives the drag-limited steady velocity $v_{\text{drag}} = \sqrt{\frac{8 a \rho_p a_{\max}}{3 \rho_0 C_D}}$. For a closed circular loop of diameter $D$ at $f_{\text{frame}} = 60\text{ Hz}$ ($T = 16.67\text{ ms}$), centripetal acceleration $a_c = 2\pi^2 D / T^2$ caps maximum loop diameter at $D_{\text{circ}} = a_{\text{lat}} T^2 / (2\pi^2)$, while linear speed caps 1-frame travel at $L_{\text{60Hz},v} = v_{\text{lat}} T$.

| Antinode SPL (dB) | $P_{\text{rms}}$ (Pa) | $P_{\text{pk}}$ (Pa) | $F_{z,\text{corr}}$ (mN) | $a_{z,\text{corr}}$ ($\text{m/s}^2$) | $a_{\text{lat},3\text{D}}$ ($\text{m/s}^2$) | $v_{\text{lat}}$ ($v_{\text{ax}}$) (m/s) | $D_{\text{circ},\text{lat}}$ @ 60 Hz | $L_{\text{60Hz},v}$ |
|---|---|---|---|---|---|---|---|---|
| 150 | 632.5 | 894.4 | 0.008 | 97.0 | 21.3 | 1.31 (2.8) | 0.30 mm | 2.18 cm |
| 155 | 1124.7 | 1590.5 | 0.026 | 306.7 | 67.5 | 2.33 (5.0) | 0.95 mm | 3.88 cm |
| 158 | 1588.7 | 2246.7 | 0.051 | 611.9 | 134.6 | 3.29 (7.0) | 1.89 mm | 5.49 cm |
| **160** | **2000.0** | **2828.4** | **0.081** | **969.7** | **213.3** | **4.15 (8.8)** | **3.00 mm** | **6.91 cm** |
| 162 | 2517.9 | 3560.8 | 0.129 | 1536.9 | 338.1 | 5.22 (11.1) | 4.76 mm | 8.70 cm |
| 165 | 3556.6 | 5029.7 | 0.257 | 3066.6 | 674.6 | 7.37 (15.7) | 9.49 mm | 12.29 cm |

*Status:* `DEMONSTRATED` physics calibrated to Hirayama et al. (2019) ($160\text{ dB}$ twin-trap baseline gives $v_{\text{lat}} = 4.15\text{ m/s}$ vs. $3.75\text{ m/s}$ measured; $v_{\text{ax}} = 8.84\text{ m/s}$ vs. $8.75\text{ m/s}$ measured; trap well depth $\Delta U = 0.11\,\mu\text{J}$, axial stiffness $k_z = 0.119\text{ N/m}$, $f_{\text{res},z} = 190\text{ Hz}$, $f_{\text{res},\text{lat}} = 73\text{ Hz}$).

**Particle Size Optimum ($160\text{ dB SPL}$, $\rho_p = 20\text{ kg/m}^3$):**
- $d_p = 1.0\text{ mm}$ ($k_a a = 0.366$, $S = 0.947$): $a_{\text{lat}} = 252.3\text{ m/s}^2$, $v_{\text{lat}} = 3.19\text{ m/s}$ (drag/mass ratio hurts speed).
- $d_p = 2.0\text{ mm}$ ($k_a a = 0.733$, $S = 0.801$): $a_{\text{lat}} = 213.3\text{ m/s}^2$, $v_{\text{lat}} = 4.15\text{ m/s}$ (optimal balance of optical cross-section & speed).
- $d_p = 3.0\text{ mm}$ ($k_a a = 1.099$, $S = 0.593$): $a_{\text{lat}} = 158.0\text{ m/s}^2$, $v_{\text{lat}} = 4.37\text{ m/s}$ (finite-$k_a a$ drop-off begins stalling speed).

### 1.3 Transducer Array SPL, Power & Nonlinear Saturation Ceiling
For a dual opposing 512-transducer array (two $16 \times 16$ boards of $40\text{ kHz}$ Murata MA40S4S transducers at $10\text{ mm}$ pitch, $H = 20\text{ cm}$ gap, $r_{\text{avg}} = 12\text{ cm}$):
- **Ideal linear coherent sum** at $20\text{ V}_{\text{pp}}$ ($7.07\text{ V}_{\text{rms}}$) with directivity $D_{\text{avg}} \approx 0.72$ and twin-trap splitting $\eta_{\text{twin}} \approx 0.55$ would predict $P_{\text{rms}} \approx 7{,}168\text{ Pa}$ ($171.1\text{ dB}$) at $P_{\text{elec}} \approx 51\text{ W}$ ($P_{\text{ac}} \approx 12.8\text{ W}$, $25\%$ efficiency); at $28.3\text{ V}_{\text{pp}}$, $P_{\text{elec}} \approx 102\text{ W}$ ($P_{\text{ac}} \approx 25.6\text{ W}$).
- **Nonlinear Shock Saturation Ceiling:** In real air, acoustic nonlinearity $\beta_{\text{nl}} = (\gamma+1)/2 = 1.2$ steepens a $40\text{ kHz}$ wave into an N-wave shock over shock-formation distance:
  $$x_s = \frac{\rho_0 c_0^3}{\beta_{\text{nl}} \omega_a P_{\text{pk}}}$$
  At $160\text{ dB}$ ($P_{\text{pk}} = 2828\text{ Pa}$), $x_s = 5.7\text{ cm}$; at $165\text{ dB}$ ($5030\text{ Pa}$), $x_s = 3.2\text{ cm}$ — both **shorter than the $12\text{ cm}$ array-to-focus propagation distance**! Once $r > x_s$, fundamental $40\text{ kHz}$ energy cascades into $80/120/160\text{ kHz}$ harmonics where thermoviscous attenuation ($\alpha \propto f^2$) is $4\text{--}16\times$ stronger. Combined with wide-angle transducer beam roll-off and phase-quantization losses, this imposes a practical open-air focal ceiling of $\sim 160\text{--}164\text{ dB SPL}$ ($P_{\text{rms}} \approx 2{,}000\text{--}3{,}200\text{ Pa}$).

### 1.4 Comparison to the $\ge 10\text{ cm}$, 60 Hz Earth Globe Target
- **Single equatorial circle** ($D = 10\text{ cm}$): circumference $L_{\text{eq}} = 31.4\text{ cm}$. At $60\text{ Hz}$, this requires $v = 18.8\text{ m/s}$ and $a_c = 7{,}106\text{ m/s}^2$ — **$33\times$ above** lateral $a_{\text{lat}} = 213\text{ m/s}^2$ at $160\text{ dB}$!
- **Sparse 3D wireframe globe** (6 meridians + 5 latitude parallels): $L_{\text{wire}} = 2.98\text{ m}$ (**$43\times$ above** $L_{\text{60Hz},v} = 6.91\text{ cm}$).
- **Dense 3D surface scan** ($3\text{ mm}$ voxel pitch over $\pi D^2 = 314.2\text{ cm}^2$): $L_{\text{dense}} = 10.47\text{ m}$ (**$151\times$ above** $6.91\text{ cm}$).

### 1.5 Acoustic Streaming, Thermal Turbulence & Multi-Particle Swarm Limits
- **Acoustic Streaming (`DEMONSTRATED`):** At $160\text{ dB}$ ($v_{\text{ac},\text{pk}} = 6.85\text{ m/s}$), the Stokes/Schlichting viscous boundary layer around the bead is $\delta_\nu = \sqrt{2\nu_a / \omega_a} = 11.0\,\mu\text{m}$, driving micro-streaming $u_{\text{Rayleigh}} = \frac{3}{8} v_{\text{ac},\text{pk}}^2 / c_0 = 5.1\text{ cm/s}$. Macroscopically, air absorption ($\alpha_{40\text{k}} \approx 0.15\text{ Np/m}$ plus shock-harmonic loss) deposits momentum into an **Eckart/Stuart acoustic wind jet** $u_{\text{jet}} \sim \sqrt{2\alpha I L / (\rho_0 c_0)} \approx 0.73\text{ m/s}$ (exceeding $1\text{ m/s}$ with harmonic absorption). Coupled with transducer board heating ($\sim 40\text{--}80\text{ W}$ dissipative heat creating $\sim 0.1\text{--}0.3\text{ m/s}$ convective plumes), this exerts erratic drag gusts on low-mass beads and destroys unenclosed aerosol clouds.
- **Rayleigh Diffraction & Secondary Bjerknes Minimum Spacing:** For array $\text{NA} = \sin(45^\circ) = 0.707$, the acoustic Rayleigh focal spot is $\Delta x_{\text{Rayleigh}} = 0.61\lambda_a / \text{NA} = 7.40\text{ mm}$ (standing-wave nodal pitch $\lambda_a/2 = 4.29\text{ mm}$). At nodal separation $d$, dipole secondary Bjerknes force $F_{\text{B}} \approx 6\pi \rho_0 a^6 v_{\text{ac,rms}}^2 / d^4$ is $8.7\%$ of $F_{\text{lat}}$ at $d = 4.3\text{ mm}$, dropping to $0.5\%$ at $d = 8.6\text{ mm}$ ($\lambda_a$). Practical collision-free independent control requires $d_{\min} \ge 1.0\text{--}1.5\,\lambda_a \approx 8.6\text{--}13\text{ mm}$ (consistent with Marzo & Drinkwater, *PNAS* 2019).
- **Fixed-Array $N_p$-Splitting Penalty:** Sharing a fixed 512-transducer aperture across $N_p$ simultaneous focal traps splits field amplitude as $P_{\text{trap}} \propto 1/\sqrt{N_p}$, so $F_{\text{trap}}$ and $a_{\text{lat}}$ drop as $1/N_p$, and drag-limited speed drops as $1/\sqrt{N_p}$:
  - $N_p = 1$: $a_{\text{lat}} = 213.3\text{ m/s}^2$, $v_{\text{lat}} = 4.15\text{ m/s}$, total swarm path/frame $= 6.9\text{ cm}$
  - $N_p = 16$: $a_{\text{lat}} = 13.3\text{ m/s}^2$, $v_{\text{lat}} = 1.04\text{ m/s}$, total swarm path/frame $= 27.6\text{ cm}$ (barely $> 1g$, vulnerable to $0.7\text{ m/s}$ streaming!)
  - $N_p = 64$: $a_{\text{lat}} = 3.3\text{ m/s}^2$ ($< 1g$, **trap collapses under gravity!**).
  **Consequence:** High-speed parallel swarms ($N_p \ge 45\text{--}150$ beads needed to reach $3\text{--}10\text{ m}$/frame) require scaling transducer count linearly ($M \propto N_p$, i.e. $5{,}000\text{--}25{,}000$ transducers) OR trapping a quasi-static/slowly-oscillating 3D lattice of beads in global standing-wave nodes rather than independent high-acceleration focal points.

---

## 2. Route D — Ultrasonic Refractive-Index Gradients in Air (`H-D1`)

*Context:* Evaluates opto-acoustic refractive modulation in free air as proposed in Vishwakarma (Preprint, March 2026, ResearchGate: *"Mid-Air Volumetric Display via Ultrasonically Induced Refractive-Index Gradients: Concept, Quantitative Feasibility, and Limitations of Opto-Acoustic Modulation in Free Air"*, retrieved 2026-11-28).

### 2.1 Gladstone–Dale Perturbation, Beam Deflection & Phase Shift
In air at $\lambda_{\text{opt}} \approx 532\text{--}550\text{ nm}$, Gladstone–Dale constant $K = 2.26 \times 10^{-4}\text{ m}^3/\text{kg}$ gives ambient $n_0 - 1 = K\rho_0 = 2.721 \times 10^{-4}$. For adiabatic ultrasonic compression, $\Delta\rho / \rho_0 = \Delta P / (\gamma P_0)$, so:

$$\Delta n_{\text{pk}} = K \rho_0 \frac{P_{\text{pk}}}{\gamma P_0} = 1.918 \times 10^{-9}\text{ Pa}^{-1} \cdot P_{\text{pk}}$$

Across an interaction zone $L_{\text{int}} = 1.0\text{ cm}$ at $40\text{ kHz}$, peak transverse ray deflection is $\theta_{\text{defl}} \approx L_{\text{int}} k_a \Delta n_{\text{pk}}$, and Raman–Nath optical phase modulation at $\lambda_{\text{opt}} = 532\text{ nm}$ is $\phi_{\text{RN}} = \frac{2\pi}{\lambda_{\text{opt}}} \Delta n_{\text{pk}} L_{\text{int}}$:

| SPL (dB) | $P_{\text{rms}}$ (Pa) | $P_{\text{pk}}$ (Pa) | $\Delta\rho/\rho_0$ | $\Delta n_{\text{pk}}$ | $\theta_{\text{defl}}$ (rad) | $\phi_{\text{RN}}$ (rad) | Shock $x_s$ (40 kHz) | Upper-Bound $R_{\text{Fresnel}}$ |
|---|---|---|---|---|---|---|---|---|
| 140 | 200.0 | 282.8 | $1.99 \times 10^{-3}$ | $5.43 \times 10^{-7}$ | $3.98 \times 10^{-6}$ | 0.064 | 57.0 cm | $7.36 \times 10^{-14}$ |
| 150 | 632.5 | 894.4 | $6.31 \times 10^{-3}$ | $1.72 \times 10^{-6}$ | $1.26 \times 10^{-5}$ | 0.203 | 18.0 cm | $7.36 \times 10^{-13}$ |
| 155 | 1124.7 | 1590.5 | $1.12 \times 10^{-2}$ | $3.05 \times 10^{-6}$ | $2.24 \times 10^{-5}$ | 0.360 | 10.1 cm | $2.33 \times 10^{-12}$ |
| 160 | 2000.0 | 2828.4 | $1.99 \times 10^{-2}$ | $5.43 \times 10^{-6}$ | $3.98 \times 10^{-5}$ | 0.641 | 5.7 cm | $7.36 \times 10^{-12}$ |
| 165 | 3556.6 | 5029.7 | $3.55 \times 10^{-2}$ | $9.65 \times 10^{-6}$ | $7.07 \times 10^{-5}$ | 1.139 | 3.2 cm | $2.33 \times 10^{-11}$ |
| 170 | 6324.6 | 8944.3 | $6.31 \times 10^{-2}$ | $1.72 \times 10^{-5}$ | $1.26 \times 10^{-4}$ | 2.026 | 1.8 cm | $7.36 \times 10^{-11}$ |

### 2.2 Quantified Visibility Barrier Without a Rear Schlieren Knife-Edge
Even though $\phi_{\text{RN}} \sim 0.64\text{--}1.14\text{ rad}$ at $160\text{--}165\text{ dB}$ can diffract $\sim 10\text{--}25\%$ of a collimated laser into Raman–Nath orders **in transmission**, Route D fails as an open-air wide-angle ($\ge 120^\circ$) volumetric display for two hard physical reasons (`BLOCKED`, confidence `0.90`):
1. **Ewald-Sphere Momentum Mismatch:** The 1st-order diffraction angle is $\theta_{\text{diff}} = \lambda_{\text{opt}} / \lambda_a$:
   - At $40\text{ kHz}$ ($\lambda_a = 8.575\text{ mm}$): $\theta_{\text{diff}} = 0.00355^\circ$ ($62\,\mu\text{rad}$).
   - At $200\text{ kHz}$ ($\lambda_a = 1.715\text{ mm}$): $\theta_{\text{diff}} = 0.0178^\circ$.
   - At $1.0\text{ MHz}$ ($\lambda_a = 0.343\text{ mm}$, attenuated at $\sim 1.6\text{ dB/cm}$): $\theta_{\text{diff}} = 0.0889^\circ$.
   - Scattering $532\text{ nm}$ photons by even $\theta = 30^\circ$ requires Bragg grating momentum $q = 2 k_{\text{opt}}\sin(15^\circ) = 6.11 \times 10^6\text{ m}^{-1}$, i.e., **$\lambda_a = 1.03\,\mu\text{m}$ ($f_a = 333.7\text{ MHz}$)** — unphysical in ambient air because gas mean free path $\ell_{\text{mfp}} \approx 68\text{ nm}$ attenuates $>100\text{ MHz}$ sound within micrometers.
2. **Rayleigh–Gans Contrast Deficit vs. Ambient Air Background:** Because a smooth ultrasonic wave is band-limited to $|\mathbf{q}| \le k_a$, off-axis Rayleigh–Gans scattering into $\theta > 1^\circ$ is exponentially suppressed ($\propto e^{-(q w_0)^2/2} \approx 0$). Even in the absolute best-case limit of an infinitely sharp shock discontinuity of step $\Delta n = 9.65 \times 10^{-6}$ ($165\text{ dB}$), Fresnel reflectivity is $R = (\Delta n / 2)^2 = 2.33 \times 10^{-11}$. By contrast, **clean-air Rayleigh scattering** ($\beta_{\text{Ray}} \approx 1.2 \times 10^{-5}\text{ m}^{-1}$ at $532\text{ nm}$) scatters $1.2 \times 10^{-7}$ of the illuminating beam over just $1\text{ cm}$ ($\sim 9.6 \times 10^{-9}\text{ sr}^{-1}$ isotropically) — **$> 400\times$ brighter** than the upper-bound acoustic discontinuity reflection, rendering the entire beam path a brighter uniform Rayleigh streak than any ultrasonic voxel! Without a rear Schlieren knife-edge/spatial filter blocking the unscattered DC beam, contrast in ambient light is $\ll 10^{-3}$ (invisible).

---

## 3. Route F — Laminar Aerosol Curtains & Vortex-Ring Mist (`H-F1`)

### 3.1 Jet/Curtain Fluid Dynamics over 10–30 cm Throw
For a $b_0 = 3.0\text{ mm}$ planar aerosol nozzle at $U_0 = 1.0\text{ m/s}$:
- Slot Reynolds number: $\text{Re}_b = U_0 b_0 / \nu_a = 197.9$.
- **Unshrouded shear instability:** Inflectional planar jets transition via Kelvin–Helmholtz instability at $\text{Re}_{\text{crit}} \approx 30\text{--}50$, breaking down within $z \approx 2\text{--}5\text{ cm}$ into a turbulent spreading width $b_{\text{turb}} = b_0 + 0.22 z$: **$2.5\text{ cm}$ at $z=10\text{ cm}$, $4.7\text{ cm}$ at $z=20\text{ cm}$, $6.9\text{ cm}$ at $z=30\text{ cm}$**.
- **Sheath-stabilized laminar curtain** (dual clean co-flow air curtains, Displair/Leia architecture): Laminar viscous diffusion broadens the inner sheet by $\delta_\nu = \sqrt{\nu_a z / U_0} = \mathbf{1.23\text{ mm}}$ ($z=10\text{ cm}$), **$\mathbf{1.74\text{ mm}}$** ($z=20\text{ cm}$), and **$\mathbf{2.13\text{ mm}}$** ($z=30\text{ cm}$). However, even a mild $0.15\text{ m/s}$ indoor HVAC draft deflects a $1.0\text{ m/s}$ curtain by **$1.5\text{--}4.5\text{ cm}$** across $10\text{--}30\text{ cm}$, and a curtain remains geometrically **2D** (planar/cylindrical sheet), not a 3D volumetric globe.
- **Vortex-Ring Mist** (Tokuda et al., Univ. of Tokyo, retrieved 2026-11-28): A $D_r = 5\text{ cm}$ vortex ring ($a_r/R_r = 0.2$, $U_r = 1.5\text{ m/s}$, stroke ratio $L/D \le 3.8$) carries circulation $\Gamma = 0.137\text{ m}^2/\text{s}$ ($\text{Re}_\Gamma = 9{,}040$) and stays coherent over $10\text{--}30\,D_r$ ($0.5\text{--}1.5\text{ m}$), but moves **ballistically at $2.50\text{ cm}$ per $16.67\text{ ms}$ frame** — acting as a flying 2D puff rather than a stationary $10\text{ cm}$ 3D voxel matrix.

### 3.2 Droplet Settling, $D^2$ Evaporation Lifetime & Optical Depth Catch-22
Evaluating $1\text{--}10\,\mu\text{m}$ droplets at $20^\circ\text{C}$, $50\%\text{ RH}$ (Cunningham-corrected Stokes settling; Maxwell $D^2$-law evaporation for pure $\text{H}_2\text{O}$ with wet-bulb depression $T_{\text{wb}} = 13.8^\circ\text{C}$, $\Delta\rho_v = 3.25\times 10^{-3}\text{ kg/m}^3$, vs. isothermal and propylene glycol $P_{\text{vap}} = 11\text{ Pa}$):

| $d_p$ ($\mu\text{m}$) | Slip $C_c$ | Stokes $v_s$ (mm/s) | $t_{\text{evap}}$ ($\text{H}_2\text{O}$, wet-bulb) | $t_{\text{evap}}$ ($\text{H}_2\text{O}$, isothermal) | $t_{\text{evap}}$ (Propylene Glycol) |
|---|---|---|---|---|---|
| 1.0 | 1.17 | 0.0349 | **1.59 ms** | 0.60 ms | 0.04 s |
| 2.0 | 1.09 | 0.1294 | **6.34 ms** | 2.38 ms | 0.16 s |
| 3.0 | 1.06 | 0.2834 | **14.28 ms** | 5.36 ms | 0.36 s |
| 5.0 | 1.03 | 0.7703 | **39.65 ms** | 14.90 ms | 0.99 s |
| 10.0 | 1.02 | 3.0302 | **158.61 ms** | 59.59 ms | 3.97 s |

**Key Trade-off & Mie Optical Depth Barrier ($d_p = 3\,\mu\text{m}$, $Q_{\text{ext}} = 2.15$, $C_{\text{ext}} = 1.52 \times 10^{-11}\text{ m}^2$):**
- **Evaporation vs. Haze:** Pure $1\text{--}3\,\mu\text{m}$ water droplets evaporate in $1.6\text{--}14.3\text{ ms}$ (far shorter than the $100\text{--}300\text{ ms}$ throw!), requiring $100\%\text{ RH}$ core saturation; conversely, glycol/glycerol droplets ($t_{\text{evap}} \sim 0.4\text{--}100\text{ s}$) persist into the room and create stray scattering haze.
- **Transparency vs. 3D Volume Depth:** A $5\text{ mm}$ laminar sheet with $\tau_{\text{sheet}} = 0.05\text{--}0.15$ ($T = 95.1\text{--}86.1\%$, $n = 0.66\text{--}1.97 \times 10^{12}\text{ m}^{-3}$, liquid mass $9.3\text{--}27.9\text{ g/m}^3$) scatters $5\text{--}14\%$ cleanly in 2D. Extending that same aerosol density across a **$10\text{ cm}$ 3D globe** yields $\tau_{10\text{cm}} = 1.0\text{--}3.0$ ($T = 36.8\%\text{ down to }4.98\%$) — an opaque, multiple-scattering fog bank with severe self-occlusion and beam-halo washout!

---

## 4. Hybrid Mitigation Concepts (Route G Proposals)

1. **H-G2: Acoustic Standing-Wave Lattice + Fast Steered RGB Laser (`Route A2 + Optical`):** Instead of dragging 1 bead at $7{,}106\text{ m/s}^2$, trap $N_p = 32\text{--}128$ sub-millimetre ($\sim 0.5\text{--}0.8\text{ mm}$) low-density beads/microballoons in *natural passive standing-wave nodes* (only $O(1)$ global phase modulation for $\pm 2\text{ mm}$ micro-dither at $60\text{ Hz}$ to fill nodal gaps, avoiding $1/N_p$ focal power splitting!) and address full RGB colour via high-speed galvo/AOD laser projection. *Needs optical/materials check on nodal fill-factor and bead occlusion.*
2. **H-G3: Acousto-Photophoretic Hybrid (`Route A1 + A2`):** Use a low-frequency ($25\text{--}40\text{ kHz}$) broad acoustic levitation potential solely to cancel $1g$ gravity and damp convective streaming for a swarm of $0.2\text{--}0.5\text{ mm}$ high-albedo/absorptive Janus particles, while fast-steered optical photophoretic beams drive lateral high-acceleration bursts without $N_p$-way acoustic DOF splitting.
3. **H-G4: Vortex-Ring / Laminar-Sheath Dual-Wavelength Upconversion Mist (`Route C + F`):** Overcome Route F's linear scattering haze ($\tau_{10\text{cm}} \sim 1\text{--}3$) by dropping aerosol optical depth to $\tau_{10\text{cm}} \le 0.05$ ($T \ge 95\%$) using transparent non-scattering vapour or sub-$100\text{ nm}$ Rayleigh upconversion nanoparticles/dye mist in a sheath-confined flow, excited at crossed NIR beams (eliminates single-beam streak, only emits at intersection). *Requires safety/materials audit by `materials-safety-redteam` and two-photon cross-section check by `plasma-nonlinear`.*
4. **Route D Pivot (if pursued at all):** Drop free-air wide-angle claims; restrict Route D solely to a **transmission Schlieren/phase-hologram modulator** coupled with Route E external optics (e.g., retroreflector or Fourier spatial filter), where $\phi_{\text{RN}} \approx 0.64\text{--}1.14\text{ rad}$ at $160\text{--}165\text{ dB}$ is genuinely useful.
