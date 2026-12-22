'use strict';
Object.assign(paths,{phone:'M6 3h3l2 5-2.5 2a14 14 0 0 0 5.5 5.5l2-2.5 5 2v3c0 2-1 3-3 3A17 17 0 0 1 3 6c0-2 1-3 3-3Z',mail:'M3 5h18v14H3ZM3 6l9 7 9-7',school:'M2 9l10-6 10 6-10 6ZM6 12v6q6 5 12 0v-6M22 9v8',stop:'M6 6h12v12H6Z',play:'M6 4l14 8-14 8Z'});
function guideCitation(g='6–9'){
 return T(
  `Bộ Giáo dục và Đào tạo (2026). <cite>Tài liệu hướng dẫn triển khai dạy học cấp trung học cơ sở bằng tiếng Anh – Môn Khoa học tự nhiên ${g}</cite>. Bản hoàn thiện sau thẩm định.`,
  `Ministry of Education and Training, Viet Nam (2026). <cite>Guidelines for Teaching Natural Science in English at Lower Secondary Level, ${g==='6–9'?'Grades':'Grade'} ${g}</cite>. Edition finalised after review.`
 )
}
function credits(){
 return `<div class="byline"><div class="author"><div class="orb">${ico('school',33)}</div><div><small>${T('Xây dựng bởi','Created by')}</small><strong>${T('Thầy Giang Tấn Linh','Giang Tấn Linh')}</strong><span>${T('Giáo viên Trường THCS Trần Huỳnh, Bạc Liêu','Teacher at Trần Huỳnh Secondary School, Bạc Liêu')}</span></div></div>
 <div class="reach"><a href="mailto:linhtangiang@gmail.com">${ico('mail',22)}<span><small>Email</small>linhtangiang@gmail.com</span></a><a href="tel:0396115155">${ico('phone',22)}<span><small>${T('Điện thoại','Phone')}</small>0396115155</span></a></div></div>
 <section class="sourceNote" id="nguon-hoc-lieu" aria-labelledby="sourceTitle">
 <h2 id="sourceTitle">${ico('book',21)}${T('Nguồn học liệu','Learning resources')}</h2>
 <p>${T('Học liệu song ngữ trên SciBridge được biên soạn dựa trên bộ tài liệu hướng dẫn dạy học môn Khoa học tự nhiên lớp 6–9 bằng tiếng Anh của Bộ Giáo dục và Đào tạo (bản hoàn thiện sau thẩm định, 2026).','SciBridge’s bilingual resources draw on the 2026 guides to teaching Natural Science in English for Grades 6–9 from Viet Nam’s Ministry of Education and Training. This edition was finalised after review.')}</p>
 ${bookDescription()}
 </section>
 <div class="footLinks"><span>SciBridge · ${T('Khoa học tự nhiên 6–9','Natural Science 6–9')}</span>${button('about',T('Học liệu và hướng dẫn','Sources and help'),'link')}</div>`
}
function referenceTitles(l){
 if(!l?.refs?.length)return '';
 return `<h3>${T('Tài liệu tham khảo','References')} · ${level(l.g)} · ${lessonNum(l)}</h3>
 <ul class="referenceTitles">${l.refs.map(([title])=>`<li>${esc(title)}</li>`).join('')}</ul>`
}
function citations(l){
 const worksheet=l.id==='7-1'
  ? T('Phần bài tập trong Natural Sciences 7 bắt đầu từ Bài 2. Bài 1 sử dụng sách giáo khoa và tài liệu bổ trợ.','The worksheets in Natural Sciences 7 start with Lesson 2. Lesson 1 uses the textbook and supplementary sources.')
  : `${T('Bài tập tham khảo phần','Practice draws on')} <span lang="en">B. WORKSHEET · Natural Sciences ${l.g} · Lesson ${l.n}</span>.`;
 return `<details class="sourcePanel"><summary>${T('Nguồn học liệu và câu hỏi','Lesson and practice sources')}</summary>
 <p>${T('SGK Khoa học tự nhiên','Natural Science textbook')} ${l.g} · <span lang="vi">Kết nối tri thức với cuộc sống</span> · ${T('trang','page')} ${l.p} · ${lessonNum(l)}</p>
 ${l.id==='7-1'?'':`<p>${guideCitation(l.g)}</p>`}
 <p>${worksheet}</p>${bookReferences(l,true)}</details>`
}
let slide=0,quickChoice=null,displayAll=false;
function slides(l){
 const n=l.ideas.length,idx=Math.min(slide,n-1),p=l.ideas[idx],a=labs[l.id];
 const last=idx===n-1;
 const tag=`<span class="slideTag">${ico('layers',19)}${T('Kiến thức trọng tâm','Key ideas')} <b>${idx+1} / ${n}</b></span>`;
 const nav=`<div class="spread slideMenu">${tag}${button('allIdeas',ico(displayAll?'layers':'list',17)+T(displayAll?'Xem slide':'Xem tất cả',displayAll?'Slides':'All ideas'),'link')}</div>`;
 if(displayAll)return `<div class="learning"><div class="panel ideas">${nav}${l.ideas.map(p=>`<div class="idea"><i></i><div>${dual(p)}</div></div>`).join('')}<div class="actions">${button('pane',ico('lab')+T('Thử mô phỏng','Try simulation'),'primary','lab')}</div></div><div class="panel visual"><h2>${T('Quan sát hình','Observe')+iconBtn('zoom','enlarge',T('Phóng to','Enlarge'))}</h2>${figure(l)}</div></div>`;
 const words=l.vocab.map((w,i)=>[w,i]).sort(([u,i],[v,j])=>{const rank=(w,i)=>[0,1].some(k=>(' '+fold(p[k])+' ').includes(' '+fold(w[k])+' '))?0:1+((i-idx*2+l.vocab.length*2)%l.vocab.length);return rank(u,i)-rank(v,j)}).slice(0,3);
 const r=labState(l.id);
 const visual=idx===0?`<div class="bookShot"><div class="spread"><h3>${T('Quan sát hình','Observe')}</h3>${iconBtn('zoom','enlarge',T('Phóng to','Enlarge'))}</div>${figure(l)}</div>`:last?
 `<div class="slideModel">${button('pane',graphFrame(l.id,a.compute(...r.values.map((v,i)=>a.controls[i].prompt?null:v))),'miniLab','lab')}<div class="modelName">${ico('lab',18)}${txt(a.title)}</div>${button('pane',T('Thử mô phỏng','Open simulation'),'primary','lab')}</div>`:
 `<div class="quickBox"><img src="media/cards/${l.art}.webp" alt=""><div class="quickBody">${quickCheck(l,idx)}</div></div>`;
 return `<div class="panel deck">${nav}<div class="slideStory" aria-live="polite"><div class="storyCopy">
 <div class="ideaWords">${dual(p)}</div>
 <div class="termBox"><span>${T('Chạm để xem nghĩa và nghe','Tap to reveal and listen')}</span><div class="termChips">${words.map(([w,i])=>button('term',txt(w,1-lang),'termChip',i)).join('')}</div></div>
 </div><div class="storyMedia">${visual}</div></div>
 <div class="slideBottom">${button('slide',T('Trang trước','Previous'),'secondary',idx-1,idx===0?'disabled':'')}<div class="dots">${l.ideas.map((_,i)=>button('slide','<span></span>',idx===i?'current':'',i,`aria-label="${T('Trang ','Slide ')}${i+1}" aria-pressed="${idx===i}"`)).join('')}</div>
 ${last?button('pane',T('Học từ vựng','Vocabulary'),'primary','vocab'):button('slide',T('Trang sau','Next slide'),'primary',idx+1)}</div></div>
 <div class="deckLinks">${button('pane',ico('lab')+'<span>'+T('Khám phá mô phỏng','Explore simulation')+'</span>','deckLink','lab')}${button('pane',ico('words')+'<span>'+l.vocab.length+T(' từ vựng',' terms')+'</span>','deckLink','vocab')}${button('pane',ico('practice')+'<span>'+l.quiz.length+T(' câu luyện tập',' questions')+'</span>','deckLink','quiz')}</div>`
}
function quickCheck(l,i){
 const q=l.quiz[(i-1)%8],order=q.previewOrder??=shuffle([0,1,2]);
 return `<h3>${ico('bulb',18)}${T('Thử sức nhanh','Quick check')}</h3><p>${dual(q.q)}</p>
 <div class="quickChoices">${order.map(n=>button('quick',dual(q.a[n]),quickChoice==null?'':n===0?'correct':n===quickChoice?'wrong':'',n,quickChoice==null?'':'disabled')).join('')}</div>
 ${quickChoice==null?'':`<div class="quickAnswer">${ico(quickChoice?'close':'check',18)}<div><strong>${quickChoice?T('Xem lại nhé','Try reviewing'):T('Chính xác!','Correct!')}</strong> ${dual(q.why)}</div></div>`}`
}
function learnAction(a,v){
 if(a==='term'){
 const w=here.vocab[+v];return modal(`<div class="pairPop"><div lang="en">${txt(w,1)}${soundButton(w[1],1)}</div><div lang="vi">${txt(w,0)}${soundButton(w[0],0)}</div></div>`)
 }
 if(a==='quick'){quickChoice=+v;return render()}
 if(a==='allIdeas')displayAll=!displayAll;
 if(a==='slide'){slide=Math.max(0,Math.min(here.ideas.length-1,+v));quickChoice=null}
 refreshArea()
}
const typeName=k=>T(...({mc:['Chọn một đáp án','Choose one answer'],tf:['Đúng hay sai?','True or false?'],match:['Chọn khái niệm phù hợp','Identify the concept'],word:['Dịch thuật ngữ','Translate the term'],gap:['Điền vào chỗ trống','Fill in the gap'],complete:['Chọn phần còn thiếu','Complete the statement'],listen:['Nghe và chọn','Listen and choose'],model:['Đọc mô hình','Read the model']})[k]);
const sourceText=q=>({text:'SGK KHTN '+q.l.g+' · '+lessonNum(q.l),sheet:'Natural Sciences '+q.l.g+' · B. WORKSHEET · '+lessonNum(q.l),lab:T('Mô phỏng trong bài','Lesson model'),vocab:T('Từ vựng trong bài','Lesson vocabulary')})[q.src];
function qSource(q){
 if(q.extension)return bookReferences(q.l)+(q.kind==='gap'?soundButton(q.l.reading.text[1],1,true):'');
 const label=sourceText(q);
 return label?`<div class="qFoot">${esc(label)}</div>`:''
}
// A model question may predate an added control. Keep its original settings
// and supply the default only for the new, trailing controls.
function modelSettings(q){
 const cs=labs[q.l.id].controls;
 return q.vs.length===cs.length?q.vs:q.vs.concat(defaults(cs).slice(q.vs.length))
}
function qVisual(q,answered=false){
 if(q.kind==='listen')return `<div class="hearLine">${soundButton(q.word[q.voice],q.voice,true)}<details ${answered?'open':''}><summary>${T('Hiện từ nếu không nghe được','Show word if audio is unavailable')}</summary><b>${txt(q.word,q.voice)}</b></details></div>`;
 if(q.kind!=='model')return '';
 const lab=labs[q.l.id],settings=modelSettings(q).map((v,i)=>lab.controls[i].prompt?null:v);
 const obs=lab.compute(...settings);
 return `<div class="quizModel"><div class="qVars">${settings.map((v,i)=>v==null?null:txt(lab.controls[i][0])+' · '+labelVal(lab.controls[i],v)).filter(Boolean).map(x=>'<span>'+x+'</span>').join('')}</div>${graphFrame(q.l.id,obs)}${answered?'':button('probe',ico('lab',18)+T('Thử đo trên mô phỏng','Measure in the simulation'),'secondary')}</div>`
}
function orderQ(q){
 return q.kind==='tf'?(q.a[0][1]==='True'?[0,1]:[1,0]):shuffle(q.a.map((_,i)=>i))
}
function saveDraft(){
 const t=test;if(!here||!t||t.retryErrors||t.type==='books'||t.amount!==here.quiz.length)return;
 put('draft2:'+here.id,t.done?null:{i:t.i,ids:t.items.map(q=>q.pos),orders:t.items.map(q=>q.order),choices:t.choices})
}
function fullTest(l){
 let t=makeTest([l],l.quiz.length,'mixed'),v=stored('draft2:'+l.id,null);
 // Append new questions after a saved round without shuffling any previous answers.
 const count=v?.ids?.length;
 if(count&&(count===l.quiz.length||count===l.reading?.base)&&v.orders?.length===count&&new Set(v.ids).size===count&&v.ids.every(x=>Number.isInteger(x)&&x>=0&&x<count)&&v.choices?.length>0&&v.i<count){
  const kept=v.ids.map((pos,i)=>({...l.quiz[pos],pos,l,order:v.orders[i]}));
  t.items=kept.concat(t.items.filter(q=>q.pos>=count));t.i=v.i;t.choices=v.choices
 }
 return t
}
function soundButton(t,k,large=false){
 const label=k?T('Nghe tiếng Anh','Listen in English'):T('Nghe tiếng Việt','Listen in Vietnamese');
 return button('say',ico('audio',18)+(large?label:k?'EN':'VI'),'soundButton '+(k?'english':'viet'),t,`data-lang="${k}" aria-label="${label} · ${large?T('Từ cần nghe','Audio prompt'):esc(t)}" title="${label}"`)
}
let readSpeed=stored('readRate',.9);
function voiceBar(){
 return `<div class="voiceBar"><span>${ico('audio',19)}${T('Nghe phát âm','Pronunciation')}</span><div>${button('readList',T('Đọc tiếng Việt','Listen in Vietnamese'),'secondary','0')+button('readList',T('Đọc tiếng Anh','Listen in English'),'secondary','1')+button('readSpeed',readSpeed<.85?'0.75×':'1×','secondary','',`aria-label="${T('Đổi tốc độ đọc','Change speech speed')}"`)}</div></div>`
}
function playList(side,el){
 if(el.classList.contains('reading')){stopVoice();return}
 stopVoice(); const bs=$$('.wrow [data-lang="'+side+'"]');
 if(!bs.length)return;
 let i=0;
 const run=()=>{
  if(i>=bs.length||!bs[i].isConnected){stopVoice();return}
  const b=bs[i++];say(b,()=>{if(el.classList.contains('reading'))run()});
  if(!speaking)return;
  el.classList.add('reading');el.dataset.old=side?T('Đọc tiếng Anh','Listen in English'):T('Đọc tiếng Việt','Listen in Vietnamese');
  el.textContent=T('Dừng','Stop')+' · '+i+'/'+bs.length
 };run()
}
function voiceHelp(raw,side){
 const m=$('#modal');
 const msg=side?T('Hãy bật giọng đọc tiếng Anh trên thiết bị rồi thử lại.','Enable an English voice on your device and try again.'):T('Hãy bật giọng đọc tiếng Việt (vi-VN) trên thiết bị rồi thử lại.','Enable a Vietnamese voice (vi-VN) on your device and try again.');
 stopVoice();
 const box=`<div class="voiceHelp"><h3>${esc(raw)}</h3><p>${msg}</p></div>`;
 if(!m.open)modal(box);else{$('.voiceHelp',m)?.remove();m.insertAdjacentHTML('beforeend',box)}
}


function labList(){
 const key=fold(query);
 const group=inChapter().filter(l=>!key||found(l,query)||fold(labs[l.id].title.join(' ')).includes(key));
 return `<div class="toolbar"><h2>${T('Hoạt động tương tác','Interactive activities')} <span class="count">${group.length}</span></h2><div class="filters">${chapterSelect()}</div></div>${!group.length?empty('lab',T('Chưa có kết quả','No results'),T('Đổi từ khoá hoặc thử chương khác.','Try another term or chapter.'),button('resetWords',T('Xem tất cả','Show all'),'secondary')):`<div class="gallery">${group.slice(0,pageLimit).map(l=>{
  const a=labs[l.id],r=a.compute(...defaults(a.controls));
  const g=graphFrame(l.id,r);
  return `<article><a href="${lessonURL(l)}/lab"><div class="gScene">${g}</div><div class="gCopy"><small>${ico('lab',16)}${level(l.g)} · ${lessonNum(l)}</small><h3>${txt(a.title)}</h3><p lang="${sublang(1-lang)}">${txt(a.title,1-lang)}</p></div></a></article>`
 }).join('')}</div>${group.length>pageLimit?`<div class="actions center">${button('more',T('Xem thêm','Show more'),'secondary')}</div>`:''}`}`
}
function labLibrary(){
 return `<div class="pageTop"><h1>${T('Phòng mô phỏng','Simulation lab')}</h1>${searchBox(T('Tìm thí nghiệm, bài học, từ khoá…','Find a model, lesson or term…'))}</div>${gradeBar(true)}<section id="results">${labList()}</section>`
}
function animatedIndex(id){
 const selected={'6-20':0,'6-48':0,'6-52':0,'6-53':0,'7-30':1,'7-33':1,'7-38':1,'8-31':0,'8-34':0,'9-3':0,'9-8':1,'9-39':2,'9-40':0,'9-50':0};
 return selected[id]??labs[id].controls.findIndex(c=>c.length===6&&/^(Time|Day|Frame|Observation day|Progress|Reaction progress|Simulation progress|Time step|Time point|Model time)/i.test(c[0][1]))
}
let animTimer=null;
function animStop(){
 if(animTimer!=null)clearInterval(animTimer);animTimer=null;
 const el=$('[data-act="animateLab"]');
 if(el){el.innerHTML=ico('play',17)+T('Chạy','Play');el.setAttribute('aria-pressed','false')}
}
function playLab(el){
 if(animTimer!=null){animStop();return}
 const id=here.id,i=animatedIndex(id),c=labs[id].controls[i],inp=$('#var'+i);
 if(!c||!inp)return;
 const [,lo,hi,step]=c,n=Math.round((hi-lo)/step);
 let tick=inp.dataset.paused==='1'&&+inp.value<hi?Math.round((+inp.value-lo)/step):0;
 inp.dataset.paused='1';inp.value=lo+tick*step;drawLab();
 el.innerHTML=ico('stop',17)+T('Tạm dừng','Pause');el.setAttribute('aria-pressed','true');
 animTimer=setInterval(()=>{
  if(!inp.isConnected||!here||here.id!==id||pane!=='lab'){animStop();return}
  tick++;inp.value=(lo+tick*step).toFixed(5);drawLab();
  if(tick>=n){inp.dataset.paused='0';animStop()}
 },Math.min(800,Math.max(44,4900/n)))
}
function experimentButton(id){
 const i=animatedIndex(id);if(i<0)return '';
 return button('animateLab',ico('play',17)+T('Chạy','Play'),'secondary playLab','',`aria-pressed="false" title="${txt(labs[id].controls[i][0])}"`)
}
function openMeasure(){
 const q=test.items[test.i],id=q.l.id,a=labs[id];
 if(!q.vs)return;
 const challenge=a.controls.some(c=>c.prompt);
 const target=modelSettings(q);
 const aim=a.controls.map((c,i)=>c.prompt?'':txt(c[0])+' · '+labelVal(c,target[i])).filter(Boolean).join(' / ');
 const widgets=a.controls.map((c,i)=>c.length===3?`<div class="knob"><label for="mv${i}">${txt(c[0])}</label><div class="native"><select data-meter="${i}" id="mv${i}" ${challenge&&!c.prompt?'disabled':''}>${c.prompt?`<option value="" selected disabled>${txt(c.prompt)}</option>`:''}${choiceOrder(c).map(j=>`<option value="${j}" ${!c.prompt&&j===(challenge?q.vs[i]:c[2])?'selected':''}>${txt(c[1][j])}</option>`).join('')}</select>${ico('down',16)}</div></div>`:`<div class="knob"><div class="spread"><label for="mv${i}">${txt(c[0])}</label><output id="mo${i}"></output></div><input data-meter="${i}" id="mv${i}" type="range" min="${c[1]}" max="${c[2]}" step="${c[3]}" value="${c[4]}"></div>`).join('');
 modal(`<h2>${txt(a.title)}</h2><p>${challenge?T('Chọn nguy cơ của biển trong đề để xem kết quả.','Choose the hazard shown on this sign to see the result.'):T('Đặt các thông số theo đề rồi đọc bảng kết quả.','Set the controls as requested, then read the instruments.')}</p><p class="aim">${aim}</p><div class="expGrid"><div class="stage"><div id="probe"></div><div class="instruments" id="measures"></div></div><div>${widgets}</div></div><div class="actions end">${button('dismiss',T('Về câu hỏi','Back to question'),'primary')}</div>`,'zoom tester');drawMeter()
}
function drawMeter(){
 const q=test.items[test.i],a=labs[q.l.id],vs=$$('[data-meter]').map(e=>e.value===''?null:+e.value);
 a.controls.forEach((c,i)=>{if(c.length===6)$('#mo'+i).innerHTML=labelVal(c,vs[i])});
 const r=a.compute(...vs),target=modelSettings(q);
 if(a.interactive?.meter)a.interactive.meter(vs);else $('#probe').innerHTML=graphFrame(q.l.id,r);
 $('#measures').innerHTML=r.read.map(([k,v])=>`<div><span>${txt(k)}</span><strong>${dataVal(v)}</strong></div>`).join('');
 $('.aim').classList.toggle('rightSet',r.matched??(!r.pending&&vs.every((v,i)=>Math.abs(v-target[i])<1e-6)))
}
