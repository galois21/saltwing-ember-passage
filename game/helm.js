onkeydown=e=>{
 let key=e.key.toLowerCase();keys[key]=true;if(e.repeat)return;
 if(ended){if(key==='r')location.reload();return}
 if(key==='m'||key==='escape')atlas=!atlas;
 if(key==='e'&&!atlas)dockAndTrade();
};
onkeyup=e=>keys[e.key.toLowerCase()]=false;
onblur=()=>{pointer=null;for(let k in keys)keys[k]=false};
const mouseX=e=>1200*e.offsetX/canvas.clientWidth;
canvas.onpointerdown=e=>{
 if(ended)return;
 if(atlas){islands.forEach(([x,z],i)=>{let [a,b]=chartPoint(x,z);if(abs(mouseX(e)-a-(b<750&&750*e.offsetY/canvas.clientHeight>b+12?(i===0?-30:i===1?32:0):0))<59&&abs(750*e.offsetY/canvas.clientHeight-b)<34&&atlas)selectPort(i)});return}
 if(mouseX(e)>946&&750*e.offsetY/canvas.clientHeight<270){atlas=true;return}
 pointer=mouseX(e)-600;
};
canvas.onpointermove=e=>{if(pointer!==null)pointer=mouseX(e)-600};onpointerup=()=>pointer=null;
let last=performance.now();
function frame(now){
 let dt=Math.min(.06,(now-last)/1000);last=now;
 if(!atlas&&!ended){time+=dt;sailBetweenReefs(dt)}
 paintHorizon();rollingSea();pearlAndCourse();drawArchipelago();eveningLight();sailboat();questHUD();requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
