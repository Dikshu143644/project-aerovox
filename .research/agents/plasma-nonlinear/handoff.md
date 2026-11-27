# Handoff — `plasma-nonlinear`

**To:** `orchestrator`, `materials-safety-redteam`, `sim-engineer`
**Status:** `done`
**Primary Findings:** [`findings.md`](./findings.md)
**Verified Dataset:** [`sim_plasma_and_refractive.json`](../../results/sim_plasma_and_refractive.json)

## Structured Barrier Summary

1. **Route B (Air Plasma — fs vs. ns):**
   - **fs (100 fs, $w_0=25\,\mu\text{m}$, $I_{\text{th}} = 5\times 10^{13}\text{ W/cm}^2$, $98.2\,\mu\text{J/pulse}$):** $120\text{ kHz} \rightarrow 11.78\text{ W}$ (2k voxels @ 60 Hz); $600\text{ kHz} \rightarrow 58.90\text{ W}$ (10k voxels @ 60 Hz). Still **`BLOCKED(SPECTRUM_MONOCHROME)`** ($\text{N}_2/\text{N}_2^+$ 337–428 nm blue-white, no RGB), **`BLOCKED(ACOUSTIC_SHOCK_NOx_O3)`** (94.5–101.5 dB continuous SPL @ 1 m; 108.3 dB single-pulse peak), and **`BLOCKED(SAFETY_MPE_CLASS4)`** (NOHD $\sim 10\text{--}22\text{ m}$ vs. 1.58–4.8 mW/cm$^2$ MPE).
   - **ns (5 ns, $I_{\text{th}} = 10^{11}\text{ W/cm}^2$, $9.82\text{ mJ/pulse}$):** $1.18\text{--}5.89\text{ kW}$ optical average power, **123.7–130.7 dB SPL @ 1 m**, $0.94\text{--}4.71\text{ ppm/min}$ $\text{NO}_x$ in $75\text{ m}^3$ (hits NIOSH 1 ppm $\text{NO}_2$ ceiling in $<1\text{ min}$), NOHD $\sim 55\text{--}122\text{ m}$. **`BLOCKED(POWER_BUDGET_NS)`**, **`BLOCKED(ACOUSTIC_SHOCK_NOx_O3)`**, **`BLOCKED(SAFETY_MPE_CLASS4)`**, **`BLOCKED(SPECTRUM_MONOCHROME)`**.

2. **Route C (Two-Step / Two-Photon Upconversion):**
   - **Contained ZBLAN ($\text{Pr/Er/Tm}$) & Alkali/Hg Vapour (Rb/Cs/Hg):** **`BLOCKED(ENCLOSURE_VIOLATION)`** (requires solid host or sealed heated glass cell).
   - **Pure Open Air ($\text{N}_2/\text{O}_2$):** **`BLOCKED(OPEN_AIR_ENERGY_GAP)`** (no dipole-allowed visible two-step states below $>6\text{--}11\text{ eV}$ VUV/breakdown).
   - **Open-Air UCNP Aerosol ($\text{NaYF}_4:\text{Yb,Er/Tm}$ @ 980 nm):** **`BLOCKED(AEROSOL_QUANTUM_YIELD_AND_MPE)`**. At $1\text{ mg/m}^3$ ($28\times$ EPA $\text{PM}_{2.5}$) and $100\text{ W/cm}^2$, steady-state luminance is $0.0019\text{ cd/m}^2$ ($>2.5\times 10^4\times$ below $50\text{ cd/m}^2$); scanning $8.3\,\mu\text{s}$ dwell requires $F_{\text{sat}} = 16.9\text{ J/cm}^2 \implies I \sim 2\text{ MW/cm}^2$ ($>5\times 10^8\times$ over $3.63\text{ mW/cm}^2$ 980 nm MPE).

## Open Interfaces / Requests
- `materials-safety-redteam`: Confirm VETO alignment on Class 4 NOHD ($>10\text{ m}$), $\text{O}_3/\text{NO}_x$/UV exposure, and rare-earth aerosol inhalation limits.
- `sim-engineer`: Route B & C numbers in `sim_plasma_and_refractive.json` are verified and ready for final comparative trade-space table.
