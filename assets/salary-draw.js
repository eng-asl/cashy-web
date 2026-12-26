/* Draws Casho as a soft sheet, and the coins around him, in one canvas. */
const coinFields=6;
function livePainter(canvas,cashoImage,coinImage,columns,rows){
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});
  if(!gl)return null;
  function build(vertex,fragment){
    const program=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
    }
    gl.linkProgram(program);
    return {use:()=>gl.useProgram(program),uniform:name=>gl.getUniformLocation(program,name),attribute:name=>gl.getAttribLocation(program,name)};
  }
  function texture(image){
    const made=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,made);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    for(const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE);
    for(const size of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,size,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    return made;
  }
  /* A picture drawn much smaller than it is turns rough, so shrink it first. */
  function shrunk(image,width){
    const size=Math.min(width,image.naturalWidth),made=document.createElement('canvas');
    made.width=size;made.height=Math.round(size*image.naturalHeight/image.naturalWidth);
    const pen=made.getContext('2d');pen.imageSmoothingQuality='high';pen.drawImage(image,0,0,made.width,made.height);
    return made;
  }
  const body=build(`attribute vec2 place;attribute vec2 spot;uniform vec2 size;varying vec2 at;
    void main(){at=spot;gl_Position=vec4(place.x/size.x*2.0-1.0,1.0-place.y/size.y*2.0,0.0,1.0);}`,
  `precision highp float;uniform sampler2D picture;uniform vec2 look;uniform float shut;varying vec2 at;
    const vec2 leftEye=vec2(0.387,0.3805),rightEye=vec2(0.6225,0.4045),eyeSize=vec2(0.0675,0.0545);
    float around(vec2 p,vec2 eye){return 1.0-smoothstep(1.0,1.45,length((p-eye)/eyeSize));}
    void main(){
      float a=around(at,leftEye),b=around(at,rightEye);
      vec2 eye=a>b?leftEye:rightEye;
      vec2 p=at-look*vec2(0.012,0.008)*max(a,b);
      vec4 color=texture2D(picture,p);
      vec2 d=(p-eye)/eyeSize;
      float inside=1.0-smoothstep(0.96,1.03,length(d));
      if(shut>0.0&&inside>0.0){
        // The lid takes its skin from just above and just below the eye, and
        // comes down from the top edge to the bottom one.
        float tall=sqrt(max(0.0,1.0-d.x*d.x)),reach=(tall+0.14)*eyeSize.y;
        vec4 skin=mix(texture2D(picture,vec2(p.x,eye.y-reach)),texture2D(picture,vec2(p.x,eye.y+reach)),clamp(d.y/(2.0*tall+0.28)+0.5,0.0,1.0));
        float edge=tall*mix(-1.0,0.62,shut);
        float lid=max(1.0-smoothstep(edge-0.02,edge+0.02,d.y),smoothstep(0.75,1.0,shut));
        float line=(1.0-smoothstep(0.05,0.09,abs(d.y-edge)/(0.35+0.65*tall)))*step(abs(d.x),0.95);
        vec4 closed=mix(mix(color,skin,lid),vec4(0.07,0.15,0.11,1.0),line);
        color=mix(color,closed,inside);
      }
      gl_FragColor=color;
    }`);
  const coin=build(`attribute vec2 place;attribute vec4 look;uniform vec2 size;uniform float density;varying vec4 face;
    void main(){face=look;gl_PointSize=2.0*look.z*density+2.0;gl_Position=vec4(place.x/size.x*2.0-1.0,1.0-place.y/size.y*2.0,0.0,1.0);}`,
  `precision highp float;uniform sampler2D picture;uniform float density;varying vec4 face;
    void main(){
      float radius=face.z*density;
      vec2 p=(gl_PointCoord*2.0-1.0)*(1.0+1.0/radius);
      float c=cos(face.x),s=sin(face.x);
      p=mat2(c,-s,s,c)*p;
      float open=max(abs(cos(face.y)),0.14),thick=0.13*sqrt(1.0-open*open);
      vec2 front=vec2(p.x,(p.y+thick)/open),back=vec2(p.x,(p.y-thick)/open);
      float soft=1.5/(radius*open);
      float cover=1.0-smoothstep(1.0-soft,1.0,length(front));
      float edge=max(1.0-smoothstep(1.0-soft,1.0,length(back)),(1.0-smoothstep(1.0-soft,1.0,abs(p.x)))*step(abs(p.y),thick));
      vec4 shade=vec4(0.66,0.43,0.10,1.0)*edge;
      vec4 picked=texture2D(picture,front*0.5+0.5)*cover;
      gl_FragColor=(picked+shade*(1.0-picked.a))*face.w;
    }`);
  const spots=[],order=[];
  for(let row=0;row<=rows;row++)for(let column=0;column<=columns;column++){
    spots.push(column/columns,row/rows);
    if(row<rows&&column<columns){
      const i=row*(columns+1)+column,below=i+columns+1;
      order.push(i,i+1,below,i+1,below+1,below);
    }
  }
  const buffer=(kind,data)=>{const made=gl.createBuffer();gl.bindBuffer(kind,made);if(data)gl.bufferData(kind,data,gl.STATIC_DRAW);return made};
  const spotBuffer=buffer(gl.ARRAY_BUFFER,new Float32Array(spots)),orderBuffer=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(order));
  const sheetBuffer=buffer(gl.ARRAY_BUFFER),coinBuffer=buffer(gl.ARRAY_BUFFER);
  let cashoTexture=null,coinTexture=null,width=1,height=1,density=1;
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  function feed(source,buffer,name,count,stride,start){
    const at=source.attribute(name);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,count,gl.FLOAT,false,stride*4,start*4);
  }
  return {
    resize(w,h,cashoWidth,coinWidth){
      width=w;height=h;density=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.round(w*density);canvas.height=Math.round(h*density);
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.deleteTexture(cashoTexture);gl.deleteTexture(coinTexture);
      coinTexture=texture(shrunk(coinImage,Math.round(coinWidth*density*1.1)));
      cashoTexture=texture(shrunk(cashoImage,Math.round(cashoWidth*density*1.15)));
    },
    draw(sheet,coins,count,look,shut){
      gl.clear(gl.COLOR_BUFFER_BIT);
      body.use();
      gl.uniform2f(body.uniform('size'),width,height);gl.uniform2f(body.uniform('look'),look.x,look.y);gl.uniform1f(body.uniform('shut'),shut);
      gl.bindTexture(gl.TEXTURE_2D,cashoTexture);
      gl.bindBuffer(gl.ARRAY_BUFFER,sheetBuffer);gl.bufferData(gl.ARRAY_BUFFER,sheet,gl.STREAM_DRAW);
      feed(body,sheetBuffer,'place',2,2,0);feed(body,spotBuffer,'spot',2,2,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,orderBuffer);
      gl.drawElements(gl.TRIANGLES,order.length,gl.UNSIGNED_SHORT,0);
      if(!count)return;
      coin.use();
      gl.uniform2f(coin.uniform('size'),width,height);gl.uniform1f(coin.uniform('density'),density);
      gl.bindTexture(gl.TEXTURE_2D,coinTexture);
      gl.bindBuffer(gl.ARRAY_BUFFER,coinBuffer);gl.bufferData(gl.ARRAY_BUFFER,coins,gl.STREAM_DRAW);
      feed(coin,coinBuffer,'place',2,coinFields,0);feed(coin,coinBuffer,'look',4,coinFields,2);
      gl.drawArrays(gl.POINTS,0,count);
    }
  };
}
