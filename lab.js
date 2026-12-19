'use strict';
const labs=Object.create(null),spaces=Object.create(null);
function labSet(id,title,task,controls,compute){labs[id]={title,task,controls,compute}}
// A prompted choice has no answer until the student selects one.
const defaults=c=>c.map(a=>a.prompt?null:a.length===3?a[2]:a[4]);
const choiceOrder=c=>c.order||c[1].map((_,j)=>j);
const needsAnswer=(a,values)=>a.controls.some((c,i)=>c.prompt&&values[i]==null);
const num=n=>Number(n.toFixed(3)).toLocaleString(lang?'en-US':'vi-VN',{maximumFractionDigits:3});
const labState=id=>spaces[id]??={values:defaults(labs[id].controls),rows:stored('log2:'+id,[])};
const labelVal=(c,v)=>c.length===3?txt(c[1][v]):num(v)+' '+esc(c[5]);
const dataVal=v=>Array.isArray(v)?txt(v):esc(v);
function graphFrame(id,r){
 return `<svg role="img" class="labSVG" aria-label="${txt(labs[id].title)}" viewBox="0 0 600 310" xmlns="http://www.w3.org/2000/svg"><title>${txt(labs[id].title)}</title>${r.svg}</svg>`
}
function labView(id){
 const a=labs[id],s=labState(id),vars=a.controls;
 if($('#lab')?.dataset?.lesson!==id)vars.forEach((c,i)=>{if(c.prompt)s.values[i]=null});
 const waiting=needsAnswer(a,s.values);
 return `<div class="panel expPanel">
 <div class="spread expTitle"><h2>${ico('lab',24)}${txt(a.title)}</h2><span>${T('Mô hình minh hoạ','Illustrative model')}</span></div>
 <p class="task">${dual(a.task)}</p>
 <div class="expGrid"><div class="stage"><div id="lab" data-lesson="${id}"></div>${iconBtn('labBig','enlarge',T('Phóng to hình','Enlarge diagram'),'labZoom')}<div class="instruments" id="instruments"${waiting?' hidden':''}></div></div>
 <div class="knobs">${vars.map((c,i)=>`<div class="knob"><div class="spread"><label id="lbl${i}" for="var${i}">${txt(c[0])}</label>${c.length===3?'':`<output for="var${i}" id="out${i}"></output>`}</div>
 ${c.length===3?`<div class="segments" role="group" aria-labelledby="lbl${i}">${choiceOrder(c).map(j=>button('switchLab',txt(c[1][j]),'',i+'-'+j,`aria-pressed="${j===s.values[i]}"`)).join('')}</div>`:`<input data-lab="${i}" id="var${i}" type="range" min="${c[1]}" max="${c[2]}" step="${c[3]}" value="${s.values[i]}"><div class="ends"><span>${labelVal(c,c[1])}</span><span>${labelVal(c,c[2])}</span></div>`}</div>`).join('')}
 <div class="actions">${experimentButton(id)}${button('record',ico('practice',18)+T('Ghi kết quả','Record'),'primary','',waiting?'disabled':'')+button('labReset',T('Đặt lại','Reset'),'secondary')}</div></div></div>
 <div class="labFinding"${waiting?' hidden':''}><strong>${ico('bulb')}${T('Giải thích hiện tượng','What is happening?')}</strong><div id="labWhy" aria-live="polite"></div></div><div id="journal">${waiting?'':journal(id)}</div>
 <details class="labSource"><summary>${T('Đối chiếu với hình trong sách','Compare with the textbook')}</summary>${figure(byId[id])}</details>
 <div class="actions end">${button('pane',ico('practice')+T('Luyện tập','Practice'),'primary','quiz')}</div></div>`
}
function drawLab(){
 const id=here.id,a=labs[id],s=labState(id);
 for(const inp of $$('input[data-lab]')){
  const i=+inp.dataset.lab;s.values[i]=+inp.value;const label=labelVal(a.controls[i],+inp.value);
  $('#out'+i).innerHTML=label;inp.setAttribute('aria-valuetext',$('#out'+i).textContent)
 }
 if(a.interactive && $('#lab')?.nodeType===1)return a.interactive.mount(s);
 const r=a.compute(...s.values);
 $('#lab').innerHTML=graphFrame(id,r);
 const readings=$('#instruments'),why=$('#labWhy');
 if(a.controls.some(c=>c.prompt)){
  const pending=!!r.pending;
  readings.hidden=pending;
  const panel=$('.labFinding');
  panel.hidden=pending;
  $('.expPanel [data-act="record"]').disabled=pending;
  $('#journal').innerHTML=pending?'':journal(id);
 }
 readings.innerHTML=r.read.map(([k,v])=>`<div><span>${txt(k)}</span><strong>${dataVal(v)}</strong></div>`).join('');
 why.innerHTML=r.pending?'':(r.feedback?'<b>'+txt(r.feedback)+'. </b>':'')+dual(r.explain)
}
function journal(id){
 const a=labs[id],s=labState(id);
 if(!s.rows.length)return '';
 return `<div class="spread recordHeader"><h3>${T('Sổ quan sát','Lab notebook')} · ${s.rows.length}/8</h3>${button('emptyLog',T('Xoá bảng','Clear table'),'link')}</div><div class="log"><table><thead><tr><th>${T('Lần','Trial')}</th><th>${T('Điều kiện','Settings')}</th><th>${T('Kết quả','Readings')}</th></tr></thead><tbody>${s.rows.map((vs,k)=>`<tr><th>${k+1}</th><td>${vs.map((v,i)=>`<div>${txt(a.controls[i][0])} · <b>${labelVal(a.controls[i],v)}</b></div>`).join('')}</td><td>${a.compute(...vs).read.map(([l,v])=>`<div>${txt(l)} · <b>${dataVal(v)}</b></div>`).join('')}</td></tr>`).join('')}</tbody></table></div>`
}
function actLab(a,v,el){
 const id=here.id,s=labState(id);
 animStop();
 if(labs[id].interactive?.action(a,v,el,s))return;
 if(a==='switchLab'){
  const [i,j]=v.split('-').map(Number),vars=labs[id].controls;
  if(!vars[i].prompt&&s.values[i]!==j){
   vars.forEach((c,k)=>{
    if(!c.prompt)return;
    s.values[k]=null;
    for(const b of $$('button', $(`[aria-labelledby="lbl${k}"]`)))b.setAttribute('aria-pressed','false')
   })
  }
  s.values[i]=j;
  for(const b of $$('button',el.parentElement))b.setAttribute('aria-pressed',String(b===el));drawLab()
 }else if(a==='labReset'){s.values=defaults(labs[id].controls);render()}
 else if(a==='labBig')modal(graphFrame(id,labs[id].compute(...s.values)),'zoom fullscreenDiagram');
 else{
  if(a==='emptyLog')s.rows=[];
  if(a==='record'){
   const sample=labs[id].interactive?.sample(s)??s.values;
   if(needsAnswer(labs[id],sample))return;
   if(s.rows.some(r=>r.every((z,i)=>z===sample[i])))return notice(T('Đã ghi lần thử này. Hãy đổi một điều kiện.','Already recorded. Change one setting.'));
   if(s.rows.length===8)s.rows.shift();
   s.rows.push([...sample]);notice(T('Đã ghi vào sổ quan sát.','Saved to the lab notebook.'))
  }
  put('log2:'+id,s.rows);$('#journal').innerHTML=journal(id)
 }
}

labSet('9-8',['Dựng ảnh qua thấu kính','Construct a lens image'],['Đổi loại kính và đưa vật từ ngoài 2F đến gần O. Khi nào hứng được ảnh trên màn? Tia nét đứt là đường kéo dài.','Switch lenses and bring the object from beyond 2F towards O. When can a screen capture the image? Dashed lines are backward extensions.'],[
 [['Loại kính','Lens type'],[['Hội tụ','Converging'],['Phân kì','Diverging']],0],
 [['Khoảng cách vật','Object distance'],3,45,1,15,'cm'],
 [['Độ lớn tiêu cự','Focal length magnitude'],6,15,1,10,'cm']
],(div,u,F)=>{
 const f=div?-F:F, v=u===f?null:f*u/(u-f),m=v===null?0:-v/u;
 const s=Math.min(244/Math.max(u,Math.abs(v||0),F+2),107/Math.max(3,3*Math.abs(m)));
 const o=300,b=150,x=o-u*s,y=b-3*s,xi=o+(v||0)*s,yi=b-3*m*s;
 const bl='#1963d5',te='#008371',red='#db4a32',purple='#8046b3';
 const line=(x,y,w,h,c='#7791ab',dash=0)=>`<path d="M${x} ${y}L${w} ${h}" stroke="${c}" stroke-width="2.3" stroke-dasharray="${dash?'6 4':'none'}" fill="none"/>`;
 const txtAt=(a,b,t,c='#263d52')=>`<text x="${a}" y="${b}" fill="${c}" font-size="16" text-anchor="middle" font-weight="650" stroke="#f7fbff" stroke-width="4" paint-order="stroke">${t}</text>`;
 const arrow=(a,h,c,k)=>{const dir=Math.sign(b-h);return line(a,b,a,h,c)+`<path d="M${a} ${h}l-5 ${dir*8}h10Z" fill="${c}"/>`+txtAt(a,h-dir*9+(dir<0?10:0),'B'+k,c)+txtAt(a,b+dir*21+(dir<0?5:0),'A'+k,c)};
 let svg=`<path d="${div?'M278 14Q312 150 278 296H322Q288 150 322 14Z':'M300 8Q266 150 300 299Q334 150 300 8Z'}" fill="#bfe6ff" stroke="#66b3e4" stroke-width="2"/>`+line(10,b,590,b)+txtAt(307,192,'O');
 for(const d of [-1,1]){const X=o+d*s*F;svg+=line(X,144,X,156)+txtAt(X,d<0?(Math.abs(X-x)<26||Math.abs(X-xi)<25?212:176):128,d===(div?-1:1)?'F′':'F')}
 const end1=Math.min(280,(f>0?142+3*s:138-3*s)*F/3),end2=Math.min(280,142*u/3);
 svg+=line(x,y,o,y,red)+line(o,y,o+end1,y+end1*3/f,red)+line(x,y,o+end2,b+end2*3/u,te);
 const tick=(a,h,z,c)=>`<path d="M-6 -4L2 0L-6 4" transform="translate(${a} ${h}) rotate(${Math.atan(z)*180/Math.PI})" fill="none" stroke="${c}" stroke-width="2.8"/>`;
 svg+=tick(o+end1*.64,y+end1*.64*3/f,3/f,red)+tick(o+end2*.46,b+end2*.46*3/u,3/u,te);
 if(v<0)svg+=line(o,y,xi,yi,red,1)+line(o,b,xi,yi,te,1);
 svg+=arrow(x,y,bl,'');if(v!==null)svg+=arrow(xi,yi,purple,'′');
 const type=v===null?['Ở vô cực','At infinity']:v<0?['Ảnh ảo','Virtual']:['Ảnh thật','Real'];
 return {svg,read:[[['Loại ảnh','Image type'],type],[['Cách kính','Lens to image'],v===null?'∞':num(Math.abs(v))+' cm'],[['Độ phóng đại','Size ratio'],v===null?'—':num(Math.abs(m))+'×']],explain:v===null?['Vật ở tiêu điểm. Các tia ló song song nên không có ảnh trên màn đặt ở khoảng cách hữu hạn.','With the object at the focus, parallel emerging rays cannot form a sharp image on a screen at any finite distance.']:v<0?['Các đường kéo dài gặp nhau phía vật. Ảnh ảo cùng chiều, '+(div?'nhỏ hơn':'lớn hơn')+' vật và không hứng được trên màn.','The backward extensions meet on the object side. The upright virtual image is '+(div?'smaller':'larger')+' than the object and cannot be projected onto a screen.']:['Hai tia ló cắt nhau ở phía bên kia kính. Ảnh thật ngược chiều, '+(u===2*f?'bằng':u>2*f?'nhỏ hơn':'lớn hơn')+' vật và hứng được trên màn.','The rays meet on the opposite side. The real, inverted image is '+(u===2*f?'the same size as':u>2*f?'smaller than':'larger than')+' the object and can be projected onto a screen.']}
});
