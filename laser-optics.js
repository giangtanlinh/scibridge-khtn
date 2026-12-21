// Grade 9 • Total internal reflection. The numerical probe used in quizzes
// keeps its original settings. The workbench uses two independently chosen media.
(()=>{
'use strict';
const lab=labs['9-6'];
const title=['Phản xạ toàn phần với laser','Total internal reflection with a laser'];
lab.title=title;
lab.task=['Kéo đèn laser để đổi góc tới. Chọn hai môi trường rồi bấm Quét góc để xem khi nào tia khúc xạ biến mất.',
          'Drag the laser to change the angle of incidence. Choose two media and scan the angle to see when the refracted ray disappears.'];
// These are rounded classroom indices. Colour is monochromatic throughout a
// run. Dispersion, polarisation and radiant power are outside this ray model.
const media=[
 {name:['Không khí','Air'],n:1,shade:'#1f3851',edge:'#101e36'},
 {name:['Nước','Water'],n:1.33,shade:'#08637c',edge:'#072c4b'},
 {name:['Thủy tinh','Glass'],n:1.50,shade:'#254c86',edge:'#101f49'},
 {name:['Kim cương','Diamond'],n:2.42,shade:'#594383',edge:'#22183d'}
];
const palette=[
 {name:['Đỏ','Red'],nm:650,colour:'#ff4356'},
 {name:['Cam','Orange'],nm:610,colour:'#ff8a2b'},
 {name:['Vàng','Yellow'],nm:580,colour:'#ffdb34'},
 {name:['Lục','Green'],nm:532,colour:'#40f797'},
 {name:['Lam nhạt','Cyan'],nm:490,colour:'#29e7ff'},
 {name:['Lam','Blue'],nm:460,colour:'#5094ff'},
 {name:['Tím','Violet'],nm:405,colour:'#c98aff'}
];
const D=Math.PI/180,limit=89,clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(v,hi));
const round=(x,p=2)=>Math.round(x*10**p)/10**p;
const fixedIndex=n=>n.toFixed(2).replace('.',lang?'.':',');
const deg=x=>x==null?'—':num(round(x))+'°';
const def=()=>({upper:2,lower:0,i:35,color:0,on:true,ruler:true});
function optics(i,n1,n2){
 const c=n1>n2?Math.asin(n2/n1)/D:null;
 const equal=n1===n2;
 const critical=c!=null&&Math.abs(i-c)<1e-8;
 const total=c!=null&&!critical&&i>c;
 const r=total?null:equal?i:critical?90:Math.asin(clamp(n1/n2*Math.sin(i*D)))/D;
 return {i,n1,n2,c,total,critical,equal,r,reflected:equal?null:i}
}
const model=s=>optics(s.i,media[s.upper].n,media[s.lower].n);
function outcome(q){
 if(q.equal)return ['Truyền thẳng','Straight through'];
 if(q.total)return ['Phản xạ toàn phần','Total internal reflection'];
 if(q.critical)return ['Góc tới hạn','Critical angle'];
 if(!q.i)return ['Tới vuông góc','Normal incidence'];
 return ['Phản xạ và khúc xạ','Reflection and refraction']
}
function notes(s,q,moving){
 const {n1,n2,i,r,c}=q;
 if(!s.on)return ['Bật laser để quan sát đường đi của ánh sáng. Em có thể đổi màu và chọn môi trường trước khi chiếu.','Switch on the laser to reveal the light paths. You can set the colour and media first.'];
 if(q.equal)return ['Hai môi trường có cùng chiết suất. Trong mô hình này, tia sáng đi thẳng qua I và không có tia phản xạ.','Both media have the same refractive index. In this model the ray passes straight through I without a reflected ray.'];
 if(!i)return ['Tia tới trùng với pháp tuyến NN′. Tia phản xạ đi ngược lại trên cùng đường thẳng. Tia truyền qua không đổi hướng.','The incident ray lies along the normal NN′. The reflected ray retraces the same path in reverse. The transmitted ray continues straight.'];
 if(moving&&!q.critical){
  if(q.total)return ['Tia tới gặp mặt phân cách ở góc lớn hơn góc tới hạn. Ánh sáng phản xạ hoàn toàn về môi trường ban đầu.','The angle of incidence exceeds the critical angle. All the light reflects back into the first medium.'];
  return n1>n2?['Khi tăng góc tới, tia khúc xạ tiến gần mặt phân cách. Góc phản xạ luôn bằng góc tới.','As the angle of incidence increases, the refracted ray approaches the boundary. The angle of reflection always equals the angle of incidence.']:['Tia khúc xạ lệch về phía pháp tuyến. Vì n₁ < n₂, không xảy ra phản xạ toàn phần.','The refracted ray bends towards the normal. Since n₁ < n₂, total internal reflection cannot occur.']
 }
 if(q.total)return [`Ánh sáng đi từ môi trường có chiết suất lớn sang môi trường có chiết suất nhỏ hơn. Khi i = ${deg(i)} vượt iₜₕ ≈ ${deg(c)}, toàn bộ ánh sáng phản xạ trở lại môi trường trên. Góc phản xạ i′ bằng góc tới i.`,
  `Light comes from the higher-index medium. The angle of incidence (${deg(i)}) exceeds the critical angle (about ${deg(c)}), so all the light reflects back into the upper medium. The reflection angle i′ equals i.`];
 if(q.critical)return [`Tại góc tới hạn iₜₕ ≈ ${deg(c)}, góc khúc xạ r bằng 90°. Tia khúc xạ nằm sát mặt phân cách. Tăng góc tới thêm một chút để quan sát phản xạ toàn phần.`,
  `At the critical angle (about ${deg(c)}), r is 90°. The limiting refracted ray runs along the boundary. Increase the angle a little to see total internal reflection.`];
 if(n1<n2)return [`Tia khúc xạ lệch về phía pháp tuyến nên r = ${deg(r)} nhỏ hơn i = ${deg(i)}. Vì n₁ < n₂, phản xạ toàn phần không xảy ra. Hãy thử đổi chỗ hai môi trường.`,
  `The refracted ray bends towards the normal, so r = ${deg(r)} is smaller than i = ${deg(i)}. With n₁ < n₂, total internal reflection is impossible. Try swapping the media.`];
 return [`Góc tới nhỏ hơn góc tới hạn. Một phần ánh sáng phản xạ với i′ = i = ${deg(i)}, phần còn lại khúc xạ ra xa pháp tuyến với r ≈ ${deg(r)}. Hãy tăng i để xem tia khúc xạ tiến sát mặt phân cách.`,
  `The angle of incidence is below the critical angle. Some light reflects with i′ = i = ${deg(i)}. The rest bends away from the normal with r ≈ ${deg(r)}. Increase i and watch the refracted ray approach the boundary.`]
}
// Local coordinates have their origin at I, with the +y axis pointing down.
// The emitter and arrowheads use the same endpoints as the rendered rays.
function geometry(q){
 const a=q.i*D,sin=Math.sin(a),cos=Math.cos(a),out=Math.min(385,260/cos);
 const d=out-92, reflected=d+92*clamp((q.i-4)/5);
 const S=[-d*sin,-d*cos],R=[reflected*sin,-reflected*cos];
 const r=(q.r??0)*D,b=Math.min(382,212/Math.cos(r));
 const B=[b*Math.sin(r),b*Math.cos(r)];
 return {a,S,R,B,d,b,r}
}
const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const set=(el,t)=>{if(el.textContent!==t)el.textContent=t};
const show=(el,on)=>el.setAttribute('visibility',on?'visible':'hidden');
const translate=(el,[x,y],ang=0)=>el.setAttribute('transform',`translate(${x} ${y}) rotate(${ang})`);
const textAt=(id,text,cls='')=>`<text class="lo-type ${cls}" id="lo-${id}" text-anchor="middle" dominant-baseline="central">${text}</text>`;
function beam(id){
 return `<g id="lo-${id}" class="lo-ray">
 <path class="lo-haze"/><path class="lo-shaft"/><path class="lo-core"/>
 <path class="lo-travel" pathLength="100"/>
 <g class="lo-marker"><path class="lo-head" d="M-12 -9 L12 0 L-12 9 L-8 0 Z"/></g>
 </g>`
}
const swatch=name=>`<stop offset="0" style="stop-color:var(--lo-${name}-outer)"/><stop offset="1" style="stop-color:var(--lo-${name})"/>`;
function protractor(){
 return `<g id="lo-protractor" fill="none" stroke="#d0e4ff">
 <path d="M-211 0A211 211 0 0 1 211 0" opacity=".47" stroke-width="1.3"/>
 ${repeat(179,j=>{
  const a=j-89,major=a%10===0,med=a%5===0;
  return `<path d="M0 -211v${major?13:med?8:4}" transform="rotate(${a})" stroke-width="${major?2.2:1.1}" opacity="${major ? .84 : .56}"/>`
 })}
 ${[-60,-30,30,60].map(a=>`<text class="lo-tick" data-tick="${a}" x="${231*Math.sin(a*D)}" y="${-231*Math.cos(a*D)}" dominant-baseline="central" fill="#d9eeff" stroke="none" font-size="18" font-weight="590" text-anchor="middle">${Math.abs(a)}°</text>`).join('')}</g>`
}
function scene(){
 const aria=T('Kéo đèn laser ở phía trên mặt phân cách. NN′ là pháp tuyến qua điểm tới I.','Drag the laser above the boundary. NN′ is the normal through the point of incidence I.');
 return `<svg class="lo-canvas" role="group" aria-label="${aria}" viewBox="0 0 800 508" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="lo-first" x2="0" y2="1">${swatch('top')}</linearGradient>
 <linearGradient id="lo-second" x1="0" y1="1" x2="0" y2="0">${swatch('bottom')}</linearGradient>
 <pattern id="lo-pixels" width="32" height="32" x="16" y="24" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="1.2" fill="#e5f8ff" opacity=".19"/></pattern>
 <linearGradient id="lo-barrel" x2="0" y2="1"><stop stop-color="#586983"/><stop offset=".13" stop-color="#d3e0f1"/><stop offset=".34" stop-color="#fff"/><stop offset=".48" stop-color="#afbed2"/><stop offset=".78" stop-color="#7083a0"/><stop offset="1" stop-color="#2f405e"/></linearGradient>
 <linearGradient id="lo-shadow" x2="0" y2="1"><stop stop-color="#192339"/><stop offset=".35" stop-color="#58728e"/><stop offset=".7" stop-color="#213657"/><stop offset="1" stop-color="#041026"/></linearGradient>
 <radialGradient id="lo-glare"><stop stop-color="white"/><stop offset=".18" stop-color="var(--lo-beam)"/><stop offset="1" stop-color="var(--lo-beam)" stop-opacity="0"/></radialGradient>
 <filter id="lo-glow" x="-410" y="-290" width="820" height="530" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5"/></filter>
 </defs>
 <rect width="800" height="280" fill="url(#lo-first)"/>
 <rect y="280" width="800" height="228" fill="url(#lo-second)"/>
 <rect width="800" height="508" fill="url(#lo-pixels)"/>
 <g transform="translate(400 280)">
 ${protractor()}
 <path d="M-400 0H400" stroke="#c6e4ff" stroke-width="2.6" opacity=".95"/>
 <path d="M0 -280V228" stroke="#f0f9ff" stroke-dasharray="11 8" stroke-width="2.5"/>
 <path d="M-19 0v19h19" stroke="#d1e7fd" fill="none" stroke-width="2"/>
 <g id="lo-live">
 ${['i','p','r'].map(id=>`<g id="lo-angle-${id}" class="lo-angle">
 <path class="lo-sector"/><path class="lo-arc"/><path class="lo-pointer"/>
 </g>`).join('')}
 ${beam('transmitted')+beam('reflected')+beam('incident')}
 <circle r="23" fill="url(#lo-glare)" opacity=".85"/>
 <circle r="5.3" fill="white" stroke="var(--lo-beam)" stroke-width="2"/>
 ${textAt('s','S','lo-point')+textAt('reflect','R','lo-point')+textAt('t','T','lo-point')}
 ${textAt('i','i','lo-symbol')+textAt('p','i′','lo-symbol')+textAt('r','r','lo-symbol')}
 </g>
 <text class="lo-type lo-point" x="-25" y="49" text-anchor="middle">I</text>
 <path id="lo-aimarea" d="M-400 0V-280H0V0Z" fill="transparent"/>
 <g id="lo-source" role="slider" aria-label="${T('Xoay đèn laser','Rotate the laser')}" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="89" tabindex="0">
 <rect class="lo-grab" x="-103" y="-34" width="122" height="68" rx="27" fill="transparent"/>
 <g id="lo-barrel-group">
 <rect x="-93" y="-17" width="21" height="34" rx="7" fill="url(#lo-shadow)" stroke="#9bafcb" stroke-width="1.3"/>
 <rect x="-84" y="-18" width="66" height="36" rx="6" fill="url(#lo-barrel)" stroke="#dae7ff" stroke-width="1.5"/>
 <path d="M-77 -17v34M-72 -17v34M-67 -17v34" stroke="#2f425f" stroke-width="2"/>
 <rect x="-27" y="-18" width="18" height="36" rx="3" fill="url(#lo-shadow)" stroke="#94b3dd" stroke-width="1.2"/>
 <path d="M-9 -13H-4L0 -9V9L-4 13H-9Z" fill="url(#lo-barrel)" stroke="#c5d7f2"/>
 <path d="M-20 -16V16" stroke="var(--lo-beam)" stroke-width="4"/>
 <rect x="-60" y="-9" width="26" height="18" rx="9" fill="#101f39" stroke="#b9c6d7"/>
 <circle cx="-47" r="6" class="lo-led"/>
 <circle r="14" class="lo-shine" fill="url(#lo-glare)"/>
 </g></g>
 </g></svg>`
}
function wire(container){
 const one=(q,parent=container)=>$(q,parent);
 const root=one('.lo-canvas'),source=one('#lo-source'),barrel=one('#lo-barrel-group'),live=one('#lo-live'),ruler=one('#lo-protractor');
 const S=one('#lo-s'),R=one('#lo-reflect'),B=one('#lo-t');
 const ticks=$$('.lo-tick',root);
 // Arrowheads are centred on the arithmetic midpoint of the visible segment.
 function ray(name){
  const group=one('#lo-'+name),lines=$$('path:not(.lo-head)',group),head=one('.lo-head',group),marker=one('.lo-marker',group);
  return (start,end,visible=true,split=false)=>{
   show(group,visible);if(!visible)return;
   const [x,y]=start,[X,Y]=end;
   const path=`M${x} ${y}L${X} ${Y}`;
   lines.forEach(line=>line.setAttribute('d',path));
   const angle=Math.atan2(Y-y,X-x)/D;
   head.setAttribute('d',split?'M-13 4H-1V-1L13 8L-1 17V12H-13Z':'M-13 -10L13 0L-13 10L-8 0Z');
   translate(marker,[(X+x)/2,(Y+y)/2],angle)
  }
 }
 const incoming=ray('incident'),back=ray('reflected'),through=ray('transmitted');
 function angle(id,sign,up){
  const group=one('#lo-angle-'+id),symbol=one('#lo-'+id);
  const sector=one('.lo-sector',group),arc=one('.lo-arc',group),pointer=one('.lo-pointer',group);
  const y=up?-1:1,radius=up?61:68;
  return degrees=>{
   const visible=degrees!=null&&degrees>.001;
   show(group,visible);show(symbol,visible);if(!visible)return;
   const a=degrees*D;
   const path=`M0 ${y*radius}A${radius} ${radius} 0 0 ${sign*y<0?1:0} ${sign*radius*Math.sin(a)} ${y*radius*Math.cos(a)}`;
   arc.setAttribute('d',path);
   sector.setAttribute('d',path+'L0 0Z');
   const xMid=sign*Math.sin(a/2),yMid=y*Math.cos(a/2);
   const small=degrees<27;
   if(small){
    const reach=57+degrees*.85;
    translate(symbol,[sign*reach,up?-52:55]);
    pointer.setAttribute('d',`M${xMid*radius} ${yMid*radius}L${sign*(reach-12)} ${y*(up?52:55)}`)
   }else{
    translate(symbol,[xMid*(up?93:101),yMid*(up?93:101)]);
    pointer.setAttribute('d','')
   }
  }
 }
 const first=angle('i',-1,true),second=angle('p',1,true),third=angle('r',1,false);
 function paint(s,q){
  const g=geometry(q),start=[0,0],a=q.i;
  translate(source,g.S,90-a);source.setAttribute('aria-valuenow',round(a));source.setAttribute('aria-valuetext',deg(a));
  barrel.setAttribute('transform','scale(1 '+clamp((-g.S[1]+1)/19,.32,1)+')');
  show(live,s.on);show(ruler,s.ruler);
  ticks.forEach(t=>{const j=+t.dataset.tick;show(t,Math.abs(Math.abs(j)-a)>(j<0?10:6)||(q.equal&&j>0))});
  if(!s.on)return;
  // At normal incidence, pair the opposed directions beside the same physical path.
  const split=!q.equal&&a<6;
  incoming(g.S,start,true,split);back(start,g.R,!q.equal,split);through(start,g.B,q.r!=null);
  first(a);second(q.reflected);third(q.r);
  show(R,!q.equal);show(B,q.r!=null);
  const ox=clamp(39*Math.cos(g.a),2,39),oy=clamp(40*Math.sin(g.a),0,40);
  const h=g.d;
  const side=a<77?1:-1;
  translate(S,[-h*Math.sin(g.a)-ox*side,-h*Math.cos(g.a)+oy*side]);
  translate(R,[Math.min(376,g.R[0]+ox-15*Math.sin(g.a)),Math.min(-31,g.R[1]+25)]);
  translate(B,[Math.min(376,g.B[0]+29*Math.cos(g.r)-16*Math.sin(g.r)),clamp(g.B[1]-19,31,201)]);
 }
 return {paint,root,source}
}
function buttonFor(action,label,cls='',attrs=''){
 return `<button type="button" class="lo-btn ${cls}" data-optic="${action}" ${attrs}>${label}</button>`
}
const field=(side,label)=>`<label class="lo-field"><span>${label}</span><span class="lo-select">
 <select id="lo-${side}">${media.map((m,i)=>`<option value="${i}">${txt(m.name)} · ${fixedIndex(m.n)}</option>`).join('')}</select>${ico('down',17)}</span></label>`;
function bench(){
 return `<div class="lo-screen">
 <div class="lo-strip lo-top"><span class="lo-mat" id="lo-top"></span><strong>N</strong>${buttonFor('power','','lo-power')}</div>
 ${scene()}
 <div class="lo-strip lo-bottom"><span class="lo-mat" id="lo-bottom"></span><strong>N′</strong><span class="lo-normal">${T('Pháp tuyến','Normal')}</span></div>
 </div>
 <div class="lo-tools">
 <div class="lo-state"><b id="lo-state"></b><span id="lo-condition"></span></div>
 ${buttonFor('ruler',T('Thước đo','Protractor'),'lo-ruler')}
 ${buttonFor('scan',T('Quét góc','Scan angle'),'lo-scan')}
 </div>`
}
function controls(){
 const colorName=T('Màu laser','Laser colour');
 return `<div class="lo-colors"><div class="spread"><b>${colorName}</b><output id="lo-wavelength"></output></div>
 <div class="lo-palette" role="group" aria-label="${colorName}">${palette.map((p,j)=>buttonFor('c'+j,`<i style="background:${p.colour}">${ico('check',18)}</i>`,'lo-swatch',`aria-label="${txt(p.name)} ${p.nm} nm" title="${txt(p.name)} · ${p.nm} nm"`)).join('')}</div></div>
 <div class="lo-media">
 <div>${field('upper',T('Môi trường trên · n₁','Upper medium · n₁'))}${field('lower',T('Môi trường dưới · n₂','Lower medium · n₂'))}</div>
 ${buttonFor('swap',T('Đổi chỗ','Swap'),'lo-swap',`title="${T('Đổi chỗ hai môi trường','Swap the two media')}"`)}
 </div>
 <div class="lo-set">
 <div class="spread"><label for="lo-slider">${T('Góc tới','Angle of incidence')} <em>i</em></label><output id="lo-value" for="lo-slider"></output></div>
 <div class="lo-range">${buttonFor('less','−','lo-step',`aria-label="${T('Giảm 0,1 độ','Decrease by 0.1 degrees')}"`)}
 <input id="lo-slider" type="range" min="0" max="89" step="any">
 ${buttonFor('more','+','lo-step',`aria-label="${T('Tăng 0,1 độ','Increase by 0.1 degrees')}"`)}</div>
 <div class="lo-presets">${repeat(3,j=>buttonFor('p'+j,'','lo-preset'))}</div>
 </div>
 <div class="lo-hint"><div id="lo-equation"></div><div id="lo-tip"></div></div>`
}
function readings(){
 const captions=[['Góc tới','Incidence'],['Góc phản xạ','Reflection'],['Góc khúc xạ','Refraction'],['Góc tới hạn','Critical angle']];
 return captions.map((pair,j)=>`<div class="lo-measure"><span>${txt(pair)} <em>${['i','i′','r','iₜₕ'][j]}</em></span><strong id="lo-m${j}"></strong></div>`).join('')
}
function applyMedia(el,s){
 const upper=media[s.upper],lower=media[s.lower],p=palette[s.color];
 for(const [key,m] of [['top',upper],['bottom',lower]]){
  el.style.setProperty('--lo-'+key,m.shade);
  el.style.setProperty('--lo-'+key+'-outer',m.edge)
 }
 el.style.setProperty('--lo-beam',p.colour);
 el.classList.toggle('lo-off',!s.on)
}
// Scroll-free controls work identically in the normal view and in the dialog.
function attach(root,store){
 const s=store.optics??=def();
 const panel=root.closest('.expPanel'),grid=root.closest('.expGrid'),host=$('.knobs',grid),actions=$('.actions',host),board=$('#instruments',grid);
 panel.classList.add('direct-lab','lo-lab');
 const ui=document.createElement('div');ui.className='lo-setup';
 $('[data-act=animateLab]',actions)?.remove();host.replaceChildren(ui,actions);
 const record=$('[data-act=record]',actions);
 root.innerHTML=bench();ui.innerHTML=controls();board.innerHTML=readings();
 const view=wire(root),{source}=view,screen=$('.lo-screen',root),why=$('#labWhy',panel);
 const $g=q=>$(q,grid),key=k=>$g(`[data-optic="${k}"]`);
 const slider=$g('#lo-slider'),upper=$g('#lo-upper'),lower=$g('#lo-lower'),state=$g('#lo-state'),condition=$g('#lo-condition');
 const values=[0,1,2,3].map(k=>$g('#lo-m'+k)),number=$g('#lo-value');
 let drag=null,scan=null,frame=0,lastPreset='',lastWhy='',lastSignature='',lastScan='';
 function setup(){
  applyMedia(screen,s);
  const p=palette[s.color];
  set($g('#lo-wavelength'),txt(p.name)+' · '+p.nm+' nm');
  palette.forEach((p,i)=>key('c'+i).setAttribute('aria-pressed',s.color===i));
  key('ruler').setAttribute('aria-pressed',s.ruler);
  key('power').setAttribute('aria-pressed',s.on);
  key('power').setAttribute('aria-label',s.on?T('Tắt laser','Laser off'):T('Bật laser','Laser on'));
  key('power').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10m5-7a9 9 0 1 1-10 0" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg><span class="lo-long">${s.on?T('Tắt laser','Laser off'):T('Bật laser','Laser on')}</span><span class="lo-short">${s.on?T('Tắt','Off'):T('Bật','On')}</span>`;
  [[upper,'top',s.upper],[lower,'bottom',s.lower]].forEach(([select,pos,j],k)=>{
   select.value=j;
   $g('#lo-'+pos).innerHTML=`<b>${txt(media[j].name)}</b> <small>n${k?'₂':'₁'} = ${fixedIndex(media[j].n)}</small>`
  });
  record.disabled=!s.on;
  const q=model(s),c=q.c;
  const presets=c==null?['0°','30°','60°']:[T('Dưới hạn','Below'),T('Tới hạn','Critical'),T('Vượt hạn','Above')];
  presets.forEach((item,j)=>{const btn=key('p'+j);set(btn,item);btn.title=item+' · '+deg(preset(q,j))});
  $g('#lo-equation').textContent=c==null?(q.equal?'n₁ = n₂':'n₁ < n₂')+' · '+T('Không có góc tới hạn','No critical angle'):'sin iₜₕ = n₂ / n₁  ·  iₜₕ ≈ '+deg(c);
  lastPreset='';lastSignature='';lastWhy='';
  draw()
 }
 function preset(q,j){
  return q.c==null?[0,30,60][j]:[round(q.c*.66,1),q.c,round(q.c+(limit-q.c)*.4,1)][j]
 }
 function draw(){
  const q=model(s),i=deg(q.i);
  view.paint(s,q);
  slider.value=s.i;slider.setAttribute('aria-valuetext',i);set(number,i);
  key('less').disabled=q.i<=0;key('more').disabled=q.i>=limit;
  const highlight=String(q.c==null?[0,30,60].indexOf(q.i):q.critical?1:q.total?2:0);
  if(highlight!==lastPreset){
   for(let j=0;j<3;j++)key('p'+j).setAttribute('aria-pressed',highlight===String(j));lastPreset=highlight
  }
  [s.on?q.i:null,s.on?q.reflected:null,s.on?q.r:null,q.c].forEach((v,j)=>set(values[j],deg(v)));
  const signature=[s.on,q.equal,q.total,q.critical,q.c==null,q.i===0].join('-');
  if(lastSignature!==signature){
   lastSignature=signature;
   set(state,s.on?txt(outcome(q)):T('Laser đang tắt','Laser off'));
   set(condition,!s.on?'':q.equal?'n₁ = n₂':!q.i?'i = i′ = 0°':q.c==null?'n₁ < n₂':q.critical?'i = iₜₕ':q.total?'i > iₜₕ':'i < iₜₕ');
   state.dataset.phase=!s.on?'off':q.critical?'limit':q.total?'total':'mix';
   set($g('#lo-tip'),!s.on?T('Bật laser để quan sát các tia.','Turn on the laser to view the rays.'):
    q.equal?T('Chọn hai chiết suất khác nhau để quan sát tia phản xạ.','Choose different indices to see a reflection.'):
    !q.i?T('Hai tia trùng đường đi và ngược chiều.','The rays follow the same path in opposite directions.'):
    q.c==null?T('Thử đổi chỗ hai môi trường rồi quét lại.','Swap the two media and scan again.'):
    q.critical?T('Tia khúc xạ đi sát mặt phân cách. Bấm + để tăng góc tới.','The refracted ray grazes the boundary. Press + to increase the angle.'):
    q.total?T('Không còn tia khúc xạ. Hãy giảm góc tới để tìm lại tia này.','There is no refracted ray. Reduce the angle to bring it back.'):
    T('Tăng góc tới và quan sát tia khúc xạ tiến sát mặt phân cách.','Increase the angle and watch the refracted ray approach the boundary.'))
  }
  if(lastScan!==String(!!scan)){
   lastScan=String(!!scan);
   set(key('scan'),scan?T('Dừng quét','Stop scan'):T('Quét góc','Scan angle'));key('scan').setAttribute('aria-pressed',!!scan)
  }
  // Avoid repeatedly announcing rapidly changing angles to screen readers.
  const moving=!!(scan||drag),whyKey=signature+moving;
  if(!moving||lastWhy!==whyKey){
   const messages=notes(s,q,moving);
   messages[1]=messages[1].replace(/(\d),(\d)/g,'$1.$2');
   messages[0]=messages[0].replace(/(\d)\.(\d)/g,'$1,$2');
   const value=dual(messages)+`<div class="lo-footnote">${dual(['Các góc được đo từ pháp tuyến NN′. SI là tia tới, IR là tia phản xạ, IT là tia khúc xạ. Mô hình dùng chiết suất gần đúng, bỏ qua tán sắc. Độ sáng và các vệt chuyển động chỉ minh họa đường truyền ánh sáng.','Angles are measured from the normal NN′. SI is incident, IR reflected and IT refracted. Indices are approximate and dispersion is ignored. Brightness and moving highlights only illustrate the light paths.'])}</div>`;
   if(why.innerHTML!==value)why.innerHTML=value;lastWhy=whyKey
  }
 }
 function stop(){
  if(frame)cancelAnimationFrame(frame);frame=0;scan=null
 }
 function changeAngle(v,exact=false){
  const q=model(s),f=clamp(v,0,limit);
  s.i=exact?f:q.c!=null&&Math.abs(q.c-f)<.0000001?q.c:round(f,1);
  draw()
 }
 function nudge(step){
  const c=model(s).c,goal=round(s.i+step);
  changeAngle(c!=null&&goal===round(c)?c:goal,true)
 }
 function sweep(t){
  if(!grid.isConnected||!scan){stop();return}
  scan.begin??=t;
  const {begin,c}=scan,time=(t-begin)/1000;
  let angle,done=false;
  if(c==null){
   angle=clamp(time/6)*80;done=time>=6
  }else{
   const start=Math.max(0,c-26),end=Math.min(limit,c+18);
   if(time<3.6)angle=start+(c-start)*time/3.6;
   else if(time<5.7)angle=c;
   else angle=c+(end-c)*clamp((time-5.7)/2.3);
   done=time>=8
  }
  if(done)stop();
  const finalAngle=c!=null&&Math.abs(angle-c)<.055?c:round(angle,1);
  if(done||s.i!==finalAngle)changeAngle(finalAngle,true);
  if(!done)frame=requestAnimationFrame(sweep)
 }
 function startScan(){
  if(scan){stop();draw();return}
  if(!s.on){s.on=true;setup()}
  const {c}=model(s);scan={c,begin:null};draw();frame=requestAnimationFrame(sweep)
 }
 // All pointer positions are converted by the live SVG screen transform.
 // Keep the grip offset while dragging so the beam never jumps at press time.
 const svg=view.root;
 function local(e){
  const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
  const v=p.matrixTransform(svg.getScreenCTM().inverse());
  return {x:v.x-400,y:v.y-280}
 }
 const bearing=p=>Math.atan2(-p.x,-p.y)/D;
 function aim(p){
  if(Math.hypot(p.x,p.y)<25)return;
  const a=bearing({x:p.x,y:Math.min(-.01,p.y)})+drag.offset,c=model(s).c;
  if(c!=null&&Math.abs(a-c)<.5)changeAngle(c,true);else changeAngle(a)
 }
 svg.onpointerdown=e=>{
  if(e.button!==0||drag||!e.isPrimary)return;
  const p=local(e),handle=!!e.target.closest('#lo-source');
  if(!handle&&(p.y>0||p.x>10))return;
  e.preventDefault();stop();
  drag={id:e.pointerId,offset:handle?s.i-bearing(p):0};
  svg.setPointerCapture(e.pointerId);svg.classList.add('lo-dragging');
  if(!handle)aim(p);else draw()
 };
 svg.onpointermove=e=>{if(drag&&e.pointerId===drag.id)aim(local(e))};
 svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  drag=null;svg.classList.remove('lo-dragging');
  if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);draw()
 };
 function keyboard(e){
  const jumps={ArrowLeft:-.1,ArrowDown:-.1,ArrowUp:.1,ArrowRight:.1,PageDown:-5,PageUp:5,Home:-limit,End:limit};
  if(!Object.hasOwn(jumps,e.key))return;
  e.preventDefault();stop();nudge(jumps[e.key])
 }
 source.onkeydown=slider.onkeydown=keyboard;
 slider.oninput=()=>{stop();changeAngle(+slider.value)};
 upper.onchange=lower.onchange=()=>{stop();s.upper=+upper.value;s.lower=+lower.value;setup()};
 grid.addEventListener('click',e=>{
  const k=e.target.closest('[data-optic]')?.dataset.optic;
  if(!k)return;
  if(k==='scan'){startScan();return}
  if(k==='ruler'){s.ruler=!s.ruler;key('ruler').setAttribute('aria-pressed',s.ruler);draw();return}
  if(/^c\d$/.test(k)){s.color=+k[1];setup();return}
  stop();
  if(k==='swap'){[s.upper,s.lower]=[s.lower,s.upper];setup()}
  else if(k==='power'){s.on=!s.on;setup()}
  else if(k==='more'||k==='less')nudge(k==='more' ? .1 : -.1);
  else if(/^p\d$/.test(k))changeAngle(preset(model(s),+k[1]),true)
 });
 setup();
 return {grid,stop,sample(){
  if(scan){stop();draw()}
  return [s.i,s.upper,s.lower,s.color]
 }}
}
function log(v){
 // Delegate old two-column settings to the original notebook renderer.
 if(v.length!==4)return '';
 const [i,upper,lower,color]=v;
 if(!media[upper]||!media[lower]||!palette[color]||!Number.isFinite(i))return '<td>—</td><td>—</td>';
 const q=optics(i,media[upper].n,media[lower].n);
 const format=(name,v)=>v==null?name+' —':name+' = '+deg(v);
 return `<td>${T('Trên','Above')} · ${txt(media[upper].name)}<br>${T('Dưới','Below')} · ${txt(media[lower].name)}<br>${txt(palette[color].name)} · ${palette[color].nm} nm · i = ${deg(i)}</td><td><b>${txt(outcome(q))}</b><br>${format('i′',q.reflected)} · ${format('r',q.r)} · ${q.c==null?'iₜₕ —':'iₜₕ ≈ '+deg(q.c)}</td>`
}
lab.interactive={
 mount(store){const root=$('#lab');root.laser??=attach(root,store)},
 sample(store){return $('#lab')?.laser?.sample()??store.values},
 log,
 action(a,v,el,store){
  const current=$('#lab')?.laser;
  if(a==='labReset'){current?.stop();delete store.optics}
  if(a==='labBig'&&current){
   const grid=current.grid,anchor=document.createComment('laser bench');
   grid.before(anchor);modal('<h2>'+txt(title)+'</h2>','zoom direct-lab lo-lab');
   const d=$('#modal');d.append(grid);
   d.addEventListener('close',()=>{if(anchor.isConnected)anchor.replaceWith(grid);else grid.remove()},{once:true});return true
  }
  return false
 }
};
})();
