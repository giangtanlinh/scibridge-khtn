'use strict';
const STEM=(()=>{
const bank={},hub={},saved={},D=Math.PI/180,cl=(x,l,h)=>Math.min(h,Math.max(l,x)),rnd=(x,d=2)=>+x.toFixed(d),fmt=(n,d=2)=>num(rnd(n,d)),pair=t=>Array.isArray(t)?t:String(t).includes('|')?t.split('|'):[String(t),String(t)],u=t=>txt(pair(t)),both=t=>dual(pair(t)),map=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const B=(c,t,on,cls='')=>'<button type="button" class="st-b '+cls+'" data-f="'+esc(c)+'" '+(on==null?'':'aria-pressed="'+!!on+'"')+'>'+u(t)+'</button>';
const add=(ids,key,m)=>{bank[key]=m;ids.split(' ').forEach(id=>(hub[id]??=[]).push(key))};
let live=null,halt=null,lost=0,seq=1;
const queue=new Map(),now=()=>(halt??performance.now())-lost;
function raf(fn){let n=seq++;function one(){if(halt!==null){queue.set(n,requestAnimationFrame(one));return}queue.delete(n);fn(now())}queue.set(n,requestAnimationFrame(one));return n}
function caf(n){if(queue.has(n))cancelAnimationFrame(queue.get(n));queue.delete(n)}
function freeze(flag){if(flag===(halt!==null))return;if(flag)halt=performance.now();else{lost+=performance.now()-halt;halt=null}}
function leave(){if(live&&(here?.id!==live.id||pane!=='lab'))live.p.full=false;freeze(false);live?.off?.();live=null;document.body?.classList.remove('st-lock')}
function plan(id){let p=saved[id]??={key:(['6-23','6-38','7-4','7-14','7-20','7-21','7-24','7-25','7-31','7-42','8-2','8-23','8-42','8-43','9-4','9-6','9-8','9-9','9-11','9-12','9-13','9-14','9-18','9-22','9-23'].includes(id)?'':hub[id]?.[0])||'',mode:0,tabs:{}};
 const h=p.tabs[p.key]??={rows:stored('stem5:'+id+':'+p.key,[]),pred:-1,ans:-1};const m=bank[p.key],a=labs[id];
 if(m&&!h.s)h.s=m.make(id);return {id,p,h,m,a,s:h.s}}
const row=(t,v)=>[t,String(v)],facts=items=>items.map(([k,v])=>'<div><small>'+u(k)+'</small><b>'+esc(v)+'</b></div>').join('');
function quiz(id,more=false){
 let a=labs[id],terms=new Set(fold([a.title[1],a.task[1],...a.controls.map(c=>c[0][1])].join(' ')).split(' ').filter(t=>t.length>3));
 const score=q=>(q.src==='lab'?20:0)+fold(q.q[1]+' '+q.why[1]).split(' ').filter(t=>terms.has(t)).length;
 const all=byId[id].quiz.filter(q=>q.q&&q.why&&q.a?.length>1&&!q.vs&&q.src!=='vocab').sort((x,y)=>score(y)-score(x));
 return all[more&&all.length>1?1:0]||byId[id].quiz[0]}
function probe(id){
 const a=labs[id];if(a.interactive||a.controls.some(c=>c.prompt))return;
 const v=defaults(a.controls);
 for(const [j,c] of a.controls.entries()){
  const list=c.length===3?c[1].map((_,i)=>i):[c[1],c[2]];
  for(const x of list){if(x===v[j])continue;const w=[...v];w[j]=x;let l=a.compute(...v).read,t=a.compute(...w).read;
   let i=t.findIndex((val,k)=>l[k]&&JSON.stringify(val[0])===JSON.stringify(l[k][0])&&[0,1].every(g=>pair(val[1])[g]!==pair(l[k][1])[g]));if(i<0)continue;
   return {axis:j,q:[0,1].map(g=>c[0][g]+' = '+(c.length===3?c[1][x][g]:x+' '+c[5])+' → '+t[i][0][g]+' ?'),result:i,a:[pair(t[i][1]),pair(l[i][1])],target:w,why:a.compute(...w).explain}
  }
 }
}
const modes=['Khám phá|Explore','Thực hành|Guided','Thử thách|Challenge'];
function view(id){
 const {p,m,a}=plan(id);
 return '<section id="stRoom" class="'+(p.full?'st-full':'')+'"><div class="st-top">'+(hub[id]?'<div class="st-tabs">'+[...hub[id],''].map(k=>B('tab:'+k,k?bank[k].title:a.title,k===p.key)).join('')+'</div>':'')+'<div class="st-tools"><div>'+modes.map((t,i)=>B('mode:'+i,t,p.mode===i)).join('')+'</div><div>'+B('pause','Ⅱ Tạm dừng|Ⅱ Pause')+B('reset','↺ Đặt lại|↺ Reset')+B('full',p.full?'Thu nhỏ|Minimise':'⛶ Toàn màn hình|⛶ Full screen')+button('lang',lang?'VI':'EN','st-b',1-lang)+'</div></div></div><div id="stCoach"></div><div id="stWork">'+(m?'<div class="panel st-panel"><h2>'+ico('lab',23)+u(m.title)+'</h2><p>'+both(m.help)+'</p><div class="st-grid"><div class="st-left"><div class="st-frame"><svg class="st-svg" viewBox="0 0 680 380" role="group" aria-label="'+u(m.title)+'"></svg></div><div class="st-zoom"></div><div class="st-values"></div></div><div class="st-ui"></div></div><div class="st-note" role="status"></div><div class="st-why"></div><div class="st-log"></div></div>':labView(id))+'</div><div id="stReview"></div></section>'
}
function answers(q,sel,cmd,id){
 const shift=(+id.split('-')[1]+(cmd==='pred'?1:0))%q.a.length;
 return '<p>'+both(q.q)+'</p><div class="st-choices">'+q.a.map((_,j)=>{let k=(j+shift)%q.a.length;return B(cmd+':'+k,q.a[k],sel===k)}).join('')+'</div>'
}
const scenario=(id,v)=>labs[id].controls.map((c,i)=>u(c[0])+' = '+labelVal(c,v[i])).join(' · ');
const rails=id=>['9-8','9-9','9-10'].includes(id)?'<div class="st-rail">'+['9-8','9-9','9-10'].filter(k=>k!==id).map(k=>'<a href="#bai/'+k+'/lab">'+u(labs[k].title)+'</a>').join('')+'</div>':'';
function guidance(r){
 const {p,h,m,a,probe:q,id}=r;if(!p.mode||h.pred<0)return '';
 const start=q?scenario(id,defaults(a.controls)):m?both(m.help):both(a.task);
 const test=q?scenario(id,q.target):m?both(m.hint):u('Đổi một điều kiện và ghi thêm một lần.|Change one condition and record another trial.');
 return '<ol class="st-guide"><li>'+u('Lần đầu|First trial')+' · '+start+'</li><li>'+u('Ghi lại số chỉ. Thử tiếp với yêu cầu sau.|Record the readings. Now try the following.')+' '+test+'</li><li>'+u('So sánh hai dòng trong sổ quan sát, rồi giải thích điều thay đổi.|Compare two notebook entries and explain what changed.')+'</li></ol>'
}
function coach(r){
 const {p,m,a,h,id,probe:q,root}=r,mode=p.mode;
 const goal=m?.goal||a.task,task=m?.hint||(q?[0,1].map(g=>[ 'Thiết lập để đạt ', 'Adjust the model to obtain ' ][g]+q.q[g].split(' → ').at(-1).replace('?',String(pair(q.a[0])[g]))):'Ghi hai lần thử khác nhau. So sánh kết quả và trả lời câu hỏi bên dưới.|Record two different trials. Compare them and answer the question below.');
 $('#stCoach',root).innerHTML='<div class="st-box">'+rails(id)+'<b>'+u('Mục tiêu|Goal')+'</b> · '+both(goal)+(mode?'<div class="st-steps"><span>1 · '+u('Dự đoán|Predict')+'</span><span>2 · '+u('Thao tác và ghi kết quả|Test and record')+'</span><span>3 · '+u('Giải thích|Explain')+'</span></div>':'')+(mode===1?guidance(r):'')+(mode===2&&h.pred>=0?'<p><strong>'+u('Nhiệm vụ|Mission')+'</strong> · '+both(task)+'</p>':'')+'<details '+(mode&&h.pred<0?'open':'')+'><summary>'+u('Dự đoán trước khi thử|Predict before testing')+(h.pred<0?'':' ✓')+'</summary>'+(q?'<small>'+u('Các điều kiện ban đầu|Starting settings')+' · '+scenario(id,defaults(a.controls))+'</small>':'')+answers(r.pre,h.pred,'pred',id)+'</details></div>';
 $('#stWork',root).hidden=!!mode&&h.pred<0;
 review(r)
}
function aRead(r){return pair(r.a.compute(...labState(r.id).values).read[r.probe.result]?.[1])}
function review(r){
 const {root,p,h,id,m,s,probe:q}=r;const panel=$('#stReview',root);panel.hidden=$('#stWork',root).hidden;if(panel.hidden)return;
 const rows=m?h.rows:labState(id).rows;
 const win=m?m.win(s):q?JSON.stringify(aRead(r))===JSON.stringify(q.a[0]):rows.length>=2;
 const check=h.checked&&p.mode===2?'<p role="status">'+(win?'✓ '+u('Đã đạt điều kiện thí nghiệm.|Experiment target reached.'):'↻ '+u('Chưa đạt. Kiểm tra lại các điều kiện.|Not yet. Check the conditions.'))+'</p>':'';
 panel.innerHTML='<div class="st-box">'+(p.mode===2?B('test','Kiểm tra nhiệm vụ|Check task')+check:'')+(h.pred>=0?B('compare','Đối chiếu dự đoán|Check prediction')+(h.show?'<p>'+(h.pred===0?'✓ '+u('Dự đoán đúng.|Correct prediction.'):'↻ '+u('Thử lại và so sánh.|Test again and compare.'))+' '+both(r.pre.why)+'</p>':''):'')+(p.mode===2&&q&&h.checked&&!win?'<p>'+u('Gợi ý|Hint')+' · '+scenario(id,q.target)+'</p>':'')+'<details '+(h.ans>=0||p.mode?'open':'')+'><summary>'+u('Phân tích kết quả|Explain your results')+'</summary>'+answers(r.post,h.ans,'ans',id)+(h.ans>=0?'<div role="status">'+(h.ans?'↻ '+u('Xem lại.|Think again.'):'✓ '+u('Chính xác.|Correct.'))+' '+both(r.post.why)+'</div>':'')+'</details><label>'+u('Kết luận từ hai lần thử|What changed between trials?')+'<textarea id="stMemo" rows="2" placeholder="'+u('Ghi điều em quan sát được…|Write your observation…')+'">'+esc(stored('st-note:'+id+':'+p.key,''))+'</textarea></label></div>';
 $('#stMemo',root).onchange=e=>put('st-note:'+id+':'+p.key,e.target.value)
}
function install(){
 const r=live={...plan(here.id),root:$('#stRoom')}, {id,h,m,p,root,a}=r;
 r.probe=m?null:probe(id);r.pre=m?{q:m.ask,a:m.answers,why:m.reason}:r.probe||quiz(id);r.post=m?{q:m.analyse||quiz(id).q,a:m.replies||quiz(id).a,why:m.analysis||quiz(id).why}:quiz(id,!r.probe);
 if(p.full)document.body.classList.add('st-lock');
 coach(r);
 const work=$('#stWork',root);
 root.addEventListener('input',e=>{if(h.checked&&e.target.matches('input[data-lab]')){h.checked=false;review(r)}});
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-f]');if(!el){if(e.target.closest('[data-act="record"],[data-act="switchLab"]'))setTimeout(()=>{if(live===r)review(r)},20);return}
  const [cmd,v,w]=el.dataset.f.split(':');
  if(cmd==='pause'){freeze(halt===null);el.textContent=halt===null?u('Ⅱ Tạm dừng|Ⅱ Pause'):u('▶ Tiếp tục|▶ Resume');work.inert=halt!==null;work.classList.toggle('st-paused',halt!==null);return}
  if(cmd==='full'){p.full=!p.full;root.classList.toggle('st-full',p.full);document.body.classList.toggle('st-lock',p.full);el.textContent=u(p.full?'Thu nhỏ|Minimise':'⛶ Toàn màn hình|⛶ Full screen');if(!p.full)root.scrollIntoView({block:'nearest'});return}
  if(cmd==='mode'){p.mode=+v;for(let b of $$('[data-f^="mode:"]',root))b.setAttribute('aria-pressed',b===el);h.checked=false;coach(r);if(!work.hidden)r.paint?.();return}
  if(cmd==='tab'){p.key=v;render();return}
  if(cmd==='reset'){Object.assign(h,{checked:false,ans:-1,pred:-1,show:false,s:null});if(!m){const b=$('[data-act="labReset"]',work);if(b){b.click();if(live===r)render();return}labState(id).values=defaults(a.controls)}render();return}
  if(cmd==='pred'){h.pred=+v;h.checked=false;h.show=false;coach(r);r.paint?.();return}
  if(cmd==='ans'){h.ans=+v;review(r);return}
  if(cmd==='test'||cmd==='compare'){h[cmd==='test'?'checked':'show']=true;review(r);return}
  if(cmd==='zoom')return r.zoom(+v);
  r.action?.(cmd,v,w,el)
 });
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&p.full)$('[data-f="full"]',root).click()});
 if(m)bench(r);else if(!a.interactive)enhance(r)
}


const blue='#1263bc',teal='#008372',red='#cc3d4b',gold='#eea21c',ink='#153750',grey='#658198',purple='#7546b6';
const tx=(x,y,t,c=ink,z=18,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" font-weight="650" text-anchor="'+a+'">'+esc(t)+'</text>',
rect=(x,y,w,h,c='#fff',r=6,b='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="2"/>',
cir=(x,y,z,c='#fff',b='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>',
ln=(x,y,X,Y,c=ink,w=3,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+d+'"/>',
path=(d,c=ink,w=3,f='none',dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>',
g=(x,y,z,t)=>'<g transform="translate('+x+' '+y+') rotate('+z+')">'+t+'</g>',
arr=(x,y,X,Y,c=blue,w=4,a=1)=>ln(x,y,X,Y,c,w)+g(x+(X-x)*a,y+(Y-y)*a,Math.atan2(Y-y,X-x)/D,path('M0 0L-13 -7V7Z',c,1,c)),
grip=(k,t,body)=>'<g class="st-grip" data-k="'+k+'" aria-label="'+u(t)+'"><title>'+u(t)+'</title>'+body+'</g>',
handle=(x,y,c=blue)=>cir(x,y,21,'#ffffff77',c,1)+cir(x,y,10,c,'#fff',3),
field=(k,t,v,a,b,step=1,unit='')=>'<label class="st-field">'+u(t)+'<output data-o="'+k+'" data-unit="'+unit+'">'+fmt(v)+' '+unit+'</output><input aria-label="'+u(t)+'" type="range" min="'+a+'" max="'+b+'" step="'+step+'" value="'+v+'" data-in="'+k+'"></label>',
opts=(k,arr,v,t)=>'<div class="st-opts">'+(t?'<strong>'+u(t)+'</strong>':'')+arr.map((n,i)=>B('set:'+k+':'+i,n,i===v)).join('')+'</div>',
play=s=>B('play',s.run?'Ⅱ Dừng|Ⅱ Stop':'▶ Chạy|▶ Run',s.run,'st-primary')+B('rew','↺ Về đầu|↺ Rewind'),
zoomBar=()=>B('zoom:-1','−')+B('zoom:0','1×')+B('zoom:1','＋')+'<small>'+u('Cuộn để phóng to · Kéo để di chuyển|Scroll to zoom · Drag to move')+'</small>';
function zoomable(r,frame,svg,custom){
 let z=1,x=0,y=0,ps=new Map(),a=null,len=0;
 const w=custom?680:600,h=custom?380:310;
 const point=e=>{let b=frame.getBoundingClientRect();return {x:w*(e.clientX-b.left)/b.width,y:h*(e.clientY-b.top)/b.height}};
 function transform(){x=cl(x,w*(1-z),0);y=cl(y,h*(1-z),0);svg.style.transformOrigin='0 0';svg.style.transform='translate('+x/w*100+'%,'+y/h*100+'%) scale('+z+')';let layer=frame.querySelector("canvas");if(layer)layer.style.transform=svg.style.transform;$('[data-f="zoom:0"]',r.root).textContent=fmt(z,1)+'×'}
 function scale(f,l=w/2,t=h/2){let prev=z;z=cl(z*f,1,4);x=l-(l-x)*z/prev;y=t-(t-y)*z/prev;transform()}
 r.zoom=i=>scale(i?1.25**i:1/z);
 frame.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||(!e.shiftKey&&((z===1&&e.deltaY>0)||(z===4&&e.deltaY<0))))return;e.preventDefault();let p=point(e);scale(e.deltaY<0?1.12:1/1.12,p.x,p.y)},{passive:false});
 const distance=()=>{let [p,q]=[...ps.values()];return Math.hypot(p.x-q.x,p.y-q.y)||1};
 frame.onpointerdown=e=>{
  if(e.button!==0)return;let p=point(e);ps.set(e.pointerId,p);frame.setPointerCapture(e.pointerId);
  if(ps.size>1){len=distance();a=null;if(r.s?.dragGhost){r.s.dragGhost=null;r.paint?.()}if(r.s?.tmp){r.s.tmp=null;r.paint?.()}return}
  const key=e.target.closest('[data-k]')?.dataset.k;
  a={k:key||(z>1?'_pan':'_bg'),x:(p.x-x)/z,y:(p.y-y)/z,x0:x,y0:y,p,s:{...r.s},moved:false};
  if(a.k!=='_pan')r.start?.(a)
 };
 frame.onpointermove=e=>{
  if(!ps.has(e.pointerId))return;let p=point(e);ps.set(e.pointerId,p);if(ps.size>1){const d=distance();scale(d/len,p.x,p.y);len=d;return}
  if(!a)return;let dx=p.x-a.p.x,dy=p.y-a.p.y;
  if(Math.hypot(dx,dy)<2&&!a.moved)return;a.moved=true;
  if(a.k==='_pan'){x=a.x0+dx;y=a.y0+dy;transform()}else r.drag?.(a.k,(p.x-x)/z,(p.y-y)/z,a)
 };
 function end(e){if(!ps.delete(e.pointerId))return;let p=point(e);if(a&&a.k!=='_pan'&&e.type==='pointerup')r.end?.(a.k,(p.x-x)/z,(p.y-y)/z,a);if(a&&e.type==='pointercancel'&&r.s){r.s.tmp=null;r.s.dragGhost=null;r.paint?.()}a=null}
 frame.onpointerup=frame.onpointercancel=frame.onlostpointercapture=end;
 frame.tabIndex=0;frame.onkeydown=e=>{if(['+','=','-','0'].includes(e.key)){r.zoom(e.key==='0'?0:e.key==='-'?-1:1);e.preventDefault()}else if(e.key.startsWith('Arrow')){let i=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key);let dx=[1,0,-1,0][i],dy=[0,1,0,-1][i];if(z>1){x-=dx*35;y-=dy*35;transform()}else r.key?.(dx,dy);e.preventDefault()}}
}
function enhance(r){
 const {root,a,id}=r,svg=$('#lab',root);let frame=document.createElement('div');frame.className='st-frame st-old';svg.before(frame);frame.appendChild(svg);
 let n=a.controls.findIndex(c=>c.length===6);if(n<0)n=0;
 if(r.probe)n=r.probe.axis;const menu=document.createElement('div');menu.className='st-zoom';frame.after(menu);
 menu.innerHTML=zoomBar()+'<div class="st-direct"><span>'+u('Kéo ngang trên hình để đổi|Drag across the diagram to change')+'</span>'+a.controls.map((c,i)=>B('axis:'+i,c[0],n===i)).join('')+'</div>';
 r.action=(cmd,v)=>{if(cmd==='axis'){n=+v;$$('[data-f^="axis:"]',menu).forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==='axis:'+n))}};
 function adjust(val){const c=a.controls[n];if(c.length===3){let j=choiceOrder(c)[cl(Math.round(val),0,c[1].length-1)];$('[data-act="switchLab"][data-value="'+n+'-'+j+'"]',root)?.click()}else{const el=$('#var'+n,root);el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}))}}
 function change(x){let c=a.controls[n],f=cl((x-35)/530,0,1);adjust(c.length===3?Math.floor(f*c[1].length):c[1]+(c[2]-c[1])*f)}
 r.key=(dx,dy)=>{let c=a.controls[n],v=labState(id).values[n];adjust((c.length===3?choiceOrder(c).indexOf(v):v)+(dx-dy)*(c.length===3?1:c[3]))};
 r.drag=(k,x)=>{if(!a.controls[n].prompt)change(x)};r.end=(k,x)=>change(x);
 zoomable(r,frame,svg,false);
 for(let b of $$('[data-act="switchLab"]',root)){
  b.style.touchAction='none';b.onpointerdown=e=>{let x=e.clientX,y=e.clientY,ghost=null;b.setPointerCapture(e.pointerId);
   b.onpointermove=f=>{if(!ghost&&Math.hypot(f.clientX-x,f.clientY-y)>7){ghost=document.createElement('div');ghost.className='st-ghost';ghost.textContent=b.textContent;root.appendChild(ghost)}
   if(ghost){ghost.style.left=f.clientX+'px';ghost.style.top=f.clientY+'px'}};
   b.onpointerup=b.onpointercancel=f=>{b.onpointermove=null;if(!ghost)return;ghost.remove();const t=frame.getBoundingClientRect();b.addEventListener('click',ev=>{if(f.type!=='pointerup'||f.clientX<t.left||f.clientX>t.right||f.clientY<t.top||f.clientY>t.bottom)ev.stopPropagation()},{once:true})};
  }
 }
}
function bench(r){
 const {root,p,h,m,s,id}=r,frame=$('.st-frame',root),svg=$('.st-svg',root),ui=$('.st-ui',root),read=$('.st-values',root),why=$('.st-why',root),note=$('.st-note',root),log=$('.st-log',root);
 $('.st-zoom',root).innerHTML=zoomBar();
 function table(){log.innerHTML='<div class="st-logtop">'+B('save','＋ Ghi kết quả|＋ Record',null,'st-primary')+'<strong>'+u('Sổ quan sát|Notebook')+' · '+h.rows.length+'/12</strong>'+(h.rows.length?B('undo','Bỏ lần cuối|Undo last'):'')+'</div>'+(h.rows.length?'<div class="log"><table><thead><tr><th>#</th><th>'+u('Điều kiện|Conditions')+'</th><th>'+u('Kết quả|Readings')+'</th></tr></thead><tbody>'+h.rows.map((q,i)=>'<tr><td>'+(i+1)+'</td><td>'+u(q.name)+'</td><td>'+q.items.map(([k,v])=>u(k)+' = '+esc(v)).join(' · ')+'</td></tr>').join('')+'</tbody></table></div>':'')}
 const gpu=depthView(r,frame,svg);
 let token=0,prev=0;
 function loop(time){token=0;if(live!==r||!root.isConnected)return;if(!s.run)return;if(time-prev>=30&&!$('#stWork',root).hidden){m.tick?.(s,Math.min((time-prev)/1000,.06));prev=time;paint(!s.run)}else token=raf(loop)}
 function paint(controls=false){
  svg.innerHTML='<defs><linearGradient id="stSky" x2="0" y2="1"><stop stop-color="#cceafa"/><stop offset="1" stop-color="#f7fcff"/></linearGradient><linearGradient id="stSteel"><stop stop-color="#758b9f"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#91abc0"/></linearGradient></defs>'+m.svg(s);
  gpu?.();read.innerHTML=facts(m.values(s));let exp=both(m.why(s));if(why.innerHTML!==exp)why.innerHTML=exp;
  note.innerHTML=s.msg?both(s.msg):'';
  if(controls){let focus=document.activeElement?.dataset.f;ui.innerHTML=m.ui(s);if(focus)$$('[data-f]',ui).find(b=>b.dataset.f===focus)?.focus({preventScroll:true})}
  for(const el of $$('input[data-in]',ui)){const k=el.dataset.in;let v=s[k];if(+el.value!==v)el.value=v;const o=$('[data-o="'+k+'"]',ui);if(o)o.textContent=fmt(v)+' '+o.dataset.unit}
  if(s.run&&!token){if(!prev)prev=now();token=raf(loop)}
 }
 r.paint=()=>paint(true);
 r.action=(cmd,v,w,el)=>{
  if(cmd==='save'||cmd==='undo'){
   if(cmd==='save'){if(m.valid&&!m.valid(s)){note.textContent=u('Hoàn tất thao tác trước khi ghi.|Complete the experiment before recording.');return}h.rows.push({name:m.summary(s),items:m.values(s)});if(h.rows.length>12)h.rows.shift()}else h.rows.pop();
   put('stem5:'+id+':'+p.key,h.rows);table();review(r);return
  }
  s.msg=null;
  if(cmd==='set'){s[v]=+w;m.change?.(s,v)}
  else if(cmd==='play'){s.run=!s.run;prev=now();m.begin?.(s)}
  else m.cmd?.(s,cmd,v,w);
  paint(true);if(h.checked)review(r)
 };
 ui.oninput=e=>{let k=e.target.dataset.in;if(!k)return;s[k]=+e.target.value;s.msg=null;m.change?.(s,k);paint();if(h.checked)review(r)};
 ui.onchange=e=>{if(e.target.dataset.in){const k=e.target.dataset.in;paint(true);$('[data-in="'+k+'"]',ui)?.focus({preventScroll:true})}};
 r.drag=(k,x,y,a)=>{m.drag?.(s,k,x,y,a);paint()};
 r.end=(k,x,y,a)=>{if(a.moved)m.drop?.(s,k,x,y,a);else m.tap?.(s,k,x,y);paint(true);if(h.checked)review(r)};
 r.key=(dx,dy)=>{if(m.key){m.key(s,dx,dy);paint(true)}else{let inp=$('input',ui);if(inp){inp.value=+inp.value+(dx-dy)*+inp.step;inp.dispatchEvent(new Event('input',{bubbles:true}))}}};
 r.off=()=>{caf(token);r.dispose?.();s.run=false;s.msg=null};
 zoomable(r,frame,svg,true);paint(true);table()
}



// WebGL sphere impostors for spatial models. SVG remains the accessible, no-GPU renderer.
function depthView(r,frame,svg){
 const {p,h,s}=r;if(!['atom','molecule','cell'].includes(p.key))return;
 const canvas=document.createElement('canvas');canvas.className='st-depth';canvas.width=1360;canvas.height=760;canvas.setAttribute('aria-hidden','true');
 let gl;
 try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return;
 const program=gl.createProgram();
 function shader(kind,src){let sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('shader');gl.attachShader(program,sh);gl.deleteShader(sh)}
 shader(gl.VERTEX_SHADER,'attribute vec2 point; attribute vec4 sphere; attribute vec3 col; varying vec2 xy; varying vec3 pigment; void main(){xy=point; pigment=col; vec2 centre=sphere.xy+point*sphere.w; gl_Position=vec4(centre.x/340.0-1.0,1.0-centre.y/190.0,-sphere.z/380.0,1.0);}');
 shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 xy; varying vec3 pigment; void main(){float d=dot(xy,xy); if(d>1.0)discard; vec3 n=vec3(xy,sqrt(max(0.0,1.0-d))); vec3 l=normalize(vec3(-.5,-.7,.75));float k=max(dot(n,l),0.0);float hi=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.0),25.0); gl_FragColor=vec4(pigment*(.58+.57*k)+vec3(.57*hi+.085*n.z),1.0);}');
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');gl.useProgram(program);
 let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 for(let [k,size,offset] of [['point',2,0],['sphere',4,2],['col',3,6]]){let q=gl.getAttribLocation(program,k);gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,size,gl.FLOAT,false,36,4*offset)}
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);frame.append(canvas);
 function clear(){svg.classList.remove('st-gpu');canvas.style.display='none'}
 canvas.addEventListener('webglcontextlost',clear);
 r.dispose=()=>{clear();gl.deleteProgram(program);gl.deleteBuffer(buf);gl.getExtension('WEBGL_lose_context')?.loseContext()};
 return ()=>{
  if(gl.isContextLost())return clear();
  const data=[];
  function push(x,y,z,rad,id){const n=parseInt(balls[id].slice(1),16),c=[n>>16,(n>>8)&255,n&255].map(v=>v/255);for(let [i,j] of [[-1,1],[1,1],[-1,-1],[-1,-1],[1,1],[1,-1]])data.push(i,j,x,y,z,rad,...c)}
  if(p.key==='atom'){
   push(340,185,0,34,1);
   shells(s).forEach((n,i)=>{for(let j=0;j<n;j++){let a=Math.PI*2*j/n+i*.41,l=66+31*i,[x,y,z,f]=project(s,l*Math.cos(a),l*Math.sin(a),0);push(x,y,z,f*11,3)}})
  }else if(p.key==='molecule'){
   let [,ids,xyz]=mol[s.type];xyz.slice(0,s.filled).forEach((p,i)=>{let [x,y,z,f]=project(s,...p);push(x,y,z,f*(ids[i]?38:27),ids[i])})
  }else cellList(s).forEach(([name,info,a,b,c,R,id],i)=>{if(i===1||i===5||s.only&&i!==s.item)return;let [x,y,z,f]=project(s,a,b,c);push(s.only?340:x,s.only?195:y,z,s.only?98:R*f,id)});
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,data.length/9);
  canvas.style.display='block';canvas.style.transform=svg.style.transform;svg.classList.add('st-gpu')
 }
 }catch{return}
}


const series=(x,y,w,h,X,Y,sets,xt,yt)=>{
 let a=rect(x-55,y-24,w+103,h+66,'#fff',12)+map(5,i=>ln(x,y+h*i/4,x+w,y+h*i/4,'#d8e4ec',1)+tx(x-9,y+h*i/4+5,fmt(Y*(1-i/4),1),grey,14,'end')+tx(x+w*i/4,y+h+20,fmt(X*i/4,1),grey,14))+ln(x,y,x,y+h,grey,2)+ln(x,y+h,x+w,y+h,grey,2)+tx(x+10,y-5,yt,ink,15,'start')+tx(x+w+25,y+h+17,xt,ink,15);
 for(const [c,pts] of sets){if(!pts.length)continue;let z=pts.map(([t,v])=>[x+t/X*w,y+h*(1-v/Y)]);a+=path('M'+z.map(v=>v.join(' ')).join('L'),c,3)+cir(...z.at(-1),5,c)}
 return a
};
const raT=s=>Math.max((s.d-s.a)/s.v,(s.d-s.b)/s.w),raPos=(s,i)=>Math.min(s.d,(i?s.b:s.a)+(i?s.w:s.v)*s.t);
function car(x,y,c,i,t){return g(x,y,0,rect(-35,-20,67,23,c,7)+path('M-23 -20L-13 -34H9L23 -20Z',c,4,'#d6f5ff')+ln(-2,-34,-2,-20,c)+rect(24,-16,9,7,'#fff49e')+[-21,18].map(a=>g(a,0,180*t,cir(0,0,10,ink)+cir(0,0,5,'#dee9ef')+ln(-4,0,4,0,grey,2))).join('')+tx(-1,-4,i?'B':'A','#fff',16))}
add('7-8 7-9 7-10','race',{
 title:'Đường đua hai xe|Two-car race',goal:'Đọc độ dốc của đồ thị và so sánh thời gian về đích.|Read a distance graph and compare finish times.',
 help:'Kéo xe để cho xuất phát trước, kéo cờ để dời đích. Kéo chấm trên đồ thị để xem lại từng thời điểm.|Drag either car for a head start or move the flag. Scrub the graph to inspect any instant.',
 hint:'Cho hai xe xuất phát từ 0. Điều chỉnh để A về đích trong 5 s, trước B. Chạy đến cuối.|Start both at zero. Make A finish in 5 s ahead of B. Run to the end.',
 ask:'Cùng xuất phát và cùng đích, xe có tốc độ gấp đôi cần bao lâu?|With a common start and finish, how long does a car at twice the speed need?',
 answers:['Nửa thời gian|Half as long','Gấp đôi|Twice as long'],reason:'Với cùng quãng đường s, t = s/v.|For the same distance s, t = s/v.',
 analyse:'Đoạn nằm ngang sau khi xe về đích cho biết điều gì?|What does the horizontal section after the finish mean?',replies:['Xe đã dừng|The car has stopped','Xe đang tăng tốc|The car is accelerating'],analysis:'Thời gian tăng nhưng quãng đường không đổi.|Time passes without additional distance.',
 make:()=>({a:0,b:0,d:60,v:12,w:8,t:0}),win:s=>!s.a&&!s.b&&s.d===5*s.v&&s.v>s.w&&s.t>=5,summary:s=>'A '+s.v+' m/s · B '+s.w+' m/s · '+s.d+' m · '+fmt(s.t)+' s · A₀ '+s.a+' m · B₀ '+s.b+' m',
 values:s=>[row('A · đã đi|A · travelled',fmt(raPos(s,0)-s.a)+' m'),row('B · đã đi|B · travelled',fmt(raPos(s,1)-s.b)+' m'),row('Thời gian|Time',fmt(s.t)+' s')],
 why:s=>{let a=(s.d-s.a)/s.v,b=(s.d-s.b)/s.w;return 't = s/v  ·  A = '+fmt(a)+' s  ·  B = '+fmt(b)+' s. '+u(a===b?'Hai xe về đích cùng lúc.|It is a tie.':a<b?'A về trước.|A finishes first.':'B về trước.|B finishes first.')},
 ui:s=>field('d','Vạch đích|Finish',s.d,20,100,1,'m')+field('v','Tốc độ A|Speed A',s.v,2,20,1,'m/s')+field('w','Tốc độ B|Speed B',s.w,2,20,1,'m/s')+field('a','Vạch đầu A|Start A',s.a,0,s.d-1,1,'m')+field('b','Vạch đầu B|Start B',s.b,0,s.d-1,1,'m')+field('t','Thời gian|Time',s.t,0,raT(s),.01,'s')+play(s),
 svg(s){const f=60+s.d*5.45,T=raT(s);return rect(0,0,680,170,'url(#stSky)')+path('M0 64Q180 -23 340 63Q483 -14 680 55V140H0Z','none',0,'#79c9ae')+rect(0,49,680,120,'#475f78',0)+ln(0,108,680,108,'#fff',2,'15 10')+grip('d','Đích|Finish',ln(f,9,f,164,'#fff',5)+rect(f,5,40,22,ink,1)+map(8,i=>rect(f+(i%4)*10,5+Math.floor(i/4)*11,10,11,(i+Math.floor(i/4))%2?ink:'#fff',0))+tx(f-5,28,s.d+' m',ink,19,'end'))+map(2,i=>grip(i?'b':'a','Xe|Car',car(60+raPos(s,i)*5.45,90+58*i,i?'#f78a28':'#0985e2',i,raPos(s,i))))+tx(25,25,'A',blue,18)+tx(55,25,'B','#a34700')+series(82,208,525,123,T,s.d,[[blue,0],['#ed8122',1]].map(([c,i])=>[c,[[0,0],[Math.min(s.t,(s.d-(i?s.b:s.a))/(i?s.w:s.v)),raPos(s,i)-(i?s.b:s.a)],[s.t,raPos(s,i)-(i?s.b:s.a)]]]),'t (s)','s (m)')+grip('t','Thời gian|Time',ln(82+525*s.t/T,210,82+525*s.t/T,331,teal,2,'6 4')+cir(82+525*s.t/T,331,9,teal,'#fff'))},
 drag(s,k,x,y,a){s.run=false;if(k==='d'){s.d=cl(Math.round((x-60)/5.45),20,100);this.change(s,k)}else if(y>178||k==='t')s.t=cl((x-82)/525,0,1)*raT(s);else if(k==='a'||k==='b'){s.t=0;s[k]=cl(Math.round((x-60)/5.45),0,s.d-1)}},
 change(s,k){s.run=false;if(k!=='t')s.t=0;s.a=Math.min(s.a,s.d-1);s.b=Math.min(s.b,s.d-1)},begin(s){if(s.t>=raT(s)-.0001)s.t=0},cmd(s){s.t=0;s.run=false},tick(s,dt){s.t=Math.min(raT(s),s.t+dt);if(s.t>=raT(s))s.run=false}
});
const horiz=s=>s.f*Math.cos(s.deg*D),fric=s=>s.mu*s.mass*10,force=s=>horiz(s)-(Math.abs(s.v)>.0001?Math.sign(s.v)*fric(s):cl(horiz(s),-fric(s),fric(s)));
add('6-40 6-41 6-44 9-4','push',{
 title:'Đẩy thùng hàng|Push a crate',goal:'Thay đổi lực, hướng, khối lượng và ma sát để tìm lúc vật bắt đầu trượt.|Explore when a crate begins to slide by varying force, direction, mass and friction.',
 help:'Nhìn từ trên xuống. Kéo đầu vectơ lực hoặc xoay núm. Chỉ xét chuyển động dọc ray. Bấm Chạy.|Top view. Drag the vector tip or turn the dial, then run. Motion is constrained to the rail.',
 hint:'Giữ thùng đứng yên với lực đẩy ngang từ 5 N trở lên nhờ ma sát.|Use friction to hold the crate at rest with a horizontal push of at least 5 N.',
 ask:'Nếu lực đẩy nhỏ hơn ma sát nghỉ cực đại, thùng đang đứng yên sẽ thế nào?|If a push is below the static friction limit, what happens to a stationary crate?',answers:['Đứng yên|Stays at rest','Luôn trượt|Always slides'],reason:'Ma sát nghỉ cân bằng lực đẩy dọc ray trong giới hạn của nó.|Static friction can balance the push along the rail up to its limit.',
 make:()=>({mass:3,mu:.2,f:14,deg:0,v:0,x:0,t:0}),win:s=>Math.abs(horiz(s))>=5&&Math.abs(s.v)<.001&&Math.abs(force(s))<.001,
 summary:s=>s.mass+' kg · '+s.f+' N · '+s.deg+'° · μ '+fmt(s.mu),
 values:s=>[row('Hợp lực dọc ray|Net along rail',fmt(force(s))+' N'),row('Vận tốc|Velocity',fmt(s.v)+' m/s'),row('Vị trí|Position',fmt(s.x)+' m')],
 why:s=>'Fₓ = '+fmt(horiz(s))+' N · μmg = '+fmt(fric(s))+' N · g = 10 m/s². '+u('Giả sử hệ số ma sát nghỉ và trượt bằng nhau. Dừng mô phỏng ở cuối ray.|Equal static and sliding coefficients. Simulation stops at the rail end.'),
 ui:s=>field('f','Lực|Force',s.f,0,30,1,'N')+field('deg','Hướng|Direction',s.deg,-180,180,1,'°')+field('mass','Khối lượng|Mass',s.mass,1,10,1,'kg')+field('mu','Ma sát μ|Friction μ',s.mu,0,.8,.05)+play(s),
 svg(s){let x=340+s.x*20,L=36+s.f*2.6,theta=s.deg*D;return rect(0,0,680,380,'url(#stSky)')+rect(40,124,600,130,'#dbe7ed',20)+map(2,j=>rect(30,130+104*j,620,13,grey,4))+map(21,i=>ln(140+i*20,272,140+i*20,i%5?280:290,grey,2)+(i%5?'':tx(140+i*20,311,i-10)))+tx(579,310,'m')+rect(x-46,147,92,84,'#bf7d36',6,'#885322')+rect(x-37,156,74,66,'#ffce86')+ln(x-32,161,x+32,216,'#bb7c46',6)+ln(x+32,161,x-32,216,'#bb7c46',6)+tx(x,347,s.mass+' kg')+grip('vec','Kéo lực|Drag force',g(x,189,-s.deg,(s.f?arr(0,0,L,0,blue,6):'')+handle(L,0)))+grip('dial','Xoay hướng|Rotate',cir(590,60,41,'#fff',grey)+arr(590,60,590+35*Math.cos(theta),60-35*Math.sin(theta),teal))+tx(104,50,s.f+' N · '+s.deg+'°',blue,22)},
 drag(s,k,x,y,a){let dial=k==='dial',dx=x-(dial?590:340+a.s.x*20),dy=(dial?60:189)-y;s.deg=Math.round(Math.atan2(dy,dx)/D);if(!dial)s.f=cl(Math.round((Math.hypot(dx,dy)-36)/2.6),0,30)},
 cmd(s){s.x=s.v=s.t=0;s.run=false},tick(s,dt){let last=s.v;s.v+=force(s)*dt/s.mass;if(last*s.v<0||Math.abs(s.v)<.0001)s.v=0;s.x+=(last+s.v)*dt/2;s.t+=dt;if(Math.abs(s.x)>=10){s.x=cl(s.x,-10,10);s.run=false;s.msg='Đã tới giới hạn ray. Bấm Về đầu.|Rail limit reached. Rewind.'}}
});
add('8-15 8-16','press',{
 title:'Máy ép và bể nước|Press and tank',goal:'Phân biệt áp suất do lực ép và do cột chất lỏng.|Distinguish contact pressure from liquid pressure.',
 help:'Kéo đầu mũi tên để chỉnh lực, mép bàn ép để đổi diện tích và đầu dò để đo theo độ sâu.|Drag the arrow tip, the edge of the plate and the underwater probe.',
 hint:'Điều chỉnh để hai áp suất cùng bằng 10 kPa.|Make both pressures equal to 10 kPa.',ask:'Giữ nguyên lực, giảm một nửa diện tích. Áp suất sẽ thế nào?|What if area halves at constant force?',answers:['Tăng gấp đôi|Doubles','Giảm một nửa|Halves'],reason:'p = F/S. Diện tích ở mẫu số.|p = F/A. The area is the denominator.',
 make:()=>({f:60,area:100,depth:2,rho:1000}),win:s=>s.f===s.area&&s.rho*s.depth===1000,
 summary:s=>s.f+' N · '+s.area+' cm² · '+fmt(s.depth)+' m · '+s.rho+' kg/m³',
 values:s=>[row('Mặt ép|Plate',fmt(10*s.f/s.area)+' kPa'),row('Do chất lỏng|Liquid only',fmt(s.rho*s.depth/100)+' kPa')],
 why:s=>'p = F/S · 1 cm² = 0,0001 m² · Δp = ρgh · g = 10 m/s². '+u('Đầu dò chỉ phần áp suất tăng so với mặt thoáng.|The probe reads gauge pressure relative to the surface.'),
 ui:s=>field('f','Lực ép|Force',s.f,0,200,5,'N')+field('area','Diện tích|Area',s.area,20,200,5,'cm²')+field('depth','Độ sâu|Depth',s.depth,0,5,.1,'m')+field('rho','Khối lượng riêng|Density',s.rho,800,1200,50,'kg/m³'),
 svg(s){let w=s.area*1.28,y=78+s.depth*48,Y=220-.77*s.f;return rect(10,20,320,338,'#f6faff',20)+rect(25,264,290,65,'#edc087')+rect(170-w/2,235,w,29,'url(#stSteel)',5,grey)+grip('area','Diện tích|Area',handle(170+w/2,249,teal))+grip('f','Lực|Force',(s.f?arr(170,Y,170,230,red,6):'')+handle(170,Y,red))+tx(170,47,s.f+' N',red,22)+tx(170,305,s.area+' cm²')+rect(362,78,298,262,'#87d4f5')+path('M362 44V340H660V44',grey,6)+map(6,i=>tx(401,85+48*i,i+' m')+ln(430,78+i*48,650,78+i*48,blue,1,'4 6'))+ln(550,47,550,y)+grip('depth','Đầu dò|Probe',cir(550,y,25,teal,'white',4)+cir(550,y,12,'#fff'))+tx(516,45,'h = '+fmt(s.depth)+' m')},
 drag(s,k,x,y){if(k==='depth'||x>350)s.depth=cl(Math.round((y-78)/4.8)/10,0,5);else if(k==='area')s.area=cl(5*Math.round(Math.abs(x-170)/3.2),20,200);else s.f=cl(5*Math.round((220-y)/3.85),0,200)}
});


const media=['Không khí|Air','Nước|Water','Thép|Steel'],cWave=s=>[340,1500,5000][s.env];
add('7-12 7-13 7-14','waves',{
 title:'Sóng âm và âm phản xạ|Sound and echoes',goal:'Nối tần số, biên độ và bước sóng với hình ảnh dao động.|Connect frequency, amplitude and wavelength with oscillations.',
 help:'Kéo chấm đỏ lên xuống để đổi biên độ, sang ngang để đổi bước sóng. Sóng dọc được chiếu chậm. Đồ thị biểu diễn li độ.|Drag the red dot vertically for amplitude or horizontally for wavelength. Longitudinal motion is slowed. The curve shows displacement.',
 hint:'Đặt môi trường không khí. Tìm tần số cho bước sóng 1 m.|In air, find the frequency for a 1 m wavelength.',
 ask:'Khi tần số tăng gấp đôi trong cùng môi trường, bước sóng thay đổi ra sao?|In the same medium, what if frequency doubles?',answers:['Giảm một nửa|Halves','Tăng gấp đôi|Doubles'],reason:'λ = v/f. Tốc độ truyền âm được giữ cố định trong mỗi môi trường.|λ = v/f. Wave speed is held constant within each medium.',
 make:()=>({env:0,f:340,A:45,d:34,t:0,run:false}),win:s=>!s.env&&s.f===340,summary:s=>u(media[s.env])+' · '+s.f+' Hz · A '+s.A+' · '+s.d+' m',
 values:s=>[row('Tốc độ|Speed',cWave(s)+' m/s'),row('Bước sóng|Wavelength',fmt(cWave(s)/s.f,3)+' m'),row('Thời gian khứ hồi|Round trip',fmt(2000*s.d/cWave(s))+' ms')],
 why:s=>'λ = v/f · t = 2d/v. '+u('Âm cao khi tần số lớn. Biên độ lớn hơn thường cho âm to hơn nếu các điều kiện khác như nhau.|Higher frequency means higher pitch. A larger amplitude usually sounds louder, other conditions equal.'),
 ui:s=>opts('env',media,s.env)+field('f','Tần số|Frequency',s.f,100,1000,10,'Hz')+field('A','Biên độ tương đối|Relative amplitude',s.A,0,70)+field('d','Khoảng cách tới vách|Distance to wall',s.d,1,100,1,'m')+play(s)+B('sound','Nghe 0,7 s|Listen for 0.7 s'),
 svg(s){let L=44000/s.f,am=x=>s.A*Math.sin(Math.PI*2*(x/L-s.f*s.t)),X=55+L,Y=262-s.A;return rect(0,0,680,380,'url(#stSky)')+tx(340,31,u('Chuyển động của các hạt|Particle motion'),ink,20)+rect(18,56,24,89,ink)+rect(42+am(0)*.09,48,9,105,teal)+map(54,i=>map(7,j=>cir(61+11*i+am(i*11)*.088,60+j*14,4,j===3?red:blue)))+ln(55,262,644,262,grey,2,'5 5')+path('M'+map(295,i=>(55+2*i)+','+(262-am(i*2))+' '),blue,3)+ln(55,176,X,176,teal,3)+map(2,i=>ln(i?X:55,170,i?X:55,183,teal,3))+tx((55+X)/2,163,'λ',teal)+grip('dot','Biên độ và bước sóng|Amplitude and wavelength',ln(X,176,X,Y,red,1,'3 5')+handle(X,Y,red))+tx(340,361,'λ = '+fmt(cWave(s)/s.f,3)+' m    ·    '+s.f+' Hz',ink,20)},
 drag(s,k,x,y){s.f=cl(Math.round(4400/Math.max(44,x-55))*10,100,1000);s.A=cl(Math.round(262-y),0,70);s.run=false},
 tick(s,dt){s.t+=dt*.002},cmd(s,k){if(k==='rew'){s.run=false;s.t=0;return}if(k!=='sound')return;try{let ac=new AudioContext(),o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.frequency.value=s.f;a.gain.value=0;a.gain.linearRampToValueAtTime(.065*s.A/70,t+.03);a.gain.linearRampToValueAtTime(0,t+.7);o.connect(a).connect(ac.destination);o.onended=()=>ac.close();o.start();o.stop(t+.71)}catch{s.msg='Thiết bị chưa hỗ trợ phát âm.|Audio is unavailable.'}}
});
const mat=['Không khí|Air','Nước|Water','Thủy tinh|Glass','Gương|Mirror'],ri=i=>[1,1.33,1.5][i];
function refr(s){let v=ri(s.a)*Math.sin(s.i*D)/ri(s.b);return s.b===3||v>1+1e-10?null:Math.asin(cl(v,-1,1))/D}
add('7-16 9-5','rays',{
 title:'Gương và mặt phân cách|Mirror and interface',goal:'Đo góc từ pháp tuyến. So sánh phản xạ với khúc xạ.|Measure from the normal. Compare reflection and refraction.',
 help:'Kéo đèn laser theo cung tròn, thử thay vật liệu phía dưới.|Move the laser along the arc and change the lower material.',
 hint:'Chọn thủy tinh ở trên, không khí ở dưới. Làm tia khúc xạ biến mất.|Set glass above air. Make the refracted ray disappear.',
 ask:'Với gương phẳng, khi i = 35° thì góc phản xạ bằng bao nhiêu?|On a plane mirror, what is the reflection angle for i = 35°?',answers:['35°','55°'],reason:'Góc phản xạ bằng góc tới, cùng đo từ pháp tuyến.|Both angles are measured from the normal and are equal.',
 make:id=>({a:0,b:id==='7-16'?3:1,i:40,color:0}),win:s=>s.a===2&&!s.b&&refr(s)===null,
 summary:s=>u(mat[s.a])+' → '+u(mat[s.b])+' · '+s.i+'°',values:s=>[row('Góc tới|Incidence',s.i+'°'),row('Phản xạ|Reflection',s.a===s.b?'—':s.i+'°'),row('Khúc xạ|Refraction',refr(s)==null?'—':fmt(refr(s))+'°')],
 why:s=>s.b===3?'i = i′':s.a===s.b?'Tia đi thẳng trong cùng môi trường.|The ray continues straight in the same medium.':refr(s)==null?'Phản xạ toàn phần. Không còn tia truyền ra.|Total internal reflection. There is no transmitted ray.':'n₁ sin i = n₂ sin r   ·   i = i′',
 ui:s=>opts('a',mat.slice(0,3),s.a,'Trên|Above')+opts('b',mat,s.b,'Dưới|Below')+field('i','Góc tới|Incidence',s.i,0,85,1,'°')+opts('color',['Đỏ|Red','Lục|Green','Lam|Blue'],s.color),
 svg(s){let i=s.i*D,q=refr(s),c=[red,teal,blue][s.color],x=Math.sin(i)*143,y=Math.cos(i)*143,f=['#f4fbff','#b7e2f5','#c6d6f2','url(#stSteel)'];return rect(0,0,680,190,f[s.a])+rect(0,190,680,190,f[s.b])+ln(0,190,680,190,ink)+ln(340,6,340,374,grey,2,'7 6')+tx(364,26,'N')+tx(361,365,'N′')+tx(70,36,u(mat[s.a]))+tx(70,354,u(mat[s.b]))+arr(340-x,190-y,340,190,c,4,.5)+(s.a!==s.b?arr(340,190,340+x*1.23,190-y*1.23,c,3,s.i?.5:.72):'')+(q==null?'':arr(340,190,340+177*Math.sin(q*D),190+177*Math.cos(q*D),c,4,.5))+(s.i>2?path('M'+(340-55*Math.sin(i))+' '+(190-55*Math.cos(i))+' A55 55 0 0 1 340 135',ink,2)+(s.a===s.b?'':path('M340 123 A67 67 0 0 1 '+(340+67*Math.sin(i))+' '+(190-67*Math.cos(i)),teal,2)):'')+grip('laser','Laser',g(340-x,190-y,-s.i,rect(-13,-36,26,36,ink)+rect(-10,-9,20,10,c)))+cir(340,190,5,ink)+tx(320,216,'I')+tx(586,81,'i = '+s.i+'°',ink,20)+(s.a===s.b?'':tx(586,112,'i′ = '+s.i+'°',ink,20))+(q==null?'':tx(587,316,'r = '+fmt(q,1)+'°',ink,20))},
 drag(s,k,x,y){s.i=cl(Math.round(Math.atan2(340-x,190-y)/D),0,85)}
});
const flux=s=>(s.flip?-1:1)*s.n*1e5/((s.l-s.x)**2+4000)**1.5;
function fieldDir(s,x,y){let u=0,v=0;for(let i of [-1,1]){let a=x-s.x-62*i,b=y-180,z=i*(s.flip?-1:1)/Math.max(12,Math.hypot(a,b))**3;u+=z*a;v+=z*b}return Math.atan2(v,u)/D}
add('7-18 7-19 7-20 9-14','field',{
 title:'Bản đồ từ trường|Magnetic field map',goal:'Khảo sát hướng của từ trường và sự biến thiên từ thông qua cuộn dây.|Explore field direction and changing magnetic flux through a coil.',
 help:'Kéo kim la bàn quanh nam châm. Dịch nam châm hoặc cuộn dây dọc trục. Quan sát kim điện kế khi khoảng cách thay đổi.|Move the compass around the magnet. Slide the magnet or coil along the axis. Watch the meter as their separation changes.',
 hint:'Đảo cực rồi đưa cuộn dây và nam châm đến cách nhau dưới 180 đơn vị.|Reverse the poles and reduce centre separation below 180 units.',
 ask:'Giữ cuộn dây và nam châm đứng yên. Kim điện kế sẽ thế nào sau khi ổn định?|Hold both still. Where does the meter settle?',answers:['Về 0|At zero','Luôn lệch|Always deflected'],reason:'Từ thông không đổi nên không có dòng điện cảm ứng.|Constant flux induces no current.',
 make:()=>({x:188,l:450,cx:333,cy:74,n:10,flip:0,v:0,peak:0,last:flux({x:188,l:450,n:10}),tm:0}),win:s=>s.flip&&s.l-s.x<180,
 summary:s=>s.n+' · '+(s.flip?'S':'N')+' · '+(s.l-s.x),values:s=>[row('Khoảng cách mô hình|Model distance',s.l-s.x),row('Góc kim la bàn|Compass angle',fmt(-fieldDir(s,s.cx,s.cy),0)+'°'),row('Độ lệch cực đại|Peak deflection',fmt(s.peak))],
 why:s=>'Đầu đỏ của la bàn chỉ theo từ trường. Đường sức ngoài nam châm hướng từ N đến S. Điện kế minh hoạ tương đối, cuộn dây nối kín.|Red points along the magnetic field. Outside, field lines run from N to S. The closed-coil meter shows relative changes.',
 ui:s=>opts('flip',['N →','S →'],s.flip)+field('x','Nam châm|Magnet',s.x,79,340)+field('l','Cuộn dây|Coil',s.l,240,537)+field('n','Số vòng|Turns',s.n,4,16)+field('cx','La bàn X|Compass X',s.cx,42,638)+field('cy','La bàn Y|Compass Y',s.cy,42,338),
 svg(s){let f=s.flip?-1:1;return rect(0,0,680,380,'url(#stSky)')+map(18,j=>{let x=s.x+62*f,y=180,t=(j-8.5)*17*D;x+=10*f*Math.cos(t);y+=10*Math.sin(t);let d='M'+x+' '+y,arrow='';for(let i=0;i<250;i++){let a=fieldDir(s,x,y)*D;x+=4*Math.cos(a);y+=4*Math.sin(a);d+='L'+rnd(x,1)+' '+rnd(y,1);if(i===14)arrow=g(x,y,a/D,path('M-7 -4L2 0L-7 4',teal,2));if(x<0||x>680||y<0||y>380||Math.hypot(x-s.x+62*f,y-180)<10)break}return path(d,'#60b4b0',1.45)+arrow})+grip('x','Nam châm|Magnet',g(s.x,180,0,map(2,j=>rect(66*(j-1),-19,66,38,(j===s.flip)?blue:red,4)+tx(66*j-33,7,j===s.flip?'S':'N','#fff',24))))+path('M'+(s.l-42)+' 180V315H595V180H'+(s.l+42),ink,3)+grip('l','Cuộn dây|Coil',rect(s.l-46,140,92,80,'#ffffff88')+map(s.n,j=>'<ellipse cx="'+(s.l-42+84*j/(s.n-1))+'" cy="180" rx="10" ry="42" fill="none" stroke="#b75d18" stroke-width="4"/>'))+cir(570,315,52,'#fff',ink)+tx(570,283,'0')+g(570,334,s.v*65,arr(0,0,0,-42,red,3))+tx(570,355,'G')+grip('c','La bàn|Compass',g(s.cx,s.cy,0,cir(0,0,37,'#fff',grey,3)+g(0,0,fieldDir(s,s.cx,s.cy),path('M0 -8L31 0L0 8Z',red,1,red)+path('M0 -8L-31 0L0 8Z',blue,1,blue)+cir(0,0,4,ink))))},
 change(s,k){if(k==='x')s.x=Math.min(s.x,s.l-130);if(k==='l')s.l=Math.max(s.l,s.x+130);let q=flux(s),t=now();if(s.last!=null&&['x','l','flip'].includes(k)){s.v=cl((s.last-q)*15000/cl(t-s.tm,16,140),-1,1);s.peak=Math.max(s.peak,Math.abs(s.v));s.run=true}s.last=q;s.tm=t},
 drag(s,k,x,y,a){if(k==='x'||k==='l'){if(s.last==null)s.last=flux(s),s.tm=now();s[k]=cl(Math.round(x),k==='x'?79:240,k==='x'?340:537);this.change(s,k)}else{s.cx=cl(Math.round(x),42,638);s.cy=cl(Math.round(y),42,338)}},
 tick(s,dt){s.v*=Math.exp(-dt*6);if(Math.abs(s.v)<.01)s.v=0,s.run=false}
});


function lensInfo(s){const u=s.l-s.a,z=s.b-s.l,f=s.f,dist=u===f?null:u*f/(u-f),k=dist==null?null:-dist/u;
return {u,z,dist,k,hit:dist>0&&Math.abs(dist-z)<.01,spread:Math.abs(s.h*(1-z/f+z/u))}}
add('9-8 9-9 9-10','optical',{
 title:'Bàn quang học có màn|Optical bench with screen',
 goal:'Dựng ảnh qua thấu kính hội tụ rồi kiểm tra bằng màn hứng.|Construct the image of a converging lens and test it with a screen.',
 help:'Kéo vật theo hai chiều để thay đổi vị trí và chiều cao. Kéo kính, F hoặc màn. Các tia dừng tại màn, nét đứt là đường kéo dài.|Move the object horizontally or vertically. Drag the lens, F or screen. Rays stop at the screen. Dashed lines are extensions.',
 hint:'Hứng ảnh rõ, ngược chiều và cao bằng vật. Giữ tiêu cự 10 cm.|Focus an inverted image of equal size at a focal length of 10 cm.',
 ask:'Vật ở tiêu điểm, có thể dịch màn tới vị trí cho ảnh rõ không?|With the object at the focus, can you find a sharp image on a finite screen?',
 answers:['Không|No','Có|Yes'],reason:'Các tia ló song song, không có ảnh ở khoảng cách hữu hạn.|The outgoing rays are parallel and no image forms at a finite distance.',
 analyse:'Nếu ảnh thật bằng vật thì khoảng cách vật đến kính bằng bao nhiêu?|At what object distance is the real image the same size?',replies:['2f','f','f/2'],analysis:'Khi d = 2f, d′ = 2f. Vật và màn cách nhau 4f.|At d = 2f the image forms at 2f, so object and screen are 4f apart.',
 make:id=>({a:id==='9-10'?31:20,l:38,b:58,f:10,h:4}),win:s=>s.f===10&&lensInfo(s).hit&&s.l-s.a===20,
 summary:s=>'d = '+(s.l-s.a)+' cm · f = '+s.f+' cm · h = '+s.h+' cm · '+u('màn|screen')+' ' +fmt(s.b-s.l)+' cm',
 values(s){let {dist,k,hit}=lensInfo(s);return [row('Vị trí d′|Position d′',dist==null?'∞':fmt(dist)+' cm'),row('Chiều cao ảnh|Image height',k==null?'—':fmt(Math.abs(k)*s.h)+' cm'),row('Màn|Screen',u(hit?'Rõ nét|Sharp':k>0||k===null?'Không hứng được|Not projectable':'Mờ|Blurred'))]},
 why(s){let {dist,k,hit}=lensInfo(s);if(dist==null)return this.reason;let type=k>0?'Ảnh ảo, cùng chiều, ở phía vật. Không hứng được trên màn.|Virtual, upright, on the object side. It cannot be projected.':hit?'Hai tia gặp nhau tại màn, cho ảnh thật ngược chiều.|The rays meet on the screen and form an inverted real image.':'Ảnh thật ngược chiều. Màn chưa nằm ở mặt phẳng ảnh.|Inverted real image. The screen is not at the image plane.';return pair(type).map((t,i)=>t+'  1/f = 1/d + 1/d′   ·   k = −d′/d = '+fmt(k)+(Math.abs(k*s.h)>14||s.l+dist>79||s.l+dist<1?[' · Ảnh vượt khung hình.',' · Image extends off scale.'][i]:''))},
 ui:s=>field('a','Vị trí vật|Object position',s.a,2,s.l-2,1,'cm')+field('h','Chiều cao|Height',s.h,1,8,.5,'cm')+field('l','Vị trí kính|Lens position',s.l,Math.max(s.a+2,18),Math.min(s.b-2,62),1,'cm')+field('b','Vị trí màn|Screen position',s.b,s.l+2,78,.01,'cm')+field('f','Tiêu cự|Focal length',s.f,4,14,.5,'cm')+B('focus','Đưa màn tới ảnh|Focus screen')+B('equal','Vật ở 2F|Object at 2F'),
 svg(s){
  let {u:d,z,k,dist,hit}=lensInfo(s),A=20+s.a*8,O=20+s.l*8,B=20+s.b*8,F=8*s.f,H=8*s.h,Y=170,X=O+8*(dist||0),I=Y-H*(k||0),C=Y-H+H*z/s.f,R=Y+H*z/d;
  const dim=(l,r,y,v)=>ln(l,y,r,y,ink,2)+g(l,y,0,path('M0 0L8 4V-4Z',ink,1,ink))+g(r,y,180,path('M0 0L8 4V-4Z',ink,1,ink))+tx(cl((l+r)/2,55,625),y+22, fmt(v)+' cm');
  let v=bg3()+'<clipPath id="railclip"><rect x="8" y="42" width="664" height="250"/></clipPath>'+ln(5,Y,674,Y,grey,2,'6 5')+grip('l','Thấu kính|Lens',path('M'+O+' 46q-34 124 0 248q34 -124 0 -248',blue,3,'#9adfff9c'))+'<g clip-path="url(#railclip)">'+arr(A,Y-H,O,Y-H,'#d4820b',3,.53)+ln(O,Y-H,B,C,'#d4820b')+arr(A,Y-H,O,Y,teal,3,.52)+ln(O,Y,B,R,teal);
  if(k>0)v+=ln(O,Y-H,X,I,'#d4820b',2,'5 5')+ln(O,Y,X,I,teal,2,'5 5');
  if(k>0||hit||dist>0&&dist<z)v+=arr(X,Y,X,I,purple,4);
  v+='</g>'+grip('a','Vật|Object',rect(A-12,Y-H-10,24,H+20,'transparent')+arr(A,Y,A,Y-H,blue,5)+cir(A,Y-H,8,blue,'#fff'))+grip('b','Màn|Screen',ln(B,48,B,290,grey,6)+handle(B,62,grey)+(Math.abs(C-Y)<120?cir(B,C,6,gold):'')+(Math.abs(R-Y)<120?cir(B,R,6,teal):''));
  if(hit)v+=arr(X,Y,X,I,purple,5);return v+map(2,j=>{let x=O+F*(j?1:-1);return grip('f','Tiêu điểm|Focus',cir(x,Y,16,'#fff6')+cir(x,Y,6,red,'#fff')+tx(x,200,j?'F′':'F',red))})+grip('l','Kéo kính|Move lens',rect(O-25,5,50,35,blue)+tx(O,29,'O','#fff'))+tx(91,31,'f = '+fmt(s.f)+' cm',ink,18)+tx(cl(B,72,625),B-O<84?87:31,u('Màn|Screen'),grey,17)+dim(A,O,310,d)+dim(O,B,339,z)
 },
 drag(s,k,x,y,a){let p=Math.round((x-20)/8);s.msg=null;if(k==='a'){s.a=cl(p,2,s.l-2);s.h=cl(a.s.h+Math.round((a.y-y)/4)*.5,1,8)}if(k==='b')s.b=cl(p,s.l+2,78);if(k==='l')s.l=cl(p,Math.max(s.a+2,18),Math.floor(Math.min(s.b-2,62)));if(k==='f')s.f=cl(Math.round(Math.abs((x-20)/8-s.l)*2)/2,4,14)},
 cmd(s,c){if(c==='equal'){s.l=38;s.a=s.l-2*s.f;s.b=Math.max(s.l+2,s.b);return}
 const {dist}=lensInfo(s);if(dist===null||dist<0){s.msg='Hãy đưa vật ra ngoài F.|Move the object beyond F.';return}if(s.l+dist>78){s.msg='Ảnh ở ngoài giới hạn ray. Đưa vật ra xa thấu kính.|Image beyond the rail. Move the object farther away.';return}s.b=rnd(s.l+dist,2)}
});


const parts=['Nguồn|Source','Khóa K|Switch K','Ampe kế|Ammeter','Đèn|Lamp','Điện trở|Resistor','Vôn kế|Voltmeter'],symbols=['U','K','A','L','R','V'],terminal=n=>symbols[n>>1]+(n%2?'₂':'₁');
const pins=s=>s.pos.flatMap(([x,y])=>[[x-57,y],[x+57,y]]);
function network(s){
 // Ideal wires and switch. The lamp is modelled by a fixed resistance.
 let n=Array.from({length:12},(_,i)=>i);
 const join=(a,b)=>{let x=n[a],y=n[b];n=n.map(t=>t===y?x:t)};
 for(let [i,j] of s.wires)join(i,j);
 if(s.closed)join(2,3);
 let short=n[0]===n[1],bypass=n[4]===n[5];
 let m=n.slice();join(4,5);let unsafe=n[0]===n[1]&&s.U>0;
 if(unsafe)return {unsafe:true,short,current:0,lamp:0,amp:null,volt:null};
 n=m;const edges=[[n[4],n[5],.001],[n[6],n[7],15],[n[8],n[9],s.R]];
 const known=new Map([[n[0],s.U],[n[1],0]]);let seen=new Set(known.keys());
 for(let i=0;i<6;i++)for(let [a,b] of edges)if(seen.has(a)||seen.has(b))seen.add(a),seen.add(b);
 const nodes=[...seen].filter(i=>!known.has(i)),N=nodes.length;
 const matrix=nodes.map(i=>{let r=Array(N+1).fill(0);for(let [a,b,R] of edges){
  if(a===b||a!==i&&b!==i)continue;let j=i===a?b:a;r[nodes.indexOf(i)]+=1/R;
  if(known.has(j))r[N]+=known.get(j)/R;else r[nodes.indexOf(j)]-=1/R
 }return r});
 matrix.forEach((r,i)=>{const v=r[i];for(let j=i;j<=N;j++)r[j]/=v;matrix.forEach((b,k)=>{if(k!==i){let w=b[i];for(let j=i;j<=N;j++)b[j]-=w*r[j]}})});
 nodes.forEach((i,j)=>known.set(i,matrix[j][N]));
 let I=edges.map(([a,b,R])=>((known.get(a)||0)-(known.get(b)||0))/R);
 let current=edges.reduce((t,[a,b],i)=>t+((a===n[0])-(b===n[0]))*I[i],0);
 const connected=i=>s.wires.some(e=>e.includes(i));
 return {current:Math.abs(current),lamp:Math.abs(I[1]),amp:bypass||!connected(4)||!connected(5)?null:I[0],volt:seen.has(n[10])&&seen.has(n[11])?known.get(n[10])-known.get(n[11]):null}
}
function connect(s,i){
 if(s.pin<0){s.pin=i;return}
 let a=s.pin;s.pin=-1;if(a===i)return;
 let j=s.wires.findIndex(e=>e.includes(a)&&e.includes(i));
 if(j>=0)s.wires.splice(j,1);else s.wires.push([a,i])
}
const wiring=[[0,2],[3,4],[5,6],[7,9],[8,1],[10,6],[11,7]],sampleWire=()=>wiring.map(w=>[...w]);
const readM=(n,t)=>n==null?'—':fmt(n,3)+' '+t;
add('8-21 8-22 8-23 8-24 8-25 9-11 9-12 9-13','wire',{
 title:'Bàn lắp mạch tự do|Circuit workbench',goal:'Mắc ampe kế nối tiếp và vôn kế song song với đèn. Phát hiện đoản mạch.|Connect an ammeter in series and a voltmeter across the lamp. Recognise short circuits.',
 help:'Kéo thân để di chuyển. Kéo giữa hai cực tròn hoặc bấm lần lượt. Nối lại cùng cặp để tháo. Nhấn K để đóng mạch.|Drag components. Drag between terminals or tap each in turn. Repeat a pair to disconnect. Tap K to close.',
 hint:'Lắp mạch cho đèn sáng, A đo dòng qua đèn và V đo hiệu điện thế hai đầu đèn.|Light the lamp, measure its current with A and its voltage with V.',
 ask:'Để đo hiệu điện thế ở đèn, mắc V thế nào?|How should V measure the lamp voltage?',answers:['Song song với đèn|Across the lamp','Nối tiếp đèn|In series'],reason:'Vôn kế so sánh điện thế tại hai đầu đèn.|The meter compares the potentials at the two lamp terminals.',
 analyse:'Tại sao không mắc A trực tiếp vào hai cực nguồn?|Why avoid putting A across the source?',replies:['Điện trở rất nhỏ gây đoản mạch|Its small resistance causes a short circuit','Vì A cách điện|A is an insulator'],analysis:'Mở khóa K trước khi đổi cách mắc. Đây là mạch ảo.|Open K before changing connections. This is a virtual circuit.',
 make:()=>({pos:[[143,308],[135,94],[336,94],[536,94],[358,308],[534,202]],wires:sampleWire(),pin:-1,U:6,R:15,closed:0,part:0}),
 win(s){let a=network(s);return !!s.closed&&a.lamp>.001&&a.amp!=null&&Math.abs(Math.abs(a.amp)-a.lamp)<.0001&&Math.abs(Math.abs(a.volt)-a.lamp*15)<.001&&[10,11].every(i=>s.wires.some(w=>w.includes(i)&&w.some(j=>[6,7].includes(j))))},
 valid:s=>!network(s).unsafe,
 summary:s=>s.U+' V · '+s.R+' Ω · K '+(s.closed?1:0)+' · '+s.wires.map(w=>w.map(terminal).join('–')).join(' '),
 values(s){let q=network(s);return [row('Mạch chính|Supply',q.unsafe?'—':readM(q.current,'A')),row('Ampe kế|Ammeter',readM(q.amp,'A')),row('Vôn kế|Voltmeter',readM(q.volt,'V'))]},
 why(s){let q=network(s);return q.unsafe?'⚠ Đoản mạch! Nguồn đã ngắt. Tháo dây nối tắt hoặc ampe kế mắc ngang nguồn.|⚠ Short circuit! Supply disconnected. Remove the bypass or the ammeter across the supply.':(q.lamp>.0001?'Đèn sáng. |Lamp on. ':'Đèn tắt. |Lamp off. ').split('|').map((t,i)=>t+['Đèn coi như điện trở 15 Ω. A gần lí tưởng, V lí tưởng. Dấu âm cho biết mắc ngược cực. Giao dây không có chấm là không nối.','Lamp modelled as 15 Ω, A nearly ideal and V ideal. Negative readings mean reversed leads. Crossing wires do not connect.'][i])},
 ui(s){return B('switch',s.closed?'K đóng · Bấm mở|K closed · Open':'K mở · Bấm đóng|K open · Close',!!s.closed,'st-primary')+B('undoW','Tháo dây cuối|Undo wire')+B('blank','Tháo hết|Unwire')+B('preset','Mạch mẫu|Example')+field('U','Nguồn|Supply',s.U,0,12,.5,'V')+field('R','Điện trở|Resistance',s.R,5,50,1,'Ω')+'<details class="st-pins" '+(s.manual?'open':'')+'><summary>'+u('Nối dây bằng bàn phím|Wire by keyboard')+'</summary>'+map(12,i=>B('pin:'+i,terminal(i),s.pin===i))+'</details>'},
 svg(s){const q=network(s),p=pins(s);return rect(0,0,680,380,'#eaf5fc')+map(22,i=>map(12,j=>cir(22+i*30,20+30*j,1.2,'#b5cfdd')))+s.wires.map(([a,b],i)=>{let [x,y]=p[a],[X,Y]=p[b];let vert=Math.abs(X-x)<100,c=[10,11].includes(a)||[10,11].includes(b)?purple:teal;
 let py=cl((y+Y)/2+(y===Y&&Math.abs(X-x)>200?49:0),18,365);
 const d=vert||y===Y?'M'+x+' '+y+'V'+py+'H'+X+'V'+Y:'M'+x+' '+y+'H'+(x+(a%2?1:-1)*21)+'V'+Y+'H'+X;
 const dots=q.current>.0001&&s.wires.length===wiring.length&&wiring.every((w,j)=>s.wires[j].join()===w.join())&&i<5?'<path class="st-wire-dot" d="'+d+'" stroke="#fff594" stroke-width="3" stroke-dasharray="8 22" fill="none"/>':'';
 return grip('w'+i,'Bấm để tháo dây|Tap to disconnect',path(d,'#fff',9)+path(d,c,4)+dots)}).join('')+
 s.pos.map(([x,y],i)=>g(x,y,0,grip('p'+i,parts[i],rect(-52,-39,104,78,'#ffffffaa',10)+ln(-57,0,-25,0)+ln(25,0,57,0)+[
 ln(-25,0,-6,0)+ln(6,0,25,0)+ln(-6,-23,-6,23,ink,4)+ln(6,-13,6,13,ink,7)+tx(-24,-10,'+',red)+tx(25,-10,'−',blue)+tx(0,39,fmt(s.U)+' V'),
 tx(0,-28,'K')+cir(-25,0,5,ink)+cir(25,0,5,ink)+ln(-25,0,25,s.closed?0:-21,ink,6),
 cir(0,0,24,'#fff',blue,4)+tx(0,8,'A',blue,23)+tx(0,-31,readM(q.amp,'A'),blue),
 (q.lamp>.0001?cir(0,0,39,'#f9c73655'):'')+cir(0,0,25,q.lamp>.0001?'#ffdc59':'#fff',ink,3)+ln(-16,-16,16,16)+ln(-16,16,16,-16)+tx(0,-32,'L · 15 Ω'),
 rect(-39,-19,78,38,'#cdffea',3,ink)+tx(0,6,s.R+' Ω')+tx(0,-26,'R'),
 cir(0,0,24,'#fff',purple,4)+tx(0,8,'V',purple,23)+tx(0,-30,readM(q.volt,'V'),purple)
 ][i]))).join('')+
 (s.dragGhost?ln(...p[s.dragGhost[0]],s.dragGhost[1],s.dragGhost[2],blue,3,'5 3'):'')+p.map(([x,y],i)=>grip('t'+i,terminal(i),cir(x,y,18,'#ffffff33')+cir(x,y,10,s.pin===i?gold:'#fff',ink,3)+rect(x-11,y+14,22,17,'#fff',4)+tx(x,y+27,terminal(i),ink,13))).join('')+
 tx(340,24,q.unsafe?u('Nguồn ngắt · Đoản mạch|Short circuit · Supply off'):s.pin>=0?terminal(s.pin)+' · '+u('Chọn cực còn lại|Choose the second terminal'):u('Chạm hai cực để nối dây|Select two terminals to connect'),q.unsafe?red:teal,18)},
 tap(s,k){s.dragGhost=null;let i=+k.slice(1);if(k==='p1')s.closed^=1;else if(k[0]==='t')connect(s,i);else if(k[0]==='w')s.wires.splice(i,1);else s.pin=-1},
 drag(s,k,x,y,a){let i=+k.slice(1);if(k[0]==='p'){x=cl(x,79,601);y=cl(y,78,330);if(!s.pos.some(([X,Y],j)=>i!==j&&Math.abs(x-X)<148&&Math.abs(y-Y)<92))s.pos[i]=[x,y]}else if(k[0]==='t')s.dragGhost=[i,x,y]},
 drop(s,k,x,y){s.dragGhost=null;if(k[0]==='t'){let i=pins(s).findIndex(([X,Y])=>Math.hypot(X-x,Y-y)<25);s.pin=+k.slice(1);if(i>=0)connect(s,i);else s.pin=-1}},
 cmd(s,k,v){s.manual=k==='pin';if(k==='pin')return connect(s,+v);s.pin=-1;if(k==='switch')s.closed^=1;if(k==='undoW')s.wires.pop();if(k==='blank')s.wires=[],s.closed=0;if(k==='preset')Object.assign(s,this.make())}
});


// Perspective projection of coordinates in the model frame.
function project(s,x,y,z){const a=s.az*D,b=s.el*D,X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b),depth=y*Math.sin(b)+Z*Math.cos(b),f=730/(730-depth);return [340+X*f,185+Y*f,depth,f]}
const rotate=(s,k,x,y,a)=>{s.az=(Math.round(a.s.az+(x-a.x)*.65)+720)%360;s.el=cl(Math.round(a.s.el+(a.y-y)*.6),-90,90);s.run=false},
turn=s=>field('az','Xoay ngang|Rotate',s.az,0,359,1,'°')+field('el','Góc nhìn|Elevation',s.el,-90,90,1,'°')+B('play',s.run?'Dừng xoay|Stop':'Tự xoay|Spin',s.run),
rotor={drag:rotate,tick(s,dt){s.az=(s.az+dt*23)%360},key(s,x,y){s.az=(s.az+5*x+360)%360;s.el=cl(s.el-5*y,-90,90)}},
balls=['#b8cddd','#de4056','#374963','#2666c3','#e8ae33','#11a384','#985cd4','#25b0d0'],
bg3=()=>rect(0,0,680,380,'#eff6ff',10)+'<defs>'+balls.map((c,i)=>'<radialGradient id="bl'+i+'" cx="33%" cy="25%" r="80%"><stop stop-color="#fff"/><stop offset=".35" stop-color="'+c+'"/><stop offset=".85" stop-color="'+c+'"/><stop offset="1" stop-color="#264468"/></radialGradient>').join('')+'</defs>',
sphere=(x,y,r,i,t='')=>cir(x,y,r,'url(#bl'+i+')','#15375044',1)+(t?tx(x,y+6,t,i?'white':ink,18):'');
const atoms=['H','O','C','N'],mol=[
 ['H₂O',[1,0,0],[[0,15,0],[-89,-54,0],[89,-54,0]],1],['CO₂',[2,1,1],[[0,0,0],[-117,0,0],[117,0,0]],2],['CH₄',[2,0,0,0,0],[[0,0,0],[68,68,68],[-68,-68,68],[-68,68,-68],[68,-68,-68]],1],['NH₃',[3,0,0,0],[[0,-36,0],[0,5,106],[-92,5,-53],[92,5,-53]],1],['O₂',[1,1],[[-54,0,0],[54,0,0]],2],['N₂',[3,3],[[-54,0,0],[54,0,0]],3],['H₂',[0,0],[[-47,0,0],[47,0,0]],1]];
function placeAtom(s,i){const target=mol[s.type][1],n=s.filled;if(n===target.length){s.msg='Đã đủ nguyên tử. Hãy xoay mô hình.|Complete. Rotate your model.';return}if(target[n]!==i){s.msg='Chưa đúng nguyên tử ở vị trí tiếp theo. Đọc lại công thức.|Check which atom goes in the next slot.';return}s.filled++;s.msg=s.filled===target.length?'✓ Đã lắp xong phân tử.|✓ Molecule complete.':'✓ Đúng vị trí.|✓ Correct position.'}
add('7-5 7-6 7-7 9-22 9-23','molecule',{...rotor,
 title:'Lắp phân tử 3D|3D molecule builder',goal:'Xác định thành phần, số nguyên tử và liên kết trong một phân tử.|Identify atoms and bonds in a molecule.',
 help:'Kéo nguyên tử từ bên trái đến vòng tròn nét đứt hoặc bấm tên nguyên tử. Kéo nền để xoay. Chọn số liên kết phù hợp.|Drag atoms from the left to the dashed slot or tap an element. Drag the scene to rotate. Choose the correct bond order.',
 hint:'Hoàn thiện CO₂ với hai liên kết đôi.|Build CO₂ with two double bonds.',
 ask:'Một phân tử nước có bao nhiêu nguyên tử?|How many atoms are in one water molecule?',answers:['3','2'],reason:'H₂O có hai H và một O.|H₂O contains two H atoms and one O atom.',
 analyse:'Trong CO₂, mỗi liên kết C–O gồm mấy cặp electron chung?|How many shared electron pairs are in each C–O bond in CO₂?',replies:['2','1','3'],analysis:'O=C=O có hai liên kết đôi.|O=C=O has two double bonds.',
 make:id=>({type:id==='9-23'||id==='9-22'?2:0,az:25,el:14,filled:0,bond:0}),win:s=>s.type===1&&s.filled===3&&s.bond===1,
 values:s=>[row('Công thức|Formula',mol[s.type][0]),row('Đã lắp|Placed',s.filled+'/'+mol[s.type][1].length),row('Bậc liên kết chọn|Chosen order',s.bond+1)],
 summary:s=>mol[s.type][0]+' · '+s.az+'°',why:s=>s.filled<mol[s.type][1].length?'Bắt đầu từ nguyên tử trung tâm nếu có. Màu chỉ để phân biệt nguyên tố.|Start with the central atom if present. Colours identify elements.':mol[s.type][3]===s.bond+1?'✓ Đúng cấu tạo. Mỗi vạch biểu diễn một cặp electron dùng chung.|✓ Correct structure. Each line represents one shared pair.':'Đã đủ nguyên tử. Hãy đổi bậc liên kết cho đúng hoá trị.|All atoms present. Adjust bond order to match valency.',
 ui:s=>opts('type',mol.map(m=>m[0]),s.type)+atoms.map((t,i)=>B('atom:'+i,t)).join('')+B('clear','Tháo|Unbuild')+opts('bond',['Đơn|Single','Đôi|Double','Ba|Triple'],s.bond,'Liên kết|Bond')+turn(s),
 change(s,k){if(k==='type'){s.filled=s.bond=0;s.dragGhost=null}},
 svg(s){let [f,ids,xyz,order]=mol[s.type],pts=xyz.map(p=>project(s,...p)),r=bg3()+rect(14,14,88,352,'#dbeafa',18)+tx(589,49,f,blue,28)+atoms.map((t,i)=>grip('a'+i,t,sphere(58,59+86*i,28,i,t))).join('');
 for(let i=1;i<s.filled;i++){let [x,y]=pts[0],[X,Y]=pts[i],d=Math.atan2(Y-y,X-x);r+=map(order,j=>{let a=(j-(order-1)/2)*11,dx=a*Math.sin(d),dy=a*Math.cos(d);return ln(x+dx,y-dy,X+dx,Y-dy,grey,6)})}
 r+=pts.map(([x,y,z,k],i)=>[z,i<s.filled?sphere(x,y,k*(ids[i]?38:27),ids[i],atoms[ids[i]]):'<circle cx="'+x+'" cy="'+y+'" r="32" fill="#ffffff99" stroke="'+(i===s.filled?blue:'#a7bfd7')+'" stroke-width="3" stroke-dasharray="5 5"/>'+tx(x,y+6,i===s.filled?atoms[ids[i]]:'',blue)]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
 return r+(s.dragGhost?sphere(...s.dragGhost,26,s.pick,atoms[s.pick]):'')},
 cmd(s,k,v){if(k==='atom')placeAtom(s,+v);else if(k==='clear')s.filled=0},
 tap(s,k){if(k[0]==='a')placeAtom(s,+k[1])},
 drag(s,k,x,y,a){if(k[0]==='a'){s.pick=+k[1];s.dragGhost=[x,y]}else rotate(s,k,x,y,a)},
 drop(s,k,x,y){s.dragGhost=null;if(k[0]!=='a'||s.filled===mol[s.type][1].length)return;let [X,Y]=project(s,...mol[s.type][2][s.filled]);if(Math.hypot(X-x,Y-y)<49)placeAtom(s,+k[1]);else s.msg='Thả vào ô viền xanh.|Drop in the blue target.'}
});
const elems='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
function shells(s){let n=s.z;return [2,8,8,2].map(l=>{let t=Math.min(n,l);n-=t;return t}).filter(Boolean)}
add('7-2 7-3 7-4','atom',{...rotor,
 title:'Lớp electron 3D|3D electron shells',goal:'Đối chiếu số hiệu nguyên tử với số proton và số electron.|Relate atomic number to proton and electron counts.',
 help:'Chọn một nguyên tố, kéo để xoay và chạm vào lớp electron để đếm. Mô hình lớp, không phải quỹ đạo thật.|Pick an element, drag to rotate and tap a shell to count. Shells are schematic, not actual paths.',
 hint:'Chọn lớp ngoài cùng của nguyên tử có ba lớp và một electron hoá trị.|Select the outer shell of the three-shell atom with one valence electron.',
 ask:'Nguyên tử trung hòa có Z = 8 có bao nhiêu electron?|How many electrons in a neutral atom with Z = 8?',answers:['8','16'],reason:'Nguyên tử trung hoà có số electron bằng số proton.|In a neutral atom electrons equal protons.',
 make:()=>({z:11,az:22,el:18,ring:0}),win:s=>s.z===11&&s.ring===2,summary:s=>elems[s.z-1]+' · '+s.z,
 values:s=>[row('Proton|Protons',s.z),row('Electron|Electrons',s.z),row('Phân bố|Shells',shells(s).join(' · '))],why:s=>'K L M N'.split(' ')[s.ring]+' · '+shells(s)[s.ring]+' e⁻ · '+u('Mô hình áp dụng cho 20 nguyên tố đầu tiên.|Model for the first 20 elements.'),
 ui:s=>field('z','Số hiệu Z|Atomic number Z',s.z,1,20)+opts('ring',shells(s).map((_,i)=>'KLMN'[i]),s.ring,'Lớp|Shell')+turn(s),
 change(s,k){if(k==='z')s.ring=0},tap(s,k){if(k[0]==='r')s.ring=+k[1]},
 svg(s){let list=[[0,sphere(340,185,34,1,s.z+' p⁺')]],r=bg3()+tx(83,105,elems[s.z-1],blue,46)+tx(83,143,'Z = '+s.z);shells(s).forEach((n,i)=>{const p=a=>project(s,(66+31*i)*Math.cos(a),(66+31*i)*Math.sin(a),0);r+=grip('r'+i,'KLMN'[i],path('M'+map(97,j=>p(j*Math.PI/48).slice(0,2).join(',')+' '),s.ring===i?gold:grey,s.ring===i?5:2));for(let j=0;j<n;j++){let [x,y,z,k]=p(2*Math.PI*j/n+i*.41);list.push([z,grip('r'+i,'e⁻',sphere(x,y,k*11,3))])}});return r+list.sort((a,b)=>a[0]-b[0]).map(e=>e[1]).join('')}
});
const organelles=[
 ['Nhân|Nucleus','Chứa phần lớn vật chất di truyền, điều khiển hoạt động của tế bào.|Contains most genetic material and controls cell activity.',-44,-18,4,46,6],
 ['Ti thể|Mitochondrion','Nơi diễn ra phần lớn quá trình hô hấp hiếu khí, cung cấp ATP.|Site of much of aerobic respiration, supplying ATP.',63,-65,15,24,1],
 ['Màng tế bào|Cell membrane','Kiểm soát trao đổi chất với môi trường.|Controls exchange with the surroundings.',-129,40,0,12,3],
 ['Tế bào chất|Cytoplasm','Nhiều quá trình chuyển hóa diễn ra tại đây.|Many metabolic processes occur here.',-17,80,31,14,7],
 ['Không bào trung tâm|Central vacuole','Chứa dịch tế bào, giúp duy trì sức trương.|Contains cell sap and helps maintain turgor.',64,32,-26,55,7],
 ['Lục lạp|Chloroplast','Diệp lục hấp thụ ánh sáng cho quang hợp.|Chlorophyll absorbs light for photosynthesis.',-84,-85,-9,23,5],
 ['Thành tế bào|Cell wall','Lớp giàu cellulose bao ngoài màng, nâng đỡ tế bào thực vật.|Cellulose-rich layer supporting plant cells outside the membrane.',135,72,-16,13,5]];
const cellList=s=>organelles.slice(0,s.type?7:4);
add('6-18 6-19 6-21 6-23 7-25','cell',{...rotor,
 title:'Khám phá tế bào|Cell explorer',goal:'So sánh tế bào động vật và tế bào lá qua các cấu trúc chính.|Compare animal and leaf cell structures.',
 help:'Kéo để xoay mô hình không gian. Chạm vào cấu trúc hoặc chọn tên để xem chức năng. Có thể tách riêng để quan sát.|Drag to rotate the spatial model. Select a structure to inspect or isolate it.',
 hint:'Tách cấu trúc chứa diệp lục trong tế bào lá.|Isolate the structure containing chlorophyll in a leaf cell.',
 ask:'Tế bào lá có khả năng quang hợp nhờ cấu trúc nào?|Which structure enables photosynthesis in a leaf cell?',answers:['Lục lạp|Chloroplast','Ti thể|Mitochondrion','Nhân|Nucleus'],reason:organelles[5][1],
 analyse:'Cấu trúc nào kiểm soát các chất đi qua ranh giới tế bào?|What controls transport across the cell boundary?',replies:['Màng tế bào|Cell membrane','Thành tế bào|Cell wall'],analysis:organelles[2][1],
 make:()=>({type:1,az:0,el:0,item:0,only:false}),win:s=>s.type&&s.item===5&&s.only,
 summary:s=>s.type?'Tế bào lá|Leaf cell':'Động vật|Animal',values:s=>[row('Cấu trúc|Structure',u(organelles[s.item][0])),row('Số thứ tự|Marker',s.item+1)],why:s=>organelles[s.item][1],
 ui:s=>opts('type',['Động vật|Animal','Tế bào lá|Leaf'],s.type)+opts('item',cellList(s).map(([t],i)=>pair(t).map(a=>(i+1)+' · '+a)),s.item)+B('isolate','Tách riêng|Isolate',s.only)+turn(s),
 cmd(s,k){if(k==='isolate')s.only=!s.only},change(s,k){if(k==='type')s.item=0},tap(s,k){if(k[0]==='i')s.item=+k[1]},
 svg(s){let r=bg3(),ps=cellList(s).map(([t,desc,X,Y,Z,R,c],i)=>{let [x,y,z,f]=project(s,X,Y,Z);if(s.only){if(i!==s.item)return [0,''];x=340;y=195;f=98/R}
 let rad=R*f,b=i===1||i===5?g(x,y,32+s.az,'<ellipse rx="'+rad*1.38+'" ry="'+rad*.86+'" fill="url(#bl'+c+')"/>'+path(i===1?'M-19 0L-11 -11L-4 10L4 -10L10 8L19 0':'M-13 -11H13M-13 -3H13M-13 5H13M-13 12H13','#fff',3)):sphere(x,y,rad,c)+(i===0?cir(x+rad*.3,y-rad*.2,rad*.36,purple):'');
 return [z,grip('i'+i,t,b+(s.item===i?cir(x,y,rad+6,'none',gold,4):'')+cir(x-rad*.68,y-rad*.55,12,ink)+tx(x-rad*.68,y-rad*.55+5,i+1,'white',15))]});
 if(!s.only)r+=s.type?rect(172,22,336,322,'#d1f3dc',62,teal)+rect(187,36,306,293,'#b0edf1',52,blue):cir(340,186,153,'#c3ecff',blue,5);
 return r+ps.sort((a,b)=>a[0]-b[0]).map(l=>l[1]).join('')+tx(340,368,u(organelles[s.item][0]),ink,19)}
});


const reactions=[
 ['HCl + NaHCO₃','HCl + NaHCO₃ → NaCl + CO₂↑ + H₂O','Khí CO₂ thoát ra.|Carbon dioxide bubbles out.','gas'],
 ['Na₂CO₃ + CaCl₂','Na₂CO₃ + CaCl₂ → CaCO₃↓ + 2NaCl','Kết tủa CaCO₃ màu trắng.|A white calcium carbonate precipitate forms.','ppt'],
 ['NaOH + CuSO₄','2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄','Xuất hiện kết tủa xanh lam.|A blue precipitate forms.','blue'],
 ['HCl + NaOH','HCl + NaOH → NaCl + H₂O','Trung hoà toả nhiệt. Nhiệt độ minh hoạ, không phải số đo thực.|Neutralisation releases heat. Temperatures are illustrative.','heat'],
 ['NaCl + KNO₃','Na⁺, Cl⁻, K⁺, NO₃⁻','Không có phản ứng ion rút gọn trong dung dịch loãng.|No net ionic reaction in dilute solution.','none']
];
function beaker(x,y,c,t,h,bowl=false){
 let w=bowl?80:47,H=bowl?155:113;return g(x,y,0,rect(-w,0,w*2,H,'#faffffcc',7)+rect(-w+4,H-h,w*2-8,h,c,4)+path('M'+(-w-10)+' -7L-'+w+' 4V'+(H-9)+'Q-'+w+' '+H+' '+(8-w)+' '+H+'H'+(w-8)+'Q'+w+' '+H+' '+w+' '+(H-9)+'V0H'+(w+6),grey,3)+map(5,i=>ln(w-14,H-20*i-16,w,H-20*i-16,grey,2))+ln(-w+10,12,-w+10,H-12,'#fff',5)+tx(0,H+28,t,ink,18))
}
const vessels=[...new Set(reactions.flatMap(([t])=>t.split(' + ')))];
function pick(s,i){
 if(s.run||s.p){s.msg='Dùng mẫu mới trước khi lấy dung dịch.|Start a fresh sample before collecting liquids.';return}
 if(s.first==null){s.first=i;s.msg=vessels[i]+' · '+u('Chọn dung dịch thứ hai.|Choose the second solution.');return}
 const a=vessels[s.first],b=vessels[i],match=reactions.findIndex(([k])=>k===a+' + '+b||k===b+' + '+a);
 s.first=null;
 if(match===-1){s.msg='⚠ Cặp này ngoài phạm vi thí nghiệm. Giữ nguyên hai cốc và chọn lại.|⚠ This pair is outside the simulation. The original samples are unchanged. Choose again.';return}
 s.pair=match;s.msg='✓ '+reactions[match][0]
}
function pour(s){if(s.first!=null){s.msg='Chọn đủ hai dung dịch.|Choose both solutions.';return}if(s.p>0||s.run){s.msg='Hãy dùng mẫu mới để thử lại.|Use a fresh sample to repeat.';return}if(!s.safe){s.msg='⚠ Hãy đeo kính bảo hộ ảo trước khi rót. Chỉ thực hành trên mô hình.|⚠ Put on virtual goggles before pouring. Virtual use only.';return}s.run=true;s.msg=null}
add('8-2 8-8 8-9 8-11','mix',{
 title:'Bàn phản ứng|Reaction bench',goal:'Dựa vào dấu hiệu quan sát để phân biệt các biến đổi trong dung dịch.|Use observations to distinguish changes in solutions.',
 help:'Chọn cặp dung dịch loãng, đeo kính ảo. Kéo cốc trái lên miệng cốc phải rồi thả. Dùng mẫu mới sau mỗi lần.|Choose dilute solutions and wear virtual goggles. Drag the left beaker above the other and release. Reset between trials.',
 hint:'Tạo kết tủa trắng và ghi nhận khi đã lắng.|Form a white precipitate and wait for it to settle.',
 ask:'Có phải mọi phản ứng trong dung dịch đều tạo bọt khí?|Does every solution reaction produce bubbles?',answers:['Không|No','Có|Yes'],reason:'Kết tủa hoặc thay đổi nhiệt độ cũng có thể là dấu hiệu phản ứng.|Precipitation or a temperature change can also indicate a reaction.',
 analyse:'Vì sao xuất hiện chất rắn khi trộn Na₂CO₃ với CaCl₂?|Why does a solid appear on mixing sodium carbonate and calcium chloride?',replies:['CaCO₃ ít tan|CaCO₃ is sparingly soluble','Nước đã bay hơi hết|All the water evaporated'],analysis:'Ca²⁺ + CO₃²⁻ → CaCO₃↓',
 make:id=>({pair:id==='8-9'?3:id==='8-11'?1:0,p:0,safe:0,tool:0}),win:s=>s.pair===1&&s.p===1,
 summary:s=>reactions[s.pair][0]+' · '+fmt(s.p*100,0)+'%',valid:s=>s.p>=.99,
 values:s=>[row('Tiến trình|Progress',fmt(s.p*100,0)+'%'),row('Nhiệt kế|Thermometer',s.pair===3&&s.tool===1?fmt(25+3*s.p,1)+' °C':'—'),row('Quan sát|Observation',s.p>.32?u(reactions[s.pair][2]).split('.')[0]:'—')],
 why:s=>s.p>.32?reactions[s.pair][2]:'Chỉ mô phỏng các cặp đã chọn sẵn. Không tự pha hóa chất.|Only preset pairs are modelled. Do not mix chemicals yourself.',
 ui:s=>'<details '+(s.rack?'open':'')+'><summary>'+u('Tự lấy hai dung dịch|Select two solutions')+'</summary><div class="st-opts">'+vessels.map((v,i)=>B('pick:'+i,v,s.first===i)).join('')+'</div></details>'+opts('pair',reactions.map(a=>a[0]),s.pair)+opts('tool',['Cốc|Beakers','Thêm nhiệt kế|Add thermometer'],s.tool)+B('protect',s.safe?'✓ Đã đeo kính|✓ Goggles on':'Đeo kính|Wear goggles',!!s.safe)+B('pour','Rót|Pour',null,'st-primary')+B('fresh','Mẫu mới|Fresh sample'),
 svg(s){const [title,eq,info,k]=reactions[s.pair],p=s.p,[a,b]=title.split(' + '),t=cl((p-.25)*1.5,0,1),flow=cl((p-.15)*6,0,1),tilt=cl(Math.min(p,.49-p)*7,0,1),x=s.dragGhost?.[0]??135+tilt*220,y=s.dragGhost?.[1]??147-tilt*93;
 return rect(0,0,680,380,'url(#stSky)')+rect(0,292,680,88,'#d9e6f4')+tx(127,37,u(s.safe?'✓ Đã đeo kính|✓ Goggles on':'⚠ Đeo kính|⚠ Wear goggles'),s.safe?teal:'#994900')+beaker(478,123,k==='blue'?'#98d4ee':'#bdeafa',b,68+flow*51,true)+
 (p>.15&&p<.32?ln(380,99,433,181,'#6ccbec',9):'')+
 grip('pot','Kéo cốc|Drag beaker',g(x,y,-tilt*64,beaker(0,0,'#b6eafa',a,80*(1-flow))))+
 (k==='gas'&&p>.23&&p<.97?map(24,i=>cir(433+(i*19%97),267-((i*7+p*540)%99),3+i%4,'#ffffffaa',teal,1)):'')+
 ((k==='blue'||k==='ppt')?map(Math.floor(140*t),i=>cir(411+(i*19%135),268-(i*31%94)*(1-.86*t),3.7,k==='ppt'?'white':'#1474cd')):'')+
 (s.tool?ln(531,52,531,239,grey,11)+ln(531,239,531,145-(k==='heat'?s.p*72:0),red,5)+cir(531,239,9,red)+tx(515,36,k==='heat'?fmt(25+3*p,1)+' °C':u('Định tính|Qualitative'),red):'')+tx(340,355,p>.32?eq:title,ink,22)},
 drag(s,k,x,y){if(k==='pot'&&!s.p)s.dragGhost=[x,y-48]},drop(s,k,x,y){s.dragGhost=null;if(k==='pot'&&x>=363&&x<=594&&y<275)pour(s)},
 cmd(s,k,v){s.rack=k==='pick';if(k==='pick')return pick(s,+v);if(k==='protect')s.safe=1;if(k==='pour')pour(s);if(k==='fresh')this.change(s,'pair')},
 change(s,k){if(k==='pair')s.p=0,s.run=false,s.first=null,s.rack=false},tick(s,dt){s.p=Math.min(1,s.p+dt/5);if(s.p===1)s.run=false}
});
const equations=[
 [['H₂','O₂','H₂O'],['H','O'],[[2,0],[0,2],[2,1]],[2,1,2]],
 [['Mg','O₂','MgO'],['Mg','O'],[[1,0],[0,2],[1,1]],[2,1,2]],
 [['Al','O₂','Al₂O₃'],['Al','O'],[[1,0],[0,2],[2,3]],[4,3,2]],
 [['N₂','H₂','NH₃'],['N','H'],[[2,0],[0,2],[1,3]],[1,3,2]],
 [['Fe','Cl₂','FeCl₃'],['Fe','Cl'],[[1,0],[0,2],[1,3]],[2,3,2]]
];
const counts=s=>equations[s.kind][2][0].map((_,j)=>{let [a,b,c]=equations[s.kind][2];return [s.x*a[j]+s.y*b[j],s.z*c[j]]});
add('8-5 8-6 9-18','balance',{
 title:'Cân bằng phương trình|Equation balance',goal:'Dùng hệ số nguyên tối giản để bảo toàn từng nguyên tố.|Use the smallest whole-number coefficients to conserve each element.',
 help:'Kéo các ô hệ số lên xuống. So sánh số nguyên tử hai vế qua các hàng chấm.|Drag each coefficient up or down. Compare atom counts on both sides using the dots.',
 hint:'Cân bằng phản ứng tạo Al₂O₃ với hệ số tối giản.|Balance the formation of Al₂O₃ using the smallest coefficients.',
 ask:'Khi cân bằng, ta được thay đổi gì?|What can you change to balance an equation?',answers:['Hệ số|Coefficients','Chỉ số trong công thức|Subscripts'],reason:'Đổi chỉ số có thể làm thay đổi chất.|Changing subscripts can change the substance.',
 make:()=>({kind:0,x:1,y:1,z:1}),win:s=>s.kind===2&&[s.x,s.y,s.z].join()==='4,3,2',
 summary:s=>equations[s.kind][0].map((m,i)=>[s.x,s.y,s.z][i]+m).join(' · '),values:s=>counts(s).map(([a,b],i)=>row(equations[s.kind][1][i],a+' / '+b)),
 why:s=>counts(s).every(([a,b])=>a===b)?equations[s.kind][3].join()===[s.x,s.y,s.z].join()?'✓ Cân bằng, hệ số đã tối giản.|✓ Balanced with the smallest coefficients.':'Đã cân bằng. Hãy rút gọn các hệ số.|Balanced. Reduce the coefficients.':'Hai hàng của mỗi nguyên tố cần có cùng số chấm ở hai vế. Dấu mũi tên chỉ sơ đồ phản ứng.|Each element needs equal counts on both sides. The arrow shows the reaction scheme.',
 ui:s=>opts('kind',equations.map(e=>e[0][2]),s.kind,'Sản phẩm|Product')+['x','y','z'].map((k,i)=>field(k,equations[s.kind][0][i],s[k],1,6)).join(''),
 svg(s){let [labels,atoms]=equations[s.kind];return bg3()+['x','y','z'].map((k,i)=>grip(k,labels[i],rect(40+i*220,30,55,69,blue,10)+tx(67+i*220,74,s[k],'#fff',29)+tx(144+i*220,75,labels[i],ink,28))).join('')+tx(222,75,'+',ink,28)+tx(438,75,'→',ink,30)+counts(s).map(([a,b],i)=>{let y=177+111*i;return rect(20,y-48,640,96,'#fff',14)+tx(340,y-8,atoms[i],ink,21)+tx(340,y+22,a===b?'=':'≠',a===b?teal:red,28)+[a,b].map((n,j)=>tx(52+576*j,y+6,n)+map(n,t=>sphere(91+j*293+t%9*23,y-16+32*Math.floor(t/9),10,i?1:3))).join('')}).join('')},
 change(s,k){if(k==='kind')s.x=s.y=s.z=1},drag(s,k,x,y,a){if(['x','y','z'].includes(k))s[k]=cl(a.s[k]+Math.round((a.y-y)/20),1,6)}
});


const rate=s=>Math.min(s.light,s.water,s.co)*Math.exp(-(((s.temp-25)/16)**2));
add('7-21 7-22 7-23 7-24','leaf',{
 title:'Nhà kính quang hợp|Photosynthesis greenhouse',goal:'Thay đổi từng yếu tố để tìm điều kiện giới hạn quang hợp.|Change one condition at a time to find the limiting factor.',
 help:'Kéo Mặt Trời lên cao, chỉnh vòi nước và lượng CO₂. Chạy để xem sản phẩm tích lũy theo thời gian mô hình.|Raise the sun, adjust water and CO₂. Run to view cumulative production in model time.',
 hint:'Đưa mức quang hợp lên ít nhất 90% trong 5 đơn vị thời gian.|Maintain at least 90% for five model time units.',
 ask:'Điều gì xảy ra với quang hợp khi tắt hẳn ánh sáng?|What happens to photosynthesis in the dark?',answers:['Dừng|It stops','Tăng|It increases'],reason:'Quang hợp cần năng lượng ánh sáng. Hô hấp vẫn có thể tiếp diễn.|Photosynthesis requires light energy. Respiration can continue.',
 analyse:'Nếu nước đang giới hạn, chỉ tăng CO₂ có luôn làm tốc độ tăng không?|If water is limiting, must more CO₂ increase the rate?',replies:['Không|No','Có|Yes'],analysis:'Giữ các biến khác cố định để xác định yếu tố giới hạn.|Hold other variables constant to identify a limiting factor.',
 make:()=>({light:70,co:80,water:60,temp:25,t:0,total:0,streak:0,hist:[[0,0]]}),win:s=>s.streak>=4.99,summary:s=>'☀ '+s.light+'% · CO₂ '+s.co+'% · H₂O '+s.water+'% · '+s.temp+' °C',
 values:s=>[row('Tốc độ mô hình|Model rate',fmt(rate(s),1)+'%'),row('Thời gian mô hình|Model time',fmt(s.t,1)),row('O₂ tích lũy (quy ước)|O₂ produced (model units)',fmt(s.total))],
 why:s=>'CO₂ + H₂O → '+u('chất hữu cơ + O₂. Mô hình định tính cho cây giả định thích hợp ở 25 °C. Các % là mức cung cấp tương đối, không phải nồng độ không khí.|organic matter + O₂. A qualitative plant model with an assumed optimum at 25 °C. Percentages indicate availability, not air concentrations.'),
 ui:s=>field('light','Ánh sáng|Light',s.light,0,100,1,'%')+field('co','CO₂ sẵn có|CO₂ supply',s.co,0,100,1,'%')+field('water','Nước|Water',s.water,0,100,1,'%')+field('temp','Nhiệt độ|Temperature',s.temp,0,50,1,'°C')+play(s),
 svg(s){let y=230-1.8*s.light,v=rate(s)/100;return rect(0,0,680,380,'url(#stSky)')+grip('light','Ánh sáng|Light',g(62,y,0,cir(0,0,27,s.light?'#ffce43':grey)+map(12,i=>g(0,0,i*30,ln(33,0,42,0,gold,4)))))+rect(0,322,680,58,'#b3d795')+path('M140 274H268L247 352H161Z','#954221',2,'#ce703d')+path('M206 274Q177 174 217 71',teal,7)+map(6,i=>g(199,101+29*i,i%2?20:156,path('M0 0Q47 -65 98 -13Q62 37 0 0',teal,2,'#4cb679')+ln(0,0,78,-12,teal,2)))+grip('water','Nước|Water',rect(39,276,55,73,'#fff',8,blue)+rect(42,345-s.water*.63,49,s.water*.63,'#63cbfc')+tx(66,317,'H₂O'))+grip('co','CO₂',rect(265,33,78,40,'#fff',15,teal)+tx(304,59,'CO₂',teal))+map(Math.floor(7*v),i=>tx(238+17*(i%3),176-(s.total*39+37*i)%121,'O₂',blue,16))+series(406,76,218,184,20,20,[[teal,s.hist]],'t','O₂')+tx(511,345,u('Tích lũy|Cumulative'),ink,18)},
 drag(s,k,x,y){if(k==='light')s.light=cl(Math.round((230-y)/1.8),0,100);if(k==='water'||k==='co')s[k]=cl(Math.round((k==='water'?345-y:340-y)/(k==='water'?.63:3)),0,100)},
 cmd(s){s.t=s.streak=s.total=0;s.hist=[[0,0]];s.run=false},begin(s){if(s.t>=20)this.cmd(s),s.run=true},
 tick(s,dt){dt=Math.min(dt,20-s.t);s.streak=rate(s)>=90?s.streak+dt:0;s.t+=dt;s.total+=rate(s)*.01*dt;if(s.t-s.hist.at(-1)[0]>.12||s.t>=20)s.hist.push([s.t,s.total]);if(s.t>=20)s.run=false}
});
const organs=[
 ['Tiêu hóa|Digestion',['Miệng|Mouth','Thực quản|Oesophagus','Dạ dày|Stomach','Ruột non|Small intestine','Ruột già|Large intestine','Trực tràng|Rectum'],[[0,57],[0,112],[30,184],[0,224],[-45,254],[0,286]],'Thức ăn được biến đổi. Phần lớn chất dinh dưỡng được hấp thu ở ruột non.|Food is broken down. Most nutrients are absorbed in the small intestine.'],
 ['Tuần hoàn|Circulation',['Tim phải|Right heart','Phổi|Lungs','Tim trái|Left heart','Mô cơ thể|Body tissues','Tim phải|Right heart'],[[-12,145],[-39,111],[17,148],[41,248],[-12,145]],'Tim phải bơm máu đến phổi. Tim trái bơm máu giàu oxygen đến cơ thể.|The right heart pumps blood to the lungs. The left heart supplies oxygen-rich blood to the body.'],
 ['Hô hấp|Breathing',['Mũi|Nose','Khí quản|Trachea','Phế quản|Bronchi','Phế nang|Alveoli','Máu|Blood'],[[0,47],[0,93],[31,117],[41,148],[18,156]],'Khi hít vào, cơ hoành hạ xuống. Oxygen từ phế nang khuếch tán vào máu. CO₂ đi theo chiều ngược lại.|The diaphragm moves down on inhalation. Oxygen diffuses into blood at the alveoli. CO₂ moves in reverse.'],
 ['Bài tiết|Excretion',['Thận|Kidney','Niệu quản|Ureter','Bàng quang|Bladder','Niệu đạo|Urethra'],[[-45,190],[-25,232],[0,266],[0,298]],'Thận lọc máu và tạo nước tiểu. Niệu quản dẫn nước tiểu đến bàng quang, niệu đạo dẫn ra ngoài.|Kidneys filter blood and form urine. Ureters carry urine to the bladder. It exits through the urethra.']
];
const stageOf=s=>Math.min(Math.floor(s.t),organs[s.sys][1].length-1);
function bodySVG(s){const [name,labels,pts]=organs[s.sys],i=stageOf(s),a=pts[i],b=pts[i+1]||a,t=s.t-i,breath=s.sys===2?Math.sin(Math.PI*s.t/4):0;
 let r=rect(0,0,680,380,'url(#stSky)')+g(206,0,0,cir(0,40,32,'#ffdec8','#daaa92')+path('M-13 64L-16 78Q-90 74 -95 117L-115 263Q-100 280 -89 257L-68 151L-56 231L-72 350H-9L0 292L9 350H72L56 231L68 151L89 257Q100 280 115 263L95 117Q90 74 16 78L13 64Z','#d2a187',2,'#ffeadc'));
 let art=[
 path('M0 56V164Q69 143 44 192Q24 214 5 194', '#b6753b',12)+path('M-42 258V215H42V257Q42 269 0 269V288','#b56b32',12)+path('M10 195V224H-27Q-33 232 -23 235H26Q33 239 22 247H-25Q-31 253 -6 255','#ee926c',8),
 path('M14 145Q63 172 42 252Q22 273 0 248V174',red,6)+path('M42 252Q-62 266 -14 149L-42 111',blue,5)+path('M-42 111L15 147',red,5)+path('M0 163C-55 126 -5 117 0 135C21 108 48 143 0 163Z','#9f253a',2,'#eb5266'),
 path('M0 46V95L-40 128M0 95L40 128','#4186aa',9)+[-1,1].map(j=>'<ellipse cx="'+38*j+'" cy="133" rx="'+(24+breath*5)+'" ry="'+(40+breath*8)+'" stroke="#bd5b6f" stroke-width="2" fill="#f994a5cd"/>').join('')+path('M-65 188Q0 '+(145+42*breath)+' 65 188',teal,6),
 [-1,1].map(j=>g(0,0,0,path('M'+j*45+' 190L'+j*20+' 239L0 264V298','#b07927',5)+g(j*45,190,j*22,rect(-15,-22,30,44,'#b24863',14)))).join('')+cir(0,266,20,'#eab34d')
 ];
 r+=g(206,0,0,art.map((v,j)=>s.sys===j?'':s.only?'':'<g opacity=".16">'+v+'</g>').join('')+grip('o'+s.sys,name,art[s.sys])+path('M'+pts.map(p=>p.join(' ')).join('L'),ink,2,'none','4 6')+cir(a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),9,gold,ink,3));
 return r+tx(500,44,u(name),teal,23)+labels.map((l,j)=>grip('s'+j,l,rect(363,62+j*49,287,41,i===j?blue:'#fff',10)+tx(505,89+j*49,(j+1)+' · '+u(l),i===j?'#fff':ink,18))).join('')}
add('6-22 6-23 7-28 7-31 7-42 8-30 8-32 8-33 8-34 8-35','body',{
 title:'Hành trình trong cơ thể|Inside the body',goal:'Truy theo đường đi của thức ăn, máu, oxygen và nước tiểu.|Trace food, blood, oxygen and urine through the body.',
 help:'Chọn hệ cơ quan và tách riêng. Bấm một chặng hoặc chạy để theo dõi chấm vàng trên sơ đồ giản lược.|Select and isolate a system. Tap a stage or run to follow the yellow marker on a schematic path.',
 hint:'Tách hệ bài tiết rồi dừng ở bàng quang.|Isolate the urinary system and stop at the bladder.',
 ask:'Oxygen đi từ phế nang vào đâu?|Where does oxygen go from the alveoli?',answers:['Máu|Blood','Dạ dày|Stomach'],reason:organs[2][3],
 analyse:'Nước tiểu từ thận tới bàng quang qua đâu?|Which tubes link kidneys to bladder?',replies:['Niệu quản|Ureters','Niệu đạo|Urethra'],analysis:organs[3][3],
 make:id=>({sys:({'8-33':1,'7-28':2,'8-34':2,'8-35':3})[id]||0,t:0,only:false}),win:s=>s.sys===3&&s.only&&stageOf(s)===2,summary:s=>organs[s.sys][0],
 values:s=>[row('Chặng|Stage',stageOf(s)+1),row('Cấu trúc|Structure',u(organs[s.sys][1][stageOf(s)]))],why:s=>organs[s.sys][3],svg:bodySVG,
 ui:s=>opts('sys',organs.map(e=>e[0]),s.sys)+B('only','Tách riêng|Isolate',s.only)+field('t','Chặng (từ 0)|Stage (from 0)',s.t,0,organs[s.sys][1].length-1)+play(s),
 change(s,k){if(k==='sys')s.t=0;s.run=false},cmd(s,k){if(k==='only')s.only=!s.only;else s.t=0,s.run=false},tap(s,k){if(k[0]==='s'){s.run=false;s.t=+k[1]}if(k[0]==='o')s.only=!s.only},
 begin(s){if(s.t>=organs[s.sys][1].length-1)s.t=0},tick(s,dt){s.t=Math.min(organs[s.sys][1].length-1,s.t+dt*.74);if(s.t>=organs[s.sys][1].length-1)s.run=false}
});
const genos=['AA','Aa','aa'],offspring=s=>Array.from({length:4},(_,i)=>[genos[s.a][i%2],genos[s.b][i>>1]].sort().join('')),purpleCount=s=>offspring(s).filter(t=>t!=='aa').length;
function flower(x,y,c){return g(x,y,0,ln(0,8,0,33,teal,4)+map(5,i=>g(0,0,i*72,cir(0,12,10,c,purple,1)))+cir(0,0,7,gold))}
add('9-36 9-37','genes',{
 title:'Vườn lai Mendel|Mendel garden',goal:'Từ giao tử bố mẹ, suy ra xác suất kiểu gene và kiểu hình.|Use parental gametes to infer genotype and phenotype probabilities.',
 help:'Kéo thẻ kiểu gene vào ô bố mẹ, hoặc chọn nút. Mỗi ô bảng lai có xác suất ¼. Gieo thử 40 hạt rồi so sánh.|Drag a genotype onto either parent or use the controls. Each square has probability ¼. Sample 40 seeds to compare.',
 hint:'Chọn phép lai cho 50% hoa trắng theo lí thuyết. Gieo thử ít nhất 40 hạt.|Find a cross predicting 50% white flowers and sample at least 40 seeds.',
 ask:'Lai Aa × Aa, xác suất aa là bao nhiêu?|What is the chance of aa from Aa × Aa?',answers:['25%','50%','75%'],reason:'Mỗi bên cho giao tử a với xác suất ½ nên P(aa) = ¼.|Each parent contributes a with probability ½, so P(aa) = ¼.',
 make:()=>({a:1,b:1,samples:[]}),win:s=>purpleCount(s)===2&&s.samples.length>=40,summary:s=>genos[s.a]+' × '+genos[s.b],
 values:s=>[row('Tím dự kiến|Expected purple',25*purpleCount(s)+'%'),row('Trắng dự kiến|Expected white',100-25*purpleCount(s)+'%'),row('Trắng quan sát|Observed white',s.samples.filter(v=>v==='aa').length+'/'+s.samples.length)],
 why:s=>'A trội hoàn toàn, aa cho hoa trắng. Tần số thực nghiệm có thể khác xác suất dự kiến với ít hạt.|A is fully dominant. Only aa produces white flowers. Small random samples may differ from expected proportions.',
 ui:s=>opts('a',genos,s.a,'Cây 1|Plant 1')+opts('b',genos,s.b,'Cây 2|Plant 2')+B('sow','Gieo 40 hạt|Sow 40 seeds',null,'st-primary')+B('clear','Xóa mẫu|Clear sample'),
 svg(s){return bg3()+map(3,i=>grip('g'+i,genos[i],rect(38+100*i,19,83,44,'white',10,blue)+tx(80+100*i,48,genos[i],blue,23)))+map(2,i=>rect(364+150*i,19,135,52,teal)+tx(432+150*i,52,'P'+(i+1)+' · '+genos[i?s.b:s.a],'white',22))+map(2,i=>tx(144+i*113,112,genos[s.a][i],blue,24)+tx(57,178+i*116,genos[s.b][i],teal,24))+offspring(s).map((q,i)=>g(144+(i%2)*113,176+(i>>1)*116,0,rect(-52,-49,104,111,'white',13)+flower(0,-18,q==='aa'?'white':purple)+tx(0,47,q))).join('')+tx(495,123,u('Mẫu gần nhất|Latest sample'),ink,21)+map(40,i=>cir(365+i%8*37,161+(i>>3)*41,14,!s.samples.length?'#dae5ef':s.samples.slice(-40)[i]==='aa'?'white':purple,grey,1))+(s.dragGhost?rect(s.dragGhost[0]-33,s.dragGhost[1]-22,66,44,blue)+tx(s.dragGhost[0],s.dragGhost[1]+6,genos[s.pick],'#fff'):'')},
 change(s){s.samples=[]},cmd(s,k){if(k==='clear')s.samples=[];else{let a=offspring(s);for(let i=0;i<40;i++)s.samples.push(a[Math.floor(Math.random()*4)])}},
 drag(s,k,x,y){if(k[0]==='g'){s.pick=+k[1];s.dragGhost=[x,y]}},drop(s,k,x,y){s.dragGhost=null;if(k[0]==='g'&&x>350&&y<100){s[x<509?'a':'b']=s.pick;s.samples=[]}}
});


const species=['Cỏ|Grass','Châu chấu|Grasshopper','Thỏ|Rabbit','Ếch|Frog','Diều hâu|Hawk'],edgesWeb=['01','02','13','24','34'],places=[[78,181],[245,80],[300,278],[428,80],[592,198]];
function webLink(s,i){if(s.first<0){s.first=i;return}let edge=''+s.first+i;s.first=-1;if(!edgesWeb.includes(edge)){s.msg='Chưa phù hợp. Kéo từ thức ăn đến sinh vật ăn nó trong hệ này.|Check the direction from food to consumer in this ecosystem.';return}
 s.edges.includes(edge)?s.edges.splice(s.edges.indexOf(edge),1):s.edges.push(edge);s.msg='✓ Đã cập nhật quan hệ dinh dưỡng.|✓ Feeding link updated.';s.t=0;s.run=false;s.pop=null
}
function animal(i){
 if(!i)return map(5,j=>g(0,15,25*j-50,path('M0 0Q-16 -19 0 -42Q8 -15 0 0',teal,1,'#40b15c')));
 if(i===1)return path('M-24 17L-6 -12L8 17M18 -5L27 -24M21 -3L38 -7',teal,3)+rect(-25,-8,49,16,'#76bf34',8,teal)+cir(20,-4,11,'#83c644')+cir(23,-6,3,ink);
 if(i===2)return [-1,1].map(j=>g(9*j,-12,15*j,rect(-5,-20,10,30,'#fae3da',6,grey))).join('')+cir(0,7,20,'#f1eddf',grey)+cir(-7,4,3,ink)+cir(7,4,3,ink)+cir(0,12,4,red);
 if(i===3)return cir(0,4,23,'#66c47c')+[-1,1].map(j=>cir(13*j,-12,11,'#fff',teal)+cir(13*j,-12,5,ink)).join('')+path('M-12 9Q0 22 12 9',ink,2);
 return path('M-34 -20L0 -4L34 -20L12 10L8 22H-8L-12 10Z','#713617',2,'#995532')+cir(0,-4,12,'#fff')+path('M-4 -5L7 -5L0 5Z',gold,1,gold)
}
add('6-38 8-42 8-43 8-44 8-46','web',{
 title:'Lưới thức ăn|Food web',goal:'Xây lưới thức ăn và quan sát ảnh hưởng của nguồn thức ăn đến quần thể.|Build a web and observe how food supply affects populations.',
 help:'Kéo từ thức ăn đến sinh vật tiêu thụ hoặc chọn hai tên. Lặp lại để bỏ dây. Điều chỉnh lượng mưa và chạy mô hình.|Drag from food to consumer or choose two names. Repeat to remove. Adjust rain and run.',
 hint:'Tạo đủ 5 liên kết để có hai chuỗi từ cỏ đến diều hâu.|Find all five links to build two chains from grass to hawk.',
 ask:'Mũi tên từ cỏ đến thỏ thể hiện gì?|What does an arrow from grass to rabbit mean?',answers:['Năng lượng truyền từ cỏ sang thỏ|Energy passes from grass to rabbit','Cỏ ăn thỏ|Grass eats rabbits'],reason:'Mũi tên chỉ chiều truyền năng lượng.|Arrows indicate energy transfer.',
 make:()=>({edges:[],first:-1,t:0,rain:70,hare:26,grass:85}),win:s=>s.edges.length===5,summary:s=>s.edges.map(e=>e.split('').map(i=>u(species[i])).join('→')).join(', ')+' · '+s.rain+'% · '+fmt(s.t,1),
 values:s=>[row('Liên kết|Links',s.edges.length+'/5'),row('Cỏ (chỉ số)|Grass index',fmt(s.pop?.[0]??s.grass,1)),row('Thỏ (chỉ số)|Rabbit index',fmt(s.pop?.[2]??s.hare,1))],
 why:s=>'Mô hình định tính. Mưa hỗ trợ cỏ sinh trưởng, vật ăn tiêu thụ thức ăn và mất dần nếu thiếu thức ăn. Các số là chỉ số quần thể tương đối.|Qualitative model. Rain supports grass. Consumers decline without food. Values are relative abundance indices.',
 ui:s=>species.map((q,i)=>B('species:'+i,q,i===s.first)).join('')+field('rain','Lượng mưa|Rain',s.rain,0,100,1,'%')+field('grass','Cỏ ban đầu|Initial grass',s.grass,10,100)+field('hare','Thỏ ban đầu|Initial rabbits',s.hare,5,80)+play(s)+B('all','Xem mẫu|Example'),
 svg(s){let p=s.pop||[s.grass,46,s.hare,16,9];return rect(0,0,680,380,'url(#stSky)')+path('M0 305Q123 225 330 302Q540 379 680 290V380H0Z','none',0,'#abddba')+s.edges.map(e=>{let [x,y]=places[e[0]],[X,Y]=places[e[1]],a=Math.atan2(Y-y,X-x);return arr(x,y,X-49*Math.cos(a),Y-49*Math.sin(a),teal,4,.84)}).join('')+(s.tmp?ln(...places[s.tmp[0]],s.tmp[1],s.tmp[2],blue,3,'5 6'):'')+map(5,i=>{let [x,y]=places[i];return grip('a'+i,species[i],g(x,y,0,cir(0,0,40,'white',i===s.first?gold:teal,3)+animal(i)+rect(-65,38,130,28,'white',7)+tx(0,58,u(species[i])+' '+Math.round(p[i]),ink,15)))})+tx(543,357,'t = '+fmt(s.t,1),teal)},
 tap(s,k){if(k[0]==='a')webLink(s,+k[1])},drag(s,k,x,y){if(k[0]==='a')s.tmp=[+k[1],x,y]},drop(s,k,x,y){s.tmp=null;if(k[0]==='a'){let i=places.findIndex(([X,Y])=>Math.hypot(x-X,y-Y)<58);if(i>=0){s.first=+k[1];webLink(s,i)}}},
 change(s,k){if(k!=='rain'){s.t=0;s.pop=null;s.run=false}},
 cmd(s,k,v){if(k==='species')return webLink(s,+v);if(k==='all')s.edges=[...edgesWeb];s.t=0;s.pop=null;s.run=false;s.first=-1},
 tick(s,dt){let p=s.pop||[s.grass,46,s.hare,16,9],d=p.map((x,i)=>i?-.095*x:.56*x*(1-x/(15+s.rain)));for(let [a,b] of s.edges){let v=p[a]*p[b]*.0045;d[a]-=v;d[b]+=v*.5}s.t+=dt;s.pop=p.map((x,i)=>Math.max(0,x+dt*d[i]));if(s.t>=30)s.run=false}
});
function report(){modal('<h2>'+u('Danh mục thí nghiệm|Experiment catalogue')+'</h2><p>'+u('Mỗi bài có dự đoán, hướng dẫn, nhiệm vụ và sổ quan sát. Chọn tên để mở bài. Các thử nghiệm số là mô hình giáo dục giản lược.|Every lesson includes prediction, guidance, a challenge and a notebook. Select a title to open the lesson. Numerical experiments are simplified teaching models.')+'</p>'+grades.map(g=>'<details '+(grade===g?'open':'')+'><summary>'+level(g)+' · '+inGrade(g).length+'</summary>'+inGrade(g).map(l=>'<a class="st-list" href="#bai/'+l.id+'/lab">'+l.n+'. '+txt(l.title)+'<small>'+[...(hub[l.id]||[]).map(k=>u(bank[k].title)),u(labs[l.id].interactive?'Thao tác chuyên biệt|Custom lab':'Bàn khám phá|Explorer')].join(' · ')+'</small></a>').join('')+'</details>').join('')+'<p>'+u('Tham khảo cách tổ chức khám phá của PhET và tình huống thực hành của Labster. Mục tiêu theo nội dung KHTN 6–9, Kết nối tri thức với cuộc sống.|Exploratory design informed by PhET and scenario-based labs by Labster. Activities follow the Vietnamese science lessons for grades 6–9.')+'</p>','st-modal')}
function preview(id){
 const {m,p,a}=plan(id),names=(hub[id]||[]).map(k=>pair(bank[k].title));
 if(!m)return {title:a.title,names};
 let s=m.make(id);if(p.key==='race')s.t=3;if(p.key==='molecule')s.filled=mol[s.type][1].length;if(p.key==='web')s.edges=[...edgesWeb];if(p.key==='mix')s.p=.75;
 const tag='mini'+id;
 let svg='<svg class="labSVG" viewBox="0 0 680 380" role="img" aria-label="'+u(m.title)+'" style="pointer-events:none"><defs><linearGradient id="stSky" x2="0" y2="1"><stop stop-color="#cceafa"/><stop offset="1" stop-color="#f7fcff"/></linearGradient><linearGradient id="stSteel"><stop stop-color="#859bb6"/><stop offset=".5" stop-color="white"/><stop offset="1" stop-color="#859bb6"/></linearGradient></defs>'+m.svg(s)+'</svg>';
 return {names,title:pair(m.title),svg:svg.replaceAll('id="','id="'+tag).replaceAll('url(#','url(#'+tag)}
}
return {preview,coach,lensInfo,view,install,leave,report,bank,hub,plan,quiz,probe,now,raf,caf,network,refr,raT,force,counts,rate,offspring,paused:()=>halt!==null}
})();
