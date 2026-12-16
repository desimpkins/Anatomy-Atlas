import * as T from 'three'
import sites from './sites.json'

const root=document.querySelector('#pins')
const paints=[0x428aff,0xffbc27].map(color=>new T.MeshBasicMaterial({
 color,side:T.DoubleSide,depthTest:false,depthWrite:false,transparent:true,opacity:.82
}))
export const overlay=new T.Group()
let markers=[]
export function selectSites(part){
 for(const mesh of overlay.children)mesh.geometry.dispose()
 overlay.clear()
 markers=[]
 root.replaceChildren()
 if(!part)return
 const sign=part.left?1:-1
 sites[part.k].forEach((list,role)=>{
  for(const [xyz,patch] of list){
   const point=new T.Vector3(...xyz).multiplyScalar(.001)
   point.x*=sign
   const pin=document.createElement('div')
   pin.className='pin '+(role?'insertion':'origin')+(patch?'':' approx')
   root.append(pin)
   markers.push({point,pin,role})
   if(!patch)continue
   const [vertices,indices]=patch
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from(vertices,v=>v*.0001),3))
   geometry.setIndex(indices)
   const mesh=new T.Mesh(geometry,paints[role])
   mesh.scale.x=sign
   mesh.renderOrder=10+role
   mesh.role=role
   overlay.add(mesh)
  }
 })
}
export function siteBounds(role){
 const box=new T.Box3()
 markers.filter(m=>role===undefined||role===m.role).forEach(m=>box.expandByPoint(m.point))
 for(const mesh of overlay.children)if(role===undefined||role===mesh.role)box.expandByObject(mesh)
 return box
}
export function projectSites(cam,w,h){
 root.hidden=!overlay.visible
 if(!overlay.visible)return
 const shown=[]
 for(const {point,pin,role} of markers){
  const v=point.clone().project(cam)
  const x=(v.x+1)*w/2,y=(1-v.y)*h/2
  pin.hidden=Math.abs(v.x)>1||Math.abs(v.y)>1||shown.some(p=>p.role===role&&Math.hypot(x-p.x,y-p.y)<12)
  if(pin.hidden)continue
  shown.push({x,y,role})
  pin.style.left=x+'px';pin.style.top=y+'px'
 }
}

// Apply the same motion to the coloured attachment geometry and its screen pin.
export function poseSites(rig,left){
 const sign=left?1:-1
 for(const marker of markers){
  marker.rest??=marker.point.clone()
  marker.point.copy(marker.rest)
  marker.point.x*=sign
  rig.site(marker.point,marker.role)
  marker.point.x*=sign
 }
 const v=new T.Vector3()
 for(const patch of overlay.children){
  const pos=patch.geometry.attributes.position
  patch.rest??=pos.clone()
  patch.frustumCulled=false
  for(let i=0;i<pos.count;i++){
   rig.site(v.fromBufferAttribute(patch.rest,i),patch.role)
   pos.setXYZ(i,v.x,v.y,v.z)
  }
  pos.needsUpdate=true
 }
}
