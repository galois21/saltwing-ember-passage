function label(str,x,y,size,col=cream,align='center',font='sans-serif'){
 c.fillStyle=col;c.textAlign=align;c.font=`bold ${size}px ${font}`;c.fillText(str,x,y)
}
function diamond(x,y,r,col){poly(col,x,y-r,x+r,y,x,y+r,x-r,y)}
function chartPoint(x,z){let k=atlas?.43:.19;return [(atlas?600:1062)+(x-(atlas?0:ship.x))*k,(atlas?382:137)-(z-(atlas?230:ship.z))*k]}
function navigationChart(){
 let X=atlas?600:1062,Y=atlas?382:137,R=atlas?311:107,k=atlas?.43:.19;
 if(atlas)box(0,0,1200,750,'#092338de');
 oval(X,Y,R+6,R+6,ink);oval(X,Y,R+3,R+3,gold);oval(X,Y,R,R,'#116682');
 c.save();c.beginPath();c.arc(X,Y,R,0,tau);c.clip();
 for(let i=-800;i<1200;i+=150){let [x,y]=chartPoint(i,i);line('#ffffff25',1,x,0,x,750);line('#ffffff25',1,0,y,1200,y)}
 let [px,py]=chartPoint(ship.x,ship.z),[tx,ty]=chartPoint(...islands[target]);
 c.setLineDash([6,4]);line(gold,3,px,py,tx,ty);c.setLineDash([]);
 if(atlas)treasures.forEach((p,i)=>{if(!pearls.has(i))diamond(...chartPoint(...p),5,gold)});
 islands.forEach(([x,z,r,h,name],i)=>{
   const [a,b]=chartPoint(x,z);
   local(a,b,1,()=>paintCoast(i,r*k));
   if(atlas){
     let offset=i===0?-30:i===1?32:0;
     box(a-59+offset,b+13,118,21,ink,6);
     label(name,a+offset,b+29,16,i===target?gold:cream);
   }
 });
 treasures.forEach((p,i)=>{if(!pearls.has(i)&&!atlas)diamond(...chartPoint(...p),atlas?5:2.5,gold)});
 local(px,py,1,()=>{c.rotate(ship.yaw);poly(ink,0,-19,13,14,0,9,-13,14);poly('#ff6038',0,-15,10,11,0,5,-10,11);poly(cream,0,-15,0,5,-10,11)});c.restore();
 oval(X,Y-R,15,15,ink);label('N',X,Y-R+6,17,gold);
 if(atlas){label('THE EMBER PASSAGE',600,39,29,gold);label(`Click a port to set course   •   ${visited.size}/10 shores   •   ${pearls.size}/12 pearls   •   M close`,600,729,21)}else{box(993,232,138,31,ink,15);label('M   •   CHART',1062,254,17)}
}
function questHUD(){
 let [x,z,r,h,name]=islands[target],d=distance(x,z),a=wrap(bearing(x,z));
 box(25,25,352,118,'#09273bf2',17);diamond(52,55,13,gold);diamond(52,55,6,ink);
 label('EMBER RUN',77,62,21,gold,'left');label(cargo.size+' / 3',353,62,21,cream,'right');
 label(cargo.size===3?'Return to Reed Haven':'Gather beacon supplies',46,99,26,cream,'left');
 for(let i=0;i<3;i++)box(46+i*105,117,98,6,cargo.has(i)?gold:'#436077',3);
 let X=abs(a)>1?(a<0?124:1076):clamp(600+sin(a)*850*d/Math.max(1,60+d*cos(a)),124,1076),Y=abs(a)>1?340:clamp(project(x,z)[1]+83,320,465);
 box(X-111,Y-29,222,39,ink,18);label((a< -1?'◀ ':'')+name+'  '+Math.max(0,Math.round(d-r))+'m'+(a>1?' ▶':''),X,Y-3,19,gold);diamond(X,Y-44,15,ink);diamond(X,Y-44,11,gold);
 box(25,632,235,91,'#09273bf2',15);label(Math.round(abs(ship.speed))+' kn',45,668,26,cream,'left');diamond(169,659,11,gold);label(pearls.size+'/12',189,667,19,gold,'left');label('WIND',45,703,16,cream,'left');box(101,691,138,12,'#38556d',6);box(101,691,1.38*ship.wind,12,'#52ebdd',6);
 box(279,675,646,48,'#09273bea',22);label('W S  Sail     A D  Turn     SPACE  Boost     E  Dock     M  Map',602,706,20);
 let near=islands.find(([x,z,r])=>distance(x,z)<r+36);
 if(time<until||near){box(387,570,426,47,ink,20);label(time<until?notice:'E   •   Dock at '+near[4],600,601,23,gold)}
 navigationChart();
 if(ended){box(0,0,1200,750,'#072238c9');label('The passage burns bright',600,330,56,gold,'center','serif');label(`Beacon lit  •  ${Math.floor(elapsed)} seconds  •  ${visited.size} shores  •  ${pearls.size} pearls`,600,391,24);label('R   /   New voyage',600,471,23,gold)}
}

function paintCoast(i,r){
 const [rim,top]=terrain[i];
 function contour(scale,fill){
   const points=[];
   for(let j=0;j<24;j++){
     let angle=j*tau/24;
     let radius=scale*(.95+.11*sin(angle*3+i*2)+.17*(noise(i*43+j)-.5));
     points.push(cos(angle)*radius,sin(angle)*radius);
   }
   poly(fill,...points);
 }
 contour(r+4,visited.has(i)?'#5fffb4':'#3eb8cd');
 contour(r+1.6,cream);contour(r,rim);contour(r*.72,top);
 if(atlas){
   local(0,7,.51,landmarks[i]);
   if(visited.has(i))line(cream,3,-r,0,-r+4,4,-r+11,-5);
 }
 if(i<3||i===7||i===target){
   const x=atlas?r*.78:0,y=atlas?-r*.57:0;
   diamond(x,y,atlas?9:6,ink);diamond(x,y,atlas?6:3.8,i===target?gold:cream);
 }
}
