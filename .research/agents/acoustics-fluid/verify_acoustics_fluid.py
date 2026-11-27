"""
First-principles quantitative verification script for Programme AERIAL-VOXEL / AEROVOX.
Covers:
  - Route A2: 40 kHz MATD Gor'kov potential, trapping force, acceleration, drag-limited speed,
    60 Hz closed-loop path length, acoustic streaming, Bjerknes & Rayleigh spacing limits,
    multi-particle N_p power-splitting penalty, and 512-transducer array SPL/power budget.
  - Route D:  Ultrasonic refractive-index gradients (Gladstone-Dale), deflection angle,
    Raman-Nath diffraction angle, Ewald-sphere spatial-frequency mismatch, Fresnel &
    Rayleigh-Gans off-axis contrast vs ambient air Rayleigh scattering.
  - Route F:  Laminar aerosol curtains & vortex-ring mist (Re, viscous/turbulent spread,
    vortex-ring Lamb-Saffman dynamics, Stokes settling, D^2 evaporation with wet-bulb
    correction, Mie optical depth vs haze).
"""
import math

# ==============================================================================
# 0. Ambient Air & Physical Constants (20 C, 1 atm)
# ==============================================================================
T_0 = 293.15            # K
P_0 = 101325.0          # Pa
gamma = 1.4             # adiabatic index of air
rho_0 = 1.204           # kg/m^3
c_0 = 343.0             # m/s (matches lambda_a = 8.575 mm at 40 kHz)
Z_0 = rho_0 * c_0       # Pa*s/m (412.972 Rayl)
mu_a = 1.825e-5         # Pa*s
nu_a = mu_a / rho_0     # m^2/s (1.5158e-5)
g = 9.80665             # m/s^2
p_ref = 20e-6           # Pa (SPL reference)
lam_opt = 532e-9        # m (green reference)

def spl_to_prms(spl_db):
    return p_ref * (10.0 ** (spl_db / 20.0))

def prms_to_spl(prms):
    return 20.0 * math.log10(prms / p_ref)

print("=== ROUTE A2: MATD 40 kHz ACOUSTOPHORETIC TRAP ===")
f_a = 40000.0
lam_a = c_0 / f_a
k_a = 2.0 * math.pi / lam_a
omega_a = 2.0 * math.pi * f_a
print(f"f_a = {f_a/1e3:.1f} kHz, lambda_a = {lam_a*1e3:.3f} mm, k_a = {k_a:.2f} rad/m")

# EPS bead properties
rho_p = 20.0            # kg/m^3 (typical EPS foam bead: 15-30 kg/m^3)
c_p = 500.0             # m/s effective cellular sound speed (kappa_p << kappa_0)
f1 = 1.0 - (rho_0 * c_0**2) / (rho_p * c_p**2)
f2 = 2.0 * (rho_p - rho_0) / (2.0 * rho_p + rho_0)
gorkov_factor = f1 / 3.0 + f2 / 2.0
print(f"EPS rho_p={rho_p} kg/m^3: f1={f1:.4f}, f2={f2:.4f}, (f1/3 + f2/2)={gorkov_factor:.4f}")

def ka_suppression(a_m):
    x = k_a * a_m
    if x < 1e-6:
        return 1.0
    y = 2.0 * x
    return 3.0 * (math.sin(y) - y * math.cos(y)) / (y**3)

T_frame = 1.0 / 60.0    # s (16.667 ms)

print("\n--- Particle Size Sensitivity at 160 dB SPL (P_rms=2000 Pa, P_pk=2828 Pa) ---")
p_pk_160 = math.sqrt(2.0) * spl_to_prms(160)
lat_ratio = 0.22        # Typical lateral-to-axial force ratio for focused twin-trap (w0 ~ lam_a)
C_D = 0.55              # Schiller-Naumann at Re_p ~ 300-1000
for d_mm in [1.0, 1.5, 2.0, 2.5, 3.0]:
    a_m = (d_mm * 1e-3) / 2.0
    m_kg = (4.0 / 3.0) * math.pi * (a_m**3) * rho_p
    fk = ka_suppression(a_m)
    F_z_id = (math.pi * (a_m**3) * k_a * (p_pk_160**2) / (rho_0 * c_0**2)) * gorkov_factor
    F_z_c = F_z_id * fk
    a_z_c = F_z_c / m_kg
    a_l_c = a_z_c * lat_ratio
    v_d_lat = math.sqrt((8.0 * a_m * rho_p * a_l_c) / (3.0 * rho_0 * C_D))
    v_d_ax = math.sqrt((8.0 * a_m * rho_p * a_z_c) / (3.0 * rho_0 * C_D))
    print(f"  d={d_mm:.1f} mm: m={m_kg*1e9:6.1f} ug, ka={k_a*a_m:.3f}, S_ka={fk:.3f}, "
          f"F_z={F_z_c*1e3:.3f} mN, a_z={a_z_c:6.1f} m/s^2, a_lat={a_l_c:5.1f} m/s^2, "
          f"v_lat={v_d_lat:.2f} m/s, v_ax={v_d_ax:.2f} m/s")

print("\n--- SPL Sweep for 2.0 mm EPS Bead (m = 83.78 ug, ka = 0.733, S_ka = 0.801) ---")
print(f"{'SPL(dB)':>7} | {'P_rms(Pa)':>9} | {'P_pk(Pa)':>8} | {'F_z(mN)':>8} | {'a_z_corr':>8} | {'a_lat_3D':>8} | {'v_lat(ax)':>10} | {'D_circ_lat':>10} | {'L_60Hz_v':>9}")
d_p = 2.0e-3
a_p = d_p / 2.0
m_p = (4.0 / 3.0) * math.pi * (a_p**3) * rho_p
finite_ka = ka_suppression(a_p)

for spl in [150, 155, 158, 160, 162, 165]:
    p_rms = spl_to_prms(spl)
    p_pk = math.sqrt(2.0) * p_rms
    F_z_ideal = (math.pi * (a_p**3) * k_a * (p_pk**2) / (rho_0 * c_0**2)) * gorkov_factor
    F_z_corr = F_z_ideal * finite_ka
    a_z_corr = F_z_corr / m_p
    a_lat = a_z_corr * lat_ratio
    v_drag_lat = math.sqrt((8.0 * a_p * rho_p * a_lat) / (3.0 * rho_0 * C_D))
    v_drag_ax = math.sqrt((8.0 * a_p * rho_p * a_z_corr) / (3.0 * rho_0 * C_D))
    D_circ_lat = (a_lat * (T_frame**2)) / (2.0 * (math.pi**2))
    L_v_lat = v_drag_lat * T_frame
    print(f"{spl:7d} | {p_rms:9.1f} | {p_pk:8.1f} | {F_z_corr*1e3:8.3f} | {a_z_corr:8.1f} | {a_lat:8.1f} | "
          f"{v_drag_lat:4.2f}({v_drag_ax:4.1f}) | {D_circ_lat*1e3:7.2f} mm | {L_v_lat*1e2:6.2f} cm")

# Trap stiffness and natural oscillation frequency around node
# F_z ~ -k_trap * z near node where sin(2kz) ~ 2kz -> k_trap = 2 * k_a * F_z_corr
F_z_160 = (math.pi * (a_p**3) * k_a * (p_pk_160**2) / (rho_0 * c_0**2)) * gorkov_factor * finite_ka
k_trap_z = 2.0 * k_a * F_z_160
f_res_z = (1.0 / (2.0 * math.pi)) * math.sqrt(k_trap_z / m_p)
k_trap_lat = k_trap_z * 0.15 # lateral waist ~ 2.5x wider gradient scale
f_res_lat = (1.0 / (2.0 * math.pi)) * math.sqrt(k_trap_lat / m_p)
U_depth_160 = F_z_160 / k_a
print(f"\nTrap stiffness @ 160 dB (2 mm bead): dU={U_depth_160*1e6:.2f} uJ, "
      f"k_z={k_trap_z:.3f} N/m (f_res_z={f_res_z:.0f} Hz), f_res_lat={f_res_lat:.0f} Hz")

# 512-transducer MATD array budget (2 x 256 Murata MA40S4S, 16x16 cm boards, H = 20 cm separation)
# Single MA40S4S: ~120 dB SPL @ 30 cm at 10 V_rms (p_rms = 20 Pa @ 0.3 m -> B = p_rms*r = 6.0 Pa*m)
# Overdriven or 20 Vpp (~7.07 Vrms): p_rms ~ 14.1 Pa @ 0.3 m -> B = 4.24 Pa*m; at 28 Vpp (10 Vrms) B = 6.0 Pa*m
N_trans = 512
r_avg = 0.12 # m mean distance from transducer to center
D_avg = 0.72 # mean directivity factor cos/bessel weighting over 16x16 board
eta_twin = 0.55 # twin-trap phase splitting amplitude efficiency (vs pure standing-wave focus)
for V_pp in [20.0, 28.3, 40.0]:
    V_rms = V_pp / (2.0 * math.sqrt(2.0))
    B_single = 6.0 * (V_rms / 10.0) # Pa*m on-axis RMS
    p_rms_sw = N_trans * (B_single / r_avg) * D_avg * eta_twin
    spl_focus = prms_to_spl(p_rms_sw)
    # Electrical power: MA40S4S impedance at 40 kHz resonance ~ 400-800 Ohm, typical ~0.15-0.4 W/transducer at 20-28 Vpp
    P_elec_total = N_trans * (V_rms**2 / 500.0)
    # Acoustic radiated power (efficiency ~ 25%)
    P_ac_total = 0.25 * P_elec_total
    print(f"512-Tx Array @ {V_pp:4.1f} Vpp ({V_rms:4.1f} Vrms): Twin-trap P_rms={p_rms_sw:6.0f} Pa ({spl_focus:.1f} dB), "
          f"P_elec~{P_elec_total:5.1f} W, P_ac~{P_ac_total:4.1f} W")

# Rayleigh spacing & Secondary Bjerknes interaction
# Rayleigh limit: 0.61 * lambda_a / NA; for NA = sin(theta) ~ 0.70 (16x16 array at 10 cm half-gap, theta~45 deg -> NA~0.707)
NA_ac = 0.707
dx_rayleigh = 0.61 * lam_a / NA_ac
# Secondary Bjerknes dipole+monopole scaling: F_B ~ 4*pi*a^6 * k^2 * ... wait: in standing wave node (p=0, v=max),
# dipole-dipole interaction dominates: F_B,dip = (3*pi*rho_0*a^6 * v_ac^2) / (2 * d^4) * ... (attractive transverse to v, repulsive parallel)
# Actually F_B,dip = 6*pi*rho_0 * a^6 * v_ac_rms^2 / d^4 (order of magnitude at node)
v_ac_rms_160 = spl_to_prms(160) / Z_0
print(f"\nMulti-particle limits @ 160 dB (2 mm bead, F_lat = {F_z_160*lat_ratio*1e3:.3f} mN):")
print(f"  Rayleigh acoustic focal spot (NA={NA_ac:.3f}): {dx_rayleigh*1e3:.2f} mm (standing-wave node pitch = {lam_a/2*1e3:.2f} mm)")
for d_sep_mm in [4.3, 6.0, 8.6, 12.9]:
    d_sep = d_sep_mm * 1e-3
    F_bjerknes = 6.0 * math.pi * rho_0 * (a_p**6) * (v_ac_rms_160**2) / (d_sep**4)
    ratio_to_trap = F_bjerknes / (F_z_160 * lat_ratio)
    print(f"  Sep d={d_sep_mm:4.1f} mm ({d_sep_mm/(lam_a*1e3):.2f} lam_a): F_Bjerknes_dip ~ {F_bjerknes*1e3:.4f} mN ({ratio_to_trap*100:.1f}% of F_lat)")

# Multi-trap DOF/power splitting penalty (512 transducers shared across N_p simultaneous particles)
print("\nMulti-particle N_p splitting penalty (fixed 512 Tx @ 160 dB single-trap baseline, P_trap ~ 1/sqrt(N_p)):")
for N_p in [1, 4, 8, 16, 32, 64]:
    a_lat_Np = (F_z_160 * lat_ratio / m_p) / N_p
    v_Np = math.sqrt((8.0 * a_p * rho_p * a_lat_Np) / (3.0 * rho_0 * C_D))
    L_total_60Hz = N_p * v_Np * T_frame
    print(f"  N_p={N_p:2d} particles: a_lat={a_lat_Np:5.1f} m/s^2, v_lat={v_Np:4.2f} m/s, total swarm path/frame={L_total_60Hz*100:5.1f} cm")

# 10 cm Globe Target Path Requirement:
D_globe = 0.10
L_equator = math.pi * D_globe
L_wireframe = 6.0 * (math.pi * D_globe) + 5.0 * (0.7 * math.pi * D_globe) # 6 meridians + 5 parallels
L_dense = (math.pi * D_globe**2) / 3.0e-3 # 3 mm scan pitch over sphere area
print(f"\n10 cm Globe Path Budgets at 60 Hz:")
print(f"  Single equator circumference = {L_equator*100:.1f} cm (requires v={L_equator/T_frame:.1f} m/s, a_c={2*math.pi**2*D_globe/T_frame**2:.0f} m/s^2)")
print(f"  Sparse wireframe (6M+5P)     = {L_wireframe*100:.1f} cm = {L_wireframe:.2f} m")
print(f"  Dense 3 mm spiral coverage   = {L_dense:.2f} m")

# Acoustic boundary layer & streaming
delta_nu = math.sqrt(2.0 * nu_a / omega_a)
alpha_40k = 0.15 # Np/m (~1.3 dB/m at 40 kHz, 50% RH, 20 C)
v_ac_160 = p_pk_160 / Z_0
u_rayleigh_160 = (3.0 / 8.0) * (v_ac_160**2) / c_0
I_160 = (spl_to_prms(160)**2) / (2.0 * Z_0)
u_eckart_160 = math.sqrt((2.0 * alpha_40k * I_160 * 0.15) / (rho_0 * c_0))
print(f"Streaming @ 160 dB: delta_nu={delta_nu*1e6:.1f} um, v_ac_pk={v_ac_160:.2f} m/s, "
      f"Schlichting/Rayleigh u_s={u_rayleigh_160*100:.1f} cm/s, Bulk Eckart/Stuart u_jet~{u_eckart_160:.2f} m/s")

# ==============================================================================
print("\n=== ROUTE D: ULTRASONIC REFRACTIVE-INDEX GRADIENTS IN AIR ===")
K_GD = 2.26e-4          # m^3/kg (Gladstone-Dale constant of air at ~550 nm)
n_0 = 1.0 + K_GD * rho_0
beta_nl = (gamma + 1.0) / 2.0
L_int = 0.01            # 1 cm interaction length
beta_ray_air = 1.2e-5   # m^-1 Rayleigh scattering extinction of clean air at 532 nm

print(f"n_0 = {n_0:.7f}, K_GD = {K_GD:.2e} m^3/kg, Ambient air Rayleigh beta = {beta_ray_air:.1e} /m")
print(f"{'SPL(dB)':>7} | {'P_rms(Pa)':>9} | {'P_pk(Pa)':>8} | {'drho/rho':>9} | {'delta_n_pk':>10} | {'theta_defl':>10} | {'phi_RN(rad)':>11} | {'x_shock(40k)':>12} | {'R_Fresnel':>10}")
for spl in [140, 150, 155, 160, 165, 170]:
    p_rms = spl_to_prms(spl)
    p_pk = math.sqrt(2.0) * p_rms
    drho_rel = p_pk / (gamma * P_0)
    dn = K_GD * rho_0 * drho_rel
    theta_defl = L_int * k_a * dn
    phi_rn = (2.0 * math.pi / lam_opt) * dn * L_int
    x_s = (rho_0 * (c_0**3)) / (beta_nl * omega_a * p_pk)
    R_fres = (dn / 2.0)**2
    print(f"{spl:7d} | {p_rms:9.1f} | {p_pk:8.1f} | {drho_rel:9.2e} | {dn:10.2e} | {theta_defl:10.2e} | {phi_rn:11.3f} | {x_s*100:9.1f} cm | {R_fres:10.2e}")

for f_us in [40e3, 200e3, 1.0e6]:
    lam_us = c_0 / f_us
    theta_diff = lam_opt / lam_us
    print(f"At f_us = {f_us/1e3:6.1f} kHz (lam={lam_us*1e3:.3f} mm): 1st-order Bragg/RN angle = {math.degrees(theta_diff):.5f} deg")
q_30 = 2.0 * (2.0 * math.pi / lam_opt) * math.sin(math.radians(15.0))
f_bragg_30 = c_0 * q_30 / (2.0 * math.pi)
print(f"Acoustic frequency needed for 30-deg Bragg scattering of 532 nm light: {f_bragg_30/1e6:.1f} MHz")
# Compare air Rayleigh scattering over 1 cm path vs Fresnel bound
print(f"Clean-air Rayleigh scatter fraction over 1 cm beam = {beta_ray_air*0.01:.2e} (isotropic ~ {beta_ray_air*0.01/(4*math.pi):.2e} /sr)")

# ==============================================================================
print("\n=== ROUTE F: LAMINAR AEROSOL CURTAINS & VORTEX-RING MIST ===")
b_0 = 3.0e-3            # 3 mm curtain nozzle width
U_jet = 1.0             # m/s jet exit speed
Re_curtain = (U_jet * b_0) / nu_a
print(f"Laminar curtain (b0={b_0*1e3:.1f} mm, U0={U_jet:.1f} m/s): Re_b = {Re_curtain:.1f}")
for z_throw in [0.10, 0.20, 0.30]:
    t_flight = z_throw / U_jet
    delta_lam = math.sqrt(nu_a * t_flight)
    b_turb = b_0 + 2.0 * 0.11 * z_throw
    draft_defl = (0.15 / U_jet) * z_throw
    print(f"  Throw z={z_throw*100:4.0f} cm (t={t_flight*1e3:3.0f} ms): laminar delta_nu={delta_lam*1e3:.2f} mm, "
          f"unshrouded turb width={b_turb*100:.1f} cm, 0.15 m/s draft drift={draft_defl*100:.1f} cm")

# Vortex ring benchmark: D_r = 5 cm (R_r = 2.5 cm), a_r/R_r = 0.2, U_r = 1.5 m/s
R_r = 0.025
a_r = 0.2 * R_r
U_r = 1.5
# Lamb-Saffman: U_r = Gamma / (4*pi*R_r) * (ln(8*R_r/a_r) - 0.25)
Gamma_r = U_r * 4.0 * math.pi * R_r / (math.log(8.0 * R_r / a_r) - 0.25)
Re_Gamma = Gamma_r / nu_a
print(f"Vortex ring (D=5 cm, a/R=0.2, U={U_r} m/s): Gamma={Gamma_r:.4f} m^2/s, Re_Gamma={Re_Gamma:.0f}, "
      f"ballistic travel per 1/60s frame = {U_r*T_frame*100:.2f} cm")

# Droplet Stokes settling & D^2 evaporation (20 C, 50% RH)
D_v = 2.42e-5
rho_w = 998.0
lam_mfp = 68e-9
delta_rho_v_wb = 0.00325
delta_rho_v_iso = 0.00865
D_v_pg = 9.5e-6
rho_pg = 1036.0
rho_v_pg = 11.0 * 0.07609 / (8.3145 * T_0)

print("\nDroplet Settling & Evaporation Lifetime (20 C, 50% RH):")
print(f"{'d_p(um)':>7} | {'C_c':>5} | {'v_s(mm/s)':>10} | {'t_evap_H2O_wb':>13} | {'t_evap_H2O_iso':>14} | {'t_evap_PG':>11}")
for d_um in [1.0, 2.0, 3.0, 5.0, 10.0]:
    d_m = d_um * 1e-6
    C_c = 1.0 + (2.0 * lam_mfp / d_m) * (1.257 + 0.4 * math.exp(-0.55 * d_m / lam_mfp))
    v_s = (rho_w * (d_m**2) * g * C_c) / (18.0 * mu_a)
    t_evap_wb = (rho_w * (d_m**2)) / (8.0 * D_v * delta_rho_v_wb)
    t_evap_iso = (rho_w * (d_m**2)) / (8.0 * D_v * delta_rho_v_iso)
    t_evap_pg = (rho_pg * (d_m**2)) / (8.0 * D_v_pg * rho_v_pg)
    print(f"{d_um:7.1f} | {C_c:5.2f} | {v_s*1e3:10.4f} | {t_evap_wb*1e3:10.2f} ms | {t_evap_iso*1e3:11.2f} ms | {t_evap_pg:9.2f} s")

d_mie = 3.0e-6
Q_ext = 2.15
C_ext = Q_ext * math.pi * (d_mie**2) / 4.0
m_drop = rho_w * (4.0/3.0) * math.pi * ((d_mie/2.0)**3)
print(f"\nMie Optical Depth vs Mass Concentration (d_p=3 um, Q_ext={Q_ext}, C_ext={C_ext:.2e} m^2):")
for tau_sheet in [0.05, 0.15, 0.30]:
    L_sheet = 0.005
    n_num = tau_sheet / (C_ext * L_sheet)
    mass_conc = n_num * m_drop
    T_sheet = math.exp(-tau_sheet)
    tau_vol_10cm = tau_sheet * (0.10 / L_sheet)
    T_vol_10cm = math.exp(-tau_vol_10cm)
    print(f"  Sheet tau={tau_sheet:.2f} (T={T_sheet*100:4.1f}%): n={n_num:.2e} /m^3, mass={mass_conc*1e3:.2f} g/m^3 | "
          f"At 10 cm 3D depth: tau={tau_vol_10cm:.1f}, T={T_vol_10cm*100:5.2f}%")
