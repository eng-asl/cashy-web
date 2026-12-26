/* Proposed prices from founder/global/<market>/pitch-v8.md, in local currency.
   The Gulf offer quotes the same nominal amounts in SAR and AED. */
const priceMarkets=[
 {id:'egypt',unit:'EGP',rates:[59,299,799]},
 {id:'gulf',unit:'SAR',rates:[14.99,79.99,199.99]},
 {id:'uae',unit:'AED',rates:[14.99,79.99,199.99]},
 {id:'germany',unit:'EUR',rates:[4.99,24.99,59.99]},
 {id:'france',unit:'EUR',rates:[4.99,24.99,59.99]},
 {id:'uk',unit:'GBP',rates:[3.99,19.99,49.99]},
 {id:'us',unit:'USD',rates:[4.99,24.99,59.99]}
];
const offerText={
 ar:{markets:['مصر','الخليج (بالريال السعودي)','الإمارات (بالدرهم)','ألمانيا','فرنسا','بريطانيا','الولايات المتحدة'],billing:'مدة الاشتراك',cycles:['شهري','سنوي','مدى الحياة'],unit:['في الشهر','في السنة','دفعة واحدة'],equiv:'يعادل تقريبًا {x} في الشهر، بدفعة سنوية واحدة.',twelve:'إجمالي ١٢ دفعة شهرية: {x}.',once:'نفس مميزات Pro بدفعة واحدة.',opening:'عرض الإطلاق المقترح لأول ١٬٠٠٠ رخصة مدى الحياة: ٢٩٩ جنيه.',free:['كل محافظك ومعاملاتك ورصيدك الإجمالي','سجلّ الديون بين الناس وتذكيرات السداد','تسجيل إشعارات المعاملات المدعومة أو تأكيدها','استيراد وتصدير السجل ونسخة احتياطية مشفّرة'],pro:['كل مميزات المجاني','ملخّص الرسوم والمدفوعات المتكررة وتغيّرات الأسعار','تقدير اللي هيفضلك آخر الشهر','مقارنة رسوم طرق التحويل اللي استخدمتها','متابعة أسعار الدهب والعملات','حدود الصرف الشهرية وخطة توزيع المرتب','كشوف حساب بصيغة PDF'],trial:'٣٠ يوم تجربة لـ Pro من غير كارت ضمن العرض المقترح.',privacy:'سجّل معاملاتك على موبايلك، واختار بنفسك إذا كنت عايز تفعّل قراءة إشعارات المعاملات.',videos:'فيديوهات شرح كاشي',available:'شوف الجولة',availableTitle:'إزاي تضيف مبلغ للحصّالة؟',track:'تسجيل المصروف في المحفظة',report:'قراءة تقرير التحويلات',upcoming:'فيديوهات مخطّط لها',clip:'٩ ثواني · واجهة إنجليزية'},
 en:{markets:['Egypt','Gulf (Saudi riyal)','United Arab Emirates (dirham)','Germany','France','United Kingdom','United States'],billing:'Billing period',cycles:['Monthly','Yearly','Lifetime'],unit:['per month','per year','one payment'],equiv:'About {x} per month, billed once a year.',twelve:'Twelve monthly payments total {x}.',once:'The same Pro features with a single payment.',opening:'Proposed launch offer: EGP 299 for the first 1,000 lifetime licences.',free:['All your wallets, entries and combined balance','Personal debt records and reminders','Save or confirm supported transaction notifications','Import and export your history, plus encrypted backup'],pro:['Everything in Free','Monthly review of fees, recurring payments and price changes','Month-end balance forecast','Fee comparisons for transfer routes you have used','Live gold and currency prices','Monthly spending limits and payday planning','PDF statements'],trial:'The proposed offer includes 30 days of Pro without a card.',privacy:'Keep your records on your phone and choose whether Cashy can read transaction notifications.',videos:'Cashy video guides',available:'Watch tour',availableTitle:'How to add money to a savings jar',track:'Recording a wallet expense',report:'Reading a transfer report',upcoming:'Planned guides',clip:'9 seconds · English interface'},
 fr:{markets:['Égypte','Golfe (riyal saoudien)','Émirats arabes unis (dirham)','Allemagne','France','Royaume-Uni','États-Unis'],billing:'Facturation',cycles:['Mensuel','Annuel','À vie'],unit:['par mois','par an','paiement unique'],equiv:'Environ {x} par mois, facturés en une fois pour l’année.',twelve:'Douze mensualités représentent {x}.',once:'Toutes les fonctions Pro en un seul paiement.',opening:'Offre de lancement envisagée : 299 EGP pour les 1 000 premières licences à vie.',free:['Tous vos portefeuilles, opérations et solde global','Suivi des dettes entre proches et rappels','Enregistrement ou validation des notifications de transaction compatibles','Import et export des opérations, sauvegarde chiffrée'],pro:['Toutes les fonctions gratuites','Bilan mensuel des frais, paiements récurrents et variations de prix','Estimation du solde en fin de mois','Comparaison des frais des modes de transfert déjà utilisés','Cours de l’or et des devises en direct','Limites de dépenses mensuelles et répartition du salaire','Relevés PDF'],trial:'L’offre envisagée prévoit 30 jours de Pro sans carte bancaire.',privacy:'Vos données restent sur votre téléphone. Vous choisissez si Cashy peut lire les notifications de transaction.',videos:'Cashy en vidéo',available:'Voir la démo',availableTitle:'Comment alimenter une cagnotte ?',track:'Enregistrer une dépense',report:'Lire un rapport de transfert',upcoming:'Vidéos prévues',clip:'9 secondes · Interface en anglais'},
 de:{markets:['Ägypten','Golfregion (Saudi-Riyal)','Vereinigte Arabische Emirate (Dirham)','Deutschland','Frankreich','Großbritannien','USA'],billing:'Zahlungszeitraum',cycles:['Monatlich','Jährlich','Lebenslang'],unit:['pro Monat','pro Jahr','einmalig'],equiv:'Etwa {x} pro Monat, einmal jährlich abgerechnet.',twelve:'Zwölf Monatszahlungen ergeben {x}.',once:'Alle Pro-Funktionen mit einer Einmalzahlung.',opening:'Geplantes Startangebot: 299 EGP für die ersten 1.000 lebenslangen Lizenzen.',free:['Alle Konten, Buchungen und der Gesamtbestand','Private Schulden und Zahlungserinnerungen','Unterstützte Transaktionsmeldungen speichern oder bestätigen','Import, Export und verschlüsselte Sicherung'],pro:['Alle Funktionen des kostenlosen Tarifs','Monatsübersicht für Gebühren, regelmäßige Zahlungen und Preisänderungen','Prognose für den Kontostand am Monatsende','Gebührenvergleich für bereits genutzte Überweisungswege','Aktuelle Goldpreise und Wechselkurse','Monatliche Ausgabenlimits und Gehaltsplanung','PDF-Auszüge'],trial:'Das geplante Angebot umfasst 30 Tage Pro ohne Kreditkarte.',privacy:'Deine Buchungen bleiben auf deinem Smartphone. Du entscheidest, ob Cashy Transaktionsmeldungen lesen darf.',videos:'Cashy in kurzen Videos',available:'Tour ansehen',availableTitle:'Wie zahle ich ins Sparglas ein?',track:'Eine Ausgabe erfassen',report:'Einen Überweisungsbericht lesen',upcoming:'Geplante Anleitungen',clip:'9 Sekunden · Englische Oberfläche'}
};
let marketIndex=Math.max(0,priceMarkets.findIndex(m=>m.id===readPreference('market')));
const cycleKeys=['month','year','life'];
let cycleIndex=Math.max(0,cycleKeys.indexOf(readPreference('billing')||'year'));
function renderOffer(){
 const m=priceMarkets[marketIndex],t=offerText[language];
 const format=amount=>new Intl.NumberFormat(locales[language],{style:'currency',currency:m.unit,currencyDisplay:'code',minimumFractionDigits:0,maximumFractionDigits:2}).format(amount);
 const price=m.rates[cycleIndex];
 function planCard(name,value,frequency,features,detail,opening){
   const card=make('article',undefined,'plan');
   card.append(make('h3',name),make('strong',format(value),'offer-price'),make('small',frequency));
   if(detail)card.append(make('p',detail,'billing-detail'));
   const list=make('ul',undefined,'benefits');features.forEach(f=>list.append(make('li',f)));card.append(list);
   if(name==='Cashy Pro')card.append(make('p',t.trial,'trial-note'));
   if(opening)card.append(make('p',t.opening,'opening-offer'));
   return card;
 }
 const detail=[t.twelve.replace('{x}',format(price*12)),t.equiv.replace('{x}',format(price/12)),t.once][cycleIndex];
 id('plan-list').replaceChildren(planCard(plans.names[0],0,plans.period[0],t.free),planCard('Cashy Pro',price,t.unit[cycleIndex],t.pro,detail,marketIndex===0&&cycleIndex===2));
 const brands=m.id==='egypt'?['instapay','visa','mastercard']:['visa','mastercard'];
 const labels={instapay:'InstaPay',visa:'Visa',mastercard:'Mastercard'};
 id('methods').replaceChildren(...brands.map(brand=>{
   const badge=make('span',undefined,'brand-mark');
   const img=make('img');img.src=new URL('assets/brands/'+brand+(brand==='instapay'?'.png':'.svg'),siteRoot);img.alt=labels[brand];badge.append(img);return badge;
 }));
}
function renderOfferControls(){
 const t=offerText[language],selector=id('markets');
 selector.setAttribute('aria-label',plans.market);
 selector.replaceChildren(...priceMarkets.map((m,i)=>new Option(t.markets[i],m.id)));
 selector.value=priceMarkets[marketIndex].id;
 selector.onchange=()=>{marketIndex=selector.selectedIndex;writePreference('market',priceMarkets[marketIndex].id);renderOffer()};
 id('market-caption').textContent=plans.market;
 id('billing').setAttribute('aria-label',t.billing);
 switchButtons(id('billing'),t.cycles,cycleIndex,i=>{cycleIndex=i;writePreference('billing',cycleKeys[i]);renderOffer()});
 document.querySelectorAll('[data-refine]').forEach(el=>el.textContent=t[el.dataset.refine]);
 renderOffer();
}
