import actions from './actions.js'
import {createRig,title} from './rig.js'
import {strengthGuide,strengthOptions,strengthHTML} from './strength.js'
import {stretchGuide} from './stretches.js'
import {massageGuide} from './massage.js'
import {careHTML,methods} from './care.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import data from './muscles.js'
import extra from './extra.json'
import sites from './sites.json'
import {overlay,poseSites,selectSites,siteBounds,projectSites} from './markers.js'
data.push(...extra)
import meta from './mesh.json'
const $=s=>document.querySelector(s), stage=$('#stage'), canvas=$('canvas'),tag=$('#tag'),tip=$('#tip')
const paths={reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',info:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20M12 11v6M12 7v.1',plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',search:'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14M15 15l6 6',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',hide:'M3 3l18 18M9 5Q17 3 22 12l-3 4M5 8l-3 4q5 9 14 6M10 10a3 3 0 0 0 4 4',isolate:'M12 2v5m0 10v5M2 12h5m10 0h5M12 20a8 8 0 1 0 0-16 8 8 0 1 0 0 16',go:'M9 6l6 6-6 6'}
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[p]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.outerHTML=svg(i.dataset.i))
$('#about').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
$('#refs').innerHTML=Object.entries({'Glutes':'lower-limb/muscles/gluteal-region','Hamstrings':'lower-limb/muscles/thigh/hamstrings','Back':'back/muscles/intrinsic','Lats':'back/muscles/superficial','Abdomen':'abdomen/muscles/abdominal-wall','Lumbar region':'abdomen/muscles/posterior-wall','Medial thigh':'lower-limb/muscles/thigh/medial-compartment','Anterior thigh':'lower-limb/muscles/thigh/anterior-compartment'}).map(([n,p])=>'<a href="https://teachmeanatomy.info/'+p+'/">'+n+'</a>').join(' · ')+' · <a href="https://www.kenhub.com/en/library/anatomy/iliotibial-band">IT tract</a> · <a href="https://www.kenhub.com/en/library/anatomy/iliocostalis-muscle">Iliocostalis</a>'
for(const [name,path] of Object.entries({
 'Head':'head/muscles/mastication','Face':'head/muscles/facial-expression','Neck':'neck/muscles/scalene','Suboccipitals':'neck/muscles/suboccipital','Chest':'upper-limb/muscles/pectoral-region','Shoulder':'upper-limb/muscles/shoulder/intrinsic','Arm':'upper-limb/muscles/upper-arm','Flexors':'upper-limb/muscles/anterior-forearm','Extensors':'upper-limb/muscles/posterior-forearm','Hand':'upper-limb/muscles/hand','Anterior leg':'lower-limb/muscles/leg/anterior-compartment','Lateral leg':'lower-limb/muscles/leg/lateral-compartment','Posterior leg':'lower-limb/muscles/leg/posterior-compartment','Infrahyoids':'neck/muscles/infrahyoid','Foot':'lower-limb/muscles/foot'
}))$('#refs').insertAdjacentHTML('beforeend',' · <a href="https://teachmeanatomy.info/'+path+'/">'+name+'</a>')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,10)
scene.add(overlay)
cam.up.set(0,0,1);cam.position.set(0,2,.77)
const controls=new OrbitControls(cam,canvas)
controls.minZoom=.6;controls.maxZoom=36;controls.target.set(0,0,.77);controls.update()
const levels=['All muscles','Intermediate','Deep','Skeleton'],views=['Posterior','Left','Anterior','Right']
let anchor=null,depth=0,chosen,solo=false,hidden=new Set(),hover=null,w,h,ready=false
const achilles=data.findIndex(d=>d[0]==='Achilles tendon')
const parts=[],find=(id,left=false)=>parts.find(p=>p.k===id&&p.left===left)
const shader=`
varying vec3 pos,N;
uniform vec3 tint;
uniform float axis;
void main(){

 vec3 n=normalize(N); if(n.z<0.)n=-n;
 float key=max(0.,dot(n,normalize(vec3(-.56,.74,.62))));
 float rim=pow(1.-n.z,2.);
 float fill=max(0.,dot(n,normalize(vec3(.8,.2,.6))));
 vec3 col=tint*(.49+.57*key+.21*fill)+vec3(.13,.18,.21)*rim;
 col+=.12*pow(max(0.,dot(n,normalize(vec3(-.24,.45,1.)))),18.);
 if(axis<5.){
 float x=abs(pos.x),z=pos.z;
 float u=axis==1.?z+x*.74+x*x*1.4:axis==2.?z+.12*x:axis==3.?x+(z-.85)*(.11-x)*2.:x+.09*sin(z*14.+x*10.);
 float f=u*2200.+2.*sin(z*38.+x*17.)+sin(pos.y*74.);
 col*=1.+(.046*sin(f)+.035*sin(f*.47)+.025*sin(f*1.63))*clamp(2.-.36*fwidth(f),0.,1.);
 }
 gl_FragColor=vec4(col,1.);
}`
function material(){
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{tint:{value:new T.Vector3()},axis:{value:6}},vertexShader:'varying vec3 pos,N;void main(){pos=position;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:shader})
}
async function init(){
 const buf=await new Response(new Blob([Uint8Array.from(atob(DATA),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let off=0
 for(const [k,name,n,t,a] of meta){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(buf,off,n*3),x=>x/15000),3));off+=n*6
 g.setIndex(new T.BufferAttribute(new Uint16Array(buf,off,t*3),1));off+=t*6
 g.computeVertexNormals();g.computeBoundingBox()
 g.addGroup(0,(t-a)*3,0);if(a)g.addGroup((t-a)*3,a*3,1)
 for(const left of k===-1?[name.endsWith('.l')]:[true,false]){
  const mesh=new T.Mesh(g,[material(),material()])
  if(k!==-1&&!left)mesh.scale.x=-1
  const center=g.boundingBox.getCenter(new T.Vector3()).multiply(mesh.scale)
  Object.assign(mesh,{k,left,center,name})
  mesh.updateMatrixWorld()
  scene.add(mesh);parts.push(mesh)
 }
 }
 ready=true;reset()
}
function colour(p){
 if(p.k<0||p.k===achilles){
 const involved=p===chosen||(p.k===achilles&&chosen?.left===p.left&&calf(chosen))
 for(const m of p.material)m.uniforms.tint.value.fromArray(involved?[.53,.89,.84]:p.k===achilles?[.86,.73,.64]:[.89,.84,.74])
 return
 }
 const active=p===chosen,k=p.k
 p.material.forEach((m,i)=>{
 let v=active?(i?[.56,.89,.84]:[.16,.79,.73]):i?[.86,.73,.64]:[[.84,.355,.305],[.76,.29,.26],[.87,.41,.33],[.79,.32,.27]][k%4]
 m.uniforms.tint.value.fromArray(v).multiplyScalar(p===hover?1.23:1)
 m.uniforms.axis.value=i?6:k===0?1:k>=3&&k<=7?2:k===1||k===2?3:0
 })
}
function draw(){
 if(!ready)return
 renderer.render(scene,cam)
 projectSites(cam,w,h)
 $('#hint').hidden=cam.zoom>1.07||solo||!!player
 const dir=cam.position.clone().sub(controls.target).normalize()
 tag.hidden=true
 if(player||!chosen||!chosen.visible||w<630||cam.zoom>3.5||Math.abs(dir.y)<.995)return
 const q=(anchor||chosen.center).clone().project(cam),x=(q.x+1)*w/2,y=(1-q.y)*h/2
 if(y<25||y>h-85||x<10||x>w-10)return
 ray.setFromCamera(q,cam)
 if(firstHit()?.object!==chosen)return
 tag.textContent=data[chosen.k][0];tag.hidden=false
 const left=x<w/2
 tag.classList.toggle('left',left)
 const arm=Math.min(150,(left?x:w-x)-tag.offsetWidth-28)
 if(arm<55||(left&&y<260&&x-arm-tag.offsetWidth<194)){tag.hidden=true;return}
 Object.assign(tag.style,{left:(left?x-arm-tag.offsetWidth:x+arm)+'px',top:y-16+'px'});tag.style.setProperty('--arm',arm+'px')
}
function resize(){
 w=stage.clientWidth;h=stage.clientHeight
 const span=Math.max(1.79/(1-(w<720?67:104)/Math.max(260,h)),.84*h/w)
 cam.top=span/2;cam.bottom=-cam.top;cam.right=cam.top*w/h;cam.left=-cam.right
 renderer.setSize(w,h,false);canvas.style.width=w+'px';canvas.style.height=h+'px'
 cam.updateProjectionMatrix();if(ready&&Math.abs(cam.zoom-1)<.001)frameRegion();draw()
}
new ResizeObserver(resize).observe(stage)
const regions={
 'Full body':[.856,1.79,.84],'Head & neck':[1.54,.41,.34],'Shoulders & chest':[1.31,.53,.59],
 'Arms & hands':[1.04,.87,.79],'Lower back & hips':[.94,.59,.46],'Thighs & knees':[.63,.69,.44],'Calves & feet':[.26,.6,.42]
}
const region=$('#region')
for(const name of Object.keys(regions))region.add(new Option(name,name))
function frame(center,zoom){
 const offset=cam.position.clone().sub(controls.target)
 controls.target.copy(center);cam.position.copy(center).add(offset)
 cam.zoom=T.MathUtils.clamp(zoom,.6,36)
 cam.updateProjectionMatrix();controls.update();draw()
}
function frameRegion(){
 const [z,height,width]=regions[region.value]
 const margin=w<720?67:104
 const zoom=Math.min(cam.top*2*(1-margin/h)/height,cam.right*2/width)
 frame(new T.Vector3(0,0,z-cam.top*margin/h/zoom*.82),zoom)
}
region.onchange=()=>{
 stopMotion()
 if(solo){solo=false;depth=0}
 const [z,span]=regions[region.value]
 if(chosen&&Math.abs(chosen.center.z-z)>span/2)chosen=null
 refresh()
 const direction=cam.position.clone().sub(controls.target).normalize()
 if(Math.abs(direction.z)>.85)orient(0)
 frameRegion()
}
function orient(i){
 const a=i*Math.PI/2
 const offset=i>=4?new T.Vector3(0,-.12,i===4?-2:2):new T.Vector3(2*Math.sin(a),2*Math.cos(a),0)
 cam.position.copy(controls.target).add(offset)
 cam.updateProjectionMatrix();controls.update();draw()
}
function toggleSites(show){
 overlay.visible=show
 $('#sites').classList.toggle('on',show)
 $('#sites').setAttribute('aria-pressed',show)
 draw()
}
$('#sites').onclick=()=>toggleSites(!overlay.visible)
function focusBox(box,padding){
 const size=box.getSize(new T.Vector3()).length()
 frame(box.getCenter(new T.Vector3()),Math.min(cam.right,cam.top)*2*padding/Math.max(.05,size))
}
function focusSite(role){
 stopMotion()
 toggleSites(true)
 focusBox(siteBounds(role),.56)
}
function focusMuscle(){
 stopMotion()
 focusBox(new T.Box3().setFromObject(chosen).union(siteBounds()),.71)
}
function calf(p){return !!p&&['Gastrocnemius · medial head','Gastrocnemius · lateral head','Soleus'].includes(data[p.k]?.[0])}
controls.addEventListener('change',()=>{
 tip.hidden=true;if(hover){const prev=hover;hover=null;colour(prev)}
 let d=cam.position.clone().sub(controls.target).normalize()
 ;[...$('#views').children].forEach((b,i)=>b.classList.toggle('on',Math.cos(i*Math.PI/2)*d.y+Math.sin(i*Math.PI/2)*d.x>.999))
 draw()
})
function button(parent,title,html,fn){
 const b=document.createElement('button');b.title=title;b.setAttribute('aria-label',title);b.innerHTML=html;b.onclick=fn;$(parent).append(b);return b
}
views.forEach((v,i)=>button('#views',v,v,()=>orient(i)))
levels.forEach((v,i)=>{
 const icon=[0,1,2].map(j=>'<path d="M2 '+(6+j*6)+'l10 5 10-5-10-5z" fill="currentColor" opacity="'+(j<i?.15:1-j*.21)+'"/>').join('')
 button('#layers',v,'<svg viewBox="0 0 24 24">'+icon+'</svg><span>'+v+'</span>',()=>{stopMotion();depth=i;hidden.clear();solo=false;if(chosen&&data[chosen.k][1]<i)chosen=null;refresh()})
})
function reset(){
 stopMotion()
 depth=0;hidden.clear();solo=false;chosen=find(0);$('#index input').value='';region.selectedIndex=0;orient(0);frameRegion();toggleSites(true);refresh();$('#list').scrollTop=0
}
$('#reset').onclick=reset
$('#fit').onclick=()=>{if(player)return frameDemo();region.selectedIndex=0;frameRegion()}
for(const [id,f] of [['plus',1.25],['minus',.8]])$('#'+id).onclick=()=>frame(controls.target,cam.zoom*f)
function chooseIndex(k){
 stopMotion()
 const p=find(k,chosen?.left)
 hidden.delete(p)
 depth=data[k][1];chosen=p;solo=true
 const angle=data[k][5]??([18,19,20,21,22,23,24,30,31,33].includes(k)?2:[8,15,32].includes(k)?1:0)
 orient(angle===1&&!p.left?3:angle)
 refresh()
 focusMuscle()
}
function index(){
 const q=$('#index input').value.trim().toLowerCase()
 $('#list').replaceChildren()
 data.forEach(([name,,region],k)=>{
 if(!(name+' '+region+([9,10,11,12].includes(k)?' hamstrings':'')+(k===28?' multifidus lumborum':'')+(/spinatus|Teres minor|Subscapularis/.test(name)?' rotator cuff':'')+(/Fibularis/.test(name)?' peroneus':'')+(/Gastrocnemius|Soleus/.test(name)?' achilles':'')).toLowerCase().includes(q))return
 const visible=find(k).visible||find(k,true).visible
 const b=button('#list','Isolate '+name,'<span class="dot"></span>'+name+svg(visible?'go':'hide'),()=>chooseIndex(k))
 b.className=chosen?.k===k?'on':visible?'':'off'
 })
 $('#count').textContent=$('#list').childElementCount
 if(!$('#list').childElementCount)$('#list').innerHTML='<p>No matching structures</p>'
}
$('#index input').oninput=index
let player=null
function stopMotion(){
 if(!player)return
 const {rig,previous,part,id,study}=player
 cancelAnimationFrame(id)
 player=null
 rig.dispose()
 if(study){
  overlay.visible=previous.attachments
  $('#sites').hidden=false
  $('#action').hidden=false
  $('#guide').hidden=true
  $('#cue').hidden=true
  for(const b of document.querySelectorAll('.showGuide'))b.classList.remove('on')
 }
 selectSites(part)
 cam.position.copy(previous.position)
 controls.target.copy(previous.target)
 cam.zoom=previous.zoom
 cam.updateProjectionMatrix()
 controls.update()
 $('#demo').hidden=true
 $('#play').textContent='▶ Play'
 $('#timeline').hidden=$('#stop').hidden=true
 $('#timeline').value=0
 draw()
}
function frameDemo(){
 const {direction,center,span}=player.rig
 cam.position.copy(center).addScaledVector(direction,2)
 controls.target.copy(center)
 frame(center,Math.min(cam.top,cam.right)*1.58/span)
}
function seek(t){
 player.rig.pose(t)
 if(!player.study)poseSites(player.rig,player.part.left)
 $('#timeline').value=Math.round(t*1000)
 draw()
}
function pause(){
 cancelAnimationFrame(player.id)
 player.id=null
 $('#play').textContent='▶ Play'
}
function play(study=null){
 if(!ready||!chosen)return
 if(player?.id)return pause()
 if(!player){
  const previous={attachments:overlay.visible,position:cam.position.clone(),target:controls.target.clone(),zoom:cam.zoom}
  const key=$('#action').value
  const entry=actions[chosen.k]
  const rig=!study?createRig(key,chosen,parts,sites[chosen.k]):
   study.strength?strengthGuide(study.index,chosen,parts,sites[chosen.k]):
   study.massage?massageGuide(entry.care,study.index,chosen,parts):
   stretchGuide(study.name,entry,chosen,parts,sites[chosen.k])
  player={previous,part:chosen,rig,phase:0,study}
  if(study){
   overlay.visible=false
   $('#sites').hidden=true
   $('#action').hidden=true
   $('#guide').hidden=false
   $('#guide').textContent=study.name
   $('#cue').textContent=study.strength?'Movement preview · Read the steps for equipment, resistance and support.':study.massage?rig.region+' · '+rig.instruction:'Study the joint movement. Use the written steps for supports and hand placement.'
   $('#cue').hidden=false
   study.button.classList.add('on')
  }
  $('#timeline').hidden=$('#stop').hidden=$('#demo').hidden=false
  $('#demo').hidden=!!study
  $('#demo').textContent=title(key)+' · Demo'
  tip.hidden=true
  frameDemo()
  seek(0)
 }
 $('#play').textContent='Ⅱ Pause'
 let then=performance.now()
 const tick=now=>{
  const massage=player.study?.massage
  const seconds=massage?3:player.study?7:4.4
  player.phase=(player.phase+Math.min(100,now-then)/(seconds*1000))%1
  then=now
  seek(massage?player.phase:.5-.5*Math.cos(player.phase*Math.PI*2))
  player.id=requestAnimationFrame(tick)
 }
 player.id=requestAnimationFrame(tick)
}
function mountStudy(box){
 const {clips,care,description}=actions[chosen.k]
 box.insertAdjacentHTML('beforeend','<div id="motion"><div class="controls"><span id="guide" hidden></span><select id="action" aria-label="Demonstrated action"></select><button id="play">▶ Play</button><button id="stop" class="border" hidden>Stop</button></div><input id="timeline" type="range" min="0" max="1000" value="0" aria-label="Movement position" hidden><div id="cue" hidden></div><p>'+description+'</p></div><div class="tabs"></div><div id="anatomy"></div><div id="care" hidden></div>')
 for(const key of clips)$('#action').add(new Option(title(key),key))
 $('#action').onchange=()=>{stopMotion();play()}
 $('#play').onclick=()=>play()
 $('#stop').onclick=stopMotion
 $('#timeline').oninput=e=>{
  pause()
  const t=e.target.value/1000
  player.phase=player.study?.massage?t:Math.acos(1-2*t)/(2*Math.PI)
  seek(t)
 }
 for(const name of ['Attachments','Stretch','Massage','Strengthen']){
  const b=button('.tabs',name,name,()=>{
   stopMotion()
   $('aside').scrollTop=0
   for(const tab of document.querySelectorAll('.tabs button'))tab.setAttribute('aria-pressed',tab===b)
   $('#anatomy').hidden=name!=='Attachments'
   $('#care').hidden=name==='Attachments'
   if(name!=='Attachments'){
    const massage=name==='Massage',strength=name==='Strengthen'
    $('#care').innerHTML=strength?strengthHTML(chosen.k):careHTML(care,massage)
    const labels=strength?strengthOptions(chosen.k).list.map(item=>item.label):methods(care,massage)
    document.querySelectorAll('#care li').forEach((li,index)=>{
     const b=document.createElement('button')
     b.textContent=strength?'Show exercise':massage?'Show contact':'Show stretch'
     b.className='showGuide border'
     b.setAttribute('aria-label',b.textContent+' · '+labels[index])
     b.onclick=()=>{
      stopMotion()
      play({index,massage,strength,name:labels[index],button:b})
      $('aside').scrollTop=0
     }
     li.append(b)
    })
   }
  })
  b.setAttribute('aria-pressed',name==='Attachments')
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&player)pause()})

function refresh(keepAnchor=false){
 stopMotion()
 if(!keepAnchor)anchor=null
 hover=null;tip.hidden=true
 for(const p of parts){
  const shared=p.k===achilles&&calf(chosen)&&chosen.left===p.left
  p.visible=p.k===-1||(solo?p===chosen||shared:data[p.k][1]>=depth&&!hidden.has(p))
  colour(p)
 }
 selectSites(chosen)
 ;document.querySelectorAll('#layers button').forEach((b,i)=>b.classList.toggle('on',i===depth&&!solo))
 const box=$('#detail')
 if(chosen){
 const [name,l,r,o,i]=data[chosen.k],fascia=chosen.k===32||chosen.k===achilles
 const approximate=sites[chosen.k].some(role=>role.some(([,patch])=>!patch))
 const mapped=sites[chosen.k].some(role=>role.some(([,patch])=>patch))
 box.innerHTML='<div class="cap mint">'+(chosen.left?'Left':'Right')+'　/　'+r+'</div><h1>'+name+'</h1><small>'+(fascia?'Connective tissue':['Superficial','Intermediate','Deep'][l]+' layer')+'</small>'
 mountStudy(box)
 for(const [j,title] of (fascia?['Proximal attachment','Distal attachment']:['Origin','Insertion']).entries()){
  button('#anatomy','Zoom to '+title.toLowerCase(),title+svg('search'),()=>focusSite(j)).className='site '+(j?'insertion':'origin')
  const desc=document.createElement('p');desc.textContent=j?i:o;$('#anatomy').append(desc)
  box.querySelectorAll('.site')[j].classList.toggle('estimated',sites[chosen.k][j].every(([,patch])=>!patch))
 }
 $('#anatomy').insertAdjacentHTML('beforeend','<small class="note">'+(mapped?'Solid dots mark atlas surfaces. ':'')+(approximate?'Hollow rings mark approximate landmarks. ':'')+'Sites show through tissue.</small>')
 box.insertAdjacentHTML('beforeend','<div class="row"></div>')
 button('.row',solo?'Exit isolation':'Isolate',svg('isolate')+(solo?'Show layer':'Isolate'),()=>{stopMotion();solo=!solo;refresh();if(solo)focusMuscle();else frameRegion()}).className=solo?'on':'border'
 button('.row','Focus on selection',svg('fit'),focusMuscle).className='border'
 button('.row','Hide selected structure',svg('hide')+'Hide',()=>{stopMotion();hidden.add(chosen);if(solo)$('#fit').click();solo=false;chosen=null;refresh()}).className='border'
 }else box.innerHTML='<div class="cap mint">'+levels[depth]+'</div><h1>'+(depth===3?'Bony landmarks':'Select a muscle')+'</h1><p>'+(depth===3?'Choose another layer or use the index to see muscle attachments.':'Click a muscle on the model or choose one from the index.')+'</p>'
 if(hidden.size)button('#detail','Restore hidden structures','Restore hidden ('+hidden.size+')',()=>{hidden.clear();solo=false;refresh()}).className='mint'
 index();draw();$('aside').scrollTop=0
}
const ray=new T.Raycaster()
function firstHit(){return ray.intersectObjects(parts.filter(p=>p.visible),false)[0]}
function pick(e){
 if(player||!ready)return null
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-r.left)/w-1,y:1-2*(e.clientY-r.top)/h},cam)
 const hit=firstHit(),p=hit?.object
 if(e.type==='pointerup'&&p?.k>=0)anchor=hit.point
 return p?.k>=0?p:null
}
let start
canvas.onpointerdown=e=>{start=e.isPrimary?[e.clientX,e.clientY]:null;tip.hidden=true;canvas.style.cursor='grabbing'}
canvas.onpointerup=e=>{
 canvas.style.cursor='grab'
 if(!start||e.button!==0||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
 const p=pick(e);if(p){chosen=p;refresh(true)}
}
function highlight(p){if(hover===p)return;const old=hover;hover=p;if(old)colour(old);if(p)colour(p);draw()}
canvas.onpointerleave=()=>{highlight(null);tip.hidden=true}
canvas.onpointermove=e=>{
 if(e.buttons||e.pointerType==='touch')return
 const p=pick(e);highlight(p);canvas.style.cursor=p?'pointer':'grab';tip.hidden=!p||p===chosen
 if(!tip.hidden){tip.textContent=data[p.k][0];tip.style.left=Math.min(e.offsetX+15,w-tip.offsetWidth-8)+'px';tip.style.top=Math.max(5,e.offsetY-43)+'px'}
}
resize();init().catch(e=>{console.error(e);$('#hint').textContent='Unable to load model. Use a current WebGL browser.'})
