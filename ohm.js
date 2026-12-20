// Grade 9, lesson 11. Ideal DC source, switch, ammeter and voltmeter.
(()=>{
 'use strict';
 const id='9-11';
 const title=['Điện trở và dòng điện','Resistance and current'];
 const task=[
  'Bấm khóa K để đóng hoặc mở mạch. Kéo ngang, bấm vào số hoặc dùng nút − và + ngay trên điện trở và nguồn điện.',
  'Click switch K to open or close the circuit. Drag a value, click to type, or use − and + on the resistor and the power supply.'
 ];
 const controls=[
  [['Điện áp nguồn U','Supply voltage U'],0,6,.5,3,'V'],
  [['Điện trở R','Resistance R'],10,50,1,15,'Ω'],
  [['Khóa K','Switch K'],[['Mở','Open'],['Đóng','Closed']],1]
 ];
 const round=(i,x)=>{
  const [,lo,hi,step]=controls[i];
  return Math.min(hi,Math.max(lo,Math.round(x/step)*step))
 };
 const vText=(x,l=lang)=>String(x).replace('.',l?'.':',');
 const asValue=(v,s,l=lang)=>vText(v,l)+' '+s;
 function model(u,r,k=1){
  const ur=k?u:0,amps=ur/r,shown=+amps.toFixed(3);
  const sign=Math.abs(amps-shown)<1e-10?'=':'≈';
  const volt=asValue(ur,'V'),current=asValue(shown,'A'),res=r+' Ω',supply=asValue(u,'V');
  const read=[[['Cường độ dòng điện','Current'],current],[['Điện trở','Resistance'],res],[['Điện áp trên R','Voltage across R'],volt]];
  const explain=!k?[
   'Khóa K mở nên mạch bị ngắt. Ampe kế chỉ 0 A. Hai đầu điện trở có cùng điện thế nên vôn kế chỉ 0 V. Điện áp của nguồn vẫn là '+asValue(u,'V',0)+'.',
   'Switch K is open, so the circuit is broken. The ammeter reads 0 A. Both ends of the resistor are at the same potential, so the voltmeter reads 0 V. The supply is still set to '+asValue(u,'V',1)+'.'
  ]:!u?[
   'Khóa K đã đóng nhưng điện áp nguồn bằng 0 V nên không có dòng điện. Hãy tăng điện áp nguồn và quan sát hai đồng hồ.',
   'Switch K is closed, but the supply voltage is 0 V, so there is no current. Increase the supply voltage and watch both meters.'
  ]:[
   'Dòng điện quy ước đi từ cực dương (+) qua ampe kế, khóa K và điện trở R về cực âm (−). Vôn kế lí tưởng mắc song song với R, không có dòng điện qua nhánh này. Giữ R cố định và tăng U, rồi giữ U cố định và tăng R. Số chỉ ampe kế thay đổi thế nào?',
   'Conventional current flows from the positive terminal (+) through the ammeter, switch K and resistor R to the negative terminal (−). No current passes through the ideal voltmeter connected across R. Increase U with R fixed, then increase R with U fixed. How does the ammeter reading change?'
  ];
  return {u,r,k,ur,amps,sign,volt,current,res,supply,read,explain}
 }
 // Only the external conducting path carries conventional current. The meter
 // branch is deliberately absent. Each chevron follows the same arc length.
 const track=[[388,352],[68,352],[68,96],[740,96],[740,352],[412,352]];
 let length=0;
 const legs=track.slice(1).map(([x,y],i)=>{
  const [a,b]=track[i],dx=x-a,dy=y-b,n=Math.hypot(dx,dy);
  const start=length;length+=n;
  return {a,b,start,end:length,dx:dx/n,dy:dy/n,angle:Math.atan2(dy,dx)*180/Math.PI}
 });
 const count=14,spacing=length/count;
 function arrowAt(i,phase){
  const t=(i*spacing+phase)%length;
  const p=legs.find(seg=>t<seg.end)||legs[0],d=t-p.start;
  return `translate(${(p.a+p.dx*d).toFixed(2)} ${(p.b+p.dy*d).toFixed(2)}) rotate(${p.angle})`
 }
 const ink='#173b59',blue='#155db9',violet='#7542b4',teal='#00796c',gray='#758ba1',paper='#fff';
 const rect=(x,y,w,h,rad,c,stroke='none',sw=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
 const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const textAt=(x,y,t,c=ink,size=30,cls='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="700" font-size="${size}" class="${cls}">${t}</text>`;
 const dot=(x,y,rad,c,stroke='none',w=0)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
 const meter=(x,y,t,c)=>dot(x,y,36,paper,c,5)+textAt(x,y+12,t,c,35);
 const arrows=()=>Array.from({length:count},(_,i)=>`<path transform="${arrowAt(i,spacing*.42)}" d="M-11 -10L13 0L-11 10L-6 0Z" fill="#ffb62a" stroke="#0c5755" stroke-width="2.7" stroke-linejoin="round"/>`).join('');
 function scene(m,live=false){
  const wire=m.amps?teal:gray;
  return `<g class="om-wire" stroke="${wire}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M388 352H68V96H180M290 96H740V352H412"/>
   </g>
   <path class="om-blade" d="M180 96H290" transform="rotate(${m.k?0:-28} 180 96)" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
   ${line('M370 96V244H682V96',violet,4.5)}
   <g class="om-pulses" opacity="${m.amps?1:0}">${live||m.amps?arrows():''}</g>
   ${[180,290].map(x=>dot(x,96,11,ink)+dot(x,96,4,paper)).join('')}
   ${[370,682].map(x=>dot(x,96,8,ink)).join('')}
   ${textAt(235,147,'K',ink,30)}
   ${textAt(526,43,'R',ink,29)}
   ${meter(68,225,'A',blue)}
   ${rect(120,197,164,55,16,'#e6f2ff','#b5d5ff',2)}
   ${textAt(202,235,m.current,blue,29,'om-amp')}
   ${meter(526,244,'V',violet)}
   ${rect(458,143,136,51,15,'#f4efff','#d9c6fa',2)}
   ${textAt(526,179,m.volt,violet,30,'om-volt')}
   ${line('M388 320V384',ink,5)+line('M412 334V370',ink,12)}
   ${textAt(351,334,'+','#ca3242',36)+textAt(451,334,'−',blue,36)}
   ${live?'':rect(423,66,206,60,6,paper,ink,4)+textAt(526,107,m.res,ink,31)+textAt(400,435,m.supply,ink,32)}`
 }
 function compute(u,r,k=1){
  const m=model(u,r,k);
  return {read:m.read,explain:m.explain,svg:`<g transform="translate(40 2) scale(.65)">${scene(m)}</g>`}
 }
 const units=i=>controls[i][5];
 const controlName=(i,more)=>i?(more?T('Tăng điện trở','Increase resistance'):T('Giảm điện trở','Decrease resistance')):
                               (more?T('Tăng điện áp nguồn','Increase supply voltage'):T('Giảm điện áp nguồn','Decrease supply voltage'));
 function adjuster(i){
  const name=txt(controls[i][0]),unit=units(i);
  const tip=T('Kéo ngang hoặc bấm để nhập','Drag horizontally or click to type');
  const step=d=>`<button type="button" class="om-step" data-dir="${d}" aria-label="${controlName(i,d>0)}" title="${controlName(i,d>0)}">${d>0?'+':'−'}</button>`;
  return `<div role="group" aria-label="${name}" class="om-dial ${i?'om-r':'om-u'}" data-index="${i}">
   ${step(-1)}
   <div class="om-edit">
    <button type="button" class="om-number" aria-label="${name}" title="${tip}"><span></span> ${unit}</button>
    <input class="om-input" hidden type="text" maxlength="8" autocomplete="off" inputmode="decimal" aria-label="${name} (${unit})">
   </div>
   ${step(1)}
  </div>`
 }
 const instrumentHTML=m=>m.read.map(([label,val])=>`<div><span>${txt(label)}</span><strong>${esc(val)}</strong></div>`).join('');
 function formula(m){
  const frac=(n,d)=>`<span class="om-fraction"><b>${n}</b><b>${d}</b></span>`;
  return `<span>I</span> = ${frac('U<sub>R</sub>','R')} = ${frac(m.volt,m.res)} ${m.sign} <strong>${m.current}</strong>`
 }
 function view(m,withZoom){
  return `<div class="om-head ${withZoom?'om-with-zoom':''}">
   <span role="status" class="om-state"></span>
   <button type="button" class="om-motion"></button>
  </div>
  <div class="om-board">
   <svg class="om-svg" viewBox="0 0 800 484" role="img" aria-label="${T('Mạch điện với ampe kế nối tiếp và vôn kế mắc song song với R','Circuit with a series ammeter and a voltmeter across R')}" xmlns="http://www.w3.org/2000/svg">${scene(m,true)}</svg>
   <button role="switch" type="button" class="om-switch" aria-label="${txt(controls[2][0])}"></button>
   ${adjuster(1)}${adjuster(0)}
  </div>`
 }
 function attach(root,s,probe=false){
  const host=root.closest('.expGrid'),panel=root.closest('.expPanel');
  const inputs=controls.map((_,i)=>$('#'+(probe?'mv':'var')+i,host));
  let enlarged=null,eq,m=model(...s.values),phase=spacing*.42,last=0,frame=0;
  s.freeze??=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches||false;
  if(!probe){
   panel.classList.add('om-lab');
   const knobs=$('.knobs',host);
   knobs.prepend($('#lbl2',host).closest('.knob'));
   eq=document.createElement('div');eq.className='om-eq';
   $('.actions',knobs).before(eq);
   // Entries from the earlier two-control model all used a closed switch.
   if(s.rows.some(row=>row.length===2)){
    for(const row of s.rows)if(row.length===2)row.push(1);
    $('#journal',panel).innerHTML=journal(id)
   }
  }else host.classList.add('om-probe');
  function change(i,value){
   const x=i===2?+value:round(i,value);
   if(!Number.isFinite(x)||s.values[i]===x)return;
   if(inputs[i])inputs[i].value=String(x);
   if(probe)drawMeter();
   else{s.values[i]=x;drawLab()}
  }
  function wireDial(el){
   const i=+el.dataset.index, [,lo,hi,step]=controls[i];
   const value=$('.om-number',el),digits=$('span',value),editor=$('.om-input',el),buttons=$$('.om-step',el);
   let drag=null,ignoreClick=false;
   for(const b of buttons)b.addEventListener('click',()=>change(i,s.values[i]+step*+b.dataset.dir));
   value.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||drag)return;
    ignoreClick=false;
    value.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,start:s.values[i],px:Math.max(4,el.getBoundingClientRect().width*1.08*step/(hi-lo))};
   });
   function move(e){
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(!ignoreClick&&Math.abs(dx)<5)return;
    ignoreClick=true;value.classList.add('om-dragging');
    change(i,drag.start+Math.round(dx/drag.px)*step)
   }
   value.addEventListener('pointermove',move);
   const release=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(e.type==='pointerup')move(e);
    drag=null;value.classList.remove('om-dragging');
    if(value.hasPointerCapture(e.pointerId))value.releasePointerCapture(e.pointerId)
   };
   for(const event of ['pointercancel','pointerup','lostpointercapture'])value.addEventListener(event,release);
   value.addEventListener('click',e=>{
    if(ignoreClick&&e.detail){ignoreClick=false;return}
    editor.value=num(s.values[i]);value.hidden=true;editor.hidden=false;
    editor.focus({preventScroll:true});editor.select()
   });
   value.addEventListener('keydown',e=>{
    const keys={ArrowUp:step,ArrowDown:-step,ArrowLeft:-step,ArrowRight:step,Home:lo-s.values[i],End:hi-s.values[i]};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();e.stopPropagation();change(i,s.values[i]+keys[e.key])}
   });
   function finish(ok){
    if(editor.hidden)return;
    const t=editor.value.trim().replace(',','.');
    editor.hidden=true;value.hidden=false;
    if(ok&&t!==''&&Number.isFinite(Number(t)))change(i,Number(t))
   }
   editor.addEventListener('blur',()=>finish(true));
   editor.addEventListener('keydown',e=>{
    if(!['Enter','Escape'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();finish(e.key==='Enter');value.focus({preventScroll:true})
   });
   return ()=>{
    const x=s.values[i];
    digits.textContent=num(x);
    value.setAttribute('aria-label',txt(controls[i][0])+' '+num(x)+' '+units(i)+'. '+value.title);
    buttons[0].disabled=x<=lo;buttons[1].disabled=x>=hi
   }
  }
  function wire(container,zoom=false){
   container.innerHTML=view(m,!zoom&&!probe);
   const get=sel=>$('.om-'+sel,container);
   const status=get('state'),key=get('switch'),motion=get('motion'),blade=get('blade'),power=get('wire');
   const ammeter=get('amp'),voltmeter=get('volt'),pulses=get('pulses'),marks=[...pulses.children];
   const dials=$$('.om-dial',container).map(wireDial);
   key.addEventListener('click',()=>change(2,1-m.k));
   motion.addEventListener('click',()=>{s.freeze=!s.freeze;sync(s.values)});
   function paint(){
    for(const dial of dials)dial();
    const on=!!m.amps;
    const info=!m.k?T('Mạch hở','Open circuit'):on?T('Mạch kín','Closed circuit'):T('Mạch kín · I = 0 A','Closed · I = 0 A');
    if(status.textContent!==info)status.textContent=info;
    status.className='om-state '+(on?'om-on':m.k?'om-zero':'om-off');
    key.setAttribute('aria-checked',String(!!m.k));
    key.title=m.k?T('Mở khóa K','Open switch K'):T('Đóng khóa K','Close switch K');
    blade.setAttribute('transform',`rotate(${m.k?0:-28} 180 96)`);
    power.setAttribute('stroke',on?teal:gray);
    pulses.setAttribute('opacity',on?'1':'0');
    ammeter.textContent=m.current;
    voltmeter.textContent=m.volt;
    motion.disabled=!on;
    motion.textContent=!on?T('Không có dòng điện','No current'):s.freeze?T('▶ Chạy mũi tên','▶ Animate arrows'):T('Ⅱ Dừng mũi tên','Ⅱ Pause arrows');
    motion.title=T('Mũi tên chỉ chiều dòng điện quy ước. Tốc độ chỉ có tính minh họa.','Arrows show conventional current. Their speed is illustrative.');
   }
   return {paint,move:()=>marks.forEach((a,i)=>a.setAttribute('transform',arrowAt(i,phase)))}
  }
  const main=wire(root);
  function animate(now){
   frame=0;
   if(!root.isConnected||(probe&&!root.closest('dialog[open]'))||!m.amps||s.freeze){last=0;return}
   const dt=last?Math.min(70,now-last)/1000:0;
   last=now;
   // Motion conveys relative intensity only, not the drift speed of electrons.
   phase=(phase+dt*(62+190*Math.sqrt(m.amps/.6)))%spacing;
   (enlarged||main).move();
   frame=requestAnimationFrame(animate)
  }
  function sync(values){
   s.values=values;m=model(...values);
   main.paint();main.move();
   if(!m.amps||s.freeze){
    if(frame)cancelAnimationFrame(frame);
    frame=last=0
   }else if(!frame)frame=requestAnimationFrame(animate);
   if(probe)return;
   $$('[data-act="switchLab"]',host).forEach((e,i)=>e.setAttribute('aria-pressed',String(i===m.k)));
   eq.innerHTML=formula(m);
   $('#instruments',host).innerHTML=instrumentHTML(m);
   const note=$('#labWhy',panel),why=dual(m.explain);
   if(note.innerHTML!==why)note.innerHTML=why;
   if(enlarged){
    enlarged.paint();enlarged.move();enlarged.out.innerHTML=instrumentHTML(m)
   }
  }
  function expand(){
   const dlg=$('#modal');
   modal(`<h2>${txt(title)}</h2><div class="om-large"></div><div class="instruments"></div>`,'zoom om-dialog');
   enlarged=wire($('.om-large',dlg),true);enlarged.out=$('.instruments',dlg);
   dlg.addEventListener('close',()=>{enlarged=null;main.move()},{once:true});
   sync(s.values)
  }
  root.ohm={sync,expand};return root.ohm
 }
 labSet(id,title,task,controls,compute);
 labs[id].interactive={
  mount(s){const root=$('#lab');(root.ohm||attach(root,s)).sync(s.values)},
  meter(values){const root=$('#probe');(root.ohm||attach(root,{values},true)).sync(values)},
  action(a,v,el,s){
   if(a==='labReset')delete s.freeze;
   if(a==='labBig'){$('#lab').ohm.expand();return true}
   return false
  },
  sample:s=>s.values
 }
})();
