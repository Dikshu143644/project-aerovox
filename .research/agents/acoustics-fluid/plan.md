# Acoustics & Fluid Dynamics Research Plan (`acoustics-fluid`)

**Programme:** AERIAL-VOXEL / Project AEROVOX  
**Target Benchmark:** $\ge 10\text{ cm}$ diameter, 60 Hz full-3D/2.5D Earth globe in unenclosed ambient air  
**Scope:** First-principles quantitative physics budgets, dimensionless scaling, failure boundaries, and hybrid mitigation concepts for Routes A2, D, and F.

## 1. Objectives & Deliverables
1. **Route A2 — MATD 40 kHz Acoustophoretic Trap:**
   - Derive and evaluate Gor'kov acoustic radiation potential $U$, trapping stiffness $k_{\text{trap}}$, and peak restoring force $F_{\max} = |\nabla U|_{\max}$ for 0.5–3.0 mm EPS beads ($\rho_p \approx 15\text{--}30\text{ kg/m}^3$) and aerogel/hollow-glass microspheres at $f = 40\text{ kHz}$ ($\lambda_a = c_0/f \approx 8.575\text{ mm}$ at $T=293.15\text{ K}$).
   - Compute transducer array SPL (150–165 dB re $20\,\mu\text{Pa}$), RMS & peak acoustic pressure $p_0$, energy density, and total electrical/acoustic power for a 256–1024+ transducer opposing/hemispherical MATD array ($10\text{--}30\text{ cm}$ aperture).
   - Derive maximum stable particle acceleration $a_{\max}$, peak velocity $v_{\max}$ (incorporating quadratic aerodynamic drag $F_D = \frac{1}{2}\rho_a C_D A v^2$ and trap phase-lag slip), and maximum closed-loop path length $L_{\text{loop}}$ traversable at $60\text{ Hz}$ ($\Delta t = 16.67\text{ ms}$) compared against a $\ge 10\text{ cm}$ globe surface requirement.
   - Quantify Rayleigh/Eckart/Schlichting acoustic streaming velocities, thermal buoyancy plumes, multi-particle secondary Bjerknes forces, and Rayleigh-limit / half-wavelength trap spacing ($\ge \lambda_a/2 \approx 4.29\text{ mm}$ or $\lambda_a \approx 8.58\text{ mm}$).

2. **Route D — Ultrasonic Refractive-Index Gradients in Air (Schlieren / Acousto-Optic):**
   - Compute Gladstone–Dale refractive index perturbation $\Delta n = K \Delta \rho$ ($K \approx 2.26 \times 10^{-4}\text{ m}^3/\text{kg}$ at $\lambda_{\text{opt}} \approx 550\text{ nm}$) across $140\text{--}170\text{ dB SPL}$ ($p_{\text{rms}} = 200\text{--}6325\text{ Pa}$, peak up to $\sim 9\text{ kPa}$), including nonlinear shock steepening (Gol'dberg / shock formation distance $x_s$).
   - Evaluate beam deflection angle $\theta_{\text{defl}} \sim L_{\text{int}} \nabla_\perp n$, Raman–Nath / Bragg diffraction efficiency, and direct forward/side-scatter contrast $C$ in free air *without* a rear Schlieren knife-edge or retro-background.
   - Identify visibility barrier and evaluate March 2026 / recent ultrasonic-refractive claims against conservation of étendue and Rayleigh-Gans scattering physics.

3. **Route F — Laminar Aerosol Curtains & Vortex-Ring Mist:**
   - Compute jet/sheet Reynolds number $\text{Re}$, shear-layer Kelvin–Helmholtz instability growth, viscous diffusion thickness $\delta(z)$, and turbulent entrainment spreading over $10\text{--}30\text{ cm}$ throw.
   - Compute Stokes terminal settling velocity $v_s$, relaxation time $\tau_p$, and $D^2$-law evaporation lifetime $t_{\text{evap}}$ for $1\text{--}10\,\mu\text{m}$ pure water vs. propylene glycol/water (fog) droplets at $50\%\text{ RH}$.
   - Quantify Mie scattering optical depth $\tau_{\text{opt}}$ vs. background transparency ($T = e^{-\tau_{\text{opt}}}$), mass flux, and vortex-ring propagation dynamics (circulation $\Gamma$, self-induced velocity, ring instability).

4. **Verification & Synthesis:**
   - Write a standalone reproducible Python calculation script (stored in `.research/agents/acoustics-fluid/verify_acoustics_fluid.py`) to cross-check every single analytical number and edge case.
   - Produce `.research/agents/acoustics-fluid/findings.md`, `.research/agents/acoustics-fluid/handoff.md`, and update `.research/agents/acoustics-fluid/status.json` to `"done"`.
