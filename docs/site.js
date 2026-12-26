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
const phases=[
 'Ship preparation|Підготовка корабля|Подготовка корабля',
 'Earth orbit insertion|Вихід на орбіту Землі|Выход на орбиту Земли',
 'Orbital refueling|Орбітальна дозаправка|Орбитальная заправка',
 'Earth departure|Відліт від Землі|Отлёт от Земли',
 'Cruise|Міжпланетний переліт|Межпланетный перелёт',
 'Mars approach|Підготовка до прибуття|Подготовка к прибытию',
 'SL1 separation|Відокремлення SL1|Отделение SL1',
 'Retropropulsion|Гальмування двигунами|Торможение двигателями',
 'First atmospheric pass|Перший прохід атмосфери|Первый проход атмосферы',
 'Orbit and relays|Орбіта та випуск SL2 і SL3|Орбита и отделение SL2 и SL3',
 'Second entry and landing|Повторний вхід і посадка|Повторный вход и посадка',
 'Equipment deployment|Розгортання обладнання|Развёртывание оборудования',
 'Optimus operations|Робота Optimus|Работа Optimus',
 'Experiment data return|Передача результатів|Передача результатов',
 'Next expedition|Наступна експедиція|Следующая экспедиция'
]
const film=$('#film'),calendar=$('#calendar'),slider=$('input')
const movie=()=>film.contentWindow.player,model=()=>calendar.contentWindow.player
const fmt=(n,d=0)=>n.toLocaleString(lang,{minimumFractionDigits:d,maximumFractionDigits:d})
const stamp=s=>[Math.floor(s/60),Math.floor(s%60)].map(n=>String(n).padStart(2,'0')).join(':')+(s%1?s.toFixed(2).slice(-3):'')
const label=(id,s)=>$(id).textContent=tr(s)
label('#story','Presentation|Презентація|Презентация')
label('#orbit','Calendar|Календар|Календарь')
label('#down','Timeline ↓|Циклограма ↓|Циклограмма ↓')
label('#back','↑ View|↑ Візуалізація|↑ Визуализация')
label('h1','Mission timeline|Циклограма місії|Циклограмма миссии')
label('#intro','Proposed flight • '+operations.length+' operations in 15 phases. Expand a row for the test objective and a related scene.|Сценарій місії • '+operations.length+' операцій у 15 етапах. Розгорніть рядок, щоб побачити мету перевірки й пов’язаний кадр.|Сценарий миссии • '+operations.length+' операций в 15 этапах. Раскройте строку, чтобы увидеть цель проверки и связанный кадр.')
label('#legend','T · Earth departure   /   E · first entry   /   L · touchdown   /   # · sequence only, time open|T · відліт від Землі   /   E · перший вхід   /   L · посадка   /   # · номер операції, час не визначено|T · отлёт от Земли   /   E · первый вход   /   L · посадка   /   # · номер операции, время не определено')
label('aside','Flight model v2.2 · One Optimus, three Starlinks, two containers. Landing mass 205.44 t less 177.11 t dry leaves 28.33 t of propellant before extra corrections or flip maneuvers.|Модель v2.2 · Один Optimus, три Starlink, два контейнери. Посадкова маса 205,44 т мінус суха маса 177,11 т дає 28,33 т палива. Додаткові корекції та розворот не враховані.|Модель v2.2 · Один Optimus, три Starlink, два контейнера. Посадочная масса 205,44 т минус сухая масса 177,11 т даёт 28,33 т топлива. Дополнительные коррекции и разворот не учтены.')
const repo='https://github.com/romanko/mars2027'
for(const [href,title] of [[repo+'/blob/main/engineering.md','Engineering (UA)|Розрахунки|Расчёты (UA)'],['flight.csv','Flight CSV|Політ CSV|Полёт CSV'],['profile.csv','Entry CSV|Вхід CSV|Вход CSV'],[repo,'GitHub'],['https://romanko.github.io/starship-tower-jets/','MAS ↗'],['credits.txt','Credits|Авторство|Авторы']]){
 const a=document.createElement('a');a.href=href;a.textContent=tr(title);$('footer').append(a)
}
let mapMode=false,returnTo=null
function setMode(map){
 movie()?.stop();model()?.stop()
 mapMode=map
 film.hidden=map
 $('#map').hidden=!map
 $('#story').setAttribute('aria-pressed',!map)
 $('#orbit').setAttribute('aria-pressed',map)
 if(map&&!calendar.src)calendar.src='calendar.html?lang='+lang
 sync()
}
$('#story').onclick=()=>setMode(false)
$('#orbit').onclick=()=>setMode(true)
function showFrame(at,row){
 setMode(false)
 returnTo=row
 location.hash='mission'
 if(movie())movie().seek(at,Number(row.id.slice(3)))
 else film.addEventListener('load',()=>movie().seek(at,Number(row.id.slice(3))),{once:true})
 $('#down').textContent=tr('Back to row ↓|До операції ↓|К операции ↓')
}
$('#down').onclick=e=>{
 movie()?.stop();model()?.stop()
 if(returnTo){e.preventDefault();location.hash=returnTo.id;returnTo.scrollIntoView({block:'center'});returnTo.querySelector('summary').focus({preventScroll:true})}
}
function expansionLabel(){
 const all=!$('details:not([open])')
 label('#expand',all?'Collapse all −|Згорнути все −|Свернуть всё −':'Expand all +|Розгорнути все +|Развернуть всё +')
 $('#expand').setAttribute('aria-expanded',all)
}
$('#expand').onclick=()=>{
 const open=!!$('details:not([open])')
 document.querySelectorAll('details').forEach(d=>d.open=open)
 expansionLabel()
}
const cols=$('#events').children
const split=phases.map((_,j)=>operations.filter(r=>r[0]<=j+1).length)
 .reduce((a,n,j,arr)=>Math.abs(n-operations.length/2)<Math.abs(arr[a]-operations.length/2)?j:a,0)
phases.forEach((name,j)=>{
 const col=cols[j<=split?0:1]
 const h=document.createElement('h2')
 h.innerHTML='<span>'+String(j+1).padStart(2,'0')+'</span>'+tr(name)
 col.append(h)
 operations.forEach((op,k)=>{
  if(op[0]!==j+1)return
  const d=document.createElement('details')
  d.id='op-'+(k+1)
  d.innerHTML='<summary><code></code><span></span></summary><div class="note"><strong></strong><span></span><button></button></div>'
  const code=d.querySelector('code')
  code.textContent=op[2]==='—'?'#'+String(k+1).padStart(2,'0'):op[2].replace(' s',tr(' s| с| с'))
  if(op[2]==='—')code.className='sequence'
  d.querySelector('summary span').textContent=op[3+i]
  d.querySelector('strong').textContent=tr('TEST OBJECTIVE|ЩО ПЕРЕВІРЯЄМО|ЧТО ПРОВЕРЯЕМ')
  d.querySelector('.note span').textContent=op[6+i]
  const btn=d.querySelector('button')
  btn.textContent='▶ '+tr('Related scene|Пов’язаний кадр|Связанный кадр')+' · '+stamp(op[1])
  btn.onclick=()=>showFrame(op[1],d)
  d.ontoggle=expansionLabel
  col.append(d)
 })
})
expansionLabel()
function anchor(){
 const row=document.getElementById(location.hash.slice(1))
 if(row?.tagName==='DETAILS')row.open=true
 if(row&&row.id!=='mission'){movie()?.stop();model()?.stop()}
}
addEventListener('hashchange',anchor)
anchor()

const labels={
 target:'Fuel target|Ціль заправки|Цель заправки',transfers:'Transfers|Передачі|Передачи',flight:'Flight|Переліт|Перелёт',
 day:'Flight day|Доба польоту|Сутки полёта',range:'Earth · projected|Земля · проєкція|Земля · проекция',
 coast:'Cruise fuel|Паливо в польоті|Топливо в полёте',speed:'Speed|Швидкість|Скорость',
 heat:'Heat flux|Тепловий потік|Тепловой поток',alt:'Altitude|Висота|Высота',
 apo:'Apoapsis|Апоцентр|Апоцентр',next:'To reentry|До входу|До входа',
 start:'Ignition|Запуск двигунів|Пуск двигателей',burn:'Landing fuel use|На посадку|На посадку',
 sol:'Mars|Марс|Марс',mass:'Landing mass|Посадкова маса|Посадочная масса',fuel:'Fuel left|Залишок палива|Остаток топлива',
 arrival:'Arrival|Прибуття|Прибытие',entry:'Entry speed|Швидкість входу|Скорость входа',orbit:'Orbit mass|Маса на орбіті|Масса на орбите'
}
function metrics(s){
 const km=tr(' km| км| км'),ton=tr(' t| т| т'),seconds=tr('/s|/с|/с')
 switch(s.kind){
  case 'start':return [['target',fmt(1600)+ton],['transfers','11'],['flight','518 '+tr('days|діб|суток')]]
  case 'entry':return [['alt',fmt(s.values[0],2)+km],['speed',fmt(s.values[1],2)+km+seconds],['heat',fmt(s.values[2]*1000,1)+tr(' kW/m²| кВт/м²| кВт/м²')]]
  case 'orbit':return [['apo',fmt(57478)+km],['next',fmt(s.remaining,2)+tr(' h| год| ч')],['entry',fmt(4.8,2)+km+seconds]]
  case 'burn':return [['start',fmt(1.99,2)+km],['speed','557'+tr(' m| м| м')+seconds],['burn',fmt(41.02,2)+ton]]
  case 'surface':return [['sol','SOL '+s.sol],['mass',fmt(205.44,2)+ton],['fuel',fmt(28.33,2)+ton]]
  default:return [['day',(s.kind==='second'?'02':'01')+' / '+s.days],['range',fmt(s.distance,1)+tr(' M km| млн км| млн км')],
    s.kind==='second'?['arrival','14.10.2029']:s.kind==='brake'?['entry',fmt(7.60,2)+km+seconds]:['coast',fmt(379.5,1)+ton]]
 }
}
let last=''
function sync(){
 const m=mapMode?model():movie()
 if(!m?.sample)return
 if(!mapMode&&m.position>=184){
  if(last!=='summary'){
   $('#stats').innerHTML='<a href="#review" style="grid-column:1/-1">'+tr('Preflight review ↓|Перевірки перед стартом ↓|Проверки перед стартом ↓')+'</a>'
   last='summary'
  }
  return
 }
 const stats=metrics(m.sample()).map(([key,val])=>'<div><small>'+tr(labels[key])+'</small><b>'+val+'</b></div>').join('')
 if(stats!==last){$('#stats').innerHTML=stats;last=stats}
 if(mapMode){
  slider.value=m.position
  $('output').textContent=m.date().split('-').reverse().join('.')
  $('#run').textContent=m.active?'Ⅱ':'▶'
  $('#run').setAttribute('aria-label',m.active?tr('Pause|Пауза|Пауза'):tr('Play|Пуск|Пуск'))
 }
}
slider.setAttribute('aria-label',$('#orbit').textContent)
slider.oninput=()=>{model()?.seek(+slider.value);sync()}
$('#run').onclick=()=>{model()?.toggle();sync()}
$('#full').setAttribute('aria-label',tr('Fullscreen|На весь екран|На весь экран'))
$('#full').onclick=()=>model()?.full()
addEventListener('keydown',e=>{
 if(e.target.closest('button,input,a,summary')||$('#stage').getBoundingClientRect().bottom<0)return
 const w=(mapMode?calendar:film).contentWindow
 if(['Space','ArrowLeft','ArrowRight','KeyM','KeyF','Home','End'].includes(e.code)){
  e.preventDefault()
  w.document.querySelector('canvas')?.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:e.key,code:e.code,shiftKey:e.shiftKey}))
 }
})
function stop(){movie()?.stop();model()?.stop()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe($('#stage'))
film.onload=()=>{if(mapMode||$('#stage').getBoundingClientRect().bottom<0)movie()?.stop();sync()}
film.src='film.html?lang='+lang+(location.hash&&location.hash!=='#mission'?'&render':'')
setInterval(sync,150)

// Status applies to the statement in this row, not to hardware readiness.
const reviews=[
 [0,15,'Propellant transfer|Дозаправка|Дозаправка','11 transfers to reach 1,600 t, assuming 50 t aboard, up to 150 t per flight and 5% losses.|11 передач до цілі 1 600 т за початкових 50 т, до 150 т за рейс і втрат 5%.|11 передач до цели 1 600 т при начальных 50 т, до 150 т за рейс и потерях 5%.'],
 [2,21,'Cryogenic storage|Кріосистема|Криосистема','Measure boil-off and cooling power over 518 days. The model assumes zero cruise loss.|Виміряти випаровування й потужність охолодження за 518 діб. У моделі втрати за час перельоту нульові.|Измерить испарение и мощность охлаждения за 518 суток. Модель предполагает нулевые потери в перелёте.'],
 [1,20,'Starlink','SL1 supplies cooling power before separation. SL2 and SL3 relay data from Mars orbit.|SL1 живить кріосистему до відокремлення. SL2 і SL3 передають дані з орбіти Марса.|SL1 питает криосистему до отделения. SL2 и SL3 передают данные с орбиты Марса.'],
 [0,32,'Thermal protection|Теплозахист|Теплозащита','Peak heat fluxes of 550 and 157.5 kW/m² for the two passes. Tile temperatures remain unverified.|Піки теплового потоку за два проходи — 550 і 157,5 кВт/м². Температуру плиток ще слід перевірити.|Пики теплового потока за два прохода — 550 и 157,5 кВт/м². Температуру плиток ещё предстоит проверить.'],
 [1,42,'Landing site|Місце посадки|Место посадки','Korolev crater is a candidate. Verify reachability against terrain and navigation errors.|Кратер Корольова — кандидат. Перевірити досяжність з урахуванням рельєфу й похибок наведення.|Кратер Королёва — кандидат. Проверить достижимость с учётом рельефа и ошибок наведения.'],
 [2,3,'Landing rods|Посадкові опори|Посадочные опоры','Load-test all six rods on ice. Measure penetration, tilt and hull clearance.|Випробувати шість опор на льоду під навантаженням. Виміряти заглиблення, нахил і зазор під корпусом.|Испытать шесть опор на льду под нагрузкой. Измерить заглубление, наклон и зазор под корпусом.'],
 [2,51,'Optimus','Test traction, drive temperatures and autonomous solar film deployment in simulated Martian conditions.|Перевірити зчеплення з льодом, температуру приводів та автономне розгортання сонячної плівки в умовах, наближених до марсіанських.|Проверить сцепление со льдом, температуру приводов и автономное развёртывание солнечной плёнки в условиях, близких к марсианским.']
]
const statusLabels=['Calculated|Розраховано|Рассчитано','Proposed|Запропоновано|Предложено','Test required|Потребує випробувань|Требует испытаний']
const review=$('#review')
review.innerHTML='<h2>'+tr('Preflight engineering review|Що перевірити до старту|Что проверить до старта')+'</h2>'
for(const [status,id,name,detail] of reviews){
 const row=document.createElement('a')
 row.href='#op-'+id
 row.innerHTML='<b>'+tr(name)+' ↗</b><span class="state'+status+'">'+tr(statusLabels[status])+'</span><span>'+tr(detail)+'</span>'
 row.onclick=()=>{document.getElementById('op-'+id).open=true}
 review.append(row)
}
const reviewLink=document.createElement('a')
reviewLink.href='#review'
reviewLink.textContent=tr('Preflight review ↓|До перевірок перед стартом ↓|К проверкам перед стартом ↓')
$('#intro').append(' ',reviewLink)
