import {createRig} from './rig.js'
import {bodyGuide} from './stretches.js'

// Poses use the atlas's anatomical left side. bodyGuide mirrors the chain.
const side=[1,.22,.12],front=[.28,-1,.15],back=[.4,1,.12]
const whole=[0,0,.86,1.9],upper=[0,-.14,1.26,1.1],legs=[0,0,.57,1.35]
const poses={
 bridge:t=>({body:[-90-27*t],arm:[32*t],otherArm:[32*t],neck:[25*t],bridge:true,view:side,frame:[0,.11,1.02,1.67]}),
 rise:t=>squat(1-t,82),
 squat:t=>squat(t,39),
 hinge:t=>({spine:[37*t],hip:[-9*t],otherHip:[-9*t],knee:12*t,otherKnee:12*t,ankle:-3*t,otherAnkle:-3*t,anchor:'heel',arm:[-37*t],otherArm:[-37*t],view:side,frame:whole}),
 backLift:t=>({hip:[14*t],otherArm:[-60],view:side,frame:legs}),
 sideLift:t=>({hip:[0,-23*t],otherArm:[-52],view:back,frame:legs}),
 lyingLift:t=>({body:[0,-90],hip:[0,-24*t],otherKnee:38,view:front,frame:[0,0,.86,1.82]}),
 clam:t=>({body:[0,-90],hip:[-36,-24*t,32*t],otherHip:[-36],knee:65,otherKnee:65,view:[.24,-1,.53],frame:[0,-.1,.85,1.76]}),
 lowerLift:t=>({body:[0,90],hip:[0,15*t],otherHip:[-52],otherKnee:76,view:[0,-1,.35],frame:[0,0,.86,1.82]}),
 march:t=>({hip:[-55*t],knee:53*t,otherArm:[-60],view:side,frame:legs}),
 outHip:t=>hipTurn(16*t),
 inHip:t=>hipTurn(-22*t),
 sideTurn:t=>({body:[0,-90],elbow:90,arm:[0,0,-27+44*t],view:[0,-1,.5],frame:[0,-.03,1,1.55]}),
 seatedMarch:t=>({hip:[-85-19*t],otherHip:[-85],knee:86,otherKnee:86,view:side,frame:[0,-.25,.86,1.35]}),
 kneeLift:t=>({hip:[-87],otherHip:[-87],knee:88-81*t,otherKnee:88,view:side,frame:[0,-.4,.7,1.34]}),
 curl:t=>({knee:76*t,otherArm:[-54],view:side,frame:legs}),
 legRaise:t=>({body:[-90],hip:[-27*t],otherHip:[-48],otherKnee:95,view:[1,.1,.31],frame:[0,0,.86,1.88]}),
 heelSlide:t=>({body:[-90],hip:[-47+40*t],knee:94-80*t,ankle:-47+40*t,otherHip:[-47],otherKnee:94,otherAnkle:-47,view:[1,.16,.38],frame:[0,0,.86,1.88]}),
 supineMarch:t=>({body:[-90],hip:[-47-32*t],knee:94,otherHip:[-47],otherKnee:94,view:[1,.2,.36],frame:[0,0,.86,1.88]}),
 crunch:t=>({body:[-90],hip:[-47],otherHip:[-47],knee:94,otherKnee:94,spine:[14*t],neck:[5*t],arm:[-20],otherArm:[-20],view:side,frame:[0,0,.86,1.89]}),
 calf:t=>({ankle:19*t,otherAnkle:19*t,anchor:'toes',view:side,frame:[0,0,.29,.73]}),
 bentCalf:t=>({hip:[-12],otherHip:[-12],knee:24,otherKnee:24,ankle:-12+18*t,otherAnkle:-12+18*t,anchor:'toes',view:side,frame:[0,0,.38,.93]}),
 seatedCalf:t=>({hip:[-88],otherHip:[-88],knee:88,otherKnee:88,ankle:18*t,otherAnkle:18*t,anchor:'toes',view:side,frame:[0,.13,.47,1.15]}),
 row:t=>({arm:[-60+74*t],otherArm:[-60+74*t],elbow:14+85*t,otherElbow:14+85*t,reach:1-2*t,view:[1,.58,.22],frame:upper}),
 wallPress:t=>({arm:[-51-35*t],otherArm:[-51-35*t],elbow:78-73*t,otherElbow:78-73*t,spine:[14-12*t],reach:t,view:side,frame:[0,-.22,1.2,1.33]}),
 pushPlus:t=>({arm:[-80],otherArm:[-80],reach:t,view:[.85,1,.53],frame:upper}),
 outward:t=>({arm:[0,0,36*t],elbow:90,view:front,frame:upper}),
 inward:t=>({arm:[0,0,16-39*t],elbow:90,view:front,frame:upper}),
 lateral:t=>({arm:[-18*t,-60*t],otherArm:[-18*t,-60*t],view:front,frame:[0,0,1.26,1.76]}),
 squeeze:t=>({elbow:90,otherElbow:90,reach:-t,view:back,frame:upper}),
 pressDown:t=>({elbow:84-80*t,view:side,frame:upper}),
 curlUp:t=>({elbow:102*t,view:[1,-.51,.1],frame:upper}),
 nod:t=>({body:[-90],neck:[6*t],view:side,frame:[0,.62,.88,.46]}),
 chin:t=>({neck:[5*t],spine:[-3*t],view:side,frame:[0,0,1.48,.56]})
}
function hipTurn(angle){
 return {hip:[-88,0,angle],otherHip:[-88],knee:88,otherKnee:88,view:front,frame:[0,-.25,.66,1.4]}
}
function squat(t,angle){
 const hip=-angle*t,knee=(angle+12)*t,ankle=-12*t
 return {hip:[hip],otherHip:[hip],knee,otherKnee:knee,ankle,otherAnkle:ankle,anchor:'heel',arm:[-58],otherArm:[-58],spine:[24*t],view:[1,-.32,.11],frame:whole}
}

const exercises={}
function define(id,label,description,clip=id,from=0,to=1){
 exercises[id]={label,description,clip,from,to}
}
define('bridge','Glute bridge','Lie on your back with knees bent and feet flat. Push through both feet and lift the hips. Stop before the lower back arches, then lower slowly.')
define('rise','Sit to stand','Use a firm chair against a wall. Lean forward from the hips, stand through both feet and sit back down with control.')
define('backLift','Supported hip extension','Hold a counter. Keep the knee long and move the leg slightly behind you. Keep the pelvis still and return without swinging.')
define('squat','Supported mini squat','Hold a stable support. Sit the hips back a little, knees tracking over the toes. Keep the heels down and stand tall.')
define('hinge','Hip hinge','Soften both knees and send the hips back. Keep your spine long and push through the floor to stand upright.')
define('sideLift','Standing side lift','Hold a counter and lift the leg sideways with toes pointing forward. Keep your belt line level as you lower.')
define('lyingLift','Side-lying leg raise','Lie on the opposite side with the lower knee bent. Lift the straight top leg without rolling the pelvis back. Lower slowly.')
define('clam','Clamshell','Lie on the other side with knees bent. Keep heels together, lift the top knee a little and lower. Keep the pelvis stacked.')
define('outHip','Seated outward rotation','Sit tall with knees bent. Keep the selected knee still and draw its foot inward against very light hand resistance at the inside of the ankle. Return slowly.')
define('inHip','Seated inward rotation','Sit with knees bent. Keep the thigh still and move the foot outward against gentle hand resistance on the outside of the ankle. Return slowly.')
define('lowerLift','Inner thigh lift','Lie on the selected side. Bend the upper leg and plant that foot in front. Lift the lower straight leg slightly, then lower without rolling.')
define('drawIn','Standing hip adduction','Hold a counter. Start with the selected leg slightly out to the side. Draw it back to centre against a light band anchored securely to that side.','hipAd',.28,1)
define('march','Supported march','Hold a counter and lift one knee toward waist height. Pause without leaning back. Lower quietly.')
define('seatedMarch','Seated knee lift','Sit tall on a firm chair. Lift one knee a few centimetres without rocking your trunk. Pause and lower the foot.')
define('legRaise','Straight leg raise','Lie on your back with the other knee bent. Tighten the selected thigh, lift the straight leg just off the floor and lower slowly.')
define('kneeLift','Seated knee extension','Sit tall with the thigh supported. Straighten the knee without snapping it back. Pause and lower slowly.')
define('curl','Standing hamstring curl','Hold a counter and bend the knee, drawing the heel toward your seat. Keep both thighs aligned. Lower slowly.')
define('heelSlide','Braced heel slide','Lie on your back with knees bent. Gently firm the abdomen and slide one heel away. Keep the pelvis steady as you bring it back.')
define('supineMarch','Supine march','Lie on your back with feet flat. Firm the abdomen gently and lift one bent knee. Lower without letting the hips tip.')
define('crunch','Small curl-up','Lie on your back with knees bent. Exhale and lift your shoulder blades slightly. Keep your neck relaxed and slowly lower.')
define('brace','Abdominal brace','Gently firm your midsection as if preparing for a cough. Keep breathing for one easy breath, then fully release.','brace',0,.6)
define('calf','Supported heel raise','Hold a counter, keep knees straight but soft and raise both heels. Keep weight even across the forefeet and lower to the floor.')
define('bentCalf','Bent-knee heel raise','Hold a stable surface. Bend knees slightly and keep them bent while lifting and lowering both heels. Keep ankles upright.')
define('seatedCalf','Seated heel raise','Sit with feet flat beneath the knees. Press the balls of both feet into the floor and raise the heels. Lower slowly.')
define('pointBand','Seated band press','Support the leg with a light band around the forefoot. Hold both ends securely. Point the foot away and resist the return.','point',0,.69)
define('toeRaise','Forefoot lift','Sit with both heels down. Lift the front of the foot toward the shin, pause and lower slowly.','lift',0,.73)
define('liftBand','Resisted ankle lift','With a light band securely anchored in front of the foot, pull the forefoot toward the shin. Keep the knee still and ease back.','lift',0,.83)
define('inversion','Resisted inward turn','Sit with the heel supported. Against a light band secured to the outer side, turn the sole slightly inward. Keep the thigh still.','invert',0,.6)
define('eversion','Resisted outward turn','Sit with the heel supported. Against a light band secured to the inner side, turn the sole slightly outward. Resist the return.','evert',0,.7)
define('eversionHold','Outward foot hold','Sit with the outer edge of the forefoot beside a folded towel against a wall. Press gently outward into it for one breath, then relax.','evert',0,.15)
define('toeCurl','Towel gather','Sit with the heel down on a smooth floor. Use the toes to draw a small towel toward the heel, then relax and spread them.','toeMiddle',0,.75)
define('toePress','Toe pad press','Sit with the foot supported. Press the pads of the smaller toes into a folded towel without lifting the heel. Hold briefly and release.','toeCurl',0,.34)
define('bigPress','Great toe press','Keep the heel and ball of the foot down. Press the great toe into a folded towel while the other toes stay relaxed. Release slowly.','bigBase',0,.33)
define('bigCurl','Great toe curl','Support the foot. Curl the tip of the great toe into a soft towel, then let it straighten slowly.','bigCurl',0,.55)
define('toeFan','Toe fan','Sit with the foot flat. Spread the toes apart without curling them. Hold the wider position briefly and relax.','toeSpread')
define('bigFan','Great toe spread','Keep the foot supported and draw the great toe away from the second toe. Pause and release without rolling the foot.','bigWide')
define('littleFan','Little toe spread','Keep the forefoot down. Move the smallest toe away from its neighbour, pause and release.','smallWide')
define('toePinch','Toe squeeze','While seated, gently squeeze a small piece of soft cloth between adjacent toes. Keep the heel down and release.','toeClose')
define('bigPinch','Great toe squeeze','Place folded cloth between the first two toes. Gently squeeze them together, then release without curling.','bigClose')
define('toeLift','Lesser toe lift','Keep the great toe and heel down. Lift the smaller toes, hold briefly and lower without rolling the foot.','toeUp',0,.68)
define('bigLift','Great toe lift','Keep the four smaller toes down. Lift the great toe, pause and lower slowly.','bigUp',0,.64)
define('row','Light band row','Secure a light band in front at chest height. Draw elbows back near the ribs, then extend the arms slowly. Keep shoulders low.')
define('squeeze','Shoulder blade squeeze','Sit tall with elbows bent. Gently draw the shoulder blades together without shrugging. Pause, then let them slide apart.')
define('pullDown','Straight-arm pull','Hold a very light band securely anchored in front. Start with the arm forward and draw it back to your side with a soft elbow.','armFlex',1,0)
define('shrug','Controlled shrug','Let the arms hang. Lift both shoulders toward the ears without rolling them or moving the head. Lower slowly.','shrug',0,.7)
define('lower','Shoulder blade depression','With hands on firm chair arms, press gently down so your shoulders move away from your ears. Keep your weight on the seat and release.','lower',.5,1)
define('wallPress','Wall push-up','Face a wall, hands at chest height. Keep the body straight as you bend both elbows. Press the wall away to return.')
define('pushPlus','Wall push-up plus','Stand with hands on a wall and elbows straight. Press the wall away so the shoulder blades slide apart. Ease back without bending the elbows.')
define('punch','Forward band reach','Hold a light band anchored behind you. Reach forward at chest height, allowing the shoulder blade to glide around the ribs. Return slowly.','reach',0,.85)
define('lateral','Angled arm raise','With thumbs up, raise both arms out and slightly forward below shoulder height. Keep the neck relaxed as you lower.')
define('frontRaise','Front raise','With a soft elbow and thumb up, lift the arm forward without shrugging. Pause below shoulder height and lower slowly.','armFlex')
define('outward','Band external rotation','Keep the bent elbow close to the ribs. Turn the forearm away from your belly against a light band anchored across your body. Ease back.')
define('inward','Band internal rotation','Keep the elbow bent at your side. Pull the forearm toward the belly against a light band secured on that side. Return slowly.')
define('sideTurn','Side-lying outward rotation','Lie on the opposite side with the upper elbow bent at a right angle. Keep it tucked as you lift the forearm away from the belly and lower.')
define('armIn','Band pull to side','With a light band secured to the side, start with the arm slightly away from the trunk. Pull to your side and control the return.','armAd',.25,1)
define('curlUp','Biceps curl','Keep the elbow at your side and palm up. Curl a light object toward the shoulder, then lower without swinging.')
define('hammer','Neutral-grip curl','With the thumb pointing up, bend the elbow against a light weight. Keep the wrist straight and lower slowly.','elbowFlex')
define('slowCurl','Slow curl lowering','Help the selected arm lift a light object with the other hand. Lower with the selected arm alone, taking a few seconds.','elbowFlex',1,0)
define('pressDown','Band press-down','With a light band securely anchored above, keep the elbow tucked. Straighten the arm without locking the elbow. Bend it slowly.')
define('resistElbow','Self-resisted extension','With the elbow bent, use the opposite hand to give light resistance at the wrist as you straighten the elbow. Release gradually.','elbowExt')
define('palmUp','Resisted palm-up turn','Rest the elbow at your side, bent to a right angle. Use the opposite hand to resist as you turn the palm upward. Return gently.','palmUp')
define('palmDown','Resisted palm-down turn','Bend the elbow to a right angle. Use the other hand to resist gently as you turn the palm down. Ease back.','palmDown')
define('liftWrist','Wrist extension','Support the forearm palm down with the hand over an edge. Lift the back of the hand against gravity and lower slowly.','wristExt',0,.65)
define('bendWrist','Wrist curl','Rest your forearm palm up, hand over an edge. Curl the hand up with a light object, then lower slowly.','wristFlex',0,.68)
define('radial','Thumb-side wrist lift','Support the forearm with the thumb up. Lift the thumb side of the hand toward the forearm against gravity, then lower.','radial')
define('ulnar','Little-finger pull','Rest the forearm palm down. Use the opposite hand for light resistance as you draw the wrist toward the little finger side.','ulnar')
define('grip','Soft towel grip','Rest the forearm on a table. Curl the fingers around a small rolled towel, squeeze lightly and release fully.','pip',0,.89)
define('tips','Fingertip press','Curve the fingertips into soft exercise putty. Press the finger ends in gently and release. Keep the wrist straight.','dip',0,.65)
define('fan','Finger spread','Place a loose therapy loop around the fingers. Gently spread them against the loop and return without snapping.','spread',0,.8)
define('extend','Finger lift','Rest the palm on a table. Lift the fingers against gravity, pause and lower slowly. Keep the wrist down.','fingersUp',.7,1)
define('table','Knuckle press','Keeping the fingers long, bend the knuckles against a soft sponge held by your other hand. Return with control.','tabletop',0,.78)
define('thumbPad','Thumb opposition','Pinch a small ball of soft putty between the thumb pad and each fingertip in turn. Relax between presses.','oppose',0,.8)
define('thumbOut','Thumb opening','With the hand supported, press the thumb away from the index finger against a loose therapy loop. Ease back slowly.','thumbWide',0,.73)
define('thumbUp','Thumb lift','Rest the hand on its little-finger edge. Lift the thumb away from the plane of the palm against light fingertip resistance.','thumbLift',0,.7)
define('thumbBack','Thumb straightening','Rest the hand palm down. Straighten and lift the thumb gently against gravity. Lower slowly.','thumbBack')
define('thumbBend','Thumb press','Press the thumb into soft putty by bending the thumb knuckle slightly. Relax the wrist and release.','thumbBend',0,.63)
define('keyPinch','Side pinch','Press a folded cloth gently between the thumb and side of the index finger. Keep the wrist straight and release.','thumbClose')
define('pinky','Little finger spread','Slide the little finger away from the ring finger against light resistance from your other hand. Return slowly.','littleWide',0,.8)
define('cup','Palm cup','Bring the little-finger side of the palm toward the thumb around a soft sponge. Hold briefly and relax.','cup')
define('nod','Supported nod','Lie on your back with head supported. Make a tiny yes motion, keeping the back of the head down. Hold for a breath and relax.')
define('chin','Upright chin control','Sit tall, eyes level. Gently draw your chin back to lengthen the back of your neck. Pause without tipping the head down, then release.')
define('neckSide','Side hold','Sit upright. Rest a palm just above the ear. Press very lightly into it for one breath without letting the head tilt. Release.','neckBend',0,.04)
define('neckBack','Back-of-head hold','Rest the back of your head against a folded towel on a wall. Press back very lightly for a breath without tipping the chin. Relax.','neckExt',.02,.07)

// Entry IDs follow the anatomical data. Exercise groups describe shared
// loading patterns, including stabilisers and structures that transmit force.
const groups=[]
function assign(ids,keys,note=''){
 const list=keys.split(' ').map(id=>exercises[id])
 if(new Set(list).size!==3||list.includes(undefined))throw Error('Invalid exercises: '+keys)
 for(const id of ids){
  if(groups[id])throw Error('Duplicate exercise group '+id)
  groups[id]={list,note}
 }
}
assign([0],'bridge rise backLift')
assign([1,2],'lyingLift sideLift clam')
assign([3,4,5,6,7,22],'clam outHip bridge','These exercises train the hip rotators and nearby stabilisers together.')
assign([8],'sideLift march inHip')
assign([9,11,12],'curl bridge hinge')
assign([10],'curl squat rise','The short head acts at the knee. Squats and chair rises train knee control with other muscles.')
assign([13],'lowerLift drawIn hinge')
assign([14],'drawIn lowerLift curl')
assign([15,16,17],'kneeLift rise squat')
assign([18],'kneeLift legRaise rise')
assign([19],'march clam curl')
assign([20,21,82],'lowerLift drawIn seatedMarch')
assign([23,24],'seatedMarch march legRaise')
assign([25,26,27,28,40,41,141,142],'bridge hinge supineMarch','These drills work the back and trunk stabilisers together. Keep the spine steady.')
assign([29,46],'row pullDown armIn')
assign([30,31,52],'brace heelSlide supineMarch')
assign([32],'sideLift bridge rise','The iliotibial tract is fascia. These movements train the hip muscles that tension it.')
assign([33],'crunch heelSlide supineMarch')
assign([34],'row shrug squeeze')
assign([35,36],'squeeze row pullDown')
assign([37],'shrug squeeze row','These are shoulder-girdle exercises. Avoid adding weight or pulling on the neck.')
assign([38,39],'supineMarch heelSlide row','These are general trunk and shoulder exercises. The role of this rib muscle is uncertain, so no isolated strengthening effect is assumed.')
assign([42],'lateral frontRaise row')
assign([43],'lateral outward row','These exercises train shoulder elevation and the surrounding rotator cuff.')
assign([44,45],'outward sideTurn row')
assign([47],'inward armIn wallPress')
assign([48],'wallPress armIn inward')
assign([49,50],'pushPlus punch wallPress')
assign([51],'lower pushPlus wallPress','These exercises train shoulder-girdle control around the clavicle.')
assign([53,54],'curlUp hammer palmUp')
assign([55,61],'hammer curlUp slowCurl')
assign([56],'frontRaise armIn inward')
assign([57,58,59,60],'pressDown resistElbow wallPress')
assign([62,63],'palmDown grip bendWrist','Start with the palm-down turn. Grip and wrist exercises support forearm control.')
assign([64],'palmUp curlUp hammer')
assign([65],'bendWrist radial grip')
assign([66],'bendWrist ulnar grip')
assign([67,68],'grip tips table')
assign([69,132],'thumbBend thumbPad keyPinch')
assign([70,71],'liftWrist radial grip')
assign([72],'liftWrist ulnar grip')
assign([73,74,130],'extend liftWrist fan')
assign([75,76,77],'thumbBack thumbOut thumbUp')
assign([78,79],'thumbUp thumbPad thumbOut')
assign([80,81,131],'pinky cup grip')
assign([83,84,86],'calf bentCalf curl')
assign([85],'seatedCalf bentCalf calf')
assign([87],'squat curl rise','These movements develop knee control with the surrounding muscles. Keep the knee aligned and avoid twisting it.')
assign([88],'inversion pointBand calf')
assign([89],'toeCurl toePress pointBand')
assign([90],'bigCurl bigPress pointBand')
assign([91],'toeRaise liftBand inversion')
assign([92],'toeLift toeRaise liftBand')
assign([93],'bigLift toeRaise liftBand')
assign([94,95],'eversion eversionHold calf')
assign([96],'eversion toeRaise liftBand')
assign([97],'bigFan bigPress toeFan')
assign([98,137],'littleFan toePress toeCurl')
assign([99,100],'toeCurl toePress toeFan')
assign([101],'toeLift toeRaise toeFan')
assign([102],'bigLift toeRaise toeFan')
const neckNote='Gentle neck control only. Keep the head supported for holds. Never press on the throat or side of the neck. Stop for headache, dizziness or arm symptoms.'
assign([103,110,111,112],'nod chin neckSide',neckNote)
assign([104,105,106,107,108,109,143,144],'chin neckBack nod',neckNote)
assign([129],'bendWrist grip table')
assign([133],'keyPinch thumbPad cup')
assign([134],'fan table grip')
assign([135],'table grip tips')
assign([136],'bigPress bigCurl calf')
assign([138],'bigPinch bigPress toeCurl')
assign([139],'toePinch toePress toeCurl')
assign([140],'toeFan toeLift toePress')
assign([145],'seatedCalf calf bentCalf','The Achilles tendon transmits calf force. Use a level floor and get individual advice for tendon pain or a recent injury.')

function guidance(id){
 if(id>=113&&id<=115)return 'Swallowing and laryngeal exercises depend on a swallowing assessment. A speech and language therapist can select a safe programme. Avoid resisted throat movements on your own.'
 if(id>=116&&id<=119)return 'Jaw strengthening needs individual assessment. Avoid clenching or chewing against resistance. Ask a dentist or jaw physiotherapist about symptoms. The Stretch tab has gentle movement options.'
 if(id===122)return 'Do not apply resistance to the eyelids or eyeball. If eye closure is difficult, seek prompt clinical advice to protect the eye.'
 if(id>=120&&id<=128)return 'Facial retraining depends on the cause and pattern of weakness. A facial therapist can guide precise movements. Avoid forceful repetitions and resistance. Sudden facial weakness needs emergency assessment.'
 throw Error('No strength guidance for '+id)
}
export function strengthOptions(id){
 return groups[id]||{list:[],note:guidance(id)}
}
export function strengthHTML(id){
 const {list,note}=strengthOptions(id)
 if(!list.length)return '<div class="advice"><b>Individual guidance</b><p class="warning">'+note+'</p></div>'
 return '<div class="advice">'+(note?'<p class="warning">'+note+'</p>':'')+
 '<p>Choose one option. Start with a few slow, comfortable repetitions and light effort. Breathe normally. Stop for pain, dizziness or tingling.</p><ol>'+
 list.map(({label,description})=>'<li><b>'+label+'</b>'+description+'</li>').join('')+
 '</ol><small>These movements train a muscle group. For an injury, recent surgery or new weakness, get individual advice first.</small></div>'
}
export function strengthGuide(index,selected,parts,sites){
 const {clip,from,to}=groups[selected.k].list[index]
 const progress=t=>from+(to-from)*t
 if(poses[clip])return bodyGuide(t=>poses[clip](progress(t)),selected,parts)
 const rig=createRig(clip,selected,parts,sites)
 const pose=rig.pose
 rig.pose=t=>pose(progress(t))
 return rig
}
