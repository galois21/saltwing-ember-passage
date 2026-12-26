const islands = [ // east, north, radius, elevation, port, cargo
 [-102,222,45,16,'Cinder Light','Lamp oil'],[110,244,52,22,'Gale Mill','Sailcloth'],[39,414,54,29,'Sunvault','Sun glass'],
 [-300,340,58,33,'Hush Pines'],[333,427,53,24,'Copper Bay'],[318,42,65,31,'Wild Spire'],[-303,-66,72,20,'Mossbank'],[0,-154,51,17,'Reed Haven'],[-130,590,66,40,'Frost Crown'],[235,635,60,29,'Bell Key']
];
const ship={x:0,z:0,yaw:0,speed:0,turn:0,wind:100}, keys={}, cargo=new Set(), visited=new Set(), pearls=new Set();
const {sin,cos,PI,abs,hypot}=Math, tau=PI*2;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const bearing=(x,z)=>Math.atan2(x-ship.x,z-ship.z);
const distance=(x,z)=>hypot(x-ship.x,z-ship.z);
const wrap=a=>Math.atan2(sin(a),cos(a));
let target=0,time=0,notice='',until=0,atlas=false,ended=false,elapsed=0,pointer=null,started=false;
const treasures=[[-51,80],[15,171],[56,213],[-179,278],[-217,41],[226,97],[246,329],[114,524],[-66,482],[61,-70],[-142,-139],[333,209]];
function announce(text){notice=text;until=time+3}
function selectPort(i){target=i;atlas=false;announce('Course set  •  '+islands[i][4])}
function dockAndTrade(){
 let i=islands.findIndex(([x,z,r])=>distance(x,z)<r+36);
 if(i<0)return announce('Sail closer to a shore');
 const port=islands[i]; visited.add(i);ship.speed=0;ship.wind=100;
 if(i===7&&cargo.size===3){ended=true;return}
 if(port[5])cargo.add(i);
 announce(port[4]+'  •  '+(port[5]||'Wind restored'));
 target=[0,1,2,7].find(j=>!cargo.has(j));
}
function sailBetweenReefs(dt){
 let steer=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft));
 if(pointer!==null)steer=clamp(pointer/260,-1,1);
 ship.turn+=(steer-ship.turn)*dt*5;
 ship.yaw+=ship.turn*dt*1.37;
 const boost=keys[' ']&&ship.wind>0;
 const throttle=keys.s||keys.arrowdown?-12:boost?57:keys.w||keys.arrowup||pointer!==null?29:0;
 if(throttle)started=true;
 if(started)elapsed+=dt;
 ship.wind=clamp(ship.wind+dt*(boost?-24:keys[' ']?0:6),0,100);
 ship.speed+=(throttle-ship.speed)*dt*1.8;
 ship.x+=sin(ship.yaw)*ship.speed*dt;ship.z+=cos(ship.yaw)*ship.speed*dt;
 for(const [x,z,r] of islands){
  if(distance(x,z)<r+6){const a=bearing(x,z);ship.x=x-sin(a)*(r+6);ship.z=z-cos(a)*(r+6);ship.speed*=.86}
 }
 if(distance(0,230)>652){let a=bearing(0,230);ship.x=-651*sin(a);ship.z=230-651*cos(a);ship.speed=0;announce('Outer swell • Turn inland')}
 treasures.forEach(([x,z],i)=>{if(!pearls.has(i)&&distance(x,z)<10){pearls.add(i);ship.wind=100;announce('Tide pearl  +1  •  Wind restored')}});
}
