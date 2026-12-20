// KHTN 9, lesson 16. Energy per trial is independent of the illustrative clock.
(()=>{
'use strict';
const ID='9-16',lab=labs[ID],L=2400,step=240;
const SEA=318,COAST=481,RIDGE=654,XMAX=720,Y0=254,Y1=82;
const places=[['Trên biển','Sea'],['Ven bờ','Coast'],['Trên núi','Hills']];
const rainStates=[['Không','Off'],['Có','On']];
const limit=(x,a,b)=>Math.min(b,Math.max(a,x)),part=x=>x-Math.floor(x);
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const atSun=e=>Y0-(Y0-Y1)*e/L;
const energyAt=y=>limit(Math.round((Y0-y)*L/((Y0-Y1)*step))*step,0,L);
const rainX=(x,offset)=>{
 const sea=limit((420-x)/100,0,1);
 return x+offset*(1-.28*sea)+15*sea
};
const rainOffset=i=>(i*73+20)%187-93;
const locationOf=x=>rainX(x,93)<419?0:rainX(x,-93)<419?1:2;
const placeX=i=>[SEA,COAST,RIDGE][i]??RIDGE;
const mass=e=>e/L;
const kg=e=>num(mass(e))+' kg';
const kilo=e=>num(e)+' kJ';
const title=['Nắng và vòng tuần hoàn nước','Sunlight and the water cycle'];
const job=[
 'Kéo Mặt Trời lên xuống để đổi năng lượng. Kéo mây sang hai bên để chọn nơi mưa rơi. Bấm vào mây để bật hoặc tắt mưa.',
 'Drag the Sun up or down to change the energy. Drag the cloud sideways to choose where it rains. Click the cloud to turn rain on or off.'
];
const notes=[
 'Mặt Trời cung cấp năng lượng làm nước bay hơi. Không khí ẩm đi lên, lạnh đi và hơi nước ngưng tụ thành các giọt nhỏ tạo mây. Khi các giọt đủ lớn, chúng rơi xuống thành mưa. Trọng lực làm nước chảy từ cao xuống thấp.',
 'Sunlight supplies energy for evaporation. As moist air rises and cools, water vapour condenses into tiny droplets that form clouds. When the drops grow large enough, they fall as rain. Gravity pulls water downhill.'
];
const modelNote=[
 'Mô hình lấy gần đúng 2.400 kJ để làm bay hơi 1 kg nước. Khối lượng tính cho một lần thử. Mũi tên biểu diễn hơi nước vô hình. Lượng mưa thực tế còn phụ thuộc vào điều kiện khí quyển.',
 'The model uses approximately 2,400 kJ to evaporate 1 kg of water per trial. Arrows represent invisible water vapour. Actual rainfall also depends on atmospheric conditions.'
];
// The same ridge profile is used to draw land, end each raindrop and start runoff.
const shore=[[419,347],[466,311],[501,282],[527,290],[568,259],[610,237],[654,209],[699,233],[736,252],[768,276],[819,253],[863,221],[900,219]];
const coastPath=shore.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('');
function surface(x){
 if(x<419)return 347;
 for(let i=1;i<shore.length;i++){
  const [a,b]=shore[i-1],[c,d]=shore[i];
  if(x<=c)return b+(d-b)*(x-a)/(c-a)
 }
 return 219
}
const brook='M654 219 Q654 243 619 259 T628 285 C674 303 583 314 575 325 Q562 344 615 352 C694 368 643 395 558 404 Q477 413 437 448';
const lower='Q562 344 615 352 C694 368 643 395 558 404 Q477 413 437 448';
const mouth='Q477 413 437 448';
function course(x){
 const y=surface(x)+2;
 if(x<419)return '';
 if(x<487)return `M${x} ${y} Q${x+12} ${y+38} 433 399 T391 442`;
 if(x<556)return `M${x} ${y} Q${x+12} 326 552 354 T558 404 `+mouth;
 if(x<602||x>704)return `M${x} ${y} Q${x} ${y+39} ${(x+575)/2} 303 T575 325 `+lower;
 return `M${x} ${y} Q${x+2} ${y+15} 619 259 `+brook.slice(brook.indexOf('T628'))
}
const vapour=(x,n=1)=>{
 const start=147+n*(33+31*limit((x-SEA)/213,0,1)),top=282-n*23;
 return `M${start} ${375+n%2*13}C${start-29} 312 ${start+44} 315 ${start+18} ${top} S${start+61} 133 ${x-88+n*17} ${107+n*10}`
};
const waves='M-40 387q25 -8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0';
let uid=0;
function defs(){
 return `<defs>
 <linearGradient id="@air" x2="0" y2="1"><stop stop-color="#72c9ff"/><stop offset=".64" stop-color="#e4f8ff"/><stop offset="1" stop-color="#fff8da"/></linearGradient>
 <linearGradient id="@sea" x2=".16" y2="1"><stop stop-color="#59dfeb"/><stop offset=".55" stop-color="#19b6d4"/><stop offset="1" stop-color="#087bbd"/></linearGradient>
 <linearGradient id="@land" x2=".12" y2="1"><stop stop-color="#bcde69"/><stop offset=".6" stop-color="#56b269"/><stop offset="1" stop-color="#24916b"/></linearGradient>
 <linearGradient id="@grass" x2="0" y2="1"><stop stop-color="#c3e66f"/><stop offset="1" stop-color="#79c253"/></linearGradient>
 <linearGradient id="@water" x2="0" y2="1"><stop stop-color="#93e7fa"/><stop offset=".56" stop-color="#28bacd"/><stop offset="1" stop-color="#0d93bb"/></linearGradient>
 <linearGradient id="@cloud" x2=".18" y2="1"><stop stop-color="white"/><stop offset=".47" stop-color="#f7fdff"/><stop offset="1" stop-color="#c1dfef"/></linearGradient>
 <linearGradient id="@wet" x2=".1" y2="1"><stop stop-color="#98c5e5" stop-opacity="0"/><stop offset="1" stop-color="#598abc"/></linearGradient>
 <radialGradient id="@sun" cx=".34" cy=".22" r=".83"><stop stop-color="#fff892"/><stop offset=".53" stop-color="#ffde41"/><stop offset="1" stop-color="#ff9e21"/></radialGradient>
 <radialGradient id="@glow"><stop stop-color="#fff68f" stop-opacity=".95"/><stop offset=".52" stop-color="#fff699" stop-opacity=".43"/><stop offset="1" stop-color="#fffbd8" stop-opacity="0"/></radialGradient>
 <linearGradient id="@light" x2=".2" y2="1"><stop stop-color="#ffeb81" stop-opacity=".8"/><stop offset="1" stop-color="#fff5b9" stop-opacity=".04"/></linearGradient>
 <linearGradient id="@steam" x2="0" y2="1"><stop stop-color="#1074ce"/><stop offset="1" stop-color="#00a9c7"/></linearGradient>
 <g id="@pine"><path d="M-2 0V-22h5V1Z" fill="#704e3b"/><path d="M0-74L-15-44H-9L-21-25H-13L-25-7H23L12-25H20L9-44H15Z" fill="currentColor"/><path d="M0-74L-15-44H-9L-21-25H-13L-25-7H-6L5-27H0L6-46H2Z" fill="#cff298" opacity=".26"/></g>
 <g id="@tree"><path d="M-2 0V-28H3V0Z" fill="#735436"/><circle cy="-35" r="23" fill="currentColor"/><circle cx="12" cy="-31" r="16" fill="currentColor"/><circle cx="-7" cy="-41" r="15" fill="#bce276" opacity=".47"/></g>
 <g id="@bird"><path d="M-12 0Q-6-3 0 5Q5-3 13-2" stroke="#285c7b" stroke-width="3.1" stroke-linecap="round" fill="none"/></g>
 <path id="@cloudBody" d="M-89 41C-139 41-149-27-97-36Q-87-39-77-35C-64-89 9-93 31-47Q66-61 88-23C148-24 151 39 100 41Z"/>
 <path id="@sprig" d="M0 0l-5-7M0 0l1-10M0 0l7-6" stroke="#498a4e" stroke-width="2.9" stroke-linecap="round" fill="none"/>
 </defs>`
}
function scenery(e,live){
 const forest=(pts,id='pine')=>pts.map(([x,y,s,c])=>`<use href="#@${id}" transform="translate(${x} ${y}) scale(${s})" color="${c}"/>`).join('');
 return `<rect width="900" height="530" fill="url(#@air)"/>
 <path d="M0 176Q30 134 77 147T153 139Q185 135 203 169Q239 166 249 176M659 68Q704 59 722 61Q767 22 820 47Q876 27 900 35V70" fill="#fff" opacity=".32"/>
 <path d="M36 290q25-13 57-8q14-29 48-24q27 5 31 19q32-6 44 13M390 233q26-19 43-14q38-50 76-6q23-7 39 14" fill="#fff" opacity=".57"/>
 <g data-w="birds"><use href="#@bird" transform="translate(398 211) scale(.7)"/><use href="#@bird" transform="translate(430 192) scale(.85)"/><use href="#@bird" transform="translate(452 208) scale(.47)"/></g>
 <rect data-w="shade" width="900" height="530" fill="#4775a8" opacity="0"/>
 <g data-w="sunlight">${solar(e,live)}</g>
 <path d="M0 304C28 313 41 281 64 296Q102 328 149 330L208 352H0Z" fill="#80c4c6"/>
 <path d="M0 296L23 311L42 315L55 325L110 350H0Z" fill="#4ea4aa"/>
 <path d="M290 350Q314 341 321 324Q344 321 351 310Q382 287 405 299L456 318L440 352Z" fill="#9bcfcb"/>
 <path d="M334 349L376 325L409 320L430 308L467 311V352Z" fill="#5babaa"/>
 <path d="M0 347H900V530H0Z" fill="url(#@sea)"/>
 <path d="M0 348H458" stroke="#bff9f1" stroke-width="3"/>
 <path d="M0 426Q162 405 283 452T635 434V530H0Z" fill="#0c92c7" opacity=".24"/>
 <g data-w="glitter" fill="#fff5b9" opacity=".76">${range(16,i=>`<rect x="${86+(i*31%78)-i*1.22}" y="${350+i*4.1}" width="${12+i*1.45}" height="3.4" rx="2"/>`)}</g>
 <g data-w="wave" stroke="white" fill="none" stroke-linecap="round">${range(28,i=>`<path d="M${(i*79)%505-26} ${359+(i*63%165)}q${8+i%9} -4 ${17+(i%6)*4} 0" stroke-width="${2+i%3}" opacity="${.29+i%4*.095}"/>`)}
 <path d="${waves}" stroke-width="2" opacity=".35"/></g>
 <g data-w="boat" transform="translate(96 429)">
 <ellipse cy="6" rx="48" ry="5" fill="#147fac" opacity=".42"/>
 <path d="M-40-11H41L29 3H-29Z" fill="#205785"/><path d="M-39-10H40" stroke="#ffe6ac" stroke-width="4"/>
 <path d="M0-12V-79" stroke="#18557e" stroke-width="3"/><path d="M-4-74V-17H-37Z" fill="#ffffef"/>
 <path d="M4-64L35-18H4Z" fill="#ff8659"/><path d="M4-39L24-34L29-26L4-32Z" fill="#ffd574"/>
 <path d="M-43 4q15 4 31 0t32 0t34 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>
 <path d="M422 347Q435 384 411 389C355 410 318 429 363 444L417 456Q506 479 484 500Q436 521 432 530H900V337Z" fill="#7eead8"/>
 <path d="M430 335C471 398 299 397 376 439C402 450 552 477 491 505L450 530H900V335Z" fill="#ffde92" stroke="#fff7d8" stroke-width="4"/>
 <path d="${coastPath}V530H468C578 481 447 449 391 435C316 412 480 390 419 347Z" fill="url(#@land)"/>
 <path d="M419 347L466 311L501 282L527 290L568 259L610 237L654 209L602 274L553 300L526 332L485 323Z" fill="#a3d669"/>
 <path d="M654 209L699 233L736 252L768 276L819 253L863 221L900 219V348L730 351L670 280L633 248Z" fill="#348e79"/>
 <path d="M655 209L690 267L729 288L768 276L736 252L699 233Z" fill="#73bd6e"/>
 <path d="M768 276L819 253L863 221L839 260L778 301Z" fill="#84c879"/>
 <path d="M433 362Q534 282 621 301Q675 332 760 293T900 297V373Z" fill="#5ab767"/>
 ${forest([[472,340,.48,'#187768'],[493,330,.71,'#298360'],[507,326,.44,'#197456'],[540,313,.31,'#208263'],[558,310,.45,'#227957'],[684,299,.65,'#1c785a'],[701,293,.39,'#246858'],[804,308,.57,'#287552'],[822,312,.68,'#1b7b5d'],[842,314,.51,'#2a8861'],[874,305,.82,'#126658']])}
 <path d="M426 355Q515 316 590 326Q644 331 717 316Q812 284 900 320V530H516Q548 473 417 437Q351 425 436 388Z" fill="url(#@grass)"/>
 <path d="M406 414Q455 345 570 347Q653 356 726 331Q821 305 900 344" fill="none" stroke="#ddf18c" stroke-width="6" opacity=".75"/>
 <path d="M554 432Q686 420 769 367T900 344V530H469Q584 488 427 439Z" fill="#56ae60"/>
 <path d="M785 381Q815 346 900 359V530H526L625 462Z" fill="#328962"/>
 <g transform="translate(755 325)">
 <ellipse cx="10" cy="3" rx="64" ry="8" fill="#56893b" opacity=".46"/>
 <rect x="-30" y="-29" width="63" height="31" fill="#ffe6ab"/>
 <path d="M-36-29L-16-50L5-29V2H-36Z" fill="#fffae7"/>
 <path d="M-16-51H20L43-28H3Z" fill="#e97246"/><path d="M-41-26L-16-51L6-27" stroke="#a9412c" stroke-width="6" stroke-linejoin="round" fill="none"/>
 <path d="M-23 2V-20H-11V2M14-19H25V-9H14Z" fill="#28616c"/>
 </g>
 ${forest([[805,330,.99,'#318644'],[832,338,.74,'#429c50'],[697,340,.71,'#39894b'],[487,376,.71,'#328747'],[461,386,.48,'#288457']],'tree')}
 <path d="M654 219Q654 243 619 259T628 285C674 303 583 314 575 325Q562 344 615 352C694 368 643 395 558 404Q477 413 437 448" fill="none" stroke="#2a8587" stroke-linecap="round" stroke-width="13"/>
 <path d="M654 219Q654 243 619 259T628 285C674 303 583 314 575 325Q562 344 615 352C694 368 643 395 558 404Q477 413 437 448" fill="none" stroke="#aaf2ee" stroke-linecap="round" stroke-width="9"/>
 <path d="M628 285C672 302 580 307 568 324Q547 349 612 362C681 375 604 389 552 393Q461 401 383 432C406 448 447 450 484 460Q507 426 572 417C709 396 669 351 622 347Q548 335 614 318Q688 300 628 285Z" fill="url(#@water)"/>
 <path data-w="river" d="${brook}" stroke="white" stroke-width="4" stroke-dasharray="9 20 16 37" fill="none" stroke-linecap="round"/>
 <path d="M324 437Q355 426 376 436T414 445M349 455q12-4 31-1t34 2" fill="none" stroke="#c9fcff" stroke-width="3.4" stroke-linecap="round"/>
 ${forest([[835,423,1.25,'#126659'],[868,414,1.52,'#11594c'],[895,431,.99,'#197850'],[810,430,.85,'#197950'],[555,490,.77,'#197350'],[511,491,.58,'#237850']])}
 <path d="M475 530Q593 447 676 480Q781 492 900 412V530Z" fill="#277b59"/>
 <path d="M0 530V509Q74 487 120 524L220 530Z" fill="#48ad6a"/>
 ${range(13,i=>`<use href="#@sprig" transform="translate(${472+i*31} ${388+(i*83%119)}) scale(${.54+(i%4)*.18})" opacity=".57"/>`)}
`
}
const drop='M0-12C-2-7-9-2-9 4A9 9 0 1 0 9 4C9-2 2-7 0-12Z';
function solar(e,live){
 const y=atSun(e),a=e/L;
 return `<g opacity="${a}">
 <circle cx="118" cy="${y}" r="183" fill="url(#@glow)"/>
 <path d="M103 ${y}L52 355H122L132 ${y}M125 ${y}L151 357H252L138 ${y}M130 ${y}L288 356H347L140 ${y}" fill="url(#@light)" opacity=".53"/>
 </g>
 ${live?`<path d="M35 82V254" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".92"/>
 <path d="M35 ${y}V254" stroke="#fa9c08" stroke-width="8" stroke-linecap="round"/>
 ${range(11,i=>`<path d="M20 ${82+17.2*i}h${i%5?4:8}" stroke="#316991" stroke-width="2.5" stroke-linecap="round"/>`)}
 <circle cx="35" cy="${y}" r="11" fill="#ffb11c" stroke="#fff" stroke-width="4"/>`:''}
 <g transform="translate(118 ${y})">
 <g data-w="rays" stroke="#ffb217" stroke-width="6" stroke-linecap="round" opacity="${.12+.88*a}">${range(14,i=>`<path d="M0-50V-${54+a*12}" transform="rotate(${360*i/14})"/>`)}</g>
 <circle r="43" fill="${e?'url(#@sun)':'#dde9ed'}" stroke="#fff8cc" stroke-width="4"/>
 <path d="M-28-14q8-16 25-17" fill="none" stroke="#fffcbd" stroke-width="5" stroke-linecap="round"/>
 ${live?`<path d="M-10-1l10-10L10-1M-10 8l10 10L10 8" stroke="#a3550d" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`:''}
 </g>`
}
function rainCloud(e,wet,live){
 return `<use href="#@cloudBody" fill="url(#@cloud)" stroke="white" stroke-width="4"/>
 <use href="#@cloudBody" fill="url(#@wet)" opacity="${wet?.36+.45*e/L:0}"/>
 <path d="M-125 9Q-87 30-59 18Q-16 37 21 12Q54 29 86 11Q104 24 127 10Q121 41 93 41H-91Q-119 41-125 9Z" fill="#659ac1" opacity=".22"/>
 <path d="M-72-39Q-41-93 10-59Q-27-61-49-30Q-61-40-72-39" fill="white"/>
 ${live?`<path d="M-100 -11l-12 11 12 11M100-11l12 11-12 11" stroke="#296895" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`:''}
 <text class="wc-cloud-title" fill="#144870" font-size="${lang?23:27}" font-weight="740" x="0" y="8" text-anchor="middle">${e?T('Ngưng tụ','Condensation'):T('Mây','Cloud')}</text>`
}
function tag(x,y,label,w,color){
 return `<g transform="translate(${x} ${y})"><g class="wc-chip"><rect x="${-w/2}" y="-23" width="${w}" height="46" rx="22" fill="white" fill-opacity=".94" stroke="${color}" stroke-opacity=".18" stroke-width="2"/><text font-size="26" font-weight="710" x="0" y="9" text-anchor="middle" fill="${color}">${label}</text></g></g>`
}
function cloudsToSea(e,x,wet,live=true){
 const count=e/step,overLand=x>=419;
 const points=wet?3+3*count:0;
 return `<g data-w="vapour" opacity="${e?.54+.46*e/L:0}">
 ${range(3,i=>{
  const a=i===1||count>=4&&i===0||count>=7;
  const d=vapour(x,i);
  return `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" opacity="${a?.76:0}"/>
  <path data-wisp="${i}" d="${d}" fill="none" stroke="url(#@steam)" stroke-linecap="round" stroke-width="5" stroke-dasharray="11 16" opacity="${a?1:0}"/>
  <g data-fly="${i}" opacity="${a?1:0}" transform="translate(${154+i*65} 317) rotate(-80)"><path d="M-12-10L11 0L-12 10Z" fill="#1276c4" stroke="#ebffff" stroke-width="2"/></g>`
 })}
 </g>
 <g data-w="rain" fill="none" stroke-linecap="round">
 ${range(points,i=>{
  const xx=rainX(x,rainOffset(i)),yy=surface(xx),q=part(.61*i+.03);
  return `<path data-rain="${i}" d="M1 -${10+(i%4)*2}L0 0" transform="translate(${xx} ${146+q*(yy-163)})" stroke="${i%2?'#1d86da':'#1862b8'}" stroke-width="${3+i%3*.5}"/>
  <path data-splash="${i}" d="M-7-4l4 3M0-7v4M6-4L4-2" transform="translate(${xx} ${yy})" opacity="0" stroke-width="2.7" stroke="#ddfbff"/>`
 })}</g>
 ${overLand&&wet?`<path d="${course(x)}" stroke="#38bdda" stroke-width="7" fill="none" stroke-linecap="round"/><path data-w="run" d="${course(x)} L367 450" fill="none" stroke="#f3fdff" stroke-width="3.8" stroke-dasharray="10 19" stroke-linecap="round"/><path data-w="downhill" transform="translate(0 -25)" d="M-9-8L4 0-9 8" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`:''}
 <g transform="translate(${x} 105)" data-w="cloud">${rainCloud(e,wet,live)}</g>
 ${e?tag(253,463,T('Bay hơi','Evaporation'),lang?192:142,'#0867a7'):''}
 ${wet?tag(Math.min(820,x+153),178,T('Mưa','Rain'),103,'#124b98'):''}
 ${overLand&&wet?tag(663,463,T('Dòng chảy','Runoff'),lang?144:193,'#056655'):''}`
}
function art(id,e,x,rain,live){
 const wet=!!(rain&&e);
 return (defs()+scenery(e,live)+
 `<g data-w="weather">${cloudsToSea(e,x,wet,live)}</g>`).replaceAll('@',id)
}
// One coloured marker follows a representative parcel of water. The other
// streams continue at the same time, as they do in a real catchment.
const checkpoints=[['Bay hơi','Evaporation'],['Ngưng tụ','Condensation'],['Mưa','Rain'],['Dòng chảy','Runoff']];
const stageTimes=[1.5,5.14,7.91,11.24];
const stages=[
 [['Bay hơi','Evaporation'],['Nước biển nhận năng lượng, chuyển thành hơi và đi lên cùng không khí ẩm.','Seawater absorbs energy and becomes vapour, which rises in moist air.']],
 [['Ngưng tụ','Condensation'],['Không khí lạnh đi. Hơi nước ngưng tụ thành những giọt nước nhỏ tạo nên mây.','The air cools. Water vapour condenses into tiny droplets that form a cloud.']],
 [['Mưa trên đất liền','Rain over land'],['Các giọt nước trong mây kết hợp thành giọt lớn hơn rồi rơi xuống đất.','Cloud droplets combine into larger drops and fall onto the land.']],
 [['Dòng chảy','Runoff'],['Một phần nước mưa chảy xuống dốc, theo sông suối về biển. Một phần thấm vào đất.','Some rainwater flows downhill through streams to the sea. Some soaks into the soil.']],
 [['Mưa trên biển','Rain over the sea'],['Nước mưa trở về biển trực tiếp. Thử kéo mây lên núi để xem đường đi khác của nước.','Rain falls straight into the sea. Drag the cloud over the hills to see another route.']],
 [['Mây chưa mưa','Cloud without rain'],['Những giọt nước nhỏ vẫn lơ lửng trong mây. Bấm vào mây để cho mưa rơi.','Tiny drops remain suspended in the cloud. Click the cloud to let it rain.']],
 [['Chưa cấp năng lượng','No energy supplied'],['Ở 0 kJ, mô hình chưa tạo thêm hơi nước. Kéo Mặt Trời lên để bắt đầu.','At 0 kJ this model produces no new vapour. Drag the Sun up to begin.']],
 [['Mưa ven bờ','Rain near the coast'],['Một phần mưa rơi xuống biển, phần còn lại rơi trên đất liền.','Some rain falls on the sea and some on land.']],
 [['Mưa trên núi','Rain over the hills'],['Nước mưa chảy theo sườn núi xuống sông rồi trở về biển. Thử đưa mây ra biển.','Runoff travels down the hills to the river and back to sea. Try moving the cloud out to sea.']]
];
function phaseAt(s,e){
 if(!e)return 6;
 if(!s.follow)return !s.rain?5:[4,7,8][locationOf(s.x)];
 if(s.time<4)return 0;
 if(s.time<6.5)return 1;
 if(!s.rain)return 5;
 if(s.x<419)return 4;
 return s.time<8.5?2:3
}
function advance(s,dt){
 if(s.paused)return;
 const d=dt*(s.slow?.42:1);
 s.clock=(s.clock+d)%3600;
 if(s.follow)s.time=s.rain?(s.time+d)%(s.x<419?9.5:13):Math.min(6.5,s.time+d)
}
function pathSampler(path){
 const len=path.getTotalLength();
 const table=Array.from({length:81},(_,i)=>path.getPointAtLength(i*len/80));
 return fraction=>{
  const p=limit(fraction,0,1)*80,i=Math.min(79,Math.floor(p)),a=table[i],b=table[i+1];
  return [a.x+(b.x-a.x)*(p-i),a.y+(b.y-a.y)*(p-i),Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI]
 }
}
function parcel(s,fog,stream){
 const {x,time:t}=s;
 if(t<4)return fog(t/4);
 if(t<6.5){
  const f=(t-4)/2.5;
  return [x-71+71*f,117-64*Math.pow(Math.sin(Math.PI*f),.48)+20*f]
 }
 if(t<8.5){
  const f=(t-6.5)/2;
  return [x,137+(surface(x)-137)*f*f]
 }
 if(x<419)return [x,347+19*(t-8.5)];
 return stream((t-8.5)/4.5)
}
const drawIcon=(d,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const rainIcon=drawIcon('M5 15a4.5 4.5 0 1 1 1-9 6.5 6.5 0 0 1 12 2 3.6 3.6 0 0 1 .4 7M9 14l-2 5m7-5-3 7m7-4-1.5 3',23);
const dropIcon=drawIcon('M12 2C9 7 5 10 5 14a7 7 0 0 0 14 0c0-4-4-7-7-12ZM9 14q0 2 2 3');
const sunLabel=()=>T('Kéo Mặt Trời lên xuống để đổi năng lượng','Drag the Sun up or down to set energy');
const cloudLabel=()=>T('Kéo mây sang hai bên. Bấm để bật hoặc tắt mưa.','Drag the cloud sideways. Click to turn rain on or off.');
function controls(){
 return `<div class="wc-choices">
 <div class="wc-loc" role="group" aria-label="${T('Vị trí mây','Cloud position')}">
 <strong>${T('Vị trí mây','Cloud position')}</strong>
 <div>${places.map((p,i)=>`<button type="button" data-loc="${i}">${txt(p)}</button>`).join('')}</div></div>
 <button type="button" class="wc-toggle" role="switch" data-do="rain"><span>${rainIcon}${T('Mưa','Rain')}</span><b></b><i></i></button>
 <div class="wc-insight"><div><i></i><strong></strong></div><div class="wc-copy"></div></div></div>`
}
function playbar(){
 return `<div class="wc-player">
 <button type="button" data-do="play" class="wc-play"></button>
 <button type="button" data-do="slow">${T('Chậm','Slow')}</button>
 <button type="button" data-do="follow">${dropIcon}${T('Theo giọt nước','Follow water')}</button>
 </div>`
}
function markup(id,e,s,probe){
 return (probe?'':playbar())+`<div class="wc-map">
 <svg viewBox="0 0 900 530" xmlns="http://www.w3.org/2000/svg" class="wc-landscape" role="img" aria-label="${T('Nước bay hơi từ biển, ngưng tụ thành mây, mưa và chảy về biển','Seawater evaporates, condenses into clouds and returns as rain and runoff')}">
 ${art(id,e,s.x,s.rain,true)}
 <g data-w="trace" visibility="hidden">
 <circle r="27" fill="white" stroke="#fd9c10" stroke-width="4"/>
 <path d="${drop}" fill="#0375d8" transform="scale(1.38)"/><path d="M-6 4q0 4 4 6" stroke="#c4fbff" stroke-width="3" stroke-linecap="round" fill="none"/>
 </g></svg>
 <div class="wc-grab wc-sun" role="slider" aria-orientation="vertical" aria-label="${sunLabel()}" title="${sunLabel()}" aria-valuemin="0" aria-valuemax="2400" tabindex="0"></div>
 <div class="wc-grab wc-cloud" role="slider" aria-orientation="horizontal" aria-label="${cloudLabel()}" title="${cloudLabel()}" aria-valuemin="0" aria-valuemax="100" tabindex="0"></div>
 <div class="wc-grab wc-rail" aria-hidden="true"></div></div>`+
 (probe?'':`<div class="wc-stops" role="group" aria-label="${T('Dừng ở giai đoạn','Pause at a stage')}" hidden>${checkpoints.map((name,i)=>`<button type="button" data-at="${i}" title="${T('Dừng ở giai đoạn ','Pause at ')+txt(name)}">${txt(name)}</button>`).join('')}</div>`)
}
function readings(){
 return `<div class="wc-reading"><div><span>${T('Khối lượng bay hơi','Water evaporated')}</span><strong></strong></div>
 <svg viewBox="0 0 310 40" aria-hidden="true">${range(10,i=>`<path transform="translate(${16+i*31} 19) scale(1.18)" d="${drop}"/>`)}</svg></div>`
}
function setup(root,store,probe){
 const panel=root.closest('.expPanel'),grid=root.closest('.expGrid'),id='water'+(++uid)+'-';
 const s=store.cycle??={x:RIDGE,rain:true,follow:false,slow:false,time:0,clock:0,paused:matchMedia('(prefers-reduced-motion: reduce)').matches};
 let energy=store.values[0],frame=0,prev=0,tip=-1,drag=null;
 const slider=probe?$('#mv0',grid):$('#var0',grid);
 if(!probe){
  panel.classList.add('wc-lab');
  const actions=$('.knobs .actions',grid);
  actions.insertAdjacentHTML('beforebegin',controls());
  $('#instruments',grid).innerHTML=readings();
  $('#labWhy',panel).innerHTML=`<div class="wc-equation"></div>${dual(notes)}<div class="wc-foot">${dual(modelNote)}</div>`
 }else root.classList.add('wc-probe');
 root.innerHTML=markup(id,energy,s,probe);
 const map=$('.wc-map',root),svg=$('.wc-landscape',root);
 const sun=$('.wc-sun',map),cloud=$('.wc-cloud',map),rail=$('.wc-rail',map);
 const el=name=>$('[data-w="'+name+'"]',svg);
 const weather=el('weather'),light=el('sunlight'),shade=el('shade'),boat=el('boat'),foam=el('wave'),glitter=el('glitter'),birds=el('birds'),river=el('river'),mark=el('trace');
 const play=$('[data-do="play"]',root),slow=$('[data-do="slow"]',root),follow=$('[data-do="follow"]',root),rain=$('[data-do="rain"]',grid);
 const read=$('.wc-reading',grid),insight=$('.wc-insight',grid),posButtons=$$('[data-loc]',grid);
 const stops=$('.wc-stops',root),jumps=$$('[data-at]',root);
 let flows=[],showers=[],stream=null,rays,run,arrow,oldPlay=null,oldSun=-1,oldSky='';
 function details(){
  if(probe)return;
  const n=phaseAt(s,energy);
  if(tip===n)return;
  tip=n;
  jumps.forEach((b,i)=>b.setAttribute('aria-pressed',i===(n===4?2:n===5?1:n)));
  $('strong',insight).textContent=stages[n][0][lang];
  $('.wc-copy',insight).innerHTML=dual(stages[n][1])
 }
 function prepare(){
  if(oldSun!==energy){
   oldSun=energy;
   light.innerHTML=solar(energy,true).replaceAll('@',id);
   rays=el('rays');
   shade.setAttribute('opacity',.32*(1-energy/L));
   sun.style.top=atSun(energy)/5.3+'%';
   sun.setAttribute('aria-valuenow',energy);
   sun.setAttribute('aria-valuetext',kilo(energy))
  }
  const key=[energy,s.x,s.rain].join('/');
  if(oldSky===key)return;
  oldSky=key;
  weather.innerHTML=cloudsToSea(energy,s.x,s.rain&&energy).replaceAll('@',id);
  const pointers=$$('[data-fly]',weather);
  flows=$$('[data-wisp]',weather).map((p,i)=>({line:p,sample:pathSampler(p),head:pointers[i]}));
  const hits=$$('[data-splash]',weather);
  showers=$$('[data-rain]',weather).map((d,i)=>{
   const x=rainX(s.x,rainOffset(i));
   return {x,end:surface(x),line:d,splash:hits[i]}
  });
  run=el('run');arrow=el('downhill');stream=run?pathSampler(run):null;
  cloud.style.left=s.x/9+'%';
  cloud.setAttribute('aria-valuenow',Math.round((s.x-SEA)*100/(XMAX-SEA)));
  cloud.setAttribute('aria-valuetext',places[locationOf(s.x)][lang]+' · '+T('Mưa ','Rain ')+(s.rain&&energy?T('bật','on'):T('tắt','off')))
 }
 function draw(){
  const t=s.clock,sunlight=energy/L,wet=s.rain&&energy>0;
  rays.setAttribute('transform','rotate('+(t*4%360)+')');
  boat.setAttribute('transform',`translate(${91+14*Math.sin(.42*t)} ${432+3*Math.sin(1.7*t)}) rotate(${3*Math.sin(1.16*t)})`);
  foam.setAttribute('transform',`translate(${13*Math.sin(t*.78)} ${2*Math.sin(1.3*t)})`);
  birds.setAttribute('transform',`translate(${32*Math.sin(t*.23)} ${4*Math.sin(t)})`);
  glitter.setAttribute('opacity',sunlight*(.72+.2*Math.sin(4*t)));
  if(energy)flows.forEach(({line,sample,head},i)=>{
   line.setAttribute('stroke-dashoffset',-t*(22+sunlight*30)%27);
   const [x,y,a]=sample(part(.12+.22*i+t*(.16+.06*sunlight)));
   head.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`)
  });
  showers.forEach(({line,splash,x,end},i)=>{
   const f=part(t*(1.22+(i%5)*.14)+i*.618);
   const h=146+(end-146)*(.48*f+.52*f*f);
   line.setAttribute('transform',`translate(${x+4*(1-f)} ${h})`);
   line.setAttribute('opacity',limit((h-143)/8,0,1)*.91);
   splash.setAttribute('opacity',f<.16?1-f/.16:0)
  });
  river.setAttribute('opacity',run?.68:.18);
  if(run){
   river.setAttribute('stroke-dashoffset',-t*45%82);
   run.setAttribute('stroke-dashoffset',-t*58%29);
   const [x,y,a]=stream(.05+part(t*.28)*.9);
   arrow.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`)
  }
  const tracing=s.follow&&energy>0;
  mark.setAttribute('visibility',tracing?'visible':'hidden');
  if(tracing){
   const [x,y]=parcel(s,flows[1].sample,stream);
   mark.setAttribute('transform',`translate(${x} ${y}) scale(${(s.time>=4&&s.time<6.5?.68:.94)+.045*Math.sin(5*t)})`);
   if(s.time>=6.5&&!wet)mark.setAttribute('transform',`translate(${s.x-21} 60) scale(.68)`)
  }
  details()
 }
 function renderUI(){
  if(probe)return;
  if(oldPlay!==s.paused){
   oldPlay=s.paused;
   play.innerHTML=s.paused?ico('play',17)+T('Chạy','Play'):drawIcon('M8 5v14M16 5v14',17)+T('Tạm dừng','Pause')
  }
  slow.setAttribute('aria-pressed',s.slow);
  follow.setAttribute('aria-pressed',s.follow);
  follow.disabled=!energy;
  stops.hidden=!s.follow;
  jumps[2].disabled=!s.rain;
  jumps[3].disabled=!s.rain||s.x<419;
  rain.disabled=!energy;
  rain.setAttribute('aria-checked',s.rain&&energy>0);
  $('b',rain).textContent=s.rain&&energy?T('Bật','On'):T('Tắt','Off');
  posButtons.forEach((b,i)=>b.setAttribute('aria-pressed',i===locationOf(s.x)));
  slider.value=energy;
  $('#out0',grid).textContent=kilo(energy);
  slider.setAttribute('aria-valuetext',kilo(energy));
  $('strong',read).textContent=kg(energy);
  $$('path',read).forEach((p,i)=>p.setAttribute('fill',i*step<energy?'#1579d2':'#dceaf5'));
  read.title=T('Mỗi giọt màu xanh biểu diễn 0,1 kg nước.','Each blue drop stands for 0.1 kg of water.');
  $('.wc-equation',panel).textContent='m = '+kilo(energy)+' ÷ ('+num(L)+' kJ/kg) = '+kg(energy);
  insight.classList.toggle('wc-tracking',s.follow)
 }
 function stop(){cancelAnimationFrame(frame);frame=0;prev=0}
 function tick(now){
  if(!root.isConnected||s.paused||(probe&&!root.closest('dialog[open]'))){stop();return}
  if(!prev||now-prev>=30){
   const dt=prev?limit((now-prev)/1000,0,.09):0;
   prev=now;advance(s,dt);draw()
  }
  frame=requestAnimationFrame(tick)
 }
 function paint(){
  prepare();renderUI();draw();
  if(s.paused)stop();else if(!frame)frame=requestAnimationFrame(tick)
 }
 function setEnergy(n){
  if(!Number.isFinite(n))return;
  energy=limit(Math.round(n/step)*step,0,L);
  if(!energy){s.follow=false;s.time=0}
  slider.value=energy;store.values[0]=energy;
  if(probe){drawMeter();return}
  paint()
 }
 function moveCloud(n){
  s.x=limit(Math.round(n),SEA,XMAX);
  if(s.x<419&&s.time>=8.5)s.time=8.5;
  paint()
 }
 function toggleRain(){
  if(!energy)return;
  s.rain=!s.rain;
  if(!s.rain&&s.time>6.5)s.time=6.5;
  paint()
 }
 function control(ev){
  const b=ev.target.closest('button');
  if(!b||b.disabled)return;
  if(b.hasAttribute('data-at')){
   s.paused=true;s.time=stageTimes[+b.dataset.at];paint();return
  }
  if(b.hasAttribute('data-loc'))return moveCloud(placeX(+b.dataset.loc));
  switch(b.dataset.do){
   case 'play':s.paused=!s.paused;break;
   case 'slow':s.slow=!s.slow;break;
   case 'rain':return toggleRain();
   case 'follow':s.follow=!s.follow;s.time=0;if(s.follow)s.paused=false;break;
   default:return
  }
  paint()
 }
 if(!probe)grid.addEventListener('click',control);
 // Capture on a stable HTML handle. Repainting the art never loses a drag.
 for(const target of [sun,cloud,rail]){
  const isCloud=target===cloud;
  function move(ev){
   if(!drag||ev.pointerId!==drag.id||drag.target!==target)return;
   const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
   if(!drag.moved&&Math.hypot(dx,dy)<3)return;
   drag.moved=true;
   if(isCloud)moveCloud(drag.base+dx*900/drag.rect.width);
   else setEnergy(energyAt(target===rail?(ev.clientY-drag.rect.top)*530/drag.rect.height:atSun(drag.base)+dy*530/drag.rect.height))
  }
  target.addEventListener('pointerdown',ev=>{
   if(!ev.isPrimary||ev.button!==0||drag)return;
   drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,target,base:isCloud?s.x:energy,rect:map.getBoundingClientRect(),moved:false};
   target.setPointerCapture(ev.pointerId);target.classList.add('wc-drag');
   if(target===rail)setEnergy(energyAt((ev.clientY-drag.rect.top)*530/drag.rect.height))
  });
  target.addEventListener('pointermove',move);
  function release(ev){
   if(!drag||ev.pointerId!==drag.id||drag.target!==target)return;
   const up=ev.type==='pointerup';
   if(up)move(ev);
   const tapped=up&&!drag.moved;
   drag=null;target.classList.remove('wc-drag');
   if(target.hasPointerCapture(ev.pointerId))target.releasePointerCapture(ev.pointerId);
   if(tapped&&isCloud)toggleRain();
   if(tapped&&target===sun)setEnergy(energy===L?0:energy+step)
  }
  for(const kind of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(kind,release);
  target.addEventListener('keydown',ev=>{
   const key=ev.key,delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1}[key];
   if(!delta&&!['Home','End','Enter',' '].includes(key))return;
   ev.preventDefault();
   if(isCloud){
    if(key==='Enter'||key===' ')return toggleRain();
    moveCloud(key==='Home'?SEA:key==='End'?XMAX:s.x+delta*32)
   }else setEnergy(key==='Home'?0:key==='End'?L:delta?energy+delta*step:energy===L?0:energy+step)
  })
 }
 function expand(){
  const holder=document.createComment('Water cycle');
  grid.before(holder);
  modal(`<h2>${txt(title)}</h2>`,'zoom wc-dialog wc-lab');
  const dialog=$('#modal');dialog.append(grid);
  dialog.addEventListener('close',()=>{
   if(holder.isConnected){holder.replaceWith(grid);$('.labZoom',grid).focus({preventScroll:true})}
   else{grid.remove();stop()}
  },{once:true})
 }
 return {sync(values){energy=values[0];if(!energy){s.time=0;s.follow=false}paint()},stop,expand,
  sample:()=>[energy,locationOf(s.x),energy&&s.rain?1:0]}
}
lab.title=title;
lab.task=job;
lab.controls[0][4]=1680;
lab.compute=(energy,place=2,rain=1)=>({
 svg:`<g transform="translate(37 0) scale(.584)">${art('cycle'+(++uid)+'-',energy,placeX(place),rain,false)}</g>`,
 read:[[['Khối lượng bay hơi','Water evaporated'],kg(energy)]],explain:notes
});
lab.interactive={
 mount(store){const root=$('#lab');(root.cycle??=setup(root,store,false)).sync(store.values)},
 meter(vs){const root=$('#probe');(root.cycle??=setup(root,{values:[...vs]},true)).sync(vs)},
 extraControl(i){return i===1?[['Vị trí mây','Cloud position'],places,2]:[['Mưa','Rain'],rainStates,1]},
 sample:store=>$('#lab')?.cycle?.sample()??store.values,
 action(name,v,el,store){
  if(name==='labBig'){$('#lab').cycle.expand();return true}
  if(name==='labReset'){$('#lab').cycle.stop();delete store.cycle}
  return false
 }
};
})();
