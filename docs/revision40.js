// One projection scale per vehicle stack. Distances in metres before conversion.
const patches40=['Tesla_T_symbol.svg','SpaceX-Logo.svg'].map(src=>{let img=new Image();img.src=src;return img})
function engines40(x,y,k,length,booster){
 const r=S38*G38.diameter*k/2,n=booster?7:3
 if(length<=0)return
 const pitch=1.73*r/n
 for(let i=0;i<n;i++){
  const j=i-(n-1)/2,dx=j*pitch,w=pitch*.42
  const end=y+length*(.97+.03*sin(time*31+i)),X=x+dx
  poly([[X-w,y],[X+w,y],[X+dx*.83+w*.5,end],[X+dx*.83-w*.5,end]],grad(0,y,0,end,'#f8ffff','#c6e7ffcf','#ffab4700'))
  poly([[X-w*.67,y],[X+w*.67,y],[X+dx*.14,y+length*.35]],grad(0,y,0,end,'#fffdf4','#f6a34b00'))
 }
}
function stack40(x,y,k,h){
 const r=S38*G38.diameter*k/2
 box(x-r,y-h,2*r,h,grad(x-r,0,x+r,0,...steel))
 for(let d=1.84*k*S38;d<h;d+=1.84*k*S38)line([[x-r,y-d],[x+r,y-d]],'#0a1c3744',1)
 tr(x,y-h-418*k,k,()=>ship(0,true))
}
function shield40(){
 // Match the outer half to the hull profile, with the port facing inward.
 const pts=[],R=(13.7**2+4.5**2)/9
 for(let i=0;i<=120;i++){
  const z=52.1*i/120
  pts.push([16.6*z-418,16.6*(4.5-R+Math.sqrt(R**2-Math.max(0,z-38.4)**2))])
 }
 c.save();poly([[-418,0],...pts],'#142133','#5a7288',1);c.clip()
 for(let y=0;y<78;y+=9){
  line([[-419,y],[450,y]],'#415265',.73)
  for(let x=-418+(y%18?5:0);x<448;x+=11)line([[x,y],[x,y+9]],'#344455',.73)
 }
 c.restore()
}
function work40(u,dt){
 const x=1142,y=406
 box(x,y,665,362,'#0a1f38a3',19,'#719aba66',1.2)
 type33('518 діб у польоті',x+44,y+60,36,yellow)
 const idx=u===11?(dt<1.75?0:dt<3.35?1:dt<5.35?2:-1):-1
 ;['Уточнення програми експедиції','Удосконалення алгоритмів посадки','Навчання Оптимуса'].forEach((v,i)=>{
  const yy=y+140+i*76,on=idx===i
  dot(x+36,yy,5,on?green:blue);type33(v,x+59,yy,30,on?white:'#afcbe1','left',false,576)
 })
 glass37(x,y,665,362)
}
function fixedDate40(d,m,y){
 const [dd,month,...rest]=dateUA38(d,m).split(' ')
 const col=m?red:blue
 type33(dd,1020,y,34,col,'left',true)
 type33(month,1082,y,34,col)
 type33(rest.join(' ').trim().replace(/^· +/,''),1288,y,34,col,'left',false,465)
}
function prints40(){
 for(let i=0;i<17;i++){
  const f=i/16,s=i%2?1:-1,z=4+4*f
  const x=200+220*f*f+s*(4+8*f),y=815+157*f
  tr(x,y,z,()=>{
   oval(.13,.09,.81,1.43,'#ffffffa0');oval(0,0,.74,1.38,'#537293aa')
   for(let j=-2;j<=2;j++)line([[-.54,j*.46],[.54,j*.46]],'#c5d8ec',.14)
  },-Math.atan(2.8*f)+.13*s)
 }
}
