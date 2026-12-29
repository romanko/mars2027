// Coordinates below are local to the active canvas transformation.
function twin34(x,y,k,d,Y,P,m,jet=0,scale=false){
 starModel(c,x,y,k,d,Y,P,m,0,jet,false,scale)
 function pin34(name,a,b,h=0,r=25){
  const u=a*cos(Y)-b*sin(Y),v=a*sin(Y)+b*cos(Y)
  target34(name,x+k*u,y+k*(v*cos(P)-h*sin(P)),r)
 }
 let span=cl((d-.22)/.78),tip=scale?G38.span*49/G38.width:28+226*span
 pin34('sl',0,0,0,Math.min(148,52*k))
 pin34('mod',0,0,12+52*(1-m),Math.min(109,21*k))
 for(let h of [-1,1]){
  pin34(h<0?'left':'right',h*(28+tip)/2,0,0,Math.max(22,k*20))
  pin34(h<0?'lEnd':'rEnd',h*tip,0)
 }
 pin34('engine',-3,44,4,26)
 pin34('port',0,-49,2)
}
function sceneSix(u,f,span){
 const r=score.cues[cueIndex],t=r?time-r.startSample/24000:0
 const text=['Хто забезпечить зв’язок із Землею?','Модуль далекого зв’язку','Модифікація супутника','Один модуль для трьох супутників','Трос із кабелем живлення','Зв’язок із Землею та живлення','Енергія для кріосистеми','Малі корекції траєкторії']
 type33('STARLINK V3    /    SL1',104,77,28,blue,'left',true)
 type33(u===3?'Адаптація для Марса':text[u],100,148,54)
 if(u===3){
  const open=step(f,0,.92)
  twin34(960,513,4.77-1.72*open,.22+.78*open,-.41+.27*open,.64-.21*open,1)
  type33('Два сонячні крила    /    модуль далекого зв’язку',960,839,31,gray,'center')
  return
 }
 if(u<4){
  let d=1-step(span(0,2),.25,.59),kit=u===0?0:u===1?.04+.96*step(t,1.42,3.6):1
  let k=1.97+2.8*(1-d),x=639-28*(1-d),y=517
  twin34(x,y,k,d,-.23-.18*(1-d),.64,kit)
  if(u===0){
   dot(1570,484,95,blue);type33('Земля',1570,644,33)
   line([[x+12,y-14],[1401,326],[1570,388]],'#98deed',2,[9,9])
   target34('earth',1570,484,109)
  }else{
   const shift=u===2?step(t,4.1,4.8):u===3?1-step(f,0,.24):0
   if(shift>0)tr(1508,503,.64,()=>ship(0),0,shift)
   tr(0,0,1,()=>{
    type33('Штатна платформа',1130,346,39)
    type33('Starlink V3',1130,405,35,blue)
    line([[1130,475],[1765,475]],'#425870',2)
    type33('Пропозиція команди',1130,548,31,gray)
    type33('Модуль далекого зв’язку',1130,617,38,yellow)
   },0,1-shift)
   target34('ship',1508,503,75)
  }
  type33('Концепція  /  конструкція супутника показана схематично',960,861,27,gray,'center')
  return
 }
 const gap=step(span(4,5),0,.58),x=1035+120*gap,y=534,k=.7*S38*G38.width/98
 let py=y-49*k
 tr(284,520,.7,()=>ship(0))
 type33('Starship  ·  70 м',285,865,28,gray,'center')
 type33("Starlink V3  ·  60 × 7 м",x,665,27,gray,"center");const a=[323,430],b=[x,py],progress=u===4?step(t,1.46,2.55):1
 const joint=[mix(b[0],a[0],progress),mix(b[1],a[1],progress)]
 line([b,joint],'#a7c0d4',6)
 if(u>4||t>2.8)line([b,joint],aqua,2)
 const radio=u===5||u===6
 if(radio){
  dot(1702,252,56,blue);type33('Земля',1702,342,27,white,'center')
  line([[x,y],[1394,263],[1646,252]],'#72d4ff',3,[8,8])
  target34('earth',1702,252,66)
 }
 if(u===7&&f>.82){
  const alpha=step(f,.82,1)
  tr(0,0,1,()=>{box(562,748,1220,130,ink,14);type33('Starlink V3   /   складена конфігурація',1280,814,32,white,'center');starModel(c,700,812,1.15,0,0,.45,0)},0,alpha)
 }
 const jet=u===7?step(t,.38,.8)*(1-step(t,3.6,4.1))*(.8+.15*sin(time*20)):0
 twin34(x,y,k,1,0,0,1,jet,true)
 target34('ship',284,520,65);target34('cable',...b);target34('dock',...joint)
 target34('radio',1394,263);target34('sink',284,554,39)
 if(u>=5){
  line([[323,430],[284,430],[284,554]],aqua,3)
  box(252,524,64,60,ink,8,aqua,2);type33('❄',284,555,34,aqua,'center')
  type33('Кріосистема',388,624,28,aqua)
 }
 const captions=['Механічне з’єднання та електричний кабель','SL1   →   Starship     /     Передавання енергії','Два сонячні крила SL1','Тяга двигунів SL1   /   запропонований режим']
 if(u!==7||f<=.82)type33(captions[u-4],1150,818,32,u===7?yellow:aqua,'center')
}
