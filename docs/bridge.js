window.player={
 get active(){return play},
 get position(){return time},
 stop(){play=false;if(typeof prior!=='undefined')prior=false},
 start(){if(!play){last=performance.now();if(time>=60 && !document.querySelector('.bar'))time=0; play=true}},
 toggle:pause,seek,
 full:()=>C.requestFullscreen(),
 date:()=>new Date(base+Math.floor(convert(time,0)+1e-8)*day).toISOString().slice(0,10)
}
C.setAttribute('aria-label',L('Space to pause, arrows to seek'))
if(document.querySelector('.bar')){
 document.querySelector('#menu').textContent=L('Chapters')
 document.querySelector('.optional').textContent=L('Engineering')
 document.querySelector('#expand').setAttribute('aria-label',L('Fullscreen'))
}

// State sampled from the same two entry profiles as the animation.
// Positions are ecliptic projections. They are not 3D tracking ranges.
window.player.sample=function(){
 const film=typeof story==='function'
 const t=film?filmClock(remap(story(time))):time
 const d=convert(t,0)
 if(film&&time<8)return {kind:'start'}
 if(t<3||film&&time<67)return {kind:'start'}
 if(t>=19&&t<24||t>=34&&t<36.4){
  const u=t<24?(t-19)/5:(t-34)/2.4
  return {kind:'entry',values:point(t<24?profile:descent,u*500)}
 }
 if(t>=36.4&&t<37)return {kind:'burn'}
 if(t>=24&&t<34)return {kind:'orbit',remaining:(convert(34,0)-d)*24}
 if(t>=37&&t<44)return {kind:'surface',sol:1+Math.floor((d-B)/1.02749125)}
 const f=F[t<44?0:1],p=point(f.path,d-f.start),earth=planet(d,false)
 return {kind:t>=44?'second':t>=10?'brake':'cruise',days:Math.floor(d-f.start+1e-7),
 distance:hypot(p[0]-earth[0],p[1]-earth[1])*149.5978707}
}
