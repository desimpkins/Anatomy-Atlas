import json,numpy as np
meta=json.load(open('mesh.json'))
sites=json.load(open('sites.json'))
f=open('mesh.bin','rb')
for k,name,n,t,a in meta:
 v=np.fromfile(f,'<i2',3*n).reshape(-1,3)/15
 tri=np.fromfile(f,'<u2',3*t)
 assert tri.max()<n
 if k<0: continue
 assert v[:,0].mean()>0,name
 for j,role in enumerate(sites[k]):
  for p,mesh in role:
   assert p[0]>=-10
   d=np.linalg.norm(v-p,axis=1).min()
   if d>15 and mesh:print(name,j,p,round(d))
   if mesh:assert max(mesh[1])<len(mesh[0])/3
print('dual surfaces, one, neither:',np.bincount([sum(any(m for p,m in role) for role in pair) for pair in sites])[::-1])
