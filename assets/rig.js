(async function animateCasho(){
  const photo=document.querySelector('#casho');
  const figure=photo.parentElement;
  const canvas=figure.querySelector('canvas');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  await photo.decode();
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});
  if(!gl) return;
  const vertex='attribute vec2 position;varying vec2 uv;void main(){uv=vec2((position.x+1.0)*0.5,(1.0-position.y)*0.5);gl_Position=vec4(position,0.,1.);}';
  const fragment=`precision mediump float;
    uniform sampler2D portrait;
    uniform float turn;
    uniform float breath;
    uniform float nod;
    varying vec2 uv;
    float influence(vec2 p,vec2 center,vec2 spread){vec2 d=(p-center)/spread;return exp(-dot(d,d));}
    void main(){
      vec2 p=uv;
      // The laptop stays fixed. The hood follows the head less than the face.
      float upper=1.0-smoothstep(.51,.74,p.y);
      float face=influence(p,vec2(.51,.40),vec2(.29,.20));
      float leaves=1.0-smoothstep(.13,.28,p.y);
      p.x-=turn*(.016*upper+.025*face+.009*leaves);
      p.y-=upper*(nod*.005+breath*.003)+turn*(uv.x-.5)*upper*.023;
      p.x=.5+(p.x-.5)*(1.0+abs(turn)*.019*upper);
      float eyes=influence(p,vec2(.37,.38),vec2(.055,.050))+influence(p,vec2(.61,.405),vec2(.057,.050));
      p.x-=turn*.008*eyes;
      if(p.x<0.||p.x>1.||p.y<0.||p.y>1.){gl_FragColor=vec4(0.);return;}
      gl_FragColor=texture2D(portrait,p);
    }`;
  function compile(type,source){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Portrait shader unavailable');
    return shader;
  }
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,'position');
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
  for(const sample of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,sample,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
  const turn=gl.getUniformLocation(program,'turn'),breath=gl.getUniformLocation(program,'breath'),nod=gl.getUniformLocation(program,'nod');
  let aim=0,angle=0,lastPointer=-10000,frame=0,visible=true,manualPause=false,previous=0;
  const hero=document.querySelector('.hero');
  const pause=document.createElement('button');
  pause.className='motion-control';
  hero.append(pause);
  function setPauseLabel(){
    const label=manualPause?h.play:h.pause;
    pause.setAttribute('aria-label',label);pause.title=label;pause.textContent=manualPause?'▷':'Ⅱ';
  }
  pause.addEventListener('click',()=>{manualPause=!manualPause;setPauseLabel();schedule()});
  setPauseLabel();
  document.addEventListener('cashy-language',setPauseLabel);
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=hero.getBoundingClientRect();
    aim=Math.max(-1,Math.min(1,(e.clientX/r.width-.62)*2.7));
    lastPointer=performance.now();
  },{passive:true});
  function draw(now){
    frame=0;
    if(!visible||document.hidden||reduced.matches||manualPause)return;
    if(now-previous>=32){
      previous=now;
      const t=now*.001;
      const target=now-lastPointer<1700?aim:Math.sin(t*.7)*.85;
      angle+=(target-angle)*.12;
      gl.uniform1f(turn,angle);gl.uniform1f(breath,Math.sin(t*1.8));gl.uniform1f(nod,Math.sin(t*.92));
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      figure.classList.add('ready');
    }
    frame=requestAnimationFrame(draw);
  }
  function schedule(){
    cancelAnimationFrame(frame);
    if(reduced.matches){figure.classList.remove('ready');canvas.style.visibility='hidden';pause.hidden=true;return;}
    canvas.style.visibility='';pause.hidden=false;frame=requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>{
    const r=figure.getBoundingClientRect();
    const ratio=photo.naturalWidth/photo.naturalHeight;
    const width=Math.min(r.width,r.height*ratio),height=width/ratio;
    const density=Math.min(devicePixelRatio,1.6);
    canvas.style.width=width+'px';canvas.style.height=height+'px';
    canvas.width=Math.max(1,Math.round(width*density));canvas.height=Math.max(1,Math.round(height*density));
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    schedule();
  }).observe(figure);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(hero);
  reduced.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',schedule);
  canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);figure.classList.remove('ready');canvas.style.display='none';pause.remove()});
})().catch(()=>{document.querySelector('.character').classList.remove('ready')});

