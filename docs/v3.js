// Orthographic, depth-sorted model. Coordinates are relative to the bus width.
function starModel(ctx,x,y,k,deploy=1,yaw=-.18,pitch=.58,kit=0,roll=0,jet=0,scaleGuide=false,matched=false){
 const sin=Math.sin,cos=Math.cos,faces=[],clamp=v=>Math.max(0,Math.min(1,v))
 const project=([a,b,h])=>{
  let u=a*cos(yaw)-b*sin(yaw),v=a*sin(yaw)+b*cos(yaw)
  return [u,v*cos(pitch)-h*sin(pitch),v*sin(pitch)+h*cos(pitch)]
 }
 const face=(points,fill,edge='#071421',width=.52)=>{
  let z=points.map(project);faces.push([z.reduce((s,a)=>s+a[2],0)/z.length,z,fill,edge,width])
 }
 function block(a,b,z,w,h,d,col,side='#50677d'){
  let p=[[a,b,z],[a+w,b,z],[a+w,b+h,z],[a,b+h,z]],q=p.map(([x,y])=>[x,y,z+d])
  for(let j=0;j<4;j++){let i=(j+1)%4;face([p[j],p[i],q[i],q[j]],j%2?side:'#8597a9')}
  face(p,'#405772');face(q,col)
 }
 // Two array booms and four strips per blanket. Unit lengths are visual proportions.
 const wing=clamp((deploy-.22)/.78),ant=clamp(deploy/.22)
 block(-23,-49,-6,46,98,8,'#8193a6')
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   let v=-47+i*19
   block(s<0?-21:1,v,2,20,17,2,i%2?'#394e62':'#596a7c')
   block(s<0?-19:3,v+2,4,16,12,1,'#293847')
  }
  block(-1,-49,4,2,98,2,'#dae5e9')
  let u=matched?0:ant*Math.PI,by=s*49
  for(let l of [-1,1]){
   let left=l<0?-21:1
   face([[left,by,0],[left+20,by,0],[left+20,by-s*22*cos(u),-6-22*sin(u)],[left,by-s*22*cos(u),-6-22*sin(u)]],'#38475a','#a0afc3',.7)
   block(l*22-3,by-3,1,6,6,4,'#dbdfda')
   block(l*24-3,s*37-3,2,6,6,4,'#b28b52')
  }
  const root=26+wing*21
  for(let l of [-1,1]){
   let tip=13*l
   face([[s*21,l*6,1],[s*root,tip,1],[s*root,tip+2,1],[s*21,l*6+2,1]],'#b9c7dc','#6a88a3')
  }
  block(s*root-1,matched?-49:-24,0,2,matched?98:48,2,'#dbdeea')
  // Constant arc length: keep unused blanket wound and extend a flexible surface.
  const length=matched?G38.span*49/G38.width-root-1:2+205*wing, segments=20
  function W(t,v){return [s*(root+length*t),matched?v*49/23:v,1-2.2*sin(t*Math.PI)*(1-wing)]}
  for(let r=0;r<4;r++)for(let j=0;j<segments;j++){
   let l=j/segments,m=(j+1)/segments,y0=-23+11.5*r
   face([W(l,y0),W(m,y0),W(m,y0+11.5),W(l,y0+11.5)],(r+j)%2?'#254d79':'#203f69','#5e799a',.25)
  }
  for(let j=0;j<=4;j++){
   let t=-23+11.5*j
   face([W(0,t),W(1,t),W(1,t+.28),W(0,t+.28)],'#9ab4cc','#889eb6',.13)
  }
  let end=s*(root+length),rr=1+3.1*(1-wing)
  block(end-rr,matched?-49:-24,0,2*rr,matched?98:48,rr,'#c6d1da')
  let nozzle=s*44
  block(-9,nozzle-3,3,12,6,4,'#d1ae6e')
  if(jet&&s>0)face([[-7,nozzle,4],[1,nozzle,4],[-3,nozzle+s*jet*42,4]],'#71e4fd','#a3ecff')
 }
 if(kit>0){
  let h=7+52*(1-kit)
  block(-17,-13,h,32,26,5,'#f1b964','#96552d')
  block(-14,-10,h+5,26,20,1,'#473d35')
  for(let j=0;j<5;j++)block(-12+j*5,-8,h+6,2,16,.6,'#ffc667')
 }
 ctx.save();ctx.translate(x,y);ctx.rotate(roll);ctx.scale(k,k)
 for(let [,pts,b,e,w] of faces.sort((a,b)=>a[0]-b[0])){
  ctx.beginPath();for(let p of pts)ctx.lineTo(p[0],p[1]);ctx.closePath()
  ctx.fillStyle=b;ctx.fill();ctx.strokeStyle=e;ctx.lineWidth=w;ctx.stroke()
 }
 if(scaleGuide){
  ctx.strokeStyle='#ffe08a';ctx.lineWidth=1.4/k;ctx.beginPath()
  for(let [a,b] of [[-22,92],[22,92],[22,89],[22,95],[22,92],[-22,92],[-22,89],[-22,95]])ctx.lineTo(a,b)
  ctx.stroke();ctx.fillStyle='#ffe08a';ctx.font=16/k+'px system-ui';ctx.textAlign='center';ctx.fillText('1 B',0,92+20/k)
 }
 ctx.restore()
}
