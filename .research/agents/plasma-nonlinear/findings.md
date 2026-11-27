# Findings — `plasma-nonlinear` (Route B Air Plasma & Route C Upconversion)

**Target Benchmark:** $\ge 10\text{ cm}$ diameter ($V \ge 523.6\text{ cm}^3$), $\ge 60\text{ Hz}$ refresh, $\ge 120^\circ$ azimuth, full-colour RGB Earth globe in **open ambient air** (zero physical enclosure), audience-safe.
**Cross-Checked Simulation Artifact:** [`sim_plasma_and_refractive.json`](../../results/sim_plasma_and_refractive.json) (`model: plasma_and_ultrasonic_refractive_v1`).

---

## 1. Executive Verdict

- **Route B (Air Plasma — fs & ns Breakdown / Filamentation):** **`BLOCKED(SPECTRUM_MONOCHROME)`**, **`BLOCKED(SAFETY_MPE_CLASS4)`**, **`BLOCKED(ACOUSTIC_SHOCK_NOx_O3)`**, and **`BLOCKED(POWER_BUDGET_NS)`**. Femtosecond plasma (e.g., *Fairy Lights*) solves ns thermal shock/$\text{NO}_x$ severity and touch-burn hazards at low voxel counts ($P_{\text{avg}} \approx 11.8\text{--}58.9\text{ W}$ for 2k–10k voxels @ 60 Hz), but remains strictly **Class 4 eye-hazardous** ($\text{NOHD} \sim 10\text{--}25\text{ m}$), emits an **ear-splitting $94\text{--}108\text{ dB}$ acoustic buzz/crack**, and is **physically incapable of full-colour RGB** because ambient $\text{N}_2/\text{O}_2$ breakdown is locked to UV/blue-violet $\text{N}_2 / \text{N}_2^+$ bands ($337\text{--}428\text{ nm}$), $\text{O I}$ ($777\text{ nm}$), and hot bremsstrahlung white-blue continuum.
- **Route C (Two-Step / Two-Photon Upconversion):** **`BLOCKED(ENCLOSURE_VIOLATION)`** for ZBLAN/doped solids & Rb/Cs/Hg vapour cells; **`BLOCKED(OPEN_AIR_ENERGY_GAP)`** for pure ambient air ($\text{N}_2/\text{O}_2$ excited states $> 6\text{--}11\text{ eV}$ VUV/UV); **`BLOCKED(AEROSOL_QUANTUM_YIELD_AND_MPE)`** for open-air rare-earth upconversion nanoparticles ($\text{NaYF}_4:\text{Yb,Er/Tm}$ @ 980 nm), which fail luminance by $>10^3\times$ under safe aerosol mass limits and require $>10^4\times$ MPE-violating 980 nm irradiance to approach saturation.

---

## 2. Route B: Femtosecond vs. Nanosecond Air Plasma & Filamentation

### 2.1 Breakdown Physics, Thresholds & Power Budgets
From [`sim_plasma_and_refractive.json`](../../results/sim_plasma_and_refractive.json) (diffraction-limited focal spot radius $w_0 = 25\,\mu\text{m}$, $A = \pi w_0^2 = 1.963 \times 10^{-5}\text{ cm}^2$):

| Parameter | Femtosecond (100 fs, 800/1045 nm) | Nanosecond (5 ns, 1064 nm) | Reference / Mechanism |
| :--- | :--- | :--- | :--- |
| **Ionization Mechanism** | Multiphoton / tunnel ionization (Keldysh $\gamma \sim 1$) | Inverse bremsstrahlung cascade avalanche | Seed electron -> avalanche vs. direct field |
| **Breakdown Irradiance $I_{\text{th}}$** | $\mathbf{5.0 \times 10^{13}\text{ W/cm}^2}$ ($10^{13}\text{--}10^{14}$) | $\mathbf{1.0 \times 10^{11}\text{ W/cm}^2}$ ($10^{10}\text{--}10^{11}$) | Clean dry air @ 1 atm |
| **Pulse Energy / Voxel ($w_0=25\,\mu\text{m}$)** | $\mathbf{98.17\,\mu\text{J}}$ (peak power $0.98\text{ GW}$) | $\mathbf{9.817\text{ mJ}}$ (peak power $1.96\text{ MW}$) | Single-spot breakdown floor |
| **Self-Focusing Critical Power $P_{\text{cr}}$** | $3.00\text{ GW}$ (800 nm, $n_2 \approx 3.2\times 10^{-19}\text{ cm}^2/\text{W}$) | $5.66\text{ GW}$ (1064 nm) | Filamentation onset above $P_{\text{cr}}$ |
| **Rep Rate: 2,000 voxels @ 60 Hz** | $\mathbf{120\text{ kHz}}$ | $\mathbf{120\text{ kHz}}$ | $N_{\text{vox}} \times 60\text{ Hz}$ |
| **Avg Optical Power (2,000 voxels)** | $\mathbf{11.78\text{ W}}$ | $\mathbf{1,178.1\text{ W}}$ ($1.18\text{ kW}$) | `sim_plasma_and_refractive.json` |
| **Rep Rate: 10,000 voxels @ 60 Hz** | $\mathbf{600\text{ kHz}}$ | $\mathbf{600\text{ kHz}}$ | Dense $\ge 10\text{ cm}$ globe surface |
| **Avg Optical Power (10,000 voxels)** | $\mathbf{58.90\text{ W}}$ | $\mathbf{5,890.5\text{ W}}$ ($5.89\text{ kW}$) | `sim_plasma_and_refractive.json` |

*Note on Prior Art Anchors:*
- **Aerial Burton (Burton Inc. / Nd:YAG 1064 nm ns):** Operated at $100\text{ Hz} \rightarrow 1\text{ kHz}$ ($100\text{--}1{,}000\text{ voxels/s}$), $10\text{--}50\text{ mJ/pulse}$ scale, severe audible crack, low volumetric persistence ($\le 10\text{--}20\text{ Hz}$ flicker on $>50\text{ pts}$). Scaling ns plasma to 2k–10k voxels @ 60 Hz requires **$1.18\text{--}5.89\text{ kW}$ average optical power** ($\sim 10\text{--}50\text{ kW}$ wall-plug), which is thermally/acoustically untenable: `BLOCKED(POWER_BUDGET_NS)`.
- **Fairy Lights in Femtoseconds (Ochiai et al. 2015/2016):** Demonstrated two configurations: (A) Ti:Sapphire $800\text{ nm}$, $30\text{--}100\text{ fs}$, $\le 2\text{--}7\text{ mJ}$ @ $1\text{ kHz}$ with SLM holographic multiplexing reaching $4{,}000\text{ dots/s}$; (B) Yb-FCPA $\mu$Jewel $1045\text{ nm}$, $269\text{ fs}$, $\le 50\,\mu\text{J}$ @ $200\text{ kHz}$ ($10\text{ W}$ avg), reaching $200{,}000\text{ dots/s}$ (touchable $<1\text{ ms}$ micro-plasmas). At $50\text{--}100\,\mu\text{J}$, a $600\text{ kHz}$ Yb-fs laser ($30\text{--}60\text{ W}$ avg) is commercially buildable—yet fails the display requirements on spectrum, acoustics, and eye safety below.

### 2.2 Spectral & Colour Feasibility (`BLOCKED(SPECTRUM_MONOCHROME)`)
- Ambient air ($78\%\ \text{N}_2$, $21\%\ \text{O}_2$, $0.9\%\ \text{Ar}$) optical breakdown produces **fixed emission lines + hot continuum**:
  - **UV / Blue-Violet ($\text{N}_2$ 2nd positive & $\text{N}_2^+$ 1st negative):** $337.1\text{ nm}$ (UV-A), $357.7\text{ nm}$, $\mathbf{391.4\text{ nm}}$, $\mathbf{427.8\text{ nm}}$.
  - **Continuum:** Early-time ($<50\text{ ns}$) bremsstrahlung and recombination continuum ($T_e \sim 1\text{--}3\text{ eV}$), yielding harsh **bluish-white** points.
  - **Red/NIR:** $\text{N}_2$ 1st positive ($600\text{--}750\text{ nm}$, weak in dense thermal air spark) and $\text{O I}$ triplet at $\mathbf{777.4\text{ nm}}$ (NIR, barely visible).
- **Consequence:** No physical laser parameter (wavelength, chirp, pulse width) can independently synthesize saturated **green ($520\text{--}550\text{ nm}$)** and **red ($620\text{--}650\text{ nm}$)** from $\text{N}_2/\text{O}_2$ air plasma for an Earth globe (oceans/continents/clouds). Air plasma is intrinsically **blue-white monochrome**.

### 2.3 Secondary Hazards: Shock SPL, $\text{O}_3/\text{NO}_x$, UV, and IEC 60825-1 MPE

| Hazard Metric | fs (2k–10k vox @ 60 Hz, $11.8\text{--}58.9\text{ W}$) | ns (2k–10k vox @ 60 Hz, $1.18\text{--}5.89\text{ kW}$) | Limit / Barrier |
| :--- | :--- | :--- | :--- |
| **Acoustic Power ($\eta_{\text{abs}}\eta_{\text{ac}}$)** | $0.035\text{--}0.177\text{ W}$ ($\eta_{\text{abs}}=0.15, \eta_{\text{ac}}=0.02$) | $29.5\text{--}147.3\text{ W}$ ($\eta_{\text{abs}}=0.50, \eta_{\text{ac}}=0.05$) | Continuous $120\text{--}600\text{ kHz}$ ultrasonic + sub-harmonic crack |
| **SPL @ 1 m (Continuous / Peak)** | **$94.5\text{--}101.5\text{ dB}$** (single-pulse peak $108.3\text{ dB}$, $5.2\text{ Pa}$) | **$123.7\text{--}130.7\text{ dB}$** (single-pulse peak $127.6\text{ dB}$, $48.1\text{ Pa}$) | OSHA 85 dBA TWA / 140 dB peak; `BLOCKED(ACOUSTIC_SHOCK_NOx_O3)` |
| **$\text{NO}_x$ Yield ($\sim 5\times 10^{16}\text{ molec/J}_{\text{dep}}$)** | $1.2\text{--}5.9\times 10^{17}\text{ s}^{-1}$ ($0.004\text{--}0.019\text{ ppm/min}$ in $75\text{ m}^3$) | $2.95\text{--}14.7\times 10^{19}\text{ s}^{-1}$ ($0.94\text{--}4.71\text{ ppm/min}$ in $75\text{ m}^3$) | NIOSH REL $\text{NO}_2$: $1\text{ ppm}$ ceiling; ns hits limit in $<1\text{ min}$ |
| **$\text{O}_3$ & UV-A/B/C** | $\sim 10^{10}\text{--}10^{12}\text{ O}_3/\text{pulse}$ ($\text{O}_2$ VUV photolysis) + $337\text{ nm}$ UV-A | High VUV/UV-C $<240\text{ nm}$ photolysis + heavy $\text{O}_3/\text{NO}_x$ | OSHA $\text{O}_3$ PEL $0.1\text{ ppm}$; unshielded UV photokeratitis |
| **Ocular MPE (IEC 60825-1, $>10\text{ s}$)** | $1.58\text{ mW/cm}^2$ (800 nm) / $4.8\text{ mW/cm}^2$ (1045 nm) | $5.00\text{ mW/cm}^2$ (1064 nm) | Class 4 ($>0.5\text{ W}$); unabsorbed beam >90% passes focal plane |
| **NOHD ($\theta_{\text{full}} = 0.1\text{ rad}$)** | $\mathbf{\sim 10\text{--}22\text{ m}}$ (avg power; fs retinal peak even stricter) | $\mathbf{\sim 55\text{--}122\text{ m}}$ | `BLOCKED(SAFETY_MPE_CLASS4)` in unenclosed audience room |

---

## 3. Route C: Two-Step / Two-Photon Upconversion

### 3.1 Physical Regimes Compared
1. **Non-resonant Two-Photon Absorption (TPA) in Air:** Typical $\sigma^{(2)} \sim 10^{-50}\text{ cm}^4\text{ s/photon}$ ($1\text{ GM}$). Excitation probability per pulse scales as $\sigma^{(2)} \Phi^2 \tau$, requiring $I \sim 10^{11}\text{--}10^{13}\text{ W/cm}^2$—Wait: **in air, $\text{N}_2$ ($A^3\Sigma_u^+$ at $6.17\text{ eV}$, $a^1\Pi_g$ at $8.55\text{ eV}$) and $\text{O}_2$ ($A^3\Sigma_u^+$ at $4.05\text{ eV}$ forbidden, Schumann-Runge $B^3\Sigma_u^-$ at $6.1\text{ eV}$; $\text{O}_2(a^1\Delta_g)$ at $0.98\text{ eV}$ and $b^1\Sigma_g^+$ at $1.63\text{ eV}$ are spin/parity-forbidden magnetic-dipole)** have **no allowed two-step visible-emitting transitions** in the $400\text{--}700\text{ nm}$ window from VIS/NIR lasers without first reaching $>6\text{--}11\text{ eV}$ (VUV) or plasma breakdown!
   $\rightarrow$ **`BLOCKED(OPEN_AIR_ENERGY_GAP)`**.
2. **Contained Two-Step Upconversion (Downing et al. 1996 *Science* ZBLAN; Rb/Cs/Hg Vapour Cells):**
   - **ZBLAN ($\text{Pr}^{3+},\text{Er}^{3+},\text{Tm}^{3+}$ fluoride glass):** Genuine full-colour RGB two-step CW/diode pumping ($1014/840\text{ nm} \rightarrow \text{R/G/B}$) at modest mW–W powers, **only inside a solid fluoride-glass cube**.
   - **Rb / Cs / Hg / $\text{I}_2$ Vapour:** Resonant two-step absorption ($5S \to 5P \to 5D \to 6P \to 420\text{ nm}$ in Rb at $780+776\text{ nm}$) requires a **heated, evacuated glass cell** ($100\text{--}200^\circ\text{C}$, reactive alkali metal or toxic Hg vapour).
   - Both strictly violate open-air zero-enclosure architecture: **`BLOCKED(ENCLOSURE_VIOLATION)`**.

### 3.2 Open-Air Rare-Earth Upconversion Aerosol ($\text{NaYF}_4:\text{Yb,Er/Tm}$ @ 980 nm)
Can we spray solid upconversion nanoparticles (UCNPs) as an open-air aerosol and pump at $980\text{ nm}$ (where $\text{Yb}^{3+}$ sensitizer $\sigma_{\text{abs}} \approx 1.2\times 10^{-20}\text{ cm}^2$, transferring sequentially to $\text{Er}^{3+}$ [green $540\text{ nm}$ / red $655\text{ nm}$] and $\text{Tm}^{3+}$ [blue $450/475\text{ nm}$])?

First-principles quantitative check for $d = 200\text{ nm}$ core-shell $\text{NaYF}_4:20\%\text{Yb},2\%\text{Er}$ ($\rho = 4.2\text{ g/cm}^3$, $\alpha_{\text{Yb}} \approx 30\text{ cm}^{-1}$, optimistic passivated $\Phi_{\text{UC}} = 5\%$):
- **Single-particle absorption cross-section:** $\sigma_p \approx V_p \alpha_{\text{Yb}} = 4.19\times 10^{-15}\text{ cm}^3 \times 30\text{ cm}^{-1} = 1.26\times 10^{-13}\text{ cm}^2$.
- **Aerosol concentration limit:** At $1\text{ mg/m}^3$ ($28\times$ the EPA 24h $\text{PM}_{2.5}$ standard of $35\,\mu\text{g/m}^3$, already an inhalation/haze hazard), particle density is $N_p = 5.68\times 10^4\text{ cm}^{-3}$ ($\sim 57\text{ particles/mm}^3$).
- **Steady-state emission @ $I = 100\text{ W/cm}^2$:** $P_{\text{em}}/\text{mm}^3 = 3.57\times 10^{-11}\text{ W}$, giving luminance $L \approx \mathbf{0.0019\text{ cd/m}^2}$ (sub-scotopic, invisible in normal rooms; target display requires $\ge 50\text{--}300\text{ cd/m}^2$, a **$>2.5\times 10^4\times$ deficit**).
- **Scanning dwell-time & saturation penalty:** For 2,000–10,000 voxels @ 60 Hz, dwell time is $\tau_{\text{dwell}} = 1.67\text{--}8.33\,\mu\text{s} \ll \tau_{\text{Yb,Er}} \sim 0.2\text{--}1\text{ ms}$. In linear regime, duty cycle reduces average luminance by a further $1/N_{\text{vox}}$ ($2{,}000\text{--}10{,}000\times$)! Reaching $\text{Yb}^{3+}$ saturation fluence $F_{\text{sat}} = h\nu/\sigma_{\text{abs}} = \mathbf{16.9\text{ J/cm}^2}$ within $8.3\,\mu\text{s}$ demands $I_{\text{980}} \approx \mathbf{2.0\text{ MW/cm}^2}$ (i.e., $5.5\times 10^8\times$ above the $980\text{ nm}$ CW ocular MPE of **$3.63\text{ mW/cm}^2$**), which thermally vaporizes/ablates the particles and still fails due to low open-air particle fill factor + heavy aerosol Mie haze + $\text{Tm}^{3+}$ 3–4 photon blue QY $<1\%$.
- **Verdict:** **`BLOCKED(AEROSOL_QUANTUM_YIELD_AND_MPE)`**, **`BLOCKED(SAFETY_MPE_CLASS4)`**, and **`BLOCKED(ENCLOSURE_VIOLATION)`** (requires dense unbreathable lanthanide aerosol containment).

---

## 4. Key Takeaways for Downstream Architecture
- Neither Route B nor Route C can deliver an audience-safe, $\ge 10\text{ cm}$, 60 Hz, RGB Earth globe in open air.
- Route B fs plasma ($12\text{--}59\text{ W}$ @ $120\text{--}600\text{ kHz}$) is physically closest in *voxel rate*, but fails **RGB colour** (N2/O2 monochrome), **acoustics** ($94\text{--}108\text{ dB}$), and **IEC 60825-1 Class 4 MPE**.
- Route C has **zero viable open-air gas/aerosol medium** without violating the zero-enclosure constraint or MPE by $>10^6\times$.
