const $=s=>document.querySelector(s)
const languages=['en','uk','ru']
let lang=new URLSearchParams(location.search).get('lang')
try{lang ||= localStorage.getItem('teis.language')}catch{}
if(!languages.includes(lang))lang=navigator.languages.map(s=>s.split('-')[0]).find(s=>languages.includes(s))||'en'
const i=languages.indexOf(lang), tr=s=>s.split('|')[i]||s.split('|')[0]
document.documentElement.lang=lang
document.title=$('#brand').textContent=tr('Mars-2027|Марс-2027|Марс-2027')
for(const b of document.querySelectorAll('nav button')){
 b.setAttribute('aria-pressed',b.lang===lang)
 b.onclick=()=>{
  try{localStorage.setItem('teis.language',b.lang)}catch{}
  const u=new URL(location.href);u.searchParams.set('lang',b.lang);location.assign(u)
 }
}
$('#down').textContent=tr('↓ Explore the mission timeline|↓ Перейти до циклограми|↓ Перейти к циклограмме')
$('#back').textContent=tr('↑ Mission|↑ Презентація|↑ Презентация')
$('h1').textContent=tr('Mission timeline|Циклограма місії|Циклограмма миссии')
$('#intro').textContent=tr('Concept study · Select an operation to inspect the flight. Dates follow the Earth calendar. The red scale shows Martian seasons.|Проєктний сценарій · Виберіть операцію, щоб побачити її на траєкторії. Дати земні. Червона шкала показує сезони Марса.|Проектный сценарий · Выберите операцию, чтобы увидеть её на траектории. Даты земные. Красная шкала показывает сезоны Марса.')
const ops=[
[0,'T−160 d','Preparation|Підготовка|Подготовка','Verify capture, reuse and propellant transfer before committing a ship.|Перевіряємо захоплення, повторний запуск і передачу палива.|Проверяем захват, повторный запуск и передачу топлива.'],
[2.99,'T−','Orbital refueling|Орбітальна дозаправка|Орбитальная дозаправка','Target 1,600 t. Eleven transfers at up to 150 t each, with 50 t aboard and 5% losses. Timing to be determined.|Ціль 1 600 т. За початкових 50 т і втрат 5% потрібно 11 передач до 150 т кожна. Дати ще не визначені.|Цель 1 600 т. При начальных 50 т и потерях 5% нужно 11 передач до 150 т каждая. Даты пока не определены.'],
[3,'31.05.2027','Earth departure|Відліт від Землі|Отлёт от Земли','A 4.30 km/s burn starts a 518-day transfer to the first atmospheric entry.|Імпульс 4,30 км/с починає переліт тривалістю 518 діб до першого входу в атмосферу.|Импульс 4,30 км/с начинает перелёт продолжительностью 518 суток до первого входа в атмосферу.'],
[6,'T+3 d','Cruise|Переліт|Перелёт','SL1 supplies the cryocoolers. The model assumes zero boil-off during cruise.|SL1 живить кріоохолоджувачі. У розрахунку втрат від випаровування під час перельоту немає.|SL1 питает криоохладители. В расчёте нет потерь от испарения во время перелёта.'],
[15,'T+517 d','Mars approach|Підхід до Марса|Подход к Марсу','Release SL1 before braking. A 500 km flyby is a targeting goal.|Відділяємо SL1 до гальмування. Цільова висота прольоту супутника — 500 км.|Отделяем SL1 до торможения. Целевая высота пролёта спутника — 500 км.'],
[17,'T+517…518 d','Braking|Гальмування|Торможение','The burn reduces entry speed from 10.07 to 7.60 km/s in the calendar model.|У моделі календаря маневр знижує швидкість входу з 10,07 до 7,60 км/с.|В модели календаря манёвр снижает скорость входа с 10,07 до 7,60 км/с.'],
[19,'30.10.2028','First entry|Перший вхід|Первый вход','Enter at 125 km. Atmospheric drag slows the ship to 4.80 km/s on exit.|Вхід на висоті 125 км. Опір атмосфери знижує швидкість до 4,80 км/с на виході.|Вход на высоте 125 км. Сопротивление атмосферы снижает скорость до 4,80 км/с на выходе.'],
[24,'E+375 s','Orbital coast|Орбітальний політ|Орбитальный полёт','After the first pass the ship spends about 48 h 28 min outside the atmosphere. E marks first entry.|Після першого проходу корабель проводить поза атмосферою близько 48 год 28 хв. E — перший вхід.|После первого прохода корабль проводит вне атмосферы около 48 ч 28 мин. E — первый вход.'],
[27,'T+518…520 d','Deploy SL2 and SL3|Випуск SL2 і SL3|Отделение SL2 и SL3','Two proposed relays target a 250 km periapsis. Link performance remains unverified.|Цільова висота перицентру двох ретрансляторів — 250 км. Радіозв’язок ще слід перевірити.|Целевая высота перицентра двух ретрансляторов — 250 км. Радиосвязь ещё предстоит проверить.'],
[34,'01.11.2028','Second entry|Повторний вхід|Повторный вход','The second pass leads directly to descent. Atmospheric density affects heating and ignition altitude.|Другий прохід переходить у спуск. Від густини атмосфери залежать нагрів і висота запуску двигунів.|Второй проход переходит в спуск. От плотности атмосферы зависят нагрев и высота запуска двигателей.'],
[36.4,'L−24 s','Landing burn|Посадкове гальмування|Посадочное торможение','In the model engines ignite at 1.99 km and 557 m/s. L marks touchdown.|У моделі двигуни запускаються на висоті 1,99 км за швидкості 557 м/с. L — посадка.|В модели двигатели запускаются на высоте 1,99 км при скорости 557 м/с. L — посадка.'],
[37,'SOL 001','Korolev crater|Кратер Корольова|Кратер Королёва','The crater is a target. Reaching the ice and supporting the ship on it remain open questions.|Кратер — ціль. Потрібно перевірити досяжність ділянки та міцність льоду під опорами.|Кратер — цель. Нужно проверить достижимость участка и прочность льда под опорами.'],
[40,'L+1…30 d','Surface tests|Випробування на поверхні|Испытания на поверхности','Test power, communications and contact with ice. Send results before the next departure.|Перевіряємо живлення, зв’язок і контакт із льодом. Передаємо дані до наступного відльоту.|Проверяем питание, связь и контакт со льдом. Передаём данные до следующего отлёта.'],
[44,'01.12.2028','Second departure|Другий відліт|Второй отлёт','A second ship leaves Earth for a 317-day transfer. Flight software can still be updated.|Другий корабель вирушає із Землі на 317 діб. Програмне забезпечення можна оновлювати в польоті.|Второй корабль отправляется с Земли на 317 суток. Программы можно обновлять в полёте.'],
[58,'14.10.2029','Second arrival|Друге прибуття|Второе прибытие','The second trajectory ends at 125 km above Mars. No second landing was calculated.|Друга траєкторія завершується на висоті 125 км над Марсом. Другу посадку не розраховували.|Вторая траектория завершается на высоте 125 км над Марсом. Вторую посадку не рассчитывали.']
]
$('aside').textContent=tr('One Optimus · Three Starlinks · Two containers. Both views use v2.2. Landing mass 205.44 t less 177.11 t dry leaves 28.33 t of propellant. This excludes extra corrections and flip maneuvers.|Один Optimus · Три Starlink · Два контейнери. Обидві візуалізації використовують v2.2. Посадкова маса 205,44 т мінус суха маса 177,11 т дає 28,33 т палива. Додаткові корекції та розворот не враховані.|Один Optimus · Три Starlink · Два контейнера. Обе визуализации используют v2.2. Посадочная масса 205,44 т минус сухая масса 177,11 т даёт 28,33 т топлива. Дополнительные коррекции и разворот не учтены.')
const repo='https://github.com/romanko/just-send-one'
for(const [href,label] of [[repo+'/blob/main/engineering.md','Engineering (UA)|Розрахунки|Расчёты (UA)'],['flight.csv','Flight CSV|Політ CSV|Полёт CSV'],['profile.csv','Entry CSV|Вхід CSV|Вход CSV'],[repo,'GitHub'],['https://romanko.github.io/starship-tower-jets/','MAS ↗'],['credits.txt','Credits|Авторство|Авторы']]){
 const a=document.createElement('a');a.href=href;a.textContent=tr(label);$('footer').append(a)
}
const film=$('#film'),orbit=$('#calendar'),slider=$('input')
const movie=()=>film.contentWindow.player, model=()=>orbit.contentWindow.player
let current=-1,manual=false,visible=null
function activate(which){
 if(which===visible)return
 visible=which
 if(which==='calendar'){movie()?.stop();if(!manual&&model()?.position===0)model().start()}
 else model()?.stop()
}
function view(){
 const rect=orbit.getBoundingClientRect()
 activate(scrollY>10 && rect.top<innerHeight*.65 && rect.bottom>0?'calendar':'film')
}
addEventListener('scroll',view,{passive:true})
addEventListener('hashchange',view)
document.addEventListener('visibilitychange',()=>{if(document.hidden){movie()?.stop();model()?.stop()}})
const buttons=ops.map(([t,when,name,detail])=>{
 const b=document.createElement('button')
 if(when==='T−')when=tr('Preflight|До старту|До старта')
 b.innerHTML='<time>'+when.replace(/ d$/,tr(' d| д| д')).replace(/ s$/,tr(' s| с| с'))+'</time><span>'+tr(name)+'</span><small>'+tr(detail)+'</small>'
 b.onclick=()=>{if(model()){manual=true;movie()?.stop();model().seek(t);sync()}}
 $('#events').append(b);return b
})
function sync(){
 const m=model()
 if(!m)return
 if(m.active&&movie()?.active){if(visible==='film')m.stop();else movie().stop()}
 slider.value=m.position
 $('output').textContent=m.position>=2.99&&m.position<3?tr('Preflight|До старту|До старта'):m.date().split('-').reverse().join('.')
 $('#run').textContent=m.active?'Ⅱ':'▶'
 $('#run').setAttribute('aria-label',m.active?tr('Pause|Пауза|Пауза'):tr('Play|Пуск|Пуск'))
 const next=Math.max(0,ops.findLastIndex(r=>r[0]<=m.position+1e-7))
 if(current!==next){
  current=next
  buttons.forEach((b,j)=>b.setAttribute('aria-current',j===next))
  const list=$('#events'),b=buttons[next]
  if(list.scrollHeight>list.clientHeight&&!list.matches(':hover'))list.scrollTop+=b.getBoundingClientRect().top-list.getBoundingClientRect().top-16
 }
}
slider.setAttribute('aria-label',$('h1').textContent)
slider.oninput=()=>{manual=true;model()?.seek(+slider.value);sync()}
$('#run').onclick=()=>{manual=true;movie()?.stop();model()?.toggle();sync()}
$('#full').setAttribute('aria-label',tr('Fullscreen|На весь екран|На весь экран'))
$('#full').onclick=()=>model()?.full()
addEventListener('keydown',e=>{
 if(e.target.closest('button,input,a'))return
 const w=(visible==='calendar'?orbit:film).contentWindow
 if(['Space','ArrowLeft','ArrowRight','KeyM','KeyF','Home','End'].includes(e.code)){
  e.preventDefault()
  w.document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:e.key,code:e.code,shiftKey:e.shiftKey}))
 }
})
// A tap in either embedded view takes precedence even when both fit on screen.
function claim(frame,other,which){
 frame.addEventListener('load',()=>{
  const select=()=>{visible=which;other.contentWindow.player?.stop()}
  frame.contentWindow.addEventListener('pointerdown',select,true)
  frame.contentWindow.addEventListener('keydown',select,true)
 })
}
claim(film,orbit,'film')
claim(orbit,film,'calendar')
const direct=location.hash==='#timeline'
film.onload=()=>{if(direct||visible==='calendar')movie()?.stop()}
orbit.onload=()=>{visible=null;view();sync()}
film.src='film.html?lang='+lang+(direct?'&render':'')
orbit.src='calendar.html?lang='+lang
setInterval(sync,150)
