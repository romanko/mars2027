// The film clock holds for the orbital test and the data review.
function story(s){return s<15?s:s<27?15:s<137?s-12:s<140?125:s-15}
function flightDay(s){return s<10.5?convert(filmClock(remap(s)),0):s<21?87+73*cl((s-10.5)/10.5):s<34?160:convert(filmClock(remap(story(s))),0)}
function movie(t){return t<15?t:t<125?t+12:t+15}
function testFlight(s){
 c.drawImage(sky,0,0)
 const flights=2*cl((s-11.6)/3.4)+9*cl((s-15.5)/5.1)
 const current=Math.min(11,Math.floor(flights)+1)
 const fraction=current===11?cl(flights-10):flights%1
 const remaining=1-fraction*(current===11?125/142.5:1)
 const flowing=(s>=11.6&&s<15)||(s>=15.5&&s<20.6)
 const tonnes=Math.min(1600,50+142.5*Math.min(flights,10)+125*cl(flights-10))
 const p=step(s,20.9,22.2)
 txt('ARTEMIS    /    ORBITAL REFUELING TESTS    ·    PROPOSAL',960,88,26,blue)
 if(s<21){
 txt(s<15.5?'Mars Starship as propellant receiver':'Two shared flights + nine dedicated flights',960,182,50,white)
 }else{
 txt('Post-transfer checks',960,173,54,white)
 txt('Tank inventory and tanker clearance',960,240,57,white)
 }
 tr(0,0,1,()=>{
 glow(140,575,430,'#2381d599')
 dot(100,569,248,grad(-75,378,230,789,'#66c5ed','#20529b','#06132e'))
 c.save();c.beginPath();c.arc(100,569,248,0,tau);c.clip()
 for(let i=0;i<15;i++)oval(90+143*sin(i*7.6)+s,398+i*21,54+25*sin(i),10,'#bceeff33')
 c.restore()
 txt('EARTH',156,584,25,white)
 dot(1567,362,56,grad(1520,330,1610,392,'#e5e9e8','#606c7f','#222e48'))
 for(let j=0;j<9;j++)dot(1567+33*cos(j*4),361+31*sin(j*3),4+j%5,'#34456344')
 txt('MOON',1567,446,23,gray)
 tr(1630,657,1,()=>sphere(90,16,165+s))
 txt('MARS',1630,785,27,red)
 const cx=894
 let dock=step(s,10.6,11.6)*(1-step(s,20.6,21.6))
 let fy=618+(1-dock)*260
 tr(cx,423,.7,()=>{ship(0,true);box(-67,-185,134,388,'#061326ee',10);box(-59,195-370*tonnes/1600,118,370*tonnes/1600,aqua,6)},pi/2)
 txt('MARS STARSHIP   /   RECEIVER',cx,310,25,yellow)
 txt(Math.round(tonnes).toLocaleString('en-US')+' t',cx+345,422,47,yellow,'left')
 if(dock>0)tr(0,0,1,()=>{
 tr(cx,fy,.64,()=>{ship(0,true);box(-67,-185,134,388,'#061326ee',10);box(-59,-175,118,370*remaining,blue,5)},pi/2)
 txt('TANKER   '+Math.min(11,1+Math.floor(flights))+' / 11',cx+345,fy,27,blue,'left')
 if(dock>.94){line([[cx,fy-41],[cx,469]],gray,8);if(flowing)for(let n=0;n<5;n++)dot(cx,fy-48-94*((s*1.7+n/5)%1),6,aqua)}
 },0,dock)
 if(s<21){
 for(let j=0;j<11;j++)craft(521+j*81,769,0,j<flights?(j<2?aqua:yellow):'#41526b',1.26)
 txt(s<15.5?'2 shared tests   /   285 t net   ·   Only if lunar reserves are intact':'50 t on board   +   10 × 142.5 t   +   125 t net   =   1,600 t',960,847,31,white)
 }else{
 const path=Array.from({length:101},(_,k)=>{let t=k/100;return [1025+511*t,483+173*t+85*sin(pi*t)]})
 line(path.slice(0,1+Math.floor(100*p)),yellow,4)
 if(p)craft(...path[Math.floor(p*100)],-.14,yellow,1.15)
 tr(0,0,1,()=>txt('Earth departure readiness',933,774,50,yellow),0,step(s,23.4,24.2))
 }
 },0,1-step(s,26.35,27))
}
function tankers(t){
 c.drawImage(sky,0,0)
 txt('ORBITAL REFUELING    /    SCENARIOS',960,107,28,blue)
 txt('Flights per transfer capacity',960,218,54,white)
 for(let i=0;i<3;i++){
 let y=367+i*126,N=[17,11,9][i],col=i===1?yellow:blue
 if(i===1)box(184,y-52,1548,104,'#192d40',14)
 txt([100,150,200][i]+' t / flight',463,y,35,white,'right')
 for(let j=0;j<N;j++)craft(540+j*53,y,0,j<step(t,15+i*.48,16.2+i*.48)*N?col:gray,1)
 txt('× '+N,1490,y,54,col,'left')
 }
 txt('1,600 t target   ·   50 t initial reserve   ·   5% losses',960,755,36,white)
 txt('11 flights if each tanker can transfer 150 t before losses.',960,824,30,aqua)
}
