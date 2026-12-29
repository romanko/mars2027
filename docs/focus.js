let guide35=false
let active34=true,targets34={},custom34={},motion34={},last34
try{custom34=JSON.parse(localStorage.focus34||'{}')}catch{}
function target34(key,x,y,r=36){
 let p=c.getTransform().transformPoint({x,y})
 targets34[key]=[p.x,p.y-72,r]
}
function stage34(n,u,f){
 targets34=Object.assign({
 year26:[1340,384,220],window:[1300,653,185],land:[1315,563,201],depart:[1310,472,200],month:[1360,273,305],artemis:[1275,822,221],cargo:[1360,824,304],
 pad:[622,788,52],site:[1280,480,64],mount:[635,524,30],ice:[1243,597,31],melt:[1242,623,30],
 burnV:[1390,272,255],burnD:[1390,710,240],burn2:[1390,801,196],heat:[903,487,77],heat2:[1512,647,166],heat3:[1512,506,137],
 tank1:[295,500,93],tank2:[710,500,92],days:[1270,411,193],mass:[1266,575,180],artemis2:[1288,665,231],
 slot:[473,405,53],duo:[1275,360,95],opt:[512,365,62],suit:[512,544,60],ladder:[1337,758,55],film:[1330,771,63],service:[1039,427,45],earth:[1610,445,123],
 lab:[932,525,85],drill:[683,541,38],pump:[978,534,61],extra:[947,685,78],source:[965,491,80],water:[297,342,86],gas:[277,646,81],factory:[977,496,127],outputs:[1625,342,89],
 hold:[473,410,51],struts:[473,857,53],cryo:[473,586,48],load:[1096,741,190],dock:[863,522,56],transfer:[863,459,12],levels:[1510,448,24],ship:[1560,377,57],
 calE:[1260,395,145],calM:[1260,590,155],sun:[960,569,96],feet:[920,746,60],axis:[920,579,50],rem:[960,787,90],sol:[1452,322,105],
 caption:[1235,268,84],subcap:[1235,387,105],soil:[1145,755,37],station:[1290,674,91],port:[857,503,49],date:[1386,310,97],base:[908,494,118],depth:[986,491,44],city:[1018,445,101]
 },targets34)
 const T=targets34,R=motion34
 if(T.orbiter)T.orbit=T.orbiter
 if(n===3)R.pins=Array.from({length:6},(_,l)=>[417+218*cos(l*pi/3),524+218*sin(l*pi/3),25])
 if(n===5)R.cool=Array.from({length:8},(_,l)=>[1035+l*89,784,39])
 if(n===6||n===12&&u===0){
  R.wings=[T.sl,T.lEnd,T.rEnd]
  R.cable=[T.cable,T.dock]
  R.power=[T.cable,T.dock,[284,430],T.sink]
  R.radio=[T.mod,T.radio,T.earth]
 }
 if(n===9)R.teams=[[921,407],[921,522],[921,639]]
 if(n===11){R.transfer=[[847,469],[847,576]];if(u===0)T.plume=[960,860-490*smooth(f),40]}
 if(n===13&&u===0)T.craft=[1210,460,86]
 if(n===14){R.link=[[280,569],T.orbSL,[1630,569]]}
 if(n===15&&u>=4&&u<6){T.height=[1476,220,70];T.speed=[1476,291,93]}
 if(n===16){R.sheet=[[410,821],T.sheet||[940,820]];if(u>8)T.sheet=[714,826,66]}
 if(n===17){T.drill=[704,550,43];T.pump=[999,471,66]}
 if(n===18){R.reused=[[350,365,60],[954,485,80],[1512,306,57]];R.assets=[0,1,2,3,4].map(l=>[1230,258+l*70,17]);R.data=[[973,524],[1375,524]]}
}
function focus34(n,j,span){
 if(cueIndex<0)return
 const r=score.cues[cueIndex],offset=time-r.startSample/24000
 stage34(n,j,span(j,j+1))
 const events=custom34[cueIndex]??times34[cueIndex].events
 const ev=events.find(v=>offset>=v.start&&offset<v.end)
 last34=null
 if(!active34||!ev||ev.mode==='off')return
 let {key,mode,speed}=ev,dt=offset-ev.start,p=cl(dt/(ev.end-ev.start)),path=(motion34[key]||[]).filter(Boolean)
 let pt=ev.xy||targets34[key]||path[0]
 if(!custom34[cueIndex]){
  if(n===4&&(j===4||j===5)){
   const a=targets34.maxNoBurn,b=targets34.maxBurn,h=j===5?1:step(offset,3.08,3.58)
   pt=[mix(a[0],b[0],h),mix(a[1],b[1],h),27];mode='circle';path=[]
  }
  if(n===12&&j>0){
   // Anchor the spot in the diagram, even as the planets move.
   const e=targets34.planetEarth,m=targets34.planetMars
   const a=j===2?step(offset,.55,1.04):j===8?step(offset,1.44,1.79):j===3?0:1
   pt=j===1?targets34.orbiter:[mix(e[0],m[0],a),mix(e[1],m[1],a),26]
   mode='circle';path=[]
  }
  if(n===16&&j===3&&targets34.walk){const [a,b]=targets34.walk;pt=[a-92,b+35,23];path=[];mode="circle"}
  if(n===15&&j>=16){pt=targets34.rem;mode="point";path=[]}
  if(n===1&&j>=2&&j<=9){pt=targets34.window38||targets34.orbiter;mode='circle';path=[]}
  if(n===2&&j>=6){pt=targets34.site;mode='circle';path=[]}
  if(n===1&&j===7&&targets34.lead38){pt=targets34.lead38;mode="point"}
  if(n===4&&j<2&&targets34.orbiter){pt=targets34.lead38||targets34.orbiter;mode='circle';path=[]}
 }
 if(!pt)return
 let seq=['pins','cool','teams','reused','assets'].includes(key)
 if(path.length&&seq&&!ev.xy){
  let v=p*path.length,i=Math.min(path.length-1,Math.floor(v)),a=path[i],b=path[Math.min(i+1,path.length-1)],k=step(v-i,.54,1)
  pt=[mix(a[0],b[0],k),mix(a[1],b[1],k),a[2]||25]
 }
 let [x,y,radius=35]=pt
 if(!custom34[cueIndex]&&current41!=='uk'&&!path.length&&['line','point','size'].includes(mode)){
  const b=bounds41.find(b=>Math.abs(y-b.y)<23&&x>=b.start-6&&x<=b.start+b.w+6)
  if(b){x=b.start+(x-b.start)*b.r+b.dx;radius*=b.r}
 }
 const col=ev.color||'#44ff91',size=ev.size||7
 c.save();c.globalAlpha=step(dt,0,.14/speed)*step(ev.end-offset,0,.14)
 if(n===1&&j===7&&targets34.lead38&&!custom34[cueIndex])c.globalAlpha*=.42
 const xx=x,yy=y,rr=n===1&&j<=9&&!custom34[cueIndex]?radius:ev.radius||Math.min(145,Math.max(18,radius))
 let period=Math.max(1.4,Math.min(2.55,(ev.end-ev.start)))/speed
 let fn=v=>[xx+rr*cos(v*tau-1.2),yy+rr*sin(v*tau-1.2)],phase=dt/period
 if(mode==='line'||mode==='size'){
  fn=v=>[xx+radius*(2*v-1),yy];phase=Math.min(1,p*speed)
 }else if(mode==='point'){fn=()=>[xx,yy]}
 else if(mode==='outline'){
  fn=v=>[xx+rr*Math.min(1,Math.max(-1,1.41*cos(tau*v))),yy+rr*Math.min(1,Math.max(-1,1.41*sin(tau*v)))]
 }else if(mode==='zoom'){
  const X=x>1410?x-220:x+220,Y=Math.max(121,Math.min(770,y))
  c.save();c.beginPath();c.arc(X,Y,101,0,tau);c.clip();c.drawImage(C,x-49,y+23,98,98,X-101,Y-101,202,202);c.restore()
  fn=v=>[X+101*cos(tau*v),Y+101*sin(tau*v)]
 }else if((mode==='flow'||mode==='trace')&&path.length>1&&!seq&&!ev.xy){
  if(key==='wings')path=[path[1],path[0],path[2]]
  let lengths=[0]
  for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
  fn=v=>{
   const dist=lengths.at(-1)*v
   let i=1;while(i<path.length-1&&lengths[i]<dist)i++
   const a=path[i-1],b=path[i],k=(dist-lengths[i-1])/(lengths[i]-lengths[i-1]||1)
   return [mix(a[0],b[0],k),mix(a[1],b[1],k)]
  }
  phase=Math.min(1,p*speed)
 }
 if(seq)phase=p*1.2
 if(guide35){
  line(Array.from({length:81},(_,i)=>fn(i/80)),col+'99',2,[6,6])
  for(let h of path.length?path:[pt])dot(h[0],h[1],4,white)
 }
 const a=c.globalAlpha
 for(let j=12;j>=1;j--){
  let [X,Y]=fn(Math.max(0,phase-j*.004));c.globalAlpha=a*(1-j/13)*.35;dot(X,Y,size*(1-j/17),col)
 }
 ;[x,y]=fn(phase)
 c.globalAlpha=a;dot(x,y,size+2,'#031520cc');glow(x,y,size*3.7,col+'a0');dot(x,y,size,col);dot(x,y,size*.46,'#ecfff6')
 last34=[x,y,key]
 c.restore()
}
function toggleFocus34(v){
 active34=v;updateButtons41();draw(player.currentTime)
}