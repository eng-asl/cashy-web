const jarLocale = new URLSearchParams(location.search).get('lang');
const jarLang = ['ar','fr','de','en'].includes(jarLocale)?jarLocale:'en';
const jarWords={
 en:['Savings goals','Demo wallet','Travel goal','Weekend away.','A train ride, two nights, and a little room to wander.','of E£10,000 saved','Add to jar','Goal reached',' to go','% funded','Recent contributions','Reset demo','Weekly top-up','Spare change','Added to jar','This session','Pause motion','Play motion','Contribution amount','Back to Cashy',' added. ','Demo reset to '],
 ar:['أهداف الادخار','محفظة تجريبية','هدف سفر','سفرية الويك إند.','تذكرة قطر وليلتين ومبلغ صغير للفسح.','من هدف ١٠٬٠٠٠ جنيه','ضيف للحصّالة','وصلت للهدف',' فاضلين','٪ من الهدف','آخر الإضافات','ابدأ التجربة من جديد','تحويشة الأسبوع','الفكّة','إضافة للحصّالة','دلوقتي','وقّف الحركة','شغّل الحركة','مبلغ الإضافة','ارجع لكاشي',' اتضافوا. ','رصيد البداية '],
 fr:['Objectifs d’épargne','Portefeuille fictif','Voyage','Un week-end ailleurs.','Un billet de train, deux nuits et un peu d’argent pour les balades.','sur un objectif de 10 000 EGP','Ajouter à la cagnotte','Objectif atteint',' à épargner',' % de l’objectif','Derniers versements','Recommencer','Versement hebdomadaire','Petite monnaie','Versement à la cagnotte','Cette session','Suspendre l’animation','Lancer l’animation','Montant du versement','Retour à Cashy',' ajoutés. ','Solde initial : '],
 de:['Sparziele','Beispiel-Wallet','Reiseziel','Ein Wochenende weg.','Eine Zugfahrt, zwei Nächte und etwas Geld für unterwegs.','von 10.000 EGP gespart','Ins Sparglas','Ziel erreicht',' fehlen',' % erreicht','Letzte Beiträge','Demo zurücksetzen','Wochenbeitrag','Kleingeld','Ins Sparglas gelegt','Diese Sitzung','Animation anhalten','Animation starten','Sparbetrag','Zurück zu Cashy',' hinzugefügt. ','Anfangsbestand: ']
};
const words=jarWords[jarLang],jarFmt=new Intl.NumberFormat(jarLang==='ar'?'ar-EG':jarLang,{style:'currency',currency:'EGP',maximumFractionDigits:0,minimumFractionDigits:0});
document.documentElement.lang=jarLang;document.documentElement.dir=jarLang==='ar'?'rtl':'ltr';
document.title=words[3]+' | Cashy';
const pick=s=>document.querySelector(s);
pick('.brand span').textContent=words[0];pick('.wallet').lastChild.textContent=words[1];
pick('.type').lastChild.textContent=' '+words[2];
if(jarLang!=='en')pick('#goal-title').textContent=words[3];
pick('.description').textContent=words[4];pick('.numbers span').textContent=words[5];
pick('#recent').textContent=words[10];pick('#reset').textContent=words[11];pick('label[for=amount]').textContent=words[18];
pick('progress').setAttribute('aria-label',words[0]);pick('.scene').setAttribute('aria-label',words[0]+' · Casho');
const homeLink=document.createElement('a');homeLink.href='index.html?lang='+jarLang+'#savings';homeLink.textContent=words[19];
pick('.records').append(homeLink);
