(()=>{
const el=id=>document.getElementById(id),speed=el('speed')
const base='https://github.com/romanko/mars2027'
const address=(l,n)=>'?lang='+l+'&scene='+n
const scene=()=>Number(menu.value)||1
const openScene=n=>{menu.selectedIndex=n-1;menu.onchange();el('mission').scrollIntoView();sync()}
const sync=()=>{
 el('deep').href=address(current41,scene())
 document.querySelectorAll('nav a').forEach(a=>a.href=address(a.lang,scene()))
}
function page(){
 const l=current41,i=['en','uk','ru'].indexOf(l),tr=s=>s.split('|')[i]
 const link=(id,href,label)=>{el(id).href=href;el(id).textContent=label}
 const home='https://romanko.github.io/'+l+'/'
 el('home').href=home
 el('home').querySelector('span').textContent=tr('Vadym Romanko|Вадим Романько|Вадим Романько')
 el('visit').href=home
 el('pitch').textContent=tr('What if Starship were already on Mars when the next launch window opens?|А що, як до відкриття наступного стартового вікна Старшип уже стоятиме на Марсі?|А что, если к открытию следующего стартового окна Старшип уже будет на Марсе?')
 el('watch').textContent='▶  '+tr('Watch film|Дивитися фільм|Смотреть фильм')
 el('engineering').innerHTML='<h2>'+tr('Engineering materials|Інженерні матеріали|Инженерные материалы')+'</h2><div class="resources"></div>'
 const links=[
 [home+'mars-2027.html',tr('Engineering archive|Інженерний архів|Инженерный архив')],
 [home+'ice-base.html',tr('Ice Base|Льодова база|Ледовая база')],
 [home+'oases.html',tr('Oases on Mars|Оазиси на Марсі|Оазисы на Марсе')]]
 for(const [url,label] of links){
  const a=document.createElement('a')
  a.href=url;a.textContent=label+' ↗'
  el('engineering').lastChild.append(a)
 }
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.lang===l)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey)return
   e.preventDefault()
   if(a.lang===current41)return
   const n=scene()
   try{localStorage.setItem('mars2027.lang',a.lang)}catch{}
   pick41.value=a.lang;pick41.onchange()
   history.replaceState(null,'',address(current41,n))
   page()
  }
 })
 document.querySelector('h1').innerHTML=tr('Mars|Марс|Марс')+'<em>-2027</em>'
 document.querySelector('.intro a').textContent=tr('Mission timeline|Циклограма|Циклограмма')+' ↓'
 speed.ariaLabel=tr('Playback speed|Швидкість|Скорость')
 link('download',base+'/releases/download/v4.2/Mars-2027-v4.2-'+l.toUpperCase()+'.mp4','↓ '+tr('Download|Завантажити|Скачать')+' MP4 · Full HD · '+[155,154,163][i]+tr(' MB| МБ| МБ'))
 link('calendar','calendar.html?lang='+l,tr('Orbital calendar|Орбітальний календар|Орбитальный календарь')+' ↗')
 el('deep').textContent=tr('Scene link|Посилання на сцену|Ссылка на сцену')+' ↗'
 sync()
 const heading=t=>'<h2>'+tr(t)+'</h2>'
 el('review').innerHTML=heading('Mission concept · model inputs and estimates|Концепція місії · розрахункові параметри|Концепция миссии · расчётные параметры')+'<div class="stats">'+[
 ['Earth departure|Відліт від Землі|Отлёт от Земли','2027-05-31'],
 ['Landing in Korolev Crater|Посадка у кратері Корольова|Посадка в кратере Королёва','2028-11-01'],
 ['Propellant in Earth orbit|Паливо на орбіті Землі|Топливо на орбите Земли','1 600 t|1 600 т|1 600 т'],
 ['After departure burn|Після розгону|После разгона','≈ 380 t|≈ 380 т|≈ 380 т'],
 ['First entry|Перший вхід|Первый вход','7.60 km/s|7,60 км/с|7,60 км/с'],
 ['Peak heat flux|Пік теплового потоку|Пик теплового потока','550 kW/m²|550 кВт/м²|550 кВт/м²']
 ].map(([a,b])=>'<div>'+tr(a)+'<span class="num">'+(tr(b)||b)+'</span></div>').join('')+'</div>'
 const row=([n,t,...s],k)=>'<details><summary><span class="num">'+(t==='—'?String(k+1).padStart(2,'0'):t)+'</span>'+s[i]+'</summary><p>'+s[3+i]+'</p><p><a data-scene="'+n+'" href="'+address(l,n)+'">'+texts41[l].titles[n-1]+' ↑</a></p></details>'
 const rows=plan42.map(row)
 el('timeline').innerHTML=heading('Mission timeline · 56 operations|Циклограма · 56 операцій|Циклограмма · 56 операций')+'<p>'+tr('T · Earth departure　 E · First entry　 L · Landing|T · Відліт від Землі　 E · Перший вхід　 L · Посадка|T · Отлёт от Земли　 E · Первый вход　 L · Посадка')+'</p><div class="grid"><div>'+rows.slice(0,29).join('')+'</div><div>'+rows.slice(29).join('')+'</div></div>'
 const d=audio42[l],fmt=t=>new Date(Math.floor(t)*1000).toISOString().slice(14,19)
 el('script').innerHTML=heading('Transcript|Текст озвучки|Текст озвучки')+texts41[l].titles.map((title,k)=>{
 const lines=d.cues.filter(c=>c.start>=d.scenes[k]-.01&&c.start<(d.scenes[k+1]??Infinity)-.01).map(c=>c.line)
 return '<details><summary><span class="num">'+fmt(d.scenes[k])+'</span>'+title+'</summary><p>'+lines.join(' ')+'</p><p><a data-scene="'+(k+1)+'" href="'+address(l,k+1)+'">▶ '+title+'</a></p></details>'
 }).join('')
 el('links').innerHTML='<a href="'+home+'">'+tr('Korolyov’s Team|Команда Корольова|Команда Королёва')+' ↗</a><a href="credits.txt">'+tr('Credits|Джерела|Источники')+'</a><a href="'+base+'">GitHub ↗</a>'
}
speed.onchange=()=>audioEl42.defaultPlaybackRate=audioEl42.playbackRate=parseFloat(speed.value)
document.addEventListener('click',e=>{
 const n=Number(e.target.dataset.scene)
 if(!n||e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();openScene(n);player.play().catch(()=>{})
})
const poster=el('poster')
poster.onclick=()=>{
 if(loading42){
  poster.setAttribute('aria-busy','true')
  el('watch').textContent=ui41('Завантаження…','Loading…','Загрузка…')
  audioEl42.addEventListener('loadedmetadata',()=>{
   poster.removeAttribute('aria-busy')
   el('watch').textContent=ui41('▶ Дивитися фільм','▶ Watch film','▶ Смотреть фильм')
  },{once:true})
 }
 player.play().catch(()=>{poster.hidden=false})
}
audioEl42.addEventListener('playing',()=>{poster.hidden=true})
audioEl42.addEventListener('seeking',()=>{if(audioEl42.currentTime>.1)poster.hidden=true})
const original=menu.onchange
menu.onchange=()=>{poster.hidden=true;original();sync();history.replaceState(null,'',address(current41,scene()))}
audioEl42.addEventListener('timeupdate',sync)
page()
const n=Number(new URLSearchParams(location.search).get('scene'))
if(Number.isInteger(n)&&n>0&&n<=19)openScene(n)
else poster.hidden=false
if(['#review','#timeline','#script'].includes(location.hash))document.querySelector(location.hash).scrollIntoView()
})()
