// Longitudinal section, looking along the flap axis. The near and far rails coincide in projection.
const load35=[['SL1',blue],['SL2',blue],['SL3',blue],['02   Лабораторія',aqua],['01   Оптимус',yellow]]
function section35(stage,n=5){
 tr(473,557,.725,()=>{
  c.scale(sx38,1);ship(stage,false,true)
  flaps36(1)
  box(-62,-268,129,122,'#081b2d',4)
  for(let i=0;i<5;i++){
   let y=-170-16*i
   line([[-62,y+7],[68,y+7]],gray,1.7)
   if(Array.isArray(n)?n.includes(i):i<n)box(-8.3*G38.depth,y-5,16.6*G38.depth,S38*G38.thickness,load35[i][1],1)
  }
  box(64,-168-S38*G38.clear,13,S38*G38.clear,ink,1,aqua,2)
  target34('hold',0,-202,36);target34('gate',71,-170,15)
 })
}
function cargo35(u,f){
 section35(13.9,u===0?3:5)
 const mid=1220,L=814,R=1626,Y=737,top=245
 line([[530,368],[704,top],[L,top]],'#5582a5',2)
 line([[530,448],[704,796],[L,796]],'#5582a5',2)
 box(L,top,R-L,552,'#08192bf9',10,'#426283',2)
 box(L-14,top,25,552,'#1a2e42',2,gray,1.5)
 for(let y=top;y<791;y+=16)line([[L-14,y],[L+11,y+6]],gray,1)
 box(R-9,top,18,439,grad(R-9,0,R+9,0,...steel))
 box(R-9,786,18,12,white)
 line([[mid,215],[mid,817]],'#c5e5f9',2,[9,9])
 txt('Теплозахист',L,846,26,gray);txt('Вісь корабля',mid,846,26,white)
 txt('Ворота',1745,665,28,aqua)
 for(let i=0;i<5;i++){
  const y=Y-i*101,[name,col]=load35[i]
  box(L+11,y+33,R-L-20,9,grad(0,y+33,0,y+42,'#b4cadf','#425c75'),2)
  if(i>=3&&u===0)continue
  let k=u===1&&i>=3?step(f,.07+(i-3)*.26,.56+(i-3)*.26):1
  tr(mid,y,1,()=>{
   box(-165,-36,330,60,grad(0,-36,0,24,'#2c465f','#0b1c2e','#142638'),5,col,2)
   txt(name,0,-6,28,col)
   for(let s of [-1,1]){
    box(144*s-6,-29,12,43,'#546777',2)
    dot(s*144,21,12,gray);dot(s*144,21,8,ink);dot(s*144,21,3,col)
   }
  },0,k)
 }
 const path=[[1393,327],[1496,327],[1496,737],[1795,737]]
 if(u>=3){
  line(path,'#7df2df',4,[10,8])
  poly([[1799,737],[1775,725],[1775,749]],aqua)
  txt('Прохід',1502,271,25,aqua)
  // The robot uses the space between the two rails, which project as a single line.
  const a=u===3?step(f,.38,.94):1-step(f,0,.96),x=1496-96*(1-step(a,0,.15)),y=332+394*step(a,.15,1)
  tr(x,y,.29,()=>bot(sin(a*12*pi),0,0,1,1,0,0,1,false,{climb:true,back:u===4}))
  target34('opt',x,y,58)
 }
 target34('slot',mid,Y,68);target34('duo',mid,377,90);target34('axisBay',mid,480,38)
 motion34.exitBay=path
 target34('rollers',mid+144,356,19)
 target34('gate',R,737,42)
 txt('Поздовжній розріз   /   один стовпчик',1253,905,24,gray)
 if(u<3){
  // Plan inset showing both runners, door on the same side.
  const x=191,y=590
  dot(x,y,135,'#071725');c.beginPath();c.arc(x,y,133,0,tau);c.strokeStyle=gray;c.lineWidth=2;c.stroke()
  box(x+106,y-75,33,150,ink)
  for(let d of [-78,78])line([[x-103,y+d],[x+113,y+d]],gray,5)
  box(x-43,y-78,86,156,'#123e60',3,blue,3)
  for(let d of [-78,78])for(let i of [-30,30])dot(x+i,y+d,5,white)
  line([[x+51,y],[x+136,y]],aqua,3);poly([[x+139,y],[x+119,y-9],[x+119,y+9]],aqua)
  txt('Вид згори',x,y+165,25,gray)
  if(u===2){
   for(let d of [-78,78]){line([[x+6,y+d],[x+110,y+d]],aqua,6);for(let q of [14,102])dot(x+q,y+d,5,yellow)}
   txt('Висувні рейки · опція',x,y+207,23,aqua)
  }
 }
}
function cryo35(u,f){
 const count=u<4?0:u===4?Math.min(6,1+Math.floor(f*8)):6
 for(let i=0;i<8;i++){
  let x=1035+i*89,col=i<count?aqua:gray
  line([[x,721],[x,745]],col,4)
  box(x-22,745,44,57,grad(x-22,0,x+22,0,'#20354a',i<count?'#579697':'#48586c','#132538'),7,col,2)
  for(let j=0;j<3;j++)line([[x-20,755+7*j],[x+20,755+7*j]],col,2)
  box(x-8,802,16,18,col,2);dot(x,787,5,i<count?aqua:ink)
 }
 line([[1000,721],[1695,721]],gray,3)
 txt('6 робочих',1257,853,25,aqua);txt('2 резервні',1615,853,25,gray)
 if(u>=4&&u<6){
  txt('SL1   →   компресор   →   радіатор',502,852,29,white)
  for(let j=0;j<5;j++)box(781+j*10,828,7,45,'#af7357',2)
 }
}
