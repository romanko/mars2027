// Mission assumptions in metres, not manufacturer specifications.
const G38=Object.freeze({height:70,diameter:9,width:7,depth:3.5,thickness:.6,span:60,gate:7.3,clear:.85,inset:.25})
const sx38=52.1/G38.height, S38=16.6*sx38
const sill38=(418+168)/S38,robot38=.875*S38/190
const crater38=['korolev.png','plan.jpg'].map(src=>{let im=new Image;im.src=src;return im})
function craterView38(u,f){
 const a=step(u+f,6.78,7.4),b=step(u+f,7.7,8.6)
 c.save();box(769,212,1002,554,ink,20);c.clip()
 crater38.forEach((im,i)=>{
  const w=im.naturalWidth,h=im.naturalHeight,k=i?(.193+.157*a-.055*b):.524
  c.globalAlpha=i?a:1
  c.drawImage(im,1270-w*k*.5,488-h*k*.5,w*k,h*k)
 })
 c.restore()
 const x=1301+42*b,y=498-39*b
 if(a>.02)tr(x,y,1,()=>{
  for(let i of [-1,1])for(let j of [-1,1]){
   let r=61-25*b
   line([[i*(r-17),j*r],[i*r,j*r],[i*r,j*(r-17)]],ink,4)
  }
  dot(0,0,5,ink)
 },0,a)
 target34('site',x,y,32)
 txt('Mars Express / HRSC   ·   ESA/DLR/FU Berlin   ·   CC BY-SA 3.0 IGO',1268,875,21,gray)
}
function dateUA38(d,m=false){
 const [month,dd,year]=dateStr(d,m).replace(',','').split(' ')
 return dd+' '+'січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня'.split(' ')[months.indexOf(month)]+(m?'  ·  '+year+'-й рік на Марсі':' '+year+' року')
}
function intro38(u,f){
 let win=u===2||u===3||u===9
 const first=u===2,lo=first?2026:2028,len=first?62:121,start=(Date.UTC(lo,11,1)-base)/day
 let p=u===5||u===6?0:u===7?step(f,0,.46):1
 let d=win?start+len*f:mix(F[0].start,B,p)
 missionOrbit(win?0:convert(d,1),d,win)
 if(win){
  const pts=Array.from({length:len+1},(_,i)=>xy(0,planet(start+i,false)))
  line(pts,'#73daff50',15);line(pts,blue,4)
  target34('window38',...xy(0,planet(d,false)),26)
 }else if(d>=A){
  let [x,y]=xy(0,planet(d,true));craft(x+24,y-14,2.55,yellow,.83);target34('orbiter',x+24,y-14,31)
 }
}
function contrast38(x,y,w,h){
 const M=c.getTransform(),d=c.getImageData(x+M.e,y+M.f,w,h).data
 let v=0,n=0
 for(let i=0;i<d.length;i+=452){v+=.21*d[i]+.72*d[i+1]+.07*d[i+2];n++}
 c.save();c.globalAlpha=.28+.62*cl(v/n/215)
 box(x,y,w,h,grad(x,y,x+w,y,'#071729c9','#041121','#071729de'),18);c.restore()
}
