/* Grade 6. The original lab.compute functions still supply the numeric quiz
   probes and interpret old lab notes. Only the live workbench is replaced. */
(()=>{
'use strict';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const btn=(key,text,cls='',attrs='')=>`<button type="button" class="jr-btn ${cls}" data-jr="${key}" ${attrs}>${text}</button>`;
const slider=(key,title,lo,hi,step,val,unit)=>`<div class="knob"><div class="spread"><label for="jr-${key}">${title}</label><output for="jr-${key}" id="jr-${key}-out">${num(val)} ${unit}</output></div><input type="range" id="jr-${key}" min="${lo}" max="${hi}" value="${val}" step="${step}"><div class="ends"><span>${num(lo)} ${unit}</span><span>${num(hi)} ${unit}</span></div></div>`;
const titleBar=(label,controls='')=>`<div class="jr-title"><strong>${label}</strong>${controls}</div>`;
const svg=(view,label,body)=>`<svg class="jr-drawing" viewBox="${view}" role="group" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const label=(x,y,t,size=26,fill='#163e63',opts='')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" ${opts}>${t}</text>`;
const metric=(name,val,id='')=>`<div><span>${name}</span><strong ${id?'id="'+id+'"':''}>${val}</strong></div>`;
const set=(node,value)=>{if(node.textContent!==String(value))node.textContent=value};
const move=(el,x,y,extra='')=>el.setAttribute('transform',`translate(${x} ${y}) ${extra}`);
const glass=`<defs>
 <linearGradient id="jr-glass"><stop stop-color="#54a7cd" stop-opacity=".32"/><stop offset=".1" stop-color="white" stop-opacity=".85"/><stop offset=".23" stop-color="#98dfef" stop-opacity=".08"/><stop offset=".68" stop-color="white" stop-opacity=".06"/><stop offset=".95" stop-color="#348bc0" stop-opacity=".2"/><stop offset="1" stop-color="white" stop-opacity=".95"/></linearGradient>
 <linearGradient id="jr-pool" x2="0" y2="1"><stop stop-color="#51cfff" stop-opacity=".62"/><stop offset="1" stop-color="#1695ed" stop-opacity=".83"/></linearGradient>
 <linearGradient id="jr-ice" x2=".6" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#9eeaff"/></linearGradient>
 <g id="jr-cube"><rect x="-22" y="-22" width="44" height="44" rx="9" fill="url(#jr-ice)" stroke="white" stroke-width="2.4"/><path d="M-14 5v-15q0-5 6-5h16" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/></g>
 </defs>`;
function mount(id,store,views){
 const root=$('#lab'),grid=root.closest('.expGrid'),panel=root.closest('.expPanel'),host=$('.knobs',grid);
 const actions=$('.actions',host),record=$('[data-act=record]',actions),board=$('#instruments',grid),why=$('#labWhy',panel);
 $('[data-act=animateLab]',actions)?.remove();
 const ui=document.createElement('div');ui.className='jr-ui';host.replaceChildren(ui,actions);
 panel.classList.add('direct-lab','jr-lab');
 const state=store.junior??={tab:0};
 const tabs=document.createElement('div');
 if(views.length>1){
  tabs.className='jr-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label',T('Thí nghiệm','Experiments'));
  tabs.innerHTML=views.map(([name],i)=>btn('tab'+i,`<span>${i+1}</span>${txt(name)}`)).join('');
  grid.prepend(tabs)
 }
 let active,frame=0,prev=0;
 const scope={store,state,root,grid,board,ui,record,why,
  find:q=>$(q,grid),all:q=>$$(q,grid),key:k=>$(`[data-jr="${k}"]`,grid),wake};
 function tick(t){
  frame=0;if(!grid.isConnected)return;
  const dt=prev?Math.max(0,Math.min(.5,(t-prev)/1000)):0;prev=t;
  if(active.tick?.(dt))wake();else prev=0
 }
 function wake(){if(!frame)frame=requestAnimationFrame(tick)}
 function stop(){cancelAnimationFrame(frame);frame=prev=0;active?.stop?.()}
 function show(i){
  stop();state.tab=i;
  $$('button',tabs).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  root.innerHTML=ui.innerHTML=board.innerHTML='';record.disabled=false;
  $('.task',panel).innerHTML=dual(views[i][2]||labs[id].task);
  active=views[i][1](scope);wake()
 }
 grid.addEventListener('click',e=>{
  const action=e.target.closest('[data-jr]')?.dataset.jr;
  if(!action)return;
  if(action.startsWith('tab')){const i=+action.slice(3);if(i!==state.tab)show(i);return}
  active.click?.(action,e)
 });
 grid.addEventListener('keydown',e=>{
  if(e.target.matches('svg [data-jr]')&&['Enter',' '].includes(e.key)){e.preventDefault();active.click?.(e.target.dataset.jr,e)}
 });
 show(state.tab);
 return {grid,stop,sample:()=>active.sample(),canRecord:()=>!record.disabled}
}
function install(id,title,task,views,log){
 const lab=labs[id];lab.title=title;lab.task=task;
 lab.interactive={
  mount(s){const root=$('#lab');root.junior??=mount(id,s,views)},
  sample(s){return $('#lab')?.junior?.sample()??s.values},
  log,
  action(a,v,el,s){
   const current=$('#lab')?.junior;
   if(a==='record'&&!current?.canRecord())return true;
   if(a==='labReset'){current?.stop();s.junior={tab:s.junior?.tab||0}}
   if(a==='labBig'&&current){
    const grid=current.grid,hook=document.createComment('junior experiment');grid.before(hook);
    modal('<h2>'+txt(title)+'</h2>','zoom direct-lab jr-lab');
    const d=$('#modal');d.append(grid);
    d.addEventListener('close',()=>{if(hook.isConnected)hook.replaceWith(grid);else grid.remove()},{once:true});return true
   }
   return false
  }
 }
}
// The 100 marks are a normalized sample, never a literal molecule count.
const gasNames=[['Nitrogen','Nitrogen'],['Oxygen','Oxygen'],['Khí khác','Other gases']];
const symbols=['N₂','O₂','Ar, CO₂…'],shares=[78,21,1],ink=['#1655b7','#be3445','#99530a'],hues=['#3180ed','#ff586a','#ffb327'];
const typeOf=i=>i<78?0:i<99?1:2;
const airVolume=(v,i)=>v*shares[i]/100;
function particle(k){
 return k===2?'<path d="M0 -14L14 0 0 14 -14 0Z" stroke="#c67a15" stroke-width="1.5" fill="url(#jr-air2)"/><path d="M-7 0L0 -7" stroke="white" stroke-width="3" stroke-linecap="round"/>':
 many(2,i=>`<circle cx="${i?5.7:-5.7}" r="9.1" stroke="${ink[k]}" stroke-width=".9" fill="url(#jr-air${k})"/>`)
}
function cloud(){
 let seed=814;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const order=Array.from({length:100},(_,i)=>i);
 for(let i=99;i>0;i--){let j=Math.floor((i+1)*rand());[order[i],order[j]]=[order[j],order[i]]}
 return order.map((j,i)=>{
  const a=rand()*Math.PI*2,speed=26+rand()*31;
  // Oxygen fills two complete rows and the first cell of the third.
  const slot=i===99?99:(i+21)%99;
  return {x:31+38*(j%10)+10*(rand()-.5),y:31+38*Math.floor(j/10)+10*(rand()-.5),
   vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,angle:rand()*170-85,spin:rand()*110-55,
   gx:31+38*(slot%10),gy:31+38*Math.floor(slot/10)}
 })
}
function drift(points,dt){
 for(let i=0;i<points.length;i++){
  const p=points[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.angle+=p.spin*dt;
  if(Math.abs(p.angle)>180)p.angle-=Math.sign(p.angle)*360;
  for(let j=0;j<i;j++){
   const q=points[j],dx=p.x-q.x,dy=p.y-q.y;
   if(Math.abs(dx)>30||Math.abs(dy)>30)continue;
   const d=Math.hypot(dx,dy);if(!d||d>=30)continue;
   const nx=dx/d,ny=dy/d,shift=(30-d)*.5;
   p.x+=nx*shift;p.y+=ny*shift;q.x-=nx*shift;q.y-=ny*shift;
   const rel=(p.vx-q.vx)*nx+(p.vy-q.vy)*ny;
   if(rel<0){p.vx-=rel*nx;p.vy-=rel*ny;q.vx+=rel*nx;q.vy+=rel*ny}
  }
 }
 for(const p of points)for(const k of ['x','y']){
  if(p[k]<26||p[k]>378){p[k]=clamp(p[k],26,378);p['v'+k]=Math.abs(p['v'+k])*(p[k]===26?1:-1)}
 }
}
function air({state,store,root,ui,board,why,find,key,all,wake}){
 root.classList.remove('jr-freeze');
 const s=state.air??={volume:store.values[0],grouped:false,playing:!reduced(),focus:-1,points:cloud(),blend:0};
 const legend=k=>txt(gasNames[k]);
 const title=T('Mẫu không khí khô','Dry air sample');
 root.innerHTML=titleBar(title,btn('play','','jr-small'))+
 svg('0 0 724 412',title,`<defs>
 ${hues.map((color,k)=>`<radialGradient id="jr-air${k}" cx=".33" cy=".23" r=".8"><stop stop-color="#fff"/><stop offset=".32" stop-color="${color}"/><stop offset="1" stop-color="${ink[k]}"/></radialGradient>`).join('')}
 <linearGradient id="jr-sky" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d9efff"/></linearGradient>
 <pattern id="jr-count" width="38" height="38" x="12" y="12" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="36" height="36" rx="7" fill="#fff" stroke="#b5d6ed"/></pattern>
 ${many(3,k=>`<g id="jr-m${k}">${particle(k)}</g>`)}
 </defs>
 <rect x="3" y="3" width="398" height="398" rx="26" fill="url(#jr-sky)" stroke="#a5c9e8" stroke-width="3"/>
 <rect x="7" y="7" width="390" height="390" rx="22" fill="none" stroke="#fff" stroke-width="5"/>
 <rect id="jr-count-grid" x="12" y="12" width="380" height="380" fill="url(#jr-count)"/>
 ${many(100,i=>`<use class="jr-particle" href="#jr-m${typeOf(i)}" data-jr="gas${typeOf(i)}"/>`)}
 <g transform="translate(566 154)">
 <circle r="133" fill="#fff" stroke="#d9e7f9" stroke-width="1.5"/>
 ${many(3,i=>`<circle class="jr-arc" data-jr="gas${i}" r="104" fill="none" pathLength="100" stroke="${hues[i]}" stroke-width="38" stroke-dasharray="${shares[i]-.28} ${100-shares[i]+.28}" stroke-dashoffset="-${[0,78,99][i]}" transform="rotate(-90)"/>`)}
 ${label(0,-2,'',44,'#164471','id="jr-pct"')+label(0,34,'',25,'#254868','id="jr-focus"')}</g>
 <rect x="419" y="310" width="294" height="86" rx="19" fill="#fff" stroke="#d5e5f5"/>
 ${label(566,343,T('1 phần thể tích','1 volume unit'),24)+label(566,379,'',29,'#0d62bd','id="jr-unit"')}`)+
 `<div class="jr-pair">${btn('sort','','jr-main')+btn('all',T('Hiện tất cả','Show all'))}</div>`;
 ui.innerHTML=slider('volume',T('Thể tích không khí khô','Dry air volume'),100,1000,50,s.volume,'mL')+
 `<div class="jr-presets">${[100,500,1000].map(v=>btn('v'+v,num(v)+' mL')).join('')}</div>
 <div class="jr-separator"></div><b>${T('Bấm vào từng khí để tìm trong mẫu','Select a gas to find it in the sample')}</b>
 <div class="jr-gases">${many(3,i=>btn('gas'+i,`<span class="jr-mark jr-mark-${i}"></span><span>${legend(i)} <small>${symbols[i]}</small></span><span>${shares[i]}%</span><strong id="jr-value${i}"></strong>`,'jr-gas',`style="--jr-color:${ink[i]}"`))}</div>
 <div class="jr-note" id="jr-air-note" aria-live="polite"></div>`;
 board.innerHTML=`<div class="jr-caption" id="jr-air-caption"></div>`;
 const particles=all('.jr-particle'),arcs=all('.jr-arc'),gridlines=find('#jr-count-grid'),vol=find('#jr-volume');
 function paint(){
  const f=smooth(s.blend);
  gridlines.setAttribute('opacity',f);
  s.points.forEach((p,i)=>{
   const x=p.x+(p.gx-p.x)*f,y=p.y+(p.gy-p.y)*f;
   particles[i].setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(p.angle*(1-f)).toFixed(1)})`)
  })
 }
 function refresh(){
  const f=s.focus,k=f===-1?1:f,v=s.volume;
  store.values=[v];vol.value=v;find('#jr-volume-out').textContent=num(v)+' mL';
  for(const value of [100,500,1000])key('v'+value).setAttribute('aria-pressed',value===v);
  key('play').textContent=s.playing?T('Ⅱ  Tạm dừng','Ⅱ  Pause'):T('▶  Chạy','▶  Play');
  key('sort').textContent=s.grouped?T('Trộn lại các khí','Mix gases'):T('Xếp 100 phần','Group 100 parts');
  key('all').disabled=f<0;
  if(s.grouped){key('play').textContent=T('Đã xếp nhóm','Grouped');key('play').disabled=true}else key('play').disabled=false;
  particles.forEach((el,i)=>el.style.opacity=f<0||f===typeOf(i)?1:.09);
  arcs.forEach((el,i)=>{
   el.style.opacity=f<0||f===i?1:.18;el.setAttribute('stroke-width',f===i?45:38);
   ui.querySelector(`[data-jr="gas${i}"]`).setAttribute('aria-pressed',f===i);
   find('#jr-value'+i).parentElement.style.setProperty('--jr-volume',airVolume(v,i)/10+'%');
   find('#jr-value'+i).textContent=num(airVolume(v,i))+' mL'
  });
  find('#jr-unit').textContent='= '+num(v/100)+' mL';
  find('#jr-pct').textContent=(f<0?100:shares[f])+'%';
  find('#jr-pct').setAttribute('fill',f<0?'#1a4367':ink[f]);
  find('#jr-focus').textContent=f<0?T('Không khí','Air'):legend(f);
  find('#jr-air-caption').textContent=s.grouped?(f===1||f===-1?T('Mỗi hàng có 10 ô. Có mấy hàng đỏ trọn vẹn và mấy ô đỏ lẻ?','Each row has 10 cells. How many full red rows and extra red cells are there?'):T('Mỗi hàng có 10 ô. Em đếm được bao nhiêu ô sáng màu?','Each row has 10 cells. How many highlighted cells can you count?')):T('Các khí xen lẫn nhau. Màu sắc chỉ giúp phân biệt các khí.','Gases mix together. The colours are only a visual key.');
  const tips=[
   ['Nitrogen chiếm nhiều nhất. Cứ 100 phần thể tích không khí khô thì có khoảng 78 phần nitrogen.','Nitrogen is the most abundant gas. It accounts for about 78 out of every 100 parts by volume of dry air.'],
   ['Oxygen duy trì sự cháy và cần cho hô hấp của con người. Hãy thử úp cốc lên nến ở thí nghiệm 2.','Oxygen supports burning and is needed for human respiration. Try covering the candle in experiment 2.'],
   ['Phần nhỏ này chủ yếu là argon, còn có carbon dioxide và một số khí khác. Không khí ẩm còn chứa hơi nước.','This small share is mostly argon, with carbon dioxide and traces of other gases. Humid air also contains water vapour.']
  ];
  find('#jr-air-note').innerHTML=`<strong style="color:${ink[k]}">${k===2?legend(k):'V('+symbols[k]+')'} ≈ ${num(v)} × ${shares[k]} ÷ 100 = ${num(airVolume(v,k))} mL</strong> <div>${f<0?T('Thử đổi từ 500 mL lên 1.000 mL. Tỉ lệ oxygen có đổi không?','Change 500 mL to 1,000 mL. Does the oxygen percentage change?'):txt(tips[f])}</div>`;
  why.innerHTML=dual(f<0?[`Trong ${v} mL không khí khô có khoảng ${num(airVolume(v,1))} mL oxygen. Mẫu lớn gấp đôi chứa lượng oxygen gấp đôi, nhưng tỉ lệ vẫn khoảng 21% theo thể tích.`,`About ${num(airVolume(v,1))} mL of oxygen is present in ${v} mL of dry air. Twice the volume contains twice as much oxygen, still about 21% by volume.`]:tips[f])+
    '<div class="jr-detail">'+dual(['Mỗi kí hiệu đại diện cho 1% thể tích mẫu. Xếp nhóm chỉ để đếm. Trong không khí, các khí luôn trộn lẫn và chuyển động.','Each symbol stands for 1% of the sample volume. Grouping helps us count. In air, the gases stay mixed and in motion.'])+'</div>';
 }
 vol.oninput=()=>{s.volume=+vol.value;refresh()};
 refresh();paint();
 return {
  sample:()=>[s.volume],
  click(action){
   if(action==='sort'){s.grouped=!s.grouped;if(!s.grouped)s.playing=!reduced()}
   else if(action==='play')s.playing=!s.playing;
   else if(action==='all')s.focus=-1;
   else if(action.startsWith('gas')){const i=+action.slice(3);s.focus=s.focus===i?-1:i}
   else if(/^v\d+$/.test(action))s.volume=+action.slice(1);
   refresh();wake()
  },
  tick(dt){
   const goal=+s.grouped;
   if(s.blend!==goal)s.blend=reduced()?goal:clamp(s.blend+Math.sign(goal-s.blend)*dt*1.35);
   else if(!goal&&s.playing)drift(s.points,Math.min(.06,dt));
   paint();return (s.playing&&!goal)||s.blend!==goal
  }
 }
}
// A qualitative reconstruction of textbook figures 11.5 and 11.4.
// Stage positions are illustration progress, not laboratory time data.
const candleSteps=[
 ['Nến đang cháy','Candle burning'],['Úp cốc','Cover the candle'],['Lửa nhỏ dần','Flame shrinks'],['Nến tắt, khí nguội','Flame out, gas cools'],['Mực nước ổn định','Level settles']
];
const wetSteps=[
 ['Hai ống như nhau','Matching tubes'],['Thêm đá vào ống A','Ice in tube A'],['Ống A lạnh dần','Tube A cools'],['Quan sát mặt ngoài','Look outside'],['So sánh hai ống','Compare tubes']
];
function experiment(s,ctx,{steps,intro,details,start,paint,describe}){
 const {ui,root,board,why,key,find,wake,record}=ctx;
 const progress=[0,.18,.42,.68,1];let last=-1;
 ui.innerHTML=`<div class="jr-context">${intro}</div>${btn('begin','','jr-main jr-wide')}
 <div class="jr-sequence">${steps.map((name,i)=>btn('step'+i,`<span>${i+1}</span>${txt(name)}`)).join('')}</div>
 <div class="jr-note" aria-live="polite" id="jr-look"></div>`;
 root.insertAdjacentHTML('beforeend',`<div class="jr-transport"><input id="jr-seek" type="range" aria-label="${T('Diễn biến thí nghiệm','Experiment progress')}" min="0" max="1000" value="0">${btn('rewind',T('Về đầu','Rewind'),'jr-small')}</div>`);
 const seek=find('#jr-seek'),status=find('#jr-look');
 function update(force=false){
  const i=s.p>=1?4:s.p>=.56?3:s.p>=.23?2:s.p>0?1:0;
  if(last!==i||force){
   last=i;record.disabled=i!==4;
   key('begin').textContent=s.run?T('Ⅱ  Tạm dừng','Ⅱ  Pause'):s.p===0?'▶  '+txt(start):s.p===1?T('↻  Làm lại','↻  Repeat'):T('▶  Tiếp tục','▶  Resume');
   steps.forEach((_,k)=>key('step'+k).setAttribute('aria-pressed',k===i));
   status.textContent=txt(describe(i));
   board.innerHTML=`<div class="jr-caption">${txt(steps[i])} · ${i+1}/5</div>`;
   why.innerHTML=dual(i===4?details():describe(i));
   root.classList.toggle('jr-freeze',!s.run&&s.p>0);
   seek.setAttribute('aria-valuetext',txt(steps[i]))
  }
  seek.value=Math.round(1000*s.p);paint(s.p)
 }
 seek.oninput=()=>{s.run=false;s.p=+seek.value/1000;update(true)};
 update(true);
 return {
  click(k){
   if(k==='begin'||k==='scene'){if(s.p===1)s.p=0;s.run=!s.run}
   else if(k==='rewind'){s.p=0;s.run=false}
   else if(k.startsWith('step')){s.run=false;s.p=progress[+k.slice(4)]}
   else return;
   update(true);wake()
  },
  update,
  tick(dt){if(!s.run)return false;s.p=Math.min(1,s.p+dt/8);if(s.p===1)s.run=false;update();return s.run}
 }
}
function candle(ctx){
 const {state,root,find}=ctx,s=state.candle??={p:0,run:false};
 root.classList.remove('jr-freeze');
 const title=T('Nến và oxygen','Candle and oxygen');
 root.innerHTML=titleBar(title)+svg('0 0 744 440',title,`${glass}
 <defs>
 <radialGradient id="jr-light"><stop stop-color="#ffea77"/><stop offset="1" stop-color="#ffcd42" stop-opacity="0"/></radialGradient>
 <linearGradient id="jr-wax"><stop stop-color="#e27832"/><stop offset=".45" stop-color="#ffda80"/><stop offset="1" stop-color="#f79836"/></linearGradient>
 <linearGradient id="jr-fire" x2="0" y2="1"><stop stop-color="#ffcf36"/><stop offset=".72" stop-color="#fc671b"/><stop offset="1" stop-color="#ff5224"/></linearGradient>
 </defs>
 <g data-jr="scene" class="jr-hit">
 <rect width="744" height="440" rx="18" fill="transparent"/>
 <g id="jr-assembly"><ellipse cx="358" cy="416" rx="298" ry="17" fill="#99bdd1" opacity=".38"/>
 <path d="M84 292V389Q84 410 106 410H615Q636 410 636 388V292" stroke="#4387a9" stroke-width="6" fill="url(#jr-glass)"/>
 <path d="M89 352H631V388Q631 405 613 405H107Q89 405 89 388Z" fill="url(#jr-pool)"/>
 <path d="M88 352H632" stroke="#198cc7" stroke-width="3"/>
 <rect x="226" width="258" y="352" height="41" fill="#46b8f5" fill-opacity=".63" id="jr-rise"/>
 <path d="M260 396L280 315H430L450 396Z" fill="#5984a0"/>
 <rect x="269" y="309" width="172" height="16" rx="7" fill="#376080"/>
 <rect x="325" y="238" width="60" height="72" rx="7" fill="url(#jr-wax)" stroke="#d28334" stroke-width="2"/>
 <ellipse cx="355" cy="240" rx="30" ry="8" fill="#ffe3a3"/>
 <path d="M355 242L353 228" stroke="#583a33" stroke-linecap="round" stroke-width="5"/>
 <g id="jr-burn"><g class="jr-flame">
 <circle cy="-39" r="105" fill="url(#jr-light)"/>
 <path d="M0 0C-47 -9 -13 -55 -5 -84Q-3 -65 12 -51C37 -23 18 -1 0 0" fill="url(#jr-fire)"/>
 <path d="M0 -1Q-21 -10 0 -50Q22 -12 0 -1" fill="#fff6ab"/>
 </g></g>
 <g id="jr-smoke" fill="none" stroke="#7c95b2" stroke-width="6" stroke-linecap="round"><path d="M0 0Q-13 -16 0 -27T0 -60"/><path d="M13 -10Q0 -23 17 -43"/></g>
 <g id="jr-jar">
 <path d="M222 386V72Q222 52 242 52H468Q488 52 488 72V386" fill="url(#jr-glass)" stroke="#236991" stroke-width="5"/>
 <path d="M242 80V355" stroke="white" stroke-width="8" opacity=".8" stroke-linecap="round"/>
 ${many(6,i=>`<path d="M448 ${352-i*60}h40" stroke="#225f82" stroke-width="3.5"/>${label(511,360-i*60,i,25)}`)}
 <path d="M213 386H230M480 386H497" stroke="#236991" stroke-width="8" stroke-linecap="round"/>
 </g>
 <g id="jr-level"><path d="M226 0H484" stroke="#087ca8" stroke-width="4"/><path d="M533 0H677" stroke="#087ca8" stroke-width="3" stroke-dasharray="6 6"/></g>
 <g id="jr-fifth"><path d="M669 292h16m-8 0v60m-8 0h16" fill="none" stroke="#007857" stroke-width="4"/>${label(649,268,'≈ 1/5',31,'#06745e')}</g>
 <g id="jr-open"><path d="M84 199H274l-16 -12M274 199l-16 12M625 199H436l16 -12M436 199l16 12" stroke="#2881c6" stroke-width="5" stroke-linejoin="round" fill="none"/>
 ${label(174,179,T('Không khí','Air'),25)+label(539,179,T('Không khí','Air'),25)}</g>
 ${label(358,385,T('Nước vôi trong','Limewater'),24,'#0a395c','stroke="#caefff" stroke-width="6" paint-order="stroke"')}
 </g></g>`);
 const assembly=find('#jr-assembly'),jar=find('#jr-jar'),burn=find('#jr-burn'),smoke=find('#jr-smoke'),rise=find('#jr-rise'),level=find('#jr-level'),open=find('#jr-open'),fifth=find('#jr-fifth');
 const reducing=reduced();
 const messages=[
  ['Trong không khí, nến cháy liên tục. Em thử úp cốc để xem điều gì xảy ra.','The candle burns in open air. Cover it and see what changes.'],
  ['Khi miệng cốc ngập trong chất lỏng, không khí bên ngoài không vào thêm được.','Once the rim is submerged, air from outside can no longer enter.'],
  ['Khi nến cháy, lượng oxygen trong cốc giảm dần. Ngọn lửa nhỏ đi.','As the candle burns, it uses oxygen. The flame gets smaller.'],
  ['Lửa tắt khi lượng oxygen còn lại không đủ duy trì sự cháy. Khí nguội dần và chất lỏng dâng lên.','The flame goes out when too little oxygen remains to keep it burning. The gas cools and liquid rises.'],
  ['Cột chất lỏng dâng khoảng 1 trong 5 phần. Đây là mức minh hoạ gần đúng. Trong cốc vẫn còn oxygen.','The liquid rises by about one of five divisions in this illustration. Some oxygen remains.']
 ];
 const anim=experiment(s,ctx,{steps:candleSteps,start:['Úp cốc lên nến','Cover the candle'],
  intro:T('Khi úp cốc, ngọn lửa và mực nước sẽ thay đổi thế nào?','What will happen to the flame and water level when the candle is covered?'),
  describe:i=>messages[i],
  details:()=>['Oxygen duy trì sự cháy. Nến tắt khi vẫn còn một ít oxygen. Khí trong cốc nguội đi, hơi nước ngưng tụ và nước vôi trong hấp thụ một phần CO₂. Áp suất trong cốc giảm nên không khí bên ngoài đẩy chất lỏng vào cốc. Mức 1/5 trong hình chỉ gợi ý tỉ lệ oxygen khoảng 21%. Thí nghiệm này không đo chính xác tỉ lệ đó.','Oxygen supports burning. The candle goes out while some oxygen remains. The gas cools, water vapour condenses and limewater absorbs some CO₂. Pressure inside falls, so outside air pushes liquid into the jar. The illustrated one-fifth rise suggests about 21% oxygen. This experiment cannot measure that fraction precisely.'],
  paint(p){
   const cover=smooth(p/.18),flame=1-smooth((p-.23)/.33),h=60*smooth((p-.56)/.44);
   const zoom=reducing ? .62 : Math.min(1,406/(424-(52-280*(1-cover))));
   move(assembly,355*(1-zoom),424*(1-zoom),`scale(${zoom})`);
   move(jar,0,-280*(1-cover));move(burn,354,232,`scale(${flame})`);open.setAttribute('opacity',1-cover);
   move(smoke,355,228-95*clamp((p-.56)/.24));smoke.setAttribute('opacity',p<.56?0:.6*(1-smooth((p-.56)/.24)));
   rise.setAttribute('y',352-h);rise.setAttribute('height',h);move(level,0,352-h);level.setAttribute('opacity',clamp(h/6));fifth.setAttribute('opacity',smooth((p-.9)/.1))
  }
 });
 return {...anim,sample:()=>[1,1]}
}
function moisture(ctx){
 const {state,root,find,all,key,ui}=ctx,s=state.wet??={p:0,run:false,humid:true};
 root.classList.remove('jr-freeze');
 const title=T('Hơi nước trong không khí','Water vapour in air');
 const tube=(x,name)=>`<g transform="translate(${x} 0)">
 <ellipse cy="393" rx="100" ry="14" fill="#124885" opacity=".13"/>
 <path d="M-74 92V315a74 74 0 0 0 148 0V92" fill="url(#jr-glass)" stroke="#3378a2" stroke-width="5"/>
 <path id="jr-dye${name}" d="M-70 267H70V315a70 70 0 0 1 -140 0Z" fill="#1a92f0" fill-opacity=".77"/>
 ${name==='A'?`<g id="jr-rocks"><use href="#jr-cube" transform="translate(-29 239) rotate(22)"/><use href="#jr-cube" transform="translate(25 246) rotate(-32)"/><use href="#jr-cube" transform="translate(0 201) rotate(7)"/></g>`:''}
 <path d="M-58 119V311q0 42 35 57" stroke="#fff" stroke-width="11" opacity=".8" stroke-linecap="round" fill="none"/>
 <rect y="83" x="-82" width="164" height="12" rx="6" fill="url(#jr-ice)" stroke="#3782a5" stroke-width="3"/>
 <g id="jr-cap${name}"><path d="M-68 52H68L60 114H-60Z" fill="#af6941" stroke="#804938" stroke-width="3"/><rect x="-74" y="44" width="148" height="23" rx="8" fill="#e49d64" stroke="#804938" stroke-width="3"/></g>
 ${label(0,165,name,38)}</g>`;
 root.innerHTML=titleBar(title)+svg('0 0 744 455',title,`${glass}
 <g class="jr-hit" data-jr="scene"><rect width="744" height="455" rx="16" fill="transparent"/>
 ${tube(211,'A')+tube(545,'B')}
 <g id="jr-fog">${many(15,i=>{
  const angle=(i-9)*Math.PI/6;
  const x=i<10?211+(i%2?-80:80):211+80*Math.cos(angle),y=i<10?180+Math.floor(i/2)*34:315+80*Math.sin(angle);
  return `<g transform="translate(${x} ${y})"><g class="jr-drop"><path d="M0 -16C-4 -8 -12 0 -9 7A10 10 0 0 0 9 7Q11 0 0 -16" fill="url(#jr-ice)" stroke="#147eb7" stroke-width="2"/><circle cx="-4" cy="3" r="3" fill="white"/></g></g>`
 })}</g>
 <g id="jr-arrow"><path d="M316 246L343 220H416" fill="none" stroke="#076b94" stroke-width="4"/><circle cx="315" cy="246" r="5" fill="#076b94"/>
 ${label(378,177,T('Giọt nước','Water'),23)+label(378,205,T('bên ngoài','outside'),23)}</g>
 ${label(211,438,'',25,'#17569a','id="jr-typeA"')+label(545,438,T('Không thêm đá','No ice added'),25)}
 </g>`);
 const cap=find('#jr-capA'),arrows=find('#jr-arrow'),drops=all('.jr-drop'),ice=find('#jr-rocks'),dye=find('#jr-dyeA'),type=find('#jr-typeA');
 const messages=[
  ['Hai ống đều chứa nước màu. Mặt ngoài của cả hai ống đều khô.','Both tubes hold coloured water. The outside of both tubes is dry.'],
  ['Thêm đá vào ống A rồi đậy lại. Ống B dùng để so sánh.','Add ice to A and seal it again. Keep B for comparison.'],
  ['Đá làm lạnh thành ống A. Hãy quan sát mặt ngoài ống, gần chỗ có đá.','Ice cools the wall of A. Watch the outside near the ice.'],
  ['Hơi nước trong không khí gặp thành ống lạnh và ngưng tụ thành giọt.','Water vapour in the air cools against the tube and condenses into drops.'],
  ['Các giọt trong suốt chỉ xuất hiện bên ngoài ống A. Thử lại với không khí hoàn toàn khô.','Clear drops form only outside tube A. Try again with completely dry air.']
 ];
 const dry=['Không khí khô hoàn toàn không có hơi nước để ngưng tụ. Thành ống A lạnh nhưng vẫn khô.','Completely dry air has no water vapour to condense. Tube A is cold but stays dry.'];
 const anim=experiment(s,ctx,{steps:wetSteps,start:['Thêm đá vào A','Add ice to A'],
  intro:T('Nước trong ống có màu xanh. Giọt nước bên ngoài sẽ có màu gì?','Water inside the tubes is blue. What colour will the drops outside be?'),
  describe:i=>!s.humid&&i>=3?dry:messages[i],
  details:()=>s.humid?['Các giọt trong suốt ở ngoài ống A đến từ hơi nước trong không khí. Thành ống đủ lạnh làm hơi nước ngưng tụ. Nước màu vẫn ở bên trong. Khi đổi sang không khí khô hoàn toàn, em còn thấy giọt nước nào không?','The clear drops outside A come from water vapour in the air. The cold surface makes the vapour condense. The blue water stays inside. What happens in completely dry air?']:dry,
  paint(p){
   const f=smooth((p-.072)/.15),h=267-40*f;
   move(cap,-131*(smooth(p/.06)-smooth((p-.225)/.06)),0);
   move(ice,0,(f-1)*258);ice.setAttribute('opacity',smooth((p-.07)/.06));
   dye.setAttribute('d',`M-70 ${h}H70V315a70 70 0 0 1 -140 0Z`);
   drops.forEach((el,j)=>el.setAttribute('transform','scale('+(s.humid?smooth((p-.49-j*.017)/.26):0)+')'));
   arrows.setAttribute('opacity',s.humid?smooth((p-.62)/.15):0);
   set(type,f>.5?T('Có đá','With ice'):T('Chưa thêm đá','No ice yet'))
  }
 });
 ui.insertAdjacentHTML('afterbegin',`<div class="jr-pair jr-airchoice">${btn('humid',T('Không khí ẩm','Humid air'))+btn('dry',T('Khô hoàn toàn','Fully dry air'))}</div>`);
 function select(){key('humid').setAttribute('aria-pressed',s.humid);key('dry').setAttribute('aria-pressed',!s.humid)}
 select();
 return {...anim,click(k,e){
  if(k==='dry'||k==='humid'){s.humid=k==='humid';select();if(s.p>0){s.p=0;s.run=false;anim.click('begin')}else anim.update(true)}
  else anim.click(k,e)
 },sample:()=>[2,+s.humid]}
}
install('6-11',['Không khí chứa gì?','What is in air?'],
 ['Bấm vào một khí để tìm các hạt cùng loại. Xếp 100 phần để đếm, rồi thử với nến và ống nghiệm lạnh.','Select a gas to highlight it. Group 100 parts to count them, then try the candle and cold tube experiments.'],
 [[['Thành phần','Air mixture'],air],[['Nến và oxygen','Candle and oxygen'],candle,['Bấm vào hình để úp cốc. Quan sát ngọn lửa, sau đó đọc mực nước khi khí trong cốc đã nguội.','Tap the scene to cover the candle. Watch the flame, then read the water level after the gas has cooled.']],[['Hơi nước','Water vapour'],moisture,['Thêm đá vào ống A và so sánh mặt ngoài hai ống. Thử lại khi không khí xung quanh khô hoàn toàn.','Add ice to A and compare the outside of the tubes. Try again with completely dry air.']]],
 values=>{
  if(values.length===1)return '';
  const [mode,humid]=values;
  if(mode===1)return '<td>'+T('Úp cốc lên nến','Covered candle')+'</td><td>'+T('Nến tắt. Mực nước dâng khoảng 1/5 trong mô hình.','Flame out. The model shows a rise of about 1/5.')+'</td>';
  return '<td>'+T('Ống A có đá','Ice in A')+' · '+(humid?T('Không khí ẩm','Humid air'):T('Không khí khô','Dry air'))+'</td><td>'+(humid?T('Giọt nước ở ngoài ống A. Ống B khô.','Drops outside A. B stays dry.'):T('Cả hai ống đều khô bên ngoài.','Both tubes stay dry outside.'))+'</td>'
 });
// The bulb exchanges heat with a large bath, starting at its last temperature.
// The 8 s model time constant matches the lesson's existing quiz probes.
const centers=[124,380,636],cupName=i=>'ABC'[i],deg=n=>num(n)+' °C';
const response=(u,start,t)=>u+(start-u)*Math.exp(-t/8);
const initialTherm=()=>({temps:[0,45,80],cup:1,start:25,t:0,dipped:false,run:false,quiz:false,checked:false,guess:'',slow:false});
function thermometerArtwork(){
 const glassware=many(3,i=>`<g class="jr-beaker jr-hit" transform="translate(${centers[i]} 0)" data-jr="cup${i}" role="button" tabindex="0">
 <rect class="jr-select" x="-115" y="286" width="230" height="211" rx="24" fill="#fff" fill-opacity=".1" stroke="transparent" stroke-width="3"/>
 <ellipse cy="440" rx="104" ry="11" fill="#17559e" opacity=".13"/>
 <g class="jr-steam" stroke="#72a1b7" stroke-width="5" opacity=".62" fill="none" stroke-linecap="round">
 ${many(3,j=>`<path class="jr-vapour" d="M${j*51-54} 327q12 -17 0 -34t0 -33" style="animation-delay:-${j*.65}s"/>`)}</g>
 <path d="M-106 306L-94 318V415Q-94 439 -70 439H70Q94 439 94 415V311" stroke="#2d709c" stroke-width="5" fill="url(#jr-glass)"/>
 <path d="M-91 341H91V414Q91 436 69 436H-69Q-91 436 -91 414Z" fill="url(#jr-pool)"/>
 <ellipse class="jr-surface" cy="341" rx="91" ry="7" fill="#a1eaff" stroke="#40b9ea" stroke-width="2.5"/>
 <g class="jr-float"><use href="#jr-cube" transform="translate(-54 346) rotate(-25)"/><use href="#jr-cube" transform="translate(49 349) rotate(17)"/></g>
 <path d="M-77 329V407q0 14 12 14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".76"/>
 <path d="M-106 306Q-6 296 99 306" fill="none" stroke="#4381ad" stroke-width="5" stroke-linecap="round"/>
 ${many(5,j=>`<path d="M93 ${332+j*19}h-${j%2?15:27}" stroke="#286f9c" stroke-width="3"/>`)}
 ${label(0,481,'',28,'#145695','class="jr-cup-label"')}
 </g>`);
 const title=T('Kéo nhiệt kế hoặc chọn cốc A, B, C','Drag the thermometer or choose cup A, B or C');
 return svg('0 0 760 506',title,`${glass}
 <defs><linearGradient id="jr-fluid"><stop stop-color="#c2133c"/><stop offset=".4" stop-color="#ff5966"/><stop offset="1" stop-color="#cb163f"/></linearGradient>
 <radialGradient id="jr-bulb" cx=".37" cy=".24" r=".78"><stop stop-color="#ff9f9f"/><stop offset=".55" stop-color="#f83452"/><stop offset="1" stop-color="#b61239"/></radialGradient></defs>
 ${glassware}
 <g id="jr-loupe">
 <rect width="196" height="265" rx="20" y="6" fill="#fff" stroke="#b4d5ee" stroke-width="2"/>
 ${label(98,34,T('Phóng to','Close-up'),23,'#32618c')}
 <rect x="38" y="43" width="29" height="216" rx="12" fill="#edf4f9" stroke="#a0c6dc" stroke-width="2"/>
 <rect id="jr-detail-fluid" x="44" y="159" width="17" height="95" fill="url(#jr-fluid)" rx="3"/>
 ${many(11,i=>`<path d="M70 ${241-i*18}h${i%5?19:33}" stroke="#336380" stroke-width="${i%5?2:3}"/>${i%5?'':label(142,249-i*18,'',24,'#214769','class="jr-detail-value"')}`)}
 <path id="jr-detail-tip" d="M34 0l-21 -8v16Z" fill="#e53857"/>
 </g>
 <g id="jr-probe" data-jr="tube">
 <g stroke="#2a608a" stroke-width="3">
 <rect x="-16" y="-262" width="32" height="259" rx="16" fill="#fff"/>
 <rect x="-8" y="-235" width="16" height="231" rx="8" stroke="#d1e4ee" fill="#ebf4fa" stroke-width="1.7"/>
 </g>
 <rect x="-21" y="-266" width="42" height="22" rx="9" fill="#175bb1"/>
 <path d="M-10 -259H10M-10 -252H10" stroke="#a3d9ff" stroke-width="3" stroke-linecap="round"/>
 <rect id="jr-liquid" x="-6.5" width="13" rx="4" fill="url(#jr-fluid)"/>
 <circle r="18" fill="url(#jr-bulb)" stroke="#972240" stroke-width="2.3"/>
 ${label(56,-243,'°C',23)}
 ${many(101,i=>`<path d="M16 ${-30-i*2}h${i%10===0?16:i%5===0?11:5}" stroke="#133f65" stroke-width="${i%10===0?2.5:1}"/>${i%20?'':label(60,-23-i*2,i,21,'#123c62','paint-order="stroke" stroke="#eef8ff" stroke-width="4"')}`)}
 <rect x="-45" y="-271" width="101" height="300" rx="27" fill="transparent" pointer-events="all"/>
 </g>`)
}
function thermometer(ctx){
 const {state,root,ui,grid,store,board,record,why,find,all,key,wake}=ctx;
 const s=state.temp??=initialTherm();
 const name=i=>T('Cốc ','Cup ')+cupName(i);
 root.innerHTML=titleBar(T('Mỗi vạch nhỏ ứng với 1 °C','Smallest division · 1 °C'))+thermometerArtwork()+
 `<div class="jr-thermal-status" role="status"></div>`;
 board.innerHTML=metric(T('Nhiệt kế','Reading'),'','jr-reading')+metric(T('Thời gian','Time'),'','jr-elapsed')+metric(T('Chênh lệch','Difference'),'','jr-delta');
 ui.innerHTML=`<div class="jr-pair">${btn('view',T('Quan sát','Observe'))+btn('quiz',T('Tự đọc','Read it yourself'))}</div>
 <div id="jr-bath">${slider('water','',0,100,1,45,'°C')}</div>
 <div id="jr-practice" hidden>
 <label for="jr-answer">${T('Khi cột đỏ đứng yên, em đọc được bao nhiêu độ?','When the red column settles, what is the reading?')}</label>
 <div class="jr-input"><input id="jr-answer" inputmode="numeric" type="text" maxlength="3" placeholder="?" autocomplete="off"> °C ${btn('check',T('Kiểm tra','Check'))}</div>
 <div id="jr-reply" role="status"></div>${btn('next',T('Đổi mẫu nước','New sample'),'jr-small')}
 </div>
 <div class="jr-pair">${btn('measure','','jr-main')+btn('finish',T('Xem ngay','Skip to end'))}</div>
 <div class="jr-scale">${slider('time',T('Thời gian mô phỏng','Model time'),0,60,1,0,'s')}
 <div class="jr-pair">${btn('slow',T('Tốc độ 1×','Speed 1×'),'jr-small')+btn('fast',T('Tua nhanh 8×','Speed 8×'),'jr-small')}</div></div>
 <div class="jr-note" id="jr-tip"></div>`;
 const drawing=find('.jr-drawing'),probe=find('#jr-probe'),liquid=find('#jr-liquid'),loupe=find('#jr-loupe');
 const detail=find('#jr-detail-fluid'),tip=find('#jr-detail-tip'),labels=all('.jr-detail-value');
 const cups=all('.jr-beaker'),water=find('#jr-water'),time=find('#jr-time'),answer=find('#jr-answer'),reply=find('#jr-reply');
 const elapsed=find('#jr-elapsed'),clock=find('#jr-time-out'),reading=find('#jr-reading'),delta=find('#jr-delta'),status=find('.jr-thermal-status');
 let drag=null,trip=null,blockClick=false,lastPhase='',position={x:centers[s.cup],y:s.dipped?399:274};
 const target=()=>s.temps[s.cup],temp=()=>response(target(),s.start,s.t);
 const stable=()=>s.dipped&&Math.abs(temp()-target())<.5&&!trip&&!drag;
 const phase=()=>drag?'drag':trip?'trip':!s.dipped?'ready':stable()?'done':!s.run?'pause':target()>s.start?'up':'down';
 function at(x,y){
  position={x,y};move(probe,x,y);move(loupe,x>505||(x>245&&s.temps[0]<s.temps[2])?21:542,0);loupe.setAttribute('visibility',drag?'hidden':'visible')
 }
 function highlight(i){cups.forEach((el,k)=>el.classList.toggle('jr-selected',k===i))}
 function updateControls(){
  key('view').setAttribute('aria-pressed',!s.quiz);key('quiz').setAttribute('aria-pressed',s.quiz);
  key('slow').setAttribute('aria-pressed',s.slow);key('fast').setAttribute('aria-pressed',!s.slow);
  find('#jr-bath').hidden=s.quiz;find('#jr-practice').hidden=!s.quiz;
  water.value=target();find('label[for="jr-water"]').textContent=T('Nhiệt độ nước · ','Water temperature · ')+name(s.cup);
  find('#jr-water-out').textContent=deg(target());
  answer.value=s.guess;
  reply.textContent=s.checked?T('Đúng rồi! ','Correct! ')+deg(target()):'';
  cups.forEach((el,i)=>{
   const v=s.temps[i],shown=!s.quiz||i===s.cup&&s.checked;
   const text=cupName(i)+' · '+(shown?deg(v):'? °C');
   el.setAttribute('aria-label',name(i)+(shown?' '+deg(v):''));el.setAttribute('aria-pressed',s.cup===i);
   $('.jr-cup-label',el).textContent=text;
   $('.jr-steam',el).style.display=v>=60?'':'none';$('.jr-float',el).style.display=v===0?'':'none';
  });
  highlight(s.cup);lastPhase='';paint()
 }
 function caption(code){
  const a=name(s.cup),hot=s.start<target();
  status.textContent={
   ready:T('Bấm vào cốc hoặc kéo nhiệt kế để đo','Tap a cup or drag the thermometer to measure'),
   drag:T('Thả nhiệt kế vào cốc em chọn','Drop the thermometer into a cup'),
   trip:T('Đang nhúng nhiệt kế…','Dipping the thermometer…'),
   pause:T('Đã tạm dừng','Paused'),up:a+T(' · Cột đỏ đang dâng ↑',' · Rising ↑'),down:a+T(' · Cột đỏ đang hạ ↓',' · Falling ↓'),
   done:a+T(' · Đã ổn định',' · Stable')
  }[code];
  status.classList.toggle('jr-ok',code==='done');
  const obs=code==='ready'||code==='trip'||code==='drag';
  find('#jr-tip').textContent=obs?T('Bầu nhiệt kế cần ngập trong nước và cách đáy, thành cốc.','Keep the bulb submerged and clear of the base and sides.'):code==='done'?
   T('Đặt mắt ngang đầu cột đỏ. Đọc số chỉ khi bầu vẫn ngập trong nước.','Look straight at the top of the red column. Read while the bulb is still in the water.'):
   hot?T('Chất lỏng trong nhiệt kế nóng lên, nở ra và dâng trong ống.','The thermometer liquid warms, expands and rises.'):T('Chất lỏng trong nhiệt kế lạnh đi, co lại và hạ xuống.','The thermometer liquid cools, contracts and falls.');
  const how=['Nhiệt kế ban đầu ở 25 °C. Thử đo nước ấm, sau đó chuyển sang cốc nước lạnh. Vì sao cùng một cột đỏ lại đổi chiều chuyển động?','The thermometer starts at 25 °C. Try warm water, then switch to cold water. Why does the red column change direction?'];
  const heat=['Nước truyền nhiệt cho bầu nhiệt kế. Chất lỏng trong ống nở ra nên cột đỏ dâng lên.','The water transfers heat to the bulb. The liquid inside expands and the red column rises.'];
  const cold=['Bầu nhiệt kế truyền nhiệt cho nước lạnh hơn. Chất lỏng trong ống co lại nên cột đỏ hạ xuống.','The bulb transfers heat to the cooler water. The liquid contracts and the red column falls.'];
  why.innerHTML=dual(obs?how:Math.abs(target()-s.start)<.001?['Nước và nhiệt kế đã cùng nhiệt độ nên cột đỏ đứng yên.','The thermometer and water are already at the same temperature, so the column stays still.']:hot?heat:cold)+
    (obs?'':'<div class="jr-detail">'+dual(['Chờ số chỉ ổn định để đọc đến vạch gần nhất. Mỗi khoảng giữa hai vạch liền nhau ứng với 1 °C.','Wait for a steady reading, then read the nearest mark. Adjacent marks are 1 °C apart.'])+'</div>');
 }
 function paint(){
  const v=clamp(temp(),0,100),read=Math.round(v),masked=s.quiz&&!s.checked;
  // Zoom is the same continuous column shown on the full 0–100 °C scale.
  const base=clamp(Math.floor((v-2.5)/5)*5,0,90),y=241-(v-base)*18;
  labels.forEach((el,i)=>set(el,base+5*i));detail.setAttribute('y',y);detail.setAttribute('height',254-y);move(tip,0,y);
  liquid.setAttribute('y',-30-2*v);liquid.setAttribute('height',30+2*v);
  set(reading,masked?'? °C':deg(read));set(delta,masked?'—':deg(Math.abs(read-target())));
  set(elapsed,num(Math.floor(s.t))+' s');set(clock,num(Math.floor(s.t))+' s');time.value=Math.floor(s.t);
  const code=phase();
  if(lastPhase!==code){caption(code);lastPhase=code}
  const busy=!!(trip||drag);
  key('check').disabled=!stable()||s.checked;answer.disabled=s.checked;
  key('measure').disabled=busy;key('finish').disabled=!!drag||s.t>=60;
  set(key('measure'),!s.dipped?T('▶  Đo ngay','▶  Measure'):s.run?T('Ⅱ  Tạm dừng','Ⅱ  Pause'):s.t>=60?T('↻  Đo lại','↻  Repeat'):T('▶  Tiếp tục','▶  Resume'));
  record.disabled=busy||!s.dipped||masked;
  store.values=[target(),Math.floor(s.t)]
 }
 function clearGuess(){s.checked=false;s.guess='';answer.value=reply.textContent=''}
 function dip(i,mode='switch'){
  const previous=temp(),from=position;
  if(mode!=='repeat')s.start=mode==='fresh'?25:previous;
  s.cup=i;s.t=0;s.dipped=true;s.run=true;clearGuess();
  trip=reduced()?null:{from,to:centers[i],p:0};if(!trip)at(centers[i],399);
  updateControls();wake()
 }
 function seek(v){
  if(s.quiz&&s.checked)clearGuess();
  trip=null;s.dipped=true;s.run=false;s.t=v;at(centers[s.cup],399);updateControls()
 }
 time.oninput=()=>seek(+time.value);
 water.oninput=()=>{
  const current=temp();s.temps[s.cup]=+water.value;s.start=current;s.t=0;
  if(!s.dipped)dip(s.cup,'fresh');else{s.run=true;updateControls();wake()}
 };
 answer.oninput=()=>{s.guess=answer.value;reply.textContent=''};
 answer.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();key('check').click()}};
 function click(k,e){
  if(k==='tube'){if(!blockClick)dip(s.cup,s.dipped?'repeat':'switch');return}
  if(k.startsWith('cup')){const i=+k.slice(3);dip(i,s.dipped&&i===s.cup?'repeat':'switch');return}
  if(k==='measure'){
   if(!s.dipped||s.t>=60)dip(s.cup,s.t>=60?'repeat':'switch');
   else{s.run=!s.run;paint();wake()}
  }else if(k==='finish')seek(60);
  else if(k==='slow'||k==='fast'){s.slow=k==='slow';updateControls()}
  else if(k==='quiz'||k==='view'){
   if((k==='quiz')===s.quiz)return;
   const prev=s.quiz?null:s.temps.slice();
   Object.assign(s,initialTherm(),{quiz:k==='quiz',normal:prev,temps:prev?[6+Math.floor(Math.random()*12),31+Math.floor(Math.random()*21),63+Math.floor(Math.random()*30)]:s.normal||[0,45,80]});
   trip=null;at(380,274);if(s.quiz)dip(1,'fresh');else updateControls()
  }else if(k==='next'){
   s.temps[s.cup]=(target()+11+Math.floor(Math.random()*68))%96+2;dip(s.cup,'fresh')
  }else if(k==='check'&&stable()){
   if(/^\d{1,3}$/.test(answer.value.trim())&&+answer.value===target()){s.checked=true;updateControls()}
   else reply.textContent=T('Đếm từ vạch có số gần nhất đến đầu cột đỏ. Mỗi vạch cách nhau 1 °C.','Count from the closest labelled mark to the top of the red column, 1 °C per step.')
  }
 }
 function point(e){
  const p=drawing.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(drawing.getScreenCTM().inverse())
 }
 probe.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  e.preventDefault();const p=point(e);trip=null;
  drag={dx:p.x-position.x,dy:p.y-position.y,from:p,idx:s.cup,id:e.pointerId,moved:false};
  probe.setPointerCapture(e.pointerId);probe.classList.add('jr-move');paint()
 };
 probe.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const p=point(e),x=clamp(p.x-drag.dx,60,680),y=clamp(p.y-drag.dy,274,406);
  if(!drag.moved&&Math.hypot(p.x-drag.from.x,p.y-drag.from.y)<5)return;
  drag.moved=true;drag.idx=clamp(Math.round((x-centers[0])/256),0,2);
  // Lift clear of the rim when moving laterally between the cups.
  const offset=Math.abs(x-centers[drag.idx]);
  at(x,274+(y-274)*smooth((80-offset)/36));highlight(drag.idx);paint()
 };
 function release(e,cancelled){
  if(!drag||e.pointerId!==drag.id)return;
  const d=drag;drag=null;probe.classList.remove('jr-move');
  if(probe.hasPointerCapture(e.pointerId))probe.releasePointerCapture(e.pointerId);
  if(cancelled){at(centers[s.cup],s.dipped?399:274);highlight(s.cup);paint();wake();return}
  blockClick=true;setTimeout(()=>blockClick=false,350);
  if(!d.moved&&s.dipped){at(centers[s.cup],399);s.run=!s.run&&s.t<60;paint();wake()}
  else dip(d.idx)
 }
 probe.onpointerup=e=>release(e,false);probe.onpointercancel=e=>release(e,true);
 probe.onlostpointercapture=e=>release(e,true);
 at(position.x,position.y);updateControls();
 return {
  click,sample:()=>[target(),Math.floor(s.t),Math.round(s.start),Math.round(temp()),s.cup],
  tick(dt){
   if(drag)return false;
   if(trip){
    const {from,to}=trip,near=Math.abs(from.x-to)<60;
    const p=trip.p=clamp(trip.p+dt/(near ? .4 : .81));
    if(near)at(from.x+(to-from.x)*smooth(p),from.y+(399-from.y)*smooth(p));
    else at(from.x+(to-from.x)*smooth((p-.23)/.5),from.y+(274-from.y)*smooth(p/.25)+125*smooth((p-.75)/.25));
    if(p===1)trip=null
   }else if(s.run){
    s.t=Math.min(60,s.t+dt*(s.slow?1:8));if(s.t===60)s.run=false
   }
   paint();return !!trip||s.run
  }
 }
}
install('6-8',['Đo nhiệt độ của nước','Measuring water temperature'],
 ['Kéo nhiệt kế vào cốc hoặc bấm vào cốc để đo. Chuyển từ nước nóng sang nước lạnh và quan sát cột đỏ.','Drag the thermometer into a cup or tap a cup to measure. Move from hot water to cold water and watch the red column.'],
 [[null,thermometer]],v=>{
  if(v.length===2)return '';
  const [water,seconds,start,value,i]=v;
  return `<td>${T('Cốc','Cup')} ${esc(cupName(i))} · ${deg(water)}<br>${T('Ban đầu','Start')} · ${deg(start)}<br>${num(seconds)} s</td><td>${T('Nhiệt kế','Thermometer')} · <b>${deg(value)}</b><br>${T('Chênh lệch','Difference')} · ${deg(Math.abs(water-value))}</td>`
 });
})();
