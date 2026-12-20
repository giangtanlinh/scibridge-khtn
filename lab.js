'use strict';
const labs=Object.create(null),spaces=Object.create(null);
function labSet(id,title,task,controls,compute){labs[id]={title,task,controls,compute}}
// A prompted choice has no answer until the student selects one.
const defaults=c=>c.map(a=>a.prompt?null:a.length===3?a[2]:a[4]);
const choiceOrder=c=>c.order||c[1].map((_,j)=>j);
const needsAnswer=(a,values)=>a.controls.some((c,i)=>c.prompt&&values[i]==null);
const num=n=>Number(n.toFixed(3)).toLocaleString(lang?'en-US':'vi-VN',{maximumFractionDigits:3});
const labState=id=>spaces[id]??={values:defaults(labs[id].controls),rows:stored('log2:'+id,[])};
const labelVal=(c,v)=>c.display?c.display(v):c.length===3?txt(c[1][v]):num(v)+' '+esc(c[5]);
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
 const control=i=>a.controls[i]??a.interactive?.extraControl?.(i);
 return `<div class="spread recordHeader"><h3>${T('Sổ quan sát','Lab notebook')} · ${s.rows.length}/8</h3>${button('emptyLog',T('Xoá bảng','Clear table'),'link')}</div><div class="log"><table><thead><tr><th>${T('Lần','Trial')}</th><th>${T('Điều kiện','Settings')}</th><th>${T('Kết quả','Readings')}</th></tr></thead><tbody>${s.rows.map((vs,k)=>`<tr><th>${k+1}</th>${a.interactive?.log?.(vs)||`<td>${vs.map((v,i)=>`<div>${txt(control(i)[0])} · <b>${labelVal(control(i),v)}</b></div>`).join('')}</td><td>${a.compute(...vs).read.map(([l,v])=>`<div>${txt(l)} · <b>${dataVal(v)}</b></div>`).join('')}</td>`}</tr>`).join('')}</tbody></table></div>`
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
   if(s.rows.some(r=>r.length===sample.length&&r.every((z,i)=>z===sample[i])))return notice(T('Đã ghi lần thử này. Hãy đổi một điều kiện.','Already recorded. Change one setting.'));
   if(s.rows.length===8)s.rows.shift();
   s.rows.push([...sample]);notice(T('Đã ghi vào sổ quan sát.','Saved to the lab notebook.'))
  }
  put('log2:'+id,s.rows);$('#journal').innerHTML=journal(id)
 }
}
