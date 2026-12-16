import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import actions from './actions.js'
import {title,createRig} from './rig.js'
import {careHTML} from './care.js'
const read=name=>JSON.parse(readFileSync(name))
const meta=read('mesh.json'),sites=read('sites.json'),raw=readFileSync('mesh.bin')
const parts=[]
let off=raw.byteOffset
for(const [k,name,n,t] of meta){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(raw.buffer,off,n*3),x=>x/15000),3));off+=6*n
 g.setIndex(new T.BufferAttribute(new Uint16Array(raw.buffer,off,t*3),1));off+=6*t
 g.computeBoundingBox()
 for(const left of k<0?[name.endsWith('.l')]:[true,false]){
  const p=new T.Mesh(g)
  if(k>=0&&!left)p.scale.x=-1
  parts.push(Object.assign(p,{name,k,left,center:g.boundingBox.getCenter(new T.Vector3()).multiply(p.scale)}))
 }
}
assert.equal(actions.length,sites.length)
let runs=0
const min=[]
for(const p of parts.filter(p=>p.k>=0)){
 const {clips,description,care}=actions[p.k]
 for(const massage of [true,false])assert(careHTML(care,massage).length>150)
 assert(description&&clips.length)
 for(const key of clips){
  assert(title(key))
  const rest=p.geometry
  const rig=createRig(key,p,parts,sites[p.k])
  const pos=p.geometry.attributes.position
  rig.pose(0)
  const initial=pos.array.slice()
  for(const t of [.5,1]){
   rig.pose(t)
   for(const [role,group] of sites[p.k].entries())for(const [point] of group){
    const pt=rig.site(new T.Vector3(...point).multiplyScalar(.001),role)
    assert(Number.isFinite(pt.length()))
   }
   assert(pos.array.every(Number.isFinite))
  }
  const max=pos.array.reduce((m,x,j)=>Math.max(m,Math.abs(x-initial[j])),0)
  if(p.left&&max<.001)min.push([p.k,key,max])
  assert(max>0,'static '+key+' '+p.k)
  rig.dispose()
  assert.equal(rest,p.geometry)
  assert(parts.every(m=>m.visible&&m.position.length()===0&&m.quaternion.w===1))
  runs++
 }
}
console.log(runs,'bilateral motion tests passed. Sub-millimetre excursions:',min)
