// Grade 9, lesson 12. DC networks with ideal meters. The two original resistor
// settings remain first so old quiz questions and lab records keep their meaning.
(()=>{
 'use strict';
 const id='9-12',title=['Mạch điện nối tiếp và song song','Series and parallel circuits'];
 const task=[
  'Bấm K để đóng hoặc mở mạch. Kéo ngang hoặc bấm vào số để chỉnh R và nguồn. Bấm A hoặc V để lắp hay tháo từng đồng hồ.',
  'Click K to open or close the circuit. Drag or click a value to adjust the resistance or supply voltage. Click A or V to connect or remove a meter.'
 ];
 const subs='₀₁₂₃₄₅₆',initial=[10,20,30,40,50,15],limit=initial.length;
 const idx=i=>i<2?i+1:i+3;
 const resistor=i=>[['R'+subs[i+1],'R'+subs[i+1]],5,50,1,initial[i],'Ω'];
 const controls=[
  [['Cách mắc','Connection'],[['Nối tiếp','Series'],['Song song','Parallel']],0],
  resistor(0),resistor(1),
  [['Điện áp nguồn','Supply voltage'],0,12,.5,6,'V'],
  [['Khóa K','Switch K'],[['Mở','Open'],['Đóng','Closed']],1]
 ];
 const control=i=>controls[i]||resistor(i-3);
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const measure=(v,unit)=>num(v)+' '+unit;
 const A=v=>measure(v,'A'),V=v=>measure(v,'V'),R=v=>measure(v,'Ω');
 const symbol=(type,j)=>type+(j?subs[j]:'');
 const allSlots=(n,on=true)=>Array.from({length:n+1},()=>({A:on,V:on}));
 const sum=a=>a.reduce((x,y)=>x+y,0);
 function model(par,r1,r2,u=6,k=1,...other){
  const resist=[r1,r2,...other],n=resist.length;
  const req=par?1/sum(resist.map(x=>1/x)):sum(resist);
  const voltage=k?u:0,total=voltage/req;
  const currents=resist.map(r=>par?voltage/r:total);
  const drops=resist.map(r=>par?voltage:total*r);
  const read=[[['R tương đương','Equivalent R'],R(req)]];
  for(const [i,val] of currents.entries()){
   const label='I'+subs[i+1];read.push([[label,label],A(val)])
  }
  read.push([['I mạch chính','Total current'],A(total)],[['U hai đầu đoạn mạch','Load voltage'],V(voltage)]);
  for(const [i,val] of drops.entries()){
   const label='U'+subs[i+1];read.push([[label,label],V(val)])
  }
  const explain=!k?[
   'Khóa K mở nên không có dòng điện. Các ampe kế chỉ 0 A. Các vôn kế đo trên điện trở và cả đoạn mạch đều chỉ 0 V. Nguồn vẫn giữ điện áp đã chọn.',
   'Switch K is open, so no current flows. All ammeters read 0 A. Both the voltmeters across each resistor and the one across the whole load read 0 V. The supply keeps its set voltage.'
  ]:!u?[
   'K đã đóng. Tăng điện áp nguồn từ 0 V để có dòng điện và quan sát chiều các mũi tên.',
   'K is closed. Increase the supply voltage from 0 V to produce a current and watch the arrows.'
  ]:par?[
   'Mỗi nhánh có cùng hiệu điện thế. Tại chỗ phân nhánh, dòng điện mạch chính chia thành các dòng nhánh. Nhánh có điện trở nhỏ hơn có dòng điện lớn hơn. Thêm một nhánh làm giảm điện trở tương đương.',
   'All branches have the same voltage. At a junction, the total current splits between the branches. A lower resistance draws more current. Adding another parallel branch reduces the equivalent resistance.'
  ]:[
   'Dòng điện qua các điện trở có cùng cường độ. Hiệu điện thế hai đầu đoạn mạch bằng tổng các hiệu điện thế trên từng điện trở. Khi giữ nguyên điện áp nguồn, thêm điện trở nối tiếp làm giảm cường độ dòng điện.',
   'The same current flows through each resistor. The voltage across the whole load equals the sum of the individual voltage drops. At a fixed supply voltage, adding a resistor in series reduces the current.'
  ];
  return {par,u,k,n,resist,req,total,voltage,currents,drops,read,explain}
 }
 // A single geometrical layout drives the drawing, mouse targets and current
 // paths. Voltage leads are separate from the current-carrying conductors.
 const ink='#153a57',wire='#007d70',idle='#7a8fa3',blue='#135eb8',purple='#7541b0',white='#fff';
 const line=(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const dot=(x,y,r,c,s='none',w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,rad,c,stroke='none',sw=0,dash=false)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" ${dash?'stroke-dasharray="7 6"':''}/>`;
 const label=(x,y,t,c=ink,fs=25,weight=700)=>`<text text-anchor="middle" x="${x}" y="${y}" fill="${c}" font-size="${fs}" font-weight="${weight}">${t}</text>`;
 const dpath=points=>points.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('');
 function route(points,current){
  let length=0;
  const legs=[];
  points.slice(1).forEach(([x,y],i)=>{
   const [a,b]=points[i],dx=x-a,dy=y-b,len=Math.hypot(dx,dy);
   if(!len)return;
   legs.push({a,b,dx:dx/len,dy:dy/len,dir:Math.atan2(dy,dx)*180/Math.PI,start:length,end:length+len});
   length+=len
  });
  const count=Math.max(1,Math.round(length/122));
  return {legs,length,current,count,gap:length/count}
 }
 function at(track,d){
  const seg=track.legs.find(t=>d<t.end)||track.legs[0];
  const x=seg.a+(d-seg.start)*seg.dx,y=seg.b+(d-seg.start)*seg.dy;
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${seg.dir})`
 }
 function plan(m,meters,compact=false,live=true){
  const {n,k,par,resist,currents,drops,total,voltage}=m;
  const W=compact?700:1000,L=compact?36:48,B=W-L,C=W/2;
  const color=total?wire:idle;
  let wires='',leads='',equipment='',nodes='',y=meters[0].V?226:live?160:127;
  const tracks=[],targets=[],rows=[];
  const junction=(x,y)=>{nodes+=dot(x,y,7.5,ink)};
  const conductor=(pts,amps,paint=true)=>{
   if(paint)wires+=line(dpath(pts),color,6);
   if(amps)tracks.push(route(pts,amps))
  };
  function meter(type,j,x,y,reading){
   const on=meters[j][type],a=type==='A',c=a?blue:purple,name=symbol(type,j);
   if(on){
    equipment+=box(x,y-60,125,41,12,a?'#e3f0ff':'#f3edff',a?'#b4d2f7':'#d7c6f6',1.7)+label(x,y-51,reading,c,24);
    equipment+=dot(x,y,29,white,c,4.5)+label(x,y+10,name,c,j?26:30)
   }else if(live){
    equipment+=box(x,y,94,40,13,'#faffff',a?'#76a7dd':'#a98acc',2,true)+label(x,y+8,'+ '+name,c,23,640)
   }
   targets.push({kind:'meter',type,j,x,y,w:on?75:103,h:on?74:56})
  }
  function cell(j,x1,x2,h){
   const span=x2-x1,ax=x1+span*.20,rx=x1+span*(par?.63:.66);
   const rw=Math.min(181,span*.49),tap=Math.min(166,span*.292);
   const vi=meters[j].V;
   meter('A',j,ax,h-(meters[j].A?0:52),A(currents[j-1]));
   if(vi){
    leads+=line(`M${rx-tap} ${h}v119H${rx+tap}V${h}`,purple,4);
    junction(rx-tap,h);junction(rx+tap,h)
   }
   meter('V',j,rx,h+(vi?119:58),V(drops[j-1]));
   equipment+=label(rx,h-42,'R'+subs[j],ink,26)+box(rx,h,rw,55,6,'#eefff9',ink,3.7)+label(rx,h+10,R(resist[j-1]),ink,28);
   targets.push({kind:'value',i:idx(j-1),x:rx,y:h,w:rw-1,h:54})
  }
  if(meters[0].V){
   leads+=line(`M${L} ${y}V89H${B}V${y}`,purple,4);
   junction(L,y);
   if(par||n<=(compact?2:3))junction(B,y)
  }
  meter('V',0,C,meters[0].V?89:35,V(voltage));
  const firstY=y;
  let endY=y;
  if(par){
   for(let j=1;j<=n;j++){
    rows.push(y);
    conductor([[L,y],[B,y]],currents[j-1]);
    cell(j,L,B,y);junction(L,y);junction(B,y);
    if(j<n)y+=meters[j].V?231:176
   }
   endY=y;
   for(let j=1;j<n;j++){
    // This rail carries only the branches above its lower junction.
    const rail=sum(currents.slice(0,j));
    conductor([[L,rows[j]],[L,rows[j-1]]],rail);
    conductor([[B,rows[j-1]],[B,rows[j]]],rail)
   }
  }else{
   const max=compact?2:3,numRows=Math.ceil(n/max);
   // Keep the reading above the first ammeter clear of both vertical wires.
   const left=L+(numRows>1?35:16),right=B-(numRows>1?35:0),elbow=left-16;
   const path=[[L,y]];
   let j=1;
   for(let row=0;row<numRows;row++){
    const per=Math.ceil((n-j+1)/(numRows-row)),width=(right-left)/per;
    let hasV=false;
    for(let c=0;c<per;c++,j++){
     cell(j,left+width*c,left+width*(c+1),y);hasV=hasV||meters[j].V
    }
    if(row<numRows-1){
     const turn=y+(hasV?190:115);
     path.push([right,y],[right,turn],[elbow,turn],[elbow,turn+115]);
     y=turn+115
    }else{
     path.push([B,y]);endY=y;
     if(meters[0].V&&numRows>1){
      leads+=line(`M${B} ${firstY}V${y}`,purple,4);junction(B,y)
     }
    }
   }
   conductor(path,total)
  }
  const lastRowCount=par?1:Math.floor(n/Math.ceil(n/(compact?2:3)));
  const Hline=endY+(meters.slice(-lastRowCount).some(x=>x.V)?262:191);
  const H=Hline+125,mainX=L+(compact?78:92),kL=compact?191:235,kR=compact?269:345;
  // The long plate is positive. The clockwise current path starts there.
  const pos=[[C-13,Hline],[kR,Hline]],neg=[[B,endY],[B,Hline],[C+13,Hline]];
  const back=[[kL,Hline],[L,Hline],[L,par?endY:firstY]];
  wires+=line(dpath(pos),color,6)+line(dpath(back),color,6);
  wires+=line(`M${kL} ${Hline}H${kR}`,ink,9).replace('<path ',`<path transform="rotate(${k?0:-27} ${kL} ${Hline})" `);
  if(total)conductor([...pos,...back],total,false);
  conductor(neg,total);
  for(const x of [kL,kR])nodes+=dot(x,Hline,10,ink)+dot(x,Hline,3.5,white);
  meter('A',0,mainX,Hline-(meters[0].A?0:50),A(total));
  equipment+=label((kL+kR)/2,Hline-64,'K',ink,28);
  targets.push({kind:'switch',x:(kL+kR)/2,y:Hline-32,w:kR-kL+46,h:126});
  equipment+=line(`M${C-13} ${Hline-31}v62`,ink,5)+line(`M${C+13} ${Hline-16}v32`,ink,11)+label(C-48,Hline-16,'+','#c83d48',33)+label(C+48,Hline-16,'−',blue,33);
  const sy=Hline+80;
  if(live){
   equipment+=box(C,sy,237,61,17,white,'#aeccea',2)+label(C,sy+10,V(m.u),ink,28);
   for(const dir of [-1,1]){
    const x=C+dir*89;
    equipment+=box(x,sy,51,49,12,'#e3efff')+label(x,sy+11,dir<0?'−':'+',blue,35,600);
    targets.push({kind:'step',dir,x,y:sy,w:59,h:65})
   }
   targets.push({kind:'value',i:3,x:C,y:sy,w:115,h:58})
  }else equipment+=label(C,sy+2,V(m.u),ink,30);
  const flow=tracks.map(t=>{
   let arrows='';
   for(let i=0;i<t.count;i++)arrows+=`<path d="M-11 -9L13 0L-11 9L-6 0Z" transform="${at(t,(i+.4)*t.gap)}" fill="#ffbf31" stroke="#0a5657" stroke-linejoin="round" stroke-width="2.6"/>`;
   return `<g class="cb-arrows">${arrows}</g>`
  }).join('');
  return {W,H,tracks,targets,svg:wires+leads+flow+equipment+nodes}
 }
 function compute(...values){
  const m=model(...values),meters=allSlots(m.n,false);
  meters[0].A=true;
  const p=plan(m,meters,false,false);
  const scale=Math.min(585/p.W,304/p.H);
  return {svg:`<g transform="translate(${300-p.W*scale/2} ${155-p.H*scale/2}) scale(${scale})">${p.svg}</g>`,read:m.read,explain:m.explain}
 }
 const meterName=(type,j)=>{
  const a=type==='A',name=symbol(type,j);
  const where=j?T(' tại R',' at R')+subs[j]:T(' mạch chính',' in main circuit');
  return (a?T('ampe kế ','ammeter '):T('vôn kế ','voltmeter '))+name+where
 };
 function meterTip(t,j,on,m){
  if(!on)return T('Lắp ','Connect ')+meterName(t,j);
  const value=t==='A'?A(j?m.currents[j-1]:m.total):V(j?m.drops[j-1]:m.voltage);
  return T('Tháo ','Remove ')+meterName(t,j)+' · '+value
 }
 const stateLabel=m=>!m.k?T('K mở','K open'):m.u?T('K đóng','K closed'):T('K đóng · 0 V','K closed · 0 V');
 function formula(m){
  const symbols=t=>m.resist.map((_,i)=>symbol(t,i+1));
  const eq=m.par?'I = '+symbols('I').join(' + '):'U = '+symbols('U').join(' + ');
  const same=m.par?'U = '+symbols('U').join(' = '):'I = '+symbols('I').join(' = ');
  return `<div class="cb-law"><b>${eq}</b><b>${same}</b></div>`
 }
 function summary(m){
  const read=[[T('R tương đương','Equivalent R'),R(m.req)],[T('I mạch chính','Total current'),A(m.total)],[T('U đoạn mạch','Load voltage'),V(m.voltage)]];
  return read.map(([n,x])=>`<div><span>${n}</span><strong>${x}</strong></div>`).join('')
 }
 function modeBar(){
  return `<div class="cb-mode" role="group" aria-label="${txt(controls[0][0])}">${controls[0][1].map((nm,i)=>`<button type="button" data-cb-mode="${i}">${txt(nm)}</button>`).join('')}</div>`
 }
 function miniMeter(t,j){
  return `<button type="button" class="cb-meter cb-${t}" data-cb-meter="${t}" data-branch="${j}">${symbol(t,j)}</button>`
 }
 function slider(i,v){
  const c=control(i);
  return `<input type="range" data-cb-val="${i}" aria-label="${txt(c[0])}" min="${c[1]}" max="${c[2]}" step="${c[3]}" value="${v}">`
 }
 function choices(m){
  return `<div class="cb-section"><div class="spread"><strong>${txt(controls[0][0])}</strong></div>${modeBar()}</div>
  <div class="cb-section cb-supply">
   <div class="spread"><strong>${txt(controls[3][0])}</strong><output data-cb-out="3"></output></div>
   ${slider(3,m.u)}<div class="ends"><span>0 V</span><span>12 V</span></div>
  </div>
  <div class="cb-section cb-bank">
   <div class="spread"><strong>${T('Điện trở và đồng hồ','Resistors and meters')}</strong><button type="button" class="cb-every" data-cb-every></button></div>
   <div class="cb-bankrow cb-main"><span>${T('Mạch chính','Main circuit')}</span>${miniMeter('A',0)}${miniMeter('V',0)}</div>
   ${m.resist.map((v,i)=>`<div class="cb-bankrow">
    <b>R${subs[i+1]}</b>${slider(idx(i),v)}<output data-cb-out="${idx(i)}"></output>
    ${miniMeter('A',i+1)}${miniMeter('V',i+1)}
    ${m.n>2?`<button class="cb-del" type="button" data-cb-del="${i}" title="${T('Tháo ','Remove ')}R${subs[i+1]}" aria-label="${T('Tháo ','Remove ')}R${subs[i+1]}">×</button>`:''}
   </div>`).join('')}
   <button type="button" class="cb-add" data-cb-add ${m.n===limit?'disabled':''}>${m.n<limit?T('+ Thêm điện trở','+ Add resistor'):T('Đã đủ 6 điện trở','All 6 resistors added')} <span>${m.n}/${limit}</span></button>
  </div>`
 }
 function attach(root,s,probe=false){
  const grid=root.closest('.expGrid'),panel=root.closest('.expPanel'),knobs=$('.knobs',grid);
  let m=model(...s.values),bank=null,big=null,rows=0,tick=0,last=0,elapsed=0;
  const settings=probe?controls.map((_,i)=>$('#mv'+i,grid)):[];
  s.meters??=allSlots(m.n);
  s.paused??=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches||false;
  if(probe)grid.classList.add('cb-probe');
  else{
   panel.classList.add('cb-lab');
   const actions=$('.actions',knobs);
   bank=document.createElement('div');bank.className='cb-controls';
   knobs.replaceChildren(bank,actions);
   if(s.rows.some(row=>row.length===3)){
    for(const row of s.rows)if(row.length===3)row.push(6,1);
    $('#journal',panel).innerHTML=journal(id)
   }
  }
  function change(i,value){
   const c=control(i),x=c.length===3?+value:clamp(Math.round(value/c[3])*c[3],c[1],c[2]);
   if(!Number.isFinite(x)||x===s.values[i])return;
   if(probe){settings[i].value=String(x);drawMeter()}
   else{s.values[i]=x;sync(s.values)}
  }
  function toggle(type,j){s.meters[j][type]=!s.meters[j][type];sync(s.values)}
  function add(){
   if(probe||m.n>=limit)return;
   s.values.push(initial[m.n]);
   s.meters.push({A:s.meters.some(x=>x.A),V:s.meters.some(x=>x.V)});
   sync(s.values)
  }
  function remove(i){
   if(probe||m.n<=2)return;
   const list=[...m.resist];list.splice(i,1);
   s.values=[m.par,list[0],list[1],m.u,m.k,...list.slice(2)];
   s.meters.splice(i+1,1);sync(s.values)
  }
  function allOn(){return s.meters.every(x=>x.A&&x.V)}
  function listen(el){
   el.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const p=b.dataset;
    if('cbMode'in p)change(0,+p.cbMode);
    else if('cbMeter'in p)toggle(p.cbMeter,+p.branch);
    else if('cbAdd'in p)add();
    else if('cbDel'in p)remove(p.cbDel==='last'?m.n-1:+p.cbDel);
    else if('cbEvery'in p){s.meters=allSlots(m.n,!allOn());sync(s.values)}
    else if('cbKey'in p)change(4,1-m.k);
    else if('cbPlay'in p){s.paused=!s.paused;sync(s.values)}
   });
   el.addEventListener('input',e=>{
    if(e.target.hasAttribute('data-cb-val'))change(+e.target.dataset.cbVal,+e.target.value)
   })
  }
  if(bank)listen(bank);
  function mark(el){
   for(const b of $$('[data-cb-mode]',el))b.setAttribute('aria-pressed',String(+b.dataset.cbMode===m.par));
   for(const b of $$('[data-cb-meter]',el)){
    const {cbMeter:t,branch:j}=b.dataset,on=s.meters[j][t];
    b.setAttribute('aria-pressed',String(on));b.title=meterTip(t,+j,on,m);b.setAttribute('aria-label',b.title)
   }
   for(const b of $$('[data-cb-every]',el))b.textContent=allOn()?T('Tháo hết','Remove all'):T('Lắp hết','Connect all');
   for(const b of $$('[data-cb-add]',el))b.disabled=m.n>=limit;
   for(const b of $$('[data-cb-del="last"]',el))b.disabled=m.n<=2;
   for(const input of $$('[data-cb-val]',el)){
    const i=+input.dataset.cbVal,v=s.values[i],out=measure(v,control(i)[5]);
    input.value=v;input.setAttribute('aria-valuetext',out);
    $('[data-cb-out="'+i+'"]',el).textContent=out
   }
  }
  // Hit targets stay mounted when values change. This keeps pointer capture
  // while the drawing and every reading are recomputed underneath them.
  function editable(spot,i){
   const c=control(i),[,lo,hi,step]=c;
   const val=document.createElement('button');val.type='button';val.className='cb-value';
   const editor=document.createElement('input');editor.type='text';editor.inputMode=i===3?'decimal':'numeric';editor.autocomplete='off';editor.maxLength=8;editor.hidden=true;
   editor.setAttribute('aria-label',txt(c[0])+' ('+c[5]+')');
   spot.append(val,editor);
   let hold=null,dragged=false;
   val.title=T('Kéo ngang hoặc bấm để nhập','Drag horizontally or click to type')+' · '+num(lo)+'–'+num(hi)+' '+c[5];
   val.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||hold)return;
    dragged=false;val.setPointerCapture(e.pointerId);
    hold={p:e.pointerId,x:e.clientX,v:s.values[i],px:Math.max(4,val.getBoundingClientRect().width*1.7*step/(hi-lo))}
   });
   function move(e){
    if(!hold||hold.p!==e.pointerId)return;
    const dx=e.clientX-hold.x;
    if(!dragged&&Math.abs(dx)<4)return;
    dragged=true;val.classList.add('cb-drag');
    change(i,hold.v+Math.round(dx/hold.px)*step)
   }
   function release(e){
    if(!hold||hold.p!==e.pointerId)return;
    if(e.type==='pointerup')move(e);
    hold=null;val.classList.remove('cb-drag');
    if(val.hasPointerCapture(e.pointerId))val.releasePointerCapture(e.pointerId)
   }
   val.addEventListener('pointermove',move);
   for(const t of ['pointerup','pointercancel','lostpointercapture'])val.addEventListener(t,release);
   val.addEventListener('click',e=>{
    if(dragged&&e.detail){dragged=false;return}
    editor.value=num(s.values[i]);val.hidden=true;editor.hidden=false;
    editor.focus({preventScroll:true});editor.select()
   });
   val.addEventListener('keydown',e=>{
    const v=s.values[i],options={ArrowLeft:v-step,ArrowRight:v+step,ArrowUp:v+step,ArrowDown:v-step,Home:lo,End:hi};
    if(Object.hasOwn(options,e.key)){e.preventDefault();change(i,options[e.key])}
   });
   function finish(save){
    if(editor.hidden)return;
    const t=editor.value.trim().replace(',','.');
    editor.hidden=true;val.hidden=false;
    if(save&&t&&Number.isFinite(Number(t)))change(i,Number(t))
   }
   editor.addEventListener('blur',()=>finish(true));
   editor.addEventListener('keydown',e=>{
    if(e.key!=='Enter'&&e.key!=='Escape')return;
    e.preventDefault();e.stopPropagation();finish(e.key==='Enter');val.focus({preventScroll:true})
   });
   return ()=>val.setAttribute('aria-label',txt(c[0])+' '+measure(s.values[i],c[5])+'. '+val.title)
  }
  function wire(container,zoom=false){
   const extra=zoom?`<div class="cb-tools">${modeBar()}<div class="cb-mini">
    <button type="button" data-cb-add>${T('Thêm R','Add R')}</button>
    <button type="button" data-cb-del="last">${T('Bớt R','Remove R')}</button>
    <button type="button" data-cb-every></button></div></div>`:'';
   container.innerHTML=`${extra}<div class="cb-top ${zoom||probe?'':'cb-top-main'}">
    <button class="cb-state" type="button" data-cb-key></button>
    <button class="cb-motion" type="button" data-cb-play></button>
    </div><div class="cb-diagram">
     <svg class="cb-svg" role="img" aria-label="${txt(title)}" xmlns="http://www.w3.org/2000/svg"></svg>
     <div class="cb-layer"></div>
    </div>`;
   const board=$('.cb-diagram',container),svg=$('.cb-svg',board),layer=$('.cb-layer',board),
    state=$('.cb-state',container),motion=$('.cb-motion',container);
   let spots=[],flow=[],compact=null;
   listen(container);
   function mount(target){
    const d=document.createElement(target.kind==='value'?'div':'button');
    d.className='cb-hit cb-hit-'+target.kind;
    let refresh=()=>{};
    if(target.kind==='value')refresh=editable(d,target.i);
    else{
     d.type='button';
     if(target.kind==='switch'){
      d.setAttribute('role','switch');d.dataset.cbKey='';
      refresh=()=>{
       d.title=m.k?T('Mở khóa K','Open switch K'):T('Đóng khóa K','Close switch K');d.setAttribute('aria-checked',String(!!m.k))
      }
     }else if(target.kind==='step'){
      const dir=target.dir;
      d.addEventListener('click',()=>change(3,m.u+dir*.5));
      d.title=dir>0?T('Tăng điện áp nguồn','Increase supply voltage'):T('Giảm điện áp nguồn','Decrease supply voltage');
      refresh=()=>{d.disabled=dir>0?m.u===12:!m.u}
     }else{
      const {type,j}=target;d.dataset.cbMeter=type;d.dataset.branch=j;
      refresh=()=>{
       const on=s.meters[j][type];d.title=meterTip(type,j,on,m);
       d.setAttribute('aria-pressed',String(on))
      }
     }
    }
    layer.append(d);
    return (t,p)=>{
     Object.assign(d.style,{left:t.x/p.W*100+'%',top:t.y/p.H*100+'%',width:t.w/p.W*100+'%',height:t.h/p.H*100+'%'});
     refresh();if(d.title)d.setAttribute('aria-label',d.title)
    }
   }
   function paint(){
    compact=board.clientWidth<534;
    const p=plan(m,s.meters,compact);
    svg.setAttribute('viewBox',`0 0 ${p.W} ${p.H}`);
    svg.innerHTML=p.svg;
    if(p.targets.length!==spots.length){
     layer.replaceChildren();spots=p.targets.map(mount)
    }
    p.targets.forEach((t,i)=>spots[i](t,p));
    const groups=$$('.cb-arrows',svg);
    flow=p.tracks.map((t,i)=>({t,marks:[...groups[i].children]}));
    state.textContent=stateLabel(m);state.className='cb-state '+(!m.k?'cb-open':m.total?'cb-on':'cb-off');
    state.title=m.k?T('Mở khóa K','Open switch K'):T('Đóng khóa K','Close switch K');
    motion.disabled=!m.total;
    motion.textContent=!m.total?T('Không có dòng điện','No current'):s.paused?T('▶ Chạy mũi tên','▶ Animate arrows'):T('Ⅱ Dừng mũi tên','Ⅱ Pause arrows');
    motion.title=T('Chiều dòng điện quy ước. Tốc độ mũi tên chỉ để minh họa.','Conventional current direction. Arrow speed is illustrative.');
    if(zoom)mark(container);
    move()
   }
   function move(){
    for(const {t,marks} of flow){
     const speed=67+158*Math.sqrt(t.current/(t.current+1));
     const phase=(t.gap*.4+elapsed*speed)%t.gap;
     for(let i=0;i<marks.length;i++)marks[i].setAttribute('transform',at(t,t.gap*i+phase))
    }
   }
   if(typeof ResizeObserver!=='undefined'){
    const watch=new ResizeObserver(()=>{
     if(!board.isConnected){watch.disconnect();return}
     if(board.clientWidth>0&&compact!==(board.clientWidth<534))paint()
    });watch.observe(board)
   }
   return {paint,move}
  }
  const main=wire(root);
  function animate(now){
   tick=0;
   if(!root.isConnected||(probe&&!root.closest('dialog[open]'))||!m.total||s.paused){last=0;return}
   if(last)elapsed+=Math.min(70,now-last)/1000;
   last=now;
   (big||main).move();tick=requestAnimationFrame(animate)
  }
  function sync(values){
   s.values=values;m=model(...values);
   main.paint();
   if(!m.total||s.paused){
    if(tick)cancelAnimationFrame(tick);
    tick=last=0
   }else if(!tick)tick=requestAnimationFrame(animate);
   if(probe)return;
   if(rows!==m.n){bank.innerHTML=choices(m);rows=m.n}
   mark(bank);
   $('#instruments',grid).innerHTML=summary(m);
   const why=$('#labWhy',panel),html=formula(m)+dual(m.explain)+
    '<div class="cb-note">'+dual([
     'Ampe kế mắc nối tiếp, vôn kế mắc song song với phần cần đo. Mũi tên chỉ chiều dòng điện quy ước ở mạch ngoài, từ cực dương đến cực âm của nguồn.',
     'An ammeter is in series and a voltmeter is in parallel with the part being measured. The arrows show conventional current in the external circuit, from the positive terminal to the negative terminal.'
    ])+'</div>';
   if(why.innerHTML!==html)why.innerHTML=html;
   if(big){big.paint();big.out.innerHTML=summary(m)}
  }
  function expand(){
   const dlg=$('#modal');
   modal(`<h2>${txt(title)}</h2><div class="cb-big"></div><div class="instruments"></div>`,'zoom cb-dialog');
   big=wire($('.cb-big',dlg),true);big.out=$('.instruments',dlg);
   dlg.addEventListener('close',()=>{big=null;main.move()},{once:true});
   sync(s.values)
  }
  root.circuit={sync,expand};
  return root.circuit
 }
 labSet(id,title,task,controls,compute);
 labs[id].interactive={
  mount(s){const el=$('#lab');(el.circuit||attach(el,s)).sync(s.values)},
  meter(values){const el=$('#probe');(el.circuit||attach(el,{values},true)).sync(values)},
  action(a,v,el,s){
   if(a==='labReset'){delete s.meters;delete s.paused}
   if(a==='labBig'){$('#lab').circuit.expand();return true}
   return false
  },
  extraControl:control,
  sample:s=>s.values
 }
})();
