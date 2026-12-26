'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^\p{L}\p{N}]/gu,' ').replace(/\s+/g,' ').trim();
const stored=(k,d)=>{try{return JSON.parse(localStorage.getItem('scibridge:'+k))??d}catch{return d}};
function put(k,v){try{localStorage.setItem('scibridge:'+k,JSON.stringify(v))}catch{notice(T('Trình duyệt đang chặn lưu tiến độ.','This browser blocks progress storage.'))}}
const grades=[6,7,8,9], rom=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV'];
let db=[],byId={},lang=stored('lang',0),grade=stored('grade',6),layout=stored('layout','grid'),bookmarks=stored('saved',[]),records=stored('scores',{}),known=new Set(stored('known',[])),viewed=stored('viewed',[]),parallel=stored('parallel',true);
let place='lessons',here,pane='learn',chapter='',query='',test=null,flash=null,selectedLesson='',size=10,roundType='mixed',vocabOnly=false,pageLimit=24;
const T=(vi,en)=>lang?en:vi, txt=(pair,side=lang)=>esc(pair[side]), level=(g=grade)=>T('Lớp ','Grade ')+g, lessonNum=l=>T('Bài ','Lesson ')+l.n, sublang=(s=lang)=>s?'en':'vi';
const inGrade=(g=grade)=>db.filter(l=>l.g===g);
const inChapter=()=>inGrade().filter(l=>chapter===''||String(l.chapter)===chapter);
const chapLabel=l=>(l.chapter?T('Chương ','Chapter ')+rom[l.chapter]+' · ':'')+txt(l.ch);
const paths={
book:'M12 6c-3-2-6-2.7-10-1.5v15c4-1.2 7-.5 10 1.5 3-2 6-2.7 10-1.5v-15C18 3.3 15 4 12 6Zm0 0v15',
layers:'m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
words:'M3 18V5a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v12H5a2.5 2.5 0 0 0 0 5h15M18 16v5M8 13l2.5-6h1l2.5 6m-5-2h4',
practice:'M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M10 14l1-3L19 3a1.5 1.5 0 0 1 2 2l-8 8-3 1Z',
save:'M6.7 3h10.6A1.7 1.7 0 0 1 19 4.7V21l-7-4.4L5 21V4.7A1.7 1.7 0 0 1 6.7 3Z',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zM16 16l5 5',
check:'m5 12 4.5 4.5L19 7',
list:'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1',
grid:'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM15 3h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
down:'m6 9 6 6 6-6',back:'m15 6-6 6 6 6',
audio:'M3 9h4l5-4.5v15L7 15H3V9ZM16 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0ZM17.5 17a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0Z',
close:'M6 6l12 12M18 6 6 18',
enlarge:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
lab:'M9 3h6m-5 0v7L4 19a1.4 1.4 0 0 0 1.5 2h13a1.4 1.4 0 0 0 1.5-2l-6-9V3M8 14h8',
translate:'M3 6h11M8 3v3M5 9q1.5 4 6 6m1-9q-1 6-9 11m9 4 4-11h1l4 11m-7.5-3h6',
star:'m12 2 3 6.3 7 1-5 4.9L18.2 21 12 17.8 5.8 21 7 14.2 2 9.3l7-1Z',
bulb:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9Zm1 3h4',
files:'M7 8q0-1 1-1h12q1 0 1 1v12q0 1-1 1H8q-1 0-1-1ZM16 3H5a2 2 0 0 0-2 2v11',
medal:'M19 9A7 7 0 1 1 5 9a7 7 0 0 1 14 0M8 15l-1 7 5-3 5 3-1-7'};
const ico=(n,size=20)=>`<svg class="icon i-${n}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const button=(act,label,cls='',value='',attr='')=>`<button type="button" class="${cls}" data-act="${act}" data-value="${esc(value)}" ${attr}>${label}</button>`;
const iconBtn=(act,icon,title,cls='',v='',size=20,extra='')=>button(act,ico(icon,size),'iconbtn '+cls,v,`aria-label="${esc(title)}" title="${esc(title)}" ${extra}`);
const readBtn=(s,side=1)=>iconBtn('say','audio',T('Nghe ','Listen in ')+(side?T('tiếng Anh','English'):T('tiếng Việt','Vietnamese'))+' · '+s,'listen',s,18,`data-lang="${side}"`);
function saveBtn(l){
 const on=bookmarks.includes(l.id);
 return iconBtn('save','save',on?T('Bỏ lưu bài','Unsave lesson'):T('Lưu bài học','Save lesson'),'bookmark '+(on?'marked':''),l.id,19,`aria-pressed="${on}"`)
}
const shuffle=input=>{let a=[...input];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let noteTimer=0;
function notice(msg){clearTimeout(noteTimer);const d=$('#note');d.textContent=msg;d.classList.add('on');noteTimer=setTimeout(()=>d.classList.remove('on'),3050)}
function modal(content,cls=''){const d=$('#modal');d.className=cls;d.innerHTML=iconBtn('dismiss','close',T('Đóng','Close'),'dismiss')+content;d.showModal()}
const synth=window.speechSynthesis;
let voiceRef=0,speaking=null,utterance=null,player=null,url=null,soundIndex=null;
function stopVoice(){
 voiceRef++;synth?.cancel();
 for(const b of $$('.reading')){b.classList.remove('reading');b.setAttribute('aria-pressed','false');b.textContent=b.dataset.old}
 if(player){player.onended=player.onplaying=player.onerror=null;player.pause();player=null}
 if(speaking)speaking.removeAttribute('aria-busy');
 if(url){URL.revokeObjectURL(url);url=null}
 if(speaking)speaking.classList.remove('sounding');speaking=null;utterance=null
}
function fallbackSpeak(btn,next){
 if(speaking===btn){stopVoice();return}
 stopVoice();const ref=voiceRef,side=+btn.dataset.lang,raw=btn.dataset.value,code=side?'en-GB':'vi-VN';
 const end=()=>{if(ref===voiceRef){btn.classList.remove('sounding');speaking=null;utterance=null;if(next)setTimeout(()=>{if(ref===voiceRef)next()},420)}};
 speaking=btn;btn.classList.add('sounding');
 const fail=()=>{if(ref!==voiceRef)return;voiceHelp(raw,side)};
 let tried=false;
 async function backup(){
  if(ref!==voiceRef||tried)return;tried=true;
  if(!side)return fail();
  try{
   soundIndex??=await (await fetch('./sounds/index.json')).json();
   const v=soundIndex[raw.toLowerCase().trim()]; if(!v)return fail();
   const [i,a,len]=v,b=await (await fetch('./sounds/'+i+'.bin')).arrayBuffer();if(ref!==voiceRef)return;
   url=URL.createObjectURL(new Blob([b.slice(a,a+len)],{type:'audio/mpeg'}));
   player=new Audio(url);player.playbackRate=readSpeed<.85?.8:1;player.onended=end;player.onerror=fail;await player.play()
  }catch{fail()}
 }
 if(!synth||!window.SpeechSynthesisUtterance){backup();return}
 const all=synth.getVoices(),set=all.filter(v=>v.lang.toLowerCase().startsWith(code.slice(0,2)));
 const voice=set.find(v=>!side&&v.localService&&/^vi[-_]VN/i.test(v.lang))||set.find(v=>side&&/^en[-_]GB/i.test(v.lang))||set.find(v=>v.default)||set[0];
 if(!voice&&side){backup();return}
 const u=new SpeechSynthesisUtterance(raw.replace(/\s+\([a-zA-Z]{1,3}\)$/,'').replaceAll('/',' , '));
 u.lang=voice?.lang||code;if(voice)u.voice=voice;
 u.rate=readSpeed;let started=false;
 u.onstart=()=>{started=true};u.onend=()=>{if(!tried){if(!started&&!voice)backup();else end()}};u.onerror=()=>{if(speaking===btn)backup()};utterance=u;
 try{synth.speak(u)}catch{backup()}
 setTimeout(()=>{if(!started&&ref===voiceRef&&speaking===btn&&!tried){synth.cancel();backup()}},2300)
}
synth?.getVoices();
if(synth?.addEventListener)synth.addEventListener('voiceschanged',()=>synth.getVoices());

