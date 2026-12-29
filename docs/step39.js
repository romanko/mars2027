// Frame-independent staging. t is the narration clock in seconds.
const contact39=566.113
function ease39(t,a,b){let x=cl((t-a)/(b-a));return x*x*x*(10+x*(-15+6*x))}
function hero39(t){
 const q=(a,b)=>ease39(t,a,b),k=robot38
 const reach=q(565.38,contact39), load=q(contact39,566.85),release=q(566.33,567.47)
 const plant=q(567.38,567.99),straight=q(567.6,568.6),leave=q(568.73,569.38)
 const x=301+3.95*reach+2.76*load+.94*release+.35*plant
 const y=803.6+6.64*reach+.34*sin(pi*load)-.90*load-1.57*straight
 const right=[302.2+8.28*reach,810.95+6.05*reach-1.45*sin(pi*reach)]
 const left=[299.35+8.17*release,814.4+2.6*release-1.22*sin(pi*release)]
 const close=q(565.06,565.97),wide=q(566.43,567.93)
 const zoom=15.3+48*close-26*wide-21.45*leave
 const cx=mix(300.9,306.7,close)+2.3*wide+1.95*leave
 const cy=mix(801,814,close)-6.6*wide-6.7*leave
 return {x,y,right,left,zoom,cx,cy,load,release,plant,straight,leave,
  head:q(566.55,567.48),look:q(567.47,568.32),smile:q(567.85,568.42),
  free:q(565.39,566.08),grip:q(565.91,566.9)}
}
function legs39(p,s,foot,knee){
 const [a,b]=s>0?p.right:p.left
 foot[0]=(a-p.x)/robot38-4;foot[1]=(b-p.y)/robot38-15
 const dx=foot[0]-18*s,dy=foot[1]-6,l=Math.max(1,hypot(dx,dy))
 const bend=Math.sqrt(Math.max(0,72**2-l*l/4))
 knee[0]=18*s+dx*.5+s*bend*dy/l*.56
 knee[1]=6+dy*.5-s*bend*dx/l*.56
}
function arms39(p,s,b,d){
 const open=s===1?p.free:p.grip
 const reach=Math.max(-128,(301+s*ladder381.half-p.x)/robot38)
 const spread=sin(pi*open)
 d[0]=mix(reach,s*(51+49*spread),open)
 d[1]=mix(-136,25,open)-42*spread
 b[0]=mix(reach*.5+s*43,s*57,open)+s*28*spread
 b[1]=mix(-76,-33,open)-10*spread
}
function imprint39(p,t){
 const a=cl((t-contact39)/.31)
 for(const [x,y] of [p.left,p.right]){
  const amount=cl(1-(817-y)/7)
  oval(x,817.12,1.1+amount*.65,.23+amount*.09,'rgba(26,51,79,'+(.08+.39*amount)+')')
 }
 if(t<contact39)return
 const x=p.right[0]
 tr(x,817.12,1,()=>{
  oval(0,.03,1.27,.205,'#556980')
  for(let j=-5;j<=5;j++)line([[j*.21,-.1],[j*.21+.05,.14]],'#d9e7f7',.05)
 },0,a)
 for(let i=0;i<45;i++){
  const v=cl((t-contact39)/(.16+.26*(i%7)/7)),s=i%2?1:-1
  const h=sin(i*715)**2
  const X=x+s*(.74+v*(.42+1.64*h)),Y=817+.14*cos(43*i)-4*v*(1-v)*(.06+h*.58)
  if(v<1){dot(X,Y+.026,.033+h*.021,'#5e7891aa');dot(X,Y,.032+h*.021,'#ffffff')}
 }
}
function powder39(u,x){
 if(u<2.95||u>6.65)return
 for(let i=0;i<230;i++){
  const born=2.95+1.96*((i*.618033)%1),v=(u-born)/(.75+(i%13)/15)
  if(v<=0||v>=1)continue
  const mag=sin(i*14.3)**2,z=x+(i%2?1:-1)*(14+v*(180+620*mag))
  const h=746-4*v*(1-v)*(9+90*mag)+sin(i*33)*5
  tr(z,h,1,()=>{oval(0,0,7+51*v,2+8*v,'#e8f4ff');dot(2,-5,1+mag,white)},0,.47*sin(pi*v)*step(born,2.95,4.4))
 }
}
function blanket39(w,pull,ready,tug,x,y){
 const rad=Math.sqrt(36-27*pull)
 function P(i,j){
  const z=1/(1-j*.42),bulge=Math.exp(-Math.pow((w-i-8)/11,2))
  const relief=.91*sin(i*.115+j*3)+.56*cos(i*.21-j*6)
  return [700+(406+i-700)*z,673+161*z+relief-2.5*bulge*(1-ready)]
 }
 const count=Math.ceil(w/18)
 for(let i=0;i<count;i++){
  const a=i*18,b=Math.min(w,a+18)
  for(let j=0;j<12;j++){
   const y0=j/12,y1=(j+1)/12,v=(1+sin(i*.57+j*.31))*.5
   poly([P(a,y0),P(b,y0),P(b,y1),P(a,y1)],'rgb('+(19+v*11)+','+(48+v*19)+','+(81+v*31)+')','#80b8d9',.43)
  }
 }
 for(let i=0;i<=4;i++)line(Array.from({length:count+1},(_,k)=>P(Math.min(w,k*18),i/4)),'#a8d2e9',1.15)
 const [a,b]=P(w,0),end=P(w,1),angle=2*w/(6+rad)
 line([[a,b],end],'#152a40',2*rad+1)
 line([[a,b],end],'#98acc1',2*rad)
 line([[a,b-1],[end[0],end[1]-1]],'#edfaff',rad*.53)
 dot(a,b,rad,'#19354d');dot(a,b,rad*.67,'#adc6d8')
 line([[a,b],[a+cos(angle)*rad*.65,b+sin(angle)*rad*.65]],'#4e637a',.9)
 dot(a,b,rad*.29,yellow)
 if(tug>0){line([[a,b],[x-6,y+2]],'#203243',1.5*tug);line([[x-8,y+2],[x-4,y+2]],'#ff8836',2*tug)}
 for(let i of [0,w])for(let j of [0,1])if(!i||ready>.01)dot(...P(i,j),i?2.5*ready:2.5,'#ff9c45')
 if(time>579.58&&ready>.5){glow(397,821,15,'#32db9eaa');dot(397,821,2,green)}
}
