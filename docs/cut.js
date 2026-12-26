let elapsed=0
const edit=[[0,0],[8,0],[8.5,1.2],[10.5,4.35],[15,7.16],[21,7.16],[22,8],[23,9],[51,29],[55,32],[65,39],[71,43],[77,48],[85,53],[96,62],[102,68.23],[105,71],[113,76],[118.5,80],[121,82.04],[124,82.25],[125,83],[138,91],[150,91],[152,92],[164,101],[169,103.55],[180,108]]
function remap(t,inv=false){let a=+inv,b=1-a,i=1;while(i<edit.length-1&&edit[i][a]<t)i++
 const l=edit[i-1],r=edit[i];return mix(l[b],r[b],cl((t-l[a])/(r[a]-l[a]||1)))}
const chapters=[[0,'Mission objective'],[8,'Vehicle reuse'],[15,'Tanker requirements'],[22,'Ship configuration'],[34,'Starlinks and Optimus'],[51,'Mass budget'],[55,'518 days'],[65,'Approach burn'],[77,'Heat flux'],[85,'Relay deployment'],[96,'Second entry'],[102,'Korolev'],[109,'Mobility on ice'],[115,'Surface power'],[125,'30 days to learn'],[138,'Data comparison'],[150,'Second departure'],[164,'Second arrival'],[169,'Mission dates'],[174,'Test windows']]
chapters.forEach(ch=>ch[0]=movie(ch[0]))
chapters.splice(2,0,[11,'Artemis refueling tests'])
chapters.splice(chapters.findIndex(ch=>ch[0]===140),0,[137,'Mission data'])
const cues=[[4.8,288],[7.04,495],[15.1,355],[16.16,287],[18.48,423],[19.06,474],[19.64,533],[22.3,840],[28.5,735],[68.23,130],[79.65,554],[80.15,740],[91.01,540]].map(([s,h])=>[remap(s,true),h])
cues.push([remap(81.16,true)-.61,988],[2.4,784],[140.5,440],[164.6,554])

cues.forEach(q=>q[0]=movie(q[0]))
cues.push([11.6,330],[15.5,440],[21,554],[23.6,660],[137.1,440],[137.4,554],[137.7,660])
function baseCamp(){
 for(let i=0;i<36;i++){let x=365+i*36;trace(x,738+24*sin(i*.27)+7*(i%2),i%2?1:-1)}
 for(let j=0;j<3;j++)tr(1020+249*j,650,1,()=>{
 poly([[0,0],[211,0],[261,64],[-7,64]],'#152f56',blue,2)
 for(let i=1;i<9;i++)line([[i*23,0],[i*30-7,64]],'#739ac9',1)
 for(let i=1;i<4;i++)line([[-i*1.75,16*i],[211+i*12.5,16*i]],'#739ac9',1)
 })
 box(1675,585,87,59,ink,5,white,2);dot(1692,602,5,green);line([[1730,585],[1730,515]],white,5)
 tr(1730,515,1,()=>{oval(0,0,36,10,white);line([[-34,0],[0,-23],[34,0]],gray,2)},.42)
}
function opening(t){
 let r=step(t,5.48,7.42),[mx,my]=xy(0,planet(680*(1-r),true))
 if(r)calendar(convert(680*(1-r),1),true)
 c.save()
 if(r){c.beginPath();c.arc(mix(960,mx,r),mix(438,my,r),mix(1100,10,r),0,tau);c.clip()}
 c.drawImage(snow,0,-60)
 tr(192,347,.71,()=>ship(26,true))
 oval(551,813,182,15,'#344d7366')
 let watch=step(t,0,.57)*(1-step(t,1.53,2.36))
 tr(568,534,1.72,()=>bot(0,0,0,1,1,0,0,step(t,1.7,2.22),false,{watch,pitch:watch}))
 reviewText(L('Mars-2027').toUpperCase(),835,215,39,880,white)
 box(786,266,1032,328,'#06101bea',12)
 reviewText(words('Robotic precursor mission|Роботизована експедиція|Роботизированная экспедиция'),834,344,58,938)
 reviewText(words('Korolev crater · landing target|Кратер Корольова · ціль посадки|Кратер Королёва · цель посадки'),834,443,37,920,blue)
 reviewText('01.11.2028',834,521,36,900,yellow)
 c.restore()
 if(t>6.4)tr(960,407,1,()=>{glow(0,0,280,'#02071bff');txt('Mission architecture',0,0,56,white)},0,step(t,6.4,6.96)*(1-step(t,7.82,8.4)))
}
function alternatives(t){
 const k=step(t,146.8,149.8)
 c.drawImage(sky,0,0)
 txt('DECEMBER 1, 2028',960,85,31,blue)
 txt('Data available before departure',960,185,53,white)
 line([[960,282],[960,824]],'#48617d',1.5)
 for(let j of [0,1]){
 let x=183+j*925,col=j?green:gray
 txt(j?'Flight measurements':'Ground tests',x,318,39,col,'left')
 const list=j?['Entry telemetry','Ice contact data','Relay test results','Optimus field logs']:['Entry model','Ice lab tests','Relay simulations','Earth trials']
 txt(j?'IF THE SCOUT SUCCEEDS':'WITHOUT THE SCOUT',x,386,22,col,'left')
 list.forEach((v,i)=>{let y=478+85*i
 tr(0,0,1,()=>{dot(x+7,y,6,col);txt(v,x+33,y,36,white,'left')},0,step(t,138.1+i*.95,138.65+i*.95))})
 tr(x+567,597-970*k,.49,()=>{if(k){glow(0,425,166,'#88caffdd');poly([[-44,411],[0,601],[44,411]],white)}ship(26,true)})
 }
 txt('317-day transfer for software validation',960,841,32,yellow)
}
function draw(s){
 let t=story(s)
 elapsed=t
 let u=remap(t),ct=filmClock(u),d=convert(ct,0)
 c.drawImage(sky,0,0)
 if(t<8){opening(t);d=B*(1-step(t,5.48,7.42))}
 else if(t<22){calendar(ct);prep(u);if(t<8.4)opening(t);if(s>10.45&&s<27)tr(0,0,1,()=>testFlight(s),0,step(s,10.45,10.98));if(s>=27)tr(0,0,1,()=>tankers(t),0,1-step(t,21.15,21.9))}
 else if(t<55)packScene(u)
 else if(u<64.5)calendar(ct)
 else if(u<82.45){
 landing(u)
 }else if(t<138)upgrade(u)
 else if(t<150)alternatives(t)
 else if(s<184){calendar(ct);if(u<100.7)groundWork(u)}
 else summaryCard()
 if(s>=136.7&&s<140)recap()
 if(s>=10.5&&s<34)d=flightDay(s)
 captionBand(s,d)
 if(logo.naturalWidth)c.drawImage(logo,1757,20,139,127)
}
function slide(e){let b=C.getBoundingClientRect(),v=cl(((e.clientX-b.left)/b.width*1920-106)/1708)*Z
 let lo=8,hi=179;for(let i=0;i<36;i++){let m=(lo+hi)/2;if(flightDay(m)<v)lo=m;else hi=m}
 let result=events.map((a,j)=>Math.abs(v-a)<7?[8,34,114,165,179][j]:null).find(x=>x!==null)
 seek(result??hi)}
C.onpointerdown=e=>{if((e.clientY-C.getBoundingClientRect().top)/C.getBoundingClientRect().height>.94){scrub=true;C.setPointerCapture(e.pointerId);slide(e)}else pause()}
C.onpointermove=e=>{if(scrub)slide(e)}
C.onpointerup=C.onpointercancel=()=>scrub=false
onkeydown=e=>{
 if(e.code==='Space'){if(e.target.closest('button,a'))return;e.preventDefault();pause()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')seek(time+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?.1:1))
 if(e.code==='BracketLeft'||e.key==='PageUp')seek([...chapters].reverse().find(a=>a[0]<time-.25)?.[0]??0)
 if(e.code==='BracketRight'||e.key==='PageDown')seek(chapters.find(a=>a[0]>time+.1)?.[0]??195)
 if(e.key==='Home')seek(0);if(e.key==='End')seek(195);if(e.code==='KeyF')C.requestFullscreen()
}
Promise.all([ready,logo.decode(),capture.decode(),ladderPhoto.decode()]).then(()=>{last=performance.now();draw(time);requestAnimationFrame(loop)})
