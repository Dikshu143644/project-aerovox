import bpy, bmesh, math, os
from mathutils import Vector

OUT_DIR = os.path.abspath(os.path.dirname(__file__))
VIDEO_PATH = os.path.join(OUT_DIR, "aerovox_cinema.mp4")
BLEND_PATH = os.path.join(OUT_DIR, "aerovox_lab.blend")

for col in [bpy.data.objects, bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras, bpy.data.curves]:
    for item in list(col):
        col.remove(item, do_unlink=True)

scene = bpy.context.scene
scene.frame_start = 1
scene.frame_end = 144
scene.render.fps = 24

engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
if hasattr(scene, "eevee"):
    scene.eevee.taa_render_samples = 4
    if hasattr(scene.eevee, "use_raytracing"):
        scene.eevee.use_raytracing = False

scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.resolution_percentage = 100
if hasattr(scene.render.image_settings, "media_type"):
    scene.render.image_settings.media_type = 'VIDEO'
else:
    scene.render.image_settings.file_format = 'FFMPEG'
scene.render.ffmpeg.format = 'MPEG4'
scene.render.ffmpeg.codec = 'H264'
scene.render.ffmpeg.constant_rate_factor = 'MEDIUM'
scene.render.filepath = VIDEO_PATH

if not scene.world:
    scene.world = bpy.data.worlds.new("LabStudio")
bg = scene.world.node_tree.nodes.get("Background")
if bg:
    bg.inputs[0].default_value = (0.04, 0.055, 0.08, 1.0)
    bg.inputs[1].default_value = 0.9

def make_mat(name, color, metallic=0.0, roughness=0.4, emission=None, emission_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(mat, "blend_method"):
            mat.blend_method = 'BLEND'
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat

def add_box(name, loc, scale, mat, rot=(0,0,0), parent=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh); bm.free()
    ob = bpy.data.objects.new(name, mesh)
    ob.location, ob.scale, ob.rotation_euler = loc, scale, rot
    ob.data.materials.append(mat)
    if parent: ob.parent = parent
    scene.collection.objects.link(ob)
    return ob

def add_cyl(name, loc, r, d, mat, verts=16, parent=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts, radius1=r, radius2=r, depth=d)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh); bm.free()
    ob = bpy.data.objects.new(name, mesh)
    ob.location = loc
    ob.data.materials.append(mat)
    if parent: ob.parent = parent
    scene.collection.objects.link(ob)
    return ob

def add_torus(name, loc, major_r, minor_r, mat):
    curve = bpy.data.curves.new(name, type='CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = minor_r
    curve.bevel_resolution = 3
    sp = curve.splines.new('NURBS')
    pts = [(major_r * math.cos(2*math.pi*i/16), major_r * math.sin(2*math.pi*i/16), 0, 1) for i in range(16)]
    sp.points.add(len(pts) - 1)
    for idx, p in enumerate(pts): sp.points[idx].co = p
    sp.use_cyclic_u = True
    ob = bpy.data.objects.new(name, curve)
    ob.location = loc
    ob.data.materials.append(mat)
    scene.collection.objects.link(ob)
    return ob

mat_wood = make_mat("WalnutBench", (0.18, 0.10, 0.06), 0.0, 0.42)
mat_alu = make_mat("AnodizedAlu", (0.06, 0.07, 0.09), 0.85, 0.30)
mat_steel = make_mat("BrushedSteel", (0.76, 0.79, 0.84), 0.95, 0.22)
mat_pcb = make_mat("GreenPCB", (0.04, 0.26, 0.12), 0.15, 0.38)
mat_tx = make_mat("Transducer", (0.65, 0.70, 0.76), 0.9, 0.24)
mat_wave = make_mat("AcousticWave", (0.2, 0.78, 1.0), 0.0, 0.2, (0.2, 0.8, 1.0), 2.5, alpha=0.32)
mat_safety = make_mat("SafetyRing", (1.0, 0.55, 0.1), 0.0, 0.2, (1.0, 0.55, 0.1), 3.0, alpha=0.45)
mat_beam_r = make_mat("LaserR", (1.0, 0.12, 0.12), 0.0, 0.1, (1.0, 0.15, 0.15), 8.0, alpha=0.65)
mat_beam_g = make_mat("LaserG", (0.12, 1.0, 0.30), 0.0, 0.1, (0.15, 1.0, 0.35), 8.0, alpha=0.65)
mat_beam_b = make_mat("LaserB", (0.15, 0.45, 1.0), 0.0, 0.1, (0.2, 0.5, 1.0), 8.0, alpha=0.65)
mat_text = make_mat("TitleText", (0.96, 0.98, 1.0), 0.0, 0.2, (0.85, 0.95, 1.0), 2.2)

add_box("Workbench", (0, 0, -0.35), (3.8, 2.6, 0.12), mat_wood)
add_box("OpticalBreadboard", (0, 0, -0.26), (1.6, 1.2, 0.06), mat_alu)

def build_array(name, z_pos, flip=1):
    parent = bpy.data.objects.new(name, None)
    parent.location = (0, 0, z_pos)
    scene.collection.objects.link(parent)
    add_box(f"{name}_PCB", (0, 0, 0), (0.44, 0.44, 0.018), mat_pcb, parent=parent)

    # Combine all 256 transducers into ONE bmesh for blazing fast rendering
    bm = bmesh.new()
    pitch = 0.024
    off = 15 * pitch * 0.5
    for ix in range(16):
        for iy in range(16):
            res = bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=0.010, radius2=0.010, depth=0.016)
            bmesh.ops.translate(bm, verts=res['verts'], vec=(ix * pitch - off, iy * pitch - off, flip * 0.017))
    tx_mesh = bpy.data.meshes.new(f"{name}_TxCombined")
    bm.to_mesh(tx_mesh); bm.free()
    tx_mesh.materials.append(mat_tx)
    ob = bpy.data.objects.new(f"{name}_Transducers", tx_mesh)
    ob.parent = parent
    scene.collection.objects.link(ob)
    return parent

lower_arr = build_array("Lower_Array", -0.18, flip=1)
upper_arr = build_array("Upper_Array", 0.36, flip=-1)

for idx, (px, py) in enumerate([(-0.26, -0.26), (0.26, -0.26), (-0.26, 0.26), (0.26, 0.26)], 1):
    add_cyl(f"Post_{idx}", (px, py, 0.09), 0.012, 0.60, mat_steel)

add_box("FPGA_Driver", (-0.52, 0.15, -0.20), (0.24, 0.18, 0.03), mat_pcb)
add_box("PSU_Unit", (-0.52, -0.22, -0.17), (0.26, 0.20, 0.09), mat_alu)
add_box("RGB_Laser_L", (0.54, -0.30, -0.17), (0.16, 0.11, 0.09), mat_alu, rot=(0, 0, 2.55))
add_box("RGB_Laser_R", (0.54, 0.30, -0.17), (0.16, 0.11, 0.09), mat_alu, rot=(0, 0, -2.55))
for idx, (sx, sy) in enumerate([(-0.32, -0.32), (0.32, -0.32), (-0.32, 0.32), (0.32, 0.32)], 1):
    add_box(f"ToF_Sensor_{idx}", (sx, sy, -0.21), (0.04, 0.04, 0.03), mat_alu)

wave_rings = [add_torus(f"WaveRing_{i}", (0, 0, -0.08 + i * 0.068), 0.14 - 0.02*abs(i-2.5), 0.003, mat_wave) for i in range(6)]
safety_ring = add_torus("Safety_Ring", (0, 0, -0.15), 0.34, 0.004, mat_safety)

earth_root = bpy.data.objects.new("Floating_Earth_Root", None)
earth_root.location = (0, 0, 0.09)
scene.collection.objects.link(earth_root)

mat_ocean = make_mat("EarthOcean", (0.05, 0.48, 0.92), 0.0, 0.25, (0.06, 0.52, 0.98), 2.8)
mat_land = make_mat("EarthLand", (0.12, 0.72, 0.35), 0.0, 0.30, (0.15, 0.78, 0.38), 2.8)
mat_ice = make_mat("EarthIce", (0.95, 0.98, 1.0), 0.0, 0.20, (0.95, 0.98, 1.0), 3.2)

def is_land(lat, lon):
    return (math.sin(lat*3.1+0.4)*math.cos(lon*2.2-0.5) + 0.55*math.sin(lat*6.4-lon*3.1)) > 0.22

N_BEADS = 72
R_GLOBE = 0.095
golden = math.pi * (3 - math.sqrt(5))
bm_o, bm_l, bm_i = bmesh.new(), bmesh.new(), bmesh.new()
for idx_b in range(N_BEADS):
    y = 1 - (idx_b / (N_BEADS - 1)) * 2
    r = math.sqrt(max(0.0, 1 - y * y))
    th = golden * idx_b
    x, z = math.cos(th) * r, math.sin(th) * r
    lat, lon = math.asin(y), math.atan2(z, x)
    bm_t = bm_i if abs(y) > 0.85 else (bm_l if is_land(lat, lon) else bm_o)
    res = bmesh.ops.create_icosphere(bm_t, subdivisions=1, radius=0.0068)
    bmesh.ops.translate(bm_t, verts=res['verts'], vec=(x * R_GLOBE, z * R_GLOBE, y * R_GLOBE))

for name, bm_t, mat in [("Beads_Ocean", bm_o, mat_ocean), ("Beads_Land", bm_l, mat_land), ("Beads_Ice", bm_i, mat_ice)]:
    m = bpy.data.meshes.new(name)
    bm_t.to_mesh(m); bm_t.free()
    m.materials.append(mat)
    ob = bpy.data.objects.new(name, m)
    ob.parent = earth_root
    scene.collection.objects.link(ob)

bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=R_GLOBE * 0.94)
shell_mesh = bpy.data.meshes.new("POV_Shell")
bm.to_mesh(shell_mesh); bm.free()
mat_shell = make_mat("POV_Shell_Mat", (0.12, 0.55, 0.95), 0.0, 0.2, (0.15, 0.6, 1.0), 1.8, alpha=0.28)
shell_mesh.materials.append(mat_shell)
pov_shell = bpy.data.objects.new("POV_Shell", shell_mesh)
pov_shell.parent = earth_root
scene.collection.objects.link(pov_shell)

def make_beam(name, start, end, mat):
    v1, v2 = Vector(start), Vector(end)
    ob = add_cyl(name, (v1 + v2) * 0.5, 0.0024, (v2 - v1).length, mat, verts=8)
    ob.rotation_euler = (v2 - v1).to_track_quat('Z', 'Y').to_euler()
    return ob

beams = [
    make_beam("Beam_R", (0.48, -0.25, -0.15), (0.04, -0.05, 0.11), mat_beam_r),
    make_beam("Beam_G", (0.48, 0.25, -0.15), (-0.03, 0.06, 0.09), mat_beam_g),
    make_beam("Beam_B", (0.48, -0.25, -0.15), (0.0, 0.02, 0.15), mat_beam_b),
]

for name, loc, energy, size, col in [
    ("KeyLight", (1.6, -1.5, 1.8), 210.0, 1.5, (1.0, 0.96, 0.90)),
    ("RimLight", (-1.8, 1.6, 1.2), 130.0, 1.2, (0.72, 0.88, 1.0)),
    ("FillLight", (0.0, 2.2, 0.6), 55.0, 2.0, (0.9, 0.95, 1.0))
]:
    ld = bpy.data.lights.new(name, type='AREA')
    ld.energy, ld.size, ld.color = energy, size, col
    lo = bpy.data.objects.new(name, ld)
    lo.location = loc
    lo.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.collection.objects.link(lo)

cam_target = bpy.data.objects.new("CamTarget", None)
cam_target.location = (0, 0, 0.05)
scene.collection.objects.link(cam_target)

cam_data = bpy.data.cameras.new("CinemaCam")
cam_data.lens = 42.0
cam_obj = bpy.data.objects.new("CinemaCam", cam_data)
scene.collection.objects.link(cam_obj)
scene.camera = cam_obj
ttc = cam_obj.constraints.new(type='TRACK_TO')
ttc.target = cam_target
ttc.track_axis = 'TRACK_NEGATIVE_Z'
ttc.up_axis = 'UP_Y'

def add_caption(name, text_str, start_f, end_f):
    tc = bpy.data.curves.new(name, type='FONT')
    tc.body = text_str
    tc.align_x = 'CENTER'
    tc.size = 0.050
    tc.extrude = 0.003
    ob = bpy.data.objects.new(name, tc)
    ob.parent = cam_obj
    ob.location = (0, -0.34, -1.15)
    ob.data.materials.append(mat_text)
    scene.collection.objects.link(ob)
    for f, hide in [(1, True), (start_f, False), (end_f, True)]:
        ob.hide_render = hide
        ob.keyframe_insert(data_path="hide_render", frame=f)
    return ob

add_caption("Cap_1", "STEP 1: 40 kHz Ultrasonic Arrays (512 Speakers)", 1, 37)
add_caption("Cap_2", "STEP 2: Sound Waves Hold 72 Foam Beads in Mid-Air", 37, 73)
add_caption("Cap_3", "STEP 3: RGB Lasers Paint a 360° Floating 3D Earth", 73, 109)
add_caption("Cap_4", "STEP 4: Hand-Safe Auto-Mute (<115 dB) | Est. Rs. 55k-1.45L", 109, 145)

upper_arr.location = (0, 0, 0.72)
upper_arr.keyframe_insert(data_path="location", frame=1)
upper_arr.location = (0, 0, 0.36)
upper_arr.keyframe_insert(data_path="location", frame=32)

for wr in wave_rings:
    wr.scale = (0.01, 0.01, 0.01)
    wr.keyframe_insert(data_path="scale", frame=35)
    wr.scale = (1.0, 1.0, 1.0)
    wr.keyframe_insert(data_path="scale", frame=48)

earth_root.scale = (0.01, 0.01, 0.01)
earth_root.keyframe_insert(data_path="scale", frame=36)
earth_root.scale = (1.0, 1.0, 1.0)
earth_root.keyframe_insert(data_path="scale", frame=66)
earth_root.rotation_euler = (0, 0, 0)
earth_root.keyframe_insert(data_path="rotation_euler", frame=66)
earth_root.rotation_euler = (0, 0, math.pi * 2.2)
earth_root.keyframe_insert(data_path="rotation_euler", frame=144)

pov_shell.scale = (0.01, 0.01, 0.01)
pov_shell.keyframe_insert(data_path="scale", frame=72)
pov_shell.scale = (1.0, 1.0, 1.0)
pov_shell.keyframe_insert(data_path="scale", frame=82)

for b in beams:
    b.hide_render = True
    b.keyframe_insert(data_path="hide_render", frame=1)
    b.hide_render = False
    b.keyframe_insert(data_path="hide_render", frame=74)

safety_ring.hide_render = True
safety_ring.keyframe_insert(data_path="hide_render", frame=1)
safety_ring.hide_render = False
safety_ring.keyframe_insert(data_path="hide_render", frame=109)

for f in range(1, 145, 8):
    u = (f - 1) / 143.0
    ang = -0.8 + u * 2.1 * math.pi
    rad = 1.45 - 0.35 * math.sin(u * math.pi)
    z_c = 0.62 - 0.25 * math.sin(u * math.pi * 0.8)
    cam_obj.location = (rad * math.cos(ang), rad * math.sin(ang), z_c)
    cam_obj.keyframe_insert(data_path="location", frame=f)

bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
print("Saved .blend ->", BLEND_PATH)
bpy.ops.render.render(animation=True)
print("Rendered MP4 ->", VIDEO_PATH)
