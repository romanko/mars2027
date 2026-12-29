// Scene animation uses the original 30 fps director's timeline.
// The native audio controls always display the current language's real clock.
const audioEl42=document.querySelector('audio')
let playingLang42=current41,loading42=false,switch42=0,position42=0,resume42=false
function clock42(t,index,l=playingLang42){
 const a=audio42[l].points
 if(t<=0||!Number.isFinite(t))return 0
 let h=a.length-1,k=0
 if(t>=a[h][index])return a[h][1-index]
 while(h-k>1){const m=(k+h)>>1;if(a[m][index]<=t)k=m;else h=m}
 const p=(t-a[k][index])/(a[h][index]-a[k][index])
 return a[k][1-index]+p*(a[h][1-index]-a[k][1-index])
}
const player={
 get currentTime(){return loading42?position42:clock42(audioEl42.currentTime,1)},
 set currentTime(v){position42=Math.max(0,Math.min(690.7,v));if(!loading42)audioEl42.currentTime=clock42(position42,0)},
 get duration(){return loading42?NaN:690.7},
 get paused(){return audioEl42.paused},
 set playbackRate(r){audioEl42.playbackRate=r},
 set onseeked(f){audioEl42.onseeked=f},
 set onpause(f){audioEl42.onpause=f},
 play(){if(loading42){resume42=true;return Promise.resolve()}return audioEl42.play()},
 pause(){resume42=false;audioEl42.pause()},
 addEventListener(...args){audioEl42.addEventListener(...args)}
}
function loadVoice42(l){
 const token=++switch42
 if(!loading42){position42=player.currentTime;resume42=!player.paused}
 const speed=audioEl42.playbackRate
 loading42=true;audioEl42.pause();playingLang42=l
 const file=l+'42.mp3'
 return new Promise(resolve=>{
  const setSource=url=>{
   if(token!==switch42){resolve();return}
   const old=audioEl42.src
   audioEl42.onloadedmetadata=()=>{
    if(token!==switch42)return
    loading42=false;player.currentTime=position42;audioEl42.playbackRate=speed
    if(resume42)audioEl42.play().catch(()=>{})
    if(loaded)draw(position42)
    resolve()
   }
   audioEl42.onerror=()=>{loading42=false;document.querySelector('small').textContent='⚠ '+file;resolve()}
   audioEl42.src=url
   if(old.startsWith('blob:'))URL.revokeObjectURL(old)
  }
  if(location.protocol==='file:')setSource(file)
  else fetch(file).then(r=>{if(!r.ok)throw Error(file);return r.blob()}).then(blob=>{
   if(token!==switch42){resolve();return}
   setSource(URL.createObjectURL(blob))
  }).catch(()=>setSource(file))
 })
}
