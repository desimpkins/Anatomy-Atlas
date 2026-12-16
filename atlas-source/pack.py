"""Pack the atlas. Positions use metres, landmark hints use millimetres on the left."""
import numpy as np,json,re,sys
f=np.load(sys.argv[1])
keys=[k[:-1] for k in f.files if k.endswith('V')]
def rows(path):
 return [s.strip().split('|') for s in open(path) if s.strip() and not s.startswith('#')]
structures=rows('sites.txt')
extra=[]
for region,level,view,name,src,o,i,origin,insertion in rows('extended.txt'):
 structures.append([src or name,o,i])
 extra.append([name,int(level),region,origin,insertion,int(view)])
assert len(structures)==34+len(extra)
out=open('mesh.bin','wb')
meta=[]
def pack(k,keys):
 verts=[];tris=[];tendons=[];off=0
 for key in keys:
  v=f[key+'V']
  verts.append(v);tris.append(f[key+'T']+off);off+=len(v)
  tendons.append(f[key+'A'])
 v=np.vstack(verts);t=np.vstack(tris);a=np.concatenate(tendons)
 assert len(v)<65536 and abs(v).max()<2
 meta.append([k,keys[0][1:],len(v),len(t),int(a.sum())])
 np.rint(v*15000).astype('<i2').tofile(out)
 t[np.argsort(a)].astype('<u2').tofile(out)
 return v*1000
for key in keys:
 if key.startswith('1') and 'Sinus of' not in key and 'cells of ethmoid' not in key:pack(-1,[key])

patches={}
for key in keys:
 if key.startswith('2') and key.endswith('l'):
  name,code=key[1:].rsplit('.',1)
  patches.setdefault((name.removesuffix(' muscle'),code[0]),{})[int(code[1:-1] or 0)]=key
sites=[]
def get_sites(s):
 result=[]
 for bit in s.split(';'):
  if ' ' in bit and bit[0].isdigit():
   xyz,_,target=bit.partition('@')
   hint=np.array(list(map(int,xyz.split())))
   if target:
    surface=f[target+'V']*1000
    pt=surface[np.linalg.norm(surface-hint,axis=1).argmin()]
    result.append([pt.round().astype(int).tolist(),None])
    continue
   d=np.linalg.norm(vertices-hint,axis=1)
   if d.min()>13: print('check',src,hint,round(d.min()),vertices[d.argmin()].round())
   # Match a landmark to its muscle surface. Preserve distant shared attachment sites.
   pt=vertices[d.argmin()] if d.min()<13 else hint
   result.append([np.round(pt).astype(int).tolist(),None])
   continue
  name,sep,code=bit.rpartition('.')
  options=patches[name or base,code[0]]
  limits=list(map(int,code[1:].split('-'))) if code[1:] else [0,999]
  for n,key in options.items():
   if not limits[0]<=n<=limits[-1]:continue
   v=f[key+'V']*1000
   if np.mean(v[:,0])<0:v[:,0]*=-1
   # Use a point inside a real triangle near the centre, even for curved patches.
   faces=f[key+'T']
   centers=v[faces].mean(1)
   point=centers[np.linalg.norm(centers-v.mean(0),axis=1).argmin()]
   result.append([point.round().astype(int).tolist(),[np.rint(v*10).astype(int).flatten().tolist(),faces.flatten().tolist()]])
 assert result
 return result
for k,(src,o,i) in enumerate(structures):
 base=src.split('+')[0]
 parts=[]
 for part in src.split('+'):
  key='4'+part+'.l'
  if key not in keys:key='4'+part+' muscle.l'
  assert key in keys,key
  parts.append(key)
 vertices=pack(k,parts)
 sites.append([get_sites(o),get_sites(i)])
json.dump(meta,open('mesh.json','w'))
json.dump(extra,open('extra.json','w'))
json.dump(sites,open('sites.json','w'),separators=(',',':'))
print(len(meta),len(sites),sum(all(any(b for a,b in role) for role in pair) for pair in sites))
