import * as T from 'three'

// Seed positions in atlas millimetres. Project every path sample onto the
// outer muscle surface, restricting contact to the named superficial region.
const zones={}
function zone(keys,region,targets,center,view,vector,radius,travel){
 for(const key of keys.split(' '))zones[key]={region,targets,center,view,vector,radius,travel}
}
zone('glute rotator flank oblique','Upper outer buttock',[0],[93,85,882],[.48,1,.12],[1,0,.27],11,'Out toward the side of the hip')
zone('sideHip band tfl','Upper outer buttock',[0,1],[114,60,918],[1,.7,.05],[0,0,1],9,'Up toward the pelvic rim')
zone('ham','Back of mid-thigh',[9,11,12],[73,60,605],[0,1,0],[0,0,1],12,'Up toward the hip')
zone('quad flexor sart','Front of mid-thigh',[18,15,16],[105,-48,620],[.12,-1,0],[0,0,1],12,'Up toward the hip')
zone('inner','Inner mid-thigh',[14,13,20],[38,0,608],[-1,-.2,0],[0,0,1],8,'Up the middle thigh only')
zone('back deepBack','Muscle beside the spine',[26,27,29],[53,81,1075],[0,1,0],[0,0,1],9,'Up beside the spine')
zone('trap levator','Top of shoulder',[34],[96,45,1438],[0,.72,1],[1,0,-.26],8,'Out toward the shoulder')
zone('blade','Upper back',[34,35],[44,106,1334],[0,1,0],[0,0,1],8,'Up between spine and shoulder blade')
zone('delt cuff rearCuff lat','Outer rear shoulder',[42],[197,76,1336],[.74,1,0],[0,0,1],10,'Up the back of the shoulder')
zone('chest pecMinor frontCuff biceps','Front of upper arm',[53,54,55],[198,0,1207],[.22,-1,0],[0,0,1],9,'Up toward the shoulder')
zone('triceps','Back of upper arm',[57,58,59],[204,74,1208],[.1,1,0],[0,0,1],9,'Up toward the shoulder')
zone('forearm','Outer forearm',[61,70],[265,10,1003],[1,-.3,0],[-.24,0,1],7,'Along the forearm toward the elbow')
zone('wristFlex','Palm side of forearm',[65,66,67,129],[238,-5,1003],[0,-1,0],[-.2,0,1],7,'Up the forearm toward the elbow')
zone('wristExt','Back of forearm',[70,71,72,73],[242,36,1000],[0,1,0],[-.15,0,1],7,'Up the forearm toward the elbow')
zone('thumb','Thumb pad',[78,79,132],[294,-48,831],[.1,-1,0],[-1,0,.5],3,'Along the thumb pad toward the palm')
zone('palm','Little finger pad',[80,81,131],[240,-47,809],[-.25,-1,0],[0,0,1],3,'Along the padded edge toward the wrist')
zone('calf soleus deepCalf achilles','Soft middle calf',[83,84,85],[72,94,307],[0,1,0],[0,0,1],11,'Up the calf toward the knee')
zone('shin lateralLeg','Outer mid-shin',[91,92,94],[110,17,235],[1,-.38,0],[0,0,1],7,'Up the outer shin')
zone('sole','Padded arch',[99,97,98],[88,-8,12],[0,0,-1],[0,1,0],8,'Along the arch toward the heel')
zone('jaw','Outer cheek over masseter',[117],[48,-35,1547],[1,-.3,0],[0,0,-1],4,'Down the cheek, short of the jaw edge')
zone('temple','Flat temple muscle',[116],[70,0,1625],[1,0,0],[0,.4,1],5,'Up toward the hairline')
const V=(...a)=>new T.Vector3(...a)
export function massageGuide(key,method,selected,parts){
 const z=zones[key],sign=selected.left?1:-1
 const mirror=V(sign,1,1)
 const direction=V(...z.view).multiply(mirror).normalize()
 const center=V(...z.center).multiply(mirror).multiplyScalar(.001)
 const radius=z.radius*.001
 const u=V(...z.vector).multiply(mirror).projectOnPlane(direction).normalize()
 const v=V().crossVectors(direction,u).normalize()
 const surfaces=parts.filter(p=>z.targets.includes(p.k)&&p.left===selected.left)
 const ray=new T.Raycaster()
 function surface(dx,dy){
  const target=center.clone().addScaledVector(u,dx*radius).addScaledVector(v,dy*radius)
  ray.set(target.clone().addScaledVector(direction,.25),direction.clone().negate())
  return ray.intersectObjects(surfaces,false)[0]?.point
 }
 const anchor=surface(0,0)
 if(!anchor)throw Error('No surface for '+key)
 const circular=method===(key==='jaw'||key==='temple'?0:1)
 const hold=method===2
 let path
 for(const scale of [1,.8,.6,.4,.2]){
  path=Array.from({length:49},(_,i)=>{
   const t=i/48
   if(hold)return anchor.clone().addScaledVector(direction,radius*(2.9-2.6*t))
   const p=circular?surface(scale*Math.cos(2*Math.PI*t),scale*Math.sin(2*Math.PI*t)):surface((t-.5)*scale*3.6,0)
   return p?.addScaledVector(direction,radius*.14)
  })
  if(path.every(Boolean))break
 }
 if(!path.every(Boolean))throw Error('Path outside '+key)
 const original=parts.map(part=>part.visible)
 for(const p of parts){
  const nearby=p.center.distanceTo(anchor)<.32
  p.visible=p.k<0||p===selected||surfaces.includes(p)||(p.left===selected.left&&nearby&&p.k>=0&&p.k!==32)
  if(key==='inner'&&p.left!==selected.left)p.visible=false
 }
 const parent=selected.parent,group=new T.Group()
 parent.add(group)
 const material=color=>new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true})
 const amber=material(0xffcf57),white=material(0xffffff),dark=material(0x102030)
 function add(geometry,mat,order){
  const obj=new T.Mesh(geometry,mat)
  obj.renderOrder=order;group.add(obj);return obj
 }
 const ring=add(new T.TorusGeometry(radius*1.35,radius*.048,8,56),white,20)
 ring.position.copy(anchor);ring.quaternion.setFromUnitVectors(V(0,0,1),direction)
 const line=new T.CatmullRomCurve3(path)
 add(new T.TubeGeometry(line,64,radius*.19,8,false),dark,21)
 add(new T.TubeGeometry(line,64,radius*.115,8,false),amber,22)
 for(const t of circular?[.3,.8]:[.93]){
  const arrow=add(new T.ConeGeometry(radius*.44,radius*.97,20),amber,23)
  arrow.position.copy(line.getPointAt(t));arrow.quaternion.setFromUnitVectors(V(0,1,0),line.getTangentAt(t))
 }
 const dot=add(new T.SphereGeometry(radius*.23,18,12),white,24)
 const camera=hold?direction.clone().addScaledVector(v,1.35).normalize():direction
 const instruction=hold?'Light contact inward, then release':circular?'Trace small circles in either direction':z.travel
 return {direction:camera,center:anchor,span:Math.max(.098,radius*16),instruction,region:z.region,group,
  pose(t){
   dot.position.copy(line.getPointAt(circular?t:Math.min(t/.88,1)))
   ring.scale.setScalar(hold?1-.23*t:1)
  },
  dispose(){
   parts.forEach((p,i)=>p.visible=original[i])
   parent.remove(group)
   group.children.forEach(p=>p.geometry.dispose())
   for(const m of [amber,white,dark])m.dispose()
  }}
}
