import * as T from 'three'

// Right-handed atlas axes: +X anatomical left, +Y posterior, +Z superior.
// Clips are defined on the left in mm and reflected across the sagittal plane.
// Angles are illustrative excursions, not targets for exercise.
const clips={}
const vec=(x,y,z)=>new T.Vector3(x,y,z)
const mm=a=>vec(...a).multiplyScalar(.001)
const axis={x:[1,0,0],y:[0,1,0],z:[0,0,1]}
function joint(group,pivot,frame,defs){
 for(const [key,[title,ax,end,view,start=0]] of Object.entries(defs))
  clips[key]={title,group,pivot,frame,axis:axis[ax]||ax,end,start,view}
}
joint('hip',[84,10,858],[84,10,521,1125],{
 hipExt:['Hip extension','x',20,'side',-15],hipFlex:['Hip flexion','x',-41,'side'],
 hipAb:['Hip abduction','y',-26,'back'],hipAd:['Hip adduction','y',0,'front',-25],
 hipOut:['Hip external rotation','z',32,'above'],hipIn:['Hip internal rotation','z',-25,'above']
})
joint('knee',[84,25,431],[86,33,441,903],{
 kneeFlex:['Knee flexion','x',52,'side'],kneeExt:['Knee extension','x',0,'side',52],
 unlock:['Shin internal rotation','z',-12,'above']
})
joint('ankle',[76,35,77],[80,-10,194,512],{
 point:['Ankle plantarflexion','x',29,'side'],lift:['Ankle dorsiflexion','x',-17,'side'],
 invert:['Foot inversion','y',18,'front'],evert:['Foot eversion','y',-13,'front']
})
joint('spine',[0,15,957],[0,0,1230,908],{
 bend:['Side bending','y',16,'back'],backExt:['Spinal extension','x',-12,'side',7],
 trunkFlex:['Trunk flexion','x',19,'side'],twistAway:['Opposite-side rotation','z',-22,'above'],twistSame:['Same-side rotation','z',22,'above']
})
joint('neck',[0,22,1440],[0,0,1518,452],{
 neckBend:['Neck side bending','y',17,'front'],neckAway:['Opposite-side turn','z',-32,'front'],
 neckSame:['Same-side turn','z',32,'back'],neckExt:['Neck extension','x',-17,'side']
})
joint('head',[0,18,1541],[0,14,1558,329],{
 nodBack:['Head extension','x',-12,'side'],headTurn:['Upper neck rotation','z',24,'back']
})
joint('shoulder',[169,24,1383],[153,21,1169,863],{
 armExt:['Shoulder extension','x',28,'side'],armFlex:['Shoulder flexion','x',-47,'side'],
 armAb:['Shoulder abduction','y',-49,'back'],armStart:['Initial abduction','y',-21,'back'],
 armAd:['Shoulder adduction','y',0,'front',-42],
 armIn:['Shoulder internal rotation',[-.15,-.04,1],-38,'front'],armOut:['Shoulder external rotation',[-.15,-.04,1],41,'back']
})
joint('elbow',[218,36,1102],[228,-38,1086,783],{
 elbowFlex:['Elbow flexion','x',-77,'side'],elbowExt:['Elbow extension','x',0,'side',-73]
})
joint('forearm',[234,30,1081],[247,-11,958,618],{
 palmDown:['Forearm pronation',[.04,-.18,-1],93,'front'],palmUp:['Forearm supination',[.04,-.18,-1],0,'front',93]
})
joint('wrist',[263,-18,854],[259,-25,905,495],{
 wristFlex:['Wrist flexion','x',-37,'side'],wristExt:['Wrist extension','x',41,'side'],
 radial:['Radial deviation','y',-16,'front'],ulnar:['Ulnar deviation','y',24,'front']
})
joint('digit',[0,0,0],[273,-52,804,266],{
 pip:['Middle joint flexion','x',-47,'side'],dip:['Fingertip flexion','x',-38,'side'],
 fingersUp:['Finger extension','x',11,'side',-29],indexUp:['Index extension','x',12,'side',-20],
 littleUp:['Little finger extension','x',12,'inner',-20],littleCurl:['Little finger flexion','x',-38,'inner'],
 littleWide:['Little finger abduction','y',19,'front'],spread:['Finger abduction','y',12,'front'],
 tabletop:['Knuckle flexion','x',-49,'side']
})
joint('thumb',[290,-33,841],[289,-49,812,196],{
 thumbTip:['Thumb tip flexion','y',31,'front'],thumbStraight:['Thumb tip extension','y',0,'front',33],
 thumbBend:['Thumb flexion','y',25,'front'],thumbBack:['Thumb extension','y',-12,'front',17],
 thumbWide:['Thumb abduction','y',-21,'front'],thumbLift:['Palmar abduction','x',-31,'side'],
 oppose:['Thumb opposition',[-.8,1,-.6],53,'front'],thumbClose:['Thumb adduction','y',8,'front',-20],
 cup:['Palm cupping','x',-20,'inner']
})
joint('toe',[0,0,0],[98,-61,35,222],{
 toeCurl:['Toe tip flexion','x',39,'side'],bigCurl:['Great toe tip flexion','x',38,'inner'],
 toeUp:['Toe extension','x',-29,'side'],bigUp:['Great toe extension','x',-34,'inner'],
 toeMiddle:['Middle toe joint flexion','x',34,'side'],bigBase:['Great toe flexion','x',26,'inner'],
 smallCurl:['Little toe flexion','x',28,'side'],toeShortUp:['Toe extension','x',-30,'side'],
 bigWide:['Great toe abduction','z',-13,'sole'],smallWide:['Little toe abduction','z',17,'sole'],
 bigClose:['Great toe adduction','z',1,'sole',-15],toeClose:['Toe adduction','z',0,'sole',13],
 toeSpread:['Toe abduction','z',13,'sole']
})
joint('girdle',[18,-46,1399],[78,32,1360,478],{
 shrug:['Shoulder elevation','y',-12,'back'],lower:['Shoulder depression','y',4,'front',-6],
 retract:['Scapular retraction','z',10,'back'],reach:['Scapular protraction','z',-12,'front']
})
joint('jaw',[0,-8,1565],[0,-38,1556,222],{
 bite:['Jaw closing','x',0,'side',13],jawForward:['Jaw protrusion','z',0,'side']
})
joint('rib',[0,56,1240],[0,0,1251,576],{
 ribUp:['Upper rib lift','x',-5,'back'],ribDown:['Lower rib descent','x',4,'back']
})
joint('soft',[0,0,0],[0,-45,1573,195],{
 brace:['Abdominal compression','x',0,'front'],hyoidDown:['Hyoid depression','x',0,'front'],
 larynxUp:['Larynx elevation','x',0,'side'],brow:['Brow lift','x',0,'front'],scalp:['Scalp retraction','x',0,'back'],
 blink:['Eyelid closure','x',0,'front'],purse:['Lip pursing','x',0,'front'],smile:['Smile','x',0,'front'],
 upperLip:['Upper lip lift','x',0,'front'],frown:['Mouth corner depression','x',0,'front'],chin:['Lower lip lift','x',0,'front']
})
export const title=key=>clips[key].title
const directions={side:[1,.22,.09],inner:[-1,-.24,.14],front:[.18,-1,.12],back:[.18,1,.12],above:[.28,-.65,1.1],sole:[0,-.15,-1]}
const digits=['first','second','third','fourth','fifth']
const fingers=[[313,-49,811],[299,-39,762],[276,-40,762],[255,-40,767],[236,-41,779]]
const toes=[[73,-83,21],[93,-87,21],[107,-82,20],[121,-72,20],[135,-58,16]]
const foot=/metatarsal|of foot|Calcaneus|Navicular|Talus|cuneiform|Cuboid/i
const hand=/metacarpal|of hand|Capitate|Scaphoid|Hamate|Trapezium|Trapezoid|Lunate|Pisiform|Triquetrum/i
const fore=/Radius|Ulna/
const lower=/Fibula|Tibia/
const arm=n=>hand.test(n)||fore.test(n)||n.startsWith('Humerus')
const ramp=(x,a,b)=>T.MathUtils.smoothstep((x-a)/(b-a),0,1)
const zero=new T.Vector3()
function digitIndex(n){
 return digits.findIndex(d=>n.toLowerCase().includes(d))
}
function activeDigit(key,i){
 if(/^big|^thumb|^oppose/.test(key))return i===0
 if(/little|small|cup/.test(key))return i===4
 if(key==='indexUp')return i===1
 if(key==='toeShortUp'||key==='toeSpread')return i>0&&i<4
 return key==='toeClose'?i>1:i>0
}
function digitPivot(key,i,isToe){
 if(key==='cup')return [244,-28,835]
 if(isToe){
  if(key==='bigCurl')return [78,-110,18]
  if(key==='toeCurl')return [[],[101,-124,14],[117,-119,14],[130,-105,13],[140,-87,13]][i]
  if(key==='toeMiddle')return [[],[99,-111,16],[113,-105,16],[126,-93,15],[139,-81,15]][i]
  return toes[i]
 }
 if(key==='pip')return [[],[311,-56,733],[282,-57,733],[255,-59,739],[232,-57,754]][i]
 if(key==='dip')return [[],[315,-71,720],[282,-81,712],[256,-81,718],[231,-71,735]][i]
 if(key==='thumbTip'||key==='thumbStraight')return [325,-61,787]
 if(i===0&&!['thumbBend','thumbBack'].includes(key))return [290,-33,841]
 return fingers[i]
}
function digitFactor(key,i){
 if(key==='spread')return [0,-1,0,.6,1.2][i]
 if(key==='toeSpread')return [0,-1,.6,1][i]
 return 1
}
function boneWeight(n,z,group,key){
 const skull=z>1.49&&!/Vertebra|Atlas|Axis|Hyoid|cartilage/.test(n)
 switch(group){
 case 'hip':return /Femur|Patella/.test(n)||lower.test(n)||foot.test(n)
 case 'knee':return lower.test(n)||foot.test(n)
 case 'ankle':return foot.test(n)&&!(/invert|evert/.test(key)&&n.startsWith('Talus'))
 case 'shoulder':return arm(n)
 case 'elbow':return fore.test(n)||hand.test(n)
 case 'wrist':return hand.test(n)
 case 'forearm':return n.startsWith('Radius')||hand.test(n)
 case 'girdle':return /Clavicle|Scapula/.test(n)||arm(n)
 case 'spine':return arm(n)?1:ramp(z,.963,1.22)
 case 'head':return skull||(/^Atlas/.test(n)&&key==='headTurn')
 case 'neck':return ramp(z,1.44,1.544)
 case 'jaw':return /Mandible|Lower /.test(n)
 case 'soft':return (key==='hyoidDown'&&n==='Hyoid bone')||(key==='larynxUp'&&/Thyroid|Cricoid|Arytenoid/.test(n))
 case 'rib':return /rib/.test(n)&&(key==='ribUp'?z>1.29:z<1.21)
 case 'thumb':case 'digit':case 'toe':{
  if(!(group==='toe'?foot:hand).test(n))return false
  const i=digitIndex(n)
  if(!activeDigit(key,i))return false
  if(['dip','bigCurl','toeCurl','thumbTip','thumbStraight'].includes(key))return n.startsWith('Distal')
  if(['pip','toeMiddle'].includes(key))return /Middle|Distal/.test(n)
  return /phalanx/.test(n)||(group==='thumb'&&!['thumbBack','thumbBend'].includes(key)&&/metacarpal/.test(n))
 }
 }
}
const shifts={jawForward:[0,-9,-2],hyoidDown:[0,0,-9],larynxUp:[0,0,10],brow:[0,2,10],scalp:[0,7,-6],
 smile:[6,1,9],upperLip:[0,0,7],frown:[2,0,-8],chin:[0,-4,6]}

export function createRig(key,selected,parts,sites){
 const c=clips[key],g=c.group,sign=selected.left?1:-1
 const axis=vec(...c.axis).normalize()
 const simple=['spine','head','neck','rib','soft','jaw'].includes(g)
 const digit=['toe','digit','thumb'].includes(g)
 const targetSites=sites.map(list=>list.map(([p])=>mm(p)))
 const distance=(p,role)=>Math.sqrt(Math.min(...targetSites[role].map(q=>q.distanceToSquared(p))))
 const frame=[...c.frame]
 if(g==='ankle')frame.splice(0,4,80,-10,215,606)
 if(g==='hip'&&/hipOut|hipIn/.test(key))frame.splice(0,4,85,9,510,1060)
 if(g==='spine'&&selected.k===28)frame.splice(0,4,0,31,1085,475)
 if(g==='elbow')frame.splice(0,4,225,-84,1053,864)
 if(key==='unlock')frame.splice(0,4,85,20,310,572)
 if(key==='brace')frame.splice(0,4,0,0,1060,581)
 if(key==='scalp'||key==='brow')frame[2]=1630
 if(['hyoidDown','larynxUp'].includes(key))frame.splice(0,4,0,-20,1479,215)
 if(['purse','chin','frown','upperLip','smile'].includes(key))frame[2]=1537
 if(g==='toe'&&selected.center.z>.09)frame.splice(0,4,85,-25,166,486)
 if(g==='digit'&&selected.center.z>.88)frame.splice(0,4,266,-40,897,510)
 if(g==='thumb'&&selected.center.z>.88)frame.splice(0,4,274,-40,878,410)
 if(g==='forearm'&&selected.k<55)frame.splice(0,4,215,0,1088,822)
 if(g==='girdle'&&selected.k===34)frame.splice(0,4,71,30,1340,624)
 let view=directions[c.view]
 if(g==='hip'&&c.view==='above')view=[.55,1,.45]
 if(g==='hip'&&c.view==='side')view=[1,selected.k===0?.55:-.32,.1]
 if(g==='elbow')view=[1,selected.k<=56?-.34:.36,.1]
 if(g==='spine'&&selected.k===28)view=[.94,1,.06]
 if(g==='spine'&&key==='backExt')view=[.9,.8,.12]
 if(g==='toe'&&c.view==='side')view=[1,-.25,.42]
 const center=mm(frame),direction=vec(...view).normalize()
 center.x*=sign;direction.x*=sign
 const motion=new Map()
 function channel(i=-1,weight=1){
  const id=i+':'+weight
  if(motion.has(id))return motion.get(id)
  const pivot=mm(digit?digitPivot(key,i,g==='toe'):c.pivot)
  const shift=mm(shifts[key]||[0,0,0])
  const factor=weight*(digit?digitFactor(key,i):1)
  const m={pivot,q:new T.Quaternion(),offset:vec(),factor,shift}
  motion.set(id,m)
  return m
 }
 const bones=[]
 const local=vec(),tmp=vec()
 const deforms=[]
 // A faint second pass keeps the hidden part of a deep muscle legible through bone.
 const xray=new T.MeshBasicMaterial({color:0x30cbbb,transparent:true,opacity:.43,depthFunc:T.GreaterDepth,depthWrite:false})
 let hiddenSurface
 const original=parts.map(p=>p.visible)
 const mirrored=vec(sign,1,1)
 const calf=[83,84,85].includes(selected.k)
 for(const p of parts){
  if(p.k>=0){
   p.visible=p===selected||(calf&&p.left===selected.left&&p.k===145)
   if(p.visible)deforms.push(skin(p))
   if(p===selected){
    hiddenSurface=new T.Mesh(p.geometry,xray)
    hiddenSurface.frustumCulled=false
    hiddenSurface.renderOrder=3
    p.add(hiddenSurface)
   }
   continue
  }
  const n=p.name,z=p.center.z
  const side=/\.[lr]$/.test(n)
  p.visible=true
  if(!simple&&side&&selected.left!==p.left&&!n.startsWith('Hip bone'))p.visible=false
  if(['hip','knee','ankle','toe','spine','neck','rib','head'].includes(g)&&arm(n))p.visible=false
  if(['wrist','forearm','thumb','digit','elbow'].includes(g)&&(!arm(n)&&!n.startsWith('Scapula')))p.visible=false
  if(['ankle','toe'].includes(g)&&!foot.test(n)&&!lower.test(n)&&!/Femur|Patella/.test(n))p.visible=false
  if(['shoulder','girdle'].includes(g)&&/Femur|Hip bone/.test(n))p.visible=false
  if(!p.visible)continue
  const weight=+boneWeight(n,z,g,key)
  if(weight)bones.push([p,channel(digit?digitIndex(n):-1,weight)])
 }
 // Each vertex has a smooth influence from its joint. Blend in the atlas
 // rest frame to keep the proximal tendon and other fixed surfaces anchored.
 function bind(p,role=null,extra=false){
  const x=p.x,y=p.y,z=p.z
  let i=-1,weight=1
  if(digit){
   const list=g==='toe'?toes:fingers
   let best=Infinity
   list.forEach(([a],idx)=>{if(activeDigit(key,idx)&&Math.abs(x*1000-a)<best){best=Math.abs(x*1000-a);i=idx}})
   const pivot=digitPivot(key,i,g==='toe')
   weight=g==='toe'?ramp(y,pivot[1]/1000+.02,pivot[1]/1000-.005):ramp(z,pivot[2]/1000+.033,pivot[2]/1000-.004)
   if(g==='thumb'&&pivot[2]>=830)weight=ramp(z,.86,.81)
  }else if(g==='spine')weight=ramp(z,.963,1.22)
  else if(g==='neck')weight=ramp(z,1.44,1.544)
  else if(g==='head')weight=ramp(z,1.514,1.559)
  else if(g==='knee')weight=ramp(z,.501,.419)
  else if(g==='ankle')weight=ramp(z,.147,.051)
  else if(g==='hip'){
   weight=ramp(z,.927,.77)
   if(selected.k<=8||selected.k===22)weight=ramp(x,.059,.13)
   if(selected.k===8)weight=ramp(z,.943,.815)
  }
  else if(g==='wrist')weight=ramp(z,.925,.851)
  else if(g==='elbow')weight=ramp(z,1.185,1.078)
  else if(g==='shoulder')weight=ramp(x,.113,.183)
  else if(g==='forearm'){
   weight=ramp(z,1.095,.88)
   if([53,54].includes(selected.k))weight=ramp(z,1.275,1.06)
   if([62,63,64].includes(selected.k))weight=ramp(x,.224,.259)
  }
  else if(g==='rib')weight=ramp(x,.012,.075)
  else {
   const a=distance(p,0),b=distance(p,1)
   weight=ramp(a/(a+b+1e-8),.05,.95)
  }
  if(role!==null&&!['spine','neck','head'].includes(g))weight=role
  if(role!==null&&key==='neckBend'&&selected.k===37)weight=1-role
  if(g==='rib'&&role===null)weight=ramp(x,.01,.057)
  if(selected.k===100)weight=ramp(y,.05,-.01)
  if(role!==null&&key==='larynxUp')weight=1-role
  if(key==='larynxUp'&&role===null)weight=1-weight
  if(g==='forearm'&&selected.k===63&&role===null)weight=ramp(x,.244,.268)
  if(g==='knee'&&selected.k===87)weight=ramp(z,.46,.416)
  if(extra)weight=g==='knee'?1:weight
  if(g==='jaw'&&key==='bite'&&selected.k===116)weight=ramp(z,1.601,1.548)
  if(g==='soft'&&key==='brace')weight=ramp(-y,.01,.11)
  return {m:channel(i),weight}
 }
 function move(p,bind,t){
  // Soft tissues that end on a shared tendon move with its excursion.
  if(selected.k===100){p.y+=.006*bind.weight*t;return p}
  if(calf&&key==='point'){
   const excursion=ramp(p.z,.058,.169)*ramp(p.z,.395,.23)
   p.z+=.017*t*excursion
   p.y+=.004*t*ramp(p.z,.2,.28)*ramp(p.z,.43,.31)
  }
  if(selected.k===54&&key==='palmUp'){
   p.y-=.006*t*ramp(p.z,1.36,1.18)*ramp(p.z,1.124,1.18)
  }
  if(key==='brace'){p.y+=.014*t*bind.weight;return p}
  if(key==='blink'){p.z+=(1.591-p.z)*.7*t*ramp(-p.y,.059,.08);return p}
  if(key==='purse'){p.x*=1-.3*t;p.y-=.006*t;p.z+=(1.532-p.z)*.2*t;return p}
  const {m,weight}=bind
  tmp.copy(p).applyQuaternion(m.q).add(m.offset)
  return p.lerp(tmp,weight)
 }
 function skin(p){
  const rest=p.geometry,geometry=rest.clone(),a=geometry.attributes.position
  const source=rest.attributes.position
  const influences=Array.from({length:a.count},(_,idx)=>bind(local.fromBufferAttribute(source,idx),null,p!==selected))
  p.geometry=geometry;p.frustumCulled=false
  return {restore(){p.geometry=rest;p.frustumCulled=true;geometry.dispose()},pose(t){
   for(let j=0;j<a.count;j++){
    move(local.fromBufferAttribute(source,j),influences[j],t)
    a.setXYZ(j,local.x,local.y,local.z)
   }
   a.needsUpdate=true;geometry.computeVertexNormals()
  }}
 }
 let amount=0
 function pose(t){
  amount=t
  const angle=T.MathUtils.degToRad(T.MathUtils.lerp(c.start,c.end,t))
  for(const m of motion.values()){
   m.q.setFromAxisAngle(axis,angle*m.factor)
   m.offset.copy(m.pivot).applyQuaternion(m.q).negate().add(m.pivot).addScaledVector(m.shift,t*m.factor)
  }
  for(const [p,m] of bones){
   p.position.copy(m.offset).multiply(mirrored)
   p.quaternion.set(m.q.x,m.q.y*sign,m.q.z*sign,m.q.w)
  }
  for(const d of deforms)d.pose(t)
 }
 return {center,direction,span:frame[3]/1000,pose,
  site(v,role){return move(v,bind(v,role),amount)},
  dispose(){
   for(const [p] of bones){p.position.copy(zero);p.quaternion.identity()}
   selected.remove(hiddenSurface);xray.dispose()
   for(const d of deforms)d.restore()
   parts.forEach((p,i)=>p.visible=original[i])
  }}
}
