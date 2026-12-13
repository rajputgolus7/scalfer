"""
SCALFER asset generator — run INSIDE Blender (4.x):
  blender -b -P blender/scripts/generate_assets.py
STATUS: written but NOT yet executed or verified (no Blender in the build environment).
The logo mesh is the traced SVG extruded; a fully modelled kangaroo mascot (pose, sculpt, rig) is still to do. Outputs: .blend -> blender/source, GLB -> blender/exports (+ copy to public/models).
"""
import bpy, math, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(bpy.data.filepath or __file__), '..')) if bpy.data.filepath else os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC, OUT = os.path.join(ROOT, 'source'), os.path.join(ROOT, 'exports')
os.makedirs(SRC, exist_ok=True); os.makedirs(OUT, exist_ok=True)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def metal(name='SCALFER_Metal', color=(0.9, 0.9, 0.9, 1), rough=0.22, metallic=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = color
    b.inputs['Metallic'].default_value = metallic
    b.inputs['Roughness'].default_value = rough
    return m

def shade(o, mat, smooth=True):
    o.data.materials.append(mat)
    if smooth: bpy.ops.object.shade_smooth()
    return o

def sphere(name, loc, scale, mat, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, location=loc)
    o = bpy.context.object; o.name = name; o.scale = scale; return shade(o, mat)

def limb(name, loc, rot, radius, depth, mat):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=radius, radius2=radius * 0.55, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; return shade(o, mat)

def export(objs, filename):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, filename), export_format='GLB', use_selection=True,
                              export_draco_mesh_compression_enable=True, export_apply=True)

def logo_extrude():
    """Import the traced real logo (public/logo.svg) and extrude it into an editable 3D mesh."""
    reset(); m = metal('Logo_Chrome', (0.95, 0.95, 0.95, 1), 0.2)
    svg = os.path.abspath(os.path.join(ROOT, '..', 'public', 'logo.svg'))
    bpy.ops.import_curve.svg(filepath=svg)
    curves = [o for o in bpy.context.scene.objects if o.type == 'CURVE']
    for o in curves:
        o.data.dimensions = '2D'; o.data.fill_mode = 'BOTH'
        o.data.extrude = 0.02; o.data.bevel_depth = 0.002; o.data.bevel_resolution = 3
    bpy.ops.object.select_all(action='DESELECT')
    for o in curves: o.select_set(True)
    bpy.context.view_layer.objects.active = curves[0]
    bpy.ops.object.convert(target='MESH'); bpy.ops.object.join()
    k = bpy.context.object; k.name = 'SCALFER_Logo3D'
    bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS'); k.location = (0, 0, 0)
    k.scale *= 5.4 / max(k.dimensions.x, 1e-6); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    shade(k, m)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'scalfer_logo3d.blend'))
    export([k], 'scalfer_logo3d.glb')

def abstract_set():
    reset(); m = metal()
    objs = []
    for i, (r, minor) in enumerate([(1.4, 0.08), (1.0, 0.06), (0.7, 0.05)]):
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=minor, major_segments=96, minor_segments=24, rotation=(i * 0.9, i * 0.5, 0))
        objs.append(shade(bpy.context.object, m))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.45); objs.append(shade(bpy.context.object, m))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.5, minor_radius=0.2, location=(2.2, 0, 0)); objs.append(shade(bpy.context.object, m))
    bpy.ops.mesh.primitive_cube_add(size=0.6, location=(-2.2, 0, 0), rotation=(0.6, 0.6, 0)); objs.append(shade(bpy.context.object, m, False))
    bpy.ops.object.modifier_add(type='BEVEL'); bpy.context.object.modifiers['Bevel'].width = 0.06
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'abstract_set.blend'))
    export(objs, 'abstract_set.glb')

if __name__ == '__main__':
    logo_extrude(); abstract_set(); print('SCALFER assets exported to', OUT)
