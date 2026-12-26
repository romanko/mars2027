// Refueling has no scheduled date. Do not display a fictitious date at this cue.
function timingLabel(d){return d<159.46||d>=160}
function scale(d){
 let X=k=>99+k/Z*1722,y=981,x=X(d)
 line([[86,y],[1834,y]],'#708198',3)
 for(let i=0;i<35;i++){let a=(Date.UTC(2027,i,1)-base)/day;if(a>Z)break;line([[X(a),y-6],[X(a),y+6]],gray)}
 for(let [j,[a,b]] of [[160,B],[710,Z]].entries()){
 line([[X(a),y],[X(b),y]],ships[j],5)
 for(let [k,v] of [a,b].entries()){
 let x=X(v)
 dot(x,y,8,ships[j])
 }}
 for(let i=0;i<3;i++)txt(2027+i,X((Date.UTC(2027+i,0,1)-base)/day),1028,20,gray);let z=Math.max(120,Math.min(1800,x))
 if(timingLabel(d))dates(d,Math.min(z-140,1600),891,26);line([[z,944],[x,y-8]],white,1.7);dot(x,y,8,white);dot(x,y,4,d>=710?green:d>=160&&d<=B?yellow:dark)
}


function draw(t){
 const focus=zoom(t)
 calendar(t,true)
 if(focus){
  c.fillStyle='rgba(2,5,9,'+(.84*focus)+')'
  c.fillRect(0,0,1920,870)
 }
 c.save()
 c.translate(960,390);c.scale(1+.16*focus,1+.16*focus);c.translate(-960,-390)
 center(t,convert(t,0))
 c.restore()
 scale(convert(t,0))
 if(logo.naturalWidth)c.drawImage(logo,1757,20,139,127)
}
let time=0,play=false,last=performance.now(),scrub=false
function loop(now){if(play){time=Math.min(60,time+Math.max(0,now-last)/1000);draw(time);if(time===60)play=false}last=now;requestAnimationFrame(loop)}
function seek(t){play=false;time=cl(t/60)*60;draw(time)}
function pause(){if(time>=60)time=0;play=!play}
function slide(e){let b=C.getBoundingClientRect();seek(convert(cl(((e.clientX-b.left)/b.width*1920-99)/1722)*Z,1))}
C.onpointerdown=e=>{let b=C.getBoundingClientRect();if((e.clientY-b.top)/b.height>.83){scrub=true;C.setPointerCapture(e.pointerId);slide(e)}else pause()}
C.onpointermove=e=>{if(scrub)slide(e)}
C.onpointerup=C.onpointercancel=()=>scrub=false
onkeydown=e=>{if(e.code==='Space'){e.preventDefault();pause()};if(e.key==='ArrowLeft'||e.key==='ArrowRight')seek(time+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?.1:1));if(e.key==='Home')seek(0);if(e.key==='End')seek(60);if(e.key==='f')C.requestFullscreen()}
if(location.search.includes('render'))play=false
Promise.all([ready,logo.decode()]).then(()=>{draw(time);requestAnimationFrame(loop)})
