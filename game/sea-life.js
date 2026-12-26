// Scenery only. Each route is a small loop in open water, in world coordinates.
const crossings = [
  [47,24,14,11,'#27419b'], [-40,13,9,6,null], [-8,137,27,16,'#b53644'],
  [-186,83,39,21,'#087779'], [225,188,37,28,'#873689'], [-88,368,41,12,null],
  [200,380,29,40,'#117d8b'], [-236,506,40,34,'#96363b'], [90,540,41,28,null],
  [-105,-71,34,32,'#373676'], [143,-68,42,26,null], [294,556,35,22,'#0c628b'],
  [-223,229,32,26,null], [-19,296,15,12,'#0c7894'], [208,63,35,34,'#ab2845']
];
function passingKetch(color,phase){
  oval(0,0,12,1.1,'#03416092');
  for(let j=0;j<9;j++){
    const t=(j/9+time*.38)%1;
    oval(-8-t*15,t*1.4,3*(1-t),.24,'#fffdeaaf');
  }
  local(0,.25*sin(phase+time*2),1,()=>{
    c.rotate(.047*sin(phase+time));
    poly(ink,-10,-4,10,-3,6,0,-6,0);
    poly('#e77732',-9,-3,9,-2.6,8,-1.8,-8,-2.2);
    line(cream,.4,-10,-4,-2,-3,10,-3.2);
    box(.6,-18,.45,15,ink);
    poly('#ff4c23',1,-18,-5,-17+sin(time*4)*.5,1,-16);
    poly(cream,0,-16,-9,-6,0,-5);
    poly(color,0,-14,-6,-7,0,-6);
    poly(gold,-2,-10,-4,-8,-2,-7);
    poly(cream,1.6,-15,9,-4.6,1.6,-5.1);
    poly('#ffb334',1.6,-11,5,-6.3,1.6,-6.6);
    box(-7,-5,2,1.8,'#bc6031');
  });
  for(let i=0;i<4;i++)oval(0,1+i*.65,7-i+sin(time*3+i),.19,i%2?'#12295860':'#a5ebff60');
}
function surfacingWhale(phase){
  oval(0,0,14,1.7,'#064f7899');
  const rise=clamp(1.25+cos(phase+time*.72-2.7),0,1);
  local(0,0,rise,()=>{
    const skin='#25416a';
    local(-8,-1,1,()=>{
      c.rotate(.22*sin(phase+time*2));
      poly(skin,2,1,-1,-4,-6,-5,-8,-8,-4,-8,-1,-7,2,-9,5,-9,3,-6,0,-4,5,1);
      poly('#5488a7',-8,-8,-4,-8,-1,-7,5,-9,-1,-5);
    });
    c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-2,-5.5,6,-5);c.quadraticCurveTo(11,-5,11,0);c.fillStyle=skin;c.fill();
    poly(skin,-4,-2,-5,-5,0,-3);
    poly('#558ca7',-6,-1,0,-4,6,-4.9,9,-4,3,-3.9);
    poly('#b0e1e7',6,-.4,11,-1.4,11,0,6,0);
    oval(6,-1.9,.52,.52,ink);oval(6.15,-2,.17,.17,cream);
    for(let j=0;j<20;j++){
      let t=(j/20+time*.9)%1,dir=j%2?1:-1;
      oval(4+dir*t*t*(2+noise(j)*3),-5-14*t+10*t*t,.17+t*.16,.45,'#edffffd9');
    }
  });
  for(let j=0;j<14;j++)oval(12*sin(j*5),.38*sin(time*3+j),1.6,.22,cream);
}
function seaTraffic(){
  return crossings.map(([east,north,rx,rz,color],i)=>{
    let phase=i*2.4,t=phase+time*.12;
    let [x,y,s,d]=project(east+rx*sin(t),north+rz*cos(t));
    return {d,draw(){
      if(d<39||d>440||x< -18*s||x>1200+18*s)return;
      const direction=cos(t)*rx*cos(ship.yaw)+sin(t)*rz*sin(ship.yaw);
      local(x,y,s,()=>{
        c.globalAlpha=clamp((d-52)/18,0,1)*clamp((440-d)/155,0,1);
        if(direction<0)c.scale(-1,1);
        if(color)passingKetch(color,phase);else local(0,0,.72,()=>surfacingWhale(phase));
      });
    }};
  });
}
function coastalGulls(){
  for(let flock=0;flock<5;flock++)for(let j=0;j<4;j++){
    let a=wrap(flock*1.26-.04-time*.042-ship.yaw);
    let x=600+a*850-j*43,y=104+flock*21+sin(time+j)*9+abs(j-1)*18;
    if(x< -35||x>1235)continue;
    local(x,y,1-j*.12,()=>{
      let h=9*sin(time*3+j*.5);
      for(let side of [-1,1]){
        poly(ink,0,2,side*10,-6,side*24,h,side*10,-1,0,5);
        poly('#fffef4',0,1,side*10,-7,side*19,h*.65-2,side*10,-3,0,3);
      }
      oval(1,2,4,2,cream);poly('#fb8c1a',4,1,9,3,4,3);
    });
  }
}
