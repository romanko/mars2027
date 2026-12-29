// Optional equipment only. X extends out of the door, Z spans the two rails, H is positive down.
function liftState36(f){
 const out=step(f,.115,.335),drop=10*step(f,.345,.55)+25.4*step(f,.83,.976)
 return {out,drop,door:step(f,0,.11),lock:f>=.335,fly:step(f,.55,.765),robot:f>=.8,ax:6*out-4.3}
}
function flaps36(open=0){
 poly([[-1,-446],[-38,-373],[-60,-319],[-75,-229],[-75,418],[-59,418],[-59,-226],[-49,-316],[-25,-379]],'#172433',gray,1)
 for(let i=-216;i<=408;i+=12)line([[-74,i],[-60,i]],'#4f6070',.75)
 for(let p of [[[-20,-371],[7,-362],[19,-294],[-12,-291]],[[-25,221],[14,306],[18,412],[-26,409]]]){
  poly(p,grad(-27,0,18,0,'#22364c','#8499ad','#304456'),gray,1.7)
  line([p[0],p[3]],'#111e2b',3)
 }
 box(59,-182,16,17,ink,1,gray,1)
 box(62-5*open,-181-19*open,13,15,grad(55,0,76,0,...steel),1,ink,.8)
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
function lowerCargo(f){
 const {out,drop,door,lock,fly,robot,ax}=liftState36(f)
 const cut=f>=.737,wide=step(f,.78,1)
 const deck=ax+1.8,sz=40+11*wide,shift=sz*Math.max(0,drop-10)+90*wide
 // Detail shot follows a single projected model. The small elevation at left keeps the actual altitude visible.
 const P=(x,z,h)=>[1010+sz*(x-.79*z)+128*wide,342+sz*(h+.24*z-.12*x)-shift]
 const s=.695,X=329,Y=526
 tr(X,Y,s,()=>{
  ship(26,true,false,door)
  let L=75+ax*16.6,R=L+3.6*16.6,D=-170+drop*16.6
  if(out>0){
   c.save();c.beginPath();c.rect(74,-230,215,665);c.clip()
   line([[74,-180],[R,-180]],gray,5)
   for(let q of [L,R])line([[q,-180],[q,D]],white,1.65)
   box(L,D,R-L,9,aqua,1)
   if(robot)tr(L+30,D-15,.09,()=>bot(0))
   if(lock&&!cut&&drop>1.1)scout36(L+30+166*step(f,.59,.745),D-33*step(f,.548,.61)-116*step(f,.66,.745),.17,fly)
   c.restore()
  }
  oval(105,429,178,6,"#789fba55");line([[-186,427],[280,427]],blue,2)
 })
 txt('4 лебідки   /   4 стропи',337,883,31,yellow)
 box(628,213,1192,633,grad(630,220,1660,805,'#23384b','#0c1d2e','#071421'),22,'#50677c',2)
 c.save();c.clip()
 if(wide>.05){
  const y=P(0,0,36)[1]
  poly([[608,y+36],[1824,y-33],[1824,956],[608,956]],'#cfdfeb')
  oval(...P(4,0,36.3),214,20,'#18335455')
  for(let i=0;i<45;i++){let x=640+26*i;line([[x,y+57+9*sin(i*3)],[x+26,y+56+9*sin(i*3)]],'#9fbed4',2)}
 }
 // hull seen obliquely, opening masked against the inner face
 const wall=[P(0,-5,-19),P(0,5,-19),P(0,5,36),P(0,-5,36)]
 poly(wall,grad(P(0,5,0)[0],0,P(0,-5,0)[0],0,...steel),gray)
 for(let h=-12;h<36;h+=1.82)line([P(0,-5,h),P(0,5,h)],'#2539578c',1)
 const hatch=h=>[P(0,-3.71,h-.79),P(0,3.71,h-.79),P(0,3.71,h+.28),P(0,-3.71,h+.28)]
 if(drop>16){
  const aft=[P(0,2.6,24),P(0,.5,29),P(0,.5,35.65),P(0,2.6,35.6)]
  poly(aft,grad(aft[0][0],0,aft[1][0],0,'#22354c','#829cb2','#34475d'),gray,2)
 }
 poly(hatch(0),ink,white,2)
 c.save();c.beginPath();hatch(0).forEach(p=>c.lineTo(...p));c.closePath();c.clip()
 let inset=step(f,0,.032),up=step(f,.032,.11)
 tr(-4*inset,0,1,()=>poly(hatch(-1.17*up),grad(900,0,1100,0,...steel),gray,2));c.restore()
 if(out>.001){
  c.save()
  // The door plane occludes the cargo still inside.
  const visibleX=Math.max(0,ax),end=ax+3.6
  if(end>0){
   const beam=(z)=>{
    line([P(0,z,-.48),P(end,z,-.48)],'#06101a',sz*.33)
    line([P(0,z,-.48),P(end,z,-.48)],gray,sz*.22)
    line([P(0,z,-.55),P(end,z,-.55)],white,1.6)
    for(let x of [ax,end])if(x>=0){
     const Q=P(x,z,-.48)
     dot(...Q,sz*.21,ink);dot(...Q,sz*.155,lock?aqua:yellow)
     const angle=drop*3
     line([Q,[Q[0]+sz*.145*cos(angle),Q[1]+sz*.145*sin(angle)]],ink,2.2)
     line([Q,P(x,z,drop)],'#041729',4);line([Q,P(x,z,drop)],'#e1efff',2)
    }
   }
   beam(-3.5)
   let top=[P(visibleX,-3.5,drop),P(end,-3.5,drop),P(end,3.5,drop),P(visibleX,3.5,drop)]
   for(let i of [1,2]){let A=top[i],B=top[i+1];poly([A,B,[B[0],B[1]+.54*sz],[A[0],A[1]+.54*sz]],'#235969',aqua,1.6)}
   poly(top,'#407889',aqua,2)
   for(let z=-3;z<3.5;z+=.75)line([P(visibleX,z,drop),P(end,z,drop)],'#75b7c6',1)
   for(let pt of top)dot(...pt,4,yellow)
   if(lock&&!cut&&drop>1.1){
    const h=drop-2*step(f,.548,.61)-7*step(f,.66,.745)
    const x=deck+10*step(f,.59,.745),pt=P(x,0,h)
    oval(...P(deck,0,drop),28*(1-fly),5,'#06102080')
    scout36(...pt,sz/96,fly);if(f>.55&&f<.75)target34("rotor",...pt,32)
   }
   if(f>=.737&&!robot){
    const head=P(0,0,0)
    c.save();c.beginPath();hatch(0).forEach(p=>c.lineTo(...p));c.closePath();c.clip()
    tr(head[0],head[1]+27,.21,()=>bot(0,0,0,1,1,0,0,1));c.restore()
   }
   if(robot){
    let g=P(deck,0,drop);oval(...g,sz*.48,sz*.092,'#08172580')
    tr(g[0],g[1]-sz*.884,sz*.00545,()=>bot(0,0,0,1,1,.12,time,1))
   }
   beam(3.5)
   target34('module',...P(deck,0,drop),47)
   if(targets34.rotor)targets34.module=targets34.rotor
   if(cut&&!robot)target34('module',...P(0,0,0),31)
   if(robot)target34('module',...P(deck,0,drop-.9),55)
  }
  c.restore()
 }
 if(ax+3.6<=0)target34('module',...P(0,0,0),39)
 c.restore()
 if(f>.51&&f<.695){
  tr(1534,435,1,()=>{
   box(-169,-165,338,282,'#061425ef',18,'#51718a',1.5)
   scout36(0,34,2.08,fly)
   txt('Тип Ingenuity',0,77,25,white)
  },0,step(f,.51,.56)*(1-step(f,.653,.695)))
 }
 txt(f<.115?'Відкриття воріт':!lock?'Синхронний виїзд двох напрямних':f<.55?'Фіксація   /   4 лебідки':!cut?'Зупинка на 10 м нижче воріт   /   зліт':!robot?'Вихід із відсіку':f<.85?'Оптимус на платформі':'Спуск модуля на лід',1220,886,30,white)
}
