const canvas=document.querySelector('canvas'),c=canvas.getContext('2d');
const ink='#102e40',cream='#fff6da',gold='#ffcd52';
function poly(color,...v){c.fillStyle=color;c.beginPath();for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();c.fill()}
function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
function box(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function line(col,width,...v){c.beginPath();c.strokeStyle=col;c.lineWidth=width;for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.stroke()}
function gradient(y,h,...colors){let g=c.createLinearGradient(0,y,0,h);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function local(x,y,s,draw){c.save();c.translate(x,y);c.scale(s,s);draw();c.restore()}
function noise(i){const n=sin(i*123.7+55)*43758;return n-Math.floor(n)}
function project(x,z){let a=x-ship.x,b=z-ship.z,depth=60+a*sin(ship.yaw)+b*cos(ship.yaw),s=850/depth;return [600+s*(a*cos(ship.yaw)-b*sin(ship.yaw)),252+21*s,s,depth]}
function paintHorizon(){
 box(0,0,1200,260,dusk()?gradient(0,260,'#49397b','#ff9a86','#fff6a9'):gradient(0,260,'#207ebe','#71cef0','#ffebbd'));
 let sun=600+wrap((dusk()?1.55:.32)-ship.yaw)*810;
 for(let r of [91,65,45])oval(sun,124,r,r,r===45?'#fff9ce':'#fff3bc40');
 for(let i=0;i<32;i++){
  let x=600+wrap(i*.22-ship.yaw+time*.003)*800,y=45+noise(i)*155;
  if(x< -160||x>1360)continue;
  for(let j=0;j<9;j++){let r=10+noise(i*12+j)*28;oval(x+j*21-80,y-r*.5,r*1.6,r*.78,'#fff9eac9')}
  oval(x,y,125,6,'#fff9ea');
 }
 for(let j=0;j<3;j++)for(let i=0;i<90;i++){
  let x=600+wrap(i*.07-ship.yaw+j*.03)*840,h=(29+noise(i+j*100)*96)/(1+j*.7);
  if(x< -160||x>1360)continue;
  local(x,256,h/100,()=>{poly(['#8eb9cd','#649eb6','#478da2'][j],-142,0,-56,-49,0,-100,31,-81,119,0);poly('#28497542',0,-100,31,-81,119,0,-18,0,20,-53);if(h>76)poly('#fff6e6',-43,-61,0,-100,31,-81,56,-58,9,-74,-4,-62,-11,-73)})
 }
 for(let i=0;i<11;i++){let x=600+wrap(.07+noise(i)*.19-ship.yaw+time*.013)*810,y=89+noise(i+6)*58,h=4*sin(time*4+i);line('#284864',2,x-8,y-h,x,y,x+7,y-h)}
}
function rollingSea(){
 box(0,252,1200,500,gradient(252,750,'#237ba2','#05b8c2','#0989a6','#07507a'));
 for(let i=0;i<1400;i++){
  let u=(noise(i)+time*.019)%1,y=253+u*u*500,x=noise(i+50)*1270-40+12*sin(i+time),w=(5+noise(i+8)*74)*u;
  let light=abs(x-600-wrap(.32-ship.yaw)*810)<(60+u*220)*noise(i+1);
  poly(light?'#fff2baba':i%3?'#89fff950':'#033e7045',x,y,x+w,y-2*u,x+w*1.6,y+u,x+w*.35,y+u*3);
 }
}
function dusk(){return cargo.size===1||cargo.size===3}
function eveningLight(){
 if(!dusk())return;
 c.save();c.globalCompositeOperation='multiply';box(0,0,1200,750,gradient(0,750,'#783d98','#ffa668','#bc6292','#554f99'));c.restore();
 for(let i=0;i<85;i++)oval(noise(i)*1200,noise(i+4)*123,1,1.3,'#fffeecad');
 for(let [x,z,r,h,n] of islands){let [X,Y,s]=project(x,z);if(s<=0||s>24)continue;
 for(let side of [-1,1]){let u=X+side*r*.47*s,v=Y-(h-5)*s;oval(u,v,4*s,4*s,'#ffb23044');oval(u,v,1.4*s,1.4*s,'#fff680')}
 }
}
