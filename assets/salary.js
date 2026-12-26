/* Casho keeps what is left of the salary. Movement and sums run in Rust (engine/). */
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const stage=id('stage'),canvas=id('play');
const slots=Array.from(document.querySelectorAll('.slot')),payday=slots[0];
const futureRuns=10000,mostCoins=30;
const coinValues=[5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000,20000,25000,50000,100000,200000,500000,1000000,2000000];
const tones=['#0d5140','#146b56','#569b77','#8fbf9f','#cce3cf','#efbc55'];
const europe={salary:2400,goal:5000,daily:8,step:1};
const starts={EGP:{salary:15000,goal:30000,daily:50,step:5},GBP:europe,EUR:europe};
const shares=[30,24,10,9,17];
let code='',salary=0,goal=0,monthsAhead=24,text,planning=false;
let engine,painter,memory,coinValue=1,chance=0;

const fill=(line,parts)=>line.replace(/\{(\w)\}/g,(_,k)=>parts[k]);
const cash=n=>number(Math.round(n))+'\u00a0'+copy.currency[code];
const percent=part=>new Intl.NumberFormat(locales[language],{style:'percent'}).format(part);
const round3=n=>{const step=10**Math.max(0,Math.floor(Math.log10(Math.abs(n)||1))-2);return Math.round(n/step)*step};
const readNumber=value=>Number(value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,''));
const savedShare=()=>100-shares.reduce((a,b)=>a+b,0);

/* Casho */
const look={x:0,y:0},aim={x:0,y:0};
let box={w:0,h:0},frame=0,before=0,owed=0,quiet=0,lastSeen=0,nextBlink=0,blinkAt=-1,held=null;
const restAfter=12000;

function measure(){
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!engine||(w===box.w&&h===box.h))return;
  box={w,h};
  const wide=Math.min(w*.8,h*.86*.8),tall=wide*1.25;
  const coin=Math.max(16,Math.min(26,wide*.048));
  engine.resize(w,h,coin);
  engine.casho_place((w-wide)/2,h-tall,wide,tall);
  painter.resize(w,h,wide,coin*2);
  wake();
}
function feel(){
  const mood=planning?.1+.9*chance:.85;
  const awake=Math.max(0,Math.min(1,(restAfter-(performance.now()-lastSeen))/2000));
  engine.casho_feel(mood,look.x,reduced.matches?0:awake);
}
function wake(){
  if(!engine)return;
  quiet=0;lastSeen=performance.now();
  if(reduced.matches){feel();engine.settle();paint();return}
  if(!frame){before=0;frame=requestAnimationFrame(tick)}
}
function paint(shut=0){
  const sheet=new Float32Array(memory.buffer,engine.casho_out(),(engine.casho_columns()+1)*(engine.casho_rows()+1)*2);
  const count=engine.coins_shown();
  painter.draw(sheet,new Float32Array(memory.buffer,engine.coins_out(),count*coinFields),count,look,shut);
}
function tick(now){
  owed=Math.min(owed+(before?now-before:16.7),50);before=now;
  look.x+=(aim.x-look.x)*.16;look.y+=(aim.y-look.y)*.16;
  feel();
  let speed=0;
  for(;owed>=16;owed-=16.667)speed=Math.max(speed,engine.step(1/60));
  if(now>nextBlink){blinkAt=now;nextBlink=now+2600+Math.random()*3200}
  const blink=(now-blinkAt)/220,shut=blink>=0&&blink<1?Math.sin(blink*Math.PI):0;
  paint(shut);
  quiet=speed<3&&!shut&&!held&&now-lastSeen>restAfter?quiet+1:0;
  // Nobody is here and nothing moves: stop drawing until somebody comes back.
  frame=quiet>30?0:requestAnimationFrame(tick);
}
function place(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
function listen(){
  let lookTimer=0;
  addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect();
    aim.x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width*.6)));
    aim.y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.55)/(r.height*.5)));
    clearTimeout(lookTimer);lookTimer=setTimeout(()=>{aim.x=aim.y=0},2500);
    if(!reduced.matches)wake();
  },{passive:true});
  canvas.addEventListener('pointerdown',e=>{
    if(reduced.matches)return;
    const at=place(e);held={...at,id:e.pointerId,far:0};
    canvas.setPointerCapture(e.pointerId);canvas.classList.add('held');
    engine.casho_grab(at.x,at.y);engine.toss(at.x,at.y,box.w*.2);wake();
  });
  canvas.addEventListener('pointermove',e=>{
    if(!held||held.id!==e.pointerId)return;
    const at=place(e),dx=at.x-held.x,dy=at.y-held.y;
    held.far=Math.max(held.far,Math.hypot(dx,dy));engine.casho_pull(dx,dy);
  });
  const release=e=>{
    if(!held||held.id!==e.pointerId)return;
    engine.casho_drop();
    if(held.far<8){engine.casho_poke(held.x,held.y,0,box.w*1.6);}
    held=null;canvas.classList.remove('held');wake();
  };
  canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);
}

/* Coins: the whole salary on payday, then only what is saved. */
let shownCoins=-1;
function showCoins(){
  coinValue=coinValues.find(v=>salary/v<=mostCoins)||Math.ceil(salary/mostCoins);
  const amount=planning?salary*savedShare()/100:salary;
  const count=amount>0?Math.max(1,Math.round(amount/coinValue)):0;
  id('worth').textContent=fill(!planning?text.worth:count?text.worthSaved:text.worthNone,{v:cash(coinValue)});
  if(!engine||count===shownCoins)return;
  if(planning&&count>shownCoins&&shownCoins>=0)engine.casho_hop(.22);
  shownCoins=count;
  engine.set_coins(count,Math.min(1.6,count*.06));
  wake();
}

/* Casho moves to the section being read. */
const seen=new Map();
function moveTo(slot){
  if(slot.classList.contains('live'))return;
  for(const other of slots)other.classList.toggle('live',other===slot);
  slot.append(stage);planning=slot!==payday;held=null;
  shownCoins=-1;measure();showCoins();wake();
}
function follow(entries){
  for(const entry of entries)seen.set(entry.target,entry.intersectionRatio);
  const here=slots.find(slot=>slot.classList.contains('live'));
  const best=slots.reduce((a,b)=>seen.get(b)>seen.get(a)?b:a);
  if(seen.get(best)>.4&&seen.get(best)>seen.get(here)+.1)moveTo(best);
}

/* Fields */
function showField(input,value){input.value=number(value)}
function onNumber(input,apply){
  input.addEventListener('focus',()=>input.select());
  input.addEventListener('change',()=>apply(readNumber(input.value)));
  input.addEventListener('keydown',e=>{if(e.key==='Enter')input.blur()});
}
onNumber(id('salary'),value=>{
  salary=Math.min(50000000,Math.max(100,value||starts[code].salary));
  showField(id('salary'),salary);shownCoins=-1;showShares();showCoins();runFutures();
});
onNumber(id('goal'),value=>{
  goal=Math.min(500000000,Math.max(1,value||starts[code].goal));
  showField(id('goal'),goal);showFutures();
});

/* Month */
const parts=()=>[...shares,savedShare()];
function showPlan(){
  id('saved').replaceChildren(number(Math.round(salary*savedShare()/100))+'\u00a0',make('small',copy.currency[code]));
  Array.from(id('strip').children).forEach((bar,i)=>{bar.style.width=parts()[i]+'%';bar.hidden=!parts()[i]});
}
function shareRow(i){
  const row=make('div',undefined,'share'),label=make('label',text.month.names[i]),out=make('output'),input=make('input');
  label.htmlFor=input.id='share-'+i;out.htmlFor=input.id;label.style.setProperty('--tone',tones[i]);
  Object.assign(input,{type:'range',min:0,max:70,step:1,value:shares[i]});
  const show=()=>{const line=cash(salary*shares[i]/100);out.textContent=line;input.setAttribute('aria-valuetext',line)};
  input.addEventListener('input',()=>{
    shares[i]=Math.min(Number(input.value),shares[i]+savedShare());
    input.value=shares[i];
    show();showPlan();runFutures();showCoins();
  });
  show();row.append(label,out,input);return row;
}
function showShares(){
  id('strip').replaceChildren(...tones.map(tone=>{const bar=make('i');bar.style.setProperty('--tone',tone);return bar}));
  id('shares').replaceChildren(...shares.map((_,i)=>shareRow(i)));
  showPlan();
}

/* Future */
const extra=()=>Number(id('extra').value);
let range={low:0,high:1},rangeFor='';
function play(daily,runs){engine.futures(salary,Math.max(0,salary*(100-savedShare())/100-daily*30),monthsAhead,runs)}
function runFutures(){
  if(!engine)return;
  /* The scale stays put while "every day" moves, so the hill is seen to move. */
  const key=[salary,savedShare(),monthsAhead,code].join();
  if(key!==rangeFor){
    rangeFor=key;
    play(Number(id('extra').max),2000);const high=engine.future_at(.998);
    play(0,2000);range={low:Math.min(0,engine.future_at(.002)),high:Math.max(high,salary*.5)};
  }
  play(extra(),futureRuns);showFutures();
}
function showFutures(){
  if(!engine)return;
  const was=chance;chance=engine.future_reaches(goal);
  if(planning&&was<.5&&chance>=.5)engine.casho_hop(.8);
  id('chance').textContent=percent(chance);
  id('chance-text').textContent=fill(text.future.chance,{g:cash(goal)});
  id('future-notes').textContent=fill(text.future.notes,{m:cash(round3(engine.future_at(.5))),s:percent(engine.future_short())});
  id('extra-out').textContent=cash(extra());id('extra').setAttribute('aria-valuetext',cash(extra()));
  drawChart();wake();
}
function drawChart(){
  const low=range.low,high=goal<=range.high*1.5?Math.max(range.high,goal*1.08):range.high,span=high-low,bins=72;
  const at=v=>(v-low)/span*100;
  let bars=Array.from({length:bins},(_,i)=>engine.future_reaches(low+span*i/bins)-engine.future_reaches(low+span*(i+1)/bins));
  for(let k=0;k<6;k++)bars=bars.map((b,i)=>((bars[i-1]??0)+b*2+(bars[i+1]??0))/4);
  const peak=Math.max(...bars)||1;
  const points=bars.map((b,i)=>[(i+.5)/bins*100,98-b/peak*80]);
  id('hill').setAttribute('d',`M0 100L${points.join('L')}L100 100Z`);
  const zero=Math.max(0,at(0)),reach=Math.min(100,Math.max(zero,at(goal)));
  id('split').innerHTML=[['#ef4444',0,zero],['#efbc55',zero,reach],['#146b56',reach,100]]
    .map(([tone,a,b])=>`<stop offset="${a}%" stop-color="${tone}"/><stop offset="${b}%" stop-color="${tone}"/>`).join('');
  const rough=span/(id('chart').clientWidth<420?3:5),base=10**Math.floor(Math.log10(rough));
  const step=[1,2,5,10].map(n=>n*base).find(n=>n>=rough),marks=[];
  for(let v=Math.ceil(low/step)*step;v<=high;v+=step){
    if(at(v)<3||at(v)>96)continue;
    const mark=make('bdi',number(v||0),'tick');mark.style.left=at(v)+'%';marks.push(mark);
  }
  if(goal<=high){
    const flag=make('div',undefined,at(goal)>70?'goal flip':'goal');
    flag.append(make('span',text.future.goalLine));flag.style.left=at(goal)+'%';marks.push(flag);
  }
  id('marks').replaceChildren(...marks);
}
function showFutureBody(){
  id('future-body').textContent=fill(text.future.body,{n:number(futureRuns),t:text.future.bodySpans[monthsAhead/12-1]});
}
id('extra').addEventListener('input',runFutures);
id('span').addEventListener('change',e=>{monthsAhead=Number(e.target.value);showFutureBody();runFutures()});

/* Without WebGL his picture stays and the sums are left out. */
function rest(){for(const slot of slots)slot.classList.remove('live')}
async function start(){
  const casho=new Image(),coin=new Image();
  casho.src=cashoPicture;coin.src=coinPicture;
  const bytes=Uint8Array.from(atob(salaryEngineCode),c=>c.charCodeAt(0));
  const [made]=await Promise.all([WebAssembly.instantiate(bytes),casho.decode(),coin.decode()]);
  const ready=made.instance.exports;
  painter=livePainter(canvas,casho,coin,ready.casho_columns(),ready.casho_rows());
  if(!painter)throw Error('WebGL is not available');
  engine=ready;memory=ready.memory;
  listen();moveTo(payday);runFutures();
  new ResizeObserver(measure).observe(stage);
  const watcher=new IntersectionObserver(follow,{threshold:[0,.2,.4,.6,.8,1]});
  for(const slot of slots){seen.set(slot,0);watcher.observe(slot)}
  reduced.addEventListener('change',wake);
  canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);engine=null;rest()});
}
mount(()=>{
  text=salaryCopy[language];document.title=text.title;document.querySelector('[data-casho]').alt=text.casho;
  for(const el of document.querySelectorAll('[data-s]'))el.textContent=el.dataset.s.split('.').reduce((v,k)=>v[k],text);
  if(copy.walletCode!==code){
    code=copy.walletCode;
    ({salary,goal}=starts[code]);
    Object.assign(id('extra'),{max:starts[code].daily,step:starts[code].step,value:0});
  }
  document.querySelectorAll('.unit').forEach(el=>el.textContent=copy.currency[code]);
  showField(id('salary'),salary);showField(id('goal'),goal);
  id('span').replaceChildren(...text.future.spans.map((label,i)=>new Option(label,(i+1)*12)));id('span').value=monthsAhead;
  for(const link of document.querySelectorAll('[data-home]'))link.href=siteLink('index.html',link.dataset.home);
  showShares();showFutureBody();showCoins();runFutures();
});
start().catch(error=>{console.error(error);rest()});
const bar=document.querySelector('.nav');
addEventListener('scroll',()=>bar.classList.toggle('scrolled',scrollY>12),{passive:true});
