// Grade 9 • Lesson 8. Thin lenses in air. A real object is to the left of O.
(()=>{
 'use strict';
 const id='9-8', title=['Dựng ảnh qua thấu kính','Ray diagrams for lenses'];
 const task=['Kéo vật AB hoặc thấu kính. Kéo F hay F′ trên trục chính để đổi tiêu cự. Chọn vị trí vật để so sánh các ảnh.',
             'Drag object AB or the lens. Move F or F′ on the principal axis to change the focal length. Select an object position to compare images.'];
 // The final detent is a saved, finite code for an on-axis point at infinity.
 const minU=3,maxU=48,far=48.5,minF=6,maxF=16;
 const cs=[
  [['Loại kính','Lens type'],[['Hội tụ','Converging'],['Phân kì','Diverging']],0],
  [['Khoảng cách vật','Object distance'],minU,far,.5,15,'cm'],
  [['Độ lớn tiêu cự','Focal length magnitude'],minF,maxF,.5,10,'cm']
 ];
 const cm=n=>num(n)+' cm',clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),snap=x=>Math.round(x*2)/2;
 cs[1].display=n=>n===far?'∞':cm(n);
 const positions=['d → ∞','d > 2f','d = 2f','f < d < 2f','d = f','d < f'];
 const preset=(k,F)=>k===0?far:snap([0,3,2,1.5,1,.5][k]*F);
 const zone=(u,F)=>u===far?0:u>2*F?1:u===2*F?2:u>F?3:u===F?4:5;
 function model(div,u,F){
  const f=div?-F:F, k=zone(u,F),distant=u===far;
  const parallel=!div&&u===F;
  const v=distant?f:parallel?null:u*f/(u-f);
  const m=distant?0:parallel?null:-v/u;
  const virtual=v!==null&&v<0;
  const type=parallel?['Ở vô cực','At infinity']:virtual?['Ảnh ảo','Virtual']:['Ảnh thật','Real'];
  const read=[[['Loại ảnh','Image type'],type],[['Cách kính','Lens to image'],parallel?'∞':cm(Math.abs(v))],[['Độ phóng đại','Size ratio'],parallel?'—':distant?'→ 0':num(Math.abs(m))+'×']];
  let desc,summary;
  if(distant){
   summary=div?['Điểm ảnh ảo tại F′','Virtual point at F′']:['Điểm ảnh thật tại F′','Real point at F′'];
   desc=div?['Từ một điểm ở rất xa trên trục chính, các tia tới song song với trục. Tia ló phân kì, đường kéo dài của chúng gặp nhau tại F′ ở phía vật. Không thể hứng điểm ảnh ảo này trên màn.','Light from a very distant point on the axis arrives as parallel rays. The emerging rays diverge. Their backward extensions meet at F′ on the object side. A screen cannot capture this virtual point.']:
    ['Các tia sáng từ một điểm ở rất xa trên trục chính tới kính song song với trục. Chúng hội tụ tại tiêu điểm ảnh F′. Đặt màn qua F′ để hứng điểm sáng.','Rays from a very distant point on the axis reach the lens parallel to the axis. They converge at F′. A screen through F′ captures the point of light.'];
  }else if(parallel){
   summary=['Tia ló song song','Parallel emerging rays'];
   desc=['Vật ở tiêu điểm F. Hai tia ló song song nên không có ảnh rõ trên màn đặt ở khoảng cách hữu hạn. Hãy kéo vật qua F để so sánh hai phía.','The object is at F. Parallel emerging rays do not form a sharp image on a screen at any finite distance. Move the object across F to compare both sides.'];
  }else if(div){
   summary=['Ảnh ảo, cùng chiều, nhỏ hơn vật','Virtual, upright and smaller'];
   desc=['Kéo dài tia ló màu cam về phía vật theo nét đứt. Nét đứt cắt đường thẳng BO tại B′. Ảnh A′B′ nằm giữa O và F′, cùng phía với vật, luôn cùng chiều, nhỏ hơn vật và không hứng được trên màn.'+(u===F?' Khi d = f, A′ nằm chính giữa O và F′.':''),
    'Trace the orange ray backwards along the dashed line until it meets line BO at B′. Image A′B′ lies between O and F′ on the object side. It is always virtual, upright and smaller. It cannot be projected onto a screen.'+(u===F?' At d = f, A′ is halfway between O and F′.':'')];
  }else if(virtual){
   summary=['Ảnh ảo, cùng chiều, lớn hơn vật','Virtual, upright and larger'];
   desc=['Vật nằm giữa O và F. Hai tia ló phân kì. Kéo dài chúng bằng nét đứt về phía vật, ta tìm được B′. Ảnh ảo cùng chiều, lớn hơn vật và không hứng được trên màn.','The object is between O and F. The emerging rays diverge. Trace them back along the dashed lines to find B′ on the object side. The virtual image is upright, enlarged and cannot be projected onto a screen.'];
  }else{
   const where=k===1?['giữa F′ và 2F′','between F′ and 2F′']:k===2?['tại 2F′','at 2F′']:['ngoài 2F′','beyond 2F′'];
   const size=k===1?['nhỏ hơn vật','smaller than the object']:k===2?['bằng vật','the same size as the object']:['lớn hơn vật','larger than the object'];
   summary=['Ảnh thật, ngược chiều, '+size[0],'Real, inverted and '+size[1]];
   desc=['Hai tia ló cắt nhau tại B′ bên kia thấu kính. A′ nằm '+where[0]+'. Ảnh thật ngược chiều, '+size[0]+' và hứng được trên màn.','The refracted rays meet at B′ on the other side of the lens. A′ is '+where[1]+'. The real image is inverted, '+size[1]+' and can be projected onto a screen.'];
  }
  return {div,u,F,f,k,v,m,parallel,distant,virtual,read,summary,explain:desc}
 }
 const ink='#1b3e60',blue='#195bc6',teal='#007c71',warm='#d15415',purple='#833bb7',pale='#f1f8ff';
 const axis=239,origin=508;
 const line=(x1,y1,x2,y2,c=ink,w=2.6,dash='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const label=(x,y,t,c=ink,size=23,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-weight="700" fill="${c}" font-size="${size}" stroke="${pale}" stroke-linejoin="round" stroke-width="5.5" paint-order="stroke">${t}</text>`;
 function ray(a,b,x,y,c,t=.55,thin=false){
  const angle=Math.atan2(y-b,x-a)*180/Math.PI;
  const w=thin?2.3:3.35;
  return line(a,b,x,y,c,w)+(Math.hypot(x-a,y-b)<38?'':`<path d="M-8 -6L9 0L-8 6L-5 0Z" transform="translate(${a+(x-a)*t} ${b+(y-b)*t}) rotate(${angle})" fill="${c}"/>`)
 }
 function arrow(x,b,y,c,virtual=false){
  const h=Math.abs(b-y),s=Math.sign(b-y),k=Math.min(16,h*.45),bar=Math.min(7,Math.max(3,h*.15));
  return line(x,b,x,y+s*k*.8,c,bar,virtual&&h>24?'7 6':'')+`<path fill="${c}" d="M${x} ${y}l-${k*.6} ${s*k}h${k*1.2}Z"/>`
 }
 function measure(a,b,y,msg,color,fs=23){
  const l=Math.min(a,b),r=Math.max(a,b),t=Math.min(12,(r-l)*.31),mid=clamp((l+r)/2,93,907);
  return `<g class="ln-measure">${line(l+1.5,y,r-1.5,y,color,2.6)}<path fill="${color}" d="M${l} ${y}l${t} -6v12Z M${r} ${y}l-${t} -6v12Z"/>${label(mid,y-12,msg,color,fs)}</g>`
 }
 // A fixed projection during a drag keeps the selected optic under the pointer.
 // On release, fit the rays without making AB ungrabbably small near the focus.
 function frame(r,x=origin,held=null){
  const {F,u,v,m,distant,parallel}=r;
  const wide=!parallel&&!distant&&Math.abs(m)>4.5;
  const left=Math.max(2*F,distant?0:u,wide?0:-v||0),right=Math.max(2*F,wide?0:v||0);
  const s=held?held.scale:Math.min(12.6,862/(left+right));
  const o=held?held.o:clamp(x,69+left*s,931-right*s);
  const a=distant?62:o-u*s,im=parallel?null:o+v*s;
  const overview=wide||(!parallel&&(im<39||im>961));
  const H=overview||parallel||distant?72:Math.min(72,143/Math.max(1,Math.abs(m)));
  return {s,o,a,im,H,overview,fy:axis-H,iy:parallel?null:axis-H*m}
 }
 function lensShape(o,div){
  const path=div?'M-30 -149Q14 0 -30 149H30Q-14 0 30 -149Z':'M0 -149Q-53 0 0 149Q53 0 0 -149Z';
  return `<g transform="translate(${o} ${axis})"><path d="${path}" stroke="#2374c8" stroke-width="4" stroke-linejoin="round" fill="#bce7ff" fill-opacity=".83"/>
   <path d="${div?'M-19 -134Q11 0 -19 134':'M-4 -120Q-37 0 -4 120'}" stroke="#fff" opacity=".85" stroke-width="4" fill="none"/>
   ${line(0,-140,0,141,'#518ebe',1.6,'6 5')}</g>`
 }
 function trace(r,g,step){
  const {u,f,F,distant,virtual}=r,{o,s,H,a,fy,im}=g;
  const b=axis;
  const end=(start,slope)=>Math.min(974-o,slope>0?(410-start)/slope:slope<0?(75-start)/slope:974-o);
  const outgoing=(start,slope,c,t)=>{
   const dx=Math.max(0,end(start,slope));
   return ray(o,start,o+dx,start+dx*slope,c,t)
  };
  if(distant){
   let p='';
   for(const [k,dy] of [-67,67,0].entries()){
    if(k&&step<2)continue;
    const color=[warm,teal,'#5a839d'][k],Y=b+dy;
    p+=ray(28,Y,o,Y,color,.48)+outgoing(Y,-dy/(f*s),color,.39);
    if(virtual)p+=line(o,Y,im,b,color,2.45,'8 7')
   }
   return p
  }
  const slope1=H/(s*f),slope2=H/(s*u);
  let p=ray(a,fy,o,fy,warm,.45)+outgoing(fy,slope1,warm,.32);
  if(step>=2)p+=ray(a,fy,o,b,teal,.6)+outgoing(b,slope2,teal,.66);
  if(virtual){
   const extend=(start,slope,c)=>{
    const dx=Math.min(o-26,slope>0?(start-70)/slope:(405-start)/(-slope),Math.max(o-im+28,r.div?s*F+12:0));
    const x=o-dx,y=start-dx*slope;
    if(c===teal)return r.div?'':line(a,fy,x,y,c,2.75,'8 7');
    return line(o,start,x,y,c,2.75,'8 7')
   };
   p+=extend(fy,slope1,warm);
   if(step>=2)p+=extend(b,slope2,teal);
  }
  return p
 }
 function diagram(r,g,step=3){
  const {div,u,F,v,parallel,virtual,distant}=r;
  const {s,o,a,im,H,fy,iy,overview}=g,b=axis,L=o-s*F,R=o+s*F;
  const show=step===3,finite=show&&!parallel&&!distant&&!overview;
  const Fname=div?'F′':'F',Gname=div?'F':'F′';
  const guide=(x,y1,y2)=>line(x,y1,x,y2,'#9cb4ca',1.8,'5 6');
  let parts=line(18,b,982,b,'#7794ae',2.7);
  if(!distant)parts+=guide(a,b+9,455);
  const stagger=finite&&(virtual||Math.abs(im-a)<427);
  if(finite)parts+=guide(im,virtual?b+9:iy+12,stagger?523:455);
  parts+=guide(L,b+50,347)+guide(o,387,stagger?523:455);
  parts+=lensShape(o,div)+trace(r,g,step);
  for(const dir of [-1,1]){
   const x=o+dir*2*F*s;
   parts+=line(x,b-8,x,b+8,'#466887',3.3)+label(x,b+(dir===1?-20:36),'2'+(dir===1?Gname:Fname),ink,22)
  }
  // Highlight the actual focal interval between the left focus and O.
  parts+=line(L+12,b,o-6,b,blue,3.3)+`<path d="M${L+13} ${b}l11 -6v12Z M${o-6} ${b}l-11 -6v12Z" fill="${blue}"/>`;
  parts+=dot(o,b,5.4,ink)+label(o,b+36,'O');
  for(const [x,name,off] of [[L,Fname,38],[R,Gname,-20]]){
   parts+=dot(x,b,15,'#1e66ba24')+dot(x,b,11,'white')+dot(x,b,8.3,blue)+label(x,b+off,name,blue,24)
  }
  parts+=`<g class="ln-measure">${label(o<220?o+36:o-36,350,'f = '+cm(F),blue,24,o<220?'start':'end')}</g>`;
  const nearFocus=x=>Math.min(...[-2,-1,0,1,2].map(k=>Math.abs(x-o-k*F*s)))<37;
  if(!distant){
   const close=finite&&virtual&&Math.abs(a-im)<43;
   const shift=close?(a<im?-17:17):0;
   parts+=arrow(a,b,fy,blue)+dot(a,b,4.5,blue);
   parts+=label(a+shift,b+(nearFocus(a)||close?68:36),'A',blue,23);
   parts+=label(a+shift,fy-12,'B',blue);
   parts+=measure(a,o,457,'d = '+cm(u),ink)
  }else parts+=label((o+28)/2,123,'d → ∞',blue,25);
  if(finite){
   const close=virtual&&Math.abs(a-im)<43;
   const dx=close?(a<im?18:-18):0;
   parts+=arrow(im,b,iy,purple,virtual)+dot(im,b,4.2,purple);
   const dy=virtual?(nearFocus(im)||close?68:36):(nearFocus(im)?-54:-19);
   const by=virtual?Math.min(iy-13,fy-(div?14:8)):iy+29;
   if(div&&iy-by>37)parts+=line(im,iy-6,im+dx,by+7,'#a574c9',1.9,'4 6');
   parts+=label(im+dx,b+dy,'A′',purple)+label(im+dx,by,'B′',purple);
   parts+=measure(o,im,stagger?523:457,(virtual?'|d′|':'d′')+' = '+cm(Math.abs(v)),purple,22)
  }
  if(show&&distant){
   parts+=dot(im,b,12,purple)+dot(im,b,5,'#fff')+label(im,b+(virtual?-30:52),T('Điểm ảnh','Image point'),purple,22)
  }
  if(show&&parallel)parts+=label((o+972)/2,105,T('Ảnh ở vô cực','Image at infinity'),purple,23);
  if(show&&overview)parts+=label(500,520,T('Xem toàn bộ đường đi của tia sáng ở hình dưới','See the full ray paths below'),purple,21);
  return parts
 }
 // A second, full projection keeps very distant intersections visible without
 // changing the pointer scale on the main drawing near the focal plane.
 function overview(r){
  const {u,F,f,v,m,virtual}=r;
  const left=Math.max(2*F,u,-v),right=Math.max(2*F,v);
  const s=840/(left+right),o=80+left*s,a=o-s*u,im=o+s*v;
  const b=virtual?194:58,H=Math.min(36,125/Math.abs(m)),y=b-H,iy=b-m*H;
  const end=Math.min(959-o,virtual?(206-b)/(H/u/s):(221-b)/(H/u/s)),
        end1=Math.min(959-o,(221-y)/(H/f/s));
  let p=line(28,b,972,b,'#7794ae',2.5)+line(o,Math.max(12,b-H-20),o,Math.min(b+58,226),'#267aca',6);
  p+=ray(a,y,o,y,warm,.45,true)+ray(a,y,o,b,teal,.5,true);
  p+=ray(o,y,o+end1,y+H*end1/(s*f),warm,.45,true)+ray(o,b,o+end,b+H*end/(s*u),teal,.7,true);
  if(virtual)p+=line(o,y,im,iy,warm,2.5,'8 7')+line(a,y,im,iy,teal,2.5,'8 7');
  p+=arrow(a,b,y,blue)+arrow(im,b,iy,purple,virtual);
  p+=label(a-8,y-8,'B',blue)+label(a-8,b+28,'A',blue);
  p+=label(o+10,b+30,'O',ink)+label(im,b+(virtual?28:-12),'A′',purple)+label(im,iy+(virtual?-13:29),'B′',purple);
  p+=label(500,virtual?214:38,(virtual?'|d′|':'d′')+' = '+cm(Math.abs(v)),purple,23);
  return p
 }
 function compute(div,u,F){
  const r=model(div,u,F),g=frame(r);
  const svg=g.overview?`<g transform="translate(110 1) scale(.39)">${diagram(r,g)}<g transform="translate(0 551)">${overview(r)}</g></g>`:
                `<g transform="translate(17 0) scale(.56)">${diagram(r,g)}</g>`;
  return {svg,read:r.read,explain:r.explain}
 }
 function hints(r){
  if(r.distant)return [
   ['Tia tới song song với trục chính. Hãy theo dõi hướng của tia ló.','A ray arrives parallel to the principal axis. Follow the emerging ray.'],
   r.div?['Kéo dài hai tia ló về phía vật. Chúng gặp nhau ở đâu?','Trace the emerging rays backwards. Where do the extensions meet?']:
         ['Các tia tới song song với trục chính. Hai tia ló gặp nhau ở đâu?','The incoming rays are parallel to the principal axis. Where do the emerging rays meet?']
  ];
  return [
   r.div?['Từ B, vẽ tia tới song song với trục chính. Đường kéo dài của tia ló đi qua F′ ở phía vật.','From B, draw a ray parallel to the principal axis. The backward extension of the emerging ray passes through F′ on the object side.']:
         ['Từ B, vẽ tia tới song song với trục chính. Tia ló đi qua tiêu điểm ảnh F′.','From B, draw a ray parallel to the principal axis. The emerging ray passes through the image focus F′.'],
   ['Từ B, vẽ tia qua quang tâm O và truyền thẳng. Hai tia ló cắt nhau, song song hay phải kéo dài mới gặp nhau?','From B, draw a ray straight through the optical centre O. Do the emerging rays meet, run parallel or meet only when traced backwards?']
  ]
 }
 const sides=()=>[T('Vật AB','Object AB'),T('Thấu kính','Lens')];
 const gripName=(i,r)=>i<2?sides()[i]:T('Tiêu điểm ','Focal point ')+((i===2)===!!r.div?'F′':'F');
 function grab(i,r,g){
  const {o,a,s}=g;
  if(i>1)return `<circle class="ln-ring" cx="0" cy="${axis}" r="16" fill="transparent" stroke="transparent"/><rect x="-24" y="${axis-34}" width="48" height="77" rx="22" fill="transparent"/>`;
  const ab=i===0,x=ab?a:o,mid=ab?clamp(a,103,Math.max(103,o-191)):Math.max(294,o),q=mid-x;
  const c=ab?blue:'#086e87',name=ab&&r.distant?T('Vật ở ∞','Object at ∞'):sides()[i];
  const w=ab?(lang?170:152):154;
  let p=ab?`<rect x="${-Math.min(30,s*r.u/2)}" y="${Math.max(65,g.fy-53)}" width="${2*Math.min(30,s*r.u/2)}" height="${axis-g.fy+58}" fill="transparent"/>`:
             '<rect x="-32" y="61" width="64" height="334" fill="transparent"/>';
  if(ab&&!r.distant)p+=line(q,58,0,g.fy-41,'#9bbadd',1.65,'4 6');
  if(!ab)p+=line(q,58,0,90,'#9bbadd',1.65,'4 6');
  let handle='';
  for(let k=0;k<6;k++)handle+=dot(q-w/2+17+k%2*8,26+Math.floor(k/2)*8,2.45,c);
  return p+`<rect x="${q-w/2-5}" y="0" width="${w+10}" height="76" fill="transparent"/><g class="ln-tag"><rect class="ln-pill" x="${q-w/2}" y="10" width="${w}" height="48" rx="17" fill="white" stroke="${c}" stroke-width="2" stroke-opacity=".45"/>${handle}<text x="${q+11}" y="42" fill="${c}" font-size="23" text-anchor="middle" font-weight="700">${name}</text></g>`
 }
 const caseRow=()=>`<div class="ln-cases" role="group" aria-label="${T('Vị trí vật','Object position')}">${positions.map((p,i)=>`<button type="button" data-case="${i}">${esc(p)}</button>`).join('')}</div>`;
 const typeRow=()=>`<div class="ln-types" role="group" aria-label="${txt(cs[0][0])}">${cs[0][1].map((n,i)=>`<button type="button" data-lens="${i}">${txt(n)}</button>`).join('')}</div>`;
 function markup(probe){
  return `${probe?'':`<div class="ln-steps" role="group" aria-label="${T('Các bước dựng ảnh','Construction steps')}">${[1,2,3].map(i=>`<button type="button" data-step="${i}"><b>${i}</b><span></span></button>`).join('')}</div>`}
   <svg class="ln-scene" viewBox="0 0 1000 548" role="group" aria-label="${txt(title)}" xmlns="http://www.w3.org/2000/svg">
    <g class="ln-print" pointer-events="none"></g>
    ${[0,1,2,3].map(i=>`<g class="ln-grip" data-part="${i}" tabindex="0" role="slider" aria-orientation="horizontal"></g>`).join('')}
   </svg>
   <div class="ln-mini" hidden><svg viewBox="0 0 1000 240" role="img" aria-label="${T('Toàn cảnh đường truyền tia sáng','Overview of the light paths')}"></svg></div>
   <div class="ln-caption"></div>`
 }
 function numbers(node,r,step){
  node.innerHTML=r.read.map(([k,v])=>`<div><span>${txt(k)}</span><strong>${step===3?dataVal(v):'—'}</strong></div>`).join('')
 }
 function attach(root,s,probe=false){
  const host=root.closest('.expGrid'),panel=root.closest('.expPanel');
  const inputs=cs.map((_,i)=>$('#'+(probe?'mv':'var')+i,host));
  let big=null,held=null,r,g,selectors=null;
  if(!probe){
   panel.classList.add('ln-lab');
   selectors=document.createElement('div');
   selectors.className='knob ln-presets';
   selectors.innerHTML=`<strong>${T('Vị trí vật','Object position')}</strong>${caseRow()}`;
   inputs[1].closest('.knob').before(selectors)
  }else host.classList.add('ln-probe');
  s.x??=origin;s.step??=3;
  function update(div,u,F){
   s.values[0]=div;
   if(probe)inputs[0].value=div;
   inputs[1].value=u;inputs[2].value=F;
   if(probe)drawMeter();else drawLab()
  }
  function listen(container){
   container.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-case],button[data-step],button[data-lens]');
    if(!btn||held)return;
    if(!probe)animStop();
    const z=btn.dataset;
    if('case' in z){
     s.x=origin;update(r.div,preset(+z.case,r.F),r.F)
    }else if('step' in z){
     s.step=+z.step;sync(s.values)
    }else update(+z.lens,r.u,r.F)
   })
  }
  if(selectors)listen(selectors);
  function mark(container){
   for(const el of $$('[data-case]',container))el.setAttribute('aria-pressed',String(+el.dataset.case===r.k));
   for(const el of $$('[data-lens]',container))el.setAttribute('aria-pressed',String(+el.dataset.lens===r.div))
  }
  function wire(container){
   container.innerHTML=markup(probe);
   listen(container);
   const svg=$('.ln-scene',container),drawing=$('.ln-print',svg),grips=$$('.ln-grip',svg);
   const steps=$$('[data-step]',container),caption=$('.ln-caption',container),mini=$('.ln-mini',container);
   let drag=null;
   const px=e=>{
    const m=svg.getScreenCTM();
    return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x:null
   };
   function shift(base,part,movement){
    const {start,scale,o}=base;
    const dx=movement/scale;
    let {u,F,div,distant}=start;
    let centre=o;
    if(part===0){
     const current=distant?(o-65)/scale:u;
     u=clamp(snap(current-dx),minU,Math.min(maxU,Math.floor((o-34)*2/scale)/2))
    }else if(part===1){
     const lo=44+scale*F,hi=956-scale*F;
     if(distant)centre=clamp(o+movement,lo,hi);
     else{
      const lower=Math.max(minU,Math.ceil((u+(lo-o)/scale)*2)/2);
      const upper=Math.min(maxU,Math.floor((u+(hi-o)/scale)*2)/2);
      u=clamp(snap(u+dx),lower,upper);centre=o+(u-start.u)*scale
     }
    }else{
     const upper=Math.min(maxF,Math.floor(Math.min(o-28,972-o)*2/scale)/2);
     F=clamp(snap(F+dx*(part===2?-1:1)),minF,upper)
    }
    if(centre===g.o&&F===r.F&&u===r.u)return;
    s.x=centre;if(held)held.o=centre;
    update(div,u,F)
   }
   function move(e){
    if(!drag||e.pointerId!==drag.pointer)return;
    const x=px(e);if(x===null)return;
    if(!drag.moved&&Math.abs(x-drag.x)<1.4)return;
    drag.moved=true;
    shift(drag,drag.part,x-drag.x)
   }
   function drop(e){
    if(!drag||e.pointerId!==drag.pointer)return;
    if(e.type==='pointerup')move(e);
    const el=drag.el;drag=null;held=null;
    el.classList.remove('ln-held');
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    sync(s.values)
   }
   grips.forEach((el,i)=>{
    el.addEventListener('pointerdown',e=>{
     if(held||!e.isPrimary||e.button!==0)return;
     const x=px(e);if(x===null)return;
     e.preventDefault();
     if(!probe)animStop();
     el.focus({preventScroll:true});
     el.setPointerCapture(e.pointerId);
     held={scale:g.s,o:g.o};
     drag={el,x,part:i,pointer:e.pointerId,start:r,...held};
     el.classList.add('ln-held')
    });
    el.addEventListener('pointermove',move);
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(evt,drop);
    el.addEventListener('keydown',e=>{
     if(held||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();e.stopPropagation();
     if(!probe)animStop();
     const delta=e.key==='Home'||e.key==='End'?100:e.shiftKey?2:.5;
     shift({start:r,scale:g.s,o:g.o},i,g.s*delta*(['ArrowLeft','Home'].includes(e.key)?-1:1))
    })
   });
   return ()=>{
    const step=s.step;
    drawing.innerHTML=diagram(r,g,step);
    const xx=[g.a,g.o,g.o-g.s*r.F,g.o+g.s*r.F];
    grips.forEach((el,i)=>{
     el.setAttribute('transform','translate('+xx[i]+' 0)');
     el.innerHTML=grab(i,r,g);
     el.setAttribute('aria-label',gripName(i,r));
     el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',1000);
     el.setAttribute('aria-valuenow',Math.round(xx[i]));
     el.setAttribute('aria-valuetext',i<2?'d = '+cs[1].display(r.u):'f = '+cm(r.F))
    });
    const names=r.distant?[T('Tia tới 1','Ray 1'),T('Tia tới 2','Ray 2'),T('Điểm ảnh','Image point')]:
                 [T('Tia song song','Parallel ray'),T('Tia qua O','Ray through O'),T('Dựng ảnh','Image')];
    steps.forEach((b,i)=>{
     b.setAttribute('aria-pressed',String(i===step-1));
     const span=$('span',b);if(span.textContent!==names[i])span.textContent=names[i]
    });
    mini.hidden=!g.overview||step!==3;
    if(!mini.hidden)$('svg',mini).innerHTML=overview(r);
    caption.textContent=step===3?txt(r.summary):step===1?T('Quan sát hướng của tia ló','Observe the emerging ray'):T('Dự đoán vị trí của ảnh','Predict the image position');
    caption.classList.toggle('ln-answer',step===3)
   }
  }
  const paint=wire(root);
  function sync(values){
   s.values=values;
   r=model(...values);g=frame(r,s.x,held);
   paint();
   if(probe)return;
   mark(selectors);
   $$('[data-act="switchLab"]',host).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===r.div)));
   numbers($('#instruments',host),r,s.step);
   const note=$('#labWhy',panel),html=dual(s.step===3?r.explain:hints(r)[s.step-1]);
   if(note.innerHTML!==html)note.innerHTML=html;
   if(big){
    big.paint();mark(big.tools);numbers(big.out,r,s.step)
   }
  }
  function expand(){
   const dlg=$('#modal');
   modal(`<h2>${txt(title)}</h2><div class="ln-tools">${typeRow()}${caseRow()}</div><div class="ln-big"></div><div class="instruments"></div>`,'zoom ln-dialog');
   const tools=$('.ln-tools',dlg);
   listen(tools);
   big={paint:wire($('.ln-big',dlg)),out:$('.instruments',dlg),tools};
   dlg.addEventListener('close',()=>{big=null},{once:true});
   sync(s.values)
  }
  root.lenses={sync,expand};
  return root.lenses
 }
 labSet(id,title,task,cs,compute);
 labs[id].interactive={
  mount(s){const root=$('#lab');(root.lenses||attach(root,s)).sync(s.values)},
  meter(values){const root=$('#probe');(root.lenses||attach(root,{values},true)).sync(values)},
  action(a,v,el,s){
   if(a==='labReset'){s.x=origin;s.step=3}
   if(a==='labBig'){$('#lab').lenses.expand();return true}
   if(a==='record'&&s.step<3){s.step=3;$('#lab').lenses.sync(s.values)}
   return false
  },
  sample:s=>s.values
 }
})();
