"""
Chargement de gravier — animation 3D stylisée (Blender / bpy, rendu Cycles CPU).
Usage :
  python3 scripts/blender/chargement-gravier.py --frames 1,30,60 --out /tmp/bl/frames --res 960x540 --samples 32
  python3 scripts/blender/chargement-gravier.py --out /tmp/bl/anim --res 1280x720 --samples 24   (toutes les images)
Illustration : engins modélisés de zéro, ils ne représentent pas un modèle réel précis.
"""
import argparse
import math
import random
import sys

import bpy

ap = argparse.ArgumentParser()
ap.add_argument('--frames', default='')
ap.add_argument('--out', default='/tmp/bl/anim')
ap.add_argument('--res', default='1280x720')
ap.add_argument('--samples', type=int, default=24)
args = ap.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:])

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
FPS, END = 24, 120
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, END
random.seed(4)

# ---------------------------------------------------------------- matériaux
def mat(name, col, rough=0.4, metal=0.0, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat:
        b.inputs['Coat Weight'].default_value = coat
    if name == 'lamp':
        b.inputs['Emission Color'].default_value = (1, 0.97, 0.9, 1); b.inputs['Emission Strength'].default_value = 6
    return m

M = {
    'floor': mat('floor', (0.006, 0.014, 0.045), 0.38),
    'white': mat('white', (0.82, 0.84, 0.87), 0.22, coat=0.6),
    'red': mat('red', (0.62, 0.012, 0.03), 0.3, coat=0.5),
    'navy': mat('navy', (0.008, 0.02, 0.07), 0.35),
    'glass': mat('glass', (0.02, 0.05, 0.12), 0.05, metal=0.2),
    'steel': mat('steel', (0.5, 0.52, 0.56), 0.35, metal=0.8),
    'tyre': mat('tyre', (0.012, 0.012, 0.014), 0.75),
    'hub': mat('hub', (0.62, 0.015, 0.03), 0.35),
    'lamp': mat('lamp', (1, 1, 1), 0.1),
    'bed': mat('bed', (0.7, 0.72, 0.76), 0.35, metal=0.3),
    'rockA': mat('rockA', (0.09, 0.09, 0.095), 0.9),
    'rockB': mat('rockB', (0.16, 0.155, 0.15), 0.9),
    'rockC': mat('rockC', (0.05, 0.052, 0.058), 0.9),
}


def box(name, loc, dim, m, bevel=0.06, parent=None):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.object
    o.name = name
    o.dimensions = dim
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(M[m])
    if bevel:
        mod = o.modifiers.new('b', 'BEVEL'); mod.width = bevel; mod.segments = 3
    if parent:
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    bpy.ops.object.shade_smooth()
    return o


def wheel(name, loc, r, w, parent):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=w, vertices=48, location=loc, rotation=(math.pi / 2, 0, 0))
    t = bpy.context.object; t.name = name; t.data.materials.append(M['tyre'])
    mod = t.modifiers.new('b', 'BEVEL'); mod.width = r * 0.18; mod.segments = 4
    bpy.ops.object.shade_smooth()
    for side in (-1, 1):
        bpy.ops.mesh.primitive_cylinder_add(radius=r * 0.4, depth=0.04, vertices=32,
                                            location=(loc[0], loc[1] + side * (w / 2 + 0.005), loc[2]), rotation=(math.pi / 2, 0, 0))
        h = bpy.context.object; h.data.materials.append(M['hub']); h.parent = t; h.matrix_parent_inverse = t.matrix_world.inverted()
    t.parent = parent; t.matrix_parent_inverse = parent.matrix_world.inverted()
    return t


def empty(name, loc, parent=None):
    bpy.ops.object.empty_add(location=loc)
    e = bpy.context.object; e.name = name
    if parent:
        e.parent = parent; e.matrix_parent_inverse = parent.matrix_world.inverted()
    return e


def rocks_proto():
    protos = []
    for i, m in enumerate(('rockA', 'rockB', 'rockC')):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=(0, 0, -50 - i * 3))
        o = bpy.context.object; o.name = f'rock{i}'
        for v in o.data.vertices:
            v.co *= random.uniform(0.75, 1.15)
        o.scale = (1.0, random.uniform(0.7, 0.9), random.uniform(0.55, 0.75))
        o.data.materials.append(M[m])
        protos.append(o)
    return protos


PROTOS = rocks_proto()


def scatter_rocks(name, surface, count, size, seed):
    """Particules (instances de pierres) sur une surface."""
    ps = surface.modifiers.new(name, 'PARTICLE_SYSTEM').particle_system
    s = ps.settings
    s.type = 'HAIR'; s.use_advanced_hair = True; s.count = count; s.hair_length = 1
    s.render_type = 'COLLECTION'
    col = bpy.data.collections.get('rocks') or bpy.data.collections.new('rocks')
    for p in PROTOS:
        if p.name not in col.objects:
            col.objects.link(p)
    s.instance_collection = col; s.use_collection_pick_random = True
    s.particle_size = size; s.size_random = 0.6
    s.use_rotations = True; s.rotation_mode = 'NOR'; s.phase_factor_random = 2.0; s.rotation_factor_random = 1.0
    s.use_emit_random = True; s.use_even_distribution = True
    ps.seed = seed
    return ps


def mound(name, loc, rx, ry, h, m='rockB', parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=loc)
    o = bpy.context.object; o.name = name
    o.scale = (rx, ry, h)
    bpy.ops.object.transform_apply(scale=True)
    # garder la moitié supérieure
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -0.001], context='VERTS')
    bm.to_mesh(o.data); bm.free()
    for v in o.data.vertices:
        n = 1 + 0.06 * math.sin(v.co.x * 7.1) * math.cos(v.co.y * 5.3)
        v.co.z *= n
    o.data.materials.append(M[m])
    bpy.ops.object.shade_smooth()
    if parent:
        o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o


# ---------------------------------------------------------------- décor
bpy.ops.mesh.primitive_plane_add(size=120)
floor = bpy.context.object; floor.data.materials.append(M['floor'])

pile = mound('pile', (-6.4, -0.4, 0), 3.6, 3.2, 2.4, 'rockC')
scatter_rocks('pileRocks', pile, 5200, 0.11, 3)

# ---------------------------------------------------------------- camion benne (axe y, cabine vers +y)
truck = empty('truck', (5.2, 1.6, 0))
TX, TY = 5.2, 1.6
box('chassis', (TX, TY - 1.0, 0.95), (1.4, 8.6, 0.35), 'navy', 0.04, truck)
box('cab', (TX, TY - 4.6, 2.05), (2.5, 1.9, 2.3), 'white', 0.14, truck)
box('cabStripe', (TX, TY - 4.6, 1.35), (2.52, 1.92, 0.22), 'red', 0.04, truck)
box('windscreen', (TX, TY - 5.56, 2.55), (2.15, 0.04, 0.75), 'glass', 0.02, truck)
for s in (-1, 1):
    box(f'sidewin{s}', (TX + s * 1.26, TY - 4.75, 2.5), (0.03, 1.1, 0.75), 'glass', 0.01, truck)
box('grille', (TX, TY - 5.57, 1.75), (1.5, 0.05, 0.4), 'navy', 0.02, truck)
box('bumper', (TX, TY - 5.62, 1.05), (2.55, 0.2, 0.32), 'navy', 0.05, truck)
box('visor', (TX, TY - 5.5, 3.12), (2.45, 0.3, 0.12), 'navy', 0.03, truck)
for s_ in (-1, 1):
    box(f'lamp{s_}', (TX + s_ * 0.95, TY - 5.6, 1.4), (0.42, 0.04, 0.16), 'lamp', 0.01, truck)
# benne
BY0, BY1 = TY - 3.3, TY + 2.9
bed = empty('bed', (TX, (BY0 + BY1) / 2, 1.2), truck)
box('bedFloor', (TX, (BY0 + BY1) / 2, 1.3), (2.6, BY1 - BY0, 0.14), 'bed', 0.03, bed)
for s in (-1, 1):
    box(f'bedSide{s}', (TX + s * 1.27, (BY0 + BY1) / 2, 2.05), (0.1, BY1 - BY0, 1.5), 'bed', 0.03, bed)
box('bedFront', (TX, BY0 + 0.05, 2.15), (2.6, 0.12, 1.7), 'bed', 0.03, bed)
box('bedBack', (TX, BY1 - 0.05, 2.05), (2.6, 0.12, 1.5), 'bed', 0.03, bed)
box('bedStripe', (TX - 1.33, (BY0 + BY1) / 2, 1.45), (0.02, BY1 - BY0 - 0.2, 0.16), 'red', 0, bed)
for k in range(5):
    y = BY0 + 0.6 + k * (BY1 - BY0 - 1.2) / 4
    box(f'rib{k}', (TX - 1.34, y, 2.05), (0.06, 0.1, 1.45), 'steel', 0.01, bed)
for y in (TY - 4.4, TY + 0.9, TY + 2.3):
    for s in (-1, 1):
        wheel(f'tw{y}{s}', (TX + s * 1.0, y, 0.62), 0.62, 0.45, truck)
# chargement de la benne
heap = mound('heap', (TX, (BY0 + BY1) / 2, 1.36), 1.2, (BY1 - BY0) / 2 - 0.15, 1.9, 'rockB', bed)
scatter_rocks('heapRocks', heap, 1300, 0.085, 9)

# ---------------------------------------------------------------- chargeuse (avant vers +x en local)
loader = empty('loader', (0, 0, 0))
box('rearBody', (-1.25, 0, 1.25), (2.1, 1.9, 1.15), 'white', 0.16, loader)
box('rearStripe', (-1.25, 0, 0.82), (2.12, 1.92, 0.2), 'red', 0.04, loader)
box('grilleBack', (-2.31, 0, 1.3), (0.04, 1.3, 0.7), 'navy', 0.02, loader)
box('cab', (-0.35, 0, 2.45), (1.25, 1.55, 1.35), 'white', 0.12, loader)
box('cabGlassF', (0.28, 0, 2.55), (0.03, 1.35, 0.95), 'glass', 0.02, loader)
for s in (-1, 1):
    box(f'cabGlassS{s}', (-0.35, s * 0.79, 2.55), (1.0, 0.03, 0.9), 'glass', 0.02, loader)
box('roof', (-0.35, 0, 3.15), (1.45, 1.7, 0.1), 'navy', 0.04, loader)
box('frontFrame', (0.75, 0, 1.05), (1.4, 1.2, 0.75), 'navy', 0.08, loader)
box('exhaust', (-1.9, 0.55, 2.2), (0.14, 0.14, 0.8), 'navy', 0.03, loader)
for x in (-1.45, 0.95):
    for s in (-1, 1):
        wheel(f'lw{x}{s}', (x, s * 1.05, 0.78), 0.78, 0.62, loader)

PIV = (0.45, 0, 1.9)
arm = empty('arm', PIV, loader)
for s in (-1, 1):
    bpy.ops.mesh.primitive_cube_add(location=(PIV[0] + 0.95, s * 0.62, PIV[2] - 0.7))
    a = bpy.context.object; a.dimensions = (2.45, 0.2, 0.32)
    a.rotation_euler = (0, math.atan2(1.4, 1.9), 0)
    bpy.ops.object.transform_apply(scale=True)
    a.data.materials.append(M['white']); m_ = a.modifiers.new('b', 'BEVEL'); m_.width = 0.05; m_.segments = 2
    a.parent = arm; a.matrix_parent_inverse = arm.matrix_world.inverted()
BP = (PIV[0] + 1.9, 0, PIV[2] - 1.4)
bucket = empty('bucket', BP, arm)
box('bucketBack', (BP[0] + 0.05, 0, BP[2] + 0.35), (0.12, 2.5, 0.9), 'white', 0.04, bucket)
box('bucketFloor', (BP[0] + 0.55, 0, BP[2] - 0.1), (1.05, 2.5, 0.1), 'white', 0.03, bucket)
for s in (-1, 1):
    box(f'bucketSide{s}', (BP[0] + 0.45, s * 1.25, BP[2] + 0.2), (0.95, 0.08, 0.65), 'white', 0.02, bucket)
box('bucketEdge', (BP[0] + 1.07, 0, BP[2] - 0.1), (0.08, 2.52, 0.12), 'red', 0.02, bucket)
load = mound('load', (BP[0] + 0.5, 0, BP[2] - 0.04), 0.48, 1.1, 0.55, 'rockB', bucket)
scatter_rocks('loadRocks', load, 260, 0.075, 5)

# gravier qui tombe
fallers = []
for i in range(28):
    p = random.choice(PROTOS)
    o = p.copy(); o.data = p.data; bpy.context.collection.objects.link(o)
    o.scale = (s_ := random.uniform(0.07, 0.13), s_ * 0.85, s_ * 0.7)
    fallers.append(o)

# ---------------------------------------------------------------- animation
def key(o, f, loc=None, rot=None, scale=None):
    if loc is not None:
        o.location = loc; o.keyframe_insert('location', frame=f)
    if rot is not None:
        o.rotation_euler = rot; o.keyframe_insert('rotation_euler', frame=f)
    if scale is not None:
        o.scale = scale; o.keyframe_insert('scale', frame=f)


R = math.radians
# chargeuse : face au tas (lacet 180°), puis demi-tour vers le camion (lacet 0°)
for f, x, y, yaw in [(1, 1.3, -0.2, 180), (22, -0.55, -0.2, 180), (34, -0.55, -0.2, 180), (48, 0.9, -0.1, 170),
                     (64, 0.9, 0.9, 60), (76, 1.9, 1.6, 0), (98, 1.9, 1.6, 0), (120, 0.0, 1.4, 0)]:
    key(loader, f, loc=(x, y, 0), rot=(0, 0, R(yaw)))
for f, a in [(1, 4), (34, 4), (48, -25), (76, -72), (98, -72), (110, -60), (120, -15)]:
    key(arm, f, rot=(0, R(a), 0))
for f, b in [(1, 0), (22, 4), (34, -38), (76, -30), (84, -30), (94, 62), (104, 62), (120, 10)]:
    key(bucket, f, rot=(0, R(b), 0))
for f, s in [(1, 0.01), (26, 0.01), (34, 1), (84, 1), (92, 0.01), (120, 0.01)]:
    key(load, f, scale=(s, s, s))
for f, s in [(1, 0.01), (86, 0.01), (104, 1), (120, 1)]:
    key(heap, f, scale=(1, 1, s))
for f, h in [(1, True), (86, True), (87, False)]:
    heap.hide_render = h; heap.keyframe_insert('hide_render', frame=f)
for f, h in [(1, True), (26, True), (27, False), (92, True)]:
    load.hide_render = h; load.keyframe_insert('hide_render', frame=f)
# pierres qui tombent dans la benne
for i, o in enumerate(fallers):
    t0 = 86 + random.randint(0, 8)
    x0 = TX - 0.4 + random.uniform(-0.5, 0.5); y0 = TY + random.uniform(-1.0, 1.0)
    key(o, 1, loc=(x0, y0, -5))
    key(o, t0 - 1, loc=(x0, y0, -5))
    key(o, t0, loc=(x0, y0, 3.2))
    key(o, t0 + 10, loc=(x0 + random.uniform(0, 0.4), y0, 1.6 + random.uniform(0, 0.8)))
    key(o, t0 + 11, loc=(x0, y0, -5))
for o in bpy.data.objects:
    if o.animation_data and o.animation_data.action:
        for layer in getattr(o.animation_data.action, 'layers', []):
            for strip in layer.strips:
                for cb in strip.channelbags:
                    for fc in cb.fcurves:
                        for kp in fc.keyframe_points:
                            kp.interpolation = 'BEZIER'

# ---------------------------------------------------------------- lumières, caméra, rendu
def area(loc, energy, size, color=(1, 1, 1), target=(0, 0, 1)):
    bpy.ops.object.light_add(type='AREA', location=loc)
    L = bpy.context.object; L.data.energy = energy; L.data.size = size; L.data.color = color
    c = L.constraints.new('TRACK_TO'); c.target = empty('t', target)
    return L

area((2, -9, 11), 5200, 9)                                  # clé
area((-12, 6, 5), 2600, 6, (1, 0.12, 0.16), (-3, 0, 1))      # contre-jour rouge
area((10, 8, 6), 1600, 6, (0.55, 0.65, 1.0), (4, 2, 1))       # contre-jour bleu
w = bpy.data.worlds.new('w'); w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.01, 0.035, 1)
w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
sc.world = w

bpy.ops.object.camera_add(location=(-3.5, -18.5, 8.8))
cam = bpy.context.object; cam.data.lens = 42
cam.constraints.new('TRACK_TO').target = empty('camT', (0.0, 0.2, 1.3))
sc.camera = cam
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = 18; cam.data.dof.aperture_fstop = 8

rx, ry = map(int, args.res.split('x'))
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = args.samples; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4
sc.render.resolution_x, sc.render.resolution_y = rx, ry
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.image_settings.file_format = 'PNG'

frames = [int(x) for x in args.frames.split(',') if x] or list(range(1, END + 1))
for f in frames:
    sc.frame_set(f)
    sc.render.filepath = f'{args.out}/f{f:04d}.png'
    bpy.ops.render.render(write_still=True)
    print('frame', f, flush=True)
