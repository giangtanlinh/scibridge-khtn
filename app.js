'use strict';
const menu=[
 ['lessons','book','Bài học','Lessons','lop'],
 ['labs','lab','Mô phỏng','Labs','mo-phong'],
 ['words','words','Từ vựng','Vocabulary','tu-vung'],
 ['practice','practice','Luyện tập','Practice','luyen-tap'],
 ['saved','save','Đã lưu','Saved','da-luu']
];
const rootRoute=()=>`#lop/${grade}`;
const homeName=()=>menu.find(m=>m[0]===place)?.[4]||'lop';
function topBar(){
 const nav=menu.map(([page,ic,v,e,hash])=>`<a href="#${hash}${page==='saved'?'':'/'+grade}" ${(place==='lesson'?(pane==='lab'?'labs':'lessons'):place)===page?'aria-current="page"':''}>${ico(ic,20)}${T(v,e)}</a>`).join('');
 $('#head').innerHTML=`<div class="wrap bar"><a class="brand" href="${rootRoute()}" aria-label="SciBridge"><img src="mark.svg" width="42" height="42" alt=""><span>Sci<span>Bridge</span></span></a><nav aria-label="${T('Điều hướng','Main menu')}">${nav}</nav><div class="utilities"><div class="language" aria-label="Language">${button('lang','VI',!lang?'is':'',0,'lang="vi" title="Tiếng Việt" aria-pressed="'+(!lang)+'"')+button('lang','EN',lang?'is':'',1,'lang="en" title="English" aria-pressed="'+!!lang+'"')}</div><i class="sep"></i><a class="profile" href="#tien-do" aria-label="${T('Tiến độ học tập','My progress')}" title="${T('Tiến độ học tập','My progress')}"><img src="media/cards/801.webp" alt=""></a></div></div>`;
 $('#foot').innerHTML=credits()
}
function searchBox(placeholder){
 return `<div class="search">${ico('search',22)}<input type="search" id="search" autocapitalize="off" autocomplete="off" placeholder="${placeholder}" value="${esc(query)}" aria-label="${placeholder}">${iconBtn('clear','close',T('Xoá tìm kiếm','Clear search'),'clear','',18)}<kbd>/</kbd></div>`
}
function hero(){
 return `<section class="hero"><div class="heroCopy"><div class="eyebrow">${ico('book',18)}${T('Kết nối tri thức với cuộc sống','Connecting knowledge with life')}</div><h1>${T('Khoa học tự nhiên','Natural Science')}</h1><div class="heroSub" lang="${sublang(1-lang)}">${T('Natural Science','Khoa học tự nhiên')}${readBtn(T('Natural Science','Khoa học tự nhiên'),1-lang)}</div>${searchBox(T('Tìm kiếm bài học, từ vựng...','Search lessons and vocabulary...'))}</div></section>`
}
function gradeBar(compact=false){
 return `<section class="grades ${compact?'compact':''}" aria-label="${T('Chọn khối lớp','Choose a grade')}">${grades.map(g=>{const on=g===grade&&!(query&&place==='lessons');return `<button class="grade g${g}" data-act="grade" data-value="${g}" aria-pressed="${on}"><span><strong>${level(g)}<i class="selected">${ico('check',14)}</i></strong><small>${inGrade(g).length} ${T('bài học','lessons')}</small></span><i class="sticker"></i></button>`}).join('')}</section>`
}
function chapterSelect(){
 const chapters=[...new Map(inGrade().map(l=>[l.chapter,l])).values()];
 const label=chapters.find(l=>String(l.chapter)===chapter);
 return `<div class="pick">${ico('filter',18)}<span>${label?chapLabel(label):T('Tất cả chương','All chapters')}</span>${ico('down',16)}<select id="chapter" aria-label="${T('Chọn chương','Select chapter')}"><option value="">${T('Tất cả chương','All chapters')}</option>${chapters.map(l=>`<option value="${l.chapter}" ${String(l.chapter)===chapter?'selected':''}>${chapLabel(l)}</option>`).join('')}</select></div>`
}
function switchView(){
 return `<div class="layout">${['grid','list'].map(v=>iconBtn('view',v,v==='grid'?T('Dạng lưới','Grid view'):T('Dạng danh sách','List view'),v===layout?'current':'',v,19,`aria-pressed="${v===layout}"`)).join('')}</div>`
}
function card(l,mixed=false){
 const done=records[l.id],sub=txt(l.title,1-lang);
 return `<article class="card"><a class="cardlink" href="#bai/${l.id}">
 <div class="cover"><img loading="lazy" src="media/cards/${l.art}.webp" alt=""><span class="num">${mixed?level(l.g)+' · ':''}${lessonNum(l)}</span></div>
 <div class="cardcopy"><span class="listnum">${mixed?level(l.g)+' · ':''}${lessonNum(l)}</span><h3>${txt(l.title)}</h3><div class="sub" lang="${sublang(1-lang)}">${sub}</div>${done?`<span class="done">${ico('check',15)}${T('Điểm tốt nhất','Best score')} ${done.best}%</span>`:''}</div>
 </a>${saveBtn(l)}</article>`
}
function empty(ic,title,hint,cta=''){
 return `<section class="empty">${ico(ic,32)}<h3>${title}</h3><p>${hint}</p>${cta}</section>`
}
function found(l,s){
 const key=fold(s); if(!key)return true;
 return fold([level(l.g),lessonNum(l),...l.title,...l.ch].join(' ')).includes(key)||l.vocab.some(v=>fold(v.join(' ')).includes(key))||fold('lop '+l.g+' bai '+l.n).includes(key)||bookSearch(l,key)
}
function catalogue(){
 const saved=place==='saved',searching=query.trim()!==''&&!saved;
 let group=saved?bookmarks.map(k=>byId[k]).filter(Boolean):searching?db.filter(l=>found(l,query)):inChapter();
 if(searching)group.sort((a,b)=>Number(fold(b.title.join(' ')).includes(fold(query)))-Number(fold(a.title.join(' ')).includes(fold(query)))||(b.g===grade)-(a.g===grade));
 const h=searching?T('Kết quả tìm kiếm','Search results'):saved?T('Bài học đã lưu','Saved lessons'):T('Thư viện bài học','Lesson library');
 return `<div class="toolbar"><h2>${h}${searching||saved?` <span class="count">${group.length}</span>`:''}</h2><div class="filters">${saved||searching?'':chapterSelect()}${switchView()}</div></div>
 ${searching?`<div class="resultsHint">${T('Tìm trong lớp 6–9','Across grades 6–9')} · “${esc(query)}”</div>`:''}
 ${group.length?`<div class="cards ${layout}">${group.map(l=>card(l,saved||searching)).join('')}</div>`:saved?empty('save',T('Chưa có bài học đã lưu','No saved lessons yet'),T('Chạm vào dấu trang trên bài học để xem lại tại đây.','Use the bookmark on a lesson to keep it here.'),`<a href="${rootRoute()}" class="primary">${T('Khám phá bài học','Browse lessons')}</a>`):empty('search',T('Chưa tìm thấy bài phù hợp','No matching lessons'),T('Thử tên bài hoặc thuật ngữ bằng tiếng Việt hay tiếng Anh.','Try a Vietnamese or English term or lesson title.'),button('clear',T('Xoá tìm kiếm','Clear search'),'secondary'))}`
}
function progressView(){
 const scores=Object.entries(records).filter(([k])=>byId[k]);
 const counts=[[viewed.length,T('Bài đã mở','Opened lessons')],[scores.length,T('Bài đã luyện','Lessons practised')],[known.size,T('Từ đã thuộc','Words learnt')]];
 return `<div class="pageTop"><h1>${T('Tiến độ học tập','My progress')}</h1><p>${T('Kết quả được lưu trên trình duyệt này.','Results are saved in this browser.')}</p></div>
 <div class="stats">${counts.map(([v,t])=>`<div><strong>${v}</strong>${t}</div>`).join('')}</div>
 <div class="progressList">${grades.map(g=>{let v=scores.filter(([id])=>byId[id].g===g).length,tot=inGrade(g).length;return `<a href="#lop/${g}"><strong>${level(g)}</strong><progress max="${tot}" value="${v}"></progress><span>${v} / ${tot} ${T('bài đã luyện','practised')}</span></a>`}).join('')}</div>
 ${viewed.length?`<div class="toolbar"><h2>${T('Học gần đây','Recent lessons')}</h2></div><div class="cards grid">${viewed.slice(0,8).map(k=>byId[k]).filter(Boolean).map(l=>card(l,true)).join('')}</div>`:''}
 ${stored('sessions',[]).length?`<div class="toolbar"><h2>${T('Lượt luyện tập gần đây','Recent practice sessions')}</h2></div><div class="progressList">${stored('sessions',[]).map(r=>`<div><strong>${level(r.grade)}</strong><span>${r.scope?txt(r.scope):T('Tổng hợp','Mixed')}</span><b>${r.correct}/${r.total}</b></div>`).join('')}</div>`:''}`
}
function about(){
 modal(`<h2>SciBridge</h2><p>${T('Chọn lớp, lọc theo chương hoặc gõ từ khoá có dấu hay không dấu. Dùng VI / EN để đổi ngôn ngữ chính. Trong bài học, bật Song ngữ để xem hai bản dịch theo từng ý. Chạm vào ảnh đại diện để xem tiến độ.','Choose a grade, filter by chapter or search with or without accents. Use VI / EN to change the main language. Turn on Bilingual to compare translations. Open your avatar to see your progress.')}</p>
 <h3>${T('Nguồn học liệu','Learning resources')}</h3><p>${guideCitation()}</p>
 <p>${T('SciBridge sử dụng bộ tài liệu này (Natural Sciences 6–9) để đối chiếu thuật ngữ và biên soạn bài tập song ngữ. Nội dung ôn tập bám sát Chương trình GDPT 2018. Tên bài, thứ tự, số trang và hình trong bài dựa trên SGK Khoa học tự nhiên 6, 7, 8, 9, bộ Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam.','SciBridge uses these guides (Natural Sciences 6–9) to check terminology and develop bilingual exercises. Review material follows the 2018 General Education Programme. Lesson titles, sequence, page references and figures follow Natural Science 6–9, Connecting Knowledge with Life, Vietnam Education Publishing House.')}</p>
 <h3>${T('Nội dung do SciBridge biên soạn','Materials created by SciBridge')}</h3>
 <p>${T('Tác giả biên soạn phần tóm tắt, bản dịch và câu hỏi luyện tập để học sinh tự học. Hình bìa bài học có sử dụng AI để minh hoạ.','The author prepared summaries, translations and practice questions for independent study. Lesson covers include AI illustrations.')}</p>
 <p>${T('Bài luyện tập được biên soạn từ phần B. WORKSHEET, SGK và tài liệu tham khảo. Phần bài tập lớp 7 bắt đầu từ Bài 2. Mô hình tự xây dựng, lấy cảm hứng từ cách khám phá của PhET, có số liệu minh hoạ và không thay thế thí nghiệm có giáo viên hướng dẫn.','Practice draws on B. WORKSHEET, textbooks and supplementary references. The Grade 7 worksheets start at Lesson 2. These custom models are inspired by PhET. Illustrative data do not replace teacher-supervised experiments.')}</p>
 ${booksCatalogue()}
 ${referenceTitles(here)}
 <h3>${T('Nghe và tự kiểm tra','Listen and practise')}</h3><p>${T('Trong Từ vựng, EN phát giọng Anh–Anh, VI phát giọng miền Nam. Bấm 1× để nghe chậm. Phiên âm IPA ghi phần tên được đọc, không lặp lại kí hiệu đơn vị trong ngoặc. Tên bài dùng giọng có sẵn trên máy hoặc âm thanh dự phòng. Mỗi câu đúng được một điểm. Dữ liệu học tập được lưu trên trình duyệt này.','In Vocabulary, EN plays British English and VI plays Southern Vietnamese. Tap 1× to slow down. IPA covers the spoken term without repeating parenthesised symbols. Lesson titles use device or backup audio. Each correct answer earns one point. Your work is saved in this browser.')}</p>
 <details><summary>${T('Nguồn phiên âm và âm thanh','Pronunciation and audio credits')}</summary><p>Misaki GB 0.9.4 · Kokoro-82M (bf_emma) · Apache 2.0. V-TTS (SF), letrggghieu/v-tts-onnx · CC BY-NC 2.0 · creativecommons.org/licenses/by-nc/2.0/ · V-TTS © 2024 · CC BY-NC 4.0 · creativecommons.org/licenses/by-nc/4.0/.</p><p>${T('Phiên âm được hiệu chỉnh theo ngữ cảnh. Âm thanh tổng hợp đã được điều chỉnh tốc độ, âm lượng và mã hoá MP3 cho mục đích giáo dục phi thương mại.','Contextual IPA edits and synthetic speech with adjusted rate, normalisation and MP3 encoding for non-commercial education.')}</p></details>`)
}
function renderResults(){if(place==='words')stopVoice();$('#results').innerHTML=place==='labs'?labList():place==='words'?dictionary():catalogue()}
function render(){
 STEM.leave();
 animStop();stopVoice();document.documentElement.lang=sublang();
 document.title=(here?here.title[lang]:T('Khoa học tự nhiên','Natural Science'))+' · SciBridge';
 topBar();
 let html='';
 if(place==='lessons')html=hero()+gradeBar()+'<section id="results">'+catalogue()+'</section>';
 if(place==='labs')html=labLibrary();
 if(place==='saved')html='<section id="results" class="standalone">'+catalogue()+'</section>';
 if(place==='progress')html=progressView();
 if(place==='lesson')html=studyView(here);
 if(place==='words')html=flash?flashView():`<div class="pageTop"><h1>${T('Từ vựng song ngữ','Bilingual vocabulary')}</h1>${searchBox(T('Tìm từ tiếng Việt hoặc tiếng Anh...','Search English or Vietnamese terms...'))}</div>${gradeBar(true)}<section id="results">${dictionary()}</section>`;
 if(place==='practice')html=test?`<div class="wideTest">${quizView()}</div>`:practiceView();
 $('#main').innerHTML=html;if($('#lab'))drawLab();if($('#stRoom'))STEM.install()
}
function refreshArea(){render();if(place==='lesson')$('.studyNav').scrollIntoView({block:'start'});else window.scrollTo(0,0)}
const positions=new Map();
let lastHash='',leaveFor='';
function route(){
 const [name,arg,sub]=location.hash.replace(/^#/,'').split('/');
 if(lastHash)positions.set(lastHash,scrollY);
 const fromLesson=place==='lesson',g=Number(arg);
 if($('#modal').open)$('#modal').close();
 here=null;flash=null;test=null;pane='learn';slide=0;displayAll=false;quickChoice=null;
 if(name==='bai'&&byId[arg]){
  if(!fromLesson)leaveFor=lastHash;
  here=byId[arg];grade=here.g;place='lesson';if(['lab','quiz','vocab'].includes(sub))pane=sub;
  if(sub==='luyen-them'){pane='quiz';history.replaceState(null,'',lessonURL(here)+'/quiz')}
  viewed=[here.id,...viewed.filter(k=>k!==arg)].slice(0,195);put('viewed',viewed)
 }else{
  place=name==='tien-do'?'progress':menu.find(a=>a[4]===name)?.[0]||'lessons';
  if(grades.includes(g))grade=g;
  if(!fromLesson||!positions.has(location.hash||rootRoute())){query='';chapter='';selectedLesson='';vocabOnly=false;pageLimit=24}
  if(chapter!==''&&!inChapter().length)chapter='';
  if(place==='practice'&&sub==='bo-sung'){chapter='';selectedLesson='';roundType='mixed';history.replaceState(null,'','#luyen-tap/'+grade)}
 }
 put('grade',grade);lastHash=location.hash||rootRoute();
 render();window.scrollTo(0,fromLesson&&!here?(positions.get(lastHash)??0):0)
 if(sub==='doc-them'&&here?.reading)$('#doc-them').scrollIntoView({block:'center'});
 if(name==='nguon-hoc-lieu')$('#nguon-hoc-lieu').scrollIntoView({block:'center'})
}
function selectGrade(g){
 const y=scrollY;grade=g;put('grade',grade);chapter='';query='';selectedLesson='';pageLimit=24;vocabOnly=false;
 lastHash='#'+homeName()+'/'+grade;history.replaceState(null,'',lastHash);render();scrollTo(0,y)
}
function bookmark(id){
 const before=bookmarks.includes(id);bookmarks=before?bookmarks.filter(i=>i!==id):[id,...bookmarks];put('saved',bookmarks);
 if(place==='saved')renderResults();else $$('[data-act="save"]').filter(i=>i.dataset.value===id).forEach(b=>b.outerHTML=saveBtn(byId[id]));
 notice(before?T('Đã bỏ lưu bài học','Lesson removed'):T('Đã lưu bài học','Lesson saved'))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');
 if(!el){
  const a=e.target.closest('a');
  if(a&&a.hash===location.hash&&a.hash){e.preventDefault();route()}return
 }
 const a=el.dataset.act,v=el.dataset.value;
 if(a==='animateLab')return playLab(el);
 if(a==='probe')return openMeasure();
 if(a==='say')return say(el);
 if(a==='dismiss'){stopVoice();$('#modal').close();return}
 if(a==='grade')return selectGrade(+v);
 if(a==='lang'){lang=+v;put('lang',lang);render();return}
 if(a==='save')return bookmark(v);
 if(a==='clear'){query='';pageLimit=24;render();$('#search')?.focus();return}
 if(a==='view'){layout=v;put('layout',layout);renderResults();return}
 if(a==='audit')return STEM.report();
 if(a==='about')return about();
 studyAction(a,v,el)
});
document.addEventListener('input',e=>{
 if(e.target.id==='search'){
  query=e.target.value;pageLimit=24;
  if(place==='lessons'){chapter='';$('.grades').outerHTML=gradeBar()}
  renderResults()
 }
 if(e.target.hasAttribute('data-meter'))drawMeter();
 if(e.target.hasAttribute('data-lab')){animStop();drawLab()}
});
document.addEventListener('change',e=>{
 switch(e.target.id){
 case 'chapter':chapter=e.target.value;selectedLesson='';pageLimit=24;if(place==='practice')render();else renderResults();break;
 case 'scope':selectedLesson=e.target.value;if(selectedLesson&&roundType==="mixed")size=byId[selectedLesson].quiz.length;render();break;
 case 'size':size=+e.target.value;break
 }
});
document.addEventListener('keydown',e=>{
 if($('#modal').open)return;
 if(here&&pane==='learn'&&!displayAll&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();learnAction('slide',slide+(e.key==='ArrowLeft'?-1:1));return}
 if(e.key==='/'&&$('#search')&&e.target.tagName!=='INPUT'){e.preventDefault();$('#search').focus()}
 if(e.target.id==='search'&&e.key==='Enter'){e.target.blur();$('#results').scrollIntoView({block:'start',behavior:'smooth'})}
 if(e.target.id==='search'&&e.key==='Escape'){$('.clear').click();$('#search').blur()}
});
$('#modal').addEventListener('click',ev=>{const r=ev.target.getBoundingClientRect();if(ev.target.id==='modal'&&(r.top>ev.clientY||r.left>ev.clientX||r.bottom<ev.clientY||r.right<ev.clientX))ev.target.close()});
$('#modal').addEventListener('close',stopVoice);
window.addEventListener('pagehide',stopVoice);
window.addEventListener('pagehide',animStop);
history.scrollRestoration='manual';
async function start(){
 try{const r=await fetch('lessons.json?v=2');if(!r.ok)throw Error();db=await r.json();byId=Object.fromEntries(db.map(l=>[l.id,l]));attachReadings(byId)}
 catch{$('#main').innerHTML=`<div class="empty"><h2>${T('Chưa tải được bài học','Could not load the lessons')}</h2><a class="primary" href="">${T('Tải lại','Reload')}</a></div>`;return}
 window.addEventListener('hashchange',route);route()
}
start()

