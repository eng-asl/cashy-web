const siteRoot = new URL('../',document.currentScript.src);
// Where forms are sent. The local preview server (server.py) answers on
// api/requests; on GitHub Pages there is no server until the Worker is set up,
// so forms say requests open at launch. Put the Worker URL here when it exists.
const requestApi = ['localhost','127.0.0.1'].includes(location.hostname) ? new URL('api/requests',siteRoot) : null;
const lessonFiles = ['transfer','wallets','circle'];
const locales = {ar:'ar-EG',en:'en-GB',fr:'fr-FR',de:'de-DE'};
const id = name => document.getElementById(name);
function readPreference(key){
  try{return localStorage.getItem('cashy.site.'+key)}catch{return null}
}
function writePreference(key,value){
  try{localStorage.setItem('cashy.site.'+key,value)}catch{}
}
const query = new URLSearchParams(location.search);
const preferred = query.get('lang') || readPreference('language') || document.documentElement.dataset.entry;
let language = Object.hasOwn(locales,preferred)?preferred:'ar';
let copy,plans,h;
function number(n){return new Intl.NumberFormat(locales[language],{maximumFractionDigits:2}).format(n)}
function make(tag,text,cls){
  const el=document.createElement(tag);
  if(text!==undefined)el.textContent=text;
  if(cls)el.className=cls;
  return el;
}
function siteLink(path,hash='',mode=''){
  const url=new URL(path,siteRoot);
  url.searchParams.set('lang',language);
  if(mode)url.searchParams.set('mode',mode);
  url.hash=hash;
  return url.href;
}
function setAddress(key,value){
  const url=new URL(location.href);url.searchParams.set(key,value);
  try{history.replaceState(null,'',url.href)}catch{}
}
function applyCopy(){
  copy=cashyCopy[language];plans=cashyPlans[language];h=hoodieText[language];
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  for(const [key,source] of Object.entries({c:copy,p:plans,h})){
    for(const el of document.querySelectorAll('[data-'+key+']')){
      el.textContent=el.dataset[key].split('.').reduce((v,k)=>v[k],source);
    }
  }
  id('language').setAttribute('aria-label',copy.lang);id('language').value=language;
  const compactLabel=document.querySelector('.head-lang-face');
  if(compactLabel)compactLabel.textContent=({ar:'ع',en:'EN',fr:'FR',de:'DE'})[language];
}
function mount(render){
  function paint(){applyCopy();render()}
  id('language').addEventListener('change',e=>{
    language=e.target.value;writePreference('language',language);setAddress('lang',language);paint();
    document.dispatchEvent(new Event('cashy-language'));
  });
  paint();
}
