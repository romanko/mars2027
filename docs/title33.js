const headlineFonts=Promise.all(['300 36px Manrope','300 36px Plex'].map(f=>document.fonts.load(f,'МАРС 2027')))
function type33(s,x,y,size,color=white,align='left',mono=false,max=1800){
 const original41=s;s=tr41(s)
 size=size>90?105:size>42?36:size>36?32:size
 c.font='300 '+size+'px '+(mono?'Plex':'Manrope')+',system-ui';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';c.lineWidth=size*.064;c.strokeStyle='#051423cf';if(s!==original41)max=Math.min(max,Math.max(115,c.measureText(original41).width*1.09));track41(original41,s,x,y,max);c.strokeText(s,x,y,max);c.fillText(s,x,y,max)
}
function cover33(final=false,t=2.9){
 c.save();c.drawImage(snow,0,0,1920,1080)
 glow(693,501,326,'#ffb46575');dot(693,501,41,'#fff2cd')
 poly([[128,807],[210,807],[20,923],[-198,937]],'#21365750')
 tr(198,445,.851,()=>ship(26,true))
 for(let j=0;j<6;j++){
  const x=265+j*81
  poly([[x,806],[x+78,806],[x+45,858],[x-40,858]],'#183960','#90c6ea',2)
  for(let g=1;g<5;g++)line([[x+g*15,806],[x-40+17*g,858]],'#5384b8',1.5)
  line([[x-20,832],[x+61,832]],'#5a93bb',1.5)
 }
 if(final)prints40()
 poly([[438,977],[561,976],[249,1080],[34,1080]],'#122b4544')
 oval(491,979,123,13,'#152e5555')
 let watch=final?0:step(t,0,.4)*(1-step(t,1.23,2.19))
 tr(491,681,1.81,()=>bot(0,0,0,1,1,0,0,final?1:step(t,1.7,2.22),false,{watch,pitch:watch}))
 const g=c.createLinearGradient(560,0,1040,0);g.addColorStop(0,'#06122000');g.addColorStop(.68,'#071425f7');g.addColorStop(1,'#071425')
 box(550,0,1370,1080,g)
 const x=941,orange='#ffb77e'
 if(logo.naturalWidth)c.drawImage(logo,x-8,40,154,154)
 type33('Команда Корольова',x+166,118,36,white)
 if(!final){
  type33('МАРС-2027',x-7,317,141,white,'left',false,897)
  type33('31.05.2027   →   01.11.2028',x,451,42,orange,'left',true)
  line([[x,524],[1819,524]],'#486175',2)
  ;['Посадити Starship на Марсі','до наступного стартового вікна'].forEach((v,j)=>type33(v,x,619+70*j,53,white,'left',false,898))
  ;['Випробувати обладнання на Марсі,','зберігаючи пріоритет місячної програми.'].forEach((v,j)=>type33(v,x,822+50*j,36,'#b6cbe0'))
 }else{
  const line39=(s,y,col,start)=>tr(0,0,1,()=>type33(s,550,y,34,col,'center',false,547),0,ease39(t,start,start+.53))
  line39('Маленький крок для Оптимуса ...',157,white,-.1)
  line39('Великий стрибок для Цивілізації ...',220,'#ffda91',.86)
  type33('МАРС-2027    /    ДО ГРУДНЯ 2028',x,245,35,orange,'left',true)
  line([[x,306],[1810,306]],'#486175',2)
  const lines=['Посадка Starship на лід кратера Корольова','Два супутники зв’язку на орбіті Марса','Сонячна електростанція на поверхні','Результати випробувань Оптимуса й обладнання','Дані для підготовки наступних експедицій']
  lines.forEach((v,j)=>{type33('0'+(j+1),x,373+96*j,26,orange,'left',true);type33(v,x+70,373+96*j,35,white,'left',false,823)})
  line([[x,831],[1810,831]],'#486175',2)
  type33('Кожен завершений етап наближає',x,881,31,'#bcd4e6')
  type33('Цивілізацію до мультипланетності ...',x,923,31,'#bcd4e6')
  type33('romanko.github.io/mars2027',x,1012,30,orange,'left',true)
 }
 c.restore()
}
function deploy33(v){
 type33('SL1   /   STARLINK V3',108,92,30,blue,'left',true)
 type33('Розгортання двох сонячних крил',108,174,55)
 const u=.22+.78*step(v,0,.87)
 twin34(960,495,3.05,u,-.11,.49,1)
 type33('Схема розгортання  ·  золотим позначено модуль далекого зв’язку',960,836,30,gray,'center')
}
let wordChanges=[],cueIndex=-1
try{wordChanges=JSON.parse(localStorage.wording34||'[]')}catch{}
const originalText33=c.fillText.bind(c),originalOutline33=c.strokeText.bind(c)
function replace33(v){const t=String(v).trim(),row=wordChanges[cueIndex];return row&&Object.hasOwn(row,t)?row[t]:v}
c.fillText=(v,...args)=>originalText33(replace33(v),...args)
c.strokeText=(v,...args)=>originalOutline33(replace33(v),...args)
