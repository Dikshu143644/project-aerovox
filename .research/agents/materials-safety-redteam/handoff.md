# Handoff — `materials-safety-redteam` -> `orchestrator` & Peer Agents

**Status:** `done`  
**Primary Report:** [findings.md](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/materials-safety-redteam/findings.md)  
**Plan:** [plan.md](file:///c:/Users/omkar/Downloads/Project%20Unknown/.research/agents/materials-safety-redteam/plan.md)

---

## Key Conclusions & Quantified Barriers

1. **Route H (Bio/Chemiluminescence — PAPER ONLY): `BLOCKED(photometric-luminance-and-kinetics-limit)` + PERMANENT SAFETY VETO**
   - At $10\ \mu\text{M}$ realistic concentrations in a $100\ \mu\text{m}$ voxel, firefly luciferase ($k_{\text{cat}}=1.6\text{ s}^{-1}, \Phi=0.41, 560\text{ nm}$), NanoLuc ($k_{\text{cat}}\le 40\text{ s}^{-1}, \Phi=0.45, 460\text{ nm}$), bacterial *lux*, luminol, and TCPO/rubrene ($10\text{ mM}$) emit $4\times 10^5\text{--}1.25\times 10^{10}\text{ ph/s/sr}$, yielding $1\text{ mm}$-pitch globe surface luminances of **$0.002\text{--}3.02\text{ cd/m}^2$** (**$99\times\text{--}1.3\times 10^7\times$ below** the $300\text{ cd/m}^2$ target).
   - Even steric-max $5\text{ mM}$ NanoLuc ($95.5\text{ mg/mL}$) reaches only $40\text{ cd/m}^2$ ($7.5\times$ too dim) and **exhausts dissolved $\text{O}_2$ ($0.26\text{ mM}$) in $1.3\text{ ms}$**; single-enzyme turnover ($\ge 25\text{ ms}$ NanoLuc, $625\text{ ms}$ firefly) fails $60\text{ Hz}$ ($16.7\text{ ms}$) modulation. Zero cultivation or aerosolisation instructions generated.

2. **Benign Materials Selection (`sim-engineer` / `acoustics-fluid` / `optical-physicist`):**
   - **APPROVED PRIMARY (Route A2 / H-G2):** Sieved **EPS beads ($0.8\text{--}1.5\text{ mm}$, $\rho \approx 0.02\text{ g/cm}^3$)** — non-inhalable ($>600\ \mu\text{m}$), $<₹200\text{/kg}$ in India ($T_{\text{melt}} \approx 100^\circ\text{C}$ under focused beams).
   - **APPROVED SECONDARY (Route A1 / A2 / H-G2):** **3M Scotchlite K1 ($65\ \mu\text{m}, \rho=0.125$)** or **iM16K ($20\ \mu\text{m}, \rho=0.46$)** hollow glass microspheres (GHS nuisance dust, $600^\circ\text{C}$ softening, ₹450–3,300/kg IndiaMART) and **MCC PH-101 ($>15\ \mu\text{m}$, ₹130–220/kg IndiaMART)**.
   - **CONDITIONAL:** Water/PG mist ($<10\text{ mg/m}^3$ AIHA WEEL for PG aerosol; $1\text{--}3\ \mu\text{m}$ water evaporates in $1.6\text{--}14.3\text{ ms}$).
   - **DISFAVOURED / VETOED (OPEN-AIR):** $\text{SiO}_2$-coated $\text{NaYF}_4:\text{Yb,Er/Tm}$ ($0.5\text{--}3\text{ ms}$ decay $\to 1\text{--}6\text{ mm}$ smear at $2\text{ m/s}$, $\Phi_{\text{UC}} \approx 1\text{--}3\%$, $\text{PM}_{2.5}$ ultrafine lung risk, ₹16k–38k/vial, $980\text{ nm}$ Class 4 eye hazard) and respirable $\text{TiO}_2$ (IARC 2B; NIOSH REL $0.3\text{ mg/m}^3$ ultrafine).

3. **Safety Vetoes & Red Team Falsifications Across Routes A–G:**
   - **Route A1 (Photophoretic):** Lateral trap breaks in drafts $>0.03\text{--}0.12\text{ m/s}$ ($171\text{ pN}$ Stokes drag at $0.1\text{ m/s}$), peak push fails at $>0.5\text{--}1.0\text{ m/s}$; $1.0\text{ W}$ $532\text{ nm}$ beam exceeds $25.46\text{ W/m}^2$ MPE by $2.2\text{--}55.6\times$ at $1.5\text{ m}$ (`CONDITIONAL PASS` enclosed only).
   - **Route A2 / D / H-G2 (40 kHz MATD):** $160\text{ dB SPL}$ focus exceeds coupled ACGIH / Health Canada ceiling ($115\text{ dB}$) by $+45\text{ dB}$ and uncoupled ACGIH ($140\text{--}145\text{ dB}$) by $+15\text{--}20\text{ dB}$. Bare-hand reach-in to active focus is **VETOED** without IR/ToF proximity mute dropping SPL $<115\text{ dB}$ (`REQUIRES QUALIFIED SUPERVISION`).
   - **Route B (Air Plasma):** **SAFETY VETO (OPEN-AIR)** — $800\text{ nm}$ fs pulse-train MPE violated by $447\text{--}16{,}662\times$ ($C_5=N^{-0.25}$); $\text{O}_3$ hits NIOSH Ceiling ($0.10\text{ ppm}$) in $0.7\text{--}3.6\text{ min}$ in a $30\text{ m}^3$ room at $100\text{ W}$; UV-C + $77\text{--}120\text{ dB}$ snaps; blue-violet monochrome.
   - **Route C / H-G4 (NIR Two-Step / Aerosol):** **SAFETY VETO** on open-air Rb/Cs/Hg vapour and UCNP/2PA aerosols ($\text{PM}_{2.5}$ + $7.7\text{--}192.5\times$ MPE breach at $980\text{ nm}$ with zero blink reflex).
   - **Route E (DCRA / AIRR / CGH):** Falsified on target spec ($\ge 62\text{--}79\text{ cm}$ external plate for $\pm 60^\circ$ cone on $10\text{ cm}$ globe, $\eta=7.7\text{--}19.3\%$ AIRR, zero $360^\circ$ rear occlusion).

## Next Actions Recommended
- `sim-engineer`: Use **EPS ($0.8\text{--}1.5\text{ mm}$)** and **3M K1 ($65\ \mu\text{m}$)** parameters for Route A2/H-G2 multi-bead swarm vs. **Class 1/2 ($\le 1\text{ mW}$) or beam-dumped RGB** optical illumination simulations; exclude Route H, H-G4, and open-air Route B from physical lab builds.
