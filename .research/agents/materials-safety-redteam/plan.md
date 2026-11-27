# Investigation Plan — `materials-safety-redteam` (Programme AERIAL-VOXEL / Project AEROVOX)

**Agent:** `materials-safety-redteam` (Materials Scout, Safety Officer with VETO authority & Red Team Auditor)
**Target Benchmark:** >= 10 cm diameter, >= 60 Hz, full-colour RGB Earth globe in open air (>= 120 deg azimuth, zero physical enclosure at image location).

## Safety Charter & Scope Constraints
- **Route H (Biological & Chemical Luminescence):** **PAPER-ONLY ANALYSIS.** Zero cultivation protocols, zero aerosolisation procedures, zero chemical synthesis instructions, zero genetic modification or release instructions. Pure kinetic/photometric/diffusion physics and regulatory review only.
- **Materials Scout:** Restricted to benign, commercially characterised, SDS-reviewed scattering and upconversion phosphor media evaluated theoretically and economically (INR / global availability).
- **Safety Officer VETO:** Enforce `REQUIRES QUALIFIED SUPERVISION`, quantitative hazard limits (IEC 60825-1 / ANSI Z136.1 MPE, OSHA/NIOSH PEL/REL for $\text{O}_3$ and $\text{NO}_x$, 40 kHz ultrasonic SPL limits, PM2.5/PM10 respiratory exposure), and issue explicit `SAFETY VETO` rulings on non-compliant open-air physical concepts.

## Deliverables & Workstreams

### 1. Route H — Biological & Chemical Luminescence (Paper-Only Photometric Audit)
- Verify published enzyme kinetic parameters ($k_{\text{cat}}$, $K_M$, quantum yield $\Phi_{\text{BL}}$, emission wavelength $\lambda$) for Firefly luciferase (*Photinus pyralis* / recombinant), *Renilla* / *Gaussia* / NanoLuc (furimazine), and bacterial `lux` systems, plus luminol / peroxyoxalate (TCPO) chemiluminescence quantum yields and reaction rates.
- Derive from first principles:
  - Maximum plausible enzyme/fluorophore molar concentration in a $100\ \mu\text{m}$ aqueous microdroplet or aerosol voxel ($V_{\text{vox}} \approx 5.24 \times 10^{-13}\ \text{m}^3 = 0.524\ \text{pL}$ for $d=100\ \mu\text{m}$ sphere, or $10^{-12}\ \text{m}^3$ cube).
  - Photon emission rate $\dot{N}_\gamma$ ($\text{photons/s}$) per voxel, radiant flux ($\text{W}$), and luminous flux ($\text{lm}$) using $V(\lambda)$ photopic efficacy.
  - Apparent luminance ($L_v$ in $\text{cd/m}^2$) and retinal illuminance at $1\ \text{m}$ viewing distance.
  - Exact **photometric deficit factor** relative to indoor ambient visibility ($\sim 100\text{--}300\ \text{cd/m}^2$) and daylight visibility ($\ge 1000\text{--}3000\ \text{cd/m}^2$), plus dark-adapted scotopic threshold comparison.
  - Diffusive/advective spatial blurring timescale ($\tau_{\text{diff}}$ and Stokes settling / thermal drift) vs $60\ \text{Hz}$ ($16.7\ \text{ms}$) frame lock, plus substrate depletion time.

### 2. Materials Scout — Benign Scatterers & Upconversion Phosphors
- Search & verify commercial specifications, SDS toxicity/respiratory profiles, optical/acoustic properties, and Indian/global pricing (INR & USD) for:
  1. **Hollow Glass Microspheres (HGMs)** (e.g., 3M K1 / S22 / iM16K, Potters Sphericel) and **Hollow Polymer Microspheres** (Expancel / AkzoNobel) — density, diameter ($10\text{--}100\ \mu\text{m}$), acoustic contrast factor $\Phi$ (Route A2), photophoretic asymmetry (Route A1), Mie albedo, SDS inhalation limits.
  2. **Cellulose / Lycopodium Pollen / Expanded Polystyrene (EPS)** (benchmark materials in Hirayama MATD & Smalley photophoretic trap) — density, particle size, acoustic contrast, fire/dust hazard, respiratory risk.
  3. **Water / Propylene Glycol / Glycerol Mist** (Route F) — droplet size ($1\text{--}20\ \mu\text{m}$), evaporation lifetime (Kelvin/Fuchs-Sutugin), OSHA/NIOSH mist PEL, optical scattering cross-section.
  4. **$\text{NaYF}_4:\text{Yb}^{3+},\text{Er}^{3+}/\text{Tm}^{3+}$ Upconversion Micro-/Nano-Phosphors (UCNPs)** — NIR-to-RGB quantum efficiency ($\eta_{\text{UC}}$ at $980\text{ nm}$ / $808\text{ nm}$), luminescence decay time $\tau$ ($\mu\text{s}$ to $\text{ms}$) vs $60\ \text{Hz}$ POV motion blur, toxicity/SDS (rare-earth fluorides, inhaled nanoparticle hazard), and vendor pricing (Sigma-Aldrich India, Alfa Aesar, CDH, Indian Rare Earths / specialty vendors).

### 3. Safety Gate & Red Team Adversarial Audit (Routes A–G)
- Perform rigorous quantitative regulatory verification (`search_web`) for:
  - **IEC 60825-1 / ANSI Z136.1 Laser MPE** at $532\ \text{nm}$ CW (Class 1/2/3R/3B/4 AELs and $0.25\ \text{s}$ / $10\ \text{s}$ MPE) and $800\ \text{nm}$ femtosecond pulsed lasers (single-pulse $t < 10^{-13}\text{ s}$ MPE and repetitive-pulse $C_p = N^{-0.25}$ correction, NOHD).
  - **OSHA PEL / NIOSH REL / ACGIH TLV** for Ozone ($\text{O}_3$: $0.1\ \text{ppm}$ TWA / $0.05\text{--}0.2\ \text{ppm}$) and Nitrogen Oxides ($\text{NO}$ $25\ \text{ppm}$, $\text{NO}_2$ $1\ \text{ppm}$ STEL / $5\ \text{ppm}$ ceiling), plus generation rate estimates for Route B air plasma.
  - **Ultrasonic 40 kHz SPL Limits** (ACGIH / OSHA / ICNIRP / Health Canada airborne ultrasound limits: $110\text{ dB}$ vs $115\text{ dB}$ vs $140\text{--}160\text{ dB}$ MATD trap SPLs, plus demodulated parametric audible subharmonics).
- **Red Team Falsification Matrix across Routes A–G:**
  - Challenge Route A1 (Smalley photophoretic): survival against $0.3\ \text{m/s}$ indoor HVAC draft, thermal convection velocity, 10 cm scale-up trap failure.
  - Challenge Route A2 (Hirayama MATD): $160\ \text{dB}$ acoustic pressure hazard, max acceleration vs 10 cm globe path length at 60 Hz, particle collision/coalescence.
  - Challenge Route B (fs/ns Plasma): Class 4 retinal hazard, $\text{O}_3/\text{NO}_x$ accumulation, shockwave SPL, monochrome blue-violet colour failure.
  - Challenge Route C (Two-Step Upconversion): glass/vapour enclosure violation, UCNP decay blur ($\tau \sim 0.1\text{--}1\ \text{ms}$) and low $\eta_{\text{UC}}$.
  - Challenge Route D (Ultrasonic Refractive Index): $\Delta n \sim 10^{-5}$ Mie/Rayleigh-Gans contrast failure under ambient light, viewing-angle collapse (forward Schlieren only).
  - Challenge Route E (Aerial Retro-Optics): NOT genuinely screenless / open-air 360° (large beam splitter + retroreflector plates surrounding/facing viewer, $<90\text{--}120^\circ$ FOV, stray ghost reflections, brightness loss $\le 25\%$ throughput).
  - Challenge Route F (Vortex/Laminar Aerosol): $0.3\ \text{m/s}$ draft & Kelvin-Helmholtz shear destroys $100\ \mu\text{m}$ voxel resolution in $<10\ \text{ms}$, respiratory mist loading.
  - Challenge Route G (Hybrid Acoustic/Optical Swarm): acoustic secondary Bjerknes attraction causes particle clumping at $>4\text{--}16$ particles, laser-induced thermal convection destabilizes acoustic nodes.

### 4. Outputs & Bus Sync
- Write `.research/agents/materials-safety-redteam/findings.md` and `.research/agents/materials-safety-redteam/handoff.md`.
- Update `status.json` to `done`.
- Append single-line JSON entries to `.research/bus/messages.jsonl` and `.research/ledger.jsonl`.
