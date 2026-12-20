// Measurement labs. Values are stored in whole millimetres and grams.
// The existing three-parameter illustrations still serve older quiz questions.
(()=>{
'use strict';
const val=(x,u)=>num(x)+' '+u,cm=x=>val(x/10,'cm'),g=x=>val(x,'g');
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const button=(id,label,attrs='',cls='')=>`<button type="button" data-measure="${id}" class="${cls}" ${attrs}>${label}</button>`;
const pressed=b=>'aria-pressed="'+b+'"',disabled=b=>b?'disabled':'';
const input=(name,value,placeholder='')=>`<input inputmode="decimal" type="text" autocomplete="off" spellcheck="false" maxlength="9" aria-label="${name}" value="${esc(value)}" placeholder="${placeholder}">`;
const parse=str=>/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(str.trim())?Number(str.trim().replace(',','.')):NaN;
const path=(d,fill,stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect=(x,y,w,h,r,fill,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const circle=(x,y,r,fill,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const ink='#163954',blue='#1465c4',green='#037968',red='#cc4833';
const text=(x,y,t,size=26,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="660" fill="${c}">${t}</text>`;
const svg=(view,body)=>`<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const label=(x,y,t,w,c=ink)=>rect(x-w/2,y-24,w,48,17,'#fff','#d1e5f5')+text(x,y+9,t,26,c);
const objects=[
 ['Bút chì','Pencil',60],['Cục tẩy','Eraser',35],['Chìa khóa','Key',42],['Kẹp giấy','Paper clip',32],
 ['Cọ vẽ','Paintbrush',124],['Bút mực','Pen',135],['Sáp màu','Crayon',75],['Thẻ sách','Bookmark',91]
];
function item(i,w){
 const h=clamp(w*.15,33,66);
 switch(i){
 case 0:return rect(0,-23,w-40,46,5,'#ffb32f','#b16a19')+rect(0,-23,34,46,5,'#ef6870')+rect(32,-23,18,46,2,'#a1bfd0')+rect(50,-19,w-91,11,1,'#ffe38d')+path(`M${w-40}-23L${w} 0L${w-40} 23Z`,'#ffe1ad','#ab6721')+path(`M${w-13}-8L${w} 0L${w-13} 8Z`,ink);
 case 1:return rect(0,-36,w,72,13,'#ff8997','#b75064')+rect(3,-31,w-7,18,9,'#ffbabc')+rect(w*.33,-36,w*.5,72,3,'#18899e')+rect(w*.39,-35,w*.045,70,1,'#89eeee')+rect(w*.7,-35,w*.045,70,1,'#89eeee');
 case 2:return path(`M39-12H${w}V8h-13v12h-14V9h-19v8h-13V8H39Z`,'#f8c553','#b67823',3)+circle(34,0,33,'#ffda6b','#bc8025',3)+circle(26,0,10,'#ebf8ff','#b67823');
 case 3:return path(`M${w*.34} 8H${w-29}a11 11 0 0 0 0-22H22a18 18 0 0 0 0 36H${w-28}a24 24 0 0 0 0-48H${w*.22}`,'none','#517291',7);
 case 4:return path(`M0 0Q14-31 96-14V14Q14 31 0 0`,'#a95036')+path('M0 0Q18-22 52-17Q31-4 29 15Z','#165ab6')+path(`M105-14L${w-12}-7Q${w+12} 0 ${w-12} 7L105 14Z`,'#106eba')+rect(83,-16,67,32,4,'#9fbace',ink)+rect(89,-12,56,7,3,'#f2fcff');
 case 5:return rect(0,-22,w-44,44,15,'#1365b2','#134579')+path(`M${w-46}-20L${w} 0L${w-46} 20Z`,'#9db9cc',ink)+rect(6,-25,w*.32,50,8,'#224567')+rect(22,-29,w*.34,8,4,'#d6e8ef')+rect(w*.42,-17,w*.45,7,3,'#51aef1');
 case 6:return path(`M0-24H${w-35}L${w} 0L${w-35} 24H0Z`,'#854ec6','#643798')+rect(26,-25,w-75,50,3,'#d1aff8')+rect(41,-25,8,50,2,'#8950bf')+rect(w-75,-25,8,50,2,'#8950bf');
 default:return rect(0,-h/2,w,h,7,'#0d9389')+path(`M25 ${-h/2}h80l-30 ${h}H0Z`,'#72dacc')+circle(w-29,0,9,'#eff9ff')+seq(3,j=>circle(w/2+j*27-25,0,7,'#ffdf81'))
 }
}
const goods=[
 ['Táo','Apple',80],['Cam','Orange',120],['Chanh','Lemon',50],['Lê','Pear',160],
 ['Cục tẩy','Eraser',20],['Khối gỗ','Block',100],['Sách','Book',240],['Chai nước','Water bottle',500]
];
function good(i){
 let shape='';
 if(i<4){
  const colors=['#e94253','#fb8e18','#d6bd12','#87b73d'];
  shape=path('M50 29Q54 15 61 9','none','#734522',5)+path('M51 19Q32 22 29 5Q50 3 51 19','#208250');
  shape+=path(['M50 27C12 6-2 52 23 83Q36 99 50 91Q67 101 80 79C103 40 76 10 50 27','M50 22A36 36 0 1 0 51 22','M11 67Q8 38 40 25Q84 12 91 49Q77 92 33 88Z','M50 19Q35 17 30 43C-5 84 34 97 50 95C91 92 92 68 71 44Q65 18 50 19'][i],colors[i]);
  shape+=path('M26 48Q28 36 40 35','none','#ffffff99',7)
 }else if(i===4)shape=`<g transform="translate(5 51) scale(.6)">${item(1,150)}</g>`;
 else if(i===5)shape=path('M13 29L41 10L88 21L63 40Z','#ffdf98')+path('M13 29L63 40V94L13 81Z','#d99445')+path('M63 40L88 21V74L63 94Z','#af682d')+path('M23 54L48 60M23 67L40 71','none','#f2ba71',4);
 else if(i===6)shape=rect(18,9,65,84,6,'#164a85')+rect(22,13,59,76,4,'#f9f7d1')+rect(17,8,60,76,4,'#287dda')+rect(23,8,4,75,1,'#8ecfea')+rect(33,24,34,19,2,'#fff');
 else shape=rect(39,4,22,17,3,'#137b96')+path('M39 20H61L74 37V89Q72 96 60 96H37Q26 96 26 88V37Z','#b1edff','#488bc0')+rect(29,43,42,48,6,'#60c8eb')+rect(28,49,45,23,3,'#0a927e')+path('M36 34V76','none','#ffffff88',5);
 return shape
}
function shelf(list,sel,weight){
 return `<div class="dm-shelf">${list.map((o,i)=>button('pick'+i,svg(weight?'0 0 100 100':'-5 -45 199 90',weight?good(i):item(i,187))+'<span>'+txt(o)+'</span>',weight?'data-grab="'+i+'"':pressed(sel===i))).join('')}</div>`
}
const scales=[['Cân đồng hồ','Dial scale',1000,10],['Cân lò xo','Spring scale',250,5],['Cân điện tử','Digital scale',2000,1]];
const rulers=[[10,1],[10,5],[20,1],[20,5]];
const prompts=[['Ước lượng và chọn thước','Estimate and choose'],['Đặt thước dọc theo vật','Align the ruler'],['Đặt mắt','Position your eye'],['Đọc vạch chia','Read the scale'],['Ghi kết quả','Record the length']];
const massDefault=()=>({kind:0,bowl:0,tare:false,items:[0],answer:'',unit:'g',done:false});
const lengthDefault=(obj=0)=>({obj,stage:0,estimate:'',ruler:-1,offset:20,eye:15,other:false,answer:'',unit:'cm',done:false});
function mass(s){
 const [, ,max,div]=scales[s.kind],net=s.items.reduce((a,i)=>a+goods[i][2],0),gross=net+s.bowl,load=gross-(s.tare?s.bowl:0);
 return {net,gross,max,div,over:gross>max,value:Math.round(load/div)*div}
}
function length(s){
 const len=objects[s.obj][2],need=len%5?1:5;
 const [max,div]=rulers[s.ruler]||[len>100?20:10,need];
 return {len,need,max,div,p:78/max,tip:len+s.offset,target:s.other?10:0}
}
function measureBox(s,isMass){
 const units=isMass?['g','kg']:['cm','mm'];
 const hint=isMass?T('Số chỉ của cân','Scale reading'):T('Chiều dài của vật','Object length');
 return `<div class="dm-field"><label for="dm-input">${hint}</label><div>${input(hint,s.answer,'?').replace('<input','<input id="dm-input"')}<select aria-label="${T('Đơn vị','Unit')}">${units.map(u=>`<option ${u===s.unit?'selected':''}>${u}</option>`).join('')}</select>${button('check',T('Kiểm tra','Check'),'','dm-next')}</div></div>`
}
function logRows(row,isMass){
 if(row.length<=3)return '';
 const [a,b,c,d,...rest]=row;
 if(isMass){
  const s={kind:a,bowl:b,tare:c,items:rest},q=mass(s);
  return `<td>${txt(scales[a])} · ${g(q.div)}<br>${rest.map(i=>txt(goods[i])).join(' + ')||'—'}<br>${T('Bì','Container')} ${g(b)} · ${c?T('Đã trừ','Tared'):T('Chưa trừ','Untared')}</td><td>${T('Số chỉ','Reading')} · <b>${d?val(q.value/1000,'kg'):g(q.value)}</b><br>${T('Riêng vật','Objects only')} · ${g(q.net)}</td>`
 }
 const [max,div]=rulers[b];
 return `<td>${txt(objects[a])} · ${max} cm · ${div} mm<br>${T('Ước lượng','Estimate')} · ${val(d,'cm')}</td><td>${cm(c+objects[a][2])} − ${cm(c)} = <b>${rest[0]?val(objects[a][2],'mm'):cm(objects[a][2])}</b></td>`
}
const line=(x,y,X,Y,c=ink,w=3)=>path(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const group=(x,y,body,props='')=>`<g transform="translate(${x} ${y})" ${props}>${body}</g>`;
const range=(what,title,value,max,min=0,step=1)=>`<input type="range" aria-label="${title}" data-track="${what}" min="${min}" max="${max}" step="${step}" value="${value}">`;
const steps=(titles,k)=>`<div class="dm-steps"><strong>${T('Bước','Step')} ${k+1}/5 · ${txt(titles[k])}</strong><div>${seq(5,i=>`<i class="${i<=k?'filled':''}"></i>`)}</div></div>`;
const spec=(a,b)=>`<div class="dm-spec"><span>${T('Giới hạn đo','Capacity')} <b>${a}</b></span><span>${T('Độ chia nhỏ nhất','Smallest division')} <b>${b}</b></span></div>`;
const hint=(a,b)=>'<div class="dm-hint">'+dual([a,b])+'</div>';
// A magnified strip repeats the actual divisions without printing the answer.
function strip(index,div,limit,major,unit,scale=1){
 const count=Math.min(limit,major*2),lo=clamp(Math.round(index-count/2),0,limit-count);
 return svg('0 0 900 111',rect(2,1,896,108,18,'#fff','#d5e7f5')+
 seq(count+1,i=>{
  const x=64+772*i/count,j=i+lo,strong=j%major===0;
  return line(x,36,x,strong?64:49,ink,strong?4:2.5)+(strong?text(x,95,num(j*div/scale),28):'')
 })+line(64,36,836,36)+text(865,64,unit,23,green)+group(64+(index-lo)*772/count,0,path('M-13 6H13L0 31Z',red)))
}
function lengthArt(s){
 const {len,max,div,p,tip,target}=length(s),x=60+s.offset*p,end=60+tip*p,eye=60+s.eye*p;
 let art='';
 if(s.ruler>=0){
  art=rect(27,244,846,136,14,'#ffd67a','#d69736',3)+rect(30,246,840,80,10,'#ffeab0')+text(785,362,'cm',24);
  art+=seq(max*10/div+1,i=>{
   const mm=i*div,u=60+mm*p;
   return line(u,244,u,244+(mm%10===0?55:mm%5===0?39:23),ink,mm%10===0?3.5:2)+(mm%10===0?text(u,329,mm/10,25):'')
  })
 }
 if(s.stage>=1){
  art+=`<g stroke-dasharray="7 7">${line(x,129,x,242,s.offset===target?green:blue)}${line(end,129,end,242,blue)}</g>`;
  if(s.stage===1)art+=label(clamp(x+len*p/2,130,770),80,'↔  '+T('Kéo vật','Drag object'),220,blue);
  if(s.stage>=2){
   art+=`<g stroke-dasharray="7 7">${line(eye,77,end,244,s.eye===tip?green:red,3)}</g>`;
   if(s.eye===tip)art+=path('M-16 0V-16H0','none',green,4).replace('<path','<path transform="translate('+end+' 243)"');
   art+=group(eye,65,rect(-56,-51,112,100,26,'transparent')+path('M-43 0Q0-46 43 0Q0 47-43 0Z','#fff',blue,4)+circle(0,0,19,'#3dbfe4')+circle(0,0,12,ink)+circle(4,-5,5,'#fff')+(s.stage===2?text(0,51,'↔',32,blue):''),s.stage===2?'data-move="eye"':'')
  }
 }
 if(s.ruler<0)art+=label(450,322,txt(objects[s.obj]),240,blue);
 const width=Math.min(820,len*p);
 if(s.ruler>=0&&len>max*10)art+=label(450,67,T('Thước quá ngắn','Ruler too short'),291,red);
 art+=group(s.stage<1?450-width/2:x,188,`<g class="dm-tool">${rect(-7,-52,width+14,104,8,'transparent')}${item(s.obj,width)}</g>`,s.stage===1?'data-move="offset"':'');
 return svg('0 0 900 406',art)+(s.stage>=2?strip(tip/div,div,max*10/div,10/div,'cm',10):'')
}
function weightArt(s,prev){
 const {max,div,over,value}=mass(s),ratio=over?0:value/max;
 const tray=s.items.map((j,i)=>group(450+(i-(s.items.length-1)/2)*102-50,s.bowl?6:22,
 `<g class="dm-tool">${rect(0,0,100,103,12,'transparent')}${good(j)}</g>`,`data-unload="${i}"`)).join('');
 let art=rect(108,129,684,22,10,'#416881')+rect(105,124,690,12,6,'#8cafc4')+tray;
 if(s.bowl)art+=path('M110 87H790L728 123H172Z','#71cbd7','#138588',3)+text(450,115,g(s.bowl),24);
 if(!s.items.length)art+=text(450,65,T('Kéo vật vào đây','Drop objects here'),31,blue);
 const move=(a,b)=>`style="--from:${a};--to:${b}"`;
 if(s.kind===0){
  art+=rect(336,151,228,70,16,'#0b747b')+rect(191,508,518,46,17,'#05566c')+rect(216,502,468,34,14,'#0c9299');
  art+=group(450,347,circle(0,0,195,'#117f90')+circle(0,0,182,'#d3eeef')+circle(0,0,174,'#fff')+
   seq(101,i=>{
    const a=(i*2.7-135)*Math.PI/180,t=Math.sin(a),u=-Math.cos(a),r=i%10===0?137:i%5===0?145:154;
    return line(t*r,u*r,t*165,u*165,ink,i%10===0?4:2)+(i%10?'':text(t*112,u*112+7,i*10,22))
   })+text(0,72,'g',29,green)+(!over?`<g class="dm-needle" ${move((prev*270-135)+'deg',(ratio*270-135)+'deg')}>${path('M-6 23L-4-124L0-159L4-124L6 23Z','#ea4934')}</g>`+circle(0,0,14,ink)+circle(0,0,7,'#fff'):''));
  art+=text(145,379,'0',28)+text(145,413,'g',24)+text(755,379,'1',28)+text(755,413,'kg',24)
 }else if(s.kind===1){
  const y=ratio*333;
  art+=rect(251,150,398,407,34,'#1b7e9d')+rect(273,163,354,378,19,'#fff')+rect(297,173,111,356,18,'#e2effa');
  art+=seq(51,i=>line(494,182+i*6.66,i%5?514:535,182+i*6.66,ink,i%5?2:3.6)+(i%5?'':text(572,190+i*6.66,i*5,23)))+text(693,356,'g',30,blue);
  if(!over)art+=line(352,173,352,177,'#5891b1',6)+`<g class="dm-spring" ${move(10+prev*333,10+y)}>${path('M352 0'+seq(22,i=>'L'+(i%2?388:316)+' '+(i+1)/23)+'L352 1','none','#397990',3).replace('<path','<path vector-effect="non-scaling-stroke"')}</g><g class="dm-drop" ${move(prev*333+'px',y+'px')}>${rect(309,173,97,16,7,'#3e80a8')+path('M376 177H450V169L491 182L450 195V187H376Z',red)}</g>`
 }else{
  art+=rect(233,149,434,63,18,'#4a7387')+rect(85,189,730,300,58,'#146579')+rect(87,179,726,284,51,'#3194a8')+rect(126,219,646,206,29,'#164765')+rect(137,229,624,185,22,'#d9f7e8')+text(450,349,over?'OL':g(value),85,'#124b48')+text(450,274,s.tare?'NET':'GROSS',24,green)+rect(155,491,85,17,6,ink)+rect(660,491,85,17,6,ink)
 }
 if(over)art+=label(450,350,T('Quá giới hạn đo','Over capacity'),327,red);
 return svg('0 0 900 566',art)+(!over&&s.kind<2?strip(value/div,div,max/div,s.kind===0?10:5,'g'):'')
}
const next=(id='next',title=T('Tiếp tục','Next'))=>button(id,title+' →','','dm-next');
const back=()=>button('back',T('Quay lại','Back'));
const entry=(title,v,unit)=>`<label class="dm-entry">${title}<span>${input(title,v,'?')} ${unit}</span></label>`;
function lenUI(s){
 const k=s.stage,q=length(s);
 if(!k)return shelf(objects,s.obj,false)+entry(T('Ước lượng chiều dài','Estimate length'),s.estimate,'cm')+
 `<b>${T('Chọn thước có độ chia tối đa ','Choose a ruler with divisions ≤ ')}${q.need} mm</b>
 <div class="dm-row dm-two">${rulers.map(([m,d],i)=>button('rule'+i,m+' cm · '+d+' mm',pressed(s.ruler===i))).join('')}</div>`+next();
 let html=`<div class="dm-row">${button('other',txt(objects[s.obj])+' ↺')}<b>${q.max} cm · ${q.div} mm</b></div>`;
 if(k===1)html+=hint('Kéo vật trên thước để đầu trái trùng vạch đã chọn.','Drag the object along the ruler to align its left end with the selected mark.')+
 `<div class="dm-row">${[0,1].map(i=>button('zero'+i,T('Vạch ','Mark ')+i+' cm',pressed(Boolean(i)===s.other)+' '+disabled(i&&q.max*10-q.len<10))).join('')}</div>`+range('offset',T('Vị trí vật','Object position'),s.offset,q.max*10-q.len);
 if(k===2)html+=hint('Kéo mắt đến ngay phía trên đầu phải của vật để nhìn vuông góc với thước.','Drag the eye directly above the right end. Look straight down at the ruler.')+range('eye',T('Vị trí mắt','Eye position'),s.eye,q.max*10);
 if(k===3)html+=hint('Nhìn phần phóng to. Đầu phải của vật ở vạch nào?','Look at the enlarged scale. Which mark is at the right end?')+entry(T('Vạch ở đầu phải','Right-hand mark'),s.read||'','cm');
 if(k===4)html+=hint('Lấy số chỉ ở đầu phải trừ số chỉ ở đầu trái. Ghi kết quả kèm đơn vị.','Subtract the left reading from the right reading. Include the unit.')+measureBox(s,false);
 return html+'<div class="dm-row">'+back()+(k<4?next():next('other',T('Đo vật khác','New object')))+'</div>'
}
function massUI(s){
 const q=mass(s);
 return `<div class="dm-row dm-three">${scales.map((o,i)=>button('scale'+i,txt(o),pressed(s.kind===i))).join('')}</div>
 <div class="dm-head"><b>${T('Vật cần cân','Objects')} · ${s.items.length}/6</b>${button('clear',T('Dỡ hết','Clear pan'),disabled(!s.items.length&&!s.bowl))}</div>`+shelf(goods,-1,true)+
 `<div class="dm-row dm-bowl"><label>${T('Bát','Bowl')} <select data-bowl>${[0,100,150,175,200].map(i=>`<option value="${i}" ${s.bowl===i?'selected':''}>${i?g(i):T('Không dùng','None')}</option>`).join('')}</select></label>${button('tare',s.tare?T('Hủy trừ bì','Undo tare'):T('Trừ bì','Tare'),pressed(s.tare)+' '+disabled(!s.bowl||q.over&&!s.tare))}</div>`+
 (q.over?hint('Cả vật và bát đã vượt giới hạn đo. Bớt vật hoặc chọn cân có giới hạn lớn hơn.','The pan load exceeds capacity, including the bowl. Remove an object or choose a higher capacity.'):measureBox(s,true))
}
function desk(root,store,weigh){
 const grid=root.closest('.expGrid'),panel=root.closest('.expPanel'),host=$('.knobs',grid),actions=$('.actions',host),record=$('[data-act=record]',actions);
 const ui=document.createElement('div'),msg=document.createElement('div');
 msg.className='dm-status';msg.setAttribute('role','status');ui.className='dm-ui';
 $$('button',actions).forEach(b=>{if(!['labReset','record'].includes(b.dataset.act))b.remove()});
 host.replaceChildren(ui,msg,actions);
 panel.classList.add('dm-lab','direct-lab');
 const s=store.desk??=(weigh?massDefault():lengthDefault());
 const board=$('#instruments',grid);
 let prior=0,drag=null,carry=null,ignore=0;
 const feedback=(a,b,ok=false)=>{msg.classList.toggle('dm-ok',ok);msg.innerHTML=dual([a,b])};
 const invalidate=()=>{s.done=false;s.answer='';msg.textContent='';record.disabled=true};
 $('#labWhy',panel).innerHTML=dual(weigh?[
 'Trước khi cân, ước lượng khối lượng và kiểm tra vạch 0 khi đĩa trống. Độ chia nhỏ nhất bằng hiệu hai số ghi liên tiếp chia cho số khoảng giữa chúng. Mô hình trừ riêng khối lượng bát rồi làm tròn đến vạch gần nhất. Bát vẫn tính vào tải của cân.',
 'Estimate the mass and check zero on an empty pan. Divide the difference between labelled marks by the number of spaces between them. This model subtracts the bowl before rounding to the nearest division. The bowl still counts towards capacity.']:[
 'Ước lượng giúp em chọn thước thích hợp. Đặt thước song song với vật, nhìn vuông góc để tránh đọc lệch vạch. Khi vạch 0 bị mờ, có thể dùng vạch khác rồi lấy hiệu hai số chỉ.',
 'Estimate to select a ruler. Align it with the object and look straight down to prevent parallax. If the zero mark is worn, start at a different mark and subtract the two readings.']);
 function draw(){
  let q=weigh?mass(s):length(s);
  root.innerHTML=(weigh?' <div class="dm-steps"><strong>'+txt(scales[s.kind])+' · '+(s.tare?T('Đã trừ bì','Tared'):T('Cả bì','Gross'))+'</strong></div>':steps(prompts,s.stage))+
   '<div class="dm-board">'+(weigh?weightArt(s,prior):lengthArt(s))+'</div>';
  if(weigh){
   prior=q.over?0:q.value/q.max;
   board.innerHTML=spec(g(q.max),g(q.div))
  }else board.innerHTML=s.ruler<0?hint('Chọn một vật và ước lượng trước khi đo.','Select an object and estimate before measuring.'):spec(q.max+' cm',q.div+' mm');
  record.disabled=!s.done
 }
 function render(){
  ui.innerHTML=weigh?massUI(s):lenUI(s);draw()
 }
 function check(){
  const v=parse(s.answer),q=weigh?mass(s):length(s);
  const answer=weigh?q.value/(s.unit==='kg'?1000:1):q.len/(s.unit==='cm'?10:1);
  if(!Number.isFinite(v)||Math.abs(v-answer)>1e-8){
   return weigh?feedback('Đọc lại số chỉ, kiểm tra độ chia và đơn vị.','Check the reading, the smallest division and the unit.'):feedback('Xem lại hai đầu của vật. 1 cm bằng 10 mm.','Check both ends. 1 cm equals 10 mm.')
  }
  s.done=true;record.disabled=false;
  const detail=weigh?g(q.value)+' = '+val(q.value/1000,'kg'):cm(q.tip)+' − '+cm(s.offset)+' = '+cm(q.len);
  feedback('Chính xác! '+detail+(weigh?'. Riêng vật nặng '+g(q.net):'')+'. Bấm Ghi kết quả để lưu.','Correct! '+detail+(weigh?'. Objects alone weigh '+g(q.net):'')+'. Select Record to save.',true)
 }
 function doAction(a){
  if(a==='check')return check();
  const ix=+a.slice(-1);
  if(weigh){
   if(a.startsWith('pick')){
    if(s.items.length===6)return feedback('Đĩa chứa tối đa 6 vật. Bấm vào một vật để dỡ ra.','Up to 6 objects fit. Click one to remove it.');
    s.items.push(ix)
   }else if(a.startsWith('scale')){s.kind=ix;prior=0}
   else if(a==='clear'){s.items=[];s.bowl=0;s.tare=false}
   else if(a==='tare')s.tare=!s.tare;
   else if(a.startsWith('remove'))s.items.splice(ix,1);
   else return;
  }else{
   const q=length(s);
   if(a.startsWith('pick')||a==='other')Object.assign(s,lengthDefault(a==='other'?s.obj:ix));
   else if(a.startsWith('rule'))s.ruler=ix;
   else if(a.startsWith('zero')){s.other=Boolean(ix);s.offset=Math.min(s.offset,q.max*10-q.len)}
   else if(a==='back'){s.stage--;s.read=''}
   else if(a==='next'){
    if(!s.stage){
     if(!(parse(s.estimate)>0))return feedback('Nhập chiều dài ước lượng theo cm.','Enter an estimate in cm.');
     if(s.ruler<0)return feedback('Chọn một thước để đo.','Choose a ruler.');
     if(q.len>q.max*10)return feedback('Vật dài hơn giới hạn đo. Hãy chọn thước dài hơn.','The object exceeds the range. Choose a longer ruler.');
     if(q.div>q.need)return feedback('Hãy chọn thước có vạch chia nhỏ hơn.','Select a finer scale.');
     s.offset=Math.min(20,q.max*10-q.len);
     if(q.max*10-q.len<10)s.other=false
    }
    if(s.stage===1&&s.offset!==q.target)return feedback('Căn đầu trái đúng vạch '+cm(q.target)+'.','Align the left end with '+cm(q.target)+'.');
    if(s.stage===2&&s.eye!==q.tip)return feedback('Di chuyển mắt để đường ngắm thẳng đứng.','Move the eye until the sight line is vertical.');
    if(s.stage===3&&parse(s.read||'')!==q.tip/10)return feedback('Đọc vạch đầu phải theo cm, chưa trừ vạch đầu trái.','Read the right mark in cm before subtracting.');
    s.stage++
   }else return
  }
  invalidate();render()
 }
 ui.onclick=e=>{const b=e.target.closest('[data-measure]');if(b&&(!b.hasAttribute('data-grab')||performance.now()>ignore))doAction(b.dataset.measure)};
 ui.oninput=e=>{
  const t=e.target,k=t.dataset.track;
  msg.textContent='';s.done=false;record.disabled=true;
  if(k){s[k]=+t.value;draw()}
  else if(t.tagName==='INPUT'){if(!weigh&&!s.stage)s.estimate=t.value;else if(!weigh&&s.stage===3)s.read=t.value;else s.answer=t.value}
 };
 ui.onchange=e=>{
  const t=e.target;if(t.tagName!=='SELECT')return;
  if(t.hasAttribute('data-bowl')){s.bowl=+t.value;s.tare=false;invalidate();render()}
  else{s.unit=t.value;s.done=false;record.disabled=true;msg.textContent=''}
 };
 ui.onkeydown=e=>{if(e.key==='Enter'&&e.target.type==='text'){e.preventDefault();doAction(weigh||s.stage===4?'check':'next')}};
 root.onclick=e=>{const b=e.target.closest('[data-unload]');if(b)doAction('remove'+b.dataset.unload)};
 root.onpointerdown=e=>{
  const k=e.target.closest('[data-move]')?.dataset.move;if(!k||e.button!==0)return;
  const q=length(s);drag={k,id:e.pointerId,x:e.clientX,v:s[k],p:900/($('.dm-board',root).clientWidth*q.p),max:q.max*10-(k==='eye'?0:q.len),target:k==='eye'?q.tip:q.target};
  e.preventDefault();root.setPointerCapture(e.pointerId);root.classList.add('dm-active')
 };
 root.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const {k,x,v,p,max,target}=drag,u=clamp(Math.round(v+(e.clientX-x)*p),0,max);
  s[k]=Math.abs(u-target)<=Math.ceil(p*9)?target:u;
  $('[data-track]',ui).value=s[k];msg.textContent='';draw()
 };
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=()=>{drag=null;root.classList.remove('dm-active')};
 ui.onpointerdown=e=>{
  const b=e.target.closest('[data-grab]');if(!b||e.button!==0||carry)return;
  carry={b,i:+b.dataset.grab,x:e.clientX,y:e.clientY,id:e.pointerId}
 };
 ui.onpointermove=e=>{
  if(!carry||e.pointerId!==carry.id)return;
  if(!carry.ghost&&Math.hypot(e.clientX-carry.x,e.clientY-carry.y)>5){
   ui.setPointerCapture(e.pointerId);
   const el=document.createElement('div');el.className='dm-ghost';el.innerHTML=svg('0 0 100 100',good(carry.i));
   grid.append(el);carry.ghost=el
  }
  if(carry.ghost){
   const r=root.getBoundingClientRect();
   carry.ghost.style.left=e.clientX+'px';carry.ghost.style.top=e.clientY+'px';
   carry.inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
   root.classList.toggle('dm-target',carry.inside)
  }
 };
 ui.onpointerup=ui.onpointercancel=ui.onlostpointercapture=e=>{
  if(!carry||e.pointerId!==carry.id)return;
  const c=carry;carry=null;
  if(c.ghost){ignore=performance.now()+130;c.ghost.remove();root.classList.remove('dm-target');if(c.inside&&e.type==='pointerup')doAction('pick'+c.i)}
 };
 render();
 return {grid,sample:()=>weigh?[s.kind,s.bowl,+s.tare,+(s.unit==='kg'),...s.items]:[s.obj,s.ruler,s.offset,parse(s.estimate),+(s.unit==='mm')]}
}
// Clock times are counted in seconds. Each instrument quantises its own display.
const watches=[['Đồng hồ kim','Seconds hand',1,60,60],['Bấm giây cơ','Mechanical',.2,30,60],['Bấm giây điện tử','Digital',.01,0,60]];
const events=[['Con lắc','Pendulum',1.5],['Ô tô','Car',null,[25,50,75,100],[5,10,15,20]],['Bóng lăn','Rolling ball',null,[4,8,12,16],[1,2,3,4]],['Thuyền buồm','Sailboat',null,[15,30,45,60],[3,5,6,10]],['Chạy bộ','Runner',null,[10,20,30,40],[2,4,5,8]],['Lò xo','Spring',1.2]];
const timeSteps=[['Ước lượng','Estimate'],['Chọn đồng hồ','Choose a timer'],['Đưa về 0','Reset to zero'],['Bấm giờ','Start and stop'],['Đọc và ghi','Read and record']];
const cyclic=i=>i===0||i===5;
// Each moving object has its own distance and speed choices, in metres and m/s.
function freshTime(obj=4){
 const [, , ,distances,speeds]=events[obj];
 return {obj,count:1,metres:distances?.[1]??0,speed:speeds?.[1]??0,kind:2,estimate:'',stage:0,elapsed:0,running:false,auto:true,quick:false,done:false,answer:'',trials:[],compare:null,help:false}
}
const seconds=t=>val(t,'s');
const duration=s=>{
 const e=events[s.obj];
 return cyclic(s.obj)?e[2]*s.count:(s.metres??e[3][1])/(s.speed??e[4][1])
};
const metres=d=>val(d,'m'),rate=v=>val(v,'m/s');
const formula=s=>cyclic(s.obj)?s.count+' × '+seconds(events[s.obj][2]):metres(s.metres)+' ÷ ('+rate(s.speed)+')';
const motionLabel=s=>cyclic(s.obj)?s.count+' '+T('dao động','cycles')+' · T = '+seconds(events[s.obj][2]):'AB = '+metres(s.metres)+' · v = '+rate(s.speed);
const estimate=s=>parse(s.estimate)>0?parse(s.estimate):0;
const displayed=(t,k)=>{
 const d=watches[k][2];
 return +(Math.round(t/d+1e-10)*d).toFixed(2)
};
const precise=(n,k)=>n.toFixed([0,1,2][k]).replace('.',T(',','.'));
function eventArt(obj,t,n,settings){
 const config=settings||{obj,count:n};
 const p=Math.min(1,t/duration(config))*(cyclic(obj)?n:1),x=78+347*p;
 const wave=Math.cos(2*Math.PI*p);
 let out=rect(4,6,491,403,28,'#e1f4ff','#c6e1f5');
 if(cyclic(obj)){
  out+=rect(117,64,266,16,8,ink)+circle(250,76,12,'#34778d');
  if(obj===0){
   const angle=-.62*wave,R=202,dx=R*Math.sin(.62),dy=R*Math.cos(.62);
   out+=`<g stroke-dasharray="7 8">${line(250,83,250,298,'#74a9cb',2)}${path(`M${250-dx} ${76+dy}A202 202 0 0 0 ${250+dx} ${76+dy}`,'none','#5587ad',4)}</g>`;
   out+=group(250,76,`<g transform="rotate(${-angle*180/Math.PI})">${line(0,0,0,R,ink,5)+circle(0,R,30,'#ffaa2e','#985626',4)+circle(-9,R-10,8,'#ffe8a1')+circle(0,0,9,'#5e90b1')}</g>`)
  }else{
   const h=141-52*wave;
   out+=path('M250 80'+seq(24,j=>'L'+(j%2?277:223)+' '+(80+h*(j+1)/25))+'L250 '+(80+h),'none','#266693',4)+rect(204,80+h,92,53,9,'#ee9539',ink,3)+rect(212,87+h,76,10,4,'#ffc766')
  }
  out+=label(250,367,Math.floor(p+1e-7)+' / '+n+' '+T('dao động','cycles'),278,green)
 }else{
  out+=circle(90,83,36,'#ffd46f')+path('M5 243Q67 152 204 195T494 164V317H5Z','#9edac9')+path('M5 212Q180 171 318 237T494 222V315H5Z','#5bbba6');
  out+=rect(5,280,489,128,26,obj===3?'#52b9df':obj===4?'#d28b5d':'#617d92');
  out+=`<g stroke-dasharray="21 19">${line(20,345,474,345,'#ffffffbd',5)}</g>`+line(78,243,78,329,'#ffef9a',6)+line(425,138,425,330,ink,5);
  out+=seq(12,i=>rect(425+(i%4)*14,132+Math.floor(i/4)*14,14,14,0,(i%2===Math.floor(i/4)%2)?ink:'#fff'));
  out+=text(78,389,'A',32,'#fff')+text(425,389,'B',32,'#fff');
  if(settings){
   const tag=rate(settings.speed);
   out+=rect(145,34,234,58,22,'#ffffffed','#b1d5ed')+text(265,73,tag,34,blue)+
    path('M96 377H407M112 365L96 377L112 389M391 365L407 377L391 389','none','#fff',4)+
    rect(173,352,156,50,18,'#113e63')+text(251,388,metres(settings.metres),33,'#fff')
  }
  let shape='';
  if(obj===1)shape=path('M-65-22V-50L-42-55L-22-87H26L44-57L65-43V-22Z','#f35f44','#aa4231',3)+path('M-31-55L-16-78H19L33-55Z','#d2f6ff')+rect(44,-46,18,10,3,'#ffe595')+[-37,38].map(h=>group(h,-20,circle(0,0,19,ink)+circle(0,0,10,'#b7d0df')+line(-8*Math.sin(x/19),-8*Math.cos(x/19),8*Math.sin(x/19),8*Math.cos(x/19),ink))).join('');
  if(obj===2)shape=group(0,-35,`<g transform="rotate(${(x-78)/35*180/Math.PI})">${circle(0,0,35,'#ff9e3d','#873f23',3)+path('M0-34V34M-34 0H34M-26-22Q0-7 26-22M-26 22Q0 7 26 22','none','#873f23',3)}</g>`);
  if(obj===3)shape=group(0,Math.sin(Math.min(t,duration(config))*4)*4,line(0,-135,0,-21,ink,5)+path('M-5-137L-58-45H-5Z','#fff')+path('M7-117L52-45H7Z','#ffbd34')+path('M-69-33H70L48-5H-47Z','#e75244')+path('M-72 0q17-8 35 0t35 0t35 0t35 0','none','#cdffff',5));
  if(obj===4){
   const a=Math.sin(13*Math.min(t,duration(config))*(config.speed||4)/4),y=-75-7*Math.abs(a);
   shape=group(0,y,[-1,1].map(sign=>{
    const z=a*sign;
    return path(`M-3 1L${10+22*z} 29L${35*z-6} ${-y}h14`,'none',sign===1?ink:'#345785',12)+path(`M9-36L${-22*z} -10l26-6`,'none','#b46d4f',10)
   }).join('')+path('M-5 0L8-39','none','#145cb8',26)+circle(15,-65,19,'#cf825d')+path('M-2-62Q10-96 34-69L42-71','none',ink,10))
  }
  out+=group(x,301,shape)+path(`M${x-9} 316h18l-9 13Z`,'#fff')
 }
 return out
}
function clockArt(kind,v){
 const [,,d,turn]=watches[kind];
 if(kind===2)return group(700,206,rect(-167,-110,334,236,40,'#105b77')+rect(-147,-90,294,190,24,'#112f4b')+rect(-131,-63,262,122,10,'#d3f8e2')+text(0,18,precise(v,2)+' s',49,'#104443')+text(0,87,'1/100 s',22,'#ddf5ff')+rect(-97,-128,67,18,5,'#008775')+rect(31,-128,67,18,5,'#dd6849'));
 const count=turn/d;
 const phi=2*Math.PI*v/turn;
 let face=rect(-31,-193,62,25,8,'#0b7586')+circle(0,0,181,kind?'#196182':'#697895')+circle(0,0,167,'#fff')+circle(0,0,158,'#f4faff','#d9ecfb');
 face+=seq(count,i=>{
  const rad=2*Math.PI*i/count,u=Math.sin(rad),w=-Math.cos(rad),r=i%5===0?132:145;
  return line(u*r,w*r,u*156,w*156,ink,i%5?2:4)+(i%(kind?25:5)===0?text(u*109,w*109+9,num(i*d),24):'')
 });
 face+=text(0,-52,'s',29,blue)+text(0,66,v>=60?'+60 s':kind&&v>=30?'+30 s':'',23,green);
 return group(700,206,face+line(-19*Math.sin(phi),19*Math.cos(phi),Math.sin(phi)*147,-Math.cos(phi)*147,'#df4036',5)+circle(0,0,12,ink)+circle(0,0,5,'#fff'))
}
function timingLog(r){
 if(r.length<6)return '';
 const [i,k,n,guess,a,v,...history]=r;
 // Original rows end in previous readings. New rows prefix a negative tag and the motion settings.
 const tagged=history[0]===-1,trials=tagged?history.slice(3):history;
 const detail=tagged?motionLabel({obj:i,count:n,metres:history[1],speed:history[2]}):'× '+n;
 return `<td>${txt(events[i])} · ${txt(watches[k])}<br>${detail}<br>${guess?T('Ước lượng','Estimate')+' · '+seconds(guess)+'<br>':''}${a?T('Tự dừng','Auto stop'):T('Tự bấm','Manual')}</td><td><b>${precise(v,k)} s</b> · ${T('ĐCNN','Resolution')} ${seconds(watches[k][2])}${cyclic(i)?'<br>T ≈ '+seconds(v/n):''}${trials.length?'<br>'+T('Trung bình','Mean')+' ≈ '+seconds((v+trials.reduce((x,y)=>x+y,0))/(trials.length+1)):''}</td>`
}
function timing(root,store){
 const grid=root.closest('.expGrid'),panel=root.closest('.expPanel'),host=$('.knobs',grid),actions=$('.actions',host),record=$('[data-act=record]',actions);
 const ui=document.createElement('div'),msg=document.createElement('div'),board=$('#instruments',grid);
 panel.classList.add('dm-lab','direct-lab','dm-timing');msg.className='dm-status';msg.setAttribute('role','status');ui.className='dm-ui';
 $$('button',actions).forEach(b=>{if(!['labReset','record'].includes(b.dataset.act))b.remove()});host.replaceChildren(ui,msg,actions);
 const s=store.desk??=freshTime();
 let raf=0,start=0,preview=false;
 const feedback=(a,b,ok=false)=>{msg.classList.toggle('dm-ok',ok);msg.innerHTML=dual([a,b])};
 const value=()=>displayed(s.elapsed,s.kind);
 const zoomMarks=v=>{
  const [,,d,turn]=watches[s.kind];
  if(!turn||!s.stage)return '';
  const wholeTurns=Math.floor(v/turn);
  return strip(Math.round((v%turn)/d),d,turn/d,5,'s')+(wholeTurns?'<div class="dm-turns">'+T('Cộng thêm ','Add ')+seconds(wholeTurns*turn)+T(' cho các vòng kim đã đi hết.',' for completed revolutions.')+'</div>':'')
 };
 const state=()=>s.stage===2?T('Đưa về 0','Reset to zero'):s.stage===4?T('Đã dừng','Stopped'):!s.running?T('Sẵn sàng','Ready'):s.elapsed>=duration(s)?T('Đã đến đích!','Finished!'):T('Đang đo','Timing');
 const mode=()=>`<div class="dm-row">${button('auto',T('Tự dừng','Auto stop'),pressed(s.auto)+disabled(s.running))}${button('manual',T('Tự bấm','Manual'),pressed(!s.auto)+disabled(s.running))}</div>`;
 const pad=()=>s.stage===2?button('reset',T('Về 0','Reset to 0')+' · RESET','','dm-next'):s.stage===3?(s.running?button('stop',T('Dừng','Stop')+' ■',disabled(s.auto),'dm-stop'):button('go','▶ '+T('Bắt đầu','Start'),'','dm-next')):'';
 const previewTitle=()=>preview?T('■ Dừng xem','■ Stop preview'):T('▷ Xem thử','▷ Preview');
 const routeOption=(code,title,values,format)=>`<label>${title}<select data-time="${code}" aria-label="${title}">${values.map(v=>`<option value="${v}" ${s[code]===v?'selected':''}>${format(v)}</option>`).join('')}</select></label>`;
 const cycleTitle=()=>T('Số dao động','Cycles');
 function settings(){
  const e=events[s.obj];
  const selections=cyclic(s.obj)?
   `<div class="tm-period"><div>${T('Một dao động','One cycle')}<b>${seconds(e[2])}</b></div><label>${cycleTitle()} <output>${s.count}</output>${range('count',cycleTitle(),s.count,20,1)}</label></div>`:
   routeOption('metres',T('Quãng đường A–B','Distance A–B'),e[3],metres)+routeOption('speed',T('Tốc độ','Speed'),e[4],rate);
  return `<div class="tm-settings">${selections}</div>`
 }
 function explain(){
  $('#labWhy',panel).innerHTML=dual(cyclic(s.obj)?
   ['Thời gian của nhiều dao động bằng thời gian một dao động nhân với số dao động. Để giảm ảnh hưởng của việc bấm chậm, em có thể đo 10 dao động rồi chia số chỉ cho 10.','Multiply the period by the number of cycles. To reduce the effect of reaction time, time ten cycles and divide the reading by ten.']:
   ['Vật chuyển động đều từ A đến B. Lấy quãng đường tính bằng mét chia cho tốc độ tính bằng mét mỗi giây để ước lượng thời gian theo giây. Nếu giữ nguyên quãng đường và tăng gấp đôi tốc độ, thời gian đi sẽ giảm một nửa.','The object moves at constant speed from A to B. Divide the distance in metres by the speed in metres per second to estimate the time in seconds. Doubling the speed halves the travel time for the same distance.'])
 }
 function draw(){
  const k=s.stage,d=watches[s.kind][2],v=k===2?displayed(3,s.kind):value();
  const progress=Math.min(1,s.elapsed/duration(s));
  const active=k===2||k===3&&(!s.running||!s.auto);
  const face=`<g class="dm-event">${eventArt(s.obj,s.elapsed,s.count,s)}</g><g class="dm-clock">${clockArt(s.kind,v)}</g>`;
  const cover=active?`<button type="button" class="dm-dial" aria-label="${T('Bấm mặt đồng hồ','Press clock face')}" data-measure="${k===2?'reset':s.running?'stop':'go'}"></button>`:'';
  const heading=s.quick?`<div class="dm-steps"><strong>${txt(events[s.obj])} · ${T('Đo nhanh','Quick timing')}</strong></div>`:steps(timeSteps,k);
  root.innerHTML=heading+`<div class="dm-board"><div class="dm-face">${svg('0 0 900 420',face)}${cover}</div><div class="dm-strip">${zoomMarks(v)}</div></div>`;
  board.classList.toggle('dm-finish',k===4&&s.elapsed>=duration(s));
  const progressLine=`<div class="dm-progress"><i style="width:${progress*100}%"></i></div>`;
  board.innerHTML=k===0?progressLine+settings()+`<div class="tm-preview"><b>${txt(events[s.obj])}</b>${button('preview',previewTitle())}</div>`:
   progressLine+`<div class="dm-head"><strong>${k===1?txt(events[s.obj]):motionLabel(s)} <span data-phase>${k===1?'':state()}</span></strong>${pad()}</div>`+(k>=2?spec('60 s',seconds(d)):'');
  if(k===1)board.innerHTML+=hint(s.kind===2?'Chữ số cuối ứng với một phần trăm giây.':'Đếm số khoảng giữa hai vạch ghi số trong dải phóng to.',s.kind===2?'The last digit represents hundredths of a second.':'Count the spaces between two numbered marks on the enlarged scale.');
  actions.hidden=k!==4;record.disabled=!s.done;
 }
 function estimateHelp(){
  const eq=formula(s),answer=num(+duration(s).toFixed(2));
  const clue=cyclic(s.obj)?T('Số dao động × thời gian một dao động','Cycles × period'):T('Thời gian ≈ Quãng đường ÷ Tốc độ','Time ≈ Distance ÷ Speed');
  return `<div class="tm-help"><div><span>${clue}</span><b>${eq} ${s.help?'≈ '+answer+' s':'≈ ? s'}</b></div>${button('hint',s.help?T('Ẩn','Hide'):T('Gợi ý','Hint'),pressed(s.help))}</div>`
 }
 function choose(){
  return `<div class="dm-shelf dm-events">${events.map((o,i)=>button('event'+i,svg('0 0 500 418',eventArt(i,0,1))+'<span>'+txt(o)+'</span>',pressed(s.obj===i))).join('')}</div>`+
   estimateHelp()+`<label class="dm-entry">${T('Em ước lượng','My estimate')}<span>${input(T('Ước lượng tổng thời gian','Estimated total time'),s.estimate,T('Tùy chọn','Optional'))} s</span></label>
   <div class="dm-row tm-paths">${button('quick','▶ '+T('Đo nhanh','Quick timing'),'','dm-next')}${button('next',T('Đo theo 5 bước','Guided practice')+' →')}</div>`
 }
 function instrument(){
  const options=watches.map((o,i)=>button('watch'+i,txt(o),pressed(i===s.kind))).join('');
  const divisions=watches.map((o,i)=>button('div'+i,seconds(o[2]))).join('');
  return `<b>${T('Chọn loại đồng hồ','Choose a timer')}</b><div class="dm-row dm-three">${options}</div>`+
   hint('Bấm vào độ chia nhỏ nhất của đồng hồ vừa chọn.','Tap the smallest division of the selected timer.')+
   `<div class="dm-row dm-three">${divisions}</div>${back()}`
 }
 function observe(){
  if(s.quick)return hint('Đồng hồ điện tử tự chạy và dừng khi chuyển động kết thúc.','The digital timer stops automatically when the motion ends.')+button('new',T('Đổi chuyển động','Change motion'));
  const how=s.auto?
   ['Bấm Bắt đầu. Đồng hồ sẽ tự dừng khi vật hoàn thành chuyển động.','Press Start. The timer stops automatically at the end of the motion.']:
   cyclic(s.obj)?['Bấm Bắt đầu. Khi đếm đủ '+s.count+' dao động, bấm Dừng.','Press Start. Stop after '+s.count+' full cycles.']:
    ['Bấm Bắt đầu. Khi mũi tên trắng đến B, bấm Dừng.','Press Start. Stop when the white arrow reaches B.'];
  return mode()+hint(...how)+(s.auto?'':hint('Có thể bấm vào mặt đồng hồ hoặc dùng phím cách.','You can click the clock face or press Space.'))+
   (s.running?button('abort',T('Hủy lần đo','Cancel trial')):back())
 }
 function result(){
  const v=value(),guess=estimate(s),detail=cyclic(s.obj)?' · T ≈ '+seconds(v/s.count):'';
  const summary=`<div class="tm-result"><span>${T('Thời gian đo được','Measured time')}</span><strong>${precise(v,s.kind)} s${detail}</strong>${guess?`<span>${T('Ước lượng','Estimate')} ${seconds(guess)} · ${T('Chênh lệch','Difference')} ${seconds(Math.abs(v-guess))}</span>`:''}</div>`;
  const read=s.quick?summary:hint('Đọc tổng thời gian trên đồng hồ. Số chỉ được làm tròn đến vạch gần nhất.','Read the total time. This model rounds to the nearest division.')+entry(T('Tổng thời gian','Total time'),s.answer,'s');
  return read+`<div class="dm-row">${s.quick?'':button('check',T('Kiểm tra','Check'),'','dm-next')}${button('retry',T('Đo lại','Repeat'))}${button('new',T('Đổi vật','Change object'))}</div>`+(s.quick?button('guide',T('Thực hành với 5 bước','Try guided practice')+' →'):'')
 }
 function render(){
  draw();explain();
  let html=[choose,instrument,()=>hint('Bấm Về 0 hoặc bấm vào mặt đồng hồ để xóa số chỉ cũ.','Press Reset to 0 or click the clock face to clear the previous reading.')+back(),observe,result][s.stage]();
  if(s.trials.length)html+='<div class="dm-prior">'+T('Lần trước','Previous')+' · '+s.trials.map(seconds).join(' / ')+'</div>';
  if(s.compare)html+='<div class="dm-prior">'+(s.compare[0]?T('Tự dừng','Auto stop'):T('Tự bấm','Manual'))+' · '+seconds(s.compare[1])+'</div>';
  ui.innerHTML=html;
  if(s.stage===4&&s.done&&!s.quick)correct()
 }
 function cancel(){cancelAnimationFrame(raf);s.running=false;preview=false;raf=0}
 function showStage(){
  const scene=$('.stage',grid),r=scene.getBoundingClientRect();
  if(r.top<0||r.bottom>innerHeight)scene.scrollIntoView({block:'center',behavior:'instant'})
 }
 function finish(t){
  cancel();s.elapsed=Math.min(t,60);s.stage=4;s.done=s.quick;render();
  if(t+.000001<duration(s))feedback('Em đã dừng sớm. Bấm Đo lại hoặc chọn Tự dừng để xem trọn chuyển động.','You stopped early. Repeat or use Auto stop to see the whole motion.')
 }
 function correct(){
  const v=value(),end=duration(s),guess=estimate(s);
  const result=precise(v,s.kind)+' s'+(cyclic(s.obj)?' · T ≈ '+seconds(v/s.count):''),avg=seconds((v+s.trials.reduce((a,b)=>a+b,0))/(s.trials.length+1));
  feedback('Đọc đúng! '+result+'. Thời gian mô phỏng là '+seconds(end)+'. Chênh lệch '+seconds(Math.abs(v-end))+'.'+(guess?' Em ước lượng '+seconds(guess)+', lệch số đo '+seconds(Math.abs(v-guess))+'.':'')+(s.trials.length?' Trung bình các lần đo ≈ '+avg+'.':''),'Correct! '+result+'. Simulated duration is '+seconds(end)+'. Difference '+seconds(Math.abs(v-end))+'.'+(guess?' Your estimate was '+seconds(guess)+', differing from the reading by '+seconds(Math.abs(v-guess))+'.':'')+(s.trials.length?' Mean ≈ '+avg+'.':''),true)
 }
 function frame(t){
  $('.dm-event',root).innerHTML=eventArt(s.obj,t,s.count,s);
  $('.dm-progress i',board).style.width=Math.min(100,t/duration(s))+'%'
 }
 function endPreview(){
  cancel();frame(0);
  const b=$('[data-measure=preview]',board);
  if(b)b.textContent=previewTitle()
 }
 function tick(now){
  if(!root.isConnected||(!preview&&!s.running))return;
  const t=Math.max(0,(now-start)/1000),end=duration(s);
  if(preview){
   if(t>=end){frame(end);preview=false;$('[data-measure=preview]',board).textContent=T('▷ Xem lại','▷ Replay');return}
   frame(t)
  }else{
   if(s.auto&&t>=end){finish(end);return}
   if(t>=60){finish(60);return}
   if(t-s.elapsed>=.018){
    const before=value();s.elapsed=t;frame(t);
    if(before!==value()){
     $('.dm-clock',root).innerHTML=clockArt(s.kind,value());
     $('.dm-strip',root).innerHTML=zoomMarks(value())
    }
    $('[data-phase]',board).textContent=state();
    if(t>=end)board.classList.add('dm-finish')
   }
  }
  raf=requestAnimationFrame(tick)
 }
 function begin(quick){
  cancel();
  if(quick){s.auto=true;s.kind=2}
  s.quick=quick;s.stage=3;s.elapsed=0;s.done=false;s.answer='';s.running=true;render();
  if(!s.auto)$('[data-measure=stop]',board).focus({preventScroll:true});
  showStage();start=performance.now();raf=requestAnimationFrame(tick)
 }
 function setup(){
  const {obj,count,metres,speed,estimate,kind}=s;
  cancel();Object.assign(s,freshTime(obj),{count,metres,speed,estimate,kind})
 }
 function doAction(a){
  const i=+a.slice(-1);
  msg.textContent='';
  if(a==='preview'){
   if(preview){endPreview();return}
   preview=true;frame(0);$('[data-measure=preview]',board).textContent=previewTitle();
   start=performance.now();raf=requestAnimationFrame(tick);return
  }
  if(a==='hint'){
   s.help=!s.help;$('.tm-help',ui).outerHTML=estimateHelp();return
  }
  if(preview)endPreview();
  if(a.startsWith('event')){
   if(s.obj===i)return;
   Object.assign(s,freshTime(i))
  }else if(a.startsWith('watch'))s.kind=i;
  else if(a==='quick'){
   if(s.estimate.trim()&&!estimate(s))return feedback('Nhập số giây lớn hơn 0 hoặc để trống để đo ngay.','Enter a positive estimate or leave it blank to start.');
   begin(true);return
  }
  else if(a==='next'||a==='guide'){
   if(s.estimate.trim()&&!estimate(s))return feedback('Nhập số giây lớn hơn 0 hoặc để trống để thực hành.','Enter a positive number of seconds or leave the estimate blank.');
   setup();s.stage=1
  }else if(a.startsWith('div')){
   if(i!==s.kind)return feedback('Hãy thử lại. Chia hiệu hai số ghi trên đồng hồ cho số khoảng giữa chúng. Với đồng hồ điện tử, xem chữ số cuối.','Try again. Divide the difference between two numbered marks by the number of spaces. On a digital timer, look at the last digit.');
   s.stage=2
  }else if(a==='back'){s.stage--;s.trials=[];s.compare=null}
  else if(a==='reset'){s.stage=3;s.elapsed=0}
  else if(a==='auto'||a==='manual'){
   if(s.auto!==(a==='auto')){
    if(s.trials.length)s.compare=[s.auto,s.trials.at(-1)];
    s.auto=a==='auto';s.trials=[]
   }
  }else if(a==='go'&&!s.running&&s.stage===3){begin(false);return}
  else if(a==='stop'&&s.running&&!s.auto){finish((performance.now()-start)/1000);return}
  else if(a==='abort'||a==='retry'){
   if(s.done&&s.elapsed+.000001>=duration(s))s.trials=[...s.trials,value()].slice(-4);
   if(s.quick){begin(true);return}
   cancel();s.stage=2;s.elapsed=0;s.done=false;s.answer=''
  }else if(a==='new')setup();
  else if(a==='check'){
   if(Math.abs(parse(s.answer)-value())>1e-8||!Number.isFinite(parse(s.answer)))return feedback('Xem lại kim, vạch chia hoặc chữ số cuối trên màn hình. Nhập tổng thời gian theo giây.','Check the hand, marks or last digit. Enter the total time in seconds.');
   if(s.elapsed+.000001<duration(s))return feedback('Em đã đọc đúng nhưng bấm dừng quá sớm. Hãy đo lại đến khi vật hoàn thành chuyển động.','Correct reading, but you stopped too early. Repeat the entire motion.');
   s.done=true;record.disabled=false;correct();return
  }else return;
  render();
  if(a==='reset')$('[data-measure=go]',board).focus({preventScroll:true});
  if(['div0','div1','div2','next','guide','new','retry','reset'].includes(a))showStage()
 }
 function updateMotion(){
  cancel();s.estimate='';s.help=false;msg.textContent='';
  const inp=$('input[type=text]',ui);if(inp)inp.value='';
  $('.tm-help',ui).outerHTML=estimateHelp();
  frame(0);$('[data-measure=preview]',board).textContent=previewTitle()
 }
 grid.addEventListener('click',e=>{const b=e.target.closest('[data-measure]');if(b)doAction(b.dataset.measure)});
 board.onchange=e=>{
  const key=e.target.dataset.time;
  if(key==='metres'||key==='speed'){s[key]=+e.target.value;updateMotion()}
 };
 board.oninput=e=>{if(e.target.dataset.track==='count'){s.count=+e.target.value;$('output',board).textContent=s.count;updateMotion()}};
 ui.oninput=e=>{
  const t=e.target;msg.textContent='';
  if(!s.stage)s.estimate=t.value;
  else{s.answer=t.value;s.done=false;record.disabled=true}
 };
 ui.onkeydown=e=>{if(e.key==='Enter'&&e.target.type==='text'){e.preventDefault();doAction(s.stage===4?'check':'next')}};
 const hotkey=e=>{
  if(!root.isConnected){document.removeEventListener('keydown',hotkey);return}
  if(e.code!=='Space'||e.repeat||s.stage!==3||e.target.matches('input,select,textarea')||($('dialog[open]')&&!root.closest('dialog')))return;
  if(e.target.matches('button')&&!board.contains(e.target))return;
  e.preventDefault();if(!s.running||!s.auto)doAction(s.running?'stop':'go')
 };
 if(timing.hotkey)document.removeEventListener('keydown',timing.hotkey);
 timing.hotkey=hotkey;document.addEventListener('keydown',hotkey);
 if(s.running){s.running=false;s.elapsed=0;if(s.quick)setup()}
 render();
 return {grid,cancel,sample:()=>[s.obj,s.kind,s.count,estimate(s),+s.auto,value(),-1,s.metres,s.speed,...s.trials]}
}

function attach(id,title,task){
 const lab=labs[id],weigh=id==='6-6',time=id==='6-7';
 lab.title=title;lab.task=task;
 lab.interactive={
  mount(s){const root=$('#lab');root.measure??=time?timing(root,s):desk(root,s,weigh)},
  sample(s){return $('#lab')?.measure?.sample()??s.values},
  log(vs){return time?timingLog(vs):logRows(vs,weigh)},
  action(a,v,el,s){
   const current=$('#lab')?.measure;
   if(a==='labReset'){current?.cancel?.();delete s.desk}
   if(a==='labBig'&&current){
    const grid=current.grid,hook=document.createComment('measurement');grid.before(hook);
    modal('<h2>'+txt(title)+'</h2>','zoom direct-lab dm-lab'+(time?' dm-timing':''));
    const d=$('#modal');d.append(grid);
    d.addEventListener('close',()=>{if(hook.isConnected)hook.replaceWith(grid);else grid.remove()},{once:true});return true
   }
   return false
  }
 }
}
attach('6-5',['Đo chiều dài trong 5 bước','Measure length in five steps'],['Chọn vật và thước. Kéo vật, đặt mắt rồi tự đọc kết quả. Thử đo lại từ vạch 1 cm.','Pick an object and ruler. Drag the object, position your eye, then read the scale. Try again from the 1 cm mark.']);
attach('6-6',['Thực hành cân và trừ bì','Weighing and taring'],['Kéo hoặc bấm để đặt các vật lên cân. Bấm vật trên đĩa để lấy ra. Thử đổi cân và trừ bì rồi đọc số chỉ.','Drag or tap objects to load the pan. Tap a weighed object to remove it. Switch scales, tare the bowl and read the display.']);
attach('6-7',['Đo thời gian chuyển động','Timing moving objects'],['Chọn chuyển động rồi bấm Đo nhanh để xem đồng hồ tự dừng. Chọn Đo theo 5 bước để tự thực hành.','Choose a motion, then use Quick timing for an automatic run or Guided practice for five steps.']);
})();
