const walletsReport = 0;
const transfersReport = 1;
let report = walletsReport;
let month=0;
const months = [
  {month:10,transfers:[[5,1000,15],[20,800,10]], wallets:[2500,700,300]},
  {month:9,transfers:[[8,1200,20],[24,500,10]], wallets:[2200,450,200]}
];
const money = (n,code) => number(n) + ' ' + (copy.currency[code] || code);
function switchButtons(container,labels,active,action) {
  container.replaceChildren(...labels.map((label,i)=>{
    const button=make('button',label);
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
  const row=make('div',undefined,'ledger-row'+(isTotal?' total':''));
  const name=make('span',label);
  if(date) name.append(make('small',date,'entry-date'));
  row.append(name,make('bdi',amount));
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
  const ledger=make('div',undefined,'ledger');
  const code=report===transfersReport?'SAR':copy.walletCode;
  let total;
  if(report===transfersReport){
    total=data.transfers.reduce((s,entry)=>s+entry[1],0);
    const fees=data.transfers.reduce((s,entry)=>s+entry[2],0);
    data.transfers.forEach(([day,amount])=>{
      const date=new Intl.DateTimeFormat(locales[language],{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(2026,data.month,day)));
      ledger.append(ledgerRow(copy.row,money(amount,code),date));
    });
    ledger.append(ledgerRow(copy.fee,money(fees,code)),ledgerRow(copy.debit,money(total+fees,code),null,true));
  }else{
    const factor=language==='ar'?10:1;
    total=data.wallets.reduce((s,n)=>s+n,0)*factor;
    data.wallets.forEach((n,i)=>ledger.append(ledgerRow(copy.accounts[i],money(n*factor,code))));
    ledger.append(make('p',copy.walletNote,'note'));
  }
  const figure=make('strong',number(total)+' ','amount');
  figure.append(make('small',copy.currency[code]||code));
  id('report-result').replaceChildren(make('p',report===transfersReport?copy.transfer:copy.walletTitle,'amount-title'),figure,ledger);
  document.querySelector('[data-c="reportH"]').textContent=report===transfersReport?copy.reportH:copy.walletHeading;
  document.querySelector('[data-c="reportP"]').textContent=report===transfersReport?copy.reportP:walletIntro[language];
}
const nav=document.querySelector('.nav'), menu=document.querySelector('.menu'), links=id('links');
function setMenu(open){
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';menu.setAttribute('aria-label',open?copy.close:h.menu);
}
menu.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
links.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){setMenu(false);menu.focus()}});
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>12),{passive:true});
const tour=id('tour-dialog'),video=tour.querySelector('video');
document.querySelectorAll('[data-panel="tour"]').forEach(button=>button.addEventListener('click',()=>{
  tour.showModal();video.play().catch(()=>{});
}));
tour.querySelector('.close').addEventListener('click',()=>tour.close());
tour.addEventListener('close',()=>{video.pause();video.currentTime=0});
id('month').addEventListener('change',e=>{month=Number(e.target.value);showReport()});
function selectReport(index) {
  report = index;
  Array.from(id('report-tabs').children).forEach((button,i)=>{
    button.setAttribute('aria-pressed',String(i===index));
  });
  showReport();
}
document.querySelectorAll('a[href="#reports"]').forEach(link=>{
  link.addEventListener('click',()=>selectReport(link.dataset.report==='transfers'?transfersReport:walletsReport));
});
mount(()=>{
  document.title=h.title;setMenu(false);
  document.querySelector('.brand').setAttribute('aria-label',copy.home);
  document.querySelector('#casho').alt=h.badge;
  tour.querySelector('.close').setAttribute('aria-label',copy.close);tour.setAttribute('aria-label',h.tour);
  video.setAttribute('aria-label',h.video);
  id('month').setAttribute('aria-label',copy.monthLabel);
  id('month').replaceChildren(...copy.months.map((label,i)=>new Option(label,i)));id('month').value=month;
  id('report-tabs').setAttribute('aria-label',copy.reportLabel);
  switchButtons(id('report-tabs'),copy.reportNames,report,i=>{report=i;showReport()});
  id('faq').replaceChildren(...copy.faq.map(([q,a])=>{
    const d=make('details');d.append(make('summary',q),make('p',a));return d;
  }));
  for(const link of document.querySelectorAll('[data-lesson]')){
    link.href=siteLink('lessons/'+lessonFiles[Number(link.dataset.lesson)]+'.html');
  }
  id('jar-link').href=siteLink('jar.html');
  showReport();renderOfferControls();
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.animate([{opacity:.55,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:450,easing:'ease-out'});
      observer.unobserve(entry.target);
    }
  },{threshold:.15});
  document.querySelectorAll('.feature .figure,.cards .card,.statement,.stepicon').forEach(el=>observer.observe(el));
}
const stepTrack=document.querySelector('#how .step-grid');
const traceSteps=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
    stepTrack.classList.add('traced');
    traceSteps.disconnect();
  }
},{threshold:.16});
traceSteps.observe(stepTrack);
