// Wind farm, KHTN 9. Power follows the lesson's idealised curve. Animation speed is illustrative.
(()=>{
'use strict';
const lab=labs['9-17'], all=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const count=mask=>[1,2,4].filter(bit=>mask&bit).length;
const single=v=>Math.round(v*v*v)/10;
const total=(v,n)=>+(v**3*n/10).toFixed(4);
const kw=p=>num(p)+' kW',speed=v=>v+' m/s';
const coords=[[215,243,1],[472,219,.89],[712,241,.84]],xWind=v=>96+47*v;
const clip=v=>Math.min(12,Math.max(0,Math.round(v)));
const label=i=>T('Tua-bin ','Turbine ')+(i+1);
const notes=[
 'Gió làm cánh quạt quay. Trục truyền chuyển động đến máy phát điện. Với cùng số tua-bin đang bật, khi tốc độ gió tăng gấp đôi, công suất trong mô hình tăng 2³ = 8 lần.',
 'Wind turns the blades. The shaft drives a generator. For the same number of operating turbines, doubling wind speed multiplies power by 2³ = 8 in this model.'
];
lab.task=['Kéo đầu mũi tên gió sang trái hoặc phải. Bấm vào từng tua-bin để bật hoặc tắt. Thử tăng gấp đôi tốc độ gió và so sánh công suất.',
 'Drag the wind arrowhead left or right. Click each turbine to switch it on or off. Double the wind speed and compare the power readings.'];
lab.controls[0][4]=3;
lab.controls[1]=[['Số tua-bin bật','Turbines switched on'],0,3,1,2,''];
let serial=0;
function turbine(i,on,phase){
 const [x,y,k]=coords[i];
 return `<g transform="translate(${x} ${y}) scale(${k})">
 <ellipse cy="181" rx="57" ry="6" fill="#135c84" opacity=".33"/>
 <path d="M-7-4L-14 171H14L7-4Z" fill="url(#@tower)" stroke="#467ba4" stroke-width="2"/>
 <path d="M-16 181V143H16V181Z" fill="#ffc74f" stroke="#305375" stroke-width="2"/>
 <path d="M-16 159H16M-29 142H29" stroke="#2e5271" stroke-width="5"/>
 <path d="M-26 140V128H26V140M-18 129V141M17 129V141" fill="none" stroke="#486176" stroke-width="2"/>
 <path d="M-48 181q19 4 33 0t34 0t28 0" fill="none" stroke="#c9fdff" stroke-width="3"/>
 <rect x="-9" y="-15" width="42" height="27" rx="6" fill="#deeefe" stroke="#527897" stroke-width="2"/>
 <g data-rotor="${i}" transform="rotate(${phase})">${all(3,j=>`<g transform="rotate(${j*120})">
 <path d="M-5-5L-10-32Q-8-65 1-119Q3-125 6-121L11-35Q13-19 5-5Z" fill="url(#@blade)" stroke="#3c729e" stroke-width="2" stroke-linejoin="round"/>
 <path d="M-.8-104L1-118Q3-124 5-120L6-104Z" fill="#ff6841"/><path d="M-2-93H7" stroke="#fe7850" stroke-width="5"/>
 </g>`)}</g>
 <circle r="17" fill="url(#@tower)" stroke="#305d83" stroke-width="3"/>
 <circle data-hub="${i}" r="9" fill="${on?'#00a68c':'#7c8b98'}"/>
 </g>`
}
function landscape(id,v,n,live){
 const backdrop=`<defs>
 <linearGradient id="@air" x2="0" y2="1"><stop stop-color="#65c0f8"/><stop offset=".69" stop-color="#effbff"/><stop offset="1" stop-color="#fff3c2"/></linearGradient>
 <linearGradient id="@sea" x2="0" y2="1"><stop stop-color="#60e0e1"/><stop offset=".47" stop-color="#20a9cf"/><stop offset="1" stop-color="#0965a0"/></linearGradient>
 <linearGradient id="@tower"><stop stop-color="#fefeff"/><stop offset=".38" stop-color="#effaff"/><stop offset=".95" stop-color="#82aac8"/></linearGradient>
 <linearGradient id="@blade"><stop stop-color="#a4c5df"/><stop offset=".5" stop-color="white"/><stop offset=".9" stop-color="#fcffff"/></linearGradient>
 <radialGradient id="@sun"><stop stop-color="#fff690"/><stop offset=".45" stop-color="#fffbb3" stop-opacity=".77"/><stop offset="1" stop-color="#ffe3ad" stop-opacity="0"/></radialGradient>
 <path id="@cloud" d="M-89 0q9-29 39-23q17-50 57-17q21-7 34 17q23-4 34 12q22-4 30 11Z"/>
 </defs><rect width="900" height="531" fill="url(#@air)"/>
 <circle cx="826" cy="133" r="98" fill="url(#@sun)"/><circle cx="826" cy="133" r="39" fill="#fff3a6" stroke="#fffcd7" stroke-width="5"/>
 <g data-clouds="" fill="#fff" opacity=".74"><use href="#@cloud" x="39" y="161"/><use href="#@cloud" transform="translate(359 152) scale(.69)"/><use href="#@cloud" transform="translate(787 194) scale(1.27)"/></g>
 <path d="M0 340Q53 310 107 343T224 335T387 341T546 330T693 341Q750 306 789 315L833 292L866 307L900 299V385H0" fill="#95cccf"/>
 <path d="M536 358L617 328L673 345L745 337L832 317L900 327V380H536Z" fill="#53abae"/>
 <path d="M0 352H900V531H0Z" fill="url(#@sea)"/><path d="M0 352H900" stroke="#e2fcff" stroke-width="4"/>
 <g data-sea="" fill="none" stroke="#e8ffff" stroke-linecap="round">${all(66,i=>`<path d="M${(i*173)%950-50} ${360+i*27%168}q${14+i%10} 5 ${26+i%8*2} 0" opacity="${.22+i%6*.086}" stroke-width="${2+i%3}"/>`)}</g>
 <g fill="#fff4ad" opacity=".75">${all(14,i=>`<rect x="${787+i*19%63}" y="${357+i*4}" width="${14+i%6*5}" height="3" rx="1"/>`)}</g>
 <path d="M0 374Q50 395 113 409L87 421L0 426Z" fill="#395f78"/>
 <path d="M0 363Q47 364 116 409Q46 395 0 411Z" fill="#64b251"/>
 <g transform="translate(53 368)">
 <path d="M-20 0L-12-75H12L20 0Z" fill="#fffcdf" stroke="#355e75" stroke-width="2.5"/>
 <path d="M-15-51H15L17-29H-17Z" fill="#ed6350"/>
 <path d="M-13-76V-97H13V-76Z" fill="#274a66"/>
 <path d="M-19-75H19M0-106V-117" stroke="#285475" stroke-width="5"/>
 <path d="M-20-97L0-113L20-97Z" fill="#e15843"/>
 <rect x="-9" y="-94" width="18" height="14" fill="#ffde7c"/>
 <path d="M-5 0V-18H5V0" fill="#29516d"/>
 <path data-lamp="" d="M6-91L106-117V-62L6-82" fill="#fff599" opacity=".73"/>
 </g>
 <g data-air="" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#1589a2" opacity="${v?.72:0}">
 ${all(9,i=>`<g transform="translate(${i*103} ${154+i*69%156})"><path d="M0 0H${i%2?56:39}m-9-7l9 7-9 7" stroke-width="4"/></g>`)}
 </g>
 ${coords.map((_,i)=>turbine(i,i<n,[23,62,0][i])).join('')}`;
 const direction=`<g data-wind=""><path d="M78 53H672" fill="none" stroke="#175486" opacity=".26" stroke-width="5" stroke-linecap="round"/>
 ${all(13,i=>`<path d="M${xWind(i)} 46v14" stroke="#ecfaff" stroke-width="3"/>`)}
 <path data-line="" d="M74 53H${xWind(v)}" stroke="#006c7b" stroke-width="10" stroke-linecap="round"/>
 <path d="M16 40H47Q60 40 58 30Q57 22 48 24M27 53H63M17 66H44Q56 66 56 75T43 81" fill="none" stroke="#116784" stroke-width="5" stroke-linecap="round"/>
 <g data-grip="" transform="translate(${xWind(v)} 53)">
 <circle r="30" fill="#efffff" opacity=".46"/><path d="M-17-20L25 0L-17 20L-11 0Z" fill="#017888" stroke="white" stroke-width="4" stroke-linejoin="round"/></g>
 <rect x="714" y="18" width="165" height="66" rx="23" fill="#fff" fill-opacity=".95"/>
 <text x="796" y="62" text-anchor="middle" fill="#0e4d77" font-size="33" font-weight="720" data-speed="">${speed(v)}</text>
 </g>`;
 return (backdrop+direction).replaceAll('@',id)
}
lab.compute=(v,n)=>({
 svg:`<g transform="translate(38 1) scale(.58)">${landscape('wPreview'+(++serial)+'-',v,n,false)}</g>`,
 read:[[['Một tua-bin','One turbine'],kw(n?single(v):0)],[['Tổng công suất','Total power'],kw(total(v,n))]],explain:notes
});
const switchIcon=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 2V11M6.5 5.5a9 9 0 1 0 11 0"/></svg>`;
function mount(root,store,probe){
 const grid=root.closest('.expGrid'),panel=root.closest('.expPanel'),inputs=[0,1].map(i=>$(probe?'#mv'+i:'#var'+i,grid));
 const s=store.wind??={mask:(1<<store.values[1])-1,angles:[23,62,0],travel:0,running:!matchMedia('(prefers-reduced-motion: reduce)').matches,slow:false,ref:0};
 let [v,n]=store.values,raf=0,last=0;
 const control=(key,content)=>`<button type="button" data-wf="${key}">${content}</button>`;
 const bar=probe?'':`<div class="wf-bar">${control('play','')}${control('slow',T('Chậm','Slow'))}<span></span></div>`;
 root.innerHTML=bar+`<div class="wf-scene">
 <svg class="wf-art" role="img" aria-label="${T('Ba tua-bin gió ven biển','Three coastal wind turbines')}" viewBox="0 0 900 530">${landscape('wf'+(++serial)+'-',v,n,true)}</svg>
 <div class="wf-drag" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="12" aria-label="${T('Kéo mũi tên gió','Drag the wind arrow')}"></div>
 ${coords.map(([x,y,k],i)=>`<button class="wf-machine" type="button" data-machine="${i}" aria-label="${label(i)}" style="left:${x/9}%;top:${(y-k*123)/5.3}%"><span>${switchIcon}T${i+1}<b></b></span></button>`).join('')}</div>`;
 if(!probe){
  panel.classList.add('direct-lab','wf-lab');
  $('.knobs .actions',grid).insertAdjacentHTML('beforebegin',`<div class="wf-compare">
  <strong>${T('So sánh tổng công suất','Compare total power')}</strong>
  <div class="wf-bars"></div>${control('double','')}</div>`);
  $('#instruments',grid).innerHTML=lab.compute(0,0).read.map(([k])=>`<div><span>${txt(k)}</span><strong></strong></div>`).join('');
  $('#labWhy',panel).innerHTML=`<div class="wf-eq"></div>${dual(notes)}<div class="wf-note">${dual(['Mô hình dùng P₁ = 0,1v³ với v tính bằng m/s và P₁ tính bằng kW. Tốc độ quay chỉ mang tính minh hoạ. Tua-bin thực có ngưỡng khởi động và giới hạn công suất.','This model uses P₁ = 0.1v³ with v in m/s and P₁ in kW. Rotation is illustrative. Real turbines have a cut-in speed and a power limit.'])}</div>`
 }
 const scene=$('.wf-scene',root),grip=$('.wf-drag',root),air=$('[data-air]',root),clouds=$('[data-clouds]',root),sea=$('[data-sea]',root);
 const rotors=$$('[data-rotor]',root),machines=$$('.wf-machine',root),hubs=$$('[data-hub]',root);
 const play=$('[data-wf="play"]',root),slow=$('[data-wf="slow"]',root),twice=$('[data-wf="double"]',grid);
 function motion(){
  rotors.forEach((r,i)=>r.setAttribute('transform','rotate('+s.angles[i]+')'));
  const t=s.travel;
  [...air.children].forEach((g,i)=>g.setAttribute('transform',`translate(${(i*353+t*18)%1010-80} ${149+i*69%166})`));
  clouds.setAttribute('transform',`translate(${45*Math.sin(t*.012)} 0)`);
  sea.setAttribute('transform',`translate(${11*Math.sin(t*.3)} ${1.7*Math.sin(t*.5)})`)
 }
 function stop(){cancelAnimationFrame(raf);raf=last=0}
 function tick(now){
  if(!root.isConnected||!s.running||!v||probe&&!root.closest('dialog[open]')){stop();return}
  if(!last||now-last>=28){
   const d=last?Math.min(.1,(now-last)*.001)*v*(s.slow?.32:1):0;
   s.travel+=d;
   s.angles=s.angles.map((a,i)=>(a+((s.mask>>i)&1)*d*11)%360);
   last=now;motion()
  }
  raf=requestAnimationFrame(tick)
 }
 function paint(){
  grip.setAttribute('aria-valuenow',v);grip.setAttribute('aria-valuetext',speed(v));
  $('[data-grip]',root).setAttribute('transform','translate('+xWind(v)+' 53)');
  $('[data-line]',root).setAttribute('d','M74 53H'+xWind(v));
  $('[data-speed]',root).textContent=speed(v);
  $('[data-lamp]',root).style.opacity=n&&v?.86:0;
  air.style.opacity=v?.78:0;
  machines.forEach((b,i)=>{
   const on=!!(s.mask&(1<<i));
   b.setAttribute('aria-pressed',on);
   b.title=label(i)+' · '+(on?T('Bấm để tắt','Click to switch off'):T('Bấm để bật','Click to switch on'));
   $('b',b).textContent=on?T('Bật','On'):T('Tắt','Off');
   hubs[i].setAttribute('fill',on?(v?'#059875':'#da930f'):'#566575');
   rotors[i].parentNode.style.opacity=on?1:.59
  });
  motion();
  if(s.running&&v){if(!raf)raf=requestAnimationFrame(tick)}else stop();
  if(probe)return;
  play.textContent=s.running?T('Tạm dừng','Pause'):T('Chạy','Play');
  slow.setAttribute('aria-pressed',s.slow);
  $('.wf-bar span',root).textContent=!v?T('Lặng gió','No wind'):!n?T('Đã tắt hết','All off'):n+'/3 '+T('đang bật','on');
  [v,n].forEach((value,i)=>{
   inputs[i].value=value;
   const display=i?String(n):speed(v);
   $('#out'+i,grid).textContent=display;inputs[i].setAttribute('aria-valuetext',display)
  });
  const [one,sum]=$$('#instruments strong',grid);
  one.textContent=kw(n?single(v):0);sum.textContent=kw(total(v,n));
  $('.wf-eq',panel).textContent=T('Tổng công suất','Total power')+' = '+n+' × '+kw(single(v))+' = '+kw(total(v,n));
  const bars=$('.wf-bars',grid);
  if(n&&v){
   const a=s.ref|| (v<=6?v:v/2);
   bars.innerHTML=[a,a*2].map((speed,i)=>`<div class="${v===speed?'wf-now':''}"><span>${num(speed)} m/s</span><i><b style="width:${i?100:12.5}%"></b></i><strong>${kw(total(speed,n))}</strong></div>`).join('');
   twice.textContent=s.ref?T('Trở về ','Back to ')+speed(s.ref):v<=6?T('Gấp đôi tốc độ gió','Double wind speed'):T('Thử với 3 m/s','Try 3 m/s')
  }else{
   bars.textContent=!n?T('Bật một tua-bin để bắt đầu so sánh.','Turn on a turbine to compare readings.'):T('Khi không có gió, tua-bin không phát điện.','Without wind, the turbines produce no power.');
   twice.textContent=n?T('Thử với 3 m/s','Try 3 m/s'):T('Bật tua-bin 1','Switch on T1')
  }
 }
 function update(){
  n=count(s.mask);inputs[0].value=v;inputs[1].value=n;store.values=[v,n];
  if(probe)drawMeter();else paint()
 }
 function setSpeed(value){s.ref=0;v=clip(value);update()}
 function click(ev){
  const b=ev.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-machine')){s.mask^=1<<Number(b.dataset.machine);update();return}
  switch(b.dataset.wf){
   case 'play':s.running=!s.running;break;
   case 'slow':s.slow=!s.slow;break;
   case 'double':
    if(!n)s.mask=1;
    else if(s.ref){v=s.ref;s.ref=0}
    else if(v&&v<=6){s.ref=v;v*=2}
    else v=3;
    update();return;
   default:return
  }
  paint()
 }
 (probe?root:grid).addEventListener('click',click);
 let held=null;
 function drag(ev){
  if(held!==ev.pointerId)return;
  const r=scene.getBoundingClientRect();
  const n=clip(((ev.clientX-r.left)*900/r.width-96)/47);
  if(v!==n)setSpeed(n)
 }
 grip.addEventListener('pointerdown',ev=>{
  if(!ev.isPrimary||ev.button!==0)return;
  held=ev.pointerId;grip.setPointerCapture(held);drag(ev)
 });
 grip.addEventListener('pointermove',drag);
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])grip.addEventListener(evt,()=>held=null);
 grip.addEventListener('keydown',ev=>{
  const next={ArrowRight:v+1,ArrowUp:v+1,ArrowLeft:v-1,ArrowDown:v-1,Home:0,End:12}[ev.key];
  if(next!==undefined){ev.preventDefault();setSpeed(next)}
 });
 return {stop,grid,sync(vals){
  if(v!==vals[0])s.ref=0;
  [v,n]=vals;
  if(count(s.mask)!==n)s.mask=(1<<n)-1;
  paint()
 }}
}
function expand(grid){
 const hook=document.createComment('wind');grid.before(hook);
 modal('<h2>'+txt(lab.title)+'</h2>','zoom direct-lab wf-lab');
 const d=$('#modal');d.append(grid);
 d.addEventListener('close',()=>{if(hook.isConnected)hook.replaceWith(grid);else grid.remove()},{once:true})
}
lab.interactive={
 sample(s){return s.values},
 mount(s){const r=$('#lab');(r.wind??=mount(r,s,false)).sync(s.values)},
 meter(vs){const r=$('#probe');(r.wind??=mount(r,{values:[...vs]},true)).sync(vs)},
 action(a,v,el,s){
  if(a==='labBig'){expand($('#lab').wind.grid);return true}
  if(a==='labReset'){$('#lab').wind.stop();delete s.wind}
  return false
 }
}
})();
