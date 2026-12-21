// KHTN 9 · Bài 18. The existing quiz probe and older two-value notebook entries
// continue to use labs['9-18'].compute. The interactive bench has its own state.
(()=>{
'use strict';
const lab=labs['9-18'];
const pair=str=>str.split('|'), tr=str=>txt(pair(str)), both=str=>dual(pair(str));
lab.title=pair('Khám phá tính chất của kim loại|Exploring the properties of metals');
lab.task=pair('Chọn hai mẫu để so sánh. Kéo dụng cụ trên hình hoặc bấm nút để làm thí nghiệm.|Choose two samples to compare. Drag a tool in the scene or press the button to run the experiment.');
const mat={
 Al:['Nhôm|Aluminium','#c4d1df'],Fe:['Sắt|Iron','#8394a9'],Cu:['Đồng|Copper','#df8051'],Ag:['Bạc|Silver','#e8eff6'],
 Au:['Vàng|Gold','#efb635'],Zn:['Kẽm|Zinc','#97afc6'],Mg:['Magnesium|Magnesium','#bdcbda'],Ca:['Calcium|Calcium','#b7bcce'],
 Na:['Natri|Sodium','#d1d6ef'],K:['Kali|Potassium','#bfc4de'],Cr:['Chromium|Chromium','#adb9c4'],
 wood:['Gỗ|Wood','#bc8042'],tile:['Sứ|Porcelain','#ffefdc'],gum:['Cao su|Rubber','#41485a'],
 glass:['Thủy tinh|Glass','#90d2e1'],brick:['Gạch|Brick','#c46045'],pvc:['Nhựa|Plastic','#1888a5'],steel:['Thép|Steel','#899bab']
};
const metal=k=>/^[A-Z]/.test(k),name=k=>tr(mat[k][0]),symbol=k=>metal(k)?k:name(k),full=k=>metal(k)?k+' · '+name(k):name(k);
const props=[
 ['Tính dẻo|Shaping','M3 7l4-4 7 7-4 4zm9 5 8 8m-9-15 3-2 5 5-2 3M2 21h8'],
 ['Dẫn điện|Electricity','M13 2 4 14h7l-1 8 10-13h-8Z'],
 ['Dẫn nhiệt|Heat','M9 14.5V5a3 3 0 0 1 6 0v9.5a5 5 0 1 1-6 0ZM12 10v8M18 6h3m-3 5h2'],
 ['Ánh kim|Lustre','m9 4 2.4 6.6L18 13l-6.6 2.4L9 22l-2.4-6.6L0 13l6.6-2.4ZM19 2v6m-3-3h6'],
 ['Phi kim|Non-metals','M12 21C3 21 3 12 8 8q-1 4 2 4c4-4-1-6 3-10 0 5 7 6 7 12q0 7-8 7Zm0-1q-3-2 1-6 3 4-1 6'],
 ['Nước|Water','M12 2Q4 12 4 14a8 8 0 0 0 16 0q0-3-8-12ZM8 14q0 3 3 4'],
 ['Acid|Acids','M5 3h14M8 3v14a4 4 0 1 0 8 0V3M8 10q2 2 4 0t4 0m-5 5h.2m2 2h.2'],
 ['Dung dịch muối|Salt solutions','M3 3h18M5 3v16q0 2 2 2h10q2 0 2-2V3M5 11q3-2 7 0t7 0m-4-4h4m-4 8h4']
];
const cases={};
function add(id,station,label,items,defaults,ask,gesture,action){
 const list=items.split(' ');
 cases[id]={id,station,label,list,defaults:defaults.split(' '),ask,gesture,action}
}
const shapeQ='Mẫu nào có thể uốn cong mà không gãy và vẫn giữ nếp uốn khi bỏ lực?|Which sample can bend without breaking and stay bent when the force is removed?';
add('beat',0,'Dát mỏng|Hammer','Cu Al Au Fe tile gum wood','Cu tile','Mẫu nào bị dát mỏng sau khi gõ?|Which sample stays flattened after hammering?','Kéo búa xuống mẫu để đập.|Drag a hammer down onto a sample.','Gõ búa|Hammer');
add('wire',0,'Kéo sợi|Draw wire','Cu Al Ag Au Fe gum','Cu gum','Mẫu nào có thể kéo thành dây mảnh và giữ được chiều dài mới?|Which sample can be drawn into a wire and keep its new length?','Kéo kìm sang phải rồi thả.|Pull the pliers right, then release.','Kéo sợi|Draw wire');
add('bend',0,'Uốn cong|Bend','Al steel Cu glass wood gum','Al glass',shapeQ,'Kéo đầu tự do của thanh xuống.|Drag the free end of a bar down.','Uốn thanh|Bend bars');
add('circuit',1,'Mạch thử|Circuit','Cu Al Fe Ag Au pvc wood','Cu pvc','Khi đóng khóa K, bóng đèn ở mạch nào sẽ sáng?|Which lamp will light up when switch K closes?','Bấm vào khóa K để đóng hoặc mở cả hai mạch.|Tap switch K to close or open both circuits.','Đóng khóa K|Close switches');
add('heat',2,'Truyền nhiệt|Heat transfer','Cu Fe Al Ag','Cu Fe','Ở thanh nào, sáp sẽ nóng chảy và làm rơi chốt đầu tiên sớm hơn?|Which rod releases its first wax-held pin sooner?','Bấm vào nút nguồn của bộ gia nhiệt.|Press the power button on the heater.','Bật gia nhiệt|Start heating');
add('gloss',3,'Chiếu sáng|Illuminate','Cu Al Fe Ag Au brick wood','Au brick','Mẫu nào có ánh kim khi được chiếu sáng?|Which sample shows metallic lustre under light?','Kéo đèn qua lại trên hai bề mặt.|Drag the lamp across the two surfaces.','Quét đèn|Sweep light');
const reactQ='Mẫu nào có phản ứng hóa học trong điều kiện đã chọn?|Which sample reacts under these conditions?';
const drop='Kéo một mẫu xuống cốc để thả cả hai cùng lúc.|Drag a sample into a beaker to release both together.';
const furnace='Kéo giá mẫu xuống buồng phản ứng ảo.|Drag a sample holder down into the virtual chamber.';
const release='Thả hai mẫu|Drop samples',fire='Chạy mô phỏng|Run simulation';
add('oxygen',4,'O₂ · Đốt nóng|O₂ · Heat','Fe Al Mg Zn Cu Ca Ag Au','Fe Al',reactQ,furnace,fire);
add('chlorine',4,'Cl₂|Cl₂','Na Fe Cu Mg Al','Na Fe','Sản phẩm của mẫu nào có màu nâu đỏ?|Which sample forms a reddish-brown product?',furnace,fire);
add('sulfur',4,'S|S','Al Zn Mg Fe','Al Fe','Mẫu nào tạo chất rắn màu đen với sulfur?|Which sample forms a black solid with sulfur?',furnace,fire);
add('air',4,'Không khí|Air','Al Zn Cr Fe Cu Au','Al Au','Khi để lâu trong không khí ẩm, bề mặt mẫu nào bị biến đổi hóa học?|Which surface changes chemically after prolonged exposure to moist air?','Kéo thanh thời gian để quan sát bề mặt.|Drag the timeline to inspect the surface.','Tua thời gian|Fast-forward');
add('water',5,'Nước ở nhiệt độ thường|Room temperature','Na K Ca Mg Zn Fe Cu Ag Au','Na Cu','Mẫu nào giải phóng H₂ rõ rệt trong nước ở nhiệt độ thường?|Which sample clearly releases H₂ in water at room temperature?',drop,release);
add('steam',5,'Hơi nước nóng|Hot steam','Zn Fe Mg Cu Ag Au','Zn Fe','Mẫu nào phản ứng với hơi nước ở nhiệt độ cao?|Which sample reacts with steam at high temperature?',furnace,fire);
const acidQ='Mẫu nào giải phóng khí hydrogen (H₂) trong dung dịch acid loãng?|Which sample releases hydrogen gas (H₂) in dilute acid?';
add('hcl',6,'HCl loãng|Dilute HCl','Mg Zn Fe Al Cu Ag Au','Zn Cu',acidQ,drop,release);
add('h2so4',6,'H₂SO₄ loãng|Dilute H₂SO₄','Mg Zn Fe Al Cu Ag Au','Fe Mg',acidQ,drop,release);
const saltQ='Trên mẫu nào sẽ có lớp kim loại mới bám vào?|On which sample will a new metal coating form?';
add('cuso4',7,'CuSO₄|CuSO₄','Fe Zn Mg Al Cu Ag Au','Fe Cu',saltQ,drop,release);
add('agno3',7,'AgNO₃|AgNO₃','Cu Zn Mg Al Ag Au','Cu Ag',saltQ,drop,release);
add('feso4',7,'FeSO₄|FeSO₄','Zn Mg Fe Cu Ag Au','Zn Cu',saltQ,drop,release);
const modes=station=>Object.values(cases).filter(c=>c.station===station);
const equip=id=>['oxygen','chlorine','sulfur','steam'].includes(id)?'vessel':
 ['hcl','h2so4','water','cuso4','agno3','feso4'].includes(id)?'liquid':id;
const def=(id='hcl')=>({id,picks:[...cases[id].defaults],pos:0,guess:null});
const limit=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),section=(x,a,b)=>limit((x-a)/(b-a)),smooth=t=>t*t*(3-2*t);
// Dimensionless visual timing for this wax-pin model, not measured conductivities.
const rate={Ag:1,Cu:.91,Al:.76,Fe:.48};
const heatedPart=(k,p)=>limit(p*rate[k]*1.48);
const pinCount=(k,p)=>[.31,.545,.78].filter(th=>heatedPart(k,p)>=th).length;
const heatedLabel=(k,p=1)=>T('Chốt rơi','Pins released')+' '+pinCount(k,p)+'/3';
const eqs={
 oxygen:{Fe:'3Fe + 2O₂ → Fe₃O₄',Al:'4Al + 3O₂ → 2Al₂O₃',Mg:'2Mg + O₂ → 2MgO',Zn:'2Zn + O₂ → 2ZnO',Cu:'2Cu + O₂ → 2CuO',Ca:'2Ca + O₂ → 2CaO'},
 chlorine:{Na:'2Na + Cl₂ → 2NaCl',Fe:'2Fe + 3Cl₂ → 2FeCl₃',Cu:'Cu + Cl₂ → CuCl₂',Mg:'Mg + Cl₂ → MgCl₂',Al:'2Al + 3Cl₂ → 2AlCl₃'},
 sulfur:{Fe:'Fe + S → FeS',Zn:'Zn + S → ZnS',Mg:'Mg + S → MgS',Al:'2Al + 3S → Al₂S₃'},
 water:{Na:'2Na + 2H₂O → 2NaOH + H₂↑',K:'2K + 2H₂O → 2KOH + H₂↑',Ca:'Ca + 2H₂O → Ca(OH)₂ + H₂↑'},
 steam:{Zn:'Zn + H₂O → ZnO + H₂↑',Fe:'3Fe + 4H₂O → Fe₃O₄ + 4H₂↑',Mg:'Mg + H₂O → MgO + H₂↑'},
 air:{Al:'4Al + 3O₂ → 2Al₂O₃',Zn:'2Zn + O₂ → 2ZnO',Cr:'4Cr + 3O₂ → 2Cr₂O₃'},
 hcl:{},h2so4:{},cuso4:{},agno3:{},feso4:{}
};
for(const x of ['Mg','Fe','Zn','Al']){
 const al=x==='Al';
 eqs.hcl[x]=al?'2Al + 6HCl → 2AlCl₃ + 3H₂↑':x+' + 2HCl → '+x+'Cl₂ + H₂↑';
 eqs.h2so4[x]=al?'2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑':x+' + H₂SO₄ → '+x+'SO₄ + H₂↑';
 eqs.cuso4[x]=al?'2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu':x+' + CuSO₄ → '+x+'SO₄ + Cu';
 if(x==='Mg'||x==='Zn')eqs.feso4[x]=x+' + FeSO₄ → '+x+'SO₄ + Fe';
}
for(const x of ['Mg','Zn','Cu','Al'])eqs.agno3[x]=x==='Al'?'Al + 3AgNO₃ → Al(NO₃)₃ + 3Ag':x+' + 2AgNO₃ → '+x+'(NO₃)₂ + 2Ag';
const deposits={cuso4:'Cu',agno3:'Ag',feso4:'Fe'};
function result(id,k){
 const eq=eqs[id]?.[k]||'',react=!!eq;
 const build=(positive,short,detail,color='',gas=false)=>({positive,eq,short,detail,color,gas});
 const crisp='Gãy, vỡ|Fracture',fragile='Vật liệu giòn bị gãy hoặc vỡ khi chịu lực đủ lớn.|A brittle material breaks under sufficient force.';
 if(['beat','wire','bend'].includes(id)){
  if(k==='gum')return build(false,'Đàn hồi|Elastic','Cao su biến dạng rồi gần như trở lại hình dạng cũ khi bỏ lực.|Rubber nearly returns to its original shape once released.');
  if(k==='wood')return build(false,'Nứt, tách thớ|Splitting','Mẫu gỗ khô nứt dọc theo thớ dưới lực đủ lớn.|This dry wood cracks along its grain under a large force.');
  if(!metal(k)&&k!=='steel')return build(false,crisp,fragile);
  return build(true,({beat:'Dát mỏng|Flattened',wire:'Sợi mảnh|Thin wire',bend:'Giữ nếp uốn|Stays bent'})[id],({beat:'Mẫu rộng hơn và mỏng hơn sau khi gõ. Tính dẻo cho phép dát kim loại thành lá.|The sample gets wider and thinner. Malleable metals can be beaten into sheets.',wire:'Khi kéo qua khuôn, kim loại dài ra, tiết diện nhỏ đi. Đồng dễ kéo thành dây dẫn.|Drawing through a die makes metal longer and thinner. Copper can be drawn into wire.',bend:'Thanh vẫn cong khi bỏ lực. Kim loại có thể biến dạng dẻo khi chịu lực đủ lớn.|The bar stays bent after release. Metals can deform permanently under sufficient force.'})[id])
 }
 if(id==='circuit')return metal(k)?build(true,'Đèn sáng|Lamp on','Mẫu kim loại cho dòng điện đi qua khi khóa K đóng.|The metal allows current to flow when switch K is closed.'):build(false,'Đèn tắt|Lamp off','Mẫu khô cách điện nên đèn không sáng dù đã đóng K.|The dry sample is an insulator. The lamp stays off even with K closed.');
 if(id==='heat')return build(true,'Dẫn nhiệt|Conducts heat','Nhiệt truyền từ đầu nóng đến đầu lạnh. Sáp mềm dần làm các chốt rơi lần lượt.|Heat flows from the hot end to the cool end. The wax softens and the pins fall in turn.');
 if(id==='gloss')return metal(k)?build(true,'Có ánh kim|Metallic lustre','Ánh sáng phản xạ trên bề mặt kim loại sạch tạo vẻ sáng đặc trưng.|Light reflected from a clean metal surface gives it a characteristic lustre.'):build(false,'Không ánh kim|No metallic lustre','Mẫu bề mặt nhám tán xạ ánh sáng, không có vẻ sáng của kim loại.|This rough surface scatters light and lacks metallic lustre.');
 if(id==='air'){
  if(react)return build(true,'Màng oxide|Oxide film','Bề mặt mới tiếp xúc với oxygen tạo lớp oxide mỏng, bền, cản quá trình oxi hóa tiếp theo.|Oxygen forms a thin protective oxide layer that slows further oxidation.','#dae7fa');
  if(k==='Fe')return build(true,'Gỉ nâu đỏ|Rust','Oxygen và nước làm sắt gỉ dần. Lớp gỉ xốp khó bảo vệ phần sắt bên trong.|Oxygen and water cause rust. Its porous layer offers little protection.','#be5726');
  if(k==='Cu')return build(true,'Xỉn màu|Tarnish','Bề mặt đồng xỉn dần. Trong không khí ẩm có CO₂, lâu ngày có thể xuất hiện lớp gỉ xanh.|Copper tarnishes. Over time, moisture and CO₂ can contribute to a green patina.','#31ab95');
  return build(false,'Giữ ánh kim|Still shiny','Vàng hầu như không bị oxygen trong không khí oxi hóa nên giữ được ánh kim.|Gold resists oxidation in air and retains its lustre.')
 }
 if(!react){
  if(id==='water'&&k==='Mg')return build(false,'Rất chậm|Very slow','Ở nhiệt độ thường, magnesium phản ứng rất chậm với nước. Trong thời gian quan sát khó thấy bọt khí.|Magnesium reacts very slowly with water at room temperature. Bubbles may be hard to see during this brief observation.');
  if(id==='water'||id==='steam')return build(false,'Không thấy bọt|No bubbles',id==='water'&&['Fe','Zn'].includes(k)?'Mẫu không giải phóng H₂ rõ rệt trong nước ở nhiệt độ thường. Hãy chuyển sang hơi nước nóng.|No visible hydrogen forms at room temperature. Compare this with hot steam.':'Không thấy mẫu tác dụng với nước trong điều kiện này.|The sample does not visibly react with water under these conditions.');
  if(deposits[id])return build(false,'Không có lớp bám|No deposit','Mẫu không hoạt động mạnh hơn kim loại trong muối nên không xảy ra phản ứng thế.|The sample is no more reactive than the metal in the salt. No displacement occurs.');
  if(id==='oxygen')return build(false,'Không cháy|No combustion','Không thấy mẫu cháy trong oxygen ở điều kiện mô phỏng.|The sample does not burn in oxygen under these simulated conditions.');
  return build(false,'Không sủi bọt|No bubbles','Kim loại này đứng sau hydrogen trong dãy hoạt động, không đẩy được hydrogen khỏi acid loãng đã chọn.|This metal is below hydrogen in the reactivity series. It does not displace hydrogen from the selected dilute acid.')
 }

 if(id==='oxygen'){
  const dark=k==='Fe'||k==='Cu';
  const obs={Fe:'Tia lửa sáng, tạo oxide sắt từ màu đen.|Sparks appear and black iron oxide forms.',Cu:'Đồng đỏ chuyển dần sang màu đen do tạo CuO.|Red copper develops a black coating of CuO.',Zn:'ZnO có màu vàng lúc nóng và trắng khi nguội.|Zinc oxide is yellow when hot and white when cool.',Mg:'Mẫu cháy sáng trắng, để lại chất rắn màu trắng MgO.|The metal burns with white light and leaves white MgO.',Al:'Hạt nhôm cháy sáng, tạo chất rắn màu trắng Al₂O₃.|Aluminium particles burn brightly, forming white aluminium oxide.'};
  return build(true,dark?'Oxide đen|Black oxide':'Oxide trắng|White oxide',obs[k]||'Calcium cháy tạo calcium oxide màu trắng.|Calcium burns to form white calcium oxide.',dark?'#243041':'#fafbff')
 }
 if(id==='chlorine'){
  const red=k==='Fe',brown=k==='Cu';
  return build(red,red?'Muối nâu đỏ|Red-brown salt':brown?'Muối nâu|Brown salt':'Muối trắng|White salt',red?'Sắt cháy trong chlorine tạo iron(III) chloride màu nâu đỏ.|Iron burns in chlorine, forming reddish-brown iron(III) chloride.':brown?'Sản phẩm là copper(II) chloride khan màu nâu.|The product is brown anhydrous copper(II) chloride.':k==='Na'?'Natri cháy với ánh sáng vàng, tạo tinh thể NaCl trắng.|Sodium burns with a yellow light, forming white NaCl crystals.':'Kim loại kết hợp với chlorine tạo muối chloride màu trắng.|The metal combines with chlorine to form a white chloride salt.',red?'#a33f24':brown?'#865125':'#fafbff')
 }
 if(id==='sulfur')return build(k==='Fe',k==='Fe'?'FeS đen|Black FeS':'Muối sulfide|Sulfide',k==='Fe'?'Sắt và sulfur tạo một chất mới màu đen là iron(II) sulfide.|Iron and sulfur form a new black substance, iron(II) sulfide.':'Kim loại phản ứng với sulfur khi được đun nóng tạo muối sulfide.|The metal combines with sulfur on heating to form a sulfide salt.',k==='Fe'?'#222632':'#ede6cd');
 if(id==='steam')return build(true,'Oxide + H₂|Oxide + H₂','Ở nhiệt độ cao, hơi nước phản ứng với mẫu tạo oxide kim loại và giải phóng hydrogen.|At high temperature the sample reacts with steam to form a metal oxide and release hydrogen.',k==='Fe'?'#242b37':'#fafaff',true);
 if(id==='water')return build(true,'Hydroxide + H₂|Hydroxide + H₂',k==='Ca'?'Khí H₂ thoát ra. Calcium hydroxide ít tan có thể làm nước vẩn đục.|Hydrogen is released. Sparingly soluble calcium hydroxide may make the water cloudy.':'Mẫu nổi, di chuyển và nhỏ dần. Phản ứng tỏa nhiệt, tạo dung dịch kiềm và khí hydrogen.|The floating sample moves and shrinks. The reaction gives off heat, forming an alkaline solution and hydrogen.',k==='Ca'?'#eef7ff':'',true);
 if(deposits[id]){
  const d=deposits[id];
  return build(true,d==='Cu'?'Đồng đỏ nâu|Red-brown copper':d==='Ag'?'Bạc kết tinh|Silver crystals':'Sắt màu xám|Grey iron',
   d==='Cu'?(k==='Fe'?'Sắt đẩy đồng ra khỏi muối. Đồng bám lên đinh sắt, dung dịch xanh lam dần chuyển lục nhạt.|Iron displaces copper. Copper coats the nail as the blue solution turns pale green.':'Đồng bám lên mẫu. Màu xanh lam nhạt dần khi lượng ion Cu²⁺ giảm.|Copper coats the sample. The blue fades as there are fewer Cu²⁺ ions.'):
   d==='Ag'?(k==='Cu'?'Bạc kết tinh trên đồng. Dung dịch chuyển xanh lam do có ion Cu²⁺.|Silver crystals grow on copper. Cu²⁺ ions turn the solution blue.':'Bạc bám lên mẫu. Dung dịch vẫn không màu dù xảy ra phản ứng.|Silver is deposited. The solution stays colourless even though a reaction occurs.'):
   'Kim loại hoạt động mạnh hơn đẩy sắt ra khỏi muối. Màu lục nhạt giảm dần.|The more reactive metal displaces iron. The pale green colour fades.',mat[d][1])
 }
 return build(true,'Bọt khí H₂|H₂ bubbles',k==='Fe'?'Sắt tan dần tạo muối sắt(II) màu lục nhạt và khí H₂.|Iron dissolves, forming a pale green iron(II) solution and hydrogen.':k==='Al'?'Màng oxide có thể làm phản ứng ban đầu chậm. Sau đó nhôm tan và giải phóng H₂.|The initial oxide film may delay bubbling. Aluminium then dissolves, releasing hydrogen.':'Kim loại đứng trước hydrogen, phản ứng với acid loãng tạo muối và khí H₂.|The metal is above hydrogen in the reactivity series. It forms a salt and H₂ with this dilute acid.','',true)
}
function keyFor(id,picks){
 if(id==='heat')return rate[picks[0]]===rate[picks[1]]?3:rate[picks[0]]>rate[picks[1]]?1:2;
 return picks.reduce((v,k,i)=>v+(result(id,k).positive?1<<i:0),0)
}
const predictionLabels=['Không mẫu nào|Neither','Chỉ A|A only','Chỉ B|B only','Cả hai|Both'];
function options(id){return id==='heat'?['','Mẫu A|Sample A','Mẫu B|Sample B','Cùng lúc|A tie']:predictionLabels}
function precursor(id){
 return ({oxygen:'Oxygen · đun nóng|Oxygen · heated',chlorine:'Chlorine · đun nóng|Chlorine · heated',sulfur:'Sulfur · đun nóng|Sulfur · heated',steam:'Hơi nước · nhiệt độ cao|Steam · high temperature',air:'Không khí ẩm · tua nhanh|Moist air · time-lapse',water:'Nước ở nhiệt độ thường|Water at room temperature'})[id]||cases[id].label
}
const pointers=[
 'Kim loại có thể biến dạng và giữ hình dạng mới. Độ dẻo giữa các kim loại có thể khác nhau. Vàng rất dễ dát mỏng.|Metals can retain a new shape. Their malleability varies. Gold is especially easy to flatten.',
 'Các kim loại dẫn điện ở mức độ khác nhau. Bạc dẫn điện tốt nhất trong các kim loại thông dụng. Phép thử này chỉ cho biết đèn có sáng hay không.|Metals vary in conductivity. Silver is the best electrical conductor among common metals. This test only shows whether a lamp lights.',
 'Hai thanh cùng kích thước, được gia nhiệt như nhau. Quan sát thứ tự rơi của chốt khi sáp nóng chảy. Màu nóng là quy ước.|The rods have equal dimensions and receive the same heating. Watch the pins fall as the wax melts. Colour indicates heating.',
 'Ánh kim dễ thấy trên bề mặt kim loại sạch. Thử đổi sang gạch hoặc gỗ rồi quét đèn một lần nữa.|Clean metal surfaces show their lustre best. Try brick or wood and sweep again.',
 'Với oxygen, nhiều kim loại tạo oxide. Với chlorine hoặc sulfur, sản phẩm thường là muối chloride hoặc sulfide.|Many metals form oxides with oxygen. With chlorine or sulfur they typically form chlorides or sulfides.',
 'Thử cùng mẫu sắt hoặc kẽm trong nước ở nhiệt độ thường rồi trong hơi nước ở nhiệt độ cao.|Compare the same iron or zinc sample in room-temperature water and in high-temperature steam.',
 'Thử thay kẽm bằng đồng, giữ nguyên dung dịch. Đừng chỉ nhìn màu, hãy tìm bọt khí trên mẫu.|Replace zinc with copper in the same type of solution. Look for bubbles on the sample as well as colour changes.',
 'Chỉ xét bề mặt kim loại sạch, có thể tiếp xúc với dung dịch. Màng oxide trên nhôm có thể làm chậm phản ứng thực tế.|This model assumes clean metal surfaces in contact with the solution. The oxide layer on aluminium may delay a real reaction.'
];
// Vector drawing helpers. All stages use the same 720 × 392 coordinate system.
const W=720,H=392,pi=Math.PI,tau=2*pi,cos=Math.cos,sin=Math.sin;
function mix(a,b,p){
 const n=parseInt(a.slice(1),16),m=parseInt(b.slice(1),16);
 return '#'+[16,8,0].map(j=>Math.round(((n>>j)&255)*(1-p)+((m>>j)&255)*p).toString(16).padStart(2,'0')).join('')
}
function artist(c){
 const save=()=>c.save(),restore=()=>c.restore();
 function paint(f,s,w=1){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
 function box(x,y,w,h,r,f,s,l){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,l)}
 function oval(x,y,rx,ry,f,s,l){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);paint(f,s,l)}
 function line(x,y,X,Y,s,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(null,s,w)}
 function shape(path,f,s,w=1){let p=new Path2D(path);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p}
 function label(str,x,y,size=23,col='#173d63',weight=700){
  c.fillStyle=col;c.font=weight+' '+size+'px Inter, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)
 }
 function stops(g,colors){colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
 const grad=(x,y,X,Y,...colors)=>stops(c.createLinearGradient(x,y,X,Y),colors);
 const vert=(y,h,...colors)=>grad(0,y,0,y+h,...colors);
 const horiz=(x,w,...colors)=>grad(x,0,x+w,0,...colors);
 const glow=(x,y,r,col,end='#ffffff00')=>oval(x,y,r,r,stops(c.createRadialGradient(x,y,0,x,y,r),[col,end]));
 const silver='#b6c8da',ink='#234665',white='#ffffff';
 const chrome=(x,w,k=silver)=>horiz(x,w,mix(k,'#1d3249',.52),k,mix(k,white,.78),k,mix(k,'#1d3249',.38));
 const metalBar=(y,h,k)=>vert(y,h,mix(k,'#1d3249',.12),mix(k,white,.78),k,mix(k,'#20364a',.22),k);
 function sparkle(x,y,r,col=white){
  save();c.translate(x,y);c.scale(r,r);shape('M0 -1 Q.08 -.1 .75 0 Q.09 .1 0 1 Q-.1 .1 -.75 0 Q-.12 -.12 0 -1',col);restore()
 }
 function shadow(x,y,w){oval(x,y,w,11,'#17314b14');oval(x,y,w*.8,8,'#122b4e22')}
 function backdrop(dark){
  box(0,0,W,H,0,vert(0,H,...(dark?['#0d213b','#1f4462','#345476']:['#d1eaf9','#e8f6fc','#f4fdff'])));
  for(let j=0;j<10;j++)line(j*84,0,j*84,305,dark?'#ffffff08':'#6097bc17',1.6);
  for(let j=0;j<4;j++)line(0,j*84,W,j*84,dark?'#ffffff08':'#6097bc17',1.6);
  for(let j=0;j<2;j++){
   save();c.translate(j?720:0,0);c.scale(j?-1:1,1);c.globalAlpha=dark?.08:.17;
   box(-8,120,150,10,3,'#45799d');box(-12,119,157,5,2,'#fffffe');
   for(let i=0;i<3;i++){const x=17+i*47,y=[36,55,74][i];box(x-15,y+13,34,104-y,6,'#70abcf');box(x-7,y,18,22,2,'#70abcf');box(x-10,y-2,24,9,2,'#477394');box(x-12,y+27,28,88-y,4,['#318cba','#26a396','#5d83c1'][i]);line(x-8,y+17,x-8,100,white,4)}
   restore()
  }
  box(0,300,W,5,0,dark?'#486383':'#c9e1f2');box(0,305,W,87,0,vert(305,87,...dark?['#25405b','#101e31']:['#bad7eb','#e2eff8']));
  line(360,16,360,372,dark?'#aedaf22e':'#668ab73d',1.5)
 }
 function down(x,y,t,dark=false){
  const b=y+sin(t*3)*4,col=dark?'#80ebfc':'#1d75c7';
  c.setLineDash([4,7]);line(x,b-14,x,b+13,col,3);c.setLineDash([]);line(x-8,b+7,x,b+16,col,4);line(x+8,b+7,x,b+16,col,4)
 }
 function swatch(k,x,y,w,h){
  const col=mat[k][1];box(x,y,w,h,Math.min(h/3,6),metal(k)||k==='steel'?metalBar(y,h,col):col,mix(col,ink,.6),2);
  if(k==='wood')for(let j=0;j<3;j++)line(x+6,y+6+j*h*.23,x+w-6,y+4+j*h*.23,'#713e2259',2);
  if(k==='glass'||k==='pvc'||k==='tile')line(x+5,y+5,x+w-6,y+5,'#ffffffba',3)
 }
 function bubbles(x,bottom,top,t,q,n,span=40){
  if(q<=0)return;
  for(let j=0;j<n;j++){
   const h=(t*.65+j*.618)%1,r=(3+(j*17)%6)*Math.min(1,8*q),a=x+sin(j*7.3)*span+6*sin(t*5+j),b=bottom-(bottom-top)*h;
   if(b<top||h>q*6)continue;
   oval(a,b,r,r,'#e6fbff80','#3f91c7',1.6);oval(a-r*.27,b-r*.34,r*.36,r*.3,white)
  }
 }

 function liquid(id,k,p,t,r){
  const acid=cases[id].station===6,water=id==='water',float=water&&['K','Na'].includes(k),nail=id==='cuso4'&&k==='Fe';
  const lowered=smooth(section(p,0,.19)),q=section(p,k==='Al'?.32:.19,1),active=q>0&&q<1;
  const fade=limit(q*1.32),entry=152+sin(p*60)*Math.max(0,1-Math.abs(p-.19)*17)*4;
  const clear='#e5f5fb',blue='#2ea5ed',green='#a3dcca';
  let start=id==='cuso4'?blue:id==='feso4'?green:clear,end=start;
  if(r.eq)end=k==='Fe'?green:id==='agno3'&&k==='Cu'?blue:k==='Ca'?'#f1f7fa':clear;
  const col=mix(start,end,fade),w=110;
  shadow(0,351,127);
  // Curved glass, a slightly tapered base, a wide elliptical lip and a spout.
  const wall='M-112 107 L-127 96 Q-122 93 -105 94 L110 94 L106 324 Q106 345 92 349 Q0 363 -92 349 Q-108 345 -108 323Z';
  shape(wall,'#ffffff54','#4075a1',3);
  save();c.clip(new Path2D(wall));
  box(-w-1,entry,224,205,0,vert(entry,198,mix(col,white,.33),col,mix(col,'#488cb9',.17)));
  oval(0,entry,110,11,mix(col,white,.4),'#ffffffee',2);oval(0,335,106,13,'#39628d16','#38658538',2);
  box(-112,93,224,265,0,horiz(-112,224,'#518eb852','#ffffff52','#ffffff05','#ffffff07','#5494b44a'));
  restore();
  const speed=k==='Mg'?.83:k==='Zn'?.53:k==='Al'?.71:.34;
  const xpos=float?sin(q*(k==='K'?22:15))*55*sin(pi*q):0;
  const dissolve=acid&&r.gas?1-speed*q:water&&r.gas?1-(float?1:.68)*limit(q*1.12):1;
  // Keep the same support level and sample dimensions while moving.
  const from=nail?87:water?47:57;
  const rest=float?151:water?337-20*dissolve:nail?264:335-54*dissolve;
  const y=from+(rest-from)*lowered;
  if(!p){down(58,48,t);oval(0,entry,55,8,'#3d91d612','#6298cb75',2)}
  save();c.translate(xpos,y);
  if(!water)c.rotate(-.12-.11*lowered);
  if(water){
   if(dissolve>.02){const rad=20*dissolve;box(-rad,-rad,2*rad,2*rad,rad*(float?.23+q*.76:.33),chrome(-rad,rad*2,mat[k][1]),ink,1.7)}
  }else if(nail){
   box(-9,-76,18,124,3,chrome(-9,18,mat[k][1]),'#364960',1.5);
   box(-21,-77,42,10,3,metalBar(-77,10,mat[k][1]),'#364960',2);
   shape('M-9 46L0 70 9 46Z',chrome(-9,18,mat[k][1]),'#364960',1.2)
  }else{
   const a=27*(.45+.55*dissolve),b=50*dissolve;
   box(-a,-b,a*2,b*2,5,chrome(-a,2*a,mat[k][1]),mix(ink,mat[k][1],.3),2);
   line(-a+5,-b+5,-a+5,b-5,'#ffffff9a',2.4);
   if(b>=19)label(k,1,0,22,'#263749')
  }
  if(deposits[id]&&r.eq){
   for(let j=0;j<Math.floor(114*fade);j++){
    const x=sin(77*j)*(nail?11:28),b=(j*41%94)-47,rx=3+(j*7%4);
    if(id==='agno3'){
     const sign=x>0?1:-1;
     for(let i=0;i<3;i++)line(x,b,x+sign*rx*2.6,b+rx*(i-1)*2.3,i===1?white:'#8592a9',3)
    }
    oval(x,b,rx,rx,mix(r.color,j%3?'#583529':white,.16),mix(r.color,'#303546',.45),.8)
   }
  }
  restore();
  save();c.clip(new Path2D(wall));
  if(r.gas&&active&&dissolve>.04){
   if(float){
    glow(xpos,149,46*(1-q),k==='K'?'#ca93ffcc':'#ffb423a8');
    for(let j=0;j<4;j++){let a=(q*9+j*.24)%1;oval(xpos,153,8+36*a,2+9*a,null,'#fffffff0',2*(1-a))}
    bubbles(xpos,166,141,t,q,12,22)
   }else bubbles(0,y+5,entry,t,q,water?23:Math.round(36*speed),water?20:30)
  }
  if(r.gas&&active&&q>.1&&(!float||q<.85)){
   const bx=float?xpos>0?xpos-60:xpos+60:34;
   box(bx-24,entry-48,48,35,15,'#f2fbffef','#9dcbea',1.2);label('H₂',bx,entry-30,22,'#1c638b')
  }
  box(-111,entry,224,202,0,horiz(-111,224,'#195d9b40','#ebffff19','#ebffff00','#91daff14','#164e7e32'));
  box(-97,110,10,201,5,'#ffffffaf');box(-80,120,4,167,2,'#ffffff77');box(90,103,7,203,3,'#ffffffaa');
  for(let j=0;j<10;j++)line(j%2?79:65,124+20*j,94,124+20*j,'#28557bb3',2.3);
  restore();
  shape('M-126 96Q-10 116 110 94',null,'#5a91b6',2.7);shape('M-104 329 Q-104 350 86 342',null,'#ffffffcc',4);
  if(!p){box(-48,198,96,70,15,'#ffffff50','#ffffffcc',2);label(id==='water'?'H₂O':id==='hcl'?'HCl':id==='h2so4'?'H₂SO₄':cases[id].label.split('|')[0],0,234,24,'#255577')}
 }
 function vessel(id,k,p,t,r){
  const sulfur=id==='sulfur',cl=id==='chlorine',steam=id==='steam',heated=smooth(section(p,.02,.23)),q=section(p,.23,.96),react=!!r.eq;
  const shine=react?limit(8*q)*limit(4*(1-q)):0;
  const base=cl?'#c7ce49':steam?'#bcd3f2':'#9dc6ed',fog=cl&&react?mix(base,r.color,limit(q*1.45)):base;
  const wall='M-51 118L-51 153Q-51 165 -61 182L-129 307Q-148 350 -92 351L92 351Q148 350 129 307L61 182Q51 165 51 153L51 118Z';
  shadow(0,355,143);
  box(-136,348,272,26,10,metalBar(348,26,'#52657f'),'#132940',3);
  box(-114,355,228,7,4,heated?'#f59949':'#a1c4dd');
  shape(wall,'#94d4ff18','#98c6ea',3);
  save();c.clip(new Path2D(wall));c.globalAlpha=cl?.68:.23;box(-140,116,280,241,1,vert(116,234,'#c5e3ff26',fog,fog));restore();
  if(sulfur)shape('M-112 340 Q-5 293 112 340 Q0 350 -112 340Z',mix('#fbdb4b',react?r.color:'#e9a838',q));
  if(!p)down(78,82,t,true);
  let y=51+heated*(sulfur?249:180);
  save();c.translate(0,y);
  box(-3,-286,6,275,3,chrome(-3,6));const cork=sulfur?-206:-137;box(-57,cork,114,24,6,metalBar(cork,24,'#ac6440'),'#6e4025',2);
  const loop=k==='Fe'&&(id==='oxygen'||cl);
  if(loop)for(let j=0;j<6;j++)oval(0,-24+j*8,17,7,null,shine>.3?'#ffe683':mix('#d3d9e4',r.color||'#b1bfd0',q),4);
  else {
   const color=react?mix(mat[k][1],r.color,q):mat[k][1];
   if(k==='Al'&&id==='oxygen'){
    for(let j=0;j<32;j++)oval(sin(16*j)*18,cos(j*55)*15,3,3,color)
   }else box(-21,-20,42,38,7,chrome(-21,42,color),'#1a3955',1.6);
   shape('M-36 11Q0 40 36 11L39 18Q0 47 -39 18Z',metalBar(10,26,silver),'#3f556c',1.5)
  }
  restore();
  if(steam||cl||react){
   save();c.clip(new Path2D(wall));
   if(steam||cl||react&&k==='Fe')for(let j=0;j<12;j++){
    const v=(j*.25+t*.42+j*.185)%1;c.globalAlpha=heated*(1-v)*(steam?.46:cl?.25:.19);
    glow(sin(j*5+t*.82)*62,324-v*183,60,steam?'#ecf9ff':cl?fog:'#b8683c')
   }
   c.globalAlpha=1;
   if(shine>0&&!steam){
    const cold=id==='oxygen'&&k==='Cu',sz=cold?43:loop?64:79;
    c.globalAlpha=shine;glow(0,y,1.6*sz,cold||sulfur||loop?'#ff7b23':k==='Al'||k==='Mg'?'#ccedff':'#ffbd3a');
    if(!cold){
     glow(0,y,sz*.89,white);glow(0,y,sz*(.42+.04*sin(t*17)),k==='Na'?'#ffeb80':white);
     for(let j=0;j<29;j++){
      const d=(j*.452+t*.92+(loop?.18:0))%1,a=5.36*j,h=(loop?102:78)*d;
      c.globalAlpha=(1-d)*shine;line(cos(a)*h,sin(a)*h+y+31*d*d,cos(a)*(h+8),sin(a)*(h+9)+y+31*d*d,j%3?(loop?'#ff9735':k==='Al'||k==='Mg'?'#c7ecff':'#ffcd4a'):white,2.6)
     }
    }
   }
   c.globalAlpha=1;
   if(react){
    const col=(k==='Zn'&&q<.88&&id==='oxygen')?'#f9de55':r.color;
    for(let j=0;j<Math.round(90*q);j++){
     const drop=limit((q-j/90)*8+section(q,.85,1)),x=sin(1.83*j)*86*drop,yp=(1-drop)*y+drop*(336-(j%5)*2.4);
     oval(x,yp,4,3,j%3?col:mix(col,'#adb6c8',.32))
    }
   }
   restore()
  }
  if(steam&&q>0&&react){label('H₂ ↑',107,118,25,'#b2f4ff');if(q<1)bubbles(99,100,35,t,q,10,12)}
  shape('M-42 127L-42 152Q-42 174 -54 194L-112 303',null,'#ffffff8c',7);
  line(67,212,117,304,'#dbf5ff9c',4);
  box(-58,108,116,14,5,'#d4f5ff36','#d9efff',2.5);
  if(p<.12)label(steam?'H₂O':sulfur?'S':cl?'Cl₂':'O₂',0,251,38,white)
 }

 function plate(k,p,t,id,r){
  const air=id==='air',col=mat[k][1],shine=metal(k),x=-126+252*p;
  shadow(0,318,141);
  box(-135,275,270,39,10,metalBar(275,39,'#44648a'),'#223955',2);
  box(-121,144,242,145,18,metalBar(144,145,mix(col,ink,.5)),ink,2);
  const pane=new Path2D();pane.roundRect(-121,132,242,145,16);
  save();c.clip(pane);
  box(-124,129,248,149,0,shine?grad(-120,127,120,260,mix(col,ink,.25),col,mix(col,white,.48),col,mix(col,ink,.19),col):col);
  for(let j=0;j<60;j++){
   if(k==='wood')line(-120,135+j*2.4,120,144+j*2.5,'#75432044',2);
   else if(!shine)oval(sin(j*17)*114,204+cos(j*77)*70,2,2,'#3d211f37');
   else line(-124,132+j*2.4,122,132+j*2.4,'#ffffff16',1)
  }
  if(air&&r.positive){
   if(r.eq){
    c.globalAlpha=p*.45;box(-130,110,260,173,0,'#a0b6c0');c.globalAlpha=1;
    box(-123,133,246,8*p,0,'#d3eeff');line(-120,141,119,141,'#508cae',p*3)
   }else{
    for(let j=0;j<280*p;j++){
     const a=(j*197%239)-120,b=135+(j*57%144);
     oval(a,b,5+p*12,3+p*10,mix(r.color,j%4?ink:white,(j%7)*.07)+'cf')
    }
   }
  }else if(shine){
   save();c.translate(air?52:x,200);c.rotate(.41);
   box(-50,-110,100,223,1,horiz(-50,100,'#ffffff00','#ffffff30','#ffffffcf','#ffffff00'));box(3,-110,9,224,0,'#ffffff88');
   restore();sparkle(air?50:x,170,12+6*(.5+.5*cos(t*3)))
  }else glow(x,189,148,'#ffeec447');
  restore();
  if(!air){
   save();c.translate(x*.79,55);c.rotate(-.32+.64*p);
   shape('M-20 22 L-78 173 78 173 20 22Z',vert(25,148,'#fffdd2ce','#fff9bd08'));
   box(-15,-39,30,50,7,chrome(-15,30,'#476ca8'));box(-23,-8,46,24,7,chrome(-23,46,'#456b9a'));box(-28,8,56,22,6,chrome(-28,56,'#335988'));
   line(-22,29,22,29,'#fffac7',7);glow(0,32,34,'#fff89b');restore()
  }else{
   const h=62,a=p*tau;
   oval(0,h,33,33,'#f6fcff','#729dbb',3);line(0,h,0,h-22,ink,4);line(0,h,21*sin(a),h-21*cos(a),'#095dc9',4);oval(0,h,4,4,ink)
  }
 }
 function mechanical(k,p,id,t,r){
  const soft=k==='gum',yielded=r.positive,relax=soft?1-smooth(section(p,.72,.96)):1;
  shadow(0,328,136);box(-141,288,282,43,8,metalBar(288,43,'#587189'),ink,2);box(-137,289,274,10,4,'#a7bac9');
  if(id==='wire'){
   const pull=smooth(section(p,.08,.68))*relax;
   swatch(k,-127+64*pull,189,109-64*pull,43);
   swatch(k,-18,204,50+pull*86,13);
   box(-33,151,39,139,6,chrome(-33,39),ink,3);box(-37,283,57,9,3,'#446384');
   grip(29+pull*84,210,-1);
   if(!p){line(48,139,118,139,'#2568ad',3);shape('M116 130 130 139 116 148Z','#2568ad')}
  }else if(id==='bend'){
   const q=smooth(section(p,.12,.72)),bend=q*relax;
   box(-121,170,95,119,6,chrome(-121,95,'#5f7790'),ink,2);
   swatch(k,-127,141,107,27);
   box(-107,104,50,91,6,metalBar(104,91,'#445f79'),ink,2);oval(-82,128,8,8,'#b7d6e5',ink,2);
   if(yielded||soft){
    const path=`M-26 154 Q32 154 ${99-73*bend} ${154+107*bend}`;
    shape(path,null,ink,28);shape(path,null,metalBar(134,150,mat[k][1]),24)
   }else{
    save();c.translate(-24+q*42,154+q*101);c.rotate(.42*q);swatch(k,0,-13,113,26);restore();
    if(q>.2)sparkle(-17,154,15*(1-q),'#da7612')
   }
   if(!q)down(48,87,t);
   const px=99-73*q,py=124+107*q-112*section(p,.74,1);
   box(px-11,py-75,22,79,5,chrome(px-11,22));box(px-27,py,54,17,5,'#205e9e')
  }else{
   const strokes=p*3,done=Math.floor(strokes),phase=strokes-done,impact=smooth(section(phase,.34,.49)),
    raise=smooth(section(phase,.53,.92)),hit=impact-raise;
   const q=yielded?(done+impact)/3:soft?hit*.7:0,w=142+95*q,h=70*142/w;
   if(!yielded&&!soft&&p>=.16){
    let frac=smooth(section(p,.16,.35));for(let j=0;j<6;j++){
     save();c.translate((j-2.5)*(24+17*frac),254+frac*(19-13*(j%2)));c.rotate(((j%3)-1)*frac*.54);
     shape('M-14 -13L4 -27 17 -7 10 12 -13 15Z',mat[k][1],mix(ink,mat[k][1],.36),2);restore()
    }
   }else swatch(k,-w/2,288-h,w,h);
   if(!p)down(0,162,t);
   if(hit>.85&&yielded)for(let side of [-1,1])sparkle(side*73,222,14,'#e98720');
   const y=104+(288-h-104)*hit;
   save();c.translate(0,y-33);c.rotate(-.25*(1-hit));
   box(-14,-12,149,24,7,metalBar(-12,24,'#b67339'),'#704623',2);
   box(-48,-46,91,74,9,metalBar(-46,74,'#5b7893'),ink,3);box(-53,14,101,20,4,chrome(-53,101),ink,2);restore()
  }
 }
 function grip(x,y,d){
  save();c.translate(x,y);c.scale(-d,1);
  for(let a of [-1,1]){line(7,0,42,a*34,'#314e6b',13);line(25,a*18,44,a*35,'#116bc6',11);line(-10,a*9,10,a*9,'#456584',9)}
  oval(7,0,10,10,chrome(-3,20),ink,2);restore()
 }
 function circuit(k,p,t,r,closed){
  const on=closed&&r.positive;
  box(-147,20,294,339,24,vert(20,339,'#284560','#132941'),'#4e7193',2);
  const wire='M-21 301 H-113 V96 H-36 M36 96H113 V301H21';
  shape(wire,null,'#082036',11);shape(wire,null,on?'#35d8c9':'#91b3c8',6);
  swatch(k,-43,284,86,34);
  for(let x of [-45,45])box(x-8,280,16,42,5,chrome(x-8,16),ink,1.8);
  box(-126,160,26,104,5,chrome(-126,26,'#255b8a'),ink,2);
  box(-126,156,26,41,4,chrome(-126,26,'#eda747'));label('+',-113,176,21,ink);label('−',-113,245,21,white);
  if(on){
   save();c.setLineDash([5,19]);c.lineDashOffset=-t*46;shape('M-50 301 H-113 V269 M-113 150V96 H-47 M47 96H113 V143 M113 260V301H50',null,'#dbfff8',4);restore()
  }
  box(94,149,38,106,8,'#142b40');
  for(let y of [165,240])oval(113,y,8,8,'#ffc556',ink,2);
  const a=closed?0:.72;
  line(113,240,113-76*sin(a),240-76*cos(a),'#f7ac46',10);
  oval(113-76*sin(a),240-76*cos(a),9,9,'#ffd992');label('K',61,226,25,'#daeeff');
  if(!closed){oval(76,177,38,38,'#ffcd5b13','#ffd073bb',2)}
  if(on){glow(0,101,113,'#ffbb1bd9');for(let j=0;j<10;j++){let a=tau*j/10;line(61*sin(a),98+61*cos(a),73*sin(a),98+73*cos(a),'#ffdf66',4)}}
  box(-27,128,54,42,10,chrome(-27,54),ink,2);for(let y of [137,147,157])line(-26,y,26,y,ink,3);
  oval(0,90,44,48,on?'#fff5af':'#88b2ca99',on?'#fff7b5':'#b7d4e4',3);
  shape('M-12 131 L-19 86 -7 98 0 84 7 98 19 86 12 131',null,on?'#ed9026':'#bfd8e6',4);
  oval(-18,69,8,14,'#ffffff8f');if(on)glow(0,88,47,'#fffef8');
  label(symbol(k),0,257,23,white)
 }
 function heat(k,p,j){
  const x0=160,y=93+j*180,a=heatedPart(k,p);
  box(125,y+72,528,12,5,metalBar(y+72,12,'#607d96'));
  box(570,y-2,35,77,5,chrome(570,35));box(546,y+65,83,9,3,ink);
  swatch(k,120,y-13,515,29);
  save();c.globalAlpha=.82;
  const len=468*a;if(len>0)box(126,y-13,len,29,5,horiz(126,len,'#ed2a14','#ff7c1b','#ffd62c','#ffef8400'));restore();
  for(let i=0;i<3;i++){
   const x=264+i*124,drop=section(a,.22+i*.235,.31+i*.235);
   oval(x,y+16,12-7*drop,9-6*drop,'#fff5c6','#ba8958',2);
   const yy=y+17+33*drop**2;line(x,yy,x,yy+15,ink,4);oval(x,yy+14,9,7,chrome(x-9,18,'#5b6b84'),ink,1)
  }
  box(63,y-38,97,100,14,metalBar(y-38,100,'#35536d'),ink,2);
  const red=p>0?'#ff8939':'#35dfb3';
  box(80,y-21,64,66,9,'#122c46');oval(112,y+12,19,19,null,red,5);line(112,y-10,112,y+9,red,5);
  if(p>0)glow(x0,y,82,'#ff701459');label((j?'B':'A')+'  ·  '+k,232,y-49,24,ink);
  label(heatedLabel(k,p),485,y-48,21,'#335774',600)
 }
 function draw(s,t,closed){
  const mode=equip(s.id),dark=['vessel','circuit'].includes(mode);
  c.lineJoin='round';c.lineCap='round';backdrop(dark);
  if(mode==='heat'){box(0,0,W,H,0,vert(0,H,'#e3f4ff','#dceffc'));line(25,190,695,190,'#a4bfdb')}
  for(let j=0;j<2;j++){
   const k=s.picks[j],r=result(s.id,k),p=s.pos;
   save();if(mode!=='heat')c.translate(j?540:180,0);
   switch(mode){
    case'heat':heat(k,p,j);break;
    case'circuit':circuit(k,p,t,r,closed);break;
    case'air':case'gloss':plate(k,p,t,mode,r);break;
    case'liquid':liquid(s.id,k,p,t,r);break;
    case'vessel':vessel(s.id,k,p,t,r);break;
    default:mechanical(k,p,mode,t,r)
   }
   restore()
  }
 }
 return draw
}


// UI and observations. A guess is optional and is never used to start a run.
const mark=(v,b)=>v===b?'aria-pressed="true"':'aria-pressed="false"';
const btn=(key,msg,cls='',more='')=>`<button type="button" data-metal="${key}" class="mx-btn ${cls}" ${more}>${msg}</button>`;
const icon=d=>`<svg class="icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
const badge=j=>`<i class="mx-badge mx-${j}">${'AB'[j]}</i>`;
const useCases=[
 ['Em chọn kim loại nào cho lõi dây điện gia đình vì dẫn điện tốt và dễ kéo sợi?|Which metal is a good conductor and easily drawn into household wiring?',['Fe','Cu','Zn'],1,'Đồng dẫn điện tốt và dễ kéo sợi. Lớp nhựa bên ngoài giúp cách điện.|Copper conducts electricity well and can be drawn into wire. Plastic insulation surrounds it.'],
 ['Cần làm một chiếc nồi nhẹ, dẫn nhiệt tốt. Em chọn kim loại nào?|Which metal would you use to make a lightweight pan that transfers heat well?',['Al','Fe','Au'],0,'Nhôm nhẹ, dễ tạo hình, dẫn nhiệt tốt. Lớp oxide trên bề mặt còn giúp bảo vệ nhôm.|Aluminium is light, easy to shape and conducts heat well. Its oxide film also helps protect it.'],
 ['Trang sức cần giữ ánh kim lâu trong không khí, dễ dát mỏng. Em chọn gì?|Which metal stays shiny in air and is easily beaten into thin sheets for jewellery?',['Cu','Fe','Au'],2,'Vàng rất dẻo và khó bị oxi hóa trong không khí. Vàng trang sức thường được pha thêm kim loại khác để tăng độ cứng.|Gold is very malleable and resists oxidation in air. Jewellery often uses gold alloys for greater hardness.'],
 ['Kim loại nào là thành phần chính của thép dùng làm khung cầu?|Which metal is the main component of steel in a bridge?',['Fe','Al','Cu'],0,'Sắt là thành phần chính của thép. Độ bền của thép giúp khung cầu chịu lực.|Iron is the main component of steel. Steel is strong enough to support bridge structures.'],
 ['Kim loại nào dẫn điện và dẫn nhiệt tốt nhất trong ba mẫu này?|Which of these metals is the best conductor of both heat and electricity?',['Al','Ag','Cu'],1,'Bạc dẫn điện và dẫn nhiệt rất tốt. Giá thành khiến bạc ít được dùng cho dây dẫn gia đình.|Silver is an excellent conductor of both heat and electricity. Its cost limits its use in household wiring.'],
 ['Kim loại nào ở thể lỏng tại 25 °C?|Which of these metals is liquid at 25 °C?',['W','Ag','Hg'],2,'Thủy ngân (Hg) có nhiệt độ nóng chảy rất thấp. Đây là ví dụ cho thấy kim loại có thể ở thể lỏng tại nhiệt độ phòng.|Mercury (Hg) has a very low melting point. It is an example of a metal that is liquid at room temperature.'],
 ['Kim loại nào có nhiệt độ nóng chảy cao nhất, từng được dùng làm dây tóc bóng đèn?|Which has the highest melting point and has been used for light bulb filaments?',['Cu','W','Fe'],1,'Tungsten (W) có thể nóng sáng ở nhiệt độ cao mà chưa nóng chảy.|Tungsten (W) can glow at a high temperature without melting.']
];
function applications(panel,book){
 const box=document.createElement('div');box.className='mx-app';
 $('#journal',panel).after(box);
 const a=book.metalsQ??={index:0,picks:[]};
 function update(){
  const i=a.index,[q,choices,right,why]=useCases[i],chosen=a.picks[i],done=chosen!=null;
  const score=a.picks.filter((v,k)=>useCases[k][2]===v).length;
  box.innerHTML=`<div class="spread"><h3>${ico('star')}${T('Chọn vật liệu','Choose a material')} · ${i+1}/${useCases.length}</h3><b>${T('Đúng','Correct')} ${score}/${useCases.length}</b></div>
   <p>${both(q)}</p><div class="mx-answer">${choices.map((k,j)=>btn('pick'+j,mat[k]?full(k):k==='W'?'W · Tungsten':T('Hg · Thủy ngân','Hg · Mercury'),done?(j===right?'mx-yes':j===chosen?'mx-no':''):'',done?'disabled':'')).join('')}</div>
   <div role="status">${done?`<b>${chosen===right?T('Chính xác!','Correct!'):T('Hãy xem ô màu xanh.','Look at the green option.')}</b> ${both(why)}`:''}</div>
   ${done?btn('next',i===useCases.length-1?T('Làm lại thử thách','Try again'):T('Câu tiếp theo','Next question'),'mx-blue'):''}`
 }
 box.onclick=e=>{
  const action=e.target.closest('[data-metal]')?.dataset.metal;
  if(!action)return;
  if(action==='next'){if(++a.index>=useCases.length){a.index=0;a.picks=[]}}
  else if(a.picks[a.index]==null)a.picks[a.index]=+action.slice(-1);
  update()
 };
 update()
}
function log(v){
 if(v.length!==3)return '';
 const [id,a,b]=v,mode=cases[id];
 if(!mode?.list?.includes(a)||!mode.list.includes(b))return '<td>—</td><td>—</td>';
 return `<td>${tr(props[mode.station][0])} · ${tr(precursor(id))}<br>A · ${full(a)}<br>B · ${full(b)}</td><td>${[a,b].map((k,j)=>{
  const r=result(id,k);
  return `<div><b>${'AB'[j]}</b> · ${id==='heat'?heatedLabel(k):tr(r.short)}${r.eq?' · '+r.eq:''}</div>`
 }).join('')}${id==='heat'?(a===b?tr(options(id)[3]):T('Chốt rơi trước ở ','First pin released on ')+tr(options(id)[keyFor(id,[a,b])])):''}</td>`
}
function mount(root,book){
 const s=book.metals??=def(),tried=book.metalsSeen??=new Set(),last=book.metalsLast??={};
 const panel=root.closest('.expPanel'),grid=root.closest('.expGrid'),host=$('.knobs',grid),actions=$('.actions',host),readings=$('#instruments',grid);
 panel.classList.add('direct-lab','mx-lab');
 const record=$('[data-act=record]',actions),why=$('#labWhy',panel),find=why.closest('.labFinding');
 $('[data-act=animateLab]',actions)?.remove();
 const nav=document.createElement('div'),ui=document.createElement('div');nav.className='mx-nav';ui.className='mx-ui';
 grid.prepend(nav);host.replaceChildren(ui,actions);
 $('.task',panel).innerHTML=both('So sánh hai mẫu trong cùng điều kiện. Em có thể dự đoán trước rồi kiểm tra bằng thí nghiệm ảo.|Compare two samples under the same conditions. Make a prediction, then test it in the virtual lab.');
 nav.innerHTML=[0,1].map(g=>`<div><div class="mx-group"><b>${g?T('Tính chất hóa học','Chemical properties'):T('Tính chất vật lí','Physical properties')}</b><span id="mx-count${g}"></span></div>
  <div class="mx-tabs">${props.map(([label,d],i)=>Math.floor(i/4)===g?btn('station'+i,icon(d)+tr(label)+'<i></i>','mx-tab'):'').join('')}</div></div>`).join('');
 root.innerHTML=`<div class="mx-screen">
  <div class="mx-scene-title" id="mx-title"></div>
  <div class="mx-labels" id="mx-labels"></div>
  <canvas class="mx-canvas" width="1440" height="784" tabindex="0" role="button"></canvas>
  <div id="mx-instruction"></div>
 </div>
 <div class="mx-time"><input id="mx-time" type="range" step="1" min="0" max="100" aria-label="${T('Tiến trình mô phỏng','Simulation progress')}"><output for="mx-time"></output></div>
 <div class="mx-transport">${btn('run','','mx-blue')}${btn('back',icon('M3 12a9 9 0 1 0 3-6L3 9m0-6v6h6')+T('Về đầu','Rewind'))}${btn('slow',T('Chậm','Slow'))}</div>`;
 const sel=x=>$(x,grid),key=x=>sel('[data-metal="'+x+'"]'),canvas=sel('canvas'),ctx=canvas.getContext('2d'),draw=artist(ctx);
 const slider=sel('#mx-time'),percent=sel('output'),go=key('run'),slow=key('slow'),tips=sel('#mx-instruction');
 const step=()=>cases[s.id],station=()=>step().station;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let motion=null,drag=null,rateSlow=false,raf=0,prev=0,elapsed=s.pos*duration(),paintAt=0,signature='',lastPercent=-1;
 ctx.setTransform(2,0,0,2,0,0);
 function seen(){
  for(let g=0;g<2;g++){
   const count=[...tried].filter(i=>Math.floor(i/4)===g).length;
   sel('#mx-count'+g).textContent=T('Đã thử ','Explored ')+count+'/4'
  }
  props.forEach((_,i)=>{
   const b=key('station'+i);b.setAttribute('aria-pressed',i===station());b.classList.toggle('mx-tried',tried.has(i))
  })
 }
 function samples(j){
  const k=s.picks[j];
  return `<div class="mx-choices mx-${j}"><div class="mx-field">${badge(j)}${T('Chọn mẫu','Select sample')}<b>${name(k)}</b></div>
   <div class="mx-switch ${step().list.every(metal)?'mx-symbols mx-n'+step().list.length:''}" role="group" aria-label="${T('Mẫu ','Sample ')+'AB'[j]}">${step().list.map(z=>btn('mat'+j+z,symbol(z),'mx-option',`${mark(k,z)} aria-label="${'AB'[j]} · ${full(z)}" title="${full(z)}"`)).join('')}</div></div>`
 }
 function allControls(){
  const id=s.id,st=station(),c=step(),group=modes(st);
  sel('#mx-title').innerHTML=`${icon(props[st][1])}${tr(precursor(id))}`;
  sel('#mx-labels').innerHTML=s.picks.map((k,j)=>`<span>${badge(j)}<b>${full(k)}</b></span>`).join('');
  tips.innerHTML=tr(c.gesture);canvas.setAttribute('aria-label',tr(c.gesture)+' '+T('Nhấn Enter để chạy hoặc dừng.','Press Enter to run or pause.'));
  canvas.classList.toggle('mx-x',['wire','gloss','air'].includes(id));canvas.classList.toggle('mx-click',['circuit','heat'].includes(id));
  const mode=group.length>1?`<div class="mx-field">${[T('Thao tác','Action'),'','','',T('Môi trường','Environment'),T('Điều kiện','Conditions'),T('Dung dịch','Solution'),T('Dung dịch','Solution')][st]}</div><div class="mx-switch mx-mode">${group.map(c=>btn('mode-'+c.id,tr(c.label),'',mark(c.id,id))).join('')}</div>`:'';
  ui.innerHTML=mode+samples(0)+samples(1)+`<div class="mx-predict">
   <div class="mx-field">${ico('bulb',18)}${T('Dự đoán','Predict')}<small>${T('Không bắt buộc','Optional')}</small></div>
   <p>${both(c.ask)}</p>
   <div class="mx-switch mx-guesses">${options(id).map((l,i)=>l?btn('guess'+i,tr(l),'',mark(s.guess,i)):'').join('')}</div>
   <div role="status" id="mx-feedback"></div></div>`;
  if(st>=4)ui.insertAdjacentHTML('beforeend',`<div class="mx-caution">${icon('M12 2 2 6v6q0 6 10 10 10-4 10-10V6Zm0 5v6m0 3v.1')}${T('Chỉ thực hành trên mô phỏng. Không tự thử với hóa chất thật.','Virtual experiment only. Do not try with real chemicals.')}</div>`);
  const tg=equip(id);canvas.style.background=tg==='vessel'||tg==='circuit'?'#182d47':'#d9effe';
  signature='';seen();paint();wake()
 }
 const finish=()=>s.pos>=1;
 function changes(){
  const id=s.id,c=step(),done=finish(),atStart=!s.pos,playing=!!motion,sw=id==='circuit';
  const tag=[id,done,atStart,playing,s.guess,rateSlow].join('-');
  if(signature===tag)return;
  signature=tag;
  if(done){tried.add(c.station);seen()}
  record.disabled=!done;
  slow.hidden=sw;slow.setAttribute('aria-pressed',rateSlow);
  slider.parentElement.hidden=sw;
  go.innerHTML=(playing?icon('M8 5v14M16 5v14'):ico('play',17))+
   (playing?T('Tạm dừng','Pause'):done?(sw?T('Mở khóa K','Open switches'):T('Chạy lại','Replay')):atStart?tr(c.action):T('Tiếp tục','Resume'));
  go.classList.toggle('mx-running',playing);
  $$('.mx-guesses button',ui).forEach(b=>{b.disabled=!atStart;b.setAttribute('aria-pressed',s.guess===+b.dataset.metal.slice(5))});
  const answer=keyFor(id,s.picks),accurate=s.guess===answer;
  const f=sel('#mx-feedback');
  f.className=done&&s.guess!=null?(accurate?'mx-correct':'mx-again'):'';
  f.textContent=done?(s.guess==null?T('Kết quả','Result'):accurate?T('Dự đoán đúng!','Correct!'):T('Cùng xem lại','Check again'))+' · '+tr(options(id)[answer]):'';
  tips.innerHTML=done?(sw?T('Bấm khóa K để ngắt mạch.','Tap K to break the circuits.'):T('Đổi mẫu hoặc kéo thanh thời gian để xem lại.','Change a sample or drag the timeline to review.')):atStart?tr(c.gesture):playing?T('Đang quan sát hai mẫu cùng lúc','Observing both samples together'):T('Kéo thanh thời gian hoặc bấm Tiếp tục.','Drag the timeline or press Resume.');
  readings.hidden=atStart;find.hidden=!done;
  if(atStart){readings.innerHTML='';why.innerHTML='';return}
  const models=s.picks.map(k=>result(id,k));
  readings.innerHTML=models.map((r,j)=>`<div class="mx-out mx-${j}"><div>${badge(j)}<strong>${done?(id==='heat'?heatedLabel(s.picks[j]):tr(r.short)):playing?T('Đang thử','Testing'):T('Tạm dừng','Paused')}</strong></div>${done&&r.eq?`<div class="mx-eq">${r.eq}</div>`:''}</div>`).join('');
  if(!done)return;
  why.innerHTML=`<div class="mx-details">${models.map((r,j)=>`<div class="mx-${j}"><h4>${badge(j)}${full(s.picks[j])}</h4>${r.eq?`<b class="mx-eq">${r.eq}</b>`:''}${both(r.detail)}</div>`).join('')}</div>
   <div class="mx-more">${id==='heat'?both(answer===3?'Hai thanh cùng chất, các chốt tương ứng rơi cùng lúc.|Identical rods release corresponding pins at the same time.':`Thanh ${s.picks[answer-1]} làm rơi chốt đầu tiên trước thanh ${s.picks[2-answer]}.|The first pin drops from ${s.picks[answer-1]} before it drops from ${s.picks[2-answer]}.`)+'<br>':''}${both(pointers[c.station])}</div>
   <div class="mx-note">${both('Thời gian, lượng chất và hiệu ứng được minh họa định tính. Chỉ so sánh hiện tượng trong điều kiện đang chọn.|Time, amounts and visual effects are illustrative. Compare observations only under the selected conditions.')}</div>`
 }
 function paint(){
  const val=finish()?100:Math.floor(s.pos*100+1e-8);if(val!==lastPercent){slider.value=val;percent.textContent=val+'%';lastPercent=val}
  changes();draw(s,elapsed,finish())
 }
 function wake(){
  if(!raf){prev=0;raf=requestAnimationFrame(frame)}
 }
 function frame(time){
  raf=0;
  if(!root.isConnected)return;
  const dt=prev?Math.min(750,time-prev):0;prev=time;
  if(motion){
   const ms=duration()*1000;
   s.pos=limit(s.pos+dt/ms/(rateSlow?2.4:1));elapsed=s.pos*ms/1000;if(finish())motion=null
  }else if(s.pos===0||s.id==='circuit')elapsed+=dt/1000;
  if(time-paintAt>(motion||s.id==='circuit'?32:66)||!motion&&s.pos>0){paintAt=time;paint()}
  if(motion||(!s.pos&&['beat','liquid','vessel','bend','gloss'].includes(equip(s.id))||s.id==='circuit'&&s.pos>0)&&!reduced.matches)raf=requestAnimationFrame(frame)
 }
 function rewind(clear=false){
  motion=null;s.pos=0;elapsed=0;drag=null;
  if(clear)s.guess=null;
  paint();wake()
 }
 function run(){
  if(motion){motion=null;paint();return}
  if(s.id==='circuit'){s.pos=finish()?0:1;paint();wake();return}
  if(finish()){s.pos=0;elapsed=0}
  motion=true;prev=0;paint();wake()
 }
 function change(id,picks){
  motion=null;drag=null;elapsed=0;
  last[station()]={id:s.id,picks:[...s.picks]};
  Object.assign(s,def(id));if(picks)s.picks=[...picks];allControls()
 }
 grid.addEventListener('click',e=>{
  const b=e.target.closest('[data-metal]');if(!b||b.disabled)return;
  const v=b.dataset.metal;
  if(v==='run')run();
  else if(v==='slow'){rateSlow=!rateSlow;paint()}
  else if(v==='back')rewind(true);
  else if(v.startsWith('station')){
   const next=+v.slice(7);
   if(next===station())return;
   const p=last[next];
   change(p?.id||modes(next)[0].id,p?.picks)
  }else if(v.startsWith('mode-')){
   const id=v.slice(5);if(id===s.id)return;
   const keep=s.picks.every(k=>cases[id].list.includes(k));
   change(id,keep?s.picks:null);key(v).focus({preventScroll:true})
  }else if(v.startsWith('mat')){
   const j=+v[3],k=v.slice(4);
   if(k===s.picks[j])return;
   const picks=[...s.picks];picks[j]=k;change(s.id,picks);key(v).focus({preventScroll:true})
  }else if(v.startsWith('guess')&&!s.pos){const n=+v.slice(-1);s.guess=s.guess===n?null:n;paint()}
 });
 slider.oninput=()=>{motion=null;s.pos=Number(slider.value)/100;elapsed=s.pos*duration();paint()};
 function duration(){return ({beat:3.8,wire:3,bend:3.1,gloss:3.8,air:4.5,heat:6.8})[s.id]||5.5}
 const local=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 canvas.onpointerdown=e=>{
  if(e.button!==0||drag||!e.isPrimary)return;
  const [x,y]=local(e);e.preventDefault();canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x,y,wasPlaying:!!motion,started:s.pos,mode:equip(s.id),moved:false};motion=null;canvas.classList.add('mx-held')
 };
 function move(e){
  if(!drag||e.pointerId!==drag.id)return;
  const [x,y]=local(e),dx=x-drag.x,dy=y-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;
  const mode=drag.mode;
  if(mode==='heat'||mode==='circuit')return;
  let pos;
  if(mode==='gloss'||mode==='air')pos=limit((x-(drag.x>360?360:0)-66)/228);
  else if(mode==='wire')pos=limit(dx/92)*.69;
  else if(mode==='beat')pos=limit(dy/116)*.165;
  else if(mode==='bend')pos=limit(dy/116)*.72;
  else pos=limit(dy/170)*(mode==='vessel'?.23:.19);
  s.pos=pos;elapsed=pos*duration();paint()
 }
 canvas.onpointermove=move;
 function up(e){
  if(!drag||e.pointerId!==drag.id)return;
  if(e.type==='pointerup')move(e);
  const d=drag;drag=null;canvas.classList.remove('mx-held');
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  if(e.type!=='pointerup'){s.pos=d.started;motion=d.wasPlaying;elapsed=s.pos*duration();paint();wake();return}
  if(!d.moved||d.mode==='circuit'||d.mode==='heat'){
   motion=d.wasPlaying;run();return
  }
  if(d.mode==='gloss'||d.mode==='air'){if(!finish())run();return}
  if(s.pos<.04)rewind();else run()
 }
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=up;
 canvas.onkeydown=e=>{
  if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)run()}
  if(s.id!=='circuit'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();slider.value=limit(s.pos+(e.key==='ArrowRight'?.05:-.05))*100;slider.oninput()}
 };
 allControls();applications(panel,book);
 return {grid,reset(){rateSlow=false;change(s.id)},wake,sample(){return [s.id,...s.picks]}}
}
lab.interactive={
 mount(book){const root=$('#lab');root.metals??=mount(root,book)},
 sample(book){return $('#lab')?.metals?.sample()??book.values},
 log,
 action(a,v,el,book){
  const bench=$('#lab')?.metals;if(!bench)return false;
  if(a==='labReset'){bench.reset();return true}
  if(a==='labBig'){
   const {grid}=bench,anchor=document.createComment('metal bench');
   grid.before(anchor);modal('<h2>'+txt(lab.title)+'</h2>','zoom direct-lab mx-lab');
   const d=$('#modal');d.append(grid);bench.wake();
   d.addEventListener('close',()=>{if(anchor.isConnected){anchor.replaceWith(grid);bench.wake()}else grid.remove()},{once:true});return true
  }
  return false
 }
};
})();
