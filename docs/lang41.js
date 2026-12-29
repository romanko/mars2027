const languages41=['uk','en','ru'],pick41=document.querySelector('#language')
let pref42
try{pref42=localStorage.getItem('mars2027.lang')}catch{}
let current41=[new URLSearchParams(location.search).get('lang'),pref42,navigator.language.split('-')[0].toLowerCase()].find(l=>languages41.includes(l))||'en'
const norm41=s=>String(s).trim().replace(/\s+/g,' ').replace(/\d+/g,'#')
const ids41=new Map(Object.entries(texts41.uk.labels).map(([k,v])=>[norm41(v),k]))
const missing41=new Set()
function tr41(s){
 if(current41==='uk')return String(s)
 if(current41==='en'&&/^[×−]?\d+,\d+\s*%?$/.test(s))return String(s).replace(',','.').replace(' %','%')
 const id=ids41.get(norm41(s))
 if(!id){if(/[А-яІіЇїЄє]/.test(s))missing41.add(String(s));return String(s)}
 const digits=String(s).match(/\d+/g)||[]
 if(current41==='en'&&['L180','L182'].includes(id))digits[0]=Number(digits[0]).toLocaleString('en-US')
 return texts41[current41].labels[id].replace(/#/g,()=>digits.shift())
}
function ui41(uk,en,ru){return [uk,en,ru][languages41.indexOf(current41)]}
function updateButtons41(){
 document.querySelector('#focusToggle').textContent=ui41('Указка','Pointer','Указка')+(active34?' ✓':' ○')
 cc.textContent=ui41('Субтитри','Captions','Субтитры')+(subs?' ✓':'')
}
function select41(l){
 current41=l;pick41.value=l;document.documentElement.lang=l
 document.title=ui41('Марс','Mars','Марс')+'-2027 · v4.3'
 document.querySelector('small').textContent='v4.3 · '+ui41('Два голоси','Two voices','Два голоса')
 menu.ariaLabel=ui41('Сцена','Scene','Сцена')
 document.querySelector('#prev').ariaLabel=ui41('Попередня сцена','Previous scene','Предыдущая сцена')
 document.querySelector('#next').ariaLabel=ui41('Наступна сцена','Next scene','Следующая сцена')
 fs.textContent=ui41('На весь екран','Full screen','На весь экран')
 document.querySelector('#visit').textContent=ui41('Проєкт','Project','Проект')+' ↗'
 score.scenes.forEach((s,i)=>menu.options[i].text=s.id+'  '+texts41[l].titles[i])
 updateButtons41()
 if(loaded){orbit41();draw(player.currentTime)}
}
const bounds41=[]
function track41(a,b,x,y,max){
 if(a===b||current41==='uk'||c.globalAlpha<.3)return
 const t=c.getTransform()
 if(t.a!==1||t.d!==1||t.b||t.c)return
 const w=c.measureText(a).width,n=Math.min(max,c.measureText(b).width)
 if(w<80||!n)return
 const f=c.textAlign==='center'?.5:c.textAlign==='right'?1:0
 bounds41.push({start:x+t.e-f*w,y:y+t.f-72,w,r:n/w,dx:f*(w-n)})
}
function caption41(i){
 const s=texts41[current41].lines[i]
 c.save();c.font='300 31px Manrope';let lines=['']
 for(const word of s.split(' ')){
  if(c.measureText(lines.at(-1)+word).width>1790)lines.push('')
  lines[lines.length-1]+=word+' '
 }
 if(lines.length>2){
  const q=score.cues[i],p=cl((time*24000-q.startSample)/(q.endSampleExclusive-q.startSample))
  let chunks=s.split(/(?<=[.!?]) +/u)
  if(chunks.length!==2||chunks.some(x=>c.measureText(x).width>3380)){
   const words=s.split(' ');let k=1
   while(k<words.length-1&&words.slice(0,k).join(' ').length<s.length/2)k++
   chunks=[words.slice(0,k).join(' '),words.slice(k).join(' ')]
  }
  const part=chunks[p<chunks[0].length/s.length?0:1]
  lines=[''];for(const w of part.split(' ')){if(c.measureText(lines.at(-1)+w).width>1790)lines.push('');lines[lines.length-1]+=w+' '}
 }
 let top=1080-lines.length*37-6
 box(0,top,1920,1080-top,'#020b19f7')
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=white
 lines.forEach((line,k)=>c.fillText(line.trim(),960,top+21+37*k,1810))
 c.restore()
}
