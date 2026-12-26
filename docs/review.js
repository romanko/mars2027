// Film time is distinct from mission time. Numbers refer to operations.js.
let selectedTest=0
const tests=[
 [8,1],[11,11],[15,13],[20,15],[27,12],[34,7],[39,2],
 [46,4],[51,5],[57,6],[63,17],[67,18],[70,20],[73,21],[76,25],
 [78.6,27],[86,29],[89,32],[94,34],[97,36],[104,39],
 [110,43],[114,46],[117,47],[121,51],[127,52],[131,53],[137,54],
 [143,55],[148,56]
]
const langIndex=['en','uk','ru'].indexOf(locale)
const words=s=>s.split('|')[langIndex]||s.split('|')[0]
function reviewText(value,x,y,size,width,color=white,align='left',bold=580){
 c.save()
 c.font=bold+' '+size+'px system-ui'
 c.textBaseline='middle';c.textAlign=align;c.fillStyle=color
 c.fillText(value,x,y,width);c.restore()
}
function wrapped(value,x,y,width){
 c.save();c.font='500 30px system-ui'
 let parts=value.split(' '),rows=['']
 for(const part of parts){
  const next=(rows.at(-1)+' '+part).trim()
  if(c.measureText(next).width>width)rows.push(part)
  else rows[rows.length-1]=next
 }
 rows.forEach((line,j)=>reviewText(line,x,y+(j-(rows.length-1)/2)*35,30,width,white,'left',500))
 c.restore()
}
function captionBand(s,d){
 box(0,900,1920,180,'#06101b')
 line([[0,901],[1920,901]],'#32526c',2)
 // Leave explicit timeline selections on their original engineering check.
 if(!selectedTest && s>=60.5 && s<67){
  reviewText(words('CONTAINERS 01 + 02|КОНТЕЙНЕРИ 01 + 02|КОНТЕЙНЕРЫ 01 + 02'),66,941,26,442,blue)
  reviewText(words('Proposal|Пропозиція|Предложение'),66,986,34,442,yellow)
  wrapped(words('To reduce the workload on SpaceX engineers, volunteers from Tesla and the Mars Society could prepare both containers.|Щоб зменшити навантаження на інженерів SpaceX, підготовку обох контейнерів можна доручити ентузіастам із Tesla та Марсіанської спільноти.|Чтобы снизить нагрузку на инженеров SpaceX, подготовку обоих контейнеров можно поручить энтузиастам из Tesla и Марсианского общества.'),555,966,1295)
 }else if(selectedTest||(s>=8&&s<153)){
  const id=selectedTest||tests.findLast(([at])=>s>=at)[1],op=operations[id-1]
  const code=op[2]==='—'?'':('   ·   '+op[2].replace(' s',words(' s| с| с')))
  reviewText(words('TEST|ПЕРЕВІРКА|ПРОВЕРКА')+' '+pad(id)+code,66,938,24,570,blue)
  reviewText(op[3+langIndex],66,986,33,616,yellow)
  wrapped(op[6+langIndex],721,966,1136)
 }else{
  reviewText(words('MISSION CONCEPT|ПРОЄКТ МІСІЇ|ПРОЕКТ МИССИИ'),80,945,25,500,blue)
  reviewText(words('One Starship  /  Three Starlinks  /  Two containers  /  One Optimus|Один Starship  /  Три Starlink  /  Два контейнери  /  Один Optimus|Один Starship  /  Три Starlink  /  Два контейнера  /  Один Optimus'),80,990,34,1760)
 }
 const x=v=>106+1708*cl(v/Z)
 line([[106,1036],[1814,1036]],'#516479',4)
 for(let j=0;j<events.length-1;j++){
  const a=events[j],b=events[j+1]
  if(d>a)line([[x(a),1036],[x(Math.min(d,b)),1036]],[gray,yellow,orange,green][j],5)
 }
 events.forEach((v,j)=>{
  dot(x(v),1036,6,white)
  reviewText(L(dateStr(v)),x(v)+(j===2?-9:j===3?9:0),1060,19,170,gray,j===2?'right':j===3?'left':'center')
 })
 dot(x(d),1036,10,yellow)
}
function recap(){
 c.drawImage(sky,0,0)
 reviewText(words('Data to return to Earth|Дані для передачі на Землю|Данные для передачи на Землю'),140,153,58,1560)
 ;[21,22,32,38,47,53].forEach((id,j)=>{
  let x=140+j%2*825,y=325+160*Math.floor(j/2)
  reviewText('#'+id,x,y,30,88,blue)
  reviewText(operations[id-1][3+langIndex],x+100,y,37,660)
  line([[x,y+61],[x+735,y+61]],'#32485b',2)
 })
}
function summaryCard(){
 c.drawImage(sky,0,0)
 reviewText(L('Mars-2027').toUpperCase()+'   /   '+words('MISSION SCENARIO|СЦЕНАРІЙ МІСІЇ|СЦЕНАРИЙ МИССИИ'),200,105,30,1500,blue)
 const rows=[
 ['Earth departure|Відліт від Землі|Отлёт от Земли','31.05.2027'],
 ['Target landing date|Цільова дата посадки|Целевая дата посадки','01.11.2028'],
 ['Cruise to first entry|Переліт до першого входу|Перелёт до первого входа',words('518 days|518 діб|518 суток')],
 ['Modeled propellant at landing|Розрахунковий залишок палива|Расчётный остаток топлива',words('28.33 t|28,33 т|28,33 т')],
 ['Data sets for Earth|Набори даних для Землі|Наборы данных для Земли','6']
 ]
 rows.forEach(([title,v],j)=>{
  const y=230+106*j
  reviewText(words(title),200,y,39,1070)
  reviewText(v,1720,y,41,425,blue,'right')
  line([[200,y+54],[1720,y+54]],'#2b4154',2)
 })
 reviewText(words('Goal: verify receipt of flight and surface data on Earth|Мета — підтвердити отримання на Землі даних польоту й роботи на поверхні|Цель — подтвердить получение на Земле данных полёта и работы на поверхности'),200,800,43,1550,yellow)
}
