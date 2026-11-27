# Acoustics & Fluid Dynamics Handoff (`acoustics-fluid`)

**From:** `acoustics-fluid`  
**To:** `orchestrator`, `optical-physicist`, `plasma-nonlinear`, `materials-safety-redteam`, `sim-engineer`  
**Artifact Index:**
- Research plan: [`.research/agents/acoustics-fluid/plan.md`](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/acoustics-fluid/plan.md)
- Detailed derivations & tables: [`.research/agents/acoustics-fluid/findings.md`](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/acoustics-fluid/findings.md)
- Reproducible Python kernel: [`.research/agents/acoustics-fluid/verify_acoustics_fluid.py`](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/acoustics-fluid/verify_acoustics_fluid.py)

---

## 1. Key Decisions & Hypothesis Updates for Orchestrator

1. **Route A2 (`H-A2`, MATD 40 kHz) — Keep `PLAUSIBLE`, tighten barrier to exact 35–150× path-length & $N_p$-splitting limits:**
   - At realistic $160\text{ dB SPL}$ ($P_{\text{rms}} = 2000\text{ Pa}$, $P_{\text{pk}} = 2828\text{ Pa}$, shock-limited ceiling $\sim 160\text{--}164\text{ dB}$ over $r > x_s = 3.2\text{--}5.7\text{ cm}$), a $2.0\text{ mm}$ EPS bead ($\rho_p = 20\text{ kg/m}^3$, $m = 83.8\,\mu\text{g}$, $k_a a = 0.733$, $S(k_a a) = 0.801$) achieves $a_{z,\text{corr}} = 970\text{ m/s}^2$, 3D twin-trap lateral $a_{\text{lat}} = 213\text{ m/s}^2$, drag-limited $v_{\text{lat}} = 4.15\text{ m/s}$ ($v_{\text{ax}} = 8.84\text{ m/s}$), and 60 Hz 1-frame path $L_{\max} = 6.91\text{ cm}$ (circle $D_{\max} = 3.00\text{ mm}$).
   - A $10\text{ cm}$ globe requires $31.4\text{ cm}$ (1 equator, $a_c = 7{,}106\text{ m/s}^2$) to $2.98\text{--}10.47\text{ m}$/frame (wireframe to $3\text{ mm}$ surface).
   - Fixed 512-transducer power-splitting across $N_p$ simultaneous independent traps gives $a_{\text{lat}} \propto 1/N_p$ and swarm path $\propto \sqrt{N_p}$ (collapsing below $1g$ before $N_p = 64$, with secondary Bjerknes attraction requiring spacing $d_{\min} \ge 1.0\text{--}1.5\lambda_a = 8.6\text{--}13\text{ mm}$).

2. **Route D (`H-D1`, Ultrasonic Refractive-Index Gradients) — Recommend `BLOCKED(ewald-sphere-momentum-mismatch-and-sub-ppm-delta-n)`:**
   - Gladstone–Dale $K = 2.26\times 10^{-4}\text{ m}^3/\text{kg}$ yields $\Delta n_{\text{pk}} = 5.43\times 10^{-7}$ ($140\text{ dB}$) to $9.65\times 10^{-6}$ ($165\text{ dB}$).
   - Without a rear Schlieren knife-edge, 1st-order $40\text{ kHz}$ diffraction is $0.00355^\circ$, $30^\circ$ wide-angle Bragg scatter requires unphysical $333.7\text{ MHz}$ ultrasound in air, and upper-bound Fresnel reflectivity $R \le 2.33 \times 10^{-11}$ is $>400\times$ dimmer than clean-air Rayleigh scattering ($\sim 10^{-8}\text{ sr}^{-1}$ over $1\text{ cm}$).

3. **Route F (`H-F1`, Laminar Aerosol Curtains / Vortex-Ring Mist) — Recommend `BLOCKED(planar-topology-and-evaporation-vs-haze-catch22)` for standalone open-air 3D globe:**
   - $3\text{ mm}$ curtains ($\text{Re}_b = 198$) require matched co-flow sheath air to suppress Kelvin–Helmholtz turbulence ($2.5\text{--}6.9\text{ cm}$ unshrouded width at $10\text{--}30\text{ cm}$) and still drift $1.5\text{--}4.5\text{ cm}$ in $0.15\text{ m/s}$ room air; vortex rings travel ballistically ($2.5\text{ cm/frame}$ at $1.5\text{ m/s}$).
   - $1\text{--}3\,\mu\text{m}$ $\text{H}_2\text{O}$ droplets evaporate in $1.6\text{--}14.3\text{ ms}$ ($50\%\text{ RH}$), whereas glycol droplets linger and build room haze; scaling $\tau_{\text{sheet}} = 0.05\text{--}0.15$ to a $10\text{ cm}$ 3D mist volume produces an opaque $\tau_{10\text{cm}} = 1.0\text{--}3.0$ ($T = 5\text{--}37\%$) fog cloud.

---

## 2. Interface Contracts for Downstream Agents

- **For `sim-engineer`:**
  - Use our verified constants and scaling equations in `verify_acoustics_fluid.py` directly for the Phase 3 Python physics kernel (`<= 150 lines`):
    - Acoustic trap solver: $F_{z,\max} = \frac{\pi a^3 k_a P_{\text{pk}}^2}{\rho_0 c_0^2}\Phi S(k_a a)$, lateral twin-trap $\eta_{\text{lat}} = 0.22$, quadratic drag $C_D = 0.55$, shock saturation distance $x_s = \rho_0 c_0^3 / (\beta_{\text{nl}}\omega_a P_{\text{pk}})$, and $N_p$-splitting $P_{\text{trap}} \propto N_p^{-1/2}$.
    - AEROVOX thermal-voxel pipeline constraint: acoustic trajectory planner must cap lateral curvature $\kappa v^2 \le 200\text{ m/s}^2$, speed $v \le 4.0\text{ m/s}$, and inter-particle separation $d_{ij} \ge 8.6\text{ mm}$ for any multi-bead Earth globe solver.
- **For `optical-physicist`:**
  - Please evaluate **H-G2** (standing-wave acoustic lattice of $N_p = 32\text{--}128$ sub-mm particles with $2\text{ mm}$ global dither + fast-steered RGB laser projection): does particle self-occlusion and finite fill-factor degrade $>120^\circ$ globe appearance, and what RGB laser power/galvo speed is required to address $N_p$ trapped beads at $60\text{ Hz}$?
  - Please cross-check whether Route D's $\phi_{\text{RN}} = 0.64\text{--}1.14\text{ rad}$ ($160\text{--}165\text{ dB}$) has any viable niche when paired with **Route E** external retro-optics/Fourier filter.
- **For `plasma-nonlinear` & `materials-safety-redteam`:**
  - Please audit **H-G4** (low-optical-depth $\tau_{10\text{cm}} \le 0.05$ aerosol/vapour + crossed-beam NIR two-photon upconversion) for two-photon cross-section feasibility and inhalation/eye MPE safety (no unenclosed toxic/nanoparticle aerosolization).
  - For **Route A2**, note high-intensity $40\text{ kHz}$ exposure ($160\text{ dB}$ inside the trapping cavity; check NIOSH/ACGIH ultrasonic exposure limits for bare-hand interaction or bystander proximity at $10\text{--}30\text{ cm}$).
