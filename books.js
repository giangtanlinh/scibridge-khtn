'use strict';
// The domestic lesson is the curriculum anchor. These are topic references
// for original examples and language practice, not reprints of the exercises.
const readingBooks = {};
for(const year of [7,8,9]){
 readingBooks['c'+year] = {
  label:'Cambridge · Workbook '+year,
  title:'Cambridge Lower Secondary Science · English Language Skills Workbook '+year,
  author:'Mary Jones & Sally Burbeary', imprint:'Cambridge University Press, 2021 · 2nd edition'
 };
 readingBooks['o'+year] = {
  label:'Oxford · Student Book '+year,
  title:'Oxford International Lower Secondary Science · Student Book '+year,
  author:'Andrew Chandler-Grevatt, Jo Locke, Philippa Gardom-Hulme & Helen Reynolds', imprint:'Oxford University Press, 2023'
 };
}
readingBooks.cp = {
 label:'Cambridge · Checkpoint',
 title:'Cambridge Checkpoint Science · English Language Skills Workbook',
 author:'Mary Jones & Sally Burbeary', imprint:'Cambridge University Press, 2018 · 1st edition'
};
function attachReadings(index){
 for(const [id,refs,goal,[vi,en],alternatives,q,a,why] of bookUnits){
  const l=index[id];
  if(!l||l.reading)continue;
  const key=en.match(/\[([^\]]+)\]/)[1],line=en.replace('['+key+']',key),blank=en.replace('['+key+']','_____');
  const text=[vi,line];
  l.reading={goal,text,refs,key,base:l.quiz.length};
  const gap={kind:'gap',src:'vocab',extension:true,q:[blank,blank],
   a:[key,...alternatives].map(s=>[s,s]),why:text};
  // Keep both translations available, but never reveal the completed sentence before an answer.
  const applied={kind:'mc',src:'reading',extension:true,q,a,why};
  l.quiz.push(applied,gap);
 }
}
function bookPages(l,full=false){
 const groups=new Map();
 for(const ref of l.reading.refs){
  let [k,pp]=ref.split('.');
  if(!groups.has(k))groups.set(k,[]);
  groups.get(k).push(pp.replace('-','–'));
 }
 return [...groups].map(([k,pp])=>{
  const book=readingBooks[k],pages=pp.join(', ');
  const p=T('tr. ',/[,–]/.test(pages)?'pp. ':'p. ');
  return `<li><cite lang="en">${esc(full?book.title:book.label)}</cite> · <strong>${p}${esc(pages)}</strong></li>`
 }).join('')
}
// When a book supplies context or a method only, name that scope explicitly.
const bookTopics={
 '6-3':['Quan sát mẫu bằng kính lúp','Examining specimens with a hand lens'],
 '6-5':['Ghi số đo và đơn vị','Recording measurements and units'],
 '6-6':['Khối lượng và đơn vị đo','Mass and units'],
 '6-7':['Đo lặp lại và tính trung bình','Repeated readings and averages'],
 '6-28':['Vi khuẩn trong sữa chua','Bacteria in yoghurt'],
 '7-11':['Tốc độ và quãng đường','Speed and distance'],
 '7-27':['Hô hấp của hạt và thiết kế thí nghiệm','Seed respiration and planning an investigation'],
 '8-4':['Chất tan và nồng độ','Solutes and concentration'],
 '8-27':['Năng lượng và đơn vị joule','Energy and the joule'],
 '8-36':['Bài tiết urea','Urea excretion'],
 '8-39':['Làm mát nhờ bay hơi','Cooling by evaporation'],
 '8-42':['Khảo sát phân bố thực vật','Investigating plant distribution'],
 '8-45':['Môi trường sống và hệ sinh thái','Habitats and ecosystems'],
 '9-6':['Truyền tín hiệu trong sợi quang','Signal transmission through optical fibres'],
 '9-9':['Ảnh qua thấu kính và đánh giá phép đo','Lens images and evaluating measurements'],
 '9-22':['Methane và ethanol','Methane and ethanol'],
 '9-24':['Ứng dụng của polyethylene','Uses of polyethylene'],
 '9-34':['Đá vôi và sự phân huỷ carbonate','Limestone and carbonate decomposition'],
 '9-41':['Khái niệm đột biến','The concept of mutation']
};
function bookReferences(l,full=false){
 if(!l?.reading)return '';
 const topic=bookTopics[l.id];
 return `<div class="bk-ref"><span>${T('Tham khảo theo chủ đề','Topic references')}${topic?' · '+txt(topic):''}</span><ul>${bookPages(l,full)}</ul></div>`
}
function booksCatalogue(){
 const list=['c7','c8','c9','cp','o7','o8','o9'];
 return `<h3>${T('Sách tham khảo tiếng Anh','English-language references')}</h3>
 <p>${T('Mục tiêu luyện tập theo từng bài Khoa học tự nhiên trong bộ Kết nối tri thức với cuộc sống và Chương trình GDPT 2018. Các đoạn đọc, tình huống, số liệu và câu hỏi bổ sung do SciBridge biên soạn. Nguồn ghi theo chủ đề và số trang in trong sách. Số trên bìa sách tiếng Anh chỉ cấp độ của bộ sách đó.','Practice goals follow the 2018 Vietnamese curriculum and each Kết nối tri thức với cuộc sống lesson. SciBridge wrote the additional readings and questions, including the examples and data. Topic references use printed page numbers. The numbers in English book titles indicate levels in those series.')}</p>
 <ol class="bk-list">${list.map(k=>{const b=readingBooks[k];return `<li lang="en"><cite>${esc(b.title)}</cite><br>${esc(b.author)} · ${esc(b.imprint)}</li>`}).join('')}</ol>`
}
function bookDescription(){
 return `<p class="bk-summary">${T('Phần luyện thêm do SciBridge biên soạn theo mục tiêu từng bài, có tham khảo sách Cambridge và Oxford về chủ đề và cách dùng thuật ngữ tiếng Anh. Số trang ghi theo bản in.','SciBridge wrote the extra practice for each lesson goal, consulting Cambridge and Oxford books for topics and scientific English. References use printed page numbers.')}</p>`
}
function bookSearch(l,s){
 if(!l.reading)return false;
 const terms=l.reading.refs.map(r=>readingBooks[r.split('.')[0]].title);
 return fold([...terms,l.reading.key,...l.reading.goal].join(' ')).includes(s);
}
function bookReading(l){
 if(!l.reading)return '';
 const r=l.reading;
 const line=i=>{
  const safe=txt(r.text,i);
  return `<div class="bk-line" lang="${sublang(i)}"><p>${i?safe.replace(esc(r.key),s=>'<mark>'+s+'</mark>'):safe}</p>${readBtn(r.text[i],i)}</div>`
 };
 return `<section class="bk-card" id="doc-them" aria-labelledby="bk-heading">
 <div class="bk-lesson"><h2 id="bk-heading">${ico('book',19)}${T('Đọc thêm','Further reading')} <i>·</i> <span lang="en">Science in English</span></h2>
 <h3>${dual(r.goal)}</h3>
 ${line(lang)}${parallel?line(1-lang):''}
 </div><div class="bk-notes">
 ${bookReferences(l)}
 ${button('bookMode',ico('practice',18)+T('Luyện 2 câu mới','Practise 2 new questions'),'primary','books')}
 <small>${T('Vận dụng và điền từ tiếng Anh','Application and English gap-fill')}</small>
 </div></section>`
}
function bookQuizNav(l){
 if(!l.reading)return '';
 const on=test?.type==='books';
 return `<div class="bk-switch">${[['mixed',T('Cả bài','Full lesson')+' · '+l.quiz.length],['books',T('Luyện thêm','Extra practice')+' · 2']].map(([k,label])=>{
  const current=on===(k==='books');
  return button('bookMode',label,current?'active':'',k,`aria-pressed="${current}" ${current?'disabled':''}`)
 }).join('')}<span>${on?T('Điểm luyện thêm được ghi riêng.','Extra practice is scored separately.'):T('Đã gồm 2 câu luyện thêm.','Includes both extra questions.')}</span></div>`
}
function switchBookMode(mode){
 if(!here?.reading)return;
 const on=mode==='books';
 test=on?makeTest([here],2,'books'):fullTest(here);
 pane='quiz';flash=null;
 history.replaceState(null,'',lessonURL(here)+(on?'/luyen-them':'/quiz'));
 lastHash=location.hash;refreshArea()
}
