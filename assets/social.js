// Add the verified Cashy profile URL to activate its link. Optional channels
// appear once a URL is set. Pending channels never point to a guessed handle.
const socialChannels = [
  {id:'instagram', name:'Instagram', url:'', planned:true},
  {id:'youtube', name:'YouTube', url:'', planned:true},
  {id:'tiktok', name:'TikTok', url:'', planned:true},
  {id:'facebook', name:'Facebook', url:'', planned:true},
  {id:'linkedin', name:'LinkedIn', url:'', planned:false},
  {id:'snapchat', name:'Snapchat', url:'', planned:false}
];

const socialCopy = {
 ar:{
  title:'كاشو على السوشيال', pending:'روابط الحسابات هتنزل هنا أول ما الصفحات تفتح.', soon:'قريبًا',
  instagram:'كاروسيلز تشرح فكرة مالية بالأرقام، خطوة بخطوة.',
  youtube:'جولات داخل كاشي وشروحات قصيرة تقدر ترجع لها.',
  tiktok:'كاشو يفكّ إيصال أو يحسب قسط جمعية في فيديو قصير.',
  facebook:'أسئلة ونقاشات عن التحويلات للبيت والجمعيات.',
  linkedin:'أخبار كاشي وتحديثات المنتج.',snapchat:'لقطات قصيرة مع كاشو.'
 },
 en:{
  title:'Casho on social', pending:'Account links will appear here as the channels launch.', soon:'Coming soon',
  instagram:'Swipe through a money question, one worked example at a time.',
  youtube:'Cashy walkthroughs and Shorts you can revisit.',
  tiktok:'A receipt or a savings circle contribution explained in a quick clip.',
  facebook:'Community questions about sending money home and saving together.',
  linkedin:'Cashy news and product updates.',snapchat:'Short clips with Casho.'
 },
 fr:{
  title:'Casho sur les réseaux',pending:'Les liens seront disponibles à l’ouverture des comptes.',soon:'À venir',
  instagram:'Des carrousels pour suivre un exemple chiffré, étape par étape.',
  youtube:'Des visites de Cashy et des Shorts à revoir à votre rythme.',
  tiktok:'Un reçu décrypté ou une cotisation de tontine expliquée en vidéo.',
  facebook:'Des échanges sur les envois à la famille et les tontines.',
  linkedin:'Les actualités de Cashy et de l’application.',snapchat:'De courtes vidéos avec Casho.'
 },
 de:{
  title:'Casho auf Social Media',pending:'Hier findest du die Kontolinks, sobald die Kanäle starten.',soon:'Demnächst',
  instagram:'Rechenbeispiele zum Durchblättern, Schritt für Schritt.',
  youtube:'Rundgänge durch Cashy und Shorts zum Nachschauen.',
  tiktok:'Ein Beleg oder ein Beitrag zur Sparrunde, kurz im Video erklärt.',
  facebook:'Fragen aus der Community zu Überweisungen und Sparrunden.',
  linkedin:'Neuigkeiten zu Cashy und zur App.',snapchat:'Kurze Clips mit Casho.'
 }
};

function renderSocial() {
 const text=socialCopy[language],list=id('social-channels');
 const visible=socialChannels.filter(channel=>channel.planned || channel.url);
 const hasLive=visible.some(channel=>channel.url);
 id('social-title').textContent=text.title;
 id('social-jump').textContent=text.title;
 id('social-note').hidden=hasLive;
 id('social-note').textContent=hasLive?'':text.pending;
 list.replaceChildren(...visible.map(channel=>{
   const item=make('li');
   const tile=make(channel.url?'a':'div',undefined,'social-tile');
   const header=make('div',undefined,'social-platform');
   const mark=make('img');mark.src=new URL('assets/brands/'+channel.id+'.svg',siteRoot);mark.alt='';
   const name=make('h3',channel.name);name.lang='en';name.dir='ltr';
   header.append(mark,name);tile.append(header,make('p',text[channel.id]));
   if(channel.url){
     tile.href=channel.url;
     const arrow=make('span','↗','social-arrow');arrow.setAttribute('aria-hidden','true');header.append(arrow);
   }else if(hasLive){tile.append(make('small',text.soon))}
   item.append(tile);return item;
 }));
}
document.addEventListener('cashy-language',renderSocial);
renderSocial();
