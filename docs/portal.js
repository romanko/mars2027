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
 const watch='▶  '+tr('Watch film|Дивитися фільм|Смотреть фильм')+' · '+['12:26','12:01','12:59'][i]
 el('watch').textContent=watch
 el('watch').dataset.label=watch
 el('pitch43').innerHTML='<h2>'+tr('One Starship. One Optimus. Three Starlinks.|Один Старшип. Один Оптимус. Три Старлінки.|Один Старшип. Один Оптимус. Три Старлинка.')+'</h2><p>'+tr('Depart Earth in May 2027. Target a November 2028 landing. Use early flight data to plan the next fleet while keeping Artemis first.|Відліт у травні 2027-го. Цільова посадка в листопаді 2028-го. Перші дані допоможуть спланувати наступні польоти зі збереженням пріоритету Artemis.|Отлёт в мае 2027-го. Целевая посадка в ноябре 2028-го. Первые данные помогут спланировать следующие полёты с сохранением приоритета Artemis.')+'</p>'
 link('brief','engineering/Brief-'+l+'.pdf',tr('Engineering Brief|Інженерний огляд|Инженерный обзор')+' · PDF')
 el('end43').innerHTML='<p>'+tr('Every milestone delivers engineering data. Every flight makes the next one better.|Кожен етап дає інженерні дані. Кожен політ допомагає вдосконалити наступний.|Каждый этап даёт инженерные данные. Каждый полёт помогает улучшить следующий.')+'</p><h2>'+tr('Why wait until December 2028 to start learning how to land on Mars?|Навіщо чекати до грудня 2028 року, щоб почати вчитися сідати на Марс?|Зачем ждать до декабря 2028 года, чтобы начать учиться садиться на Марс?')+'</h2>'
 el('brief').target='_blank';el('brief').rel='noopener'
 el('engineering').innerHTML='<h2>'+tr('Engineering materials|Інженерні матеріали|Инженерные материалы')+'</h2><div class="resources"></div>'
 const links=[
 ['engineering/Project-'+l+'.pdf',tr('Project documentation|Документація проєкту|Документация проекта')+' · PDF'],
 ['engineering/Project-'+l+'.docx','DOCX'],
 ['engineering/Audit.zip',tr('Calculations|Розрахунки|Расчёты')+' · CSV + Python'],
 [home+'mars-2027.html',tr('Engineering archive|Інженерний архів|Инженерный архив')],
 [home+'ice-base.html',tr('Ice Base|Льодова база|Ледовая база')],
 [home+'oases.html',tr('Oases on Mars|Оазиси на Марсі|Оазисы на Марсе')]]
 for(const [url,label] of links){
  const a=document.createElement('a')
  if(url.endsWith('.pdf')){a.target='_blank';a.rel='noopener'}
  a.href=url;a.textContent=label
  el('engineering').lastChild.append(a)
 }
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.lang===l)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey)return
   e.preventDefault()
   portalLanguage.remember(a.lang)
   if(a.lang===current41)return
   const n=scene()
   pick41.value=a.lang;pick41.onchange()
   history.replaceState(null,'',address(current41,n))
   page()
  }
 })
 document.querySelector('h1').innerHTML=tr('Mars|Марс|Марс')+'<em>-2027</em>'
 document.querySelector('.intro a').textContent=tr('Mission timeline|Циклограма|Циклограмма')+' ↓'
 speed.ariaLabel=tr('Playback speed|Швидкість|Скорость')
 link('download',base+'/releases/download/v4.2/Mars-2027-v4.2-'+l.toUpperCase()+'.mp4','↓ '+tr('Download|Завантажити|Скачать')+' MP4 · Full HD · '+[155,154,163][i]+tr(' MB| МБ| МБ'))
 link('calendar','calendar.html?lang='+l,tr('Orbital calendar|Орбітальний календар|Орбитальный календарь'))
 const copy=tr('Copy scene link|Копіювати посилання на сцену|Копировать ссылку на сцену')
 el('deep').textContent=copy
 el('deep').onclick=async e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault();sync()
  try{await navigator.clipboard.writeText(el('deep').href);el('deep').textContent=tr('Copied ✓|Скопійовано ✓|Скопировано ✓')
   setTimeout(()=>{if(current41===l)el('deep').textContent=copy},2000)}
  catch{window.prompt(copy,el('deep').href)}
 }
 sync()
 const heading=t=>'<h2>'+tr(t)+'</h2>'
 el('review').innerHTML=heading('Mission concept · model inputs and estimates|Концепція місії · розрахункові параметри|Концепция миссии · расчётные параметры')+'<div class="stats">'+[
 ['Earth departure|Відліт від Землі|Отлёт от Земли','2027-05-31'],
 ['Target landing · Korolev|Цільова посадка · Корольов|Целевая посадка · Королёв','2028-11-01'],
 ['Propellant in Earth orbit|Паливо на орбіті Землі|Топливо на орбите Земли','1 600 t|1 600 т|1 600 т'],
 ['After departure burn|Після розгону|После разгона','≈ 380 t|≈ 380 т|≈ 380 т'],
 ['First entry|Перший вхід|Первый вход','7.60 km/s|7,60 км/с|7,60 км/с'],
 ['SL1 · available / load at 2.03 AU|SL1 · доступно / потреба на 2,03 а. о.|SL1 · доступно / спрос на 2,03 а. е.','10.01 / 8.37 kW|10,01 / 8,37 кВт|10,01 / 8,37 кВт'],
 ['Minimum power margin|Мінімальний запас потужності|Минимальный запас мощности','1.64 kW|1,64 кВт|1,64 кВт'],
 ['Residual before flip and corrections|Залишок до розвороту й корекцій|Остаток до разворота и коррекций','28.33 t|28,33 т|28,33 т'],
 ['Two-pass heat load|Теплове навантаження за два проходи|Тепловая нагрузка за два прохода','122.22 MJ/m²|122,22 МДж/м²|122,22 МДж/м²'],
 ['Peak heat flux|Пік теплового потоку|Пик теплового потока','550 kW/m²|550 кВт/м²|550 кВт/м²']
 ].map(([a,b])=>'<div>'+tr(a)+'<span class="num">'+(tr(b)||b)+'</span></div>').join('')+'</div>'
 const row=([n,t,...s],k)=>'<details><summary><span class="num">'+(t==='—'?String(k+1).padStart(2,'0'):t)+'</span>'+s[i]+'</summary><p>'+s[3+i]+'</p><p><a data-scene="'+n+'" href="'+address(l,n)+'">'+texts41[l].titles[n-1]+' ↑</a></p></details>'
 const rows=plan42.map(row)
 const groups=[[0,7,'Vehicle preparation|Підготовка корабля|Подготовка корабля'],[7,16,'Orbital refueling|Орбітальна дозаправка|Орбитальная дозаправка'],[16,22,'Departure and cruise|Відліт і переліт|Отлёт и перелёт'],[22,29,'Mars approach|Підліт до Марса|Подлёт к Марсу'],[29,35,'Aerocapture|Аерозахоплення|Аэрозахват'],[35,39,'Relay deployment|Розгортання ретрансляторів|Развёртывание ретрансляторов'],[39,46,'Entry and landing|Вхід і посадка|Вход и посадка'],[46,53,'Surface operations|Робота на поверхні|Работа на поверхности'],[53,56,'Data review|Аналіз даних|Анализ данных']]
 const group=([a,b,label])=>'<h3>'+String(a+1).padStart(2,'0')+'–'+b.toString().padStart(2,'0')+' · '+tr(label)+'</h3>'+rows.slice(a,b).join('')

 el('timeline').innerHTML=heading('Mission timeline · 56 operations|Циклограма · 56 операцій|Циклограмма · 56 операций')+'<p>'+tr('T · Earth departure　 E · First entry　 L · Landing|T · Відліт від Землі　 E · Перший вхід　 L · Посадка|T · Отлёт от Земли　 E · Первый вход　 L · Посадка')+'</p><div class="grid"><div>'+groups.slice(0,4).map(group).join('')+'</div><div>'+groups.slice(4).map(group).join('')+'</div></div>'
 const d=audio42[l],fmt=t=>new Date(Math.floor(t)*1000).toISOString().slice(14,19)
 el('script').innerHTML=heading('Transcript|Текст озвучки|Текст озвучки')+texts41[l].titles.map((title,k)=>{
 const lines=d.cues.filter(c=>c.start>=d.scenes[k]-.01&&c.start<(d.scenes[k+1]??Infinity)-.01).map(c=>c.line)
 return '<details><summary><span class="num">'+fmt(d.scenes[k])+'</span>'+title+'</summary><p>'+lines.join(' ')+'</p><p><a data-scene="'+(k+1)+'" href="'+address(l,k+1)+'">▶ '+title+'</a></p></details>'
 }).join('')
 el('links').innerHTML='<a href="'+home+'">'+tr('Korolyov’s Team|Команда Корольова|Команда Королёва')+'</a><a href="credits.txt">'+tr('Credits|Джерела|Источники')+'</a><a href="'+base+(l==='en'?'':'/blob/main/README.'+l+'.md')+'">GitHub</a>'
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
   el('watch').textContent=el('watch').dataset.label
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
if(['#review','#timeline','#script','#engineering'].includes(location.hash))document.querySelector(location.hash).scrollIntoView()
})()
