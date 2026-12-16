import {strengthOptions,strengthGuide} from './strength.js'
import {stretchGuide} from './stretches.js'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import actions from './actions.js'
import {methods} from './care.js'
import {massageGuide} from './massage.js'
const read=name=>JSON.parse(readFileSync(name))
const meta=read('mesh.json'),sites=read('sites.json'),raw=readFileSync('mesh.bin')
const scene=new T.Scene()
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
scene.add(...parts)
scene.updateMatrixWorld()
let count=0
for(const part of parts.filter(p=>p.k>=0)){
 const key=actions[part.k].care
 for(const [i,name] of methods(key,true).entries()){
  try{
   const demo=massageGuide(key,i,part,parts)
   demo.pose(.5)
   assert(demo.group.children.length>=5)
   demo.dispose()
   assert(parts.every(p=>p.visible))
   count++
  }catch(err){console.error(name,part.k,err.message);process.exitCode=1}
 }
}
console.log(count,'massage diagrams checked')
for(const strength of [false,true]){
let runs=0
for(const part of parts.filter(p=>p.k>=0)){
 const entry=actions[part.k]
 const {list,note}=strengthOptions(part.k)
 if(strength){
  const expected=part.k>=113&&part.k<=128?0:3
  assert.equal(list.length,expected)
  assert.equal(new Set(list.map(item=>item.label)).size,expected)
  assert(expected||note.length>30)
 }
 const names=strength?list.map(item=>item.label):methods(entry.care,false)
 for(const [index,name] of names.entries()){
  const rest=part.geometry
  const demo=strength?strengthGuide(index,part,parts,sites[part.k]):stretchGuide(name,entry,part,parts,sites[part.k])
  demo.pose(0)
  scene.updateMatrixWorld(true)
  const initial=part.geometry.attributes.position.array.slice()
  const bonePose=parts.map(p=>p.matrix.clone())
  demo.pose(.5);demo.pose(1)
  scene.updateMatrixWorld(true)
  assert(parts.every(p=>p.matrix.elements.every(Number.isFinite)),name)
  const pos=part.geometry.attributes.position.array
  assert(pos.every(Number.isFinite))
  assert(pos.some((v,i)=>Math.abs(v-initial[i])>.00001)||parts.some((p,i)=>!p.matrix.equals(bonePose[i])),name)
  demo.dispose()
  assert.equal(rest,part.geometry)
  assert(parts.every(p=>p.visible&&p.matrixAutoUpdate))
  runs++
 }
}
console.log(runs,strength?'strength':'stretch','demos checked')
}
