function pine(x,y,s){local(x,y,s,()=>{
 box(-.6,-8,1.2,8,'#673935');for(let j=0;j<3;j++){let w=4-j*.8,b=-2-j*3;poly('#105455',-w,b,0,b-8,w,b);poly('#24915e',-w,b,0,b-8,-.8,b-2)}
})}
function cottage(x,y,s){local(x,y,s,()=>{
 box(-5,-6,10,6,cream);box(1,-6,4,6,'#dd9051');box(-3,-3,2,3,ink);box(2,-4,2,2,ink);box(2,-11,1.5,4,'#853d30');poly('#b73729',-7,-5,-2,-11,4,-11,7,-5);poly('#ff7235',-7,-5,-2,-11,2,-5)
})}
function beacon(){
 poly(cream,-8,0,-4,-37,4,-37,8,0);for(let y of [-11,-27]){let w=8+y*.11;poly('#ed432a',-w,y,w,y,w-.9,y-8,-w+.9,y-8)}
 poly('#793b454a',0,0,0,-37,4,-37,8,0);box(-7,-38,14,2,ink);box(-4,-46,8,8,ink);box(-3,-45,6,6,gold);oval(0,-42,9,9,'#ffdf734d');box(-.5,-57,1,10,ink);poly('#f54527',0,-57,12,-55,8,-53,12,-51,0,-52);poly('#ba331d',-7,-46,0,-52,7,-46);box(-2,-6,4,6,ink);box(-1,-24,2,4,ink)
}
function windmill(){
 poly(cream,-10,0,-7,-24,7,-24,10,0);poly('#c54525',-10,-23,0,-35,10,-23);box(-2,-7,4,7,ink);
 local(0,-21,1,()=>{c.rotate(time*.52);for(let j=0;j<4;j++){c.rotate(PI/2);box(0,0,24,1,'#64342b');box(6,1,17,4,cream);for(let k=6;k<24;k+=4)box(k,1,.5,4,'#995839')}oval(0,0,2,2,ink)})
}
function sunGate(){
 for(let i of [-1,1]){box(i*14-4,-39,8,39,'#ce7849');box(i*14-4,-39,3,39,'#ffca72');box(i*14-6,-40,12,4,cream)}
 box(-18,-44,36,5,'#933e2a');poly(gold,-23,-44,0,-51,23,-44);oval(0,-26,10,10,gold);oval(0,-26,7,7,'#fffbcd')
}
function cliffHarbor(i,r,h){
 oval(0,1,r*1.23,9,'#66ffe27a');oval(0,1,r*1.1,7,cream);oval(0,0,r*1.06,6,'#efba72');
 poly("#81454a",-r,0,-r,-h+r*.25,0,-h,r,-h+r*.25,r,0,0,4);
 for(let j=0;j<18;j++){
  let x=(j/9-1)*r,b=4*(1-(x/r)**2),y=-h+abs(x)*.24+noise(j+i)*3,w=r/8;
  poly(['#81454a','#aa5341','#d47447','#8f4440'][j%4],x,b,x+noise(j)*4,y,x+w,y-2,x+w-2,b);poly('#f59c51',x,b,x+noise(j)*4,y,x+w*.52,y,x+w*.20,b);box(x,y-2,w,3,'#619635');
 }
 oval(0,-h+3,r*.8,6,'#9cbf38');
 if(i>2&&i!==7){poly('#654351',-r*.6,-h,0,-h*2.5,r*.5,-h);poly('#df794c',-r*.6,-h,0,-h*2.5,-6,-h*1.52,0,-h);poly(cream,-r*.23,-h*1.94,0,-h*2.5,r*.17,-h*2,-2,-h*2.14)}
 for(let j=0;j<21;j++){let x=(noise(j+i*32)-.5)*r*1.9;if(abs(x)>9)pine(x,-h+abs(x)*.21,noise(j+14)*1.3+.5)}
 for(let j of [-1,1])cottage(j*r*.47,-h+8,1.05);
 local(0,-h+4,1,()=>{if(i===0)local(0,0,.76,beacon);else if(i===1)windmill();else if(i===2)sunGate();else cottage(0,0,1.7)});
 for(let j=0;j<10;j++)oval(noise(j)*r*2-r,4+sin(time+j)*2,noise(j+6)*6,.56,cream);
 box(-12,4,22,2,'#653a34');for(let j=-12;j<=10;j+=5)box(j,2,1,6,'#533336');
}
function drawArchipelago(){
 islands.map(([x,z,r,h],i)=>[...project(x,z),i,r,h]).sort((a,b)=>b[3]-a[3]).forEach(([x,y,s,d,i,r,h])=>{
  if(d<26||x+r*s*1.3<0||x-r*s*1.3>1200)return;
  c.globalAlpha=clamp(1.3-d/850,.25,1);local(x,y,s,()=>cliffHarbor(i,r,h));c.globalAlpha=1;
 });
}
function pearlAndCourse(){
 let [x,z,r]=islands[target],a=bearing(x,z),len=distance(x,z)-r-5;
 for(let t=0;t<len;t+=6){let u=t/len,k=-sin(u*PI)*Math.min(15,len*.21),[X,Y,s]=project(ship.x+sin(a)*t+cos(a)*k,ship.z+cos(a)*t-sin(a)*k);if(s>0&&Y<740){oval(X,Y,1.3*s,.65*s,ink);oval(X,Y-2,s,s*.58,gold)}}
 treasures.forEach(([x,z],i)=>{let [X,Y,s]=project(x,z);if(!pearls.has(i)&&s>0&&s<23&&X>0&&X<1200)local(X,Y,s,()=>{oval(0,0,4,1,cream);oval(0,0,3,.7,'#05b2bc');let h=-5+sin(time*2+i);poly(gold,0,h-4,3,h,0,h+4,-3,h);poly(cream,0,h-4,0,h+2,-3,h)})});
}
