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
