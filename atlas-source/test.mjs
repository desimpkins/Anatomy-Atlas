import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
const dir=mkdtempSync(tmpdir()+'/atlas-check-')
console.log(dir)
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1250,height:820}})
p.setDefaultTimeout(5500)
const errors=[]
p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('Unexpected network request')})
p.on('pageerror',e=>{console.error(e);errors.push(e)});p.on('console',m=>console.log(m.text().slice(0,500)))
await p.goto(new URL('../Anatomy Atlas.html',import.meta.url).href)
await p.waitForSelector('#detail h1')
async function snap(n){await p.waitForTimeout(220);await p.screenshot({path:dir+'/'+n+'.png'})}
async function check(){
 console.log(await p.locator('#detail h1').innerText(),await p.locator('.pin:visible').count())
 for(const role of ['origin','insertion'])assert(await p.locator('.pin.'+role+':visible').count()>0)
}
await snap('start');await check()
async function demo(name){
 await p.click('#play')
 await p.waitForFunction(()=>+document.querySelector('#timeline').value>1)
 await p.click('#play')
 await p.locator('#timeline').press('End')
 await snap('demo-'+name)
 await p.click('#stop')
}
await demo('hip')
await p.selectOption('#action','hipOut')
await p.waitForFunction(()=>+document.querySelector('#timeline').value>5)
await p.click('#reset')
assert.equal(await p.locator('#demo').isVisible(),false)
await p.click('#play')
await p.waitForFunction(()=>+document.querySelector('#timeline').value>10)
await p.click('#layers button:nth-of-type(2)')
assert.equal(await p.locator('#demo').isVisible(),false)
await p.click('#reset')
async function guide(tab,method,filename){
 await p.click('.tabs [title="'+tab+'"]')
 await p.locator('.showGuide').nth(method).click()
 await p.waitForFunction(()=>+document.querySelector('#timeline').value>5)
 await p.click('#play')
 await p.locator('#timeline').press('End')
 assert(await p.locator('#cue').isVisible())
 await snap(filename)
 await p.click('#stop')
 assert(await p.locator('#sites').isVisible())
}
await guide('Strengthen',0,'bridge')
await guide('Strengthen',1,'rise')
await guide('Strengthen',2,'backLift')
await guide('Stretch',0,'knee-hug')
await guide('Stretch',1,'cross')
await guide('Stretch',2,'hinge')
await guide('Massage',0,'glide')
await guide('Massage',1,'circle')
await guide('Massage',2,'hold')
await p.click('[title="Stretch"]');await snap('stretch')
await p.click('[title="Massage"]');await snap('massage')
await p.click('.tabs button:first-child')
await p.selectOption('#region','Lower back & hips');await snap('hip')
await p.click('[title="Isolate"]');await snap('iso')
await p.click('.site.origin');await snap('origin')
await p.click('#sites');assert.equal(await p.locator('.pin:visible').count(),0)
await p.click('.site.insertion');await snap('insertion')
await p.click('#reset')
await p.mouse.click(420,235);await check()
await p.click('[title=Anterior]');await snap('front')
for(const name of ['Pectoralis major','Gastrocnemius · medial head','Biceps brachii · long head','Piriformis','Lumbar multifidus','Temporalis','Extensor hallucis brevis','Semitendinosus']){
 await p.fill('#index input',name)
 await p.click('#list button');await check();await snap(name.split(' ')[0]);await demo(name.split(' ')[0])
}
await p.click('#reset')
await p.click('[title="Hide selected structure"]')
await p.click('[title="Restore hidden structures"]')
await p.click('#layers button:nth-of-type(2)');await snap('mid')
await p.click('#layers button:nth-of-type(3)');await snap('deep')
await p.click('#layers button:nth-of-type(4)');await snap('bones')
await p.click('#reset')
await p.mouse.move(550,360);await p.mouse.down();await p.mouse.move(650,380,{steps:6});await p.mouse.up()
if(await p.locator('#views .on').count())throw Error('rotation')
await p.click('#plus');await p.click('#fit')
await p.click('#reset');await p.setViewportSize({width:390,height:844});await snap('phone')
await demo('mobile');await guide('Massage',0,'mobile-contact');await guide('Stretch',0,'mobile-stretch')
await guide('Strengthen',0,'mobile-bridge')
await p.setViewportSize({width:320,height:700})
assert(await p.locator('.tabs').evaluate(el=>el.scrollWidth<=el.clientWidth))
await p.setViewportSize({width:390,height:844})
const total=await p.locator('#list button').count()
assert.equal(total,146)
for(let id=0;id<total;id++){
 const ok=await p.evaluate(id=>{
 const row=document.querySelectorAll('#list button')[id]
 row.click()
 for(const tab of ['Stretch','Massage','Strengthen']){
  document.querySelector('.tabs [title="'+tab+'"]').click()
  if(tab==='Strengthen'&&document.querySelectorAll('#care .showGuide').length!==(id>=113&&id<=128?0:3))return false
  if(!document.querySelector('#care .advice')?.textContent.trim())return false
 }
 document.querySelector('.tabs button').click()
 return document.querySelector('#detail h1').textContent===row.textContent &&
 ['origin','insertion'].every(role=>document.querySelector('.pin.'+role+':not([hidden])'))
 },id)
 assert(ok,'Missing markers on entry '+id)
}
console.log(total,'entries selected and checked')
assert.deepEqual(errors,[])
}finally{await b.close()}
