# Investigation Plan — `plasma-nonlinear` (Programme AERIAL-VOXEL / Project AEROVOX)

**Agent:** `plasma-nonlinear` (Plasma, Nonlinear & Medium Physicist)
**Target Benchmark:** >= 10 cm diameter ($V \ge 523.6\text{ cm}^3$, $A \approx 314.2\text{ cm}^2$), >= 60 Hz, >= 120 deg azimuth, full-colour RGB Earth globe in open air (zero physical enclosure).

## Workstreams

1. **Empirical Literature & Parameter Verification (`search_web`)**
   - Verify published parameters for **Aerial Burton** (Burton Inc. / Kimura et al. / Saito et al. ns 1064/532 nm air-plasma displays: pulse energy, rep rate, voxel rate, volume, SPL).
   - Verify **Fairy Lights in Femtoseconds** (Ochiai, Kumagai, Hoshi, Rekimoto, Hasegawa, Hayasaki 2015/2016: Ti:Sapphire / Yb fs pulse duration, pulse energy, rep rate, SLM hologram parallelization, voxel rate, touchability).
   - Verify recent MHz/multi-kHz fs filamentation & plasma-accumulation threshold reductions.
   - Verify **Route C** two-step upconversion (Downing et al. 1996 *Science* Pr/Er/Tm ZBLAN; Rb/Cs/Hg/I2 two-step vapour excitation; UCNP $\text{NaYF}_4:\text{Yb}^{3+},\text{Er}^{3+}/\text{Tm}^{3+}$ cross-sections and saturation irradiances) and $\text{N}_2/\text{O}_2/\text{Ar}$ first excited state energies.
   - Verify ozone ($\text{O}_3$) and $\text{NO}_x$ laser-spark yields (molecules/J or g/J), plasma acoustic shockwave scaling, and ANSI Z136.1 / IEC 60825-1 MPE limits.

2. **First-Principles Quantitative Budgets (SI Units + Lab Units)**
   - **Route B (fs/ns Air Plasma & Filamentation):**
     - Breakdown irradiance thresholds: ns cascade ($\sim 10^{10}\text{--}10^{11}\text{ W/cm}^2$) vs. fs multiphoton/tunneling ($\sim 10^{13}\text{--}10^{14}\text{ W/cm}^2$), Keldysh parameter $\gamma$, self-focusing critical power $P_{\text{cr}}$.
     - Pulse energy budget ($0.1\text{--}5\text{ mJ/voxel}$ and fs minimum $\sim 10\text{--}100\,\mu\text{J/voxel}$), repetition rate for $N$ voxels at 60 Hz (baseline $N=2{,}000$ voxels $\times 60\text{ Hz} = 120\text{ kHz}$ $\rightarrow 12\text{--}600\text{ W}$ average optical power; scaling to $N=10{,}000$ globe voxels $\rightarrow 600\text{ kHz}$).
     - Radiative spectrum & RGB colour feasibility ($\text{N}_2$ 337/391 nm, $\text{N}_2^+$ 391/428 nm, O I 777 nm, bremsstrahlung continuum — blue-violet dominant, lacking saturated red/green).
     - Acoustic shockwave SPL (Sedov-Taylor blast scaling, dB at 1 m), $\text{O}_3$ and $\text{NO}_x$ production rates ($\text{mg/s}$, room ppm buildup vs OSHA/NIOSH PEL), UV-A/B/C hazard, and eye-safety MPE violation factor / NOHD.
   - **Route C (Two-Step / Two-Photon Upconversion):**
     - Non-resonant two-photon $\sigma^{(2)}$ ($\sim 10^{-50}\text{ cm}^4\text{ s/photon} = 1\text{ GM}$) vs. resonant two-step sequential absorption in Rb/Cs/Hg/$\text{I}_2$ vapour or $\text{RE}^{3+}$ ($\text{Er}/\text{Yb}/\text{Tm}$) doped media.
     - Quantitative proof of why open air ($\text{N}_2/\text{O}_2/\text{Ar}$) has no accessible visible two-step transitions (first dipole-allowed / metastable levels $> 6\text{--}11\text{ eV}$ deep UV!).
     - Power & luminance budgets for contained doped solid/vapour cell vs. seeded vapour/aerosol in open air, and architectural/safety barriers.

3. **Python Verification & Deliverables**
   - Run a concise Python verification script for numerical consistency across all budgets.
   - Write `.research/agents/plasma-nonlinear/findings.md` and `handoff.md`.
   - Append single-line JSON entries to `.research/bus/messages.jsonl` and `.research/ledger.jsonl`.
   - Set `.research/agents/plasma-nonlinear/status.json` to `done` and report back via `send_message`.
