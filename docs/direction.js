// All progress values come from the narration clock. Scene drawings use a 1920×1080 stage.
function direct(n,j,at,span,p){
 const u=Math.max(0,j),f=span(u,u+1),ease=smooth(f),phase=time%1
 const title=(a,b)=>{txt(a,100,83,24,blue,'left');txt(b,98,139,36,'#c4d6e4','left')}
 const flow=(x,y,X,Y,color,active=true)=>{
  line([[x,y],[X,Y]],color+'88',4)
  if(active)for(let i=0;i<4;i++){let k=(phase+i)/4;dot(mix(x,X,k),mix(y,Y,k),6,color)}
 }
 const rows=(items,sel,x=1040,y=330,dy=91)=>{
  items.forEach((v,k)=>{let on=sel===k;box(x,y+k*dy,740,dy-12,on?'#13314d69':'#0a1a2b10',12,on?blue:'#213850',2)
   dot(x+34,y+k*dy+dy/2-6,on?8:5,on?yellow:gray)
   txt(v,x+64,y+k*dy+dy/2-6,32,on?white:gray,'left');glass37(x,y+k*dy,740,dy-12)})
 }
 function space(x,y,r){tr(x,y,1,()=>sphere(r,37+time*.06,B))}
 function loadout(stage){
  tr(473,557,.725,()=>ship(stage))
 }
 function robot(x,y,k,s=1,w=0){tr(x,y,k,()=>bot(0,0,0,s,s,w,time*5,1))}
 function moduleBox(x,y,w,h,col,name){
  box(x,y,w,h,grad(x,y,x,y+h,'#2a4054','#0b1929','#162e43'),10,col,3)
  for(let a of [x+14,x+w-14])for(let b of [y+14,y+h-14])dot(a,b,5,gray)
  txt(name,x+w/2,y+h/2,29,col)
 }
 if(n===1){
  if(u<2){cover33(false,2.9*span(0,2));return}
  intro38(u,f)
  txt('МАРС  /  2027',1040,147,32,blue,'left')
  txt(u<5?'До наступного вікна':u<8?'Переліт до Марса':'Місяць на аналіз даних',1040,231,53,white,'left')
  rows(['Грудень 2026 – січень 2027   ·   Закриття','31.05.2027   ·   Відліт','01.11.2028   ·   Посадка','Грудень 2028 – березень 2029   ·   Нове вікно'],[0,3,2,1,1,2,2,3,-1,-1][u-2],1040,317)
  txt(u<5?'Орбітальна дозаправка':u<10?'518 діб до Марса':u===10?'Пріоритет «Артеміди»':'Вантажний Starship  /  Starlink',1040,787,40,green,'left')
 }else if(n===2){
  if(u<6){
   let launch=u>=3,d=launch?span(3,6):span(0,2)
   box(0,0,1920,1080,grad(0,0,0,900,'#0d223c','#5489ae','#e2ceb9'))
   for(let k=0;k<4;k++)box(0,788+k*33,1920,34,['#8d9ba4','#596879','#475566','#202e3d'][k])
   let y=launch?771-470*d:771-240*(1-smooth(d))
   target34('plume',620,y+16,43);if(launch||d<.98)engines40(620,y,.65,806-y,launch)
   if(launch){
    stack40(620,y,.65,470)
    for(let i=0;i<65;i++){let a=(d*2+i*.387)%1;dot(620+(i%2?1:-1)*(65+a*(340+i*10)),795-4*a*(1-a)*(70+i*4),4+i%9,'#53463c')}
   }else tr(620,y-418*.65,.65,()=>ship(0,true))
   txt(launch?'Super Heavy  /  2023':'SN15  /  2021',980,314,51,white,'left')
   txt(['Вибір майданчика','Посадка на бетон','Де знайти рівну поверхню?','Перший спільний старт','Уламки бетону','Ризик для корабля'][u],980,410,40,yellow,'left')
   txt('Схематична реконструкція',980,487,26,white,'left')
  }else{
   title('72,77° ПН. Ш.  /  МАРС','Кратер Корольова')
   let k=span(6,9)
   space(425,520,287)
   craterView38(u,f)
   txt(['Постійний водяний лід','Пошук рівної ділянки','Лід або реголіт?','Вода під посадковим майданчиком','Амортизація та фіксація'][u-6],1240,814,37,yellow)
   txt(u===6?'Mars Express':'Пошук ділянки  /  умовна позначка',1240,173,26,gray)
  }
 }else if(n===3){
  title('ПОСАДКОВА ОПОРА  /  КОНЦЕПЦІЯ','Шість сталевих стрижнів')
  let d=span(1,4),hot=step(u+f,6,7)*(1-step(u+f,7,8))
  oval(417,524,266,266,'#122b3d');oval(417,524,237,237,dark)
  for(let i=0;i<6;i++){let a=i*pi/3;tr(417,524,1,()=>{
   box(218,-9,19,18,'#648499',2)
   dot(218,0,13,i===0?yellow:blue)
  },a)}
  // Three sea-level and three vacuum bells, schematic aft view.
  for(let i=0;i<6;i++){
   let a=i*pi/3+pi/6,r=i%2?70:144,x=417+r*cos(a),y=524+r*sin(a),w=i%2?43:74
   dot(x,y,w,grad(x-w,y-w,x+w,y+w,...steel))
   dot(x,y,w-5,'#0b1420')
   for(let j=0;j<16;j++){let b=j*pi/8;line([[x+.4*w*cos(b),y+.4*w*sin(b)],[x+.9*w*cos(b),y+.9*w*sin(b)]],'#385269',2)}
   dot(x,y,w*.39,'#526373');dot(x,y,w*.33,ink)
  }
  txt('Вид знизу  ·  опори всередині',417,844,31,white)
  line([[648,524],[835,524],[952,410],[1100,410]],yellow,2,[6,9])
  box(905,544,862,300,grad(0,544,0,844,'#fffefb','#edf2f6','#c8d6e3'),8)
  let y=348+295*smooth(d);target34('tip',1170,y+118,34);target34('shoulder',1170,y,69)
  for(let side of [-1,1]){
   let x=1170+side*73
   if(hot)glow(x,621,120,'#ff9e4288')
   if(u>=6){let z=step(u+f,6,7)
    for(let h=0;h<18;h++) {
     let depth=544+h*13
     let m=1170+side*(depth<644?74:52)
     if(h/18<z)box(m-6,depth,12,12,1-h/18<step(u+f,7,8)?white:'#1ac8fe',3)
    }
   }
  }
  box(1102,231,136,y-231,grad(1102,0,1238,0,...steel))
  box(1125,y,90,139,grad(1125,0,1215,0,...steel))
  line([[905,544],[1767,544]],white,3)
  if(u<6){
   let z=cl((348+295*smooth(d)+139-544)/238)
   txt('Опір льоду · схема',1535,650,29,ink)
   for(let i=0;i<10;i++)box(1360+i*35,690,28,46,i<Math.ceil(10*z*z)?yellow:'#183954',5)
  }
  txt(['Монтаж','Входження','Зростання опору','Гальмування','Фіксація','Лід навколо опори','Танення','Замерзання'][u],1535,789,34,ink)
 }else if(n===4){
  if(u>=4)title('ПЕРШИЙ ПРОХІД  /  РОЗРАХУНОК','Як зберегти штатний теплозахист?')
  if(u<4){
   const t=u<2?3+7*span(0,2):10+4*span(2,3)
   missionOrbit(t)
   burnDetail(t)
  }else{
   tr(726,-132,3.1,()=>heatChart(19+5*span(4,6)))
   txt('97 %',1512,445,94,aqua);txt('земного піка',1512,546,40,white);txt('550 / 566,9 кВт/м²',1512,617,32,gray)
  }
 }else if(n===5){
  title('КРІОГЕННЕ ЗБЕРІГАННЯ','Дві системи для різних етапів')
  for(let i=0;i<2;i++){
   let x=155+i*415,h=i?380:1600
   box(x,289,280,382,'#0c1f32',65,blue,4)
   let level=i?mix(1,380/1600,step(span(1,2),0,1)):u<6?1:.2+.8*span(6,9)
   c.save();c.beginPath();c.roundRect(x+10,299,260,362,52);c.clip()
   if(level>0)box(x+10,661-362*level,260,362*level,grad(0,303,0,660,'#1367ac','#4bd6cf'))
   c.restore()
   txt(Math.round(1600*level).toLocaleString('uk-UA')+' т',x+140,454,50);if(!i&&u>=6)txt('Накопичення',x+140,536,25,white);txt(i?(u<2?'Розгін':'Після розгону'):'На орбіті Землі',x+140,732,32,gray)
  }
  rows(['Орбітальний танкер','Бортова система · 518 діб','6 робочих + 2 резервні','Маса системи · 2,94 т','Випробування з «Артемідою»'],[0,1,1,1,2,3,4,0,4][u],989,249)
  cryo35(u,f)
  for(let i=0;i<2;i++){
   let x=155+i*415
   for(let side of [-1,1]){
    let X=x+140+side*153
    if(i===0||u>=2)flow(X,506-side*138,X,506+side*138,i?aqua:blue,true)
   }
  }
 }else if(n===6){
  sceneSix(u,f,span)
 }else if(n===7){
  title('ВАНТАЖНИЙ ВІДСІК  /  01',u<5?'Контейнери у форматі Starlink':u<10?'Оптимус і його спорядження':'Робота під час перельоту')
  if(u<5){
   cargo35(u,f)
  }else if(u<10){
   box(168,246,710,606,'#0a1724',28,gray,3)
   robot(516,565,1.46,span(6,8),sin(pi*span(4,7)))
   rows(['Серійний Optimus','Скафандр SpaceX','Мотузкова драбина','Сонячна плівка'],Math.max(0,u-6),984,309)
   if(u===8)ladder(1337,675,852,span(8,9))
   if(u===9){
    for(let i=0;i<4;i++){
     const x=1088+i*137
     box(x,694,126,126,'#193858',4,blue,2)
     for(let k=1;k<6;k++)line([[x+21*k,694],[x+21*k,820]],'#376193',1)
     txt('100 м²',x+63,760,24,white)
    }
    txt('Варіант із резервом   /   4 × 100 м²',1360,862,26,aqua)
   }
  }else{
   section35(26,[1,2,3,4])
   let x=790+250*span(10,11)
   target34("service",x,507+24*sin(time),68);line([[525,434],[x-120,391],[x,520]],gray,4)
   robot(x,507+24*sin(time),1.13,1,.72)
   if(u>10){dot(1610,445,109,blue);flow(1500,447,x+112,447,yellow);txt('Земля',1610,624,36)}
   txt(u===10?'Обслуговування у відкритому космосі':'Передавання нових навичок',1200,810,36,yellow)
  }
 }else if(n===8){
  title('ОПТИМУС  /  ЗАХИСНЕ СПОРЯДЖЕННЯ','Адаптація корабельного скафандра')
  tr(532,566,1.65,()=>bot(0,0,0,span(0,1),span(5,6),.15+.14*sin(time*2),time*4,1))
  rows(['Корабельний скафандр','2 кПа · тестовий надлишковий тиск','Рухливість суглобів','Циркуляція повітря','Електричний роз’єм','−75 °C · підігрів рук і стоп'],u,1010,257)
  let [x,y]=[[552,415],[521,535],[431,513],[520,469],[572,609],[579,838]][u]
  line([[x,y],[834,y],[942,295+91*u],[1000,295+91*u]],yellow,2)
  target34('gear',x,y,30)
  if(u===3)for(let s of [-1,1])flow(532+s*21,600,532+s*21,418,blue)
  if(u===5)for(let i of [-1,1]){glow(532+i*44,827,75,'#ff6c3688');glow(532+i*85,637,64,'#ff883399')}
 }else if(n===9){
  title('ВАНТАЖНИЙ ВІДСІК  /  02',u<4?'Лабораторія':u<9?'Мініфабрика палива  ·  опція':u===9?'Розвантаження   /   опція':'Паралельна підготовка')
  if(u<4){
   labView(u,f)
  }else if(u<9){
   let x=span(4,9)
   moduleBox(716,403,503,176,green,'Енергія + переробка')
   for(let k=0;k<2;k++){
    let y=342+304*k
    if(u>=5+k){moduleBox(104,y-61,350,122,blue,k?'CO₂  /  атмосфера':'H₂O  /  лід');flow(454,y,716,462+k*65,blue)}
    if(u>=8){flow(1219,462+k*65,1450,y,yellow);moduleBox(1450,y-61,364,122,yellow,k?'O₂  /  кисень':'CH₄  /  метан')}
   }
   txt('Поза базовим масовим балансом',960,817,33,gray)
  }else if(u===9){
   lowerCargo(f)
  }else{
   loadout(9)
   rows(['SpaceX   /   корабель','Tesla   /   Оптимус','Марсіанська спільнота   /   досліди'],Math.min(2,Math.floor(f*3)),884,350,116)
  }
 }else if(n===10){
  title('БАЗОВА КОНФІГУРАЦІЯ','Комплектування Старшипа')
  const stages=[4.8,9.35,9.35,14,25.7,26]
  let stage=mix(stages[Math.min(u,5)],stages[Math.min(u+1,5)],ease)
  if(u===0)stage=4.8
  if(u===1)stage=4.8
  if(u===2)stage=4.8+4.55*ease
  section35(stage,u<3?0:u===3?Math.ceil(ease*5):5)
  if(u===2&&stage<8.6)for(let i=0;i<6;i++)pin(471+49*cos((i+.24)*pi/3),851,4,13)
  rows(['6 сталевих стрижнів','Кріосистема  ·  6 + 2','3 супутники Starlink','2 контейнери'],u-1,917,259,102)
  if(u>=1&&u<=2){
   let [x,y]=[[475,855],[473,583],[472,423],[470,381]][u-1]
   let sx=mix(877,x,ease),sy=mix(202+u*102,y,ease)
   flow(884,202+u*102,x,y,aqua)
   tr(sx,sy,1-.8*ease,()=>{
    if(u===1)for(let a=0;a<6;a++)pin(-51+18*a,-48,11,96)
    if(u===2)box(-42,-24,84,48,aqua,6)
    if(u===3)for(let a=-1;a<=1;a++)sat(0,a*35,0,2)
    if(u===4){box(-73,-52,146,47,yellow,4);box(-73,0,146,47,green,4)}
   })
  }
  if(u===3||u===4){txt("SL1   →   SL2   →   SL3",1265,736,38,blue);txt("Один стовпчик   ·   прохід до воріт",1265,808,29,gray)}
  if(u===3||u===4){line([[518,432],[700,507],[804,507]],gray,1.5);txt('Ворота',705,549,25,blue);if(u===4)txt('Висувні рейки   /   опція',530,730,24,aqua)}
  if(u>=5){txt('12 210 кг',920,742,76,yellow,'left');txt('Обладнання та вантаж разом із супутниками',920,825,32,white,'left')}
 }else if(n===11){
  if(u===0){
   let y=855-490*ease
   box(0,0,1920,1080,grad(0,0,0,1080,'#061020','#3474a4'))
   stack40(960,y,.38,288)
   engines40(960,y,.38,282,true)
   txt('Старт із Землі',155,221,51,white,'left')
  }else if(u<6){
   title('НИЗЬКА НАВКОЛОЗЕМНА ОРБІТА',u===1?'Стикування спинами':u<4?'Передавання палива':'Розстикування')
   let sep=1-span(1,2)+span(4,5),tank=span(2,3),dy=87*sx38*1.13+78*smooth(sep)
   for(let k of [-1,1]){
    let y=522+k*dy;if(k===-1)target34('ship',863,y,83)
    tr(863,y,1.13,()=>dockSide(k,tank))
    txt(k<0?'Танкер':'Старшип',1510,y-29,35,white,'left')
    txt((k<0?'Запас':'Прийнято')+' · '+Math.round(1600*(k===1?tank:1-tank))+' т',1510,y+26,28,aqua,'left')
   }
   if(u===2||u===3){flow(847,471,847,573,aqua,u===2);flow(880,471,880,573,blue,u===2)}
   txt(u===5?'Кріосистема танкера залишається біля Землі':'Вид збоку  /  плавники в горизонтальній площині',960,868,29,blue)
  }else {calendar(3+3.5*span(6,12));work40(u,time-at(11))}
 }
}

function missionOrbit(t,d=convert(t,0),windowOnly=false){
 c.drawImage(bg,0,0,960,900,0,0,960,900)
 panel(0,d,t,windowOnly)
}
function burnDetail(t){
 const {spin,fire}=retroCue(t)
 txt('ПЕРШИЙ ВХІД  /  ШВИДКІСТЬ',1390,133,30,blue)
 txt('10,07  →  7,60 км/с',1390,227,58,white)
 line([[1090,344],[1690,344]],yellow,3)
 line([[1666,328],[1690,344],[1666,360]],yellow,3)
 target34("detailShip",1260+217*step(t,10,14),483,85)
 engine(1260+217*step(t,10,14),483,spin,fire,yellow,3.1)
 txt('Гальмування  ·  Δv ≈ 3 км/с',1390,672,43,yellow)
 txt('Два атмосферні проходи',1390,764,36,gray)
}
