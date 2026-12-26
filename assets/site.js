/* Cashy website. Reports are illustrative, in one currency per view. */
const languages = {ar:'ar-EG',en:'en-GB',fr:'fr-FR',de:'de-DE'};
const select = (s) => document.querySelector(s);
const url = new URL(location.href);
function saved(key) {
  try { return localStorage.getItem('cashy.site.' + key); } catch { return null; }
}
function remember(key,value) {
  try { localStorage.setItem('cashy.site.' + key, value); } catch {}
}
const requested = url.searchParams.get('lang') || saved('language');
let language = Object.hasOwn(languages,requested) ? requested : 'ar';
let market = saved('market') === 'gulf' ? 1 : 0;
let report = ['fr','de'].includes(language) ? 1 : 0;
let month = 0;
let activeLesson = 0;
let copy, plans;
const months = [
  {month:10,transfers:[[5,1000,15],[20,800,10]], wallets:[2500,700,300]},
  {month:9,transfers:[[8,1200,20],[24,500,10]], wallets:[2200,450,200]}
];
const $ = id => document.getElementById(id);
const doc = document.documentElement;
const number = n => new Intl.NumberFormat(languages[language],{maximumFractionDigits:2}).format(n);
const money = (n,code) => number(n) + ' ' + (copy.currency[code] || code);
function node(tag,text,cls) {
  const n=document.createElement(tag);
  if (text !== undefined) n.textContent=text;
  if (cls) n.className=cls;
  return n;
}
function switchButtons(container,labels,active,action) {
  container.replaceChildren(...labels.map((label,i)=>{
    const button=node('button',label);
    button.type='button';
    button.setAttribute('aria-pressed',String(i===active));
    button.addEventListener('click',()=>{
      action(i);
      for (const [j,sibling] of Array.from(container.children).entries()) sibling.setAttribute('aria-pressed',String(i===j));
    });
    return button;
  }));
}
function ledgerRow(label,amount,date,isTotal=false) {
  const row=node('div',undefined,'ledger-row'+(isTotal?' total':''));
  const name=node('span',label);
  if(date) name.append(node('small',date,'entry-date'));
  row.append(name,node('bdi',amount));
  return row;
}
const walletIntro = {
 ar:'شوف الكاش ورصيد البنك ومحفظة الموبايل في مثال واحد. غيّر الشهر وشوف الإجمالي بيتغيّر إزاي.',
 en:'See the cash, bank balance, and mobile wallet in one example. Switch months to compare balances.',
 fr:'Retrouvez les espèces, le compte bancaire et le portefeuille mobile dans un seul exemple. Changez de mois pour comparer les soldes.',
 de:'Sieh Bargeld, Bankkonto und mobile Wallet in einem Beispiel. Wechsle den Monat, um die Bestände zu vergleichen.'
};
function showReport() {
  const data=months[month];
  const ledger=node('div',undefined,'ledger');
  const code=report===0?'SAR':copy.walletCode;
  let total;
  if(report===0){
    total=data.transfers.reduce((s,entry)=>s+entry[1],0);
    const fees=data.transfers.reduce((s,entry)=>s+entry[2],0);
    data.transfers.forEach(([day,amount])=>{
      const date=new Intl.DateTimeFormat(languages[language],{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(2026,data.month,day)));
      ledger.append(ledgerRow(copy.row,money(amount,code),date));
    });
    ledger.append(ledgerRow(copy.fee,money(fees,code)),ledgerRow(copy.debit,money(total+fees,code),null,true));
  }else{
    const factor=language==='ar'?10:1;
    total=data.wallets.reduce((s,n)=>s+n,0)*factor;
    data.wallets.forEach((n,i)=>ledger.append(ledgerRow(copy.accounts[i],money(n*factor,code))));
    ledger.append(node('p',copy.walletNote,'note'));
  }
  const figure=node('strong',number(total)+' ','amount');
  figure.append(node('small',copy.currency[code]||code));
  $('report-result').replaceChildren(node('p',report===0?copy.transfer:copy.walletTitle,'amount-title'),figure,ledger);
  select('[data-t="reportH"]').textContent=report===0?copy.reportH:copy.walletTitle;
  select('[data-t="reportP"]').textContent=report===0?copy.reportP:walletIntro[language];
}
function showPlans(){
  const items=market===0?[[0,0],[1,249],[2,499]]:[[0,0],[1,79.99],[3,9.99]];
  $('plan-list').replaceChildren(...items.map(([type,price])=>{
    const card=node('article',undefined,'plan');
    const rate=node('div',undefined,'price-line');
    rate.append(node('strong',number(price)),node('span',' '+plans.units[market],'plan-unit'));
    card.append(node('h3',plans.names[type]),rate,node('small',plans.period[type]),node('p',plans.desc[type]));
    return card;
  }));
  const methods=market===0?['InstaPay','Visa','Mastercard']:['Visa','Mastercard'];
  $('methods').replaceChildren(...methods.map(name=>node('span',name)));
}
const glyphs=[
 '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6m-6 4h6"/>',
 '<path d="M3 8h18v12H3zM3 8l13-5 1 5m4 5h-6v4h6"/>',
 '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 1 6m1 3a5 5 0 0 1 4 5"/>'
];
function lessonCards(){
  $('lessons').replaceChildren(...copy.lessons.map((lesson,i)=>{
    const button=node('button',undefined,'lesson-card');
    const meta=node('span',undefined,'lesson-meta');
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');icon.innerHTML=glyphs[i];
    meta.append(icon,node('span',copy.subjects[i]));
    button.append(meta,node('h3',lesson[0]),node('p',lesson[1]),node('span',copy.lessonOpen,'read'));
    button.addEventListener('click',()=>openLesson(i));
    return button;
  }));
}
function openLesson(i){
  activeLesson=i;
  const lesson=copy.lessons[i];
  $('lesson-title').textContent=lesson[0];
  $('explanation').textContent=lesson[2];
  $('question').textContent=lesson[3];
  $('feedback').textContent='';
  $('continue').hidden=true;
  $('answers').replaceChildren(...lesson[4].map((answer,index)=>{
    const button=node('button',answer);
    button.addEventListener('click',()=>{
      for(const sibling of $('answers').children)sibling.classList.toggle('chosen',sibling===button);
      const correct=index===lesson[5];
      $('feedback').textContent=correct?copy.right+' '+lesson[6]:copy.wrong;
      $('continue').hidden=!correct;
      $('continue').textContent=i<copy.lessons.length-1?copy.next:copy.done;
    });
    return button;
  }));
  const dialog=$('lesson-dialog');
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('lesson-title').tabIndex=-1;
  $('lesson-title').focus({preventScroll:true});
}
$('continue').addEventListener('click',()=>activeLesson<copy.lessons.length-1?openLesson(activeLesson+1):$('lesson-dialog').close());
$('close').addEventListener('click',()=>$('lesson-dialog').close());
$('lesson-dialog').addEventListener('click',e=>{
  if(e.target!==e.currentTarget)return;
  const r=e.currentTarget.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close();
});
function renderLanguage(){
  copy=cashyCopy[language];plans=cashyPlans[language];
  doc.lang=language;doc.dir=language==='ar'?'rtl':'ltr';document.title=copy.title;
  document.querySelectorAll('[data-t]').forEach(el=>{
    el.textContent=el.dataset.t.split('.').reduce((v,key)=>v[key],copy);
  });
  document.querySelectorAll('[data-price]').forEach(el=>el.textContent=plans[el.dataset.price]);
  document.querySelectorAll('.brand').forEach(el=>el.setAttribute('aria-label',copy.home));
  $('wallet-art').alt=copy.art;$('mentor').alt=copy.mentor;
  $('language').setAttribute('aria-label',copy.lang);$('language').value=language;
  $('report-tabs').setAttribute('aria-label',copy.reportLabel);
  $('markets').setAttribute('aria-label',plans.market);
  $('close').setAttribute('aria-label',copy.close);
  $('month').setAttribute('aria-label',copy.monthLabel);
  $('month').replaceChildren(...copy.months.map((label,i)=>new Option(label,i)));$('month').value=month;
  switchButtons($('report-tabs'),copy.reportNames,report,i=>{report=i;showReport()});
  switchButtons($('markets'),plans.markets,market,i=>{market=i;remember('market',market?'gulf':'egypt');showPlans()});
  $('faq').replaceChildren(...copy.faq.map(([q,a])=>{
    const details=node('details');details.append(node('summary',q),node('p',a));return details;
  }));
  showReport();showPlans();lessonCards();
}
$('language').addEventListener('change',e=>{
  language=e.target.value;remember('language',language);
  const next=new URL(location.href);next.searchParams.set('lang',language);
  try{history.replaceState(null,'',next.href)}catch{}
  renderLanguage();
});
$('month').addEventListener('change',e=>{month=Number(e.target.value);showReport()});
const art=select('.hero-art');
art.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=art.getBoundingClientRect();
  art.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*6+'deg');
  art.style.setProperty('--lift',(.5-(e.clientY-r.top)/r.height)*5+'deg');
});
art.addEventListener('pointerleave',()=>{art.style.removeProperty('--tilt');art.style.removeProperty('--lift')});
renderLanguage();
