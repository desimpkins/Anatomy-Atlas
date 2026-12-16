import * as T from 'three'
import {createRig} from './rig.js'

// Regional demonstrations for the small joints use the same pivot and
// side conventions as the action studies. Fractions specify the demonstration arc.
const local={
 'Palm up':['palmUp',.25,1],'Palm down':['palmDown',0,.85],'Long arm':['palmDown',.14,.65],
 'Loose fist':['wristFlex',.18,.84],'Thumb-side glide':['ulnar',0,.68],
 'Open palm':['wristExt',0,.83],'Wrist drop':['wristFlex',0,.93],
 'Open fan':['spread',0,1],'Flat hand':['fingersUp',.25,.75],'Thumb sweep':['oppose',1,0],
 'Seated point':['point',0,.76],'Assisted point':['point',.25,.91],
 'Supported inward turn':['invert',0,.68],'Ankle arc':['evert',0,.76],
 'Toe extension':['toeUp',0,.9],'Toe spread':['toeSpread',0,.82],
 'Toe curl':['toeMiddle',0,.84],'Ankle point':['point',0,.87],'Toe glide':['toeCurl',0,.72],
 'Small nod':['nodBack',.58,-.27],'Slow turn':['neckSame',-.42,.42],'Gentle tilt':['neckBend',-.35,.45],
 'Rest position':['bite',1,.86],'Controlled opening':['bite',.95,.27],'Mirror check':['bite',.95,.1]
}
const V=(...a)=>new T.Vector3(...a)
const I=()=>new T.Matrix4()
const rad=T.MathUtils.degToRad
const mirror=new T.Matrix4().makeScale(-1,1,1)
const around=([x,y,z],rotation)=>I().makeTranslation(x,y,z).multiply(rotation).multiply(I().makeTranslation(-x,-y,-z))
function turn(pivot,angles=[]){
 const [x=0,y=0,z=0]=angles
 return around(pivot,I().makeRotationFromEuler(new T.Euler(rad(x),rad(y),rad(z),'XYZ')))
}
const side=[1,.35,.1],front=[.36,-1,.19],rear=[.46,1,.15]
const all=[0,0,.86,1.94],low=[0,0,.61,1.47],high=[0,0,1.34,1.2]
function posture(name,key,t){
 const seated={hip:[-88],knee:88,otherHip:[-88],otherKnee:88,arm:[-16],otherArm:[-16]}
 const supine={body:[-90],frame:[0,0,.93,1.86],view:[1,.23,.38]}
 const cross={hip:[-76,-24,61],knee:94,otherHip:[-52],otherKnee:95}
 const kneel={hip:[-89],knee:90,otherHip:[-89],otherKnee:90,spine:[91],arm:[-90],otherArm:[-90],frame:[0,-.37,.8,1.55]}
 const pose={view:side,frame:all}
 switch(name){
 case 'Knee hug':case 'Diagonal hug':
  return {...supine,hug:true,hip:[-62-44*t,name==='Diagonal hug'?16*t:0],knee:97+20*t,otherHip:[-48],otherKnee:95,arm:[-54-30*t],elbow:42,otherArm:[-53-27*t],otherElbow:43}
 case 'Reclined cross':case 'Figure four':
  return {...supine,...cross,figure:true,hug:true,view:[.84,.65,.72],hip:[-68-24*t,-23,60],otherHip:[-52-27*t],arm:[-48-19*t,-14],otherArm:[-51-20*t,-14],elbow:31,otherElbow:31}
 case 'Chair hinge':
  return key==='glute'?{...pose,...seated,...cross,figure:true,otherHip:[-88],spine:[25*t],arm:[-43],otherArm:[-43],view:front}:
   {...pose,...seated,knee:25,hip:[-69],spine:[23*t],arm:[-32],otherArm:[-32]}
 case 'Supported side reach':return {...pose,hip:[11,8+7*t],otherHip:[0,-10],spine:[0,-11*t],view:rear}
 case 'Supine glide':return {...supine,hip:[0,-12+15*t],otherHip:[0,-9],view:[.3,.04,1]}
 case 'Seated diagonal reach':return {...pose,...seated,hip:[-85-15*t,10*t],knee:92,view:front}
 case 'Seated rotation':return {...pose,...seated,hip:[-88,-9,-23*t],otherHip:[-88,-9],view:front}
 case 'Short stride':case 'Split stance':return {...pose,hip:[6+12*t],otherHip:[-21-8*t],otherKnee:27+17*t,arm:[-57],otherArm:[-57]}
 case 'Standing reach':return {...pose,arm:[0,-155],spine:[0,-17*t],view:rear,frame:[0,0,1.06,2.19]}
 case 'Towel support':return {...supine,hip:[-72],knee:67-54*t,arm:[-56],otherArm:[-56]}
 case 'Low step':return {...pose,hip:[-28],knee:5,spine:[22*t]}
 case 'Side shift':return {...pose,view:front,hip:[0,-26-10*t],otherHip:[-32*t,-26],otherKnee:52*t}
 case 'Butterfly':return {...pose,view:[.18,-1,.57],hip:[-82,-24-18*t,43],otherHip:[-82,-24-18*t,43],knee:115,otherKnee:115}
 case 'Supported opening':
  return key==='abs'?{...pose,...seated,spine:[-11*t],arm:[0,-49-17*t],otherArm:[0,-49-17*t]}:
   {...supine,view:[.49,.14,1],hip:[-48,-31*t,20*t],knee:93,otherHip:[-48],otherKnee:93}
 case 'Standing heel draw':return {...pose,hip:[8],knee:72+56*t,arm:[35],elbow:29,otherArm:[-70]}
 case 'Side-lying bend':return {...pose,body:[0,-90],view:[.18,.86,.48],arm:[33],elbow:12,knee:65+60*t,otherKnee:26}
 case 'Prone bend':return {...pose,body:[90],view:[1,.1,.38],knee:50+69*t}
 case 'Half kneel':return {...pose,hip:[3+13*t],knee:88-12*t,otherHip:[-83],otherKnee:87,frame:[0,0,1.03,1.57]}
 case 'Side lying':return {...pose,body:[0,-90],view:[.15,.92,.53],hip:[-5+19*t],otherKnee:48,arm:key==='flank'||key==='oblique'?[0,-152]:[0,-10],spine:[0,key==='flank'||key==='oblique'?-14*t:0],frame:[0,0,.97,2.16]}
 case 'Seated side bend':case 'Side breathing':return {...pose,...seated,arm:[0,-155],view:rear,spine:[0,-19*t],frame:[0,0,1.39,1.55]}
 case 'Side reach on a table':case 'Table hinge':case 'Table bend':case 'Table lean':
  return {...pose,spine:[name==='Table lean'?15+10*t:30+34*t,name==='Side reach on a table'?-17*t:0],arm:[-117-21*t],otherArm:[-117-21*t],elbow:name==='Table bend'?98:0,otherElbow:name==='Table bend'?98:0,wrist:name==='Table lean'?38+18*t:0,view:name==='Side reach on a table'?[.4,.65,1]:side,frame:[0,-.34,1.13,1.85]}
 case 'Chair curl':return {...pose,...seated,spine:[17+27*t],neck:[14*t],arm:[-38],otherArm:[-38]}
 case 'Cat stretch':return {...pose,...kneel,spine:[84+15*t],neck:[24*t],arm:[-84-15*t],otherArm:[-84-15*t],curve:t}
 case 'Rock back':case 'Angled reach':
  return {...pose,...kneel,hip:[-89-37*t],otherHip:[-89-37*t],knee:90+40*t,otherKnee:90+40*t,spine:[91+12*t,name==='Angled reach'?-13*t:0],arm:[-90-56*t],otherArm:[-90-56*t],view:name==='Angled reach'?[.66,.4,1]:side,frame:[0,-.37,.8,1.88]}
 case 'Wall slide':return {...pose,arm:[-99-57*t],spine:[14],frame:[0,-.24,1.39,1.48]}
 case 'Upright lengthening':return {...pose,spine:[-10*t],frame:high}
 case 'Reclined reach':return {...supine,hip:[-43],knee:88,otherHip:[-43],otherKnee:88,arm:[-90-71*t],otherArm:[-90-71*t],frame:[0,-.29,.91,2.05]}
 case 'Side tilt':case 'Look to the pocket':case 'Shoulder drop':
  return {...pose,...seated,view:rear,neck:name==='Side tilt'?[0,-17*t]:name==='Look to the pocket'?[21*t,0,-27]:[5*t],shrug:name==='Shoulder drop'?-8+12*t:0,frame:[0,0,1.48,.63]}
 case 'Self hug':case 'Forward reach':case 'Table slide':
  return {...pose,...seated,view:rear,arm:[-80,8+14*t],otherArm:[-72,8+14*t],elbow:name==='Self hug'?97:7,otherElbow:name==='Self hug'?93:7,across:true,reach:t,frame:high}
 case 'Chair turn':return {...pose,...seated,arm:[-60,19],otherArm:[-50,20],across:true,elbow:88,otherElbow:87,spine:[0,0,-21+42*t],view:[.5,1,.58],frame:high}
 case 'Chest opening':case 'Reclined opening':case 'Low doorway':case 'Low wall turn':
  return {...pose,view:name==='Reclined opening'?[0,.1,1]:front,body:[name==='Reclined opening'?-90:0],arm:[8+20*t,-46-17*t],otherArm:[7+16*t,-54],elbow:name==='Low doorway'?78:18,reach:-t,spine:[0,0,name.startsWith('Low')?-14*t:0],frame:name==='Reclined opening'?[0,-.36,.9,1.4]:high}
 case 'Across the chest':case 'Supported slide':case 'Side reach':
  return {...pose,arm:[-85,13+34*t],elbow:35,across:true,otherArm:[-40],otherElbow:45,view:name==='Side reach'?[0,.1,1]:front,body:[name==='Side reach'?-90:0],frame:name==='Side reach'?[0,-.43,.95,1.25]:high}
 case 'Supported outward turn':return {...pose,elbow:90,arm:[0,-5,35*t],view:[.42,-1,.45],frame:high}
 case 'Rear reach':return {...pose,arm:[5+24*t],view:side,frame:high}
 case 'Overhead bend':case 'Reclined bend':
  return {...pose,arm:[-157,-8],elbow:59+70*t,view:name==='Reclined bend'?[1,.18,.42]:[.8,1,.15],body:[name==='Reclined bend'?-90:0],frame:name==='Reclined bend'?[0,-.58,.92,1.19]:[0,0,1.53,1.22]}
 case 'Prayer stretch':return {...pose,view:front,arm:[-18,-9],otherArm:[-18,-9],elbow:112+12*t,otherElbow:112+12*t,prayer:true,wrist:16+21*t,frame:[0,-.14,1.25,.87]}
 case 'Straight-knee wall lean':case 'Bent-knee wall lean':{
  const bent=name.startsWith('Bent')
  return {...pose,hip:[9+10*t-(bent?23*t:0)],knee:bent?23*t:0,ankle:-9-10*t,otherHip:[-24-11*t],otherKnee:36+18*t,spine:[9+8*t],arm:[-89],otherArm:[-89],frame:[0,-.13,.8,1.89]}
 }
 case 'Seated towel':case 'Supported straightening':return {...pose,hip:[-87],otherHip:[-88],otherKnee:89,knee:name==='Seated towel'?12:23-19*t,ankle:name==='Seated towel'?-16*t:0,frame:[0,-.33,.94,1.78]}
 case 'Seated shin glide':case 'Heel raise':case 'Toe tuck':case 'Chair extension':
  return {...pose,...seated,knee:88+(name==='Chair extension'?-73:name==='Toe tuck'?33:10)*t,ankle:({ 'Seated shin glide':-10,'Heel raise':19,'Toe tuck':28,'Chair extension':0})[name]*t,frame:[0,-.43,.59,1.32]}
 case 'Heel slide':return {...supine,hip:[-42*t],knee:84*t,ankle:10-28*t}
 default:throw Error('Missing stretch '+name)
 }
}

// Solve two rigid segments toward a moving target, keeping their original
// lengths. The pole picks the outward bend of a knee or elbow.
function solve(root,mid,end,goal,pole){
 const u=mid.clone().sub(root),v=end.clone().sub(mid)
 const a=u.length(),b=v.length(),axis=goal.clone().sub(root)
 const d=T.MathUtils.clamp(axis.length(),Math.abs(a-b)+.001,a+b-.001)
 axis.normalize()
 const along=(a*a-b*b+d*d)/(2*d)
 const joint=root.clone().addScaledVector(axis,along).addScaledVector(pole.projectOnPlane(axis).normalize(),Math.sqrt(Math.max(0,a*a-along*along)))
 function align(from,to,base,target){
  const q=new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize())
  return I().makeTranslation(...target.toArray()).multiply(I().makeRotationFromQuaternion(q)).multiply(I().makeTranslation(-base.x,-base.y,-base.z))
 }
 return [align(u,joint.clone().sub(root),root,root),align(v,root.clone().addScaledVector(axis,d).sub(joint),mid,joint)]
}
function joints(p){
 const body=turn([0,.01,.858],p.body)
 const trunk=body.clone().multiply(turn([0,.015,.958],p.spine))
 const head=trunk.clone().multiply(turn([0,.015,1.451],p.neck))
 const map={body,trunk,head}
 for(const [side,s] of [['a',1],['b',-1]]){
  const leg=side==='a'?p.hip:p.otherHip
  const arm=side==='a'?p.arm:p.otherArm
  const e=side==='a'?p.elbow:p.otherElbow
  const angles=a=>a?[a[0],s*(a[1]||0),s*(a[2]||0)]:[]
  const hip=body.clone().multiply(turn([s*.084,.01,.858],angles(leg)))
  const knee=hip.clone().multiply(turn([s*.084,.025,.431],[side==='a'?p.knee:p.otherKnee]))
  const ankle=knee.clone().multiply(turn([s*.076,.035,.077],[side==='a'?p.ankle:p.otherAnkle]))
  const blade=trunk.clone().multiply(turn([s*.018,-.046,1.399],[0,s*(p.shrug||0),-s*(p.reach||0)*9]))
  const shoulder=blade.clone().multiply(turn([s*.169,.024,1.383],angles(arm)))
  const elbow=shoulder.clone().multiply(turn([s*.218,.036,1.102],p.across?[0,s*(e||0)]:p.prayer?[-(e||0),s*36]:[-(e||0)]))
  const wrist=elbow.clone().multiply(turn([s*.263,-.018,.854],[p.wrist||0]))
  map[side]={hip,knee,ankle,blade,shoulder,elbow,wrist}
 }
 // For weight-bearing drills, translate the chain so the stance foot
 // stays planted. A bridge also keeps the shoulders on the mat.
 if(p.anchor){
  const fixed=V(.076,p.anchor==='toes'?-.084:.035,p.anchor==='toes'?.016:.077)
  const offset=fixed.clone().sub(fixed.clone().applyMatrix4(map.a.ankle))
  const shift=I().makeTranslation(...offset.toArray())
  for(const mat of [body,trunk,head,...Object.values(map.a),...Object.values(map.b)])mat.premultiply(shift)
 }
 if(p.bridge){
  const supine=turn([0,.01,.858],[-90])
  const shoulders=V(0,.07,1.37)
  const shift=I().makeTranslation(...shoulders.clone().applyMatrix4(supine).sub(shoulders.applyMatrix4(body)).toArray())
  for(const mat of [body,trunk,head,...Object.values(map.a),...Object.values(map.b)])mat.premultiply(shift)
  for(const [part,s] of [['a',1],['b',-1]]){
   const root=V(s*.084,.01,.858).applyMatrix4(body)
   const ankle=V(s*.076,.035,.077),goal=V(s*.076,-.49,.815)
   const [hip,knee]=solve(root,V(s*.084,.025,.431).sub(V(s*.084,.01,.858)).add(root),
    ankle.clone().sub(V(s*.084,.01,.858)).add(root),goal,V(0,0,1))
   const align=I().makeTranslation(...root.clone().sub(V(s*.084,.01,.858)).toArray())
   map[part].hip=hip.multiply(align)
   map[part].knee=knee.multiply(align)
   map[part].ankle=I().makeTranslation(...goal.sub(ankle).toArray())
  }
 }
 if(p.figure){
  const goal=V(-.09,-.095,.503).applyMatrix4(map.b.hip)
  const [hip,knee]=solve(V(.084,.01,.858).applyMatrix4(body),V(.084,.025,.431).applyMatrix4(body),
   V(.076,.035,.077).applyMatrix4(body),goal,V(1,-.25,.17).transformDirection(body))
  map.a.hip=hip.multiply(body)
  map.a.knee=knee.multiply(body)
  map.a.ankle=map.a.knee
 }
 if(p.hug){
  const target=p.figure?-1:1,leg=p.figure?map.b:map.a
  for(const [side,s] of [['a',1],['b',-1]]){
   const goal=V(.084*target+.046*s,.091,.528).applyMatrix4(leg.hip)
   const [shoulder,elbow]=solve(V(s*.169,.024,1.383).applyMatrix4(body),
    V(s*.218,.036,1.102).applyMatrix4(body),V(s*.266,-.043,.804).applyMatrix4(body),
    goal,V(s,-.1,.1).transformDirection(body))
   map[side].shoulder=shoulder.multiply(body)
   map[side].elbow=elbow.multiply(body)
   map[side].wrist=map[side].elbow
  }
 }
 return map
}
function bone(n,z){
 if(/Femur|Patella/.test(n))return 'hip'
 if(/Tibia|Fibula/.test(n))return 'knee'
 if(/metatarsal|of foot|Calcaneus|Navicular|Talus|cuneiform|Cuboid/i.test(n))return 'ankle'
 if(/Clavicle|Scapula/.test(n))return 'blade'
 if(/Humerus/.test(n))return 'shoulder'
 if(/Radius|Ulna/.test(n))return 'elbow'
 if(/metacarpal|of hand|Capitate|Scaphoid|Hamate|Trapezium|Trapezoid|Lunate|Pisiform|Triquetrum/i.test(n))return 'wrist'
 if(/Hip bone|Sacrum|Coccyx|Vertebra L5/.test(n))return 'body'
 return z>1.446?'head':'trunk'
}
const mix=(x,a,b)=>T.MathUtils.smoothstep((x-a)/(b-a),0,1)
const lower=k=>k<=25||k===32||k>=82&&k<=102||k>=136&&k<=140||k===145
function influence(k,x,z){
 if(lower(k)){
  if(z<.145)return ['knee','ankle',mix(z,.145,.06)]
  if(z<.51)return ['hip','knee',mix(z,.51,.402)]
  if(k===24||k===25)return ['body','trunk',mix(z,.953,1.1)]
  const w=k<8||k===22?mix(x,.054,.133):mix(z,.91,.777)
  return ['body','hip',w]
 }
 if(k>=103&&k<=128||k===143||k===144)return ['trunk','head',mix(z,1.44,1.547)]
 if(k>=53&&k<=81||k>=129&&k<=135){
  if(z<.92)return ['elbow','wrist',mix(z,.92,.845)]
  if(z<1.21)return ['shoulder','elbow',mix(z,1.2,1.068)]
  return ['blade','shoulder',mix(z,1.39,1.27)]
 }
 if(k===37)return ['blade','head',mix(z,1.394,1.52)]
 if(k===34&&z>1.44)return ['head','blade',mix(x,.02,.1)]
 if(k>=34&&k<=36||k>=49&&k<=51)return ['trunk','blade',mix(x,.028,.112)]
 if(k>=42&&k<=48||k===29)return [k===48||k===29?'trunk':'blade','shoulder',mix(x,.122,.181)]
 return ['body','trunk',mix(z,.942,1.192)]
}
export function stretchGuide(name,action,selected,parts,sites){
 const key=action.care
 const small=local[name]||({'Rest':[action.clips[0],.45,0],'Easy movement':[action.clips[0],0,.42],'Palm turn':['palmDown',.2,.84]})[name]
 if(small){
  const [clip,start,end]=small
  const rig=createRig(clip,selected,parts,sites)
  const pose=rig.pose
  rig.pose=t=>pose(start+(end-start)*t)
  return rig
 }
 return bodyGuide(t=>posture(name,key,t),selected,parts)
}

export function bodyGuide(postureAt,selected,parts){
 const base=postureAt(0),sign=selected.left?1:-1
 const center=V(...base.frame),direction=V(...base.view).normalize()
 center.x*=sign;direction.x*=sign
 const original=parts.map(p=>p.visible)
 const bones=[]
 for(const p of parts){
  p.visible=p.k<0||p===selected
  if(p.k<0){
   const type=bone(p.name,p.center.z)
   const side=selected.left===p.left?'a':'b'
   bones.push([p,type,side])
   p.matrixAutoUpdate=false
  }
 }
 const rest=selected.geometry
 const geometry=rest.clone(),source=rest.attributes.position,pos=geometry.attributes.position
 selected.geometry=geometry;selected.frustumCulled=false
 const weights=Array.from({length:source.count},(_,i)=>influence(selected.k,source.getX(i),source.getZ(i)))
 const emphasis=new T.MeshBasicMaterial({color:0x23b8ac,transparent:true,opacity:.45,depthFunc:T.GreaterDepth,depthWrite:false})
 const xray=new T.Mesh(geometry,emphasis)
 xray.frustumCulled=false
 selected.add(xray)
 const a=V(),b=V()
 return {center,direction,span:base.frame[3],pose(t){
  const pose=postureAt(t),m=joints(pose)
  for(const [p,type,side] of bones){
   p.matrix.copy(m[type]||m[side][type])
   if(sign<0)p.matrix.premultiply(mirror).multiply(mirror)
   if(pose.curve&&type==='trunk')p.matrix.elements[14]+=.052*pose.curve*Math.sin(Math.PI*mix(p.center.z,.96,1.46))
   p.matrixWorldNeedsUpdate=true
  }
  for(let i=0;i<pos.count;i++){
   const [j,k,w]=weights[i]
   a.fromBufferAttribute(source,i)
   b.copy(a).applyMatrix4(m[k]||m.a[k])
   a.applyMatrix4(m[j]||m.a[j]).lerp(b,w)
   if(pose.curve)a.z+=.052*pose.curve*Math.sin(Math.PI*mix(source.getZ(i),.96,1.46))
   pos.setXYZ(i,a.x,a.y,a.z)
  }
  pos.needsUpdate=true;geometry.computeVertexNormals()
 },dispose(){
  selected.remove(xray);emphasis.dispose();geometry.dispose()
  selected.geometry=rest;selected.frustumCulled=true
  for(const [p] of bones){p.matrixAutoUpdate=true;p.updateMatrixWorld(true)}
  parts.forEach((p,i)=>p.visible=original[i])
 }}
}
