function glass37(x,y,w,h){
 if(!windowGlass37)return
 c.save()
 c.globalAlpha=windowGlass37/100
 box(x,y,w,h,grad(x,y,x+w,y+h,'#fffbec65','#687e9855','#192e4770','#cde8f678'),18,'#f0faffad',1.5)
 box(x,y,w,h,grad(x,y,x,y+h,'#fcf6de44','#172c4312','#101b424e'),18)
 line([[x+22,y+1],[x+w-22,y+1]],'#ffffffdb',1.2)
 c.restore()
}
function tint37(){
 c.save();c.globalAlpha=steel36*.012
 box(0,0,1920,1080,grad(0,0,400,920,'#a92d16','#ff7f46','#ac4831ac'))
 c.restore()
}
// Front elevation at the clear edge of the aft flap.
const ladder381={x:301,half:2.63,pitch:3.45,first:290,top:285,bottom:816}
function rope37(u){
 if(u<.16)return
 const {x,half,pitch,first,top,bottom}=ladder381,f=step(u,.16,.59),end=mix(top,bottom,f)
 for(const X of [x-half,x+half]){
  line([[X,top],[X,end]],'#402c20',.54)
  line([[X,top],[X,end]],'#e9c18c',.34)
 }
 for(let y=first;y<=end;y+=pitch){
  line([[x-half,y],[x+half,y]],'#533e32',.48)
  line([[x-half,y-.05],[x+half,y-.05]],'#d4ab7b',.31)
 }
 if(f<1)tr(x,end,.105,coil,f*16)
}
function foot381(y,side){
 const {first,pitch}=ladder381
 const q=(y+142*robot38-first)/pitch
 // Alternating support and swing. Hold one boot at its rung until the other lands.
 const a=2*Math.floor((q-(side>0?1:0))/2)+(side>0?1:0)
 const contact=first+pitch*(a+2*step(q-a,1,2))
 return (contact-y)/robot38-15
}
function iceCaption381(x,y,w,h){
 c.save()
 const g=c.createLinearGradient(x,0,x+w,0)
 for(const [k,a] of [[0,0],[.14,.79],[.49,.87],[.84,.79],[1,0]])g.addColorStop(k,'rgba(6,20,39,'+a+')')
 box(x,y,w,h,g,20)
 c.restore()
}
