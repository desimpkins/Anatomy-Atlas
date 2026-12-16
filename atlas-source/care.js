// Regional options for healthy adults. Neighbouring sites are named explicitly
// where the selected structure is deep, sensitive or not a contractile muscle.
const guides={}
function group(keys,area,avoid,...stretch){
 for(const key of keys.split(' '))guides[key]={area,avoid,stretch:[...stretch]}
}
group('glute','the fleshy upper outer buttock','Stay off the tailbone, sit bone and deep centre of the buttock.',
 'Knee hug|Lie on your back with the other knee bent. Hold behind the selected thigh and guide it toward your chest. Keep your pelvis heavy.',
 'Figure four|Rest the ankle across the opposite thigh above the knee. Draw the supporting thigh toward you without pushing the crossed knee.',
 'Chair hinge|Sit tall and rest the ankle on the opposite thigh. Tip forward from your hips until you feel the back of the hip.')
group('sideHip tfl band','the upper outer buttock below the pelvic rim','Stay off the bony side of the hip and the IT band. Skip crossed-leg positions if the outside of the hip is sore.',
 'Supported side reach|Hold a counter. Step the selected leg slightly behind the other and shift that hip out, keeping both feet grounded.',
 'Supine glide|Lie on your back. Slide the straight leg a little toward the midline without rolling your pelvis.',
 'Standing reach|Stand with feet close together. Reach the same arm overhead and incline away from that hip, keeping your weight even.')
group('rotator','the outer gluteal muscle over the hip','These rotators lie deep. Use surrounding tissue only. Avoid sustained pressure in the buttock, especially with leg tingling.',
 'Reclined cross|Lie on your back. Cross the ankle over the opposite thigh and bring the supporting thigh closer. Let the crossed hip relax.',
 'Diagonal hug|Hold behind the bent thigh and guide it gently toward the opposite shoulder. Stop before the pelvis rolls.',
 'Seated rotation|Sit with feet apart and knees bent. Keeping the thigh supported, move the foot slightly outward so the hip turns inward. Return slowly.')
group('ham','the relaxed back of the mid-thigh','Keep clear of the sit bone and the hollow behind the knee. Stop if you feel a pulling line into the calf.',
 'Towel support|Lie on your back. Loop a towel behind the thigh, lift it and gradually straighten the knee. Relax the ankle.',
 'Chair hinge|Sit near the front edge. Set one heel ahead with a soft knee and hinge forward with a long spine.',
 'Low step|Hold a rail, place the heel on a low step and tip the pelvis forward. Keep your hips facing the step.')
group('inner','the broad muscle on the middle inner thigh','Stay well below the groin and away from the knee. Use light contact only.',
 'Side shift|Stand wide with support. Bend the other knee and shift toward it while keeping the selected leg long.',
 'Butterfly|Sit on a cushion with soles together. Support both knees and let the thighs open without pressing down.',
 'Supported opening|Lie on your back with knees bent. Allow the selected knee to fall out onto a cushion while the pelvis stays level.')
group('quad','the front of the middle thigh','Stay away from the kneecap, groin and sore tendons.',
 'Standing heel draw|Hold a chair. Bend the knee and hold the ankle or use a strap. Keep knees close and gently tuck your pelvis.',
 'Side-lying bend|Lie on the other side. Bend the upper knee, support the ankle with a towel and bring the heel toward the seat.',
 'Prone bend|Lie face down with a strap around the ankle. Slowly bend the knee with the strap while keeping both hips down.')
group('flexor sart','the front of the mid-thigh as a nearby area','Use indirect contact only. Do not press into the abdomen, groin or front of the hip.',
 'Split stance|Hold a counter. Step the selected leg back, gently tuck your pelvis and shift forward without arching the back.',
 'Half kneel|Pad the selected knee on the floor. Squeeze that buttock lightly and move your hips forward a few centimetres.',
 'Side lying|Lie on the other side with the lower knee bent. Keep the pelvis still and glide the upper thigh slightly behind you.')
group('back deepBack','the broad muscles beside the spine where easily reached','Use surface contact only. Avoid the vertebrae, lower ribs and flanks. Deep spinal muscles cannot be isolated by hand.',
 'Chair curl|Sit with both feet flat. Rest your forearms on your thighs and gently round your back while exhaling.',
 'Cat stretch|On hands and knees, slowly tuck the pelvis and round the spine. Return to neutral without forcing an arch.',
 'Rock back|On hands and knees, slide the hips toward the heels while leaving the hands forward. Stop before the knees or hips pinch.')
group('flank oblique','the upper outer buttock as a nearby area','Do not dig into the waist, abdomen, ribs or kidney area. The contact is indirect.',
 'Seated side bend|Sit tall on both sit bones. Reach the selected arm overhead and lean gently away.',
 'Side reach on a table|Place both hands on a table. Step back, hinge slightly and walk the hands away from the selected side.',
 'Side lying|Lie on the opposite side with a small folded towel under the waist. Support the head and reach the upper arm overhead.')
group('abs',null,'Avoid self-massage into the abdomen. For general mobility, use easy breathing without straining or holding your breath.',
 'Upright lengthening|Stand tall, lift the breastbone a little and breathe into the lower ribs. Keep the pelvis neutral.',
 'Reclined reach|Lie on your back with knees bent and reach both arms overhead within comfort. Let the abdomen soften.',
 'Supported opening|Sit against a chair with a rolled towel behind the upper back. Open the chest a little as you inhale.')
group('lat','the fleshy back of the shoulder below the rear deltoid','Stay outside the armpit and clear of ribs and spine.',
 'Table hinge|Place hands on a table, step back and hinge until the chest drops between your arms.',
 'Wall slide|Slide the selected hand up a wall. Step back slightly and keep the ribs down.',
 'Angled reach|On hands and knees, walk the hands toward the opposite side and sit back a little.')
group('trap levator','the muscle on top of the shoulder midway between neck and shoulder tip','Keep all pressure away from the neck, collarbone and spine.',
 'Side tilt|Sit tall, relax the selected shoulder and gently tip the opposite ear toward the opposite shoulder.',
 'Look to the pocket|Turn slightly away from the selected side and nod toward the opposite front pocket. Do not pull the head.',
 'Shoulder drop|Rest both forearms on a table. Lengthen the back of the neck, breathe out and let the shoulders sink.')
group('blade','the soft upper back between the shoulder blade and spine, if reachable','Stay off the bony edges, spine and ribs. Skip massage if reaching makes you strain.',
 'Self hug|Cross the arms and reach around your shoulders. Let the shoulder blades slide apart.',
 'Forward reach|Clasp hands at chest height and reach forward while gently rounding the upper back.',
 'Table slide|Support the forearms on a towel and slide them forward. Breathe into the space between the shoulder blades.')
group('rib serratus',null,'Avoid pressing between or directly onto ribs. Gentle rib and shoulder mobility is a safer option.',
 'Side breathing|Sit tall with the arm supported overhead. Lean away a little and take slow breaths into the side ribs.',
 'Chair turn|Cross your arms loosely. Turn your chest a small distance to each side, keeping hips still.',
 'Chest opening|With elbows low, gently bring the shoulder blades toward each other and let the front ribs expand.')
group('delt cuff rearCuff','the fleshy back and outer part of the shoulder','Work on the surface only. Avoid the bony shoulder tip, armpit and front of the joint.',
 'Across the chest|Support the arm above the elbow and draw it across the chest, keeping the shoulder down.',
 'Supported slide|Place the forearm on a table and slide it diagonally toward the opposite side. Let the shoulder relax.',
 'Side reach|Lie on your back. Guide the arm across your body with the opposite hand supporting the upper arm. Stop before pinching.')
group('chest pecMinor frontCuff','the front of the upper arm as a nearby area','Do not dig under the collarbone or into the armpit, chest or breast tissue. Deep shoulder muscles are not directly accessible.',
 'Low doorway|Rest your forearm on a door frame below shoulder height. Take a small step forward without twisting your back.',
 'Reclined opening|Lie face up, elbows bent and supported on cushions beside you. Let the shoulders settle back.',
 'Supported outward turn|Keep the elbow tucked at your waist and bent. Slowly turn the forearm outward, stopping well before the shoulder catches.')
group('biceps','the middle of the front upper arm','Avoid the inner arm, elbow crease and armpit.',
 'Palm turn|With the arm beside you, straighten the elbow gently and turn the palm backward.',
 'Rear reach|Stand tall with elbow straight but unlocked. Reach the hand a little behind the hip without rolling the shoulder forward.',
 'Low wall turn|Place the palm lightly on a wall behind you at hip height. Turn away a few degrees with a soft elbow.')
group('triceps','the fleshy back of the middle upper arm','Avoid the elbow point, inner elbow and armpit.',
 'Overhead bend|Reach up and bend the elbow so the hand moves toward the upper back. Support the arm above the elbow.',
 'Table bend|Pad the elbows on a table. Put palms together, bend the elbows and gently hinge backward.',
 'Reclined bend|Lie face up. Point the upper arm toward the ceiling and lower the hand toward the same shoulder.')
group('forearm','the broad middle forearm','Avoid the inner elbow, wrist crease and bony edges. Use active motion without twisting by hand.',
 'Palm up|Tuck the bent elbow at your side. Slowly turn the palm toward the ceiling and return.',
 'Palm down|Support the forearm on a towel and roll it toward palm down, keeping the upper arm still.',
 'Long arm|Gently straighten the elbow with the thumb up. Rotate the forearm a little each way without locking the elbow.')
group('wristFlex','the fleshy palm side of the upper forearm','Stay away from the wrist crease, tendons and elbow hollow.',
 'Open palm|With elbow soft and palm up, use the other hand to gently tip the palm and fingers downward.',
 'Prayer stretch|Place palms together in front of your chest. Slowly lower the hands until the forearms feel a mild pull.',
 'Table lean|Rest palms on a table with fingers forward. Shift forward slightly while keeping weight mostly on the feet.')
group('wristExt','the fleshy back of the forearm','Avoid the wrist bones, tendons and elbow point.',
 'Wrist drop|Extend the arm with palm down. Let the hand bend toward the floor and lightly guide the back of the hand toward you.',
 'Loose fist|Support the forearm palm down at the table edge. Make a relaxed fist and slowly curl the wrist down.',
 'Thumb-side glide|With the elbow bent and thumb relaxed, gently flex the wrist and tilt it slightly toward the little finger. Release if the thumb hurts.')
group('thumb palm','the padded muscle at the base of the thumb or little finger','Avoid knuckles, wrist crease and sore tendons. Do not lever fingers backward.',
 'Open fan|Rest the forearm and slowly spread fingers and thumb, then relax.',
 'Flat hand|Rest the palm on a table. Lengthen the fingers along the surface without bearing weight.',
 'Thumb sweep|Move the thumb pad gently toward the little finger, then open the hand into a wide C shape.')
group('calf soleus deepCalf achilles','the soft middle calf while seated with the leg supported','Use light, broad contact only. Avoid the Achilles tendon, veins and back of the knee. Never massage an unusually swollen, hot or painful calf.',
 'Straight-knee wall lean|Put the selected foot behind you, toes ahead and heel down. Bend the front knee until the upper calf lengthens.',
 'Bent-knee wall lean|Bring the back foot closer. Keep the heel down and gently bend that knee toward the wall to bias the soleus.',
 'Seated towel|Sit with a towel around the ball of the foot. Gently bring the toes toward the shin, keeping a soft knee.')
group('knee',null,'Do not press behind the knee. The popliteus lies beneath important nerves and blood vessels. Use comfortable knee movement instead.',
 'Heel slide|Lie face up and slide the heel toward the seat and back without twisting the knee.',
 'Chair extension|Sit tall. Slowly straighten the knee to a comfortable limit and lower the foot.',
 'Supported straightening|Rest the heel on a low stool with the knee relaxed. Let the leg lengthen without pushing down.')
group('shin lateralLeg','the soft outer front of the mid-shin','Keep clear of the shin bone, fibular head below the outer knee and ankle bones.',
 'Seated point|Sit with the foot free of the floor. Slowly point the toes away and release.',
 'Toe tuck|While seated, bring the foot slightly behind you. Rest the tops of the toes lightly on a soft mat without loading them.',
 'Ankle arc|With the leg supported, gently point your foot and trace small arcs from side to side.')
group('sole','the padded arch of the sole','Stay off the heel bone, sore spots and toe joints. Avoid massage if foot sensation is reduced.',
 'Toe extension|Sit and support the heel. Gently lift the toes together toward the shin until the arch lengthens.',
 'Heel raise|Seated with the ball of the foot on the floor, slowly lift your heel while keeping toes long.',
 'Toe spread|Keep the foot flat. Spread the toes without curling them and relax slowly.')
group('topFoot',null,'The top of the foot has thin tissue over tendons, bones and vessels. Avoid focused pressure here.',
 'Toe curl|Sit with the heel down and gently curl the toes. Slowly uncurl.',
 'Ankle point|Support the leg and point the foot away while relaxing the toes.',
 'Toe glide|Rest the foot flat on a towel. Gently draw the fabric toward the arch with the toes, then release.')
group('neck neckBack subocc',null,'Use small, unforced movements. Avoid pressure on the throat, sides of the neck, spine or skull base. Stop if dizzy or if a headache develops.',
 'Small nod|Sit with head supported and make a small yes motion. Keep the jaw relaxed.',
 'Slow turn|Look a little to each side, keeping your chin level. Return to centre between turns.',
 'Gentle tilt|Keep shoulders relaxed and tip one ear slightly toward the shoulder, then return. Repeat on the other side without using your hands.')
group('jaw temple','the relaxed outer cheek over the jaw muscle','Use fingertip contact outside the mouth only. Avoid the jaw joint, eye and any painful or swollen area. Skip if the jaw locks.',
 'Rest position|Rest the tongue lightly on the palate, lips relaxed and teeth apart. Breathe quietly.',
 'Controlled opening|Keeping the tongue tip near the roof of the mouth, open a little without forcing or clicking. Close gently.',
 'Mirror check|Watch in a mirror as you slowly lower and raise the jaw a short distance in a straight line.')
group('face',null,'Use relaxed facial movement instead of pulling skin or pressing into the face.',
 'Rest|Let the jaw relax, soften the forehead and leave a little space between the teeth.',
 'Easy movement|Try a very small version of the displayed expression and let it go completely. Keep breathing normally.')
group('eye',null,'Do not massage the eye, eyelids or orbit. There is no recommended isolated self-stretch here.',
 'Rest|Close your eyes gently for a few normal breaths, without squeezing.')
group('throat',null,'Do not press on the throat or try to stretch swallowing muscles by hand. Seek a swallowing specialist for individual guidance.')
guides.temple.area='the flat temple muscle above the cheekbone, away from the eye'
guides.jaw.area='the relaxed cheek over the masseter, outside the mouth'
guides.soleus.stretch=[guides.soleus.stretch[1],guides.soleus.stretch[2],guides.soleus.stretch[0]]
guides.band.avoid='The IT tract is dense fascia. Use nearby hip muscles for gentle mobility and avoid rolling directly on the band or outer knee.'
guides.achilles.avoid='Work on the calf only. Avoid direct tendon friction or dropping the heel below a step. Skip stretching a painful or injured tendon without clinical advice.'
guides.glute.massage=[
 'Palm sweep|Lie on the other side with hips slightly bent. Use a flat hand to sweep over the fleshy buttock toward the outer hip. Lift off before the bony edge.',
 'Small circles|Stand supported with weight on the opposite foot. Make gentle circles with the pads of three fingers across the relaxed upper buttock.',
 'Broad compression|Lie on your side with a pillow between the knees. Set a flat palm on the outer buttock, apply gentle pressure for one breath and release completely.'
]
guides.ham.massage=[
 'Seated glide|Sit near the edge of a firm chair with your foot supported. Cup the muscle under mid-thigh and slowly slide your palm a short way toward the hip.',
 'Side-lying circles|Lie on the other side with both knees bent. Use flat finger pads to trace small circles over the back of the relaxed upper leg.',
 'Light compression|Sit with the knee bent and the thigh supported. Gently cup and release the middle of the muscle with an open hand. Avoid pinching.'
]
guides.sideHip.stretch[2]='Seated diagonal reach|Sit tall near the edge of a chair. Keeping the foot supported, guide the selected thigh slightly toward the opposite shoulder and release. Skip if the side of the hip feels compressed.'
guides.tfl.stretch[0]='Short stride|Stand with the selected leg slightly behind you and near the midline. Tuck the pelvis gently and shift forward until you feel a mild pull at the front outer hip.'
guides.soleus.stretch[2]='Seated shin glide|Sit with the foot flat beneath the knee. Slide the foot back a little and gently move the knee forward over the middle toes without lifting the heel.'
guides.shin.stretch[2]='Assisted point|Sit upright and cross the lower leg over the opposite thigh. Support the heel and use your other hand to gently guide the foot into a small point.'
guides.lateralLeg.stretch[1]='Supported inward turn|Sit with the foot off the floor. Keeping the knee still, turn the sole inward a small amount. Do not pull on the foot.'
guides.temple.massage=[
 'Small circles|Place two fingertips on the fleshy temple above the cheekbone. With teeth apart, make slow, tiny circles without pressing on a pulse.',
 'Short glide|Rest the jaw. Glide the fingertip pads lightly toward the hairline, lift and reposition.',
 'Relaxed contact|Lay the flat fingers lightly against the side of the head above the ear. Let the teeth separate as you exhale, then lift your fingers.'
]
guides.jaw.massage=[
 'Gentle circles|With teeth apart, place two finger pads over the fleshy cheek between the cheekbone and jaw angle. Make slow circles.',
 'Short glide|With the jaw loose, stroke the cheek lightly downward and lift off before the jaw edge.',
 'Relaxed contact|Rest flat fingers on the cheek muscle without squeezing the jaw. Take a quiet breath, then release.'
]
const caution='For healthy, uninjured areas. Stop for pain, tingling, numbness or dizziness.'
export function careHTML(key,massage){
 const {area,avoid,stretch}=guides[key]
 const indirect=['band','rotator','deepBack','deepCalf','flexor','frontCuff','pecMinor','achilles','jaw','subocc','neck','neckBack','rib','serratus','knee','abs','eye','face','throat'].includes(key)
 const jaw=['temple','jaw'].includes(key)
 let intro,options
 if(massage){
  intro=area?'Use very light pressure on '+area+'.':''
  options=!area?[]:guides[key].massage||[
   'Broad strokes|Support the area so it stays relaxed. Glide '+(key==='palm'||key==='thumb'?'two fingertips':'a relaxed palm')+' slowly along the soft tissue and lift off to return.',
   'Small circles|Use the flat pads of two or three fingers. Make a few small, slow circles, then move to the next comfortable spot.',
   'Gentle hold|Rest a broad, soft hand over the muscle for one easy breath. Release fully before moving slightly along it.'
  ]
 }else{
  intro=stretch.length?(indirect||jaw||key==='forearm'||key==='palm'||key==='thumb'?'These are regional mobility options. Move slowly through a comfortable range and return to rest.':'Warm up with easy movement. Choose one option. For a static stretch, hold mild tension for 15–20 seconds without bouncing. Breathe normally.'):''
  options=stretch
 }
 const warning=massage||!area||['band','achilles','jaw','temple','rotator','sideHip'].includes(key)?avoid:''
 const safe=massage&&area?'Avoid swollen, hot, red or injured areas. Seek urgent assessment for possible clot. Ask a clinician first after surgery, with bleeding risk or reduced sensation.':''
 return '<div class="advice">'+(intro?'<p>'+intro+'</p>':'')+(warning?'<p class="warning">'+warning+'</p>':'')+(safe?'<small>'+safe+'</small>':'')+'<ol>'+options.map(s=>{
  const [title,body]=s.split('|')
  return '<li><b>'+title+'</b> '+body+'</li>'
 }).join('')+'</ol><small>' +caution+'</small></div>'
}

export function methods(key,massage){
 const guide=guides[key]
 if(!massage)return guide.stretch.map(line=>line.split('|')[0])
 if(!guide.area)return []
 return guide.massage?.map(line=>line.split('|')[0])||['Broad strokes','Small circles','Gentle hold']
}
