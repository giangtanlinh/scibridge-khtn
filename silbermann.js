// Grade 9 • Lesson 9. Horizontal positions on the bench are in cm.
// u = object to lens, z = lens to screen. Neither is a preset image distance.
(()=>{
 'use strict';
 const id='9-9', centre=36, length=72, unit=11, y=178, h=42;
 const lo=10,hi=34,fMin=6,fMax=16;
 const controls=[
  [['Vật đến kính','Object to lens'],lo,hi,1,26,'cm'],
  [['Kính đến màn','Lens to screen'],lo,hi,1,18,'cm'],
  [['Tiêu cự của kính','Lens focal length'],fMin,fMax,.5,10,'cm']
 ];
 const task=['Kéo vật, thấu kính hoặc màn bằng chuột. Kéo F hoặc F′ trên trục chính để đổi tiêu cự. Chỉnh cho ảnh rõ nét, ngược chiều và bằng vật.',
             'Drag the object, lens or screen. Drag F or F′ on the principal axis to change the focal length. Obtain a sharp, inverted image the same size as the object.'];
 const title=['Đo tiêu cự bằng phương pháp Silbermann','Silbermann focal length measurement'];
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const px=t=>44+unit*t;
 const cm=t=>num(t)+' cm';
 const ink='#193f64',glass='#1564c4',teal='#007c70',steel='#476784',red='#cf254c',orange='#cb5e04',violet='#7951c0';
 // The two rays are cast from the same point at the arrow tip.
 // Intersect the screen directly, with no division by (u-f) at the focal point.
 function optics(u,z,f){
  const parallel=y-h+h*z/f,central=y+h*z/u;
  const sharp=u>f && Math.abs(u*z-f*(u+z))<1e-8;
  const ok=sharp && u===z;
  const status=ok?['Rõ, bằng vật','Sharp, same size']:sharp?['Rõ, khác cỡ','Sharp, different size']:
   u<=f?['Không có ảnh rõ','No sharp image']:['Chưa rõ','Blurred'];
  return {parallel,central,sharp,ok,status,L:u+z}
 }
 function readings(r){
  return [[['Màn','Screen'],r.status],[['L','L'],cm(r.L)],[['f đo','Measured f'],r.ok?cm(r.L/4):'—']]
 }
 function explain(u,z,f,r){
  if(r.ok)return [
   `Ảnh rõ nét, ngược chiều và bằng vật. Hai khoảng cách cùng bằng 2f = ${cm(u)}. Theo phương pháp Silbermann, f = L/4 = ${r.L}/4 = ${cm(r.L/4)}.`,
   `The image is sharp, inverted and the same size as the object. Both distances equal 2f = ${cm(u)}. By the Silbermann method, f = L/4 = ${r.L}/4 = ${cm(r.L/4)}.`];
  if(u===f)return ['Vật nằm tại tiêu điểm F. Các tia ló song song nên không thể hứng ảnh rõ trên màn. Kéo vật ra xa thấu kính hơn.','The object is at F. The emerging rays are parallel, so no sharp image forms on the screen. Move the object farther from the lens.'];
  if(u<f)return ['Vật nằm trong khoảng tiêu cự nên cho ảnh ảo, không hứng được trên màn. Kéo vật sang trái, vượt qua F.','The object is inside the focal length. Its virtual image cannot be projected onto a screen. Drag the object left past F.'];
  if(r.sharp)return [
   'Ảnh đã rõ nhưng '+(z>u?'lớn':'nhỏ')+' hơn vật. Chưa thể dùng L/4. Hãy đặt vật và màn cách đều thấu kính rồi chỉnh cho hai tia gặp nhau trên màn.',
   'The sharp image is '+(z>u?'larger':'smaller')+' than the object. To use L/4, set equal distances on both sides of the lens and focus again.'];
  if(u===z)return ['Hai đoạn bằng nhau nhưng ảnh chưa rõ. Điều chỉnh cả hai khoảng cách để các tia gặp nhau trên màn tại vị trí ảnh cao bằng vật.','The two distances match, but the image is blurred. Adjust both distances until the rays meet on the screen and the image is as tall as the object.'];
  return ['Vệt đỏ trên màn cho thấy ảnh chưa rõ. Hãy đưa hai tia tới cùng một điểm trên màn. Khi ảnh ngược chiều và bằng vật, lấy khoảng cách vật–màn L chia cho 4 để đo tiêu cự.','The red blur on the screen shows the image is out of focus. Make the rays meet on the screen. When the image is inverted and the same size as the object, divide the object–screen distance L by four.']
 }
 const line=(x1,y1,x2,y2,color,w=2.5,attr='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${attr}/>`;
 const text=(x,v,s,color=ink,size=24,attr='')=>`<text x="${x}" y="${v}" fill="${color}" font-weight="700" font-size="${size}" text-anchor="middle" ${attr}>${s}</text>`;
 const halo='stroke="#f2f9ff" paint-order="stroke" stroke-width="6" stroke-linejoin="round"';
 // Two outward arrowheads for each measured interval, including the shared lens end.
 function dimension(a,b,v,color,label,small=false){
  const gap=small?0:2,k=small?10:13,w=small?6:7.5;
  return `<g class="sb-dimension${small?' sb-focal':''}">${line(a+gap+3,v,b-gap-3,v,color,small?2.4:3.2)}
    <path fill="${color}" d="M${a+gap} ${v}l${k} -${w}v${2*w}Z M${b-gap} ${v}l-${k} -${w}v${2*w}Z"/>
    ${text((a+b)/2,v-15,label,color,small?23:26,halo)}</g>`
 }
 function ray(x1,y1,x2,y2,c,t){
  const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
  return line(x1,y1,x2,y2,c,3.3)+`<path fill="${c}" d="M-8 -6L8 0L-8 6Z" transform="translate(${x1+t*(x2-x1)} ${y1+t*(y2-y1)}) rotate(${a})"/>`
 }
 function arrow(x,yy,color){
  const k=yy<y?-1:1;
  return line(x,y,x,yy-k*8,color,8)+`<path d="M${x} ${yy}l-11 ${-k*17}h22Z" fill="${color}"/>`
 }
 function drawing(u,z,f,c,r){
  const a=px(c-u),o=px(c),b=px(c+z),F=o-f*unit,G=o+f*unit;
  const top=y-h, q=r.central, p=r.parallel;
  let ticks='';
  for(let i=-c;i<=length-c;i++){
   const k=i%5===0?7:3;
   ticks+=`M${o+i*unit} ${y-k}v${2*k}`
  }
  let result='';
  if(r.sharp)result=arrow(b,q,red);
  else if(u>f){
   const v=(p+q)/2,d=Math.max(3,Math.abs(p-q)/2);
   result=line(b,v-d,b,v+d,red,24,'opacity=".12"')+line(b,v-d,b,v+d,red,15,'opacity=".30"')+line(b,v-d,b,v+d,red,8);
  }
  return `<g pointer-events="none" font-family="Inter,Arial,sans-serif">
   <path d="${ticks}" stroke="#9bb5cb" stroke-width="1.4"/>
   ${line(24,y,856,y,'#64839e',2.4,'stroke-dasharray="7 6"')}
   ${[a,o,b].map((x,i)=>line(x,[y+9,346,379][i],x,438,'#8caabe',1.8,'stroke-dasharray="5 6"')).join('')}
   <path d="M${o} 62 Q${o-46} ${y} ${o} 294 Q${o+46} ${y} ${o} 62 Z" fill="#afe1fc" fill-opacity=".84" stroke="${glass}" stroke-width="4"/>
   <path d="M${o-4} 90 Q${o-31} 180 ${o-4} 266" fill="none" stroke="white" stroke-width="4" opacity=".76"/>
   ${line(o,73,o,288,'#4286bc',1.4,'stroke-dasharray="5 4"')}
   <rect x="${b-3.5}" y="63" width="12" height="316" rx="5" fill="#cadcea" stroke="${steel}" stroke-width="2.5"/>
   ${line(b,69,b,373,steel,5)}
   ${ray(a,top,o,top,orange,.45)}
   ${ray(o,top,b,p,orange,.28)}
   ${ray(a,top,o,y,violet,.66)}
   ${ray(o,y,b,q,violet,.52)}
   ${arrow(a,top,teal)}${result}
   <circle cx="${o}" cy="${y}" r="5" fill="${ink}"/>
   ${text(o,y+38,'O',ink,23,halo)}
   ${[F,o].map(x=>line(x,229,x,346,'#719acc',1.9,'stroke-dasharray="4 5"')).join('')}
   ${dimension(F,o,337,glass,'f = '+cm(f),true)}
   ${dimension(a,o,422,ink,cm(u))}${dimension(o,b,422,ink,cm(z))}
   </g>`
 }
 const names=()=>[T('Vật','Object'),T('Thấu kính','Lens'),T('Màn','Screen'),'F','F′'];
 const coords=(u,z,f,c)=>[c-u,c,c+z,c-f,c+f];
 function grip(i,name,live){
  if(i>2){
   const dy=i===3?40:-21;
   return `<circle cx="0" cy="${y}" r="15" fill="#186ed2" fill-opacity=".13"/>
   <circle class="sb-ring" cx="0" cy="${y}" r="9" fill="${glass}" stroke="#fff" stroke-width="3"/>
   ${text(0,y+dy,name,glass,25,halo)}
   ${live?`<rect x="-30" y="${y+(i===3?-17:-48)}" width="60" height="68" fill="transparent"/>`:''}`
  }
  const col=[teal,glass,steel][i];
  const width=[T(72,104),T(136,90),T(78,112)][i],dx=-width/2+13;
  const dots=Array.from({length:6},(_,j)=>`<circle cx="${dx+j%2*6}" cy="${23+Math.floor(j/2)*6}" r="1.8" fill="${col}"/>`).join('');
  return `${live?`<rect class="sb-label" x="${-width/2}" y="8" width="${width}" height="43" rx="12" fill="#fff" stroke="${col}" stroke-opacity=".38" stroke-width="1.6"/>${dots}`:''}
   ${text(live?10:0,36,name,col,live?20:23)}
   ${live?`<rect x="${-width/2}" y="3" width="${width}" height="56" fill="transparent"/><rect x="-37" y="45" width="74" height="${[169,255,336][i]}" rx="14" fill="transparent"/>`:''}`
 }
 function compute(u,z,f=10){
  const r=optics(u,z,f),xs=coords(u,z,f,centre);
  const diagram=drawing(u,z,f,centre,r)+names().map((n,i)=>`<g transform="translate(${px(xs[i])} 0)">${grip(i,n,false)}</g>`).join('');
  return {read:readings(r),explain:explain(u,z,f,r),svg:`<g transform="translate(0 2) scale(.68181818)">${diagram}</g>`}
 }
 // Pointer coordinates, keyboard movement and range controls use one bench.
 // Moving O keeps both end points fixed. Moving either focus changes f alone.
 function limits(i,u,z,f,c){
  const A=c-u,B=c+z;
  return [
   [Math.max(0,c-hi),c-lo],
   [Math.max(fMax,A+lo,B-hi),Math.min(length-fMax,A+hi,B-lo)],
   [c+lo,Math.min(length,c+hi)],
   [c-fMax,c-fMin],[c+fMin,c+fMax]
  ][i]
 }
 function shift(start,i,dx){
  const {u,z,f,c}=start;
  const x=coords(u,z,f,c)[i],step=i>=3 ? .5 : 1;
  const d=clamp(x+step*Math.round(dx/step),...limits(i,u,z,f,c))-x;
  if(i===0)return [u-d,z,f,c];
  if(i===1)return [u+d,z-d,f,c+d];
  if(i===2)return [u,z+d,f,c];
  return [u,z,f+(i===3?-d:d),c]
 }
 function markup(){
  return `<svg class="sb-scene" xmlns="http://www.w3.org/2000/svg" viewBox="-18 0 916 450" role="group" aria-label="${txt(title)}" font-family="Inter, Arial, sans-serif">
   <g class="sb-drawing"></g>
   ${names().map((name,i)=>`<g class="sb-grip" data-part="${i}" tabindex="0" role="slider" aria-orientation="horizontal" aria-label="${i>=3?T('Tiêu điểm ','Focal point ')+name:T('Vị trí ','Position of ')+name.toLowerCase()}">${grip(i,name,true)}</g>`).join('')}
  </svg>`
 }
 function showNumbers(el,r){
  el.innerHTML=readings(r).map(([key,val])=>`<div><span>${txt(key)}</span><strong>${dataVal(val)}</strong></div>`).join('');
  el.classList.toggle('sb-ok',r.ok)
 }
 function attach(root,s,probe=false){
  const host=root.closest('.expGrid');
  const inputs=controls.map((_,i)=>$('#'+(probe?'mv':'var')+i,host));
  let big=null;
  if(!probe){
   const panel=root.closest('.expPanel');
   panel.classList.add('sb-lab');
   const knobs=$('.knobs',panel);
   knobs.prepend(inputs[2].closest('.knob'));
   // Earlier entries only had two distances and used the old fixed f of 10 cm.
   if(s.rows.some(row=>row.length===2)){
    for(const row of s.rows)if(row.length===2)row.push(10);
    $('#journal',panel).innerHTML=journal(id)
   }
  }else host.classList.add('sb-probe');
  const state=()=>({u:s.values[0],z:s.values[1],f:s.values[2],c:s.centre});
  function update(a){
   const [u,z,f,c]=a;
   if(s.centre===c&&s.values[0]===u&&s.values[1]===z&&s.values[2]===f)return;
   s.centre=c;
   inputs.forEach((inp,i)=>{inp.value=a[i]});
   if(probe)drawMeter();else drawLab()
  }
  function wire(container){
   container.innerHTML=markup();
   const svg=$('.sb-scene',container),drawingLayer=$('.sb-drawing',svg);
   const grips=$$('.sb-grip',svg);
   let drag=null;
   function pos(e){
    const mat=svg.getScreenCTM();
    if(!mat)return null;
    return new DOMPoint(e.clientX,e.clientY).matrixTransform(mat.inverse()).x/unit
   }
   function move(e){
    if(!drag||e.pointerId!==drag.pointer)return;
    const p=pos(e);
    if(p!==null)update(shift(drag.start,drag.part,p-drag.x))
   }
   function drop(e){
    if(!drag||e.pointerId!==drag.pointer)return;
    if(e.type==='pointerup')move(e);
    const g=drag.g;drag=null;
    g.classList.remove('sb-held');
    if(g.hasPointerCapture(e.pointerId))g.releasePointerCapture(e.pointerId)
   }
   for(const [i,g] of grips.entries()){
    g.addEventListener('pointerdown',e=>{
     if(drag||!e.isPrimary||e.button!==0)return;
     const x=pos(e);if(x===null)return;
     e.preventDefault();
     g.focus({preventScroll:true});
     g.setPointerCapture(e.pointerId);
     drag={g,part:i,x,start:state(),pointer:e.pointerId};
     g.classList.add('sb-held')
    });
    g.addEventListener('pointermove',move);
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])g.addEventListener(evt,drop);
    g.addEventListener('keydown',e=>{
     if(drag||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();e.stopPropagation();
     const sign=e.key==='ArrowLeft'||e.key==='Home'?-1:1;
     const step=e.key==='Home'||e.key==='End'?length:e.shiftKey?5:i>=3 ? .5 : 1;
     update(shift(state(),i,sign*step))
    })
   }
   return (u,z,f,c,r)=>{
    drawingLayer.innerHTML=drawing(u,z,f,c,r);
    const xs=coords(u,z,f,c);
    const descriptions=[txt(controls[0][0])+' '+cm(u),cm(u)+' / '+cm(z),txt(controls[1][0])+' '+cm(z),'f = '+cm(f),'f = '+cm(f)];
    grips.forEach((el,i)=>{
     const [min,max]=limits(i,u,z,f,c);
     el.setAttribute('transform',`translate(${px(xs[i])} 0)`);
     el.setAttribute('aria-valuemin',min);el.setAttribute('aria-valuemax',max);
     el.setAttribute('aria-valuenow',xs[i]);el.setAttribute('aria-valuetext',descriptions[i])
    })
   }
  }
  const paint=wire(root);
  function sync(values){
   s.values=values;
   const [u,z,f]=values;
   // Only the side sliders can pan the view, when a longer interval needs space.
   s.centre=clamp(s.centre??centre,Math.max(fMax,u),length-Math.max(fMax,z));
   const r=optics(u,z,f);
   paint(u,z,f,s.centre,r);
   if(probe)return;
   showNumbers($('#instruments',host),r);
   const note=$('#labWhy',root.closest('.expPanel')),newText=dual(explain(u,z,f,r));
   if(note.innerHTML!==newText)note.innerHTML=newText;
   if(big){
    big.paint(u,z,f,s.centre,r);showNumbers(big.out,r)
   }
  }
  function expand(){
   const dlg=$('#modal');
   modal(`<h2>${txt(title)}</h2><div class="sb-big"></div><div class="instruments"></div>`,'zoom sb-dialog');
   big={paint:wire($('.sb-big',dlg)),out:$('.instruments',dlg)};
   dlg.addEventListener('close',()=>{big=null},{once:true});sync(s.values)
  }
  root.optics={sync,expand};
  return root.optics
 }
 labSet(id,title,task,controls,compute);
 labs[id].interactive={
  mount(s){
   const host=$('#lab');
   (host.optics||attach(host,s)).sync(s.values)
  },
  meter(values){
   const host=$('#probe');
   (host.optics||attach(host,{values},true)).sync(values)
  },
  action(a,v,el,s){
   if(a==='labReset')s.centre=centre;
   if(a==='labBig'){$('#lab').optics.expand();return true}
   return false
  },
  sample:s=>s.values
 }
})();
