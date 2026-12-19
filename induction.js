// Grade 9, lesson 14. Keep the three motion / pole / speed inputs used by quizzes and saved trials.
(()=>{
 'use strict';
 const id='9-14', lab=labs[id], lo=218, hi=428, start=278;
 const limit=x=>Math.min(hi,Math.max(lo,x));
 const range=x=>Math.round(100*(x-lo)/(hi-lo));
 const motion=(k,side,tier)=>(1-k)*(side?-1:1)*tier;
 const tierFor=v=>v<115?1:v<315?2:3;
 lab.controls[0][2]=1;
 lab.task=['Kéo thanh nam châm về phía cuộn dây rồi kéo ra xa. Giữ yên, đổi cực và thử lại.',
           'Drag the bar magnet towards the coil, then pull it away. Hold it still, switch poles and try again.'];
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 // Symmetric schematic field lines. Each half is a cubic Bézier curve.
 // Arrows follow the actual curve tangent. Reflect the assembly when S faces the coil.
 function field(){
  return [[55,25,86,30,65,51],[68,18,130,29,114,78],[74,10,178,18,187,107],[76,4,240,10,247,136]].map(([a,b,c,d,e,h],i)=>{
   const arrow=(t,mirror=false)=>{
    const u=1-t,x=u*u*u*a+3*u*u*t*c+3*u*t*t*e,y=-u*u*u*b-3*u*u*t*d-(3*u*t*t+t*t*t)*h;
    const vx=u*u*(c-a)+2*u*t*(e-c)-t*t*e,vy=u*u*(b-d)+2*u*t*(d-h);
    return `<path transform="translate(${(mirror?-x:x).toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(mirror?-vy:vy,vx)*180/Math.PI).toFixed(1)})" d="M-9 -6 L9 0 L-9 6 L-6 0Z" fill="#007872"/>`
   };
   const line=`<path d="M${a} -${b} C${c} -${d} ${e} -${h} 0 -${h} S-${c} -${d} -${a} -${b}" fill="none" stroke="#138783" stroke-width="2.7"/>`+
    arrow(1)+(i>=2?arrow(.34)+arrow(.34,true):'');
   return line+`<g transform="scale(1 -1)">${line}</g>`
  }).join('')
 }
 // The field does not disappear in the coil when the magnet is pulled away.
 const axis='<path d="M-700 0H700" stroke="#138783" stroke-width="2.4"/>'+[-529,-421,-313,-205,-104,104,205,313,421,529].map(x=>`<path transform="translate(${x} 0)" d="M-9 -5 L7 0 L-9 5 L-6 0Z" fill="#007872"/>`).join('');
 const flux=field()+axis;
 function drawing(key,x,side,lines,k,level){
  const gray='#193b5b', dir=side?-1:1, moving=motion(k,side,level);
  const turn=(front)=>series(13,i=>`<path d="M${470+15*i} 91 a16 67 0 0 ${front?1:0} 6 134" fill="none" stroke="${front?'url(#'+key+'-cu)':'#975025'}" stroke-width="${front?8:6}" stroke-linecap="round"/>`);
  const poles=(east,north)=>{
   const dx=east?0:-80;
   return `<rect x="${dx}" y="-35" width="80" height="70" rx="4" fill="url(#${key}-${north?'north':'south'})"/><text x="${dx+40}" y="12" fill="#fff" font-size="36" font-weight="800">${north?'N':'S'}</text>`
  };
  const stroke=(_id,arr,vert)=>`<linearGradient id="${key}-${_id}" x1="0" x2="${vert?0:1}" y1="0" y2="${vert?1:0}">${arr.map((z,i)=>`<stop offset="${i/(arr.length-1)}" stop-color="${z}"/>`).join('')}</linearGradient>`;
  return `<svg class="ind-scene" viewBox="0 0 760 454" role="group" aria-label="${txt(lab.title)}" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle">
  <defs><clipPath id="${key}-extent"><rect x="20" y="0" width="695" height="305"/></clipPath>${stroke('cu',['#ad4a13','#ef9540','#ffc97e','#de772a','#a0440e'])}
  ${stroke('south',['#539fea','#2070c7','#1858a5'],true)}${stroke('north',['#ff7986','#de3e57','#b91f40'],true)}</defs>
  <path d="M471 91 H402 Q389 91 389 105 V344 Q389 356 402 356 H429 M655 92 H713 Q729 92 729 108 V340 Q729 356 713 356 H691" fill="none" stroke="${gray}" stroke-width="5" stroke-linejoin="round"/>
  <text x="593" y="21" font-size="23" font-weight="600" fill="${gray}">${T('Cuộn dây','Coil')}</text>
  <path d="M20 158 H715" fill="none" stroke="#a7bfd4" stroke-dasharray="6 9" stroke-width="2"/>
  <g>${turn(false)}</g>
  <g clip-path="url(#${key}-extent)"><g class="ind-field" transform="translate(${x} 158) scale(${dir} 1)" visibility="${lines?'visible':'hidden'}" pointer-events="none">${flux}</g></g>
  <g class="ind-magnet" role="slider" aria-label="${T('Vị trí nam châm','Magnet position')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${range(x)}" aria-orientation="horizontal" tabindex="0" transform="translate(${x} 158)">
   <rect x="-91" y="-53" width="182" height="106" rx="12" fill="transparent" class="ind-hit"/>
   <rect x="-80" y="-30" width="160" height="70" rx="6" fill="#183a5a" opacity=".16"/>
   ${poles(false,side===1)}${poles(true,side===0)}
   <path d="M-75 -31H75" stroke="white" stroke-opacity=".34" stroke-width="3"/>
   <g class="ind-through" transform="scale(${dir} 1)" visibility="${lines?'visible':'hidden'}">
    <path d="M-17 0H17M8 -7L17 0L8 7" stroke="#fff" stroke-width="3.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   </g>
  </g>
  <g pointer-events="none">${turn(true)}</g>
  <g fill="${gray}" font-weight="600">
   <rect x="423" y="260" width="277" height="183" rx="21" fill="#c9dae8"/>
   <rect x="423" y="254" width="277" height="183" rx="21" fill="#fff" stroke="${gray}" stroke-width="4"/>
   <path d="M471 329 A121 121 0 0 1 652 329" stroke="#d7e4ef" stroke-width="9" stroke-linecap="round" fill="none"/>
   ${series(13,i=>`<path d="M0 -${i%2?110:101} V-122" transform="translate(561 409) rotate(${(i-6)*8})" stroke="${i===6?gray:'#4a6780'}" stroke-width="${i%2?2:4}" stroke-linecap="round"/>`)}
   <text x="561" y="281" font-size="24">0</text><text x="465" y="363" font-size="29">−</text><text x="658" y="363" font-size="29">+</text>
   <g transform="translate(561 409)"><g class="ind-pointer" style="transform:rotate(${moving*16}deg)"><path d="M-3 0L-2 -102L-8 -101L0 -121L8 -101L2 -102L3 0Z" fill="#ce254d"/></g><circle r="10" fill="${gray}"/></g>
   <text x="185" y="332" font-size="25" fill="#194e79" class="ind-motion">${k===1?T('Kéo nam châm','Drag the magnet'):txt(lab.controls[0][1][k])}</text>
   <path d="M55 365 H315 M65 355L55 365L65 375M305 355L315 365L305 375" stroke="#467dab" stroke-width="4" stroke-linecap="round" fill="none"/>
   <circle class="ind-dot" cx="${75+220*range(x)/100}" cy="365" r="10" stroke="white" stroke-width="3" fill="#1766ca"/>
   <text x="185" y="419" font-size="23">${T('Điện kế','Galvanometer')}  ·  <tspan class="ind-direction" fill="#095fa6">${txt(lab.compute(k,side,level).read[0][1])}</tspan></text>
  </g></svg>`
 }
 // The graded tasks read the same 0–3 qualitative scale. The speed control sets
 // the automatic demonstration only. A direct drag uses the pointer's speed.
 const note=(k)=>k===1?['Nam châm đứng yên so với cuộn dây. Từ trường vẫn tồn tại nhưng từ thông qua cuộn dây không đổi nên kim chỉ 0.',
 'The magnet is at rest relative to the coil. The magnetic field is still present, but the flux through the coil is constant, so the needle reads zero.']:
 ['Từ thông qua cuộn dây kín thay đổi làm xuất hiện dòng điện cảm ứng. Đổi chiều chuyển động hoặc đổi cực rồi lặp lại cùng chuyển động, kim lệch về phía ngược lại.',
 'A change in magnetic flux through the closed coil induces a current. Reverse the motion, or switch poles and repeat the same motion, and the needle deflects the other way.'];
 function mount(s){
  const root=$('#lab'), panel=root.closest('.expPanel'), dialog=$('#modal');
  const slider=$('input[data-lab="2"]',panel);
  const demoSpeed=()=>{s.values[2]=Number(slider.value);$('#out2',panel).textContent=slider.value};
  demoSpeed();
  if(root.induction)return;
  if(active)active.destroy();
  s.values[0]=1;
  s.x??=start;s.lines??=true;
  const host=new AbortController(), cleanup={signal:host.signal};
  let drag=null,frame=0,idle=0,currentK=1,currentV=0,peak=0,previous=null,modalScene=null;
  panel.classList.add('ind-lab');
  $('#lbl0',panel).textContent=T('Chạy mẫu','Demonstration');
  $('#lbl2',panel).textContent=T('Tốc độ chạy mẫu','Demo speed');
  const toggle=document.createElement('label');
  toggle.className='ind-option';
  toggle.innerHTML=`<input type="checkbox" ${s.lines?'checked':''}><span>${T('Hiện đường sức từ','Show magnetic field lines')}</span>`;
  $('.knobs .actions',panel).before(toggle);
  const desc=document.createElement('div');desc.className='ind-caption';
  desc.innerHTML=dual(['Đường sức từ đi từ N đến S ở ngoài nam châm và từ S đến N ở bên trong. Độ lệch được minh họa theo ba mức tốc độ, với chiều phụ thuộc cách mắc điện kế.',
   'Field lines run from N to S outside the magnet and from S to N inside it. The model uses three speed levels. The needle direction depends on how the meter is connected.']);
  $('.labFinding',panel).append(desc);
  const history=document.createElement('div');
  history.className='ind-recent';history.setAttribute('aria-live','polite');
  toggle.after(history);
  const record=$('[data-act="record"]',panel);
  const saveLabel=record.innerHTML;
  const readout=$('#instruments',panel),why=$('#labWhy',panel);
  const sceneHTML=(key)=>drawing(key,s.x,s.values[1],s.lines,currentK,currentV);
  root.innerHTML=sceneHTML('indMain');
  let svg=$('.ind-scene',root);
  const boards=()=>modalScene?[svg,modalScene]:[svg];
  function historyText(){
   record.innerHTML=s.last?ico('practice',18)+T('Ghi lần kéo','Save motion'):saveLabel;
   history.hidden=!s.last;
   if(!s.last){history.textContent='';return}
   const [k,side,v]=s.last,n=txt(lab.compute(k,side,v).read[0][1]);
   history.innerHTML=`<b>${T('Lần vừa rồi','Last motion')}</b> · ${txt(lab.controls[0][1][k])} · ${side?'S':'N'}<br>${T('Độ lệch lớn nhất','Peak deflection')} · <strong>${n} (${v}/3)</strong>`
  }
  function paint(k,tier){
   const side=s.values[1],reading=motion(k,side,tier);
   const change=currentK!==k||tier!==currentV||previous!==side;
   currentK=s.values[0]=k;currentV=tier;previous=side;
   for(const scene of boards()){
    const m=$('.ind-magnet',scene);
    m.setAttribute('transform',`translate(${s.x} 158)`);
    m.setAttribute('aria-valuenow',range(s.x));
    $('.ind-field',scene).setAttribute('transform',`translate(${s.x} 158) scale(${side?-1:1} 1)`);
    $('.ind-dot',scene).setAttribute('cx',75+220*range(s.x)/100);
    if(!change)continue;
    $('.ind-pointer',scene).style.transform=`rotate(${16*reading}deg)`;
    $('.ind-motion',scene).textContent=k===1?T('Kéo nam châm','Drag the magnet'):txt(lab.controls[0][1][k]);
    $('.ind-direction',scene).textContent=txt(lab.compute(k,side,tier).read[0][1])
   }
   if(!change)return;
   for(const b of $$('[data-act="switchLab"]',panel)){
    const [i,j]=b.dataset.value.split('-').map(Number);b.setAttribute('aria-pressed',String(s.values[i]===j))
   }
   const readings=lab.compute(k,side,tier||1).read;
   readout.innerHTML=readings.map(([title,value])=>`<div><span>${txt(title)}</span><strong>${dataVal(value)}</strong></div>`).join('');
   why.innerHTML=dual(note(k))
  }
  function rest(){
   clearTimeout(idle);cancelAnimationFrame(frame);frame=0;
   if(peak){s.last=[currentK,s.values[1],peak];peak=0;historyText()}
   paint(1,0)
  }
  function release(){
   const p=drag;drag=null;
   if(p){
    p.handle.classList.remove('grabbing');
    if(p.handle.hasPointerCapture(p.id))p.handle.releasePointerCapture(p.id)
   }
   rest()
  }
  function step(x,tier){
   x=limit(x);
   if(Math.abs(x-s.x)<.04)return;
   const k=x>s.x?0:2;
   if(k!==currentK)peak=0;
   peak=Math.max(tier,peak);
   s.x=x;paint(k,tier)
  }
  const pauseSoon=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(drag)drag.speed=0;rest()},125)};
  function wire(scene){
   const handle=$('.ind-magnet',scene);
   const pos=e=>{
    const mat=scene.getScreenCTM();
    if(!mat)return s.x;
    return new DOMPoint(e.clientX,e.clientY).matrixTransform(mat.inverse()).x
   };
   handle.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag||!e.isPrimary)return;
    e.preventDefault();rest();handle.focus({preventScroll:true});
    handle.setPointerCapture(e.pointerId);
    const p=pos(e);
    drag={handle,id:e.pointerId,offset:p-s.x,ts:e.timeStamp,speed:0};
    handle.classList.add('grabbing')
   },cleanup);
   handle.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dt=Math.max(5,Math.min(65,e.timeStamp-drag.ts));
    const x=limit(pos(e)-drag.offset),delta=x-s.x;
    if(Math.abs(delta)<.04)return;
    const v=Math.abs(delta)*1000/dt;
    drag.speed=drag.speed && ((delta>0)===(currentK===0)) ? .58*drag.speed+.42*v : v;
    drag.ts=e.timeStamp;step(x,tierFor(drag.speed));pauseSoon()
   },cleanup);
   for(const kind of ['pointerup','lostpointercapture','pointercancel']){
    handle.addEventListener(kind,e=>{if(drag?.id===e.pointerId)release()},cleanup)
   }
   handle.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||drag)return;
    e.preventDefault();e.stopPropagation();
    if(frame)rest();
    const sign=e.key==='ArrowRight'?1:-1;
    const v=e.shiftKey?3:1;
    step(e.key==='Home'?lo:e.key==='End'?hi:s.x+sign*v*6,v);
    pauseSoon()
   },cleanup)
  }
  function demo(k){
   release();
   if(k===1){s.last=null;historyText();return}
   const dest=k===0?hi:lo;
   if(Math.abs(dest-s.x)<.05){
    notice(k===0?T('Kéo nam châm ra xa trước.','First pull the magnet away.'):T('Đưa nam châm lại gần trước.','First move the magnet closer.'));
    return
   }
   let prev=performance.now();
   const animate=now=>{
    if(!root.isConnected)return destroy();
    const d=Math.min(48,Math.max(0,now-prev));prev=now;
    const tier=s.values[2],distance=d*[0,.072,.155,.33][tier];
    step(s.x+(k===0?distance:-distance),tier);
    if(Math.abs(s.x-dest)<.05)rest();else frame=requestAnimationFrame(animate)
   };
   frame=requestAnimationFrame(animate)
  }
  function action(a,v){
   if(a==='labReset'){
    release();s.x=start;s.lines=true;s.last=null;s.values=defaults(lab.controls);
    render();return true
   }
   if(a==='switchLab'){
    const [i,j]=v.split('-').map(Number);
    if(i===0)demo(j);
    if(i===1&&s.values[1]!==j){
     release();s.values[1]=j;s.last=null;
     // Keep the same magnet position while swapping the facing pole.
     root.innerHTML=sceneHTML('indMain');svg=$('.ind-scene',root);wire(svg);paint(1,0);historyText()
    }
    return true
   }
   if(a==='labBig'){
    release();modal(sceneHTML('indZoom'),'zoom fullscreenDiagram ind-large');
    modalScene=$('.ind-scene',dialog);wire(modalScene);return true
   }
   if(a==='record'&&currentK!==1)release();
   return false
  }
  function destroy(){
   if(active?.root!==root)return;
   release();host.abort();active=null
  }
  toggle.querySelector('input').addEventListener('change',e=>{
   s.lines=e.target.checked;
   for(const el of $$('.ind-field,.ind-through',root))el.setAttribute('visibility',s.lines?'visible':'hidden')
  },cleanup);
  dialog.addEventListener('close',()=>{if(modalScene){release();modalScene=null}},cleanup);
  window.addEventListener('blur',release,cleanup);
  window.addEventListener('pagehide',release,cleanup);
  window.addEventListener('hashchange',()=>{if(!root.isConnected)destroy()},cleanup);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)release()},cleanup);
  root.induction=true;active={root,action,destroy};
  wire(svg);paint(1,0);historyText()
 }
 let active=null;
 lab.interactive={
  mount,
  action:(a,v)=>active&&active.root.isConnected&&active.action(a,v),
  sample:s=>s.last||s.values
 };
})();
