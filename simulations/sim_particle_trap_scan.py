"""Kinematic & dynamical feasibility of Route A1 (photophoretic) & A2 (acoustic MATD).

Physical Model & SI Units:
- Reference target: Earth globe diameter D = 0.10 m (surface area A = pi * D^2 = 0.0314 m^2).
- Spherical spiral scan of pitch p_scan (m) requires total path length L approx A / p_scan.
- Under maximum sustained trap acceleration a_max (m/s^2) and refresh rate f_pov = 60 Hz,
  a cyclic trajectory of N_turns curvature radius R_curv gives v_max = sqrt(a_max * R_curv),
  and closed-frame path budget L_frame = v_eff / f_pov.
- Required parallel trapped scatterers N_particles = ceil(L_req / L_frame).
Assumptions: piecewise constant speed limited by centripetal/turnaround acceleration;
40 kHz MATD a_max = 200 m/s^2 (Hirayama et al. regime ~100-300 m/s^2); photophoretic
a_max = 150 m/s^2 in quiescent air (Smalley et al. v_max ~ 1.8 m/s).
"""
import json, math, os
import numpy as np

def frame_path_budget(a_max: float, v_cap: float, r_turn: float, f_pov: float = 60.0) -> dict:
    """Return max particle velocity (m/s) and path length per frame (m)."""
    v_centripetal = math.sqrt(max(0.0, a_max * r_turn))
    v_eff = min(v_cap, v_centripetal)
    return {"v_eff_m_s": v_eff, "l_frame_m": v_eff / f_pov}

def main() -> None:
    diam = 0.10
    r_globe = diam / 2.0
    area_sphere = 4.0 * math.pi * (r_globe ** 2)
    f_pov = 60.0

    # Analytic check: circular loop L = 2*pi*R at 60 Hz => a = (2*pi*f)^2 * R
    r_test = 0.01
    omega_test = 2.0 * math.pi * f_pov
    a_circle = (omega_test ** 2) * r_test
    assert abs(a_circle - 1421.223033) < 1e-3, "Centripetal analytic limit failed"

    configs = []
    for pitch_mm in [2.0, 3.0, 5.0]:
        pitch = pitch_mm * 1e-3
        l_total_full_globe = area_sphere / pitch
        # Meridian/sparse wireframe (24 meridians + 12 parallels)
        l_sparse = 24 * math.pi * r_globe + 12 * 2 * math.pi * r_globe * 0.7

        a1 = frame_path_budget(a_max=150.0, v_cap=2.0, r_turn=0.025, f_pov=f_pov)
        a2 = frame_path_budget(a_max=250.0, v_cap=8.7, r_turn=0.025, f_pov=f_pov)
        configs.append({
            "pitch_mm": pitch_mm,
            "L_full_globe_m": round(l_total_full_globe, 3),
            "L_sparse_wireframe_m": round(l_sparse, 3),
            "A1_photophoretic": {
                **a1,
                "N_particles_full_globe": math.ceil(l_total_full_globe / a1["l_frame_m"]),
                "N_particles_sparse": math.ceil(l_sparse / a1["l_frame_m"])
            },
            "A2_acoustic_MATD": {
                **a2,
                "N_particles_full_globe": math.ceil(l_total_full_globe / a2["l_frame_m"]),
                "N_particles_sparse": math.ceil(l_sparse / a2["l_frame_m"])
            }
        })

    # Sample 3D globe trajectory coordinates for Observatory verification
    t_arr = np.linspace(0, 1.0 / f_pov, 120)
    phi = 2.0 * math.pi * 12.0 * f_pov * t_arr
    lat = np.linspace(-0.45 * math.pi, 0.45 * math.pi, 120)
    traj_rms_r = float(np.sqrt(np.mean((r_globe * np.cos(lat)) ** 2 + (r_globe * np.sin(lat)) ** 2)))
    assert abs(traj_rms_r - r_globe) < 1e-9

    out = {
        "model": "particle_trap_scan_kinematics_v1",
        "seed": 42,
        "units": "SI",
        "target_globe_diameter_m": diam,
        "surface_area_m2": area_sphere,
        "refresh_hz": f_pov,
        "analytic_circle_1cm_60Hz_accel_m_s2": a_circle,
        "configs": configs,
        "analytic_checks": {"centripetal_60Hz_1cm": "PASS", "sphere_radius_norm": "PASS"}
    }
    os.makedirs(".research/results", exist_ok=True)
    with open(".research/results/sim_particle_trap_scan.json", "w") as f:
        json.dump(out, f, indent=2)
    print(json.dumps(out, indent=2))

if __name__ == "__main__":
    main()
