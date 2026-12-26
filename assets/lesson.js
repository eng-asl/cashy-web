const unit=Number(document.body.dataset.unit);
let mode=query.get('mode')==='article'?'article':'interactive';
let picked=-1;
const values={amount:1000,fee:15,withdraw:50,members:5,contribution:40};
const labIntro={
  ar:['غيّر المبلغ أو الرسوم. الإيصال قدامك هيحسب اللي هيتخصم منك.','اسحب من رصيد البنك وشوف إيه اللي بيتغيّر في الكاش وإيه اللي بيفضل ثابت.','غيّر عدد المشتركين أو قسط الفرد واحسب القبضة الشهرية.'],
  en:['Adjust the amount or the fee. The receipt shows what leaves your wallet.','Move money from bank to cash and see which balance stays the same.','Change the group size or the contribution to see the monthly payout.'],
  fr:['Modifiez le montant ou les frais. Le reçu indique le débit total.','Retirez de l’argent du compte et observez les soldes et leur total.','Modifiez le nombre de participants ou la cotisation pour calculer la cagnotte.'],
  de:['Ändere den Betrag oder die Gebühr. Der Beleg zeigt die gesamte Abbuchung.','Hebe Geld vom Konto ab und beobachte die Einzelbeträge und die Summe.','Ändere die Gruppengröße oder den Beitrag und sieh, wie sich die Auszahlung verändert.']
};
function currency(n,code){
  return new Intl.NumberFormat(locales[language],{style:'currency',currency:code,currencyDisplay:'narrowSymbol',maximumFractionDigits:0,minimumFractionDigits:0}).format(n);
}
function factor(){return language==='ar'?10:1}
function localAmount(n){return currency(n*factor(),copy.walletCode)}
function result(){
  const rows=[], shares=[];
  let main,label=h.out[unit];
  if(unit===0){
    rows.push([h.amount[0],currency(values.amount,'SAR')],[h.other[0],currency(values.fee,'SAR')]);
    shares.push(values.amount,values.fee); main=currency(values.amount+values.fee,'SAR');
  }else if(unit===1){
    const bank=300-values.withdraw,cash=20+values.withdraw;
    rows.push([h.other[1],localAmount(bank)],[h.out[1],localAmount(cash)]);
    shares.push(bank,cash);main=localAmount(bank+cash);label=h.total;
  }else{
    rows.push([h.amount[2],number(values.members)],[h.other[2],localAmount(values.contribution)]);
    shares.push(...Array(values.members).fill(1));main=localAmount(values.members*values.contribution);
  }
  id('receipt-lines').replaceChildren(...rows.map(([name,value])=>{
    const row=make('div',undefined,'receipt-row');row.append(make('span',name),make('b',value));return row;
  }));
  id('visual').classList.toggle('circle',unit===2);
  id('visual').replaceChildren(...shares.filter(n=>n>0).map(n=>{const segment=make('span');segment.style.flex=String(n);return segment}));
  id('result-label').textContent=label;id('result-value').value=main;
}
function control(key,label,min,max,step,format){
  const box=make('div',undefined,'range'),caption=make('label',label),out=make('output');
  const input=make('input');input.type='range';input.id='range-'+key;input.min=min;input.max=max;input.step=step;input.value=values[key];
  caption.htmlFor=input.id;out.setAttribute('for',input.id);
  function sync(){
    values[key]=Number(input.value);out.value=format(values[key]);
    input.setAttribute('aria-valuetext',out.value);
  }
  input.addEventListener('input',()=>{sync();result()});
  sync();caption.append(out);box.append(caption,input);return box;
}
function showMode(next,updateUrl=true){
  mode=next;
  if(updateUrl)setAddress('mode',mode);
  id('experience').hidden=mode!=='interactive';id('reading').hidden=mode!=='article';
  for(const name of ['interactive','article'])id(name).setAttribute('aria-pressed',String(name===mode));
  id('next').href=unit<2?siteLink('lessons/'+lessonFiles[unit+1]+'.html','',mode):siteLink('index.html','toolkit');
}
function showAnswer(){
  const lesson=copy.lessons[unit];
  for(const [i,btn] of Array.from(id('choices').children).entries())btn.setAttribute('aria-pressed',String(picked===i));
  id('feedback').textContent=picked<0?'':picked===lesson[5]?copy.right+' '+lesson[6]:copy.wrong;
}
id('interactive').onclick=()=>showMode('interactive');
id('article').onclick=()=>showMode('article');
mount(()=>{
  const lesson=copy.lessons[unit],notes=lessonNotes[language][unit];
  document.title=lesson[0]+' | Cashy';
  id('title').textContent=lesson[0];id('deck').textContent=lesson[1];id('topic').textContent=copy.subjects[unit];
  id('home').href=siteLink('index.html');id('home').setAttribute('aria-label',copy.home);
  id('back').href=id('directory').href=siteLink('index.html','toolkit');
  id('next').textContent=unit<2?h.articleNext+' · '+copy.lessons[unit+1][0]:h.back;
  id('lab-title').textContent=h.out[unit];id('lab-instruction').textContent=labIntro[language][unit];
  const fields=unit===0?[control('amount',h.amount[0],100,3000,50,n=>currency(n,'SAR')),control('fee',h.other[0],0,60,1,n=>currency(n,'SAR'))]
    :unit===1?[control('withdraw',h.amount[1],0,300,10,localAmount)]
    :[control('members',h.amount[2],2,12,1,number),control('contribution',h.other[2],10,100,10,localAmount)];
  id('sliders').replaceChildren(...fields);result();
  id('scenario').textContent=lesson[2];id('question').textContent=lesson[3];
  id('choices').replaceChildren(...lesson[4].map((text,i)=>{const btn=make('button',text);btn.onclick=()=>{picked=i;showAnswer()};return btn}));
  showAnswer();
  id('article-title').textContent=lesson[1];id('body-text').textContent=notes[0];
  id('example').textContent=lesson[2];id('calculation').textContent=lesson[6];id('takeaway').textContent=notes[1];
  showMode(mode,false);
});
const sceneActions={
 ar:['جرّب إيصال تاني','اسحب كاش','زوّد مشترك'],
 en:['Try another receipt','Withdraw cash','Add a member'],
 fr:['Changer de reçu','Retirer des espèces','Ajouter un membre'],
 de:['Anderer Beleg','Bargeld abheben','Mitglied hinzufügen']
};
function updateTeacher(){
  id('teacher-caption').textContent=sceneActions[language][unit];
  id('teacher-action').disabled=mode==='article';
  id('teacher-action').setAttribute('aria-label',sceneActions[language][unit]);
}
id('teacher-action').addEventListener('click',()=>{
  const presets=[['fee',15,25,5],['withdraw',50,100,150],['members',5,6,7]];
  const [key,...choices]=presets[unit];
  const input=id('range-'+key);
  const index=(choices.indexOf(Number(input.value))+1)%choices.length;
  input.value=choices[index];
  input.dispatchEvent(new Event('input',{bubbles:true}));
});
let acting;
id('sliders').addEventListener('input',()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  acting?.cancel();
  const turn=[-4,3,-2][unit];
  acting=document.querySelector('.teacher').animate([{transform:'rotate(0deg) translateY(0)'},{transform:'rotate('+turn+'deg) translateY(-5px)'},{transform:'rotate(0deg) translateY(0)'}],{duration:330,easing:'ease-out'});
});
document.addEventListener('cashy-language',updateTeacher);
for(const button of [id('interactive'),id('article')])button.addEventListener('click',updateTeacher);
updateTeacher();
