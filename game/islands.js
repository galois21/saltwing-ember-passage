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
function hushGrove(){
 for(const [x,s] of [[-14,2.2],[13,2.8],[0,3.7]])pine(x,0,s);
 for(let x of [-10,0,10]){
   line('#612f29',.6,x,-19,x,-13);
   oval(x,-13,2,2,gold);
 }
}
function copperWorks(){
 for(let x of [-17,-8]){
   box(x,-34,5,34,'#823d3c');box(x,-33,2,32,'#f38444');box(x-1,-36,7,4,ink);
   for(let j=0;j<4;j++){
     let u=(j+time*.65)%4;
     oval(x+2+u*u,-37-4*u,1+u*1.4,1+u,'#ffe7bea8');
   }
 }
 box(-14,-16,32,16,'#b84830');
 oval(7,-17,14,14,'#165866');oval(5,-17,11,13,'#40b8aa');
 box(-8,-17,30,17,'#dc7a3a');box(-9,-19,32,3,gold);
 for(let x of [-5,3,11])box(x,-13,5,11,ink,2);
}
function stoneNeedles(){
 for(let [x,h] of [[-17,28],[15,39],[0,61]]){
   poly('#423562',x-13,0,x-5,-h+13,x+3,-h,x+10,0);
   poly('#9c79b7',x-13,0,x-5,-h+13,x+3,-h,x-3,-10);
   poly('#f9b997',x-5,-h+13,x+3,-h,x-2,-h+17);
 }
}
function mossBridge(){
 c.beginPath();c.arc(0,0,23,PI,tau);c.strokeStyle='#164f56';c.lineWidth=10;c.stroke();
 for(let j=0;j<11;j++){
   local(0,0,1,()=>{c.rotate((j-5)*.28);box(-3,-30,6,10,'#548e72');box(-3.6,-32,7,4,'#a3ce43')});
 }
 for(let j=-2;j<=2;j++)box(j*5,-21,1,6+sin(j)*5,'#5d9f37');
}
function havenPagoda(){
 box(-.6,-51,1.2,14,ink);poly('#fc5521',0,-51,13,-48,0,-45);
 for(let i=0;i<3;i++){
   let w=21-4*i,y=-12*i;
   box(-w*.53,y-10,w*1.06,10,'#a13527');
   for(let side of [-1,1])box(side*w*.26-1.5,y-7,3,6,gold);
   poly('#16435c',-w,y-13,-w*.58,y-11,0,y-19,w*.58,y-11,w,y-13,w*.73,y-7,-w*.73,y-7);
   line('#ffa92e',1,-w,y-13,-w*.73,y-7,w*.73,y-7,w,y-13);
 }
}
function frostSummits(){
 for(let [x,h] of [[-17,37],[18,44],[0,58]]){
   poly('#53799e',x-24,0,x,-h,x+23,0);
   poly('#9de0ef',x-24,0,x,-h,x-4,-10);
   poly('#fffef7',x-11,-h*.54,x,-h,x+10,-h*.56,x+4,-h*.65,x,-h*.48,x-3,-h*.64);
 }
}
function bellTower(){
 for(let side of [-1,1]){box(side*13-2,-35,5,35,'#8e3841');box(side*13-2,-35,2,35,'#fc8b4d')}
 poly(ink,-19,-33,0,-48,19,-33);box(-18,-34,36,3,'#e25236');
 local(0,-32,1,()=>{
   c.rotate(sin(time*1.6)*.17);line(ink,2,0,0,0,24);oval(0,24,2,2,gold);
   oval(0,12,7,8,gold);poly(gold,-7,11,7,11,10,21,-10,21);box(-10,20,20,2,'#c6661e');
 });
}
// Shoreline, grass or stone cap, shadow and sunlit cliff. Shared with both charts.
const terrain=[
 ['#c44829','#ef8036','#8e3934','#ffaf62'], ['#9ea927','#edcf43','#a36b38','#ffd975'],
 ['#cc842a','#ffc262','#a04c2a','#ffdc93'], ['#085a51','#22986e','#235565','#64ad89'],
 ['#ae5134','#da783e','#733745','#e88959'], ['#654586','#b58bc5','#413562','#9d7bb4'],
 ['#448431','#94c944','#365952','#84aa68'], ['#13848a','#49ccc0','#236375','#67b1a6'],
 ['#85cbe3','#f4fdff','#526e9e','#a1dbee'], ['#a34e6a','#f38f84','#783853','#da7976']
];
const landmarks=[()=>local(0,0,.76,beacon),windmill,sunGate,hushGrove,copperWorks,stoneNeedles,mossBridge,havenPagoda,frostSummits,bellTower];
function cliffHarbor(i,r,h){
 const [rim,top,shade,lit]=terrain[i];
 oval(0,1,r*1.23,9,'#66ffe27a');oval(0,1,r*1.1,7,cream);oval(0,0,r*1.06,6,'#efba72');
 poly(shade,-r,0,-r,-h+r*.25,0,-h,r,-h+r*.25,r,0,0,4);
 for(let j=0;j<18;j++){
  let x=(j/9-1)*r,b=4*(1-(x/r)**2),y=-h+abs(x)*.24+noise(j+i)*3,w=r/8;
  poly(shade,x,b,x+noise(j)*4,y,x+w,y-2,x+w-2,b);poly(lit,x,b,x+noise(j)*4,y,x+w*.52,y,x+w*.20,b);box(x,y-2,w,3,rim);
 }
 oval(0,-h+3,r*.8,6,top);
 for(let j=0;j<21;j++){let x=(noise(j+i*32)-.5)*r*1.9;if(abs(x)>(i<3?10:22))pine(x,-h+abs(x)*.21,noise(j+14)*1.3+.5)}
 for(let j of [-1,1])cottage(j*r*.47,-h+8,1.05);
 local(0,-h+4,1,landmarks[i]);
 for(let j=0;j<10;j++)oval(noise(j)*r*2-r,4+sin(time+j)*2,noise(j+6)*6,.56,cream);
 box(-12,4,22,2,'#653a34');for(let j=-12;j<=10;j+=5)box(j,2,1,6,'#533336');
}
function drawArchipelago(){
 const scenery=seaTraffic();
 islands.forEach(([east,north,r,h],i)=>{
   const [x,y,s,d]=project(east,north);
   if(d<26||x+r*s*1.3<0||x-r*s*1.3>1200)return;
   scenery.push({d,draw(){local(x,y,s,()=>{
     c.globalAlpha=clamp(1.3-d/850,.25,1);
     cliffHarbor(i,r,h);
   })}});
 });
 scenery.sort((a,b)=>b.d-a.d).forEach(item=>item.draw());
 coastalGulls();
}
function pearlAndCourse(){
 let [x,z,r]=islands[target],a=bearing(x,z),len=distance(x,z)-r-5;
 for(let t=0;t<len;t+=6){let u=t/len,k=-sin(u*PI)*Math.min(15,len*.21),[X,Y,s]=project(ship.x+sin(a)*t+cos(a)*k,ship.z+cos(a)*t-sin(a)*k);if(s>0&&Y<740){oval(X,Y,1.3*s,.65*s,ink);oval(X,Y-2,s,s*.58,gold)}}
 treasures.forEach(([x,z],i)=>{let [X,Y,s]=project(x,z);if(!pearls.has(i)&&s>0&&s<23&&X>0&&X<1200)local(X,Y,s,()=>{oval(0,0,4,1,cream);oval(0,0,3,.7,'#05b2bc');let h=-5+sin(time*2+i);poly(gold,0,h-4,3,h,0,h+4,-3,h);poly(cream,0,h-4,0,h+2,-3,h)})});
}
