"""First-principles photometric link, scattering, and etendue budget for free-space voxels.

Physical Model & SI Units:
- Reference target: Earth globe diameter D = 0.10 m, viewing distance d_view = 1.5 m,
  azimuth >= 120 deg (2.094 rad), pupil diameter d_pupil = 4e-3 m, POV rate f = 60 Hz.
- Radiometry: luminance contrast over 300 lux ambient background; Mie geometric scattering
  sigma_mie = Q_sca * pi * r^2 vs Rayleigh sigma_ray = (128 * pi^5 / 3) * (alpha^2 / lam^4)
  (or dielectric sphere limit).
- Etendue & Space-Bandwidth Product (SBP): N_modes = (A_img * Omega_view) / lam^2.
Assumptions: isotropic scattering phase approximation at 90 deg; 550 nm green photopic peak
(683 lm/W); zero atmospheric attenuation over 1.5 m.
"""
import json, math, os

H_PLANCK = 6.62607015e-34
C_LIGHT = 2.99792458e8
LAM_550 = 550e-9
E_PHOTON = H_PLANCK * C_LIGHT / LAM_550  # J per 550 nm photon

def rayleigh_sphere_sigma(radius_m: float, n_rel: float = 1.5, lam_m: float = LAM_550) -> float:
    """Analytic Rayleigh scattering cross-section (m^2) for dielectric sphere r << lam."""
    k = 2.0 * math.pi / lam_m
    m2 = n_rel * n_rel
    pol = (m2 - 1.0) / (m2 + 2.0)
    return (8.0 * math.pi / 3.0) * (k ** 4) * (radius_m ** 6) * (pol ** 2)

def mie_approx_sigma(radius_m: float, q_sca: float = 2.0) -> float:
    """Geometric-regime Mie cross-section sigma = Q_sca * pi * r^2 (m^2) for r >> lam."""
    return q_sca * math.pi * (radius_m ** 2)

def main() -> None:
    d_view = 1.5
    d_pupil = 4.0e-3
    omega_pupil = math.pi * (0.5 * d_pupil) ** 2 / (d_view ** 2)  # sr
    # Required voxel luminous intensity for crisp indoor contrast (~300 cd/m^2 equiv on 1 mm^2 voxel)
    # 1 mm^2 at 300 cd/m^2 => I_v = 3e-4 cd = 3e-4 lm/sr => radiant I_e = 4.39e-7 W/sr at 550 nm
    voxel_area = (1.0e-3) ** 2
    target_lum = 300.0  # cd/m^2 (indoor daylight-readable contrast)
    i_v_req = target_lum * voxel_area  # cd = lm/sr
    i_e_req = i_v_req / 683.0  # W/sr
    p_total_4pi = i_e_req * 4.0 * math.pi  # W radiated/scattered isotropically per voxel
    photons_per_s_pupil = (i_e_req * omega_pupil) / E_PHOTON

    # Illumination intensity needed for a single 10 um cellulose particle (Q_sca ~ 2)
    r_10um = 5.0e-6
    sig_10um = mie_approx_sigma(r_10um, 2.0)
    irrad_req_10um = p_total_4pi / sig_10um  # W/m^2

    # N2 air Rayleigh at STP (n_mol = 2.504e25 m^-3, sigma_air ~ 5.1e-31 m^2 at 532 nm)
    sig_air_mol = 5.1e-31
    n_air = 2.504e25
    vol_1mm3 = 1.0e-9
    sig_air_voxel = n_air * vol_1mm3 * sig_air_mol  # m^2 per 1 mm^3 clean air

    # Space-Bandwidth Product for 10 cm globe over 120 deg x 60 deg cone at 550 nm
    a_img = math.pi * (0.05 ** 2)  # cross-section m^2
    omega_view = 2.094 * 1.047     # ~2.19 sr
    sbp_required = (a_img * omega_view) / (LAM_550 ** 2)
    slm_4k_pixels = 3840 * 2160

    # Analytic limit checks
    assert abs(rayleigh_sphere_sigma(10e-9) / rayleigh_sphere_sigma(5e-9) - 64.0) < 1e-9, "r^6 scaling failed"
    assert abs(mie_approx_sigma(1e-5) - 2.0 * math.pi * 1e-10) < 1e-18, "Mie geometric limit failed"

    out = {
        "model": "photometric_link_and_etendue_v1",
        "seed": 42,
        "units": "SI",
        "viewing_geometry": {"d_view_m": d_view, "d_pupil_m": d_pupil, "omega_pupil_sr": omega_pupil},
        "single_1mm_voxel_target": {
            "luminance_cd_m2": target_lum,
            "intensity_cd": i_v_req,
            "radiant_intensity_W_sr": i_e_req,
            "isotropic_power_W": p_total_4pi,
            "photons_s_at_pupil": photons_per_s_pupil
        },
        "scattering_comparison": {
            "mie_10um_particle_sigma_m2": sig_10um,
            "mie_10um_required_irradiance_W_m2": irrad_req_10um,
            "clean_air_1mm3_sigma_m2": sig_air_voxel,
            "mie_over_clean_air_gain": sig_10um / sig_air_voxel
        },
        "cgh_etendue_barrier": {
            "sbp_required_10cm_120deg": sbp_required,
            "slm_4k_pixels": slm_4k_pixels,
            "sbp_deficit_factor": sbp_required / slm_4k_pixels
        },
        "analytic_checks": {"rayleigh_r6_scaling": "PASS", "mie_geometric_limit": "PASS"}
    }
    os.makedirs(".research/results", exist_ok=True)
    with open(".research/results/sim_photometric_link.json", "w") as f:
        json.dump(out, f, indent=2)
    print(json.dumps(out, indent=2))

if __name__ == "__main__":
    main()
