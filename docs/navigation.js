// HTML-only chapter picker. Its content is outside the video canvas.
const picker=document.createElement('dialog')
picker.setAttribute('aria-label',L('Chapters'))
document.body.append(picker)
const stamp=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')
picker.innerHTML='<header>'+L('Mars-2027')+'   /   '+L('Chapters')+' <small>M · Esc</small></header><nav></nav><footer><output></output><input aria-label="'+L('Playback position')+'" type="range" min="0" max="161" step=".1"><button>▶ '+L('Play')+'</button></footer>'
let prior=false
const range=picker.querySelector('input'),clock=picker.querySelector('output')
const items=chapters.map(([at,title],i)=>{
 let item=document.createElement('button')
 item.innerHTML='<span>'+stamp(at)+'</span>'+L(title)
 item.onclick=()=>{seek(at);prior=false;picker.close();pause()}
 picker.querySelector('nav').append(item)
 return item
})
function syncPicker(){
 clock.textContent=stamp(time);range.value=time
 items.forEach((el,i)=>el.classList.toggle('now',time>=chapters[i][0]&&time<(chapters[i+1]?.[0]??162)))
}
function choose(){
 if(picker.open){picker.close();return}
 prior=play;play=false;syncPicker();picker.showModal()
}
range.oninput=()=>{seek(Number(range.value));syncPicker()}
picker.querySelector('footer button').onclick=()=>{prior=false;picker.close();pause()}
picker.onclose=()=>{if(prior)play=true}
addEventListener('keydown',e=>{
 if(e.code==='KeyM'){e.preventDefault();e.stopImmediatePropagation();choose()}
 else if(picker.open)e.stopImmediatePropagation()
},true)
C.addEventListener('contextmenu',e=>{e.preventDefault();if(!document.fullscreenElement)choose()})

const control=document.getElementById('toggle')
document.getElementById('menu').onclick=choose
control.onclick=()=>{pause();control.blur()}
document.getElementById('expand').onclick=()=>C.requestFullscreen()
setInterval(()=>{
 control.textContent=L(play?'Pause':time>=lengthSec?'Replay':'Play')
 document.getElementById('timer').textContent=stamp(time)+' / 02:41'
},200)
