const menu=document.querySelector('#sel'),images=['ice-base','oases'].map(src=>{let im=new Image;im.src=src+'.webp';return im})
let steel36=5,windowGlass37=24
try{windowGlass37=Number(localStorage.getItem("glass37")??24)}catch{}
try{steel36=Number(localStorage.getItem('metal36')??5)}catch{}
let score=tracks['120'],subs=false,loaded=false
score.scenes.forEach(s=>menu.add(new Option(s.id+'  '+s.title,s.id)))

function draw(t){
 if(!loaded)return
 c.clearRect(0,0,1920,1080);c.fillStyle=dark;c.fillRect(0,0,1920,1080)
 time=t;bounds41.length=0
 const done=t>=690.699
 document.querySelector("#visit").hidden=!done
 if(done){cover33(true);tint37();return}
 let i=score.scenes.findLastIndex(q=>q.startFrame<=t*30+.002),s=score.scenes[i],n=i+1,arr=score.cues.filter(a=>a.part.startsWith(s.id)),v=t*24000
 let j=arr.findLastIndex(a=>a.startSample<=v),z=arr[j],p=cl((30*t-s.startFrame)/(s.endFrameExclusive-s.startFrame))
 cueIndex=score.cues.indexOf(z)
 let at=k=>arr[k]?arr[k].startSample/24000:s.endFrameExclusive/30
 let span=(a,b)=>cl((t-at(a))/(at(b)-at(a))),range=(a,b)=>mix(a,b,p)
 if(menu.value!==s.id)menu.value=s.id
 c.drawImage(sky,0,0)
 
 function art(k,title){let im=images[k],h=Math.min(780,1650*im.height/im.width),w=h*im.width/im.height;c.drawImage(im,960-w/2,70,w,h);if(!k)box(960-w/2,70+h*.19,w,h*.68,grad(0,70+h*.19,0,70+h*.87,"#fffdf7a8","#eef8ff58","#edf9ff13","#edf9ff00"));contrast38(120,760,1680,100);txt(title,960,818,41,white);glass37(120,760,1680,100)}
 function note(a,b){
  contrast38(70,466,732,174)
  txt(a,436,518,33,yellow);txt(b,436,586,27,white)
  glass37(70,466,732,174);target34('rem',141,586,32)
 }
 const bars=!(n===1&&j<2)&&!(n===19&&j===8)&&!(n===16&&(j===4||j===5))&&!(n===15&&j===9)
 c.save()
 if(bars)c.translate(0,72)
 targets34={};motion34={}
 if(n<=11)direct(n,j,at,span,p);else switch(n){
 case 12:{if(j<=0){deploy33(span(0,1));break}let d=t<at(5)+1.82?mix(convert(6.5,0),604,cl((t-at(1))/(at(5)+1.82-at(1)))):mix(604,B,cl((t-at(5)-1.82)/(at(8)-at(5)-1.82)))
 missionOrbit(9.99,d)
 if(j>=8)txt('На день посадки',1020,158,41,white,'left')
 txt('Земля',1020,316,32,blue,'left');fixedDate40(d,false,393);txt('Марс · сезонний еквівалент',1020,509,32,red,'left');fixedDate40(d,true,590);glass37(960,230,822,452);break}
 case 13:{
  if(j<6){
   const k=cl((t-at(5)+.86)/(at(6)-at(5)+.86)),u=10+3.99*k
   missionOrbit(u,mix(676,A,k))
   if(k>0)burnDetail(u)
   else{
    const gap=smooth(span(2,5))
    craft(1210,460,0,yellow,3)
    if(j<2)line([[1210,472],[1210,585]],white,3)
    sat(1210+428*gap,585-190*gap,-.2,2)
    txt('SL1',1210+428*gap,676-190*gap,32,yellow)
    txt(j<2?'Автономне живлення':'Проліт повз Марс',1390,225,44,white)
   }
  }else calendar(j===6?14+6*span(6,7):20+4*span(7,10))
  break
 }
 case 14:if(j<4)calendar(24+9*span(0,4));else bypass(span(4,7));break
 case 15:if(j<6){calendar(34+2.4*span(0,4));if(j>=4){type33('Висота   1,99 км',1240,209,42,white);type33('Швидкість   557 м/с',1240,282,42,blue);glass37(1180,140,610,219);target34('height',1207,208,16);target34('speed',1207,281,16)}}else{touchdown(28+4.85*span(6,8)+2.35*span(8,12));if(j>=11&&j<=15){type33(['Глибина занурення опор','Нахил корабля','Перевірка стійкості','Відхилення двигунів Raptor','Зміщення центра мас'][j-11],120,389,38,white)}if(j>=16)note('41 т  ·  посадкове гальмування','≈ 28 т  ·  до врахування розвороту й корекцій')}break
 case 16:if(j<3){touchdown(35,true);contrast38(1100,248,680,135);type33("1 сол ≈ 24 год 40 хв",1440,315,34,white,"center");glass37(1100,248,680,135);target34("sol",1202,314,14)}else if(j<9)surfaceShot(35+(j<4?2.35*span(3,4):j<6?2.35+.62*span(4,6):j===6?2.97+1.88*span(6,7):j===7?4.85+1.45*span(7,8):6.30+3.51*span(8,9)),j===4||j===5,t);else{
  surfaceShot(44.81,true)
  const captions=[
   ['Кратер Корольова','Близько 73° північної широти'],
   ['1 листопада 2028','Близько 20 годин світла'],
   ['Грудень 2028','Полярний день'],
   ['Полярний день','Сонце над горизонтом увесь сол'],
   ['Сонячна плівка  ·  100 м²','Оцінка виробітку за сол'],
   ['День посадки','≈ 30 кВт·год за сол на 100 м²'],
   ['Літнє сонцестояння','≈ 50 кВт·год за сол на 100 м²'],
   ['Випробування на льоду','Вимірюємо фактичний виробіток']]
  const [a,b]=captions[j-9]

  txt(a,1235,268,36,yellow);txt(b,1235,387,32,white);glass37(750,189,970,271);if(j>=13){type33("Полотно V3   /   4 × 100 м² з резервом",1235,556,28,aqua,"center");glass37(788,510,894,92)}
 }break
 case 17:fieldTest(Math.max(0,j),span(Math.max(0,j),Math.max(0,j)+1));break
 case 18:recap(Math.max(0,j),span(Math.max(0,j),Math.max(0,j)+1));break
 case 19:
  if(j<2)surfaceShot(38.9)
  else if(j<7)art(0,'Команда Корольова  ·  Льодова база  ·  2022')
  else if(j===7)art(1,'Команда Корольова  ·  Оазиси на Марсі  ·  2020')
  else cover33(true,t-at(8))
  break
 }
 if(!bars&&[1,15,16,19].includes(n))tint37()
 if(bars){
  c.save();c.globalAlpha=steel36/100
  box(0,0,1920,934,grad(0,0,1920,934,'#cadaee','#364454','#91aabc','#152237','#d4e5f9'))
  c.restore()
  if([2,15,16,17,19].includes(n))tint37()
  focus34(n,j,span)
 }
 c.restore()
 if(bars){
  box(0,0,1920,72,'#060f1b')
  c.drawImage(logo,43,8,55,55);type33('МАРС-2027',111,37,25,'#ffb77e','left',true)
  type33(s.id+'   /   '+s.title,1845,37,28,white,'right')
  box(0,1006,1920,74,'#060f1b')
  if(!subs||!z||(z.text.startsWith('[')&&cueIndex!==155)||v>=z.endSampleExclusive){
   type33(String(Math.floor(clock42(t,0)/60)).padStart(2,'0')+':'+String(Math.floor(clock42(t,0)%60)).padStart(2,'0'),1840,1044,29,blue,'right',true)
   for(let m=0;m<19;m++)box(70+85*m,1040,76,6,m<i?'#a16a51':m===i?'#ffb77e':'#27394c',3)
   box(70+85*i,1036,76*p,14,'#ffb77e',4)
  }
 }
 if(subs&&z&&v<z.endSampleExclusive&&(!z.text.startsWith('[')||cueIndex===155)){
 if(cueIndex!==155||clock42(t,0)>=audio42[current41].cues[154].start&&clock42(t,0)<audio42[current41].cues[154].end)caption41(cueIndex)
 }
}
function bypass(p){
 let e=[280,569],m=[1630,569],q=[1000+230*p,180];glow(960,569,200,'#ffb134bb');dot(960,569,78,yellow);dot(...e,53,blue);dot(...m,37,red);sat(...q,.2,1.6)
 line([e,q,m],green,3,[8,6]);for(let [a,b] of [[e,q],[q,m]]){let u=time%1;dot(mix(a[0],b[0],u),mix(a[1],b[1],u),7,white)}
 txt('Земля',280,674,33,white);txt('Марс',1630,674,33,white);txt('SL1',q[0],95,31,yellow);txt('Схема ретрансляції під час сонячного сполучення',960,786,38,white)
}
const audioReady=loadVoice42(current41)
let lock
async function keepAwake(){
 if(player.paused||document.hidden||lock||!navigator.wakeLock)return
 try{
  lock=await navigator.wakeLock.request('screen')
  lock.addEventListener('release',()=>{lock=null},{once:true})
  if(player.paused)lock.release()
 }catch{}
}
player.addEventListener('playing',keepAwake)
document.addEventListener('visibilitychange',keepAwake)
player.addEventListener('pause',()=>lock?.release())
function togglePlay(){if(player.paused)player.play();else player.pause()}
menu.onchange=()=>{player.currentTime=score.scenes[+menu.value-1].startFrame/30+.01;draw(player.currentTime)}
C.onclick=togglePlay
cc.onclick=()=>{subs=!subs;updateButtons41();draw(player.currentTime)}
fs.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.querySelector('main').requestFullscreen()
function changeScene(delta){menu.selectedIndex=Math.max(0,Math.min(18,menu.selectedIndex+delta));menu.onchange()}
document.querySelector('#prev').onclick=()=>changeScene(-1)
document.querySelector('#next').onclick=()=>changeScene(1)
document.onkeydown=e=>{if(e.repeat&&e.code==='Space')return
 if(e.target.matches('select,button,audio,summary,a'))return
 if(e.code==='Space'){e.preventDefault();togglePlay()}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();audioEl42.currentTime=Math.max(0,Math.min(audioEl42.duration,audioEl42.currentTime+(e.code==='ArrowRight'?5:-5)))}
}
player.onseeked=()=>draw(player.currentTime)
player.onpause=()=>draw(player.currentTime)
// Load immutable reference layers independently of the timing of the first canvas paint.
select41(current41)
pick41.onchange=()=>{
 loadVoice42(pick41.value);select41(pick41.value)
 const u=new URL(location.href);u.searchParams.set('lang',current41)
 try{history.replaceState(null,'',u)}catch{}
}
const layers39=Promise.all(['bg','sky','snow'].map(async name=>{
 const image=new Image();image.src='layer39-'+name+'.png';await image.decode()
 if(image.naturalWidth!==1920||image.naturalHeight!==1080)throw Error(name)
 return image
})).then(images=>{[,sky,snow]=images;orbit41()})
Promise.all([...patches40.map(p=>p.decode()),layers39,...crater38.map(i=>i.decode()),headlineFonts,logo.decode(),audioReady,ready,ladderPhoto.decode(),...images.map(i=>i.decode())]).then(()=>{loaded=true;draw(player.currentTime);let prior=-1
 function tick(){
  requestAnimationFrame(tick)
  const frame=Math.floor(player.currentTime*30)
  if(!player.paused&&frame!==prior){draw(player.currentTime);prior=frame}
 }
 player.addEventListener('timeupdate',()=>{if(!player.paused&&Math.abs(time-player.currentTime)>.16)draw(player.currentTime)})
 tick()})

const clipArgs=new URLSearchParams(location.search)
player.addEventListener('ended',()=>draw(690.7))
if(clipArgs.has('from')){
 let startAt=Number(clipArgs.get('from')),stopAt=Number(clipArgs.get('to')||690.7)
 let picking=false
 C.addEventListener("click",e=>{if(!picking)return;e.stopImmediatePropagation();let r=C.getBoundingClientRect(),scale=Math.min(r.width/1920,r.height/1080);picking=false;C.style.cursor="pointer";parent.postMessage({kind:"pick34",xy:[960+(e.clientX-r.left-r.width/2)/scale,468+(e.clientY-r.top-r.height/2)/scale,45]},"*")},true)
 let loop=clipArgs.has('loop'),manual=false,reviewTime=startAt
 active34=!clipArgs.has('off')
 updateButtons41()
 let lastTick=-1
 function startClip(){
  if(!loaded||!Number.isFinite(player.duration))return setTimeout(startClip,60)
  if(startAt>=690.699){player.pause();player.currentTime=690.7;draw(690.7);return}
  player.currentTime=startAt
  if(clipArgs.has('still')){player.pause();draw(startAt)}else player.play().catch(()=>draw(startAt))
  function boundary(){
   if(parent!==window&&lastTick!==player.currentTime){
    lastTick=player.currentTime
    parent.postMessage({kind:'position34',t:lastTick,idx:cueIndex,anchors:Object.keys(targets34).concat(Object.keys(motion34))},'*')
   }
   if(!player.paused&&player.currentTime>=stopAt&&stopAt<690.699){
    if(loop)player.currentTime=startAt
    else{player.pause();player.currentTime=Math.max(0,stopAt-.034)}
   }
   requestAnimationFrame(boundary)
  }
  boundary()
 }
 player.addEventListener('ended',()=>{if(loop){player.currentTime=startAt;player.play()}})
 player.addEventListener('play',()=>{manual=false;if(player.currentTime>=stopAt-.018||player.currentTime<startAt-.05)player.currentTime=startAt})
 window.addEventListener('message',e=>{
  if(e.source!==parent||!e.data||e.data.kind!=='control33')return
  if("guide35" in e.data){guide35=e.data.guide35;draw(player.currentTime);return}
  if(e.data.pick){player.pause();picking=true;C.style.cursor='crosshair';return}
  if(e.data.view40){[startAt,stopAt]=e.data.view40;player.pause();player.currentTime=startAt;draw(startAt);return}
  if(e.data.sample){[startAt,stopAt]=e.data.sample;player.currentTime=startAt;player.play();return}
  if('glass' in e.data){windowGlass37=e.data.glass;draw(player.currentTime);return}
  if('speed37' in e.data){player.playbackRate=e.data.speed37;return}
  if('metal' in e.data){steel36=e.data.metal;draw(player.currentTime);return}
  if('pointer' in e.data){toggleFocus34(e.data.pointer);return}
  if('edits' in e.data){custom34=e.data.edits;draw(player.currentTime);return}
  if('seek' in e.data){player.pause();manual=true;reviewTime=e.data.seek;player.currentTime=reviewTime;draw(reviewTime);return}
  if('loop' in e.data){loop=e.data.loop;return}
  if(e.data.step===1||e.data.step===-1){
   if(!manual)reviewTime=player.currentTime
   manual=true;player.pause()
   reviewTime=Math.min(690.7,Math.max(0,(Math.round(reviewTime*30)+e.data.step)/30))
   player.currentTime=reviewTime;draw(reviewTime)
   parent.postMessage({kind:'frame33',frame:Math.round(reviewTime*30)},'*')
  }
 })
 startClip()
}
