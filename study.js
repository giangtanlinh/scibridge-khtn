'use strict';
const dual=(p,secondary='second')=>`<span lang="${sublang()}">${txt(p)}</span>${parallel&&p[0]!==p[1]?`<span class="${secondary}" lang="${sublang(1-lang)}">${txt(p,1-lang)}</span>`:''}`;
const toggleParallel=()=>button('parallel',ico('translate',18)+T('Song ngữ','Bilingual')+'<i></i>','parallel','',`aria-pressed="${parallel}"`);
const lessonURL=l=>'#bai/'+l.id;
function studyView(l){
 const tabs=[['learn','book',T('Kiến thức','Key ideas')],['vocab','words',T('Từ vựng','Vocabulary')],['quiz','practice',T('Luyện tập','Practice')]];
 if(labs[l.id])tabs.splice(1,0,['lab','lab',T('Mô phỏng','Simulation')]);
 const next=byId[grade+'-'+(l.n+1)],prev=byId[grade+'-'+(l.n-1)];
 let content='';
 if(pane==='learn')content=slides(l)+bookReading(l);
 else if(pane==='vocab')content=flash?flashView():`<div class="toolbar"><h2>${l.vocab.length} ${T('từ và cụm từ','words and phrases')}</h2>${button('flash',ico('files')+T('Thẻ ghi nhớ','Flashcards'),'secondary')}</div>${voiceBar()}${wordTable(collectWords(),false)}
 <div class="actions end">${button('pane',ico('practice')+T('Bắt đầu luyện tập','Start practice'),'primary','quiz')}</div>`;
 else if(pane==='quiz'){if(!test)test=fullTest(l);content=bookQuizNav(l)+quizView()}
 else content=labView(l.id);
 return `<div class="crumb"><a href="${esc(leaveFor||rootRoute())}">${ico('back',18)}${T('Quay lại','Back')}</a><span>${level()} · ${chapLabel(l)}</span></div>
 <div class="lessonHeading"><div><div class="eyebrow">${lessonNum(l)} <b>·</b> ${T('SGK trang ','Textbook p. ')}${l.p}</div>
 <h1>${txt(l.title)}</h1><div class="subTitle"><span lang="${sublang(1-lang)}">${txt(l.title,1-lang)}</span>${readBtn(l.title[1-lang],1-lang)}</div></div>${saveBtn(l)}</div>
 <div class="studyNav"><div class="tabstrip">${tabs.map(([id,ic,name])=>button('pane',ico(ic,18)+name,pane===id?'on':'',id,`aria-pressed="${pane===id}"`)).join('')}</div>${pane!=='vocab'?toggleParallel():''}</div>
 <section class="studybody">${content}</section>${citations(l)}
 <div class="paging">${prev?`<a class="secondary" href="${lessonURL(prev)}">${T('Bài trước','Previous lesson')}</a>`:'<i></i>'}<a href="${rootRoute()}">${T('Mục lục','Contents')}</a>${next?`<a class="secondary" href="${lessonURL(next)}">${T('Bài tiếp theo','Next lesson')}</a>`:'<i></i>'}</div>`
}
function figure(l,zoom=false){
 const p=l.fig.slice(1),img=`<img src="fig/${l.id}.jpg" alt="${txt(p)}">`;
 return `<figure>${zoom?img:button('zoom',img,'figimage')}<figcaption>${dual(p)}<small>${T('SGK KHTN','Natural Science')} ${l.g} · Kết nối tri thức với cuộc sống · ${T('tr.','p.')} ${l.fig[0]}</small></figcaption></figure>`
}
const wordKey=(l,i)=>l.id+':'+i;
function collectWords(){
 const rows=[];
 for(const l of (here?[here]:inChapter())){
  l.vocab.forEach((p,i)=>{
   const key=wordKey(l,i);
   if(here||((!vocabOnly||!known.has(key))&&(!query||fold(p.join(' ')).includes(fold(query)))))rows.push({p,l,key})
  })
 }
 return rows
}
function wordTable(rows,links=true){
 return `<div class="wordList ${links?'withLink':''}"><div class="wrow wh"><span>English</span><span>Tiếng Việt</span>${links?`<span>${T('Bài học','Lesson')}</span>`:''}<span></span></div>
 ${rows.map(({l,p,key})=>`<div class="wrow">
 <div lang="en"><strong>${txt(p,1)}</strong>${soundButton(p[1],1)}</div>
 <div lang="vi"><span>${txt(p,0)}</span>${soundButton(p[0],0)}</div>
 ${links?`<a class="link" href="${lessonURL(l)}" title="${txt(l.title)}">${lessonNum(l)}</a>`:''}
 ${iconBtn('known','check',known.has(key)?T('Đã thuộc · Bỏ đánh dấu','Learnt · Unmark'):T('Đánh dấu đã thuộc','Mark as learnt'),'tick '+(known.has(key)?'learnt':''),key,18,`aria-pressed="${known.has(key)}"`)}</div>`).join('')}</div>`
}
function dictionary(){
 const all=collectWords();
 return `<div class="toolbar vocabHead"><h2>${all.length} ${T('mục từ','entries')}</h2><div class="filters">${chapterSelect()}${button('unlearnt',T('Chưa thuộc','To learn'),vocabOnly?'selectedBtn secondary':'secondary','',`aria-pressed="${vocabOnly}"`)}${all.length?button('flash',ico('files')+T('Thẻ ghi nhớ','Flashcards'),'primary'):''}</div></div>
 ${all.length?voiceBar()+wordTable(all.slice(0,pageLimit))+(all.length>pageLimit?`<div class="actions center">${button('more',T('Xem thêm','Show more'),'secondary')}</div>`:''):empty('words',T('Không có từ phù hợp','No matching terms'),T('Hãy thử từ khác hoặc thay đổi bộ lọc.','Try a different term or filter.'),button('resetWords',T('Xem tất cả','Show all'),'secondary'))}`
}
function flashView(){
 const f=flash,entry=f.items[f.i];
 if(!entry)return empty('medal',T('Đã ôn xong bộ thẻ','Deck complete'),T('Số từ đã thuộc trong lượt này','Words learnt this round')+' · '+f.items.filter(w=>known.has(w.key)).length+'/'+f.items.length,`<div class="actions center">${button('endFlash',T('Về danh sách từ','Word list'),'secondary')}${button('flash',T('Ôn lại','Study again'),'primary')}</div>`);
 const {l,p}=entry;
 return `<div class="flash panel"><div class="spread">${button('endFlash',ico('back')+T('Danh sách từ','Word list'),'link')}<b>${f.i+1} / ${f.items.length}</b></div>
 <progress max="${f.items.length}" value="${f.i+1}"></progress><div class="recall"><small>${lessonNum(l)} · ${txt(l.title)}</small>
 <div class="bigWord" lang="en">${txt(p,1)}${soundButton(p[1],1)}</div>
 ${f.flipped?`<div class="bigWord meaning" lang="vi">${txt(p,0)}${soundButton(p[0],0)}</div>`:button('flip',T('Xem nghĩa','Reveal meaning'),'secondary')}</div>
 <div class="actions center">${button('rate',T('Cần ôn thêm','Study again'),'secondary','no')+button('rate',ico('check')+T('Đã thuộc','Learnt'),'primary','yes')}</div></div>`
}
function practiceView(){
 const scope=inChapter();if(selectedLesson&&!scope.some(l=>l.id===selectedLesson))selectedLesson='';
 const chosen=selectedLesson?[byId[selectedLesson]]:scope,bookCount=chosen.filter(l=>l.reading).length*2;
 if(!bookCount&&roundType==='books')roundType='mixed';
 const limit=chosen.reduce((n,l)=>n+l.quiz.filter(q=>inType(q,roundType)).length,0);
 const choices=[...new Set([...(roundType==='books'?[2]:[]),5,10,15,20,25,30,32,40,50,Math.min(limit,50)].filter(n=>n<=limit))].sort((a,b)=>a-b);
 if(!choices.includes(size))size=choices.at(-1);
 const select=(id,ops)=>`<div class="native"><select id="${id}">${ops}</select>${ico('down',16)}</div>`;
 return `<div class="pageTop"><h1>${T('Luyện tập','Practice')}</h1><p>${T('Mỗi bài có 32 câu cơ bản. Chọn “Luyện thêm” để chỉ làm các câu vận dụng và điền từ tiếng Anh bổ sung.','Each lesson has 32 core questions. Select Extra practice to focus on new application and English gap-fill questions.')}</p></div>${gradeBar(true)}
 <div class="panel setup">
 <div class="formfield"><span>${T('Chương','Chapter')}</span>${chapterSelect()}</div>
 <label class="formfield">${T('Bài học','Lesson')}${select('scope',`<option value="">${T('Tất cả bài học','All lessons')}</option>`+scope.map(l=>`<option value="${l.id}" ${l.id===selectedLesson?'selected':''}>${lessonNum(l)} · ${txt(l.title)}</option>`).join(''))}</label>
 <label class="formfield">${T('Số câu','Number of questions')}${select('size',choices.map(n=>`<option ${size===n?'selected':''}>${n}</option>`).join(''))}</label>
 <div class="formfield full"><span>${T('Nội dung','Question type')}</span><div class="actions">${[['mixed','Tổng hợp','Mixed'],['science','Kiến thức','Science'],['vocab','Từ vựng','Vocabulary'],...(bookCount?[['books','Luyện thêm · '+bookCount,'Extra practice · '+bookCount]]:[])].map(([k,v,e])=>button('type',T(v,e),'secondary '+(k===roundType?'selectedBtn':''),k,`aria-pressed="${k===roundType}"`)).join('')}</div></div>
 ${!bookCount?`<p class="bk-caption full">${T('Phạm vi này có các câu cơ bản. Chọn bài hoặc chương khác để xem phần luyện thêm.','Only core questions are available here. Choose another lesson or chapter for extra practice.')}</p>`:roundType==='books'?`<p class="bk-caption full">${T('SciBridge biên soạn theo bài học Kết nối tri thức, tham khảo Cambridge và Oxford. Xem nguồn sau khi trả lời.','Written by SciBridge for the Vietnamese lessons with Cambridge and Oxford references shown after each answer.')}</p>`:''}
 <div class="spread full">${toggleParallel()}${button('start',ico('practice')+T('Bắt đầu','Start practice'),'primary')}</div></div>`
}
function inType(q,type){return type==='books'?!!q.extension:type==='mixed'||(type==='vocab')===(q.src==='vocab')}
function makeTest(lessons,amount,type){
 const all=lessons.flatMap(l=>l.quiz.map((q,pos)=>({...q,l,pos}))).filter(q=>inType(q,type));
 const sample=shuffle(all),seen=new Set(),pool=[],extra=[];
 for(const q of sample){
  const k=q.vs?q.l.id+':'+q.pos:q.kind==='listen'?q.voice+q.word[q.voice]:q.q[0];
  if(seen.has(k)){extra.push(q);continue}seen.add(k);pool.push(q)
 }
 if(pool.length<amount)pool.push(...extra);
 let pick=pool.slice(0,amount);
 if(type==='mixed'&&amount>=5){
  const count=Math.round(amount*.8),sci=pool.filter(q=>q.src!=='vocab').slice(0,count),voc=pool.filter(q=>q.src==='vocab').slice(0,amount-sci.length);
  pick=[...sci,...voc];const used=new Set(pick);if(pick.length<amount)pick.push(...pool.filter(q=>!used.has(q)).slice(0,amount-pick.length));pick=shuffle(pick)
 }
 const first=pick.findIndex(q=>q.kind==='mc');
 if(first>0)[pick[0],pick[first]]=[pick[first],pick[0]];
 return {items:pick.map(q=>({...q,order:orderQ(q)})),i:0,choices:[],lessons,amount:pick.length,type,done:false}
}
const points=t=>t.choices.filter(i=>i===0).length;
function finishTest(){
 if(test.done)return;
 const t=test;t.done=true;saveDraft();
 const score=points(t),total=t.items.length,one=t.lessons.length===1?t.lessons[0]:null;
 const scope=one?.title||(chapter!==''?t.lessons[0].ch:null);
 const attempt={grade,scope:t.type==='books'?['Luyện thêm','Extra practice'].map((s,i)=>s+(scope?' · '+scope[i]:'')):scope,correct:score,total};
 put('sessions',[attempt,...stored('sessions',[])].slice(0,10));
 if(one&&!t.retryErrors&&t.type!=='books'){
  const best=Math.max(records[one.id]?.best??0,Math.round(score*100/total));
  records[one.id]={best,score,total};put('scores',records)
 }
}
function quizView(){
 const t=test,total=t.items.length,score=points(t);
 const exit=!here?button('stop',ico('back',17)+T('Chọn nội dung','Practice setup'),'link'):'';
 const head=!here?`<div class="spread quizTop">${exit}${toggleParallel()}</div>`:'';
 if(t.done){
  return head+`<div class="panel results"><div class="gradeScore">${score}<small>/${total}</small></div><h2>${score===total?T('Chính xác tất cả!','All correct!'):T('Kết quả luyện tập','Practice results')}</h2><p>${T('Tỉ lệ trả lời đúng','Accuracy')} · ${Math.round(score*100/total)}%</p><div class="actions center">${score<total?button('missed',T('Luyện lại câu sai','Retry missed questions'),'primary'):''}${button('retry',T('Làm lại','Try again'),'secondary')}${here?button('pane',T('Ôn kiến thức','Review lesson'),'secondary','learn'):button('stop',T('Đổi bộ câu hỏi','New practice'),'secondary')}</div></div>
  <div class="review"><h2>${T('Xem lại đáp án','Review answers')}</h2>${t.items.map((q,i)=>`<details class="panel" ${t.choices[i]===0?'':'open'}><summary><b class="${t.choices[i]?'bad':'good'}">${t.choices[i]?T('Chưa đúng','Incorrect'):T('Đúng','Correct')}</b> ${i+1}. ${txt(q.q)}</summary>${qVisual(q,true)}${t.choices[i]?`<p>${T('Bạn chọn','Your answer')} · ${dual(q.a[t.choices[i]])}</p>`:''}<p><strong>${T('Đáp án','Answer')} · ${dual(q.a[0])}</strong></p><p>${dual(q.why)}</p>${qSource(q)}${!here?`<a class="link" href="${lessonURL(q.l)}">${lessonNum(q.l)} · ${txt(q.l.title)}</a>`:''}</details>`).join('')}</div>`
 }
 const q=t.items[t.i],answered=t.choices.length>t.i,choice=t.choices[t.i];
 return head+`<div class="panel quiz"><div class="spread quizCount"><span>${T('Câu ','Question ')}${t.i+1} / ${total}</span><strong>${T('Điểm','Score')} · ${score}/${total}</strong></div><progress max="${total}" value="${t.i+(answered?1:0)}"></progress>
 ${here?'':`<p class="origin">${level()} · ${lessonNum(q.l)} · ${txt(q.l.title)}</p>`}
 <div class="spread quizKind"><span>${q.extension?T('Luyện thêm','Extra practice')+' · ':''}${q.extension&&q.kind==='gap'?T('Điền từ tiếng Anh','English gap-fill'):typeName(q.kind)}</span>${here&&t.choices.length&&!t.retryErrors&&t.type!=='books'?button('restart',T('Làm lại từ đầu','Restart'),'link'):''}</div>
 <h2>${q.extension&&q.kind==='gap'?'<span lang="en">'+txt(q.q)+'</span>':dual(q.q)}</h2>${qVisual(q,answered)}
 <div class="options">${q.order.map((n,i)=>button('answer',`<b>${'ABCD'[i]}</b><span>${dual(q.a[n])}</span>${answered&&(choice===n||n===0)?ico(n===0?'check':'close'):''}`,'option '+(answered?(n===0?'correct':choice===n?'wrong':''):''),n,answered?'disabled':'')).join('')}</div>
 <div aria-live="polite">${answered?`<div class="feedback ${choice===0?'correct':'wrong'}"><strong>${choice===0?T('Chính xác!','Correct!'):T('Chưa đúng. Đáp án đúng là ','Not quite. The correct answer is ')+('ABCD'[q.order.indexOf(0)])+'.'}</strong><p>${dual(q.why)}</p>${q.word?'<div class="answerVoices">'+soundButton(q.word[1],1)+soundButton(q.word[0],0)+'</div>':''}${qSource(q)}</div>
 <div class="actions end">${button('advance',t.i+1<total?T('Câu tiếp theo','Next question'):T('Xem kết quả','See results'),'primary')}</div>`:''}</div></div>`
}
function studyAction(a,v,el){
 switch(a){
 case 'parallel':parallel=!parallel;put('parallel',parallel);render();break;
 case 'bookMode':switchBookMode(v);break;
 case 'pane':pane=v;flash=null;history.replaceState(null,'',lessonURL(here)+(v==='learn'?'':'/'+(v==='quiz'&&test?.type==='books'?'luyen-them':v)));lastHash=location.hash;refreshArea();break;
 case 'slide':case 'term':case 'quick':case 'allIdeas':learnAction(a,v);break;
 case 'readSpeed':readSpeed=readSpeed<.85?.9:.75;put('readRate',readSpeed);render();break;
 case 'readList':playList(+v,el);break;
 case 'labBig':case 'switchLab':case 'labReset':case 'record':case 'emptyLog':actLab(a,v,el);break;
 case 'restart':modal('<h2>'+T('Bắt đầu lại?','Start over?')+'</h2><p>'+T('Lượt làm dở sẽ được thay bằng một lượt mới.','A fresh attempt will replace this unfinished round.')+'</p><div class="actions">'+button('dismiss',T('Làm tiếp','Continue'),'secondary')+button('resetTest',T('Bắt đầu lại','Restart'),'primary')+'</div>');break;
 case 'resetTest':$('#modal').close();test=makeTest([here],here.quiz.length,'mixed');saveDraft();refreshArea();break;
 case 'missed':{let t=test,items=shuffle(t.items.filter((q,i)=>t.choices[i]!==0)).map(q=>({...q,order:orderQ(q)}));test={...t,items,i:0,choices:[],retryErrors:true,done:false};refreshArea();break}
 case 'zoom':modal(figure(here,true),'zoom');break;
 case 'more':pageLimit+=32;renderResults();break;
 case 'resetWords':vocabOnly=false;query='';chapter='';render();break;
 case 'unlearnt':vocabOnly=!vocabOnly;pageLimit=24;renderResults();break;
 case 'known':if(known.has(v))known.delete(v);else known.add(v);put('known',[...known]);if(here)render();else renderResults();break;
 case 'flash':{const items=shuffle(flash?flash.items:collectWords()).slice(0,20);if(!items.length)return;flash={items,i:0,flipped:false};refreshArea();break}
 case 'flip':flash.flipped=true;render();break;
 case 'rate':{const key=flash.items[flash.i].key;if(v==='yes')known.add(key);else known.delete(key);put('known',[...known]);flash.i++;flash.flipped=false;render();break}
 case 'endFlash':flash=null;refreshArea();break;
 case 'type':roundType=v;if(v==='books')size=10;render();break;
 case 'start':test=makeTest(selectedLesson?[byId[selectedLesson]]:inChapter(),size,roundType);refreshArea();break;
 case 'stop':test=null;refreshArea();break;
 case 'answer':if(!test||test.done||test.choices.length>test.i)return;test.choices.push(+v);saveDraft();render();$('.feedback').scrollIntoView({block:'nearest',behavior:'smooth'});break;
 case 'advance':if(test.choices.length<=test.i)return;if(test.i===test.items.length-1)finishTest();else test.i++;saveDraft();refreshArea();break;
 case 'retry':test=makeTest(test.lessons,test.amount,test.type);saveDraft();refreshArea();break
 }
}

