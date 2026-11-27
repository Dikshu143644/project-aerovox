# RANKED HYPOTHESES & ROUTE ATLAS (`HYPOTHESES.md`)

**Target Benchmark:** Rotating Earth globe, $D \ge 10\text{ cm}$, $\ge 120^\circ$ azimuth (goal $360^\circ$), full RGB, $\ge 60\text{ Hz}$ POV, $L_v = 300\text{ cd/m}^2$ indoor ambient ($300\text{ lx}$), NO screen/panel/glass/enclosure at image location.

## 1. Level A (Particle-Assisted) vs Level B (Particle-Free) Verdict
- **Level A (Particle-Assisted)** is the **only physically viable open-air route** for full-colour, $\ge 120^\circ$–$360^\circ$ volumetric displays at bench-safe optical power ($\sim 2$–$3\text{ W}$ RGB illumination vs $3.8\text{ MW}$ clean-air Rayleigh or $59\text{ W}$–$5.9\text{ kW}$ air plasma), because $10\,\mu\text{m}$–$1\text{ mm}$ Mie scatterers boost scattering cross-section by $10^{18}\text{–}10^{21}\times$ over air molecules.
- **Level B (Particle-Free In-Situ Emission)** in open air faces severe physical & safety walls: clean-air Rayleigh scattering is blocked at $3.78\text{ MW}$; fs/ns air plasma (Route B) is monochrome $\text{N}_2/\text{O}_2$ blue-white, breaches retinal MPE by $448\text{–}16{,}662\times$ (NOHD $10\text{–}122\text{ m}$), and generates $\text{O}_3/\text{NO}_x$ + $95\text{–}131\text{ dB}$ acoustic snaps; open-air ultrasonic $\Delta n$ (Route D) has Fresnel $R \le 2.3 \times 10^{-11}$ ($>400\times$ dimmer than air Rayleigh).

## 2. Ranked Comparison Matrix (All Routes A–H + Hybrids)

| Rank | ID | Route / Concept | Level | Sci. Feasibility | Eng. Readiness | Status & Quantified Barrier | Est. Lab Cost (INR) |
|---|---|---|---|---|---|---|---|
| **1** | `H-G2` | **40 kHz Multi-Node Standing-Wave Lattice + Global Phase Dither + Fast Galvo RGB** | A (Hybrid) | `HIGH (0.82)` | `TRL 3-4` | `PLAUSIBLE` — Needs $32\text{–}128$ EPS/K1 beads at $\ge 8.6\text{ mm}$ spacing + ToF proximity mute ($<115\text{ dB}$); sparse wireframe globe | ₹65,000 – ₹1.8L |
| **2** | `H-A2` | **40 kHz MATD Single/Few-Particle Acoustic Trap** (Hirayama 2019) | A | `HIGH (0.78)` | `TRL 4` | `PLAUSIBLE` — $v_{\text{lat}}=4.15\text{ m/s}$ ($6.91\text{ cm/frame}$ @ 160 dB) $\implies 35\text{–}150\times$ path deficit for dense $10\text{ cm}$ globe | ₹45,000 – ₹1.5L |
| **3** | `H-A1` | **Photophoretic Optical Trap Scanning** (Smalley 2018) | A | `MEDIUM (0.70)` | `TRL 3` | `PLAUSIBLE` — $v_{\max}=1.8\text{–}3.0\text{ m/s}$ $\implies 315\text{–}1{,}047\times$ speed deficit ($N=315\text{–}1{,}048$ traps); fails at $v_{\text{draft}}>0.5\text{ m/s}$ | ₹2.5L – ₹8L+ |
| **4** | `H-E1` | **Aerial Retroreflective Real-Image Optics (pAIRR / DCRA / HOE / CGH)** | External Optics | `PROVEN (0.85)` | `TRL 6` | `DEMONSTRATED (Fails Free-Space Rule)` — Requires $\ge 62\text{–}79\text{ cm}$ external optics; CGH SBP gap $8{,}900\text{–}18{,}700\times$ vs 4K SLM | ₹35,000 – ₹4L |
| **5** | `H-B1` | **Femtosecond / Nanosecond Air Plasma** (Ochiai 2015, Aerial Burton) | B | `MEDIUM (0.65)` | `TRL 3` | `BLOCKED(safety-mpe-o3-monochrome)` — **SAFETY VETO (open-air)**: NOHD $10\text{–}122\text{ m}$, $\text{O}_3$ $0.1\text{ ppm}$ in $0.7\text{–}3.6\text{ min}$, no RGB | ₹45L – ₹2.5Cr |
| **6** | `H-C1` | **Two-Step Upconversion (ZBLAN / Rb Vapour / Open-Air UCNP)** | B/A | `LOW (0.45)` | `TRL 2` | `BLOCKED(enclosure-and-980nm-mpe)` — **SAFETY VETO**: ZBLAN/Rb need enclosure; open-air UCNP $0.0019\text{ cd/m}^2$ & $>5\times 10^8\times$ MPE breach | ₹6L – ₹30L |
| **7** | `H-F1` | **Laminar Aerosol Curtain / Vortex-Ring Mist** | A | `LOW (0.40)` | `TRL 2` | `BLOCKED(evaporation-vs-haze-catch22)` — Water evaporates in $1.6\text{–}14.3\text{ ms}$; glycol builds haze; $\tau_{10\text{cm}}=1\text{–}3$ opaque cloud | ₹25,000 – ₹90,000 |
| **8** | `H-D1` | **Ultrasonic Refractive-Index Gradient** (Gladstone-Dale) | B | `VERY LOW (0.35)` | `TRL 1` | `BLOCKED(ewald-sphere-momentum-mismatch)` — $\Delta n \le 9.65\times 10^{-6}$; wide-angle Bragg needs $334\text{ MHz}$; $R \le 2.3\times 10^{-11}$ | ₹80,000 – ₹2L |
| **9** | `H-H1` | **Bioluminescence / Chemiluminescence Micro-Emitters (Paper Only)** | B | `VERY LOW (0.25)` | `TRL 1` | `BLOCKED(photometric-luminance-limit)` — **PERMANENT SAFETY VETO**: $0.04\text{–}3.02\text{ cd/m}^2$ ($99\text{–}7{,}500\times$ too dim); $\ge 25\text{ ms}$ cycle | Paper Only |

## 3. Programme Selections
- **Highest-Potential Open-Air Design:** `H-G2` (Multi-Node 40 kHz Standing-Wave Lattice + Global Phase Dither + Fast Galvo RGB + IR/ToF Safety Mute).
- **Lowest-Cost Proof of Concept:** `H-A2` / `H-G2` 16×16 40 kHz Arduino/FPGA phased-array benchtop rig with 1–2 mm EPS beads + RGB diode laser (est. ₹45,000–₹65,000, `REQUIRES QUALIFIED SUPERVISION`).
- **Best Particle-Free Candidate:** `H-B1` (100 fs air plasma) — strictly **enclosed/interlocked lab chamber only** (VETOED for unenclosed human-accessible open air).
