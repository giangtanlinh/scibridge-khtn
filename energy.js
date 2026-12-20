// Grade 9: direct manipulation, SI units, ideal mechanical systems.
// Both the live view and the quiz illustrations use the same physical model.
(()=>{
'use strict';
const BALL='9-2',PEND='9-3',G=10,D=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mass=['Khối lượng','Mass'],height=['Độ cao','Height'],speed=['Tốc độ','Speed'],angle=['Góc lệch','Angle'];
const HORIZONTAL=0,FALL=1,UP=2;
const motionNames=[['Ném ngang','Horizontal throw'],['Rơi tự do','Free fall'],['Ném lên cao','Upward throw']];
const flightNotes=[
 ['Kéo bóng lên xuống để thay đổi độ cao. Kéo đầu mũi tên xanh để chỉnh tốc độ. Bấm vào bóng để đổi khối lượng.',
  'Drag the ball up or down to change its height. Drag the blue arrowhead to set its speed. Click the ball to change its mass.'],
 ['Kéo bóng lên cao rồi bấm Chạy để thả từ trạng thái nghỉ. Chọn Nửa độ cao để so sánh động năng và thế năng.',
  'Drag the ball up and press Play to release it from rest. Choose Half height to compare kinetic and potential energy.'],
 ['Kéo bóng để chọn độ cao ban đầu. Kéo đầu mũi tên xanh lên xuống để chỉnh tốc độ ném. Bấm Chạy để xem bóng lên cao rồi rơi xuống.',
  'Drag the ball to set its starting height. Drag the blue arrowhead vertically to set the launch speed. Press Play to see the ball rise and fall.']
];
const series=[
 {id:BALL,title:['So sánh hai dạng năng lượng','Comparing kinetic and potential energy'],
  task:flightNotes[0],
  controls:[[mass,1,4,1,2,'kg'],[height,0,5,.1,2,'m'],[speed,0,10,.2,5,'m/s']]},
 {id:PEND,title:['Cơ năng của con lắc','Pendulum energy'],
  task:['Kéo quả nặng theo cung tròn hoặc kéo nút xanh lá để đổi độ cao. Kéo nút xanh dương để chỉnh chiều dài dây. Bấm vào quả nặng để đổi khối lượng.',
  'Drag the bob along the arc or drag the green handle to adjust its height. Drag the blue grip to set the length. Click the bob to change its mass.'],
  controls:[[angle,-60,60,.1,45,'°'],[mass,1,5,1,2,'kg'],[['Chiều dài dây','String length'],.5,2,.05,1,'m'],
   [['Mốc dưới điểm thấp nhất','Reference below lowest point'],0,.5,.01,0,'m'],[['Biên độ','Amplitude'],0,60,.1,60,'°']]}
];
const val=(n,d=2)=>{
 const s=String(+n.toFixed(d));return lang?s:s.replace('.',',')
};
const unit=(n,u,d=2)=>val(n,d)+(u==='°'?'':' ')+u;
const L=(p)=>p[lang], energyLabels=[['Wđ','Kinetic'],['Wt','Potential'],['W','Total']];
const names=[['Động năng','Kinetic energy'],['Thế năng','Potential energy'],['Cơ năng','Mechanical energy']];
function read(s){
 // Round the displayed pair together, to keep the sum consistent to 0.01 J.
 const w=Math.round((s.w+1e-10)*100),p=Math.round((s.p+1e-10)*100);
 return [(w-p)/100,p/100,w/100]
}
// Positive y is upward. The last frame is the instant before contact.
// Saved trials keep the initial conditions, motion type and observation time.
function flight([m,h0,u,mode=HORIZONTAL,observedAt],f=0){
 if(mode===FALL)u=0;
 const ux=mode===HORIZONTAL?u:0,uy=mode===UP?u:0;
 const slide=h0===0&&ux>0;
 const apex=uy/G,highest=h0+uy*uy/(2*G);
 const end=slide?1:(uy+Math.sqrt(uy*uy+2*G*h0))/G;
 let t=clamp(observedAt??(f*end),0,end);
 if(Math.abs(t-apex)<1e-10)t=apex;
 const landed=t===end&&end>0&&!slide,atTop=apex>0&&t===apex;
 const vy=slide||atTop?0:uy-G*t;
 const h=landed?0:slide||!t?h0:Math.max(0,highest-G*(t-apex)**2/2);
 const w=m*(G*h0+u*u*.5),p=atTop?w:Math.min(w,m*G*h),k=w-p;
 return {m,h0,u,h,v:Math.hypot(ux,vy),vy,x:ux*t,t,end,w,p,k,mode,apex,highest,atTop,landed}
}
function phaseName(s){
 if(s.landed)return T('Sắp chạm đất','Just before landing');
 if(s.atTop)return T('Ở đỉnh quỹ đạo','At the top');
 if(!s.end)return T('Nâng bóng lên','Raise the ball');
 if(!s.t)return s.mode===FALL?T('Lúc thả','At release'):T('Lúc ném','At launch');
 if(s.vy>0)return T('Đang đi lên','Going up');
 if(s.vy<0)return T('Đang rơi','Falling');
 return T('Chuyển động ngang','Moving horizontally')
}
const scaleY=mode=>mode===UP?S/2:S;
function pendulum([a,m,len=1,z=0,A=60]){
 A=Math.max(Math.abs(a),A);
 const rise=len*(1-Math.cos(a*D)),h=rise+z,hMax=z+len*(1-Math.cos(A*D));
 const p=m*G*h,w=m*G*hMax,k=Math.max(0,w-p);
 return {a,A,m,len,z,h,rise,hMax,p,w,k,v:Math.sqrt(2*k/m)}
}
const angleForHeight=(len,z,h,side)=> (side<0?-1:1)*Math.acos(clamp(1-(h-z)/len,.5,1))/D;
// Use a phase variable for a nonlinear pendulum. Unlike a uniform sweep of
// the angle, this reaches zero speed at the ends and never drifts in energy.
function initialPhase(a,A){
 const p=Math.asin(clamp(Math.sin(a*D/2)/Math.sin(A*D/2),-1,1));
 return a>0?Math.PI-p:p
}
function stepPhase(phi,A,len,dt){
 const b=Math.sin(A*D/2),freq=Math.sqrt(G/len);
 const rate=x=>freq*Math.sqrt(1-(b*Math.sin(x))**2);
 const n=Math.max(1,Math.ceil(dt*100)),ds=dt/n;
 for(let j=0;j<n;j++){
  const k1=rate(phi),k2=rate(phi+k1*ds/2),k3=rate(phi+k2*ds/2),k4=rate(phi+k3*ds);
  phi+=ds*(k1+2*k2+2*k3+k4)/6
 }
 return phi%(2*Math.PI)
}
const phaseAngle=(phase,A)=>2*Math.asin(Math.sin(A*D/2)*Math.sin(phase))/D;
const ink='#143852',blue='#125fc6',teal='#007564';
const box=(x,y,w,h,r,c,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
const circle=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const path=(d,c,w=3,dash='',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const textAt=(x,y,s,c=ink,size=26,weight=670)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-weight="${weight}">${s}</text>`;
const tag=(x,y,w,s,c=ink,fs=25)=>box(x-w/2,y-22,w,44,15,'#ffffff',c+'42',2)+textAt(x,y+fs*.34,s,c,fs);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const curve=(cx,cy,r,deg)=>[cx+r*Math.sin(deg*D),cy+r*Math.cos(deg*D)];
function arc(x,y,r,a,b,c,w,dash){
 if(a===b)return '';
 const [x1,y1]=curve(x,y,r,a),[x2,y2]=curve(x,y,r,b);
 return path(`M${x1} ${y1}A${r} ${r} 0 0 ${b>a?0:1} ${x2} ${y2}`,c,w,dash)
}
const dim=(x,y,Y,c=teal)=>{
 const u=Y-y,arrow=Math.min(11,Math.max(0,u*.36));
 return u<.6?circle(x,Y,4,c):path(`M${x} ${y}V${Y}M${x-9} ${y}h18M${x-9} ${Y}h18`,c,2.7)+
 (u>10?path(`M${x} ${y}l-5 ${arrow}h10ZM${x} ${Y}l-5 -${arrow}h10Z`,c,1,'',c):'')
};
let instance=0;
function defs(id){
 return `<defs>
  <linearGradient id="${id}sky" x2="0%" y2="100%"><stop stop-color="#d7efff"/><stop offset="1" stop-color="#fcfeff"/></linearGradient>
  <radialGradient id="${id}gold" cx="33%" cy="23%" r="82%"><stop stop-color="#ffec94"/><stop offset=".52" stop-color="#ffc447"/><stop offset="1" stop-color="#f09019"/></radialGradient>
  <pattern id="${id}grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#b9d9f0" stroke-width="1.3" opacity=".52" fill="none"/></pattern>
 </defs>`
}
function bob(x,y,m,id,r){
 return circle(x,y+3,r+1,'#30425b29')+circle(x,y,r,'url(#'+id+'gold)',ink,3.6)+
 path(`M${x-r*.68} ${y-r*.38}q${r*.24} -${r*.43} ${r*.74} -${r*.4}`,'#fff9c9',5)+
 textAt(x,y+8,m+' kg','#442d0c',23,745)
}
function background(id,isPend,mode=HORIZONTAL){
 if(isPend)return defs(id)+box(0,0,800,460,14,'#f0f8ff')+box(0,0,800,460,14,'url(#'+id+'grid)');
 const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".78"><path d="M0 0a15 15 0 0 1 18-17 24 24 0 0 1 46-2 16 16 0 0 1 19 19Z" fill="white"/></g>`;
 const pine=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M0 0V-33','#548376',4)}${path('M0-74l-17 33h7l-16 27h52L10-41h7Z',c,1,'',c)}</g>`;
 return defs(id)+box(0,0,800,460,14,'url(#'+id+'sky)')+
 circle(686,92,48,'#fff4bd80')+circle(686,92,35,'#ffdd80')+cloud(502,105,.91)+cloud(237,139,.75)+cloud(627,121,1.2)+
 path('M0 350L115 287 161 303 285 245 344 271 426 211 566 315 637 283 800 321V453H0Z','none',0,'','#c4e2f2')+
 path('M363 257L426 211 490 258 447 243 428 254 405 239Z','none',0,'','#f2fcff')+
 path('M0 346Q131 266 311 345T610 328Q702 247 800 283V439H0Z','none',0,'','#a5d8ce')+
 path('M0 357Q220 316 358 354T657 357Q728 329 800 357V443H0Z','none',0,'','#74bdaa')+
 pine(747,389,1.35,'#378d79')+pine(698,390,.86,'#559d86')+pine(778,399,.84,'#438775')+pine(529,391,.67,'#469783')+
 path('M0 404Q219 361 433 390T800 392V448H0Z','none',0,'','#acdba1')+
 box(0,411,800,49,0,'#86c996')+path('M0 411H800','#357e62',3)+
 seq(19,i=>path(`M${10+i*44} ${431+(i%3)*5}l-3 -5m3 5l4 -7`,'#52a574',2))+
 seq(6,i=>{const y=BASE-S*i;return path(`M73 ${y}H678`,'#6296b765',1.6,'5 9')})+
 box(15,63,52,334,19,'#ffffffcd','#b7d6e7',1.6)+textAt(40,44,'m',teal,24)+
 seq(11,i=>{const y=BASE-i*S/2;return path(`M${i%2?59:53} ${y}H67`,teal,2.3)+(i%2?'':textAt(35,y+8,mode===UP?i:i/2,ink,22,560))})
}
const X=202,BASE=371,S=54,tipX=v=>X+79+v*42;
const VECTOR_X=613,VECTOR_Y=249,VECTOR_STEP=9.5;
function verticalScene(s,id,live){
 const up=s.mode===UP,x=322,scale=scaleY(s.mode),y=BASE-scale*s.h;
 const first=BASE-scale*s.h0,peak=BASE-scale*s.highest;
 const c=s.atTop?'#94560a':s.vy>0?blue:teal;
 const tx=VECTOR_X,ty=VECTOR_Y-s.vy*VECTOR_STEP;
 let svg=`<ellipse cx="${x}" cy="411" rx="${45-2.6*s.h}" ry="7" fill="#124839" opacity="${.32-.022*s.h}"/>`;
 // The path is vertical. Only the velocity vector changes direction.
 svg+=path(`M${x} ${peak}V${BASE}`,'#487397',3,'6 8');
 if(up){
  svg+=path(`M197 ${peak}H454`,'#94631b',2.6,'7 7')+circle(x,peak,5,'#976322');
 }
 if(s.t>0&&Math.abs(y-first)>42)svg+=circle(x,first,35,'#ffffffa0','#a4753b',2.2);
 if(s.t>0){
  const from=up&&s.t>s.apex?peak:first;
  svg+=path(`M${x} ${from}V${y}`,blue,4,'4 9')
 }
 svg+=path(`M122 ${y}H${x}`,teal,2.4,'5 7')+dim(122,y,BASE)+
  tag(121,y,120,unit(s.h,'m'),teal,24)+tag(305,32,302,phaseName(s),c,24);
 svg+=tag(625,32,285,(up?'hₘₐₓ = ':'h₀ = ')+unit(up?s.highest:s.h0,'m',3),ink,23);
 svg+=bob(x,y,s.m,id,38);
 if(live&&!s.t){
  for(const d of [-1,1])if(d<0?s.h0<5&&y>118:s.h0>0)
   svg+=path(`M${x-10} ${y+49*d}l10 ${8*d} 10 ${-8*d}`,teal,4.5)
 }
 // Keep the entire vector visible even at maximum speed near the ground.
 svg+=box(488,80,250,345,22,'#ffffffed','#b0d0e6',2)+
  textAt(tx,119,unit(s.v,'m/s'),blue,28)+
  path(`M${tx} 148V390`,'#b6cfe3',4,'5 8')+
  path(`M522 ${VECTOR_Y}H703`,'#90aecb',2.3,'6 6')+
  textAt(530,VECTOR_Y-10,'0','#42627f',21);
 for(let i=-2;i<=2;i++)if(i!==0)svg+=path(`M${tx-8} ${VECTOR_Y-5*i*VECTOR_STEP}h16`,'#799fc4',2);
 const d=Math.sign(s.vy),editing=up&&!s.t&&live;
 if(editing){
  if(s.vy>0)svg+=path(`M${tx} ${VECTOR_Y}V${ty}`,blue,7);
  svg+=circle(tx,ty,21,blue,'white',3)+path(`M${tx-9} ${ty+4}l9 -10 9 10`,'#fff',4.5)
 }else if(Math.abs(s.vy)>.001){
  const len=Math.min(17,Math.abs(ty-VECTOR_Y)*.7);
  svg+=path(`M${tx} ${VECTOR_Y}V${ty+d*len*.62}`,blue,6)+
    path(`M${tx} ${ty}l-${len*.62} ${d*len}h${len*1.24}Z`,blue,1,'',blue)+circle(tx,VECTOR_Y,5,blue)
 }else svg+=circle(tx,VECTOR_Y,8,'white',blue,4);
 return {svg,targets:{ball:[x,y,100,98],ruler:[67,231,134,350],strip:[tx,199,100,125],velocity:[tx,ty,80,76]}}
}
function ballScene(s,id,live=true){
 if(s.mode!==HORIZONTAL)return verticalScene(s,id,live);
 const x=X+s.x*S,y=BASE-s.h*S,active=s.t>0,tx=tipX(s.u);
 let svg=`<ellipse cx="${x}" cy="410" rx="${46-4*s.h}" ry="7" fill="#235846" opacity="${.29-.036*s.h}"/>`;
 if(active){
  const points=seq(23,i=>{
   const h=flight([s.m,s.h0,s.u],s.t/s.end*i/22);
   return (i?'L':'M')+(X+h.x*S)+' '+(BASE-h.h*S)
  });
  svg+=path(points,'#3770a9',3,'6 10')+circle(X,BASE-s.h0*S,36,'#fff7dd66','#9e7742',2)
 }
 svg+=path(`M109 ${y}H${x}`,'#2a897a',2.5,'6 7')+dim(109,y,BASE)+
 tag(108,y,102,unit(s.h,'m',active?2:1),teal,23);
 if(!active){
  if(live)svg+=path(`M${X+37} ${y}H${tipX(10)}`,'#5e8cb2',2.4,'6 8')+
   seq(11,i=>circle(tipX(i),y,i%5?3:5,'#83aace'));
  if(s.u)svg+=path(`M${X+33} ${y}H${tx-11}`,'white',12)+path(`M${X+33} ${y}H${tx-11}`,blue,7);
  if(s.u||live)svg+=circle(tx,y,24,blue,'white',4)+
   (s.u?path(`M${tx-6} ${y-11}l14 11-14 11`,'#fff',5):circle(tx,y,8,'#fff'));
  svg+=tag(tx+6,y-54,152,unit(s.u,'m/s',1),blue,26);
  if(live)for(const d of [-1,1])if(d<0?s.h<5:s.h>0)
   svg+=path(`M${x-10} ${y+49*d}l10 ${8*d} 10 ${-8*d}`,teal,4.5)
 }else{
  const ax=x>575?x-127:x+129;
  svg+=tag(ax,y-38,171,unit(s.v,'m/s'),blue,25)
 }
 svg+=bob(x,y,s.m,id,38);
 return {svg,targets:{ball:[x,y,91,90],velocity:[tx,y-14,74,110],ruler:[69,231,138,363],strip:[(tipX(0)+tipX(10))/2,y,458,47]}}
}
// The string, path, height indicator and hit targets share this one centre
// and radius. Positive angles point to the right of the downward vertical.
const CX=400,CY=57,radius=len=>134+82*len;
function pendScene(s,id,live=true){
 const {a,m,A,len,z}=s,r=radius(len),per=r/len;
 const [x,y]=curve(CX,CY,r,a),[gx,gy]=curve(CX,CY,.52*r,a);
 const bottom=CY+r,ref=bottom+z*per;
 let svg=box(0,ref,800,460-ref,0,'#d9f2ed83')+path(`M28 ${ref}H772`,teal,3,'11 8')+
  path(`M400 48V${bottom+2}`,'#64819e',2.5,'7 8')+
  path(`M92 ${bottom}H709`,'#7892a5',1.8,'3 9');
 if(A<59.99)svg+=arc(CX,CY,r,-60,60,'#9eb8d1',2.6,'6 9');
 if(A>.001){
  svg+=arc(CX,CY,r,-A,A,'#cedff4',11,'')+arc(CX,CY,r,-A,A,'#235a91',3.7,'8 9');
  for(const d of [-A,A]){
   const [u,v]=curve(CX,CY,r,d);
   svg+=circle(u,v,7,'#fff','#2d619a',3)
  }
 }
 svg+=circle(CX,bottom,6,'white','#355878',3);
 if(z>0)svg+=dim(102,bottom,ref,'#538483');
 const bound=ref;
 svg+=box(15,bound-23,155,46,14,teal)+textAt(105,bound+8,T('Mốc 0 J','PE = 0 J'),'white',21)+
  path(`M30 ${bound-6}l7 -7 7 7M30 ${bound+6}l7 7 7 -7`,'#fff',3);
 if(Math.abs(a)>1)svg+=arc(CX,CY,63,0,a,'#e19b24',4,'');
 svg+=path(`M${x} ${y}H730`,teal,2.4,'5 7')+dim(731,y,ref);
 svg+=path(`M400 57L${x} ${y}`,ink,5);
 svg+=box(296,26,208,21,7,'#476882',ink,2.4)+box(305,29,190,5,2,'#829fb4')+
  box(383,37,34,29,8,ink)+circle(400,57,10,'#bcd2e7',ink,3)+circle(400,57,4,ink);
 if(live){
  svg+=circle(731,y,18,teal,'white',3.5)+
   path(`M725 ${y-3}l6 -6 6 6M725 ${y+3}l6 6 6 -6`,'#fff',3.2);
  svg+=circle(gx,gy,20,blue,'#fff',3.8)+
   `<g transform="translate(${gx} ${gy}) rotate(${-a})">${path('M-8 -4H8M-8 4H8','white',3.7)}</g>`
 }
 svg+=bob(x,y,m,id,34+m*1.55)+tag(107,46,188,'L = '+unit(len,'m'),blue,24)+tag(693,46,194,'h = '+unit(s.h,'m',3),teal,24);
 // Keep numerical angle and speed away from the arc and from the bob.
 const badge=clamp(Math.max(ref+64,bottom+77),369,426);
 if(ref<badge-34){
  svg+=tag(281,badge,188,'α = '+unit(a,'°',1),ink,24)+tag(521,badge,202,'v = '+unit(s.v,'m/s'),ink,24)
 }else{
  svg+=tag(107,98,188,'α = '+unit(a,'°',1),ink,23)+tag(693,98,194,'v = '+unit(s.v,'m/s'),ink,23)
 }
 return {svg,targets:{bob:[x,y,96,94],cord:[gx,gy,74,74],altitude:[731,y,68,68],datum:[91,bound,174,70]}}
}
function explain(isPend,s){
 if(isPend)return [
  'Độ cao h được đo từ mốc 0 J đến tâm quả nặng. Khi vật đi xuống, thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu. Ở hai biên, vật dừng tức thời. Bỏ qua lực cản và ma sát, cơ năng không đổi trong mỗi lần dao động.',
  'Height h is measured from the zero level to the centre of the bob. As the bob descends, the loss in potential energy equals the gain in kinetic energy. It stops momentarily at each end. With no drag or friction, mechanical energy stays constant throughout the swing.'
 ];
 if(s.mode===FALL)return [
  'Bóng bắt đầu rơi với tốc độ bằng 0. Càng xuống thấp, thế năng càng giảm và động năng càng tăng. Khi bóng còn ở nửa độ cao ban đầu, động năng bằng thế năng.',
  'The ball is released from rest. As it falls, potential energy decreases and kinetic energy increases. At half its initial height, the two energies are equal.'
 ];
 if(s.mode===UP)return [
  'Khi bóng đi lên, động năng chuyển thành thế năng. Ở điểm cao nhất, vận tốc tức thời bằng 0 nhưng trọng lực vẫn kéo bóng xuống. Khi bóng rơi trở lại, thế năng giảm và động năng tăng.',
  'As the ball rises, kinetic energy changes into potential energy. Its velocity is zero at the top, but gravity still acts downwards. On the way down, potential energy decreases and kinetic energy increases.'
 ];
 return [
  'Giữ nguyên khối lượng, tăng tốc độ lên hai lần thì động năng tăng bốn lần. Tăng độ cao lên hai lần thì thế năng tăng hai lần. Khi bóng hạ thấp, phần thế năng giảm đi chuyển thành động năng. Mô hình bỏ qua lực cản của không khí.',
  'At fixed mass, doubling the speed quadruples kinetic energy. Doubling the height doubles potential energy. During flight, lost potential energy becomes kinetic energy. The model neglects air resistance.'
 ]
}
function result(pend,vs){
 const s=pend?pendulum(vs):flight(vs),id='enStatic'+(++instance);
 const draw=pend?pendScene(s,id,false):ballScene(s,id,false);
 const svg=`<g transform="translate(34 2) scale(.665)">${background(id,pend,s.mode)}${draw.svg}</g>`;
 const readings=read(s).map((value,i)=>[energyLabels[i],unit(value,'J')]);
 if(pend)readings.push([height,unit(s.h,'m',3)],[speed,unit(s.v,'m/s')]);
 // Old three-field rows store instantaneous values. Keep the setting labels
 // neutral and mark the observation explicitly in trials recorded with time.
 else if(vs.length>3)readings.push([['Độ cao lúc đo','Height at time t'],unit(s.h,'m',3)],
  [['Tốc độ lúc đo','Speed at time t'],unit(s.v,'m/s')],[['Trạng thái','Motion'],phaseName(s)]);
 return {svg,explain:explain(pend,s),read:readings}
}
const actionButton=(key,label,cls='')=>`<button type="button" data-en-action="${key}" class="${cls}">${label}</button>`;
function layout(root,store,spec,probe){
 const pend=spec.id===PEND,cs=spec.controls,mi=pend?1:0,grid=root.closest('.expGrid'),panel=root.closest('.expPanel');
 const external=cs.map((_,i)=>$(probe?'#mv'+i:'#var'+i,grid));
 const actions=$('.knobs .actions',grid),host=probe?null:$('.knobs',grid);
 // Release angle is recorded separately from instantaneous position. Older
 // notebook rows have only angle and mass, with L=1, z=0, A=60.
 if(!probe){
  panel.classList.add('en-lab');
  $('[data-act="animateLab"]',actions)?.remove();
  if(pend&&store.rows.some(row=>row.length===2)){
   for(const row of store.rows)if(row.length===2)row.push(1,0,60);
   $('#journal',panel).innerHTML=journal(spec.id)
  }
 }else grid.classList.add('en-probe');
 let vs=[...store.values], running=false, frame=0,last=0,phase=null,f=pend?0:(store.fraction??0),slow=store.slow??!pend,zoom=null,main=null;
 let mode=pend||probe?HORIZONTAL:(store.motion??HORIZONTAL);
 const state=()=>pend?pendulum(vs):flight([...vs,mode],f);
 const speedSet=v=>mode===UP?clamp(v,.2,10):v;
 function setMotion(next){
  if(mode===next)return;
  stop();mode=next;f=0;
  if(mode===FALL&&!vs[1])vs[1]=2;
  if(mode===UP&&!vs[2])vs[2]=5;
  paint()
 }
 function switcher(before){
  const nodes=document.createElement('div');
  nodes.className='en-modes';nodes.setAttribute('role','group');
  nodes.setAttribute('aria-label',T('Dạng chuyển động','Motion type'));
  nodes.innerHTML=motionNames.map((label,i)=>actionButton('mode'+i,L(label))).join('');
  before.before(nodes);events(nodes);
  return $$('button',nodes)
 }
 const side=()=>vs[0]<0?-1:1;
 const previewSamples=()=>{
  if(pend)return [...vs];
  const s=state();return [s.m,s.h0,s.u,s.mode,s.t]
 };
 const getVal=i=>i==='h'?state().h:mode===FALL&&i===2?0:vs[i];
 const range=i=>i==='h'?[height,vs[3],vs[3]+vs[2]/2,.001,0,'m']:cs[i];
 const display=(i,v)=>unit(v,range(i)[5],i==='h'?3:pend&&i===0?1:2);
 function rangeRow(i,n){
  const c=range(i);
  return `<div class="en-row">
   <div class="en-line"><span>${n}</span><output data-en-out="${i}"></output></div>
   <input type="range" aria-label="${n}" min="${c[1]}" max="${c[2]}" step="${c[3]}" data-en-range="${i}">
   <div class="en-ends"><span data-en-min="${i}">${display(i,c[1])}</span><span data-en-max="${i}">${display(i,c[2])}</span></div>
  </div>`
 }
 function panelMarkup(){
  const massButtons=seq(cs[mi][2],i=>actionButton('mass'+(i+1),(i+1)+' kg'));
  return `<div class="en-row"><div class="en-line">${L(mass)}</div><div role="group" aria-label="${L(mass)}" class="en-masses">${massButtons}</div></div>`+
   (pend?rangeRow(2,L(cs[2][0])+' L')+rangeRow(0,L(angle)+' α')+rangeRow('h',T('Độ cao so với mốc','Height above reference')+' h')+
   rangeRow(3,L(cs[3][0])):rangeRow(1,T('Độ cao ban đầu','Initial height')+' h₀')+rangeRow(2,T('Tốc độ ban đầu','Initial speed')+' v₀')+
   `<div class="en-double">${actionButton('twiceV',T('Gấp đôi tốc độ','Double speed'))}${actionButton('twiceH',T('Gấp đôi độ cao','Double height'))}</div>
   <div class="en-moments" hidden>${actionButton('moment','','en-focus')}${actionButton('land',T('Chạm đất','Landing'))}</div>`)
 }
 function cardMarkup(){
  return names.map((n,i)=>`<div class="en-number"><span>${L(n)}</span><strong></strong><div class="en-track"><i></i></div></div>`).join('')
 }
 function info(s){
  const [ke,pe,total]=read(s);
  const formulas=`<div class="en-laws"><b>W<sub>đ</sub> = ½mv² = <span>${unit(ke,'J')}</span></b><b>W<sub>t</sub> = mgh = <span>${unit(pe,'J')}</span></b><b>W = W<sub>đ</sub> + W<sub>t</sub> = <span>${unit(total,'J')}</span></b></div>`;
  const note=pend?[
   'Kéo mốc 0 J xuống dưới để thấy thế năng và cơ năng tăng cùng một lượng. Tốc độ, động năng và quỹ đạo không đổi. Mô hình lấy g ≈ 10 N/kg.',
   'Drag the 0 J level down to increase potential and mechanical energy by the same amount. Speed, kinetic energy and trajectory stay the same. Here g ≈ 10 N/kg.'
  ]:[
   'Chọn h = 0 khi bóng chạm đất và g ≈ 10 N/kg. Với h₀ > 0, mô phỏng dừng ngay trước khi bóng chạm đất. Nếu bắt đầu ở h = 0, bóng trượt ngang không ma sát trong 1 s.',
   'We take h = 0 at ground contact and g ≈ 10 N/kg. Above ground, the animation ends just before impact. At zero initial height, the ball slides without friction for 1 s.'
  ];
  if(!pend&&mode!==HORIZONTAL){
   note[0]='Mốc thế năng ở mặt đất. Lấy g ≈ 10 N/kg và bỏ qua lực cản không khí. Mô phỏng dừng ngay trước khi bóng chạm đất.';
   note[1]='The ground is the zero of potential energy. We use g ≈ 10 N/kg and neglect air resistance. The simulation stops just before impact.'
  }
  note[0]+=' Các thanh màu biểu diễn tỉ lệ so với cơ năng.';
  note[1]+=' The bars show each energy as a fraction of the total.';
  return formulas+dual(explain(pend,s))+'<div class="en-footnote">'+dual(note)+'</div>'
 }
 function stop(){
  if(frame)cancelAnimationFrame(frame);
  running=false;last=frame=0
 }
 function advance(time){
  if(!running||!root.isConnected||(probe&&!root.closest('dialog[open]'))){stop();return}
  const dt=last?Math.min(.064,Math.max(0,(time-last)/1000)):0;last=time;
  if(pend){
   phase=stepPhase(phase,vs[4],vs[2],dt*(slow?.35:1));
   vs[0]=phaseAngle(phase,vs[4])
  }else{
   f=Math.min(1,f+dt*(slow?.2:1)/state().end);
   if(f>=1)stop()
  }
  paint();
  if(running)frame=requestAnimationFrame(advance)
 }
 function play(){
  if(running){stop();paint();return}
  if(pend){
   if(vs[4]<.001)return;
   phase??=initialPhase(vs[0],vs[4])
  }else{
   if(!state().end)return;
   if(f>=1)f=0
  }
  last=0;running=true;frame=requestAnimationFrame(advance);paint()
 }
 function change(i,n){
  if(!Number.isFinite(n))return;
  stop();
  const [,min,max,step]=range(i);
  const v=clamp(+(Math.round(n/step)*step).toFixed(6),min,max);
  if(i==='h'){
   vs[0]=angleForHeight(vs[2],vs[3],v,side());phase=null
  }else vs[i]=i===2?speedSet(v):v;
  if(pend){
   if(i===0||i==='h'||i===4){
    phase=null;
    if(i===4)vs[0]=clamp(vs[0],-v,v);
    if(Math.abs(vs[0])>vs[4]+1e-8)vs[4]=60
   }
  }else if(i!==mi)f=0;
  if(probe){
   // The practice modal owns its input fields and its answer validation.
   external.forEach((el,k)=>el.value=vs[k]);drawMeter();return
  }
  paint()
 }
 function action(key){
  if(key.startsWith('mode'))setMotion(+key.slice(4));
  else if(key==='moment'||key==='land'){
   const s=state();if(!s.end)return;
   stop();f=key==='land'?1:mode===UP?s.apex/s.end:Math.SQRT1_2;paint()
  }
  else if(key==='run')play();
  else if(key==='back'){stop();f=0;paint()}
  else if(key==='slow'){slow=!slow;paint()}
  else if(key==='drop'){
   stop();vs[4]=Math.abs(vs[0]);phase=null;play()
  }
  else if(key==='peak'){stop();phase=null;vs[4]=60;paint()}
  else if(key==='twiceV'||key==='twiceH'){
   const i=key==='twiceV'?2:1;
   if(vs[i]&&vs[i]*2<=cs[i][2])change(i,vs[i]*2)
  }else if(key.startsWith('mass'))change(mi,+key.slice(4))
 }
 function events(container){
  container.addEventListener('click',e=>{
   const btn=e.target.closest('[data-en-action]');if(btn)action(btn.dataset.enAction)
  });
  container.addEventListener('input',e=>{
   const i=e.target.dataset.enRange;
   if(i==='time'){
    stop();f=+e.target.value;
    if(mode===UP){
     const s=state(),apex=s.apex/s.end;
     if(f>0&&Math.abs(f-apex)<.007)f=apex
    }
    paint()
   }
   else if(i!==undefined)change(i==='h'?'h':+i,+e.target.value)
  })
 }
 // The transparent controls stay mounted while the underlying SVG changes.
 // Convert pointer coordinates through the SVG's own transformation matrix.
 function grab(layer,svg,kind){
  const [n,i]={
   ball:[T('Kéo bóng để đổi độ cao. Bấm để đổi khối lượng','Drag to set height. Click to change mass'),1],
   ruler:[T('Thước đo độ cao','Height scale'),1],
   strip:[T('Bấm để chỉnh tốc độ','Click to set speed'),2],
   velocity:[T('Kéo đầu mũi tên để đổi tốc độ','Drag the arrowhead to change speed'),2],
   bob:[T('Kéo quả nặng để đổi góc lệch. Bấm để đổi khối lượng','Drag to set the angle. Click to change mass'),0],
   cord:[T('Kéo dọc theo dây để thay đổi chiều dài','Drag along the string to change its length'),2],
   altitude:[T('Kéo để đổi độ cao so với mốc','Drag to change height above the reference'),'h'],
   datum:[T('Kéo để dịch chuyển mốc thế năng','Drag to move the zero level'),3]
  }[kind];
  const spot=document.createElement('div'),object=kind==='ball'||kind==='bob';
  spot.tabIndex=kind==='strip'?-1:0;spot.title=n;spot.className='en-hit en-'+kind;
  if(kind==='strip')spot.setAttribute('aria-hidden','true');
  else{spot.setAttribute('role','slider');spot.setAttribute('aria-label',n)}
  spot.setAttribute('aria-valuemin',range(i)[1]);spot.setAttribute('aria-valuemax',range(i)[2]);
  spot.setAttribute('aria-orientation',['velocity','bob'].includes(kind)?'horizontal':'vertical');
  layer.append(spot);
  let held=null;
  const coord=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  function pointer(e){
   if(!held||e.pointerId!==held.id)return;
   const {start,base,s}=held,p=coord(e),dx=p.x-start.x,dy=p.y-start.y;
   if(!held.moved&&Math.hypot(held.clientX-e.clientX,held.clientY-e.clientY)<3)return;
   held.moved=true;
   switch(kind){
    case 'ruler':change(1,(BASE-p.y)/scaleY(mode));break;
    case 'ball':change(1,base-dy/scaleY(mode));break;
    case 'strip':change(2,mode===UP?(VECTOR_Y-p.y)/VECTOR_STEP:(p.x-tipX(0))/42);break;
    case 'velocity':change(2,base+(mode===UP?-dy/VECTOR_STEP:dx/42));break;
    case 'bob':{
     const [x,y]=curve(CX,CY,radius(s.len),s.a);
     const a=Math.atan2(x+dx-CX,Math.max(.1,y+dy-CY))/D;
     change(0,Math.abs(a)<.55?0:a);break
    }
    case 'cord':{
     const along=dx*Math.sin(s.a*D)+dy*Math.cos(s.a*D);
     change(2,base+along/(.52*82));break
    }
    case 'altitude':change('h',base-dy*s.len/radius(s.len));break;
    case 'datum':change(3,base+dy*s.len/radius(s.len));break
   }
  }
  spot.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||held)return;
   stop();held={id:e.pointerId,start:coord(e),clientX:e.clientX,clientY:e.clientY,base:kind==='ball'?state().h:getVal(i),s:state(),moved:false};
   spot.setPointerCapture(e.pointerId);spot.classList.add('en-moving');
   if(kind==='ruler')change(1,(BASE-held.start.y)/scaleY(mode));
   else if(kind==='strip')change(2,mode===UP?(VECTOR_Y-held.start.y)/VECTOR_STEP:(held.start.x-tipX(0))/42);
   else paint()
  });
  spot.addEventListener('pointermove',pointer);
  const release=e=>{
   if(!held||e.pointerId!==held.id)return;
   const tap=e.type==='pointerup';
   if(tap)pointer(e);
   const click=tap&&object&&!held.moved;
   held=null;spot.classList.remove('en-moving');
   if(spot.hasPointerCapture(e.pointerId))spot.releasePointerCapture(e.pointerId);
   if(click)change(mi,vs[mi]%cs[mi][2]+1)
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture'])spot.addEventListener(type,release);
  spot.addEventListener('keydown',e=>{
   const step=kind==='bob'?1:kind==='altitude'?.01:cs[i][3];
   let inc=kind==='datum'?-step:step;
   if(kind==='cord'&&['ArrowUp','ArrowDown'].includes(e.key))inc=-step;
   const current=getVal(i),options={ArrowLeft:current-step,ArrowRight:current+step,ArrowUp:current+inc,ArrowDown:current-inc,End:range(i)[2],Home:range(i)[1]};
   if(Object.hasOwn(options,e.key)){e.preventDefault();change(i,options[e.key])}
   else if(object&&['Enter',' '].includes(e.key)){e.preventDefault();change(mi,vs[mi]%cs[mi][2]+1)}
  });
  return (t,s)=>{
   const [x,y,w,h]=t;
   spot.hidden=(kind==='velocity'||kind==='strip')&&(s.t>0||mode===FALL);
   if(kind==='velocity'){
    spot.setAttribute('aria-orientation',mode===UP?'vertical':'horizontal');
    spot.setAttribute('aria-valuemin',mode===UP?.2:0)
   }
   spot.style.left=x/8+'%';spot.style.top=y/4.6+'%';
   spot.style.width=w/8+'%';spot.style.height=h/4.6+'%';
   if(i==='h'){
    spot.setAttribute('aria-valuemin',s.z);spot.setAttribute('aria-valuemax',+(s.z+s.len/2).toFixed(3))
   }
   spot.setAttribute('aria-valuenow',+getVal(i).toFixed(3));
   spot.setAttribute('aria-valuetext',display(i,getVal(i))+(object?' · '+s.m+' kg':''))
  }
 }
 function wire(container,controls,meters){
  const id='enScene'+(++instance);
  const playbar=probe?'':`<div class="en-play">
   ${actionButton('run','', 'en-run')}
   ${pend?actionButton('drop',T('Thả từ đây','Release here')):actionButton('back',T('Về đầu','Rewind'))}
   ${actionButton('slow',T('Chậm','Slow'),'en-slow')}
   </div>`;
  const timeline=pend||probe?'':`<div class="en-time"><input type="range" min="0" max="1" step=".001" value="0" data-en-range="time" aria-label="${T('Thời điểm quan sát','Playback position')}"><span></span></div>`;
  const modes=pend||probe?[]:switcher(container===root?$('.task',panel):container.closest('.en-big-layout'));
  container.innerHTML=`${playbar}
   <div class="en-scene">
    <svg role="img" aria-label="${L(spec.title)}" viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg"><g class="en-sky">${background(id,pend,mode)}</g><g class="en-drawing"></g></svg>
    <div class="en-hits"></div>
   </div>${timeline}`;
  if(controls){controls.innerHTML=panelMarkup();events(controls)}
  events(container);
  const svg=$('.en-scene svg',container),layer=$('.en-hits',container),drawing=$('.en-drawing',svg);
  const grabs=(pend?['bob','cord','altitude','datum']:['ruler','strip','velocity','ball']).map(kind=>[kind,grab(layer,svg,kind)]);
  const button=key=>$('[data-en-action="'+key+'"]',container);
  const track=$('.en-time input',container),clock=$('.en-time span',container);
  const playBtn=button('run'),slowBtn=button('slow'),dropBtn=button('drop'),backBtn=button('back');
  if(playBtn)playBtn.innerHTML=`<span></span>`;
  let cards=[],inputs=[],masses=[],doubles=[],peak;
  if(meters){
   meters.classList.add('en-cards');meters.innerHTML=cardMarkup();
   cards=$$('.en-number',meters).map(c=>[$('strong',c),$('i',c)])
  }
  if(controls){
   inputs=$$('[data-en-range]',controls).map(el=>{
    const i=el.dataset.enRange;
    return [el,i==='h'?'h':+i,$('[data-en-out="'+i+'"]',controls)]
   });
   masses=$$('.en-masses button',controls);
   doubles=$$('.en-double button',controls);
   if(pend){
    const peakBox=document.createElement('div');peakBox.className='en-amplitude';
    peakBox.innerHTML='<span></span>'+actionButton('peak',T('Biên 60°','Set 60°'));
    controls.append(peakBox);peak=peakBox;
   }
  }
  let currentMode=null;
  const sky=$('.en-sky',svg);
  const moments=controls&&$('.en-moments',controls);
  const moment=controls&&$('[data-en-action="moment"]',controls);
  const land=controls&&$('[data-en-action="land"]',controls);
  function updateMode(){
   if(currentMode!==null)sky.innerHTML=background(id,false,mode);
   currentMode=mode;
   if(probe)return;
   container.dataset.motion=String(mode);
   modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
   if(container===root)$('.task',panel).innerHTML=dual(flightNotes[mode]);
   svg.setAttribute('aria-label',L(motionNames[mode]));
   $('.en-double',controls).hidden=mode!==HORIZONTAL;
   moments.hidden=mode===HORIZONTAL;
   moment.textContent=mode===UP?T('Đỉnh quỹ đạo','Highest point'):T('Nửa độ cao','Half height');
   const speedField=$('[data-en-range="2"]',controls);
   speedField.disabled=mode===FALL;
   speedField.min=mode===UP?.2:0;
   $('[data-en-min="2"]',controls).textContent=display(2,+speedField.min);
   speedField.closest('.en-row').classList.toggle('en-fixed',mode===FALL)
  }
  function paintOne(s){
   if(!pend&&mode!==currentMode)updateMode();
   const data=pend?pendScene(s,id):ballScene(s,id);
   drawing.innerHTML=data.svg;
   for(const [kind,paintHit] of grabs)paintHit(data.targets[kind],s);
   const joules=read(s);
   for(const [i,[out,bar]] of cards.entries()){
    out.textContent=unit(joules[i],'J');
    const frac=s.w?[s.k,s.p,s.w][i]/s.w:0;
    bar.style.width=frac*100+'%';
    const percent=Math.round(frac*100);
    bar.parentElement.parentElement.title=percent+T(' % cơ năng','% of mechanical energy')
   }
   if(!probe){
    const label=running?T('Tạm dừng','Pause'):pend?(phase==null?T('Chạy','Play'):T('Tiếp tục','Resume')):f===1?T('Chạy lại','Replay'):f?T('Tiếp tục','Resume'):T('Chạy','Play');
    playBtn.firstChild.textContent=label;playBtn.classList.toggle('en-running',running);
    playBtn.disabled=pend?s.A<.001:!s.end;
    slowBtn.setAttribute('aria-pressed',String(slow));
    if(pend){
     dropBtn.disabled=Math.abs(s.a)<.05;
     $('span',peak).textContent=L(cs[4][0])+' '+unit(s.A,'°',1);
     $('button',peak).disabled=s.A>=59.9999
    }else{
     backBtn.disabled=!f&&!running;
     moment.disabled=land.disabled=!s.end;
     if(mode!==HORIZONTAL){
      const momentTime=mode===UP?s.apex:s.end*Math.SQRT1_2;
      moment.title='t = '+unit(momentTime,'s',3);land.title='t = '+unit(s.end,'s',3)
     }
     track.value=f;track.disabled=!s.end;
     clock.textContent='t = '+unit(s.t,'s',3);
     track.setAttribute('aria-valuetext',unit(s.t,'s'));
     for(const [j,d] of doubles.entries()){
      const i=2-j;
      d.disabled=vs[i]===0||2*vs[i]>cs[i][2];
      d.title=d.disabled?T('Đặt giá trị dương không quá nửa thang đo','Set a positive value up to half the scale'):display(i,vs[i])+' × 2 = '+display(i,2*vs[i])
     }
    }
    for(const [el,i,out] of inputs){
     if(i==='h'){
      const [,lo,hi]=range(i);
      el.min=lo;el.max=hi;
      $('[data-en-min="h"]',controls).textContent=display(i,lo);
      $('[data-en-max="h"]',controls).textContent=display(i,hi)
     }
     const v=getVal(i);
     el.value=v;out.textContent=display(i,v);
     el.setAttribute('aria-valuetext',out.textContent)
    }
    masses.forEach((b,k)=>b.setAttribute('aria-pressed',String(k+1===s.m)))
   }
  }
  return {paint:paintOne}
 }
 function paint(){
  const s=state();
  if(!probe){store.values=[...vs];store.fraction=f;store.slow=slow;if(!pend)store.motion=mode}
  if(!zoom||!running)main.paint(s);
  if(zoom)zoom.paint(s);
  if(!probe){
   const why=$('#labWhy',panel);
   if(!why.firstElementChild||why.dataset.motion!==String(mode)){
    why.dataset.motion=String(mode);why.setAttribute('aria-live','off');why.innerHTML=info(s)
   }
   if(!running||!zoom){
    const vsJ=read(s),updates=$$('.en-laws b span',why);
    updates.forEach((el,i)=>el.textContent=unit(vsJ[i],'J'))
   }
  }
 }
 function expand(){
  const d=$('#modal');stop();
  modal(`<h2>${L(spec.title)}</h2><div class="en-big-layout"><div><div class="en-expanded"></div><div class="instruments"></div></div><div class="en-settings"></div></div>`,'zoom en-dialog');
  zoom=wire($('.en-expanded',d),$('.en-settings',d),$('.instruments',d));
  d.addEventListener('close',()=>{stop();zoom=null;if(root.isConnected)paint()},{once:true});paint()
 }
 if(host){
  const c=document.createElement('div');c.className='en-settings';
  host.replaceChildren(c,actions);
  main=wire(root,c,$('#instruments',grid))
 }else main=wire(root,null,null);
 function sync(values){
  if(probe){
   vs=[...values];
   if(pend&&vs[4]<Math.abs(vs[0])){
    vs[4]=Math.abs(vs[0]);external[4].value=vs[4];$('#mo4',grid).textContent=display(4,vs[4])
   }
  }
  paint()
 }
 function sample(){stop();paint();return previewSamples()}
 return {sync,expand,sample,stop}
}
for(const spec of series){
 const {id,title,task,controls}=spec,pend=id===PEND;
 labSet(id,title,task,controls,(...vs)=>result(pend,vs));
 labs[id].interactive={
  mount(s){
   const el=$('#lab');
   (el.energy??=layout(el,s,spec,false)).sync(s.values)
  },
  meter(vs){
   const el=$('#probe');
   (el.energy??=layout(el,{values:vs},spec,true)).sync(vs)
  },
  action(a){
   if(a==='labBig'){$('#lab').energy.expand();return true}
   if(a==='labReset'){$('#lab').energy.stop();delete labState(id).fraction;delete labState(id).slow}
   return false
  },
  extraControl(i){
   if(!pend&&i===3)return [['Dạng chuyển động','Motion type'],motionNames,0];
   if(!pend&&i===4)return [['Thời điểm','Time'],0,3,.001,0,'s']
  },
  sample:s=>$('#lab')?.energy?.sample()??s.values
 }
}
})();
