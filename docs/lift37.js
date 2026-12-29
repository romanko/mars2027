// Shared payload frame in metres. Positive x points out of the hull, h down from the sill.
function liftState37(f){
 const out=step(f,.10,.30), transfer=step(f,.31,.42),travel=step(f,.766,.977)
 const ax=-(G38.depth+.2)*(1-out),top=G38.thickness*(transfer-1)+(sill38-G38.thickness)*travel
 const lines=[-3.5,3.5].flatMap(z=>[G38.inset,G38.depth-G38.inset].map(dx=>({x:ax+dx,z,y:top})))
 return {out,top,ax,lines,travel,door:step(f,0,.092),fly:step(f,.422,.584),robot:step(f,.594,.744)}
}
function flaps36(open=0){
 // Near-side projection: shield and lower flap edges face the same way in every shot.
 const shield=[[-.4,-446],[-28,-399],[-48,-354],[-63,-302],[-73,-250],[-74,418],[-11,418],[-11,-306]]
 c.save();poly(shield,'#172433');c.clip()
 for(let h=-444;h<420;h+=9){
  line([[-75,h],[-7,h]],'#3b495a',.38)
  for(let x=-75+((h+444)%18?0:5);x<-6;x+=10)line([[x,h],[x,h+9]],'#0d141e',.5)
 }
 c.restore()
 for(let p of [[[-20,-371],[5,-354],[18,-295],[-13,-292]],[[-19,219],[16,308],[18,413],[-22,410]]]){
  poly(p,grad(-22,0,18,0,'#314256','#93a5b2','#3a4c5c'),gray,1.15)
  const [a,b,d,e]=p
  poly([a,[(a[0]+b[0])/2,(a[1]+b[1])/2],[-5,d[1]-21],d,e],'#162231','#415266',.7)
 }
 // Recessed door: no external bracket.
 const w=16.6*G38.gate*Math.SQRT1_2,h=S38*G38.clear
 box(75-w,-168-h,w,h,ink,0,gray,.65)
 if(open<1)box(75-w,-168-h,w,h*(1-open),grad(75-w,0,75,0,...steel))
}
function scout36(x,y,k,spin){
 tr(x,y,k,()=>{
  // Coaxial counter-rotating pairs. Fixed solar deck above both rotors.
  for(let i of [-1,1])for(let j of [-1,1]){
   const xt=i*(32+6*j),yt=1+j*3
   line([[i*7,-24],[xt,yt]],'#1c2837',3);line([[i*7,-24],[xt,yt]],'#d8dbe4',1.4)
   box(xt-3,yt,6,1.8,white)
  }
  box(-14,-35,28,21,grad(-14,0,14,0,'#885028','#ffda80','#bf762b'),2,white,1)
  for(let x=-10;x<14;x+=6)line([[x,-34],[x+3,-16]],'#986323',1)
  dot(6,-18,4,ink);dot(7,-19,1.5,blue);line([[0,-35],[0,-61]],white,3)
  for(let s of [-1,1]){
   let a=s*time*34+2*s,y=-47+s*6
   oval(0,y,59,7,'#caedff3a')
   for(let h of [-1,1])line([[0,y],[h*58*cos(a),y+h*7*sin(a)]],white,2.2)
   dot(0,y,3,yellow)
  }
  poly([[-21,-62],[10,-67],[22,-62],[-8,-57]],'#2c5483',white,1.2)
 },-.09*sin(spin*pi))
}
function passenger37(x,y,k,f,grip){
 const q=step(f,.596,.744),rise=step(q,.38,1),wave=step(q,.8,1)
 if(q===0)return
 tr(x,y,k/190,()=>{
   // A low crawl becomes a standing pose. Boots remain at deck height.
   c.save();c.translate(0,-162+86*(1-rise))
   c.rotate((1-rise)*1.23)
   bot(0,1-rise,0,1,1,wave,0,1,false,{grip,raise:wave,gesture:sin(17*pi*(f-.74))})
   c.restore()
 })
}
function lowerCargo(f){
 const {ax,out,lines,top,door,fly,robot,travel}=liftState37(f),end=ax+G38.depth
 const hero=step(f,.56,.77),k=87+26*hero
 // Both cameras use the same sill reference.
 const side=(x,z,h)=>[352+(.68*S38)*(4.5+x),505+.68*(S38*h-168)]
 const P=(x,z,h)=>[1048+55*hero+k*(x-.734*z),466+hero*38+k*(h-(top>0?top:0)+.32*x)]
 function hardware(project,unit,detail){
  const a=Math.max(0,ax)
  if(end<=0)return
  function rail(z){
   const h=-.20
   line([project(0,z,h),project(end,z,h)],'#0d1b29',unit*.26)
   line([project(0,z,h),project(end,z,h)],'#96acbc',unit*.205)
   line([project(0,z,h-.055),project(end,z,h-.055)],'#e4f3ff',unit*.05)
  }
  function cords(z){
   for(const v of lines)if(v.z===z&&v.x>=0&&top>-.16){
    const path=[project(v.x,z,-.22),project(v.x,z,top+.04)]
    line(path,'#0b1929',detail?4:1.9);line(path,'#e3f6ff',detail?1.9:1)
   }
  }
  function surface(d){return [project(a,-3.5,d),project(a,3.5,d),project(end,3.5,d),project(end,-3.5,d)]}
  const A=surface(top),B=surface(top+G38.thickness)
  rail(-3.57);cords(-3.5)
  poly([A[2],A[3],B[3],B[2]],grad(0,A[2][1],0,B[2][1],'#829db4','#25394d','#496782'),gray,1)
  poly([A[1],A[2],B[2],B[1]],'#25445a',gray,1)
  poly(A,'#42637b','#b3ecff',detail?2:.65)
  if(detail){
   for(let z=-3;z<=3;z+=.5)line([project(a,z,top),project(end,z,top)],'#7198ae',.9)
   for(let z=-3;z<=3;z+=1)line([project(end,z,top+.06),project(end,z,top+.55)],'#acbbca',2)
   if(out===1&&f<.58){
    const size=.69*(step(f,.365,.423)-step(f,.54,.58))
    poly([project(G38.depth/2-size,-size,top),project(G38.depth/2+size,-size,top),project(G38.depth/2+size,size,top),project(G38.depth/2-size,size,top)],ink)
   }
  }
  if(robot>0){
   const px=mix(-.68,.68,step(robot,0,.78)),z=3.29
   let [x,y]=project(px,z,top),grip=(project(.25,3.5,top)[0]-x)*190/unit
   c.save()
   if(detail&&px<0){c.beginPath();c.rect(project(0,3.68,0)[0],y-1.04*unit,unit*3,unit*1.3);c.clip()}
   if(!detail&&px<0){c.beginPath();c.rect(project(0,0,0)[0],y-12,60,18);c.clip()}
   if(px>=0)oval(x,y,unit*.36,unit*.055,'#14273a99')
   passenger37(x,y,unit,f,grip);c.restore()
  }
  cords(3.5);rail(3.57)
 }
 tr(352,505,.68,()=>ship(26,true,false,door))
 const ice=side(0,0,sill38)[1]
 line([[123,ice],[574,ice]],blue,2)
 hardware(side,.68*S38,false)
 txt('4 лебідки   /   4 стропи',352,869,26,gray)
 box(637,207,1180,617,grad(638,210,1810,820,'#263e52','#0b1f32','#172f45'),18,'#65849d',1.4)
 c.save();c.clip()
 const wallX=P(0,5.9,0)[0],right=P(0,-5.9,0)[0],ground=P(0,0,sill38)[1]
 if(ground<948){
  box(630,ground-138,1200,420,grad(0,ground-138,0,ground+54,'#8396b3','#dee8ef','#93abc8'))
  poly([P(0,-3.5,sill38),P(G38.depth,-3.5,sill38),P(G38.depth,3.5,sill38),P(0,3.5,sill38)],'#25466594')
 }
 const wall=grad(wallX,0,right,0,'#1b2c40','#758ea7','#d7e4ed','#91a6b6','#354d65','#182a41')
 box(wallX,190,right-wallX,ground-190,wall)
 for(let j=-4;j<28;j++){
  let y=P(0,0,.15+j*1.81)[1]
  if(y>ground||y<190)continue
  line([[wallX,y],[right,y]],'#142237b0',1.35);line([[wallX,y+2],[right,y+2]],'#ecf6ff66',1)
 }
 const [gx,gy]=P(0,G38.gate/2,0),gw=k*G38.gate*.734
 box(gx,gy-G38.clear*k,gw,G38.clear*k,ink,3,gray,2)
 if(door<1)box(gx,gy-G38.clear*k,gw,G38.clear*k*(1-door),wall)
 if(ground<940){
  const outline=[[0,3.5],[G38.depth,3.5],[G38.depth,-3.5],[0,-3.5]].map(([x,z])=>P(x,z,sill38))
  poly(outline.map(([x,y])=>[x+6,y+4]),'#14253b6f')
 }
 hardware(P,k,true)
 c.restore()
 if(f>.399&&f<.599){
  // Only the cutaway reveals the aircraft inside the container.
  tr(1635,341,.8,()=>{
   box(-182,-176,364,336,'#0b182ae8',16,'#7ba3bc',1)
   c.save();c.clip()
   box(-149,83,298,49,'#273e54',3,blue,1.5)
   box(-105,80,210,48,ink)
   scout36(0,119-168*fly,1.61,fly)
   box(-152,117,304,22,'#57768e')
   c.restore()
   txt('Тип Ingenuity',0,-139,23,white)
  },0,step(f,.399,.42)*(1-step(f,.58,.599)))
 }
 target34('module',...P(Math.max(.1,end*.51),0,top),44)
 txt(f<.1?'Відкриття воріт':f<.31?'Виїзд на бічних напрямних':f<.423?'Спуск на 60 см   /   настил на рівні порога':f<.595?'Зліт із контейнера':f<.76?'Перехід на платформу':'Спуск на лід',1224,869,30,white)
}
