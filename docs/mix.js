const capture=new Image();capture.src='catch.jpg'
const lengthSec=195,orange='#ff9963',events=[0,160,B,710,Z]
const mapTime=[[0,0],[8,3],[32,3],[39,10],[55,26],[65,36.4],[68.23,37],[83,37],[91,44],[92,45],[101,58],[108,60]]
function filmClock(t){
 let i=1;while(i<mapTime.length-1&&t>mapTime[i][0])i++
 let [a,b]=mapTime[i-1],[e,f]=mapTime[i],p=cl((t-a)/(e-a))
 if(a===83)return convert(mix(B,710,p),1)
 return mix(b,f,p)
}
function prep(t){
 let f=step(t,.65,1.35)*(1-step(t,7.2,7.95))
 if(!f)return
 tr(960,445,1,()=>{
 box(-960,-445,1920,901,'#020712c9')
 glow(0,0,774,'#18588266')
 txt('PREPARATION     /     EARTH',0,-340,25,blue)
 if(t<4.36)tr(0,0,1,()=>{
 txt('Capture and reflight test',0,-249,75,white)
 let i=Math.min(71,Math.max(0,Math.floor((t-1.27)*24)))
 c.save();box(-406,-175,812,441,black14,19,'#87cee6',3);c.clip()
 c.drawImage(capture,i%9*648+40,Math.floor(i/9)*352+41,568,308,-406,-175,812,441);c.restore()
 txt('Tower jets  /  Concept',0,337,37,aqua)
 },0,1-step(t,4.06,4.36))
 },0,f)
}
const black14='#061322'
function full(fn,scale=.91){tr(960*(1-scale),-3,scale,fn)}
function packScene(t){
 const f=step(t,8,8.98),g=step(t,31.08,32)
 let [x,y]=xy(0,planet(160,false))
 if(f<1||g>0)calendar(3)
 if(f===1&&g===0){
 c.drawImage(sky,0,0)
 full(()=>{if(t<29)assembly((t-9)*1.3);else summary(27.65+(t-29)*.91)})
 }else{
 let p=f*(1-g)
 tr(0,0,1,()=>c.drawImage(sky,0,0),0,p)
 let target=g?481:1333
 tr(mix(x,target,p),mix(y,479,p),.045+.856*p,()=>ship(g?26:0,g>0&&g>.25),g?(1-p)*1.9:-.23*p+(1-p)*1.9)
 }
}
function landing(t){
 const q=step(t,64.5,65.56)
 if(q<1)calendar(filmClock(t))
 c.save()
 if(q<1){c.beginPath();c.arc(960,315,1250*q,0,tau);c.clip()}
 if(t<71.32){let f=step(t,70.52,71.32)
 tr(0,-25,1,()=>touchdown(28+Math.min(9,(t-65)*1.5)))
 if(f)tr(0,-60,1,()=>surfaceShot(Math.max(35,t-36)),0,f)
 }else tr(0,-60,1,()=>surfaceShot(t-36+step(t,77,80)*.81))
 c.restore()
}
function upgrade(t){
 let f=step(t,82.45,83.25),g=step(t,90.47,91.24)
 if(f<1){calendar(37);c.save();c.beginPath();c.arc(mix(960,278,f),mix(443,490,f),mix(1130,0,f),0,tau);c.clip();landing(Math.min(82.99,t));c.restore()}
 if(f===1&&g===0)c.drawImage(sky,0,0)
 if(g)calendar(filmClock(t))
 const p=f*(1-g)
 if(p)tr(0,0,1,()=>{c.drawImage(sky,0,0);full(()=>learn(38.5+Math.max(0,Math.min(7.999,t-83))))},0,p)
}
function groundWork(t){
 let k=cl((t-92)/9)
 tr(960,734,1,()=>{
 for(let j=-2;j<=2;j++)tr(j*83,0,.38-.037*Math.abs(j),()=>bot(0,0,0,1,1,j===0?.84:0,t*13))
 txt('SECOND MISSION',0,104,29,green)
 },0,step(t,91.2,91.55)*(1-step(t,93,93.5)))
 tr(960,735,1,()=>{
 box(-233,-113,466,228,'#142338',19,gray,2);c.clip()
 tr(-233,-113,.244,()=>{c.drawImage(snow,0,-157);tr(274,332,.65,()=>ship(26,true))
 for(let j=0;j<1+Math.floor(k*3);j++){
 let x=441+j*238
 poly([[x,630],[x+198,630],[x+211,720],[x-20,720]],'#19376b',blue,3)
 for(let i=0;i<6;i++)line([[x+i*33,630],[x-20+i*38,720]],blue,2)}
 for(let i=0;i<32*k;i++)trace(466+i*27,602+(i%2)*6,i%2?1:-1)
 tr(470+840*k,515,.55,()=>bot(sin(k*32*pi),0,0,1,1,0,0,1))
 })
 txt('KOROLEV   /   SOL '+Math.floor(1+(convert(filmClock(t),0)-B)/1.02749125),0,-83,19,white)
 },0,step(t,93.3,93.9)*(1-step(t,99,100)))
}
let time=0,play=!location.search.includes('render'),last=0,scrub=false,ac
function sound(a,t){
 if(!ac||t-a>.4)return
 for(let [s,h] of cues)if(s>a&&s<=t){
 let o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime
 o.frequency.value=h;o.connect(g);g.connect(ac.destination)
 g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(h<100?.14:.082,n+.009);g.gain.exponentialRampToValueAtTime(.0001,n+.09);o.start(n);o.stop(n+.1)
 }}
function loop(n){if(play){selectedTest=0;let a=time;time=Math.min(lengthSec,time+Math.max(0,n-last)/1000);draw(time);sound(a,time);if(time===lengthSec)play=false}last=n;requestAnimationFrame(loop)}
function seek(t,id=0){selectedTest=id;play=false;time=cl(t/lengthSec)*lengthSec;draw(time)}
function pause(){if(!ac)ac=new AudioContext();ac.resume();if(time>=lengthSec)time=0;play=!play}
