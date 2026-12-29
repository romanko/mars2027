// Conceptual test bench. The same assemblies appear in the lab and on the ice.
function waterBench(progress,active,apron=false){
 const metal=(x,y,w,h)=>box(x,y,w,h,grad(x,y,x+w,y,...steel),6,ink,2)
 const pipe=pts=>{line(pts,ink,17);line(pts,gray,11);line(pts,aqua,4)}
 const drill=93,level=376,down=90*progress
 box(apron?-300:0,level,apron?1209:909,95,grad(0,level,0,471,'#d6f2ff','#4388bc','#174d7f'),6)
 for(let j=0;j<6;j++)line([[j*148,408],[j*148+75,418],[j*148+84,444]],'#e0f6ff73',2)
 for(let x of [23,185,299,501,624,858])metal(x,312,17,64)
 box(10,305,860,18,gray,4,ink,2)
 for(let x of [38,148])metal(x,40,14,265)
 box(25,33,149,18,gray,4)
 box(-10,129,58,80,ink,6,gray,2);dot(12,150,8,active?green:yellow);dot(12,185,10,blue)
 metal(70,54+down,60,87)
 for(let i=0;i<5;i++)box(76+i*10,62+down,5,52,ink)
 metal(86,141+down,28,185)
 for(let i=0;i<11;i++){
  let y=143+down+i*16+(active?time*48%16:0)
  line([[77,y],[122,y+10]],ink,9);line([[77,y],[122,y+10]],white,4)
 }
 poly([[82,326+down],[118,326+down],[100,349+down]],gray,ink,2)
 if(progress>.56)glow(100,414,44,'#ffb94999')
 pipe([[156,395],[172,395],[172,203],[351,203]])
 metal(298,245,185,60)
 box(303,164,183,89,grad(0,164,0,253,...steel),16,ink,3)
 for(let j=0;j<8;j++)box(395+j*10,173,5,70,'#314f67')
 dot(341,208,56,gray);dot(341,208,48,ink)
 tr(341,208,1,()=>{for(let j=0;j<6;j++)tr(0,0,1,()=>box(7,-6,33,13,aqua,6),j*pi/3)},active?time*3:0)
 dot(341,208,10,white)
 pipe([[341,151],[341,112],[543,112],[543,168]])
 metal(517,161,54,133)
 for(let j=0;j<7;j++)box(515,175+j*15,58,6,'#35516b')
 pipe([[569,238],[674,238]])
 metal(659,67,181,238)
 for(let y of [101,266])box(655,y,189,10,'#385373',3)
 box(717,122,62,133,ink,8)
 let h=active?77+6*sin(time):0
 box(724,248-h,48,h,blue,4)
 for(let j=0;j<7;j++)line([[718,137+j*17],[735,137+j*17]],white,2)
 box(640,53,64,43,ink,6,gray,2);dot(657,74,7,active?green:yellow);line([[671,74],[693,74]],gray,5)
}
function labView(u,f){
 if(u===0||u===3){
  for(let k=0;k<(u===0?1:3);k++)tr(478, u===0?456:291+k*171,1,()=>{
   crate(0,0,890,126,k?'Додаткові випробування':'Лабораторія',k?gray:green,k?'+':'02')
  },0,k?step(f,.18*k,.18*k+.32):1)
  txt(u===0?'Формат Starlink':'Додаткові контейнери  ·  за потреби',960,840,34,gray)
  return
 }
 tr(361,483,1.58,()=>bot(0,0,0,1,1,0,0,1,false,{pitch:.25,panel:u===2?step(f,0,.15):0}))
 tr(560,277,1.22,()=>waterBench(u===1?0:step(f,0,.36),u===2&&f>.33,true))
 for(let [x,s] of [[680,'Термобур'],[1090,'Насос і фільтр'],[1480,'Бак для води']])txt(s,x,234,32,blue)
 txt('Приклад випробування  ·  водопостачання бази',1030,868,32,white)
}
function dockSide(k,tank){
 // The flap span is perpendicular to this view. Only the near edge is visible.
 c.scale(1,k*sx38)
 tr(0,0,1,()=>ship(0,false,true),pi/2)
 shield40()
 box(-83,-80,166,9,'#273e56',2,gray,1)
 box(-44,-87,88,10,steel[2],2)
 for(let i=0;i<2;i++){
  let x=-317+i*266,w=i?202:250
  box(x,-48,w,96,ink,23)
  const fill=(w-10)*(k===1?tank:1-tank)
  if(fill>0)box(x+5,-43,fill,86,i?blue:aqua,19)
  tr(x+w*.68,0,1,()=>{c.scale(1,k);box(-39,-20,78,40,ink,10);txt(i?'CH₄':'O₂',0,0,24,white)})
 }
 for(let [x,w] of [[-410,87],[305,84]]){
  poly([[x,-9],[x+w-16,-9],[x+w,0],[x+8,9]],grad(0,-9,0,9,...steel),ink,1)
 }
}
function fieldTest(j,f){
 if(j<2){
  txt('Випробування на льоду',1160,122,58,white)
  tr(383,434,1.54,()=>bot(0,0,0,1,1,0,0,1,false,{pitch:.32,panel:j?1:smooth(f)}))
  tr(578,222,1.22,()=>waterBench(j===0?smooth(f):1,j>0,true))
  txt(j?'Перевірка подачі води  ·  приклад':'Розгортання стенда',1140,850,36,blue)
 }else{
  c.drawImage(snow,0,0)
  poly([[532,906],[811,740],[1032,683],[1200,611],[1517,590],[1920,541],[1920,906]],grad(0,560,0,906,'#a76341','#522e25'))
  for(let k=0;k<55;k++)oval(1140+k*14,692+119*sin(4*k)**2,5+k%12,4+k%6,'#44281e88')
  let x=j===2?320+690*smooth(f):1010
  tr(x,678,.74,()=>bot(j===2?sin(27*f):0))
  if(j===3)tr(1290,676,1,()=>{
   for(let s of [-1,1])line([[0,0],[s*71,95]],white,8)
   box(-62,-34,124,70,ink,6,gray,3);dot(-35,-5,7,green)
   line([[0,-25],[0,-33-140*smooth(f)]],gray,7)
   oval(0,-33-140*smooth(f),35,10,white)
   poly([[60,-18],[182,-54],[187,7],[65,36]],'#193e69',blue,3)
  })
  txt(j===2?'Якщо дістанемося відкритого ґрунту':'Автономна станція на ґрунті  ·  опція',960,117,49,white)
 }
}
function recap(j,f){
 if(j<=0){
  txt('Що використаємо повторно',960,130,55,white)
  tr(355,508,.62,()=>ship(26))
  starModel(c,960,499,1.13,1,-.25,.44,1)
  tr(1515,507,1.45,()=>bot(0,0,0,1,1,0,0,1))
  ;['Вантажний відсік','Панелі Starlink','Серійний Оптимус'].forEach((s,i)=>txt(s,[337,966,1515][i],848,35,i===Math.floor(f*3)?yellow:white))
 }else if(j===1){
  txt('Пріоритет місячної програми',960,138,55,white)
  tr(858,504.5-87*sx38*1.12,1.12,()=>dockSide(-1,0))
  tr(858,504.5+87*sx38*1.12,1.12,()=>dockSide(1,0))
  txt('Танкер',1480,407,35,blue,'left');txt('Старшип',1480,602,35,blue,'left')
  txt('Орбітальна дозаправка  ·  спільна технологія',960,815,39,white)
 }else if(j===2){
  intro38(8,f)
  txt('1 листопада 2028',1385,310,58,white)
  txt('Посадка у кратері Корольова',1385,403,37,blue)
  line([[1085,502],[1685,502]],gray,3);dot(1085,502,10,yellow);dot(1085+600*f,502,9,green)
  txt('Грудень 2028',1385,606,53,green)
  txt('Наступне стартове вікно',1385,683,35,white)
 }else if(j===3){
  surfaceShot(44.81,true)
  tr(1004,755,.14,()=>waterBench(1,true))

  txt('До грудня 2028 року',1240,148,51,white)
  tr(929,383,1,()=>{
   oval(0,0,209,130,'#779abd');oval(0,0,206,127,ink)
   tr(0,0,1,()=>sphere(114,33,B))
   for(let k=0;k<2;k++){
    let a=time*.46+k*pi,x=207*cos(a),y=129*sin(a)
    sat(x,y,a,2.1);txt('SL'+(2+k),x,y+(y>0?44:-43),22,yellow)
   }
  })
  ;['Два супутники на орбіті','Старшип на льоду','Сонячна електростанція','Лабораторія','Оптимус випробовує вузли'].forEach((s,i)=>{let on=f>=[0,.36,.50,.64,.73][i];dot(1230,258+70*i,7,on?green:gray);txt(s,1257,258+70*i,32,on?white:gray,'left')})
  glass37(638,67,1207,554)
 }else{
  txt('Дані для наступних стартів',960,127,59,white)
  tr(184,353,.82,()=>waterBench(1,true))
  tr(1580,526,.68,()=>ship(0))
  line([[976,524],[1376,524]],blue,4)
  for(let i=0;i<3;i++)dot(976+400*((time*.6+i/3)%1),524,9,aqua)
  txt('Марс  ·  результати випробувань',551,843,35,white)
  txt('Земля  ·  підготовка кораблів',1505,843,35,white)
 }
}
