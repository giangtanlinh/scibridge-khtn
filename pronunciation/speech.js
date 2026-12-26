'use strict';
const voiceKey=w=>w.normalize('NFC').toLowerCase().trim();
function ipaTag(word){
 const phon=wordIPA[voiceKey(word)];
 return phon?'<span class="ipa" lang="en-GB" dir="ltr" aria-label="IPA /'+esc(phon)+'/">/'+esc(phon)+'/</span>':''
}
const clipCache=new Map(),clipIndexes={},isVietWord=new Set();
function readAsset(path,format){
 const c=new AbortController(),to=setTimeout(()=>c.abort(),12000);
 return fetch('./pronunciation/'+path,{signal:c.signal}).then(res=>{if(!res.ok)throw Error('audio');return res[format]()} ).finally(()=>clearTimeout(to))
}
async function clipURL(key,k){
 const name=k?'en':'vi';
 const idx=await (clipIndexes[name]??=readAsset(name+'.json','json').catch(e=>{delete clipIndexes[name];throw e}));
 const [n,offset,len]=idx[key],path=name+n+'.bin';
 if(!clipCache.has(path)){
  if(clipCache.size>=8)clipCache.delete(clipCache.keys().next().value);
  clipCache.set(path,readAsset(path,'arrayBuffer').catch(e=>{clipCache.delete(path);throw e}))
 }
 const pack=await clipCache.get(path);
 if(offset+len>pack.byteLength||new Uint8Array(pack,offset,1)[0]!==255){clipCache.delete(path);throw Error('incomplete audio')}
 return new Blob([pack.slice(offset,offset+len)],{type:'audio/mpeg'})
}
let voicePlayer;
function say(btn,next){
 const side=+btn.dataset.lang,key=voiceKey(btn.dataset.value);
 if(!side&&!isVietWord.size)for(const l of db)for(const p of l.vocab)isVietWord.add(voiceKey(p[0]));
 if(!(side?Object.hasOwn(wordIPA,key):isVietWord.has(key)))return fallbackSpeak(btn,next);
 if(speaking===btn){stopVoice();return}
 stopVoice();const token=voiceRef;
 speaking=btn;btn.classList.add('sounding');btn.setAttribute('aria-busy','true');
 if(!voicePlayer){
  voicePlayer=new Audio();
  // Start the shared player during the first user gesture for mobile browsers.
  voicePlayer.src='data:audio/wav;base64,UklGRmQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
  voicePlayer.play()?.catch(()=>{});
 }
 const el=player=voicePlayer;
 const valid=()=>token===voiceRef&&speaking===btn;
 const fail=()=>{
  if(!valid())return;
  stopVoice();notice(T('Chưa tải được bản đọc. Kiểm tra kết nối rồi nhấn loa để thử lại.','Could not load the recording. Check your connection and press play to retry.'))
 };
 clipURL(key,side).then(blob=>{
  if(!valid())return;
  if(!btn.isConnected){stopVoice();return}
  url=URL.createObjectURL(blob);
  el.src=url;el.preservesPitch=true;el.playbackRate=readSpeed<.85?.75:1;
  el.onerror=fail;el.onplaying=()=>{if(valid())btn.removeAttribute('aria-busy')};
  el.onended=()=>{
   if(!valid())return;
   btn.classList.remove('sounding');btn.removeAttribute('aria-busy');speaking=null;
   el.onended=el.onerror=el.onplaying=null;URL.revokeObjectURL(url);url=null;player=null;
   if(next)setTimeout(()=>{if(token===voiceRef)next()},480)
  };
  return el.play()
 }).catch(fail)
}
function voiceBar(){
 const run=(side,text)=>button('readList',text,'secondary',side,'aria-pressed="false"');
 return '<div class="voiceBar ipaBar"><div><b>'+ico('audio',19)+T('Nghe cả danh sách','Listen to the list')+'</b>'+button('phonemes',T('Cách đọc IPA','IPA guide'),'link')+'</div><div>'+
 run('1',T('Anh–Anh','British English'))+run('0',T('Việt miền Nam','Southern Vietnamese'))+run('2','EN → VI')+
 button('readSpeed',readSpeed<.85?'0.75×':'1×','secondary','', 'aria-label="'+T('Đổi tốc độ đọc','Change playback speed')+'" title="'+T('Nghe chậm hoặc bình thường','Slow or normal speed')+'"')+'</div></div>'
}
function playList(side,el){
 if(el.classList.contains('reading')){stopVoice();return}
 stopVoice();
 const bs=$$('.wrow .soundButton'+(side===2?'':'[data-lang="'+side+'"]'));
 let i=0;const base=el.textContent;
 function run(){
  if(!bs[i]?.isConnected||!el.isConnected){stopVoice();return}
  const b=bs[i++];say(b,()=>{if(el.classList.contains('reading'))run()});
  if(!speaking)return;
  el.classList.add('reading');el.dataset.old=base;el.setAttribute('aria-pressed','true');
  el.textContent=T('Dừng','Stop')+' · '+Math.ceil(i/(side===2?2:1))+'/'+(bs.length/(side===2?2:1))
 }
 run()
}
function ipaGuide(){
 stopVoice();
 modal('<h2>'+T('Cách đọc phiên âm IPA','Reading IPA')+'</h2><p>'+T('Nhấn EN, nghe rồi đọc theo. Dấu / / bao quanh cách phát âm tiếng Anh.','Press EN and repeat. Slashes enclose the English pronunciation.')+'</p>'+
 [['ˈ','Trọng âm chính đặt trước âm tiết được nhấn mạnh nhất.','Primary stress precedes the strongest syllable.','oxygen'],
 ['ˌ','Trọng âm phụ đặt trước âm tiết được nhấn nhẹ hơn.','Secondary stress precedes a less prominent syllable.','photosynthesis'],
 ['ː','Kéo dài nguyên âm ngay trước dấu này.','Hold the vowel before this mark.','speed'],
 ['ə','Âm ngắn, nhẹ như ở cuối từ ruler.','A short, weak sound as at the end of ruler.','ruler']].map(([s,vi,en,w])=>'<div class="ipaExample"><b>'+s+'</b><div>'+T(vi,en)+'<br><strong>'+w+'</strong>'+ipaTag(w)+'</div>'+soundButton(w,1)+'</div>').join('')+'<p>'+T('Giọng Anh–Anh và tiếng Việt miền Nam được tổng hợp sẵn. Nhấn 1× để nghe chậm ở 0.75×.','British English and Southern Vietnamese use pre-generated speech. Select 1× to listen at 0.75×.')+'</p>')
}
