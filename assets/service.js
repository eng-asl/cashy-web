const siteLanguages = ['ar','en','fr','de'];
const siteWords = {
  first: ['فين فلوسي؟','Where’s my money?','Où est mon argent ?','Wo ist mein Geld?'],
  second: ['كلها في ','See it in ','Tout voir en ','Alles in '],
  last: ['رقم واحد.','one total.','un seul total.','einer Summe.'],
  intro: ['الكاش والكروت والدهب والجمعية والفلوس اللي ليك عند الناس.','Cash, cards, gold, savings circles and money people owe you.','Espèces, cartes, or, tontines et argent qu’on vous doit.','Bargeld, Karten, Gold, Sparrunden und offene Forderungen.'],
  intro2: ['اجمعهم في كاشي على موبايلك.','Bring them together in Cashy on your phone.','Retrouvez-les dans Cashy sur votre téléphone.','Behalte sie mit Cashy auf deinem Handy im Blick.'],
  demo: ['جرّب تقرير بأرقام توضيحية','Try a sample report','Essayer un rapport','Beispielbericht öffnen'],
  how: ['دليل التقرير','Report guide','Guide du rapport','Bericht lesen'],
  howTitle: ['إزاي تقرأ التقرير؟','How to read the report','Comment lire le rapport','So liest du den Bericht'],
  launch: ['خبر الإطلاق','Launch updates','Info lancement','Startinfo'],
  signup: ['بلّغني لما كاشي ينزل','Let me know when Cashy launches','Me prévenir au lancement','Zum Start benachrichtigen'],
  launchBody: ['سيب إيميلك لو حابب تعرف لما تحميل أندرويد يتاح.','Leave your email to hear when the Android download opens.','Laissez votre e-mail pour être averti de la sortie sur Android.','Hinterlasse deine E-Mail, wenn du vom Android-Start erfahren möchtest.'],
  consent: ['موافق إن كاشي يستخدم إيميلي عشان يبعتلي خبر إطلاق أندرويد.','Cashy may email me about the Android launch.','J’accepte de recevoir un e-mail de Cashy pour la sortie Android.','Cashy darf mich per E-Mail über den Android-Start informieren.'],
  email: ['البريد الإلكتروني','Email address','Adresse e-mail','E-Mail-Adresse'],
  message: ['إزاي نقدر نساعدك؟ بلاش تبعت أرصدة أو أرقام حسابات.','How can we help? Leave out balances and account numbers.','Comment vous aider ? Évitez les soldes et numéros de compte.','Wie können wir helfen? Bitte keine Kontodaten oder Beträge angeben.'],
  send: ['سجّل الطلب','Submit request','Envoyer la demande','Anfrage einreichen'],
  saved: ['اتسجّل طلبك.','Your request has been recorded.','Votre demande a été enregistrée.','Deine Anfrage wurde erfasst.'],
  local: ['معاينة محلية. الطلبات بتتحفظ على الكمبيوتر ده للمراجعة.','Local preview. Requests are saved on this computer for review.','Aperçu local. Les demandes sont enregistrées sur cet ordinateur.','Lokale Vorschau. Anfragen werden auf diesem Computer gespeichert.'],
  offline: ['لإرسال الطلب في النسخة دي، افتح الموقع من auto_run.bat.','Open the site using auto_run.bat to submit this form locally.','Ouvrez le site avec auto_run.bat pour envoyer la demande en local.','Starte die Website mit auto_run.bat, um die Anfrage lokal abzusenden.'],
  failed: ['تعذّر تسجيل الطلب. جرّب تاني.','Your request could not be saved. Please try again.','Échec de l’enregistrement. Réessayez.','Speichern fehlgeschlagen. Bitte erneut versuchen.'],
  soon: ['الطلبات بتفتح مع الإطلاق. ارجع لنا قريب.','Requests open at launch. Please check back soon.','Les demandes ouvrent au lancement. Revenez bientôt.','Anfragen sind ab dem Start möglich. Schau bald wieder vorbei.'],
  trustIntro: ['تقدر تسجّل بإيدك، أو تختار قراءة رسائل البنك وإشعارات الدفع. شوف كل إذن بيعمل إيه قبل ما تفعّله.','Record entries by hand or opt into bank SMS and payment alerts. See what each permission does before enabling it.','Saisissez à la main ou activez les SMS bancaires et les alertes de paiement. Découvrez chaque autorisation avant de l’activer.','Erfasse Buchungen von Hand oder aktiviere Bank-SMS und Zahlungshinweise. Informiere dich vorher über die Berechtigungen.'],
  groupNote: ['سجلّك الشخصي على موبايلك. لو فعّلت المجموعات، الأعضاء بيشوفوا اللي ضفته للمجموعة وبيتحفظ للمشاركة. تجربة الموقع بتستخدم أرقام توضيحية.','Your personal ledger stays on your phone. If you use groups, shared entries are stored for the members to see. The site demo uses sample figures.','Le registre personnel reste sur votre téléphone. Les données ajoutées à un groupe sont conservées pour ses membres. La démo utilise des chiffres fictifs.','Dein privates Finanzbuch bleibt auf dem Handy. Gruppeneinträge werden für die Mitglieder gespeichert. Die Demo nutzt Beispieldaten.'],
  privacy: ['سياسة الخصوصية','Privacy policy','Politique de confidentialité','Datenschutzerklärung'],
  permissions: ['ليه كاشي بيطلب الأذونات؟','App permissions','Autorisations de l’appli','App-Berechtigungen'],
  support: ['الدعم والتواصل','Help and contact','Aide et contact','Hilfe und Kontakt'],
  deletion: ['حذف الحساب والبيانات','Delete account and data','Supprimer le compte et les données','Konto und Daten löschen'],
  terms: ['شروط الاستخدام والاشتراك','Use and subscription terms','Utilisation et abonnement','Nutzung und Abonnement'],
  home: ['الرئيسية','Home','Accueil','Startseite'],
  upcoming: ['حلقات وشروحات بنحضّرها','Upcoming episodes and guides','Épisodes et guides en préparation','Geplante Folgen und Anleitungen'],
  channels: ['قنوات كاشو','Casho’s channels','Les réseaux de Casho','Cashos Kanäle'],
  samplePro: ['جرّب تقدير آخر الشهر','Try a month-end forecast','Essayez une projection de fin de mois','Probiere die Monatsprognose aus'],
  math: ['مثال Pro: رصيدك ٤٠٠٠، وعليك التزامات بـ١٥٠٠. غيّر مصاريفك المتوقعة وشوف هيفضلك كام.','Pro example: you have 4,000 and bills of 1,500. Adjust expected spending to see what is left.','Exemple Pro : un solde de 4 000 et des factures de 1 500. Ajustez les dépenses prévues pour voir le reste.','Pro-Beispiel: 4.000 Guthaben, 1.500 feste Ausgaben. Ändere die geplanten Ausgaben und prüfe den Rest.'],
  spend: ['مصاريف متوقعة','Expected spending','Dépenses prévues','Geplante Ausgaben'],
  remains: ['المتبقي آخر الشهر','Left at month end','Reste en fin de mois','Übrig am Monatsende'],
  school: ['مدرسة كاشو','Casho School','L’école de Casho','Cashos Lernwelt'],
  missing: ['كاشو لقى الفكة… بس الصفحة ضاعت.','Casho found the change. The page is still missing.','Casho a trouvé la monnaie… mais pas la page.','Casho hat das Kleingeld gefunden. Die Seite fehlt noch.'],
  missingBody: ['اللينك ده مش بيوصل لصفحة. نرجع للرئيسية أو نكمّل درس مع كاشو؟','This link leads to a missing page. Head home or pick up a lesson with Casho.','Cette page est introuvable. Revenez à l’accueil ou retrouvez une leçon avec Casho.','Diese Seite fehlt. Zurück zur Startseite oder weiter zu einer Lektion mit Casho.']
};
const servicePages = {privacy:'privacy',permissions:'permissions',support:'support',deletion:'delete-account',terms:'terms'};
function word(key){return siteWords[key][siteLanguages.indexOf(language)]}
function serviceLink(key){
  const link=make('a',word(key));link.href=siteLink(servicePages[key]+'.html');return link;
}
function paintServices(){
  document.querySelectorAll('[data-w]').forEach(el=>{el.textContent=word(el.dataset.w)});
  document.querySelectorAll('[data-service-nav]').forEach(el=>el.replaceChildren(...Object.keys(servicePages).map(serviceLink)));
  document.querySelectorAll('[data-site-home]').forEach(el=>{el.href=siteLink('index.html')});
  document.querySelectorAll('[data-site-school]').forEach(el=>{el.href=siteLink('index.html','toolkit')});
  document.querySelectorAll('[data-request]').forEach(form=>{
    const file=location.protocol==='file:';
    const dev=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
    form.querySelector('button').disabled=file || form.dataset.busy==='true';
    form.querySelector('.inbox-note').textContent=file?word('offline'):(dev?word('local'):'');
    const status=form.querySelector('[role="status"]');
    status.textContent=status.dataset.key?word(status.dataset.key):'';
  });
}
document.addEventListener('submit',async event=>{
  const form=event.target;if(!form.matches('[data-request]'))return;
  event.preventDefault();
  if(form.dataset.busy==='true'||location.protocol==='file:')return;
  // Static hosting (GitHub Pages) has no request server yet: say so instead
  // of failing. Set requestApi in shared.js once the Worker is online.
  if(!requestApi){const st=form.querySelector('[role="status"]');st.dataset.key='soon';paintServices();return}
  const fields=new FormData(form);
  form.dataset.busy='true';
  const status=form.querySelector('[role="status"]');
  delete status.dataset.key;
  paintServices();
  try{
    const response=await fetch(requestApi,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:form.dataset.request,email:fields.get('email'),detail:fields.get('detail')||'',consent:fields.has('consent'),lang:language})});
    if(!response.ok||!(await response.json()).saved)throw Error();
    form.reset();status.dataset.key='saved';
  }catch{status.dataset.key='failed'}
  finally{form.dataset.busy='false';paintServices()}
});
function paintForecast(){
  const slider=id('forecast-spend');
  if(!slider)return;
  const display=n=>new Intl.NumberFormat(locales[language],{style:'currency',currency:priceMarkets[marketIndex].unit,maximumFractionDigits:0}).format(n);
  id('forecast-amount').textContent=display(+slider.value);
  id('forecast-total').textContent=display(2500-Number(slider.value));
}
function serviceRender(){
  paintServices();paintForecast();
  document.querySelectorAll('[data-policy]').forEach(el=>{el.href=siteLink('privacy.html')});
  document.querySelectorAll('[data-locale-pane]').forEach(el=>el.hidden=el.dataset.localePane!==language);
  if(document.body.dataset.page)document.title=word(document.body.dataset.page)+' · Cashy';
  else {
    document.title='Cashy · '+word('first');
    document.querySelector('.privacy-note').textContent=word('trustIntro');
    document.querySelector('#faq details:last-child p').textContent=word('groupNote');
    if(id('short-tracks').querySelector('a'))id('upcoming-media').open=true;
    if(id('social-channels').querySelector('a'))id('social').closest('details').open=true;
  }
}
if(document.body.dataset.page)mount(serviceRender);
else{
  serviceRender();document.addEventListener('cashy-language',serviceRender);
  id('forecast-spend').addEventListener('input',paintForecast);
  id('markets').addEventListener('change',paintForecast);
  if(location.hash==='#shorts')id('upcoming-media').open=true;
  window.addEventListener('hashchange',()=>{if(location.hash==='#shorts')id('upcoming-media').open=true});
}
