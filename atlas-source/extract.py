"""Run from the directory containing Z-Anatomy/Startup.blend."""
import bpy,numpy as np,os,re
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('Z-Anatomy/Startup.blend'), use_scripts=False)
items={}
for o in bpy.data.objects:
 if o.type!='MESH' or not len(o.data.polygons): continue
 group=next((c.name[0] for c in o.users_collection if c.name.startswith(('1: Skeletal','2: Muscular insertions','4: Muscular system'))),None)
 if not group or o.name.endswith('.g'):continue
 m=o.data.copy()
 m.transform(o.matrix_world)
 if o.matrix_world.to_3x3().determinant()<0:m.flip_normals()
 m.calc_loop_triangles()
 v=np.empty(len(m.vertices)*3,np.float32)
 m.vertices.foreach_get('co',v)
 t=np.empty(len(m.loop_triangles)*3,np.int32)
 m.loop_triangles.foreach_get('vertices',t)
 a=np.array(['Tendon' in o.material_slots[p.material_index].name if len(o.material_slots) else False for p in m.loop_triangles])
 key=group+o.name
 items[key+'V']=v.reshape(-1,3)
 items[key+'T']=t.reshape(-1,3)
 items[key+'A']=a
 bpy.data.meshes.remove(m)
np.savez('raw.npz',**items)
