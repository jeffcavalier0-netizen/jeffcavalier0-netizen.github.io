/* First screen: a gray whale comes up beside the boat, blows, and the mist lands on the glass. */
(function(){
  var stage=document.querySelector('.sea'); if(!stage) return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv=stage.querySelector('canvas'), again=stage.querySelector('[data-again]'), count=stage.querySelector('[data-count]');
  if(calm){stage.classList.add('stillonly');return;}
  var gl=null; try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
  if(!gl){stage.classList.add('stillonly');return;}
  var VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  var FS=['precision highp float;varying vec2 v;',
  'uniform sampler2D sea,wh,mk,rp,dr;uniform vec4 view;uniform vec2 res;uniform float t,lev,kick,lean,hasdr;uniform vec2 mv;',
  'float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
  'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}',
  'vec3 scene(vec2 s,vec2 rip){',
  ' vec2 q=s; q.y+=sin(t*.7)*3.;',
  ' vec2 fl=vec2(ns(q*.021+vec2(t*.34,t*.12))-.5,ns(q*.026+vec2(9.-t*.25,t*.3))-.5);',
  ' vec2 fs=vec2(ns(q*.075+vec2(t*.9,-t*.5))-.5,ns(q*.08+vec2(-t*.7,t*.8))-.5);',
  ' vec2 w=q+fl*13.+fs*4.5+rip*26.;',
  ' w=clamp(w,vec2(2.),vec2(1198.,948.));',
  ' vec3 c=texture2D(sea,w/vec2(1200.,950.)).rgb;',
  ' float lu=dot(c,vec3(.33));float tw=ns(q*.16+vec2(t*2.2,-t*1.6));',
  ' c*=mix(1.,.45+1.15*tw,smoothstep(.62,.92,lu));',
  ' float sp=max(0.,rip.x*.8-rip.y*1.1);c+=vec3(.75,.86,.82)*sp*.9+vec3(.95,1.,.95)*pow(sp,3.)*2.4;',
  /* the whale */
  ' vec2 a=s-mv-vec2(0.,450.);a.y+=sin(t*.7+.5)*2.;',
  ' float dep=lev; vec2 u=a+(fl*16.+fs*7.+rip*22.)*clamp(dep*2.2,.0,1.);',
  ' u.x=max(u.x,1.);',
  ' if(u.y>1.&&u.x<790.){vec2 uu=vec2(u.x,min(u.y,498.))/vec2(1200.,500.);vec3 m=texture2D(mk,uu).rgb;',
  '  if(m.r>.004){float n=(ns(u*.05+t*.6)-.5)*.13+(ns(u*.16-t*.5)-.5)*.07;float hh=m.g+n;',
  '   vec3 wc=texture2D(wh,uu).rgb;vec3 deep=texture2D(wh,uu,3.2).rgb;',
  '   float up=smoothstep(dep-.015,dep+.045,hh);up=mix(up,1.,step(dep,.002));',
  '   float under=clamp(1.02-(dep-hh)*1.15,0.,1.)*.72;',
  '   vec3 ud=mix(deep*vec3(.55,.86,.78)+vec3(.0,.035,.03),c,.42);',
  '   float wt=1.-smoothstep(0.,.5,dep);',
  '   vec3 lit=wc*(1.+.16*wt*(ns(u*.05+vec2(t*.5,0.))-.5));',
  '   float gl2=dot(wc,vec3(.33));lit*=mix(1.,.6+.85*tw,smoothstep(.72,.95,gl2));',
  '   vec3 k=mix(mix(c,ud,under),lit,up);',
  '   float band=1.-smoothstep(0.,.055,abs(hh-dep));float fo=ns(u*.22+t*1.1)*.6+ns(u*.5-t)*.5;',
  '   k=mix(k,vec3(.92,.97,.95),band*smoothstep(.42,.72,fo)*smoothstep(.0,.06,dep)*.95);',
  '   c=mix(c,k,m.r);}}',
  /* boat and dog */
  ' vec2 b=s-vec2(0.,450.);b.y+=sin(t*.9+2.)*2.6+(1200.-b.x)*.004*sin(t*.63);',
  ' vec2 pv=vec2(1112.,240.);vec2 r=b-pv;float wgt=smoothstep(1118.,1015.,b.x)*smoothstep(268.,236.,b.y);',
  ' float an=(lean*.085+sin(t*1.7)*.008)*wgt;b=pv+vec2(r.x*cos(an)-r.y*sin(an),r.x*sin(an)+r.y*cos(an))+vec2(lean*9.*wgt,0.);',
  ' if(b.y>0.){vec2 bu=vec2(min(b.x,1199.),min(b.y,498.))/vec2(1200.,500.);float ba=texture2D(mk,bu).b;if(b.x<210.)ba=0.;c=mix(c,texture2D(wh,bu).rgb,ba);}',
  ' return c;}',
  'void main(){vec2 uv=vec2(v.x,1.-v.y);vec4 R=texture2D(rp,uv);vec2 rip=(R.rg-.5)*2.;rip*=step(.012,abs(rip));',
  ' vec2 off=vec2(0.);float rim=0.;',
  ' if(hasdr>.5){vec4 d=texture2D(dr,uv);float a=smoothstep(.40,.60,d.a);vec2 n=(d.rg-.5)*2.;float rr=clamp(length(n),0.,1.);off=n*a*46.;float ed=smoothstep(.62,1.,rr);rim=a*(ed*(n.y*.34-.02)+.05+.62*smoothstep(.17,.0,length(n-vec2(-.3,-.42))));}',
  ' vec2 s=view.xy+uv*view.zw+off;',
  ' vec3 c=scene(s,rip);c+=rim;',
  ' float fog=R.b;c=mix(c,mix(c,vec3(.80,.90,.88),.78),fog*(1.-step(1.,length(off))*.85));',
  ' gl_FragColor=vec4(c,1.);}'].join('\n');
  function sh(ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
  var pr; try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 0;}catch(e){stage.classList.add('stillonly');return;}
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
  var U={};['sea','wh','mk','rp','dr','view','res','t','lev','kick','lean','hasdr','mv'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
  function tex(i,mip){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x;}
  ['sea','wh','mk','rp','dr'].forEach(function(n,i){gl.uniform1i(U[n],i);});

  /* ripples and fog on a small grid */
  var GW=160,GH=96,A=new Float32Array(GW*GH),B=new Float32Array(GW*GH),fog=new Float32Array(GW*GH),G=new Uint8Array(GW*GH*4);
  function poke(x,y,r,f){var cx=x*GW,cy=y*GH;for(var j=Math.max(1,cy-r|0);j<Math.min(GH-1,cy+r+1);j++)for(var i=Math.max(1,cx-r|0);i<Math.min(GW-1,cx+r+1);i++){var d=Math.hypot(i-cx,(j-cy)*1.1)/r;if(d<1)A[j*GW+i]+=f*(1-d*d);}}
  function wipe(x,y,r){var cx=x*GW,cy=y*GH;for(var j=Math.max(0,cy-r|0);j<Math.min(GH,cy+r+1);j++)for(var i=Math.max(0,cx-r|0);i<Math.min(GW,cx+r+1);i++){var d=Math.hypot(i-cx,j-cy)/r;if(d<1)fog[j*GW+i]*=d*d*.7;}}
  function stepGrid(){var i,j,k;for(j=1;j<GH-1;j++)for(i=1;i<GW-1;i++){k=j*GW+i;B[k]=((A[k-1]+A[k+1]+A[k-GW]+A[k+GW])*.5-B[k])*.972;}var q=A;A=B;B=q;
    for(j=0;j<GH;j++)for(i=0;i<GW;i++){k=j*GW+i;var dx=(i>0&&i<GW-1)?A[k+1]-A[k-1]:0,dy=(j>0&&j<GH-1)?A[k+GW]-A[k-GW]:0;fog[k]*=.9925;
      G[k*4]=Math.max(0,Math.min(255,128+dx*110));G[k*4+1]=Math.max(0,Math.min(255,128+dy*110));G[k*4+2]=Math.min(255,fog[k]*255);G[k*4+3]=255;}}

  /* water drops on the glass */
  var dc=document.createElement('canvas'),dx=dc.getContext('2d'),spr=document.createElement('canvas');spr.width=spr.height=96;
  (function(){var x=spr.getContext('2d'),im=x.createImageData(96,96);for(var j=0;j<96;j++)for(var i=0;i<96;i++){var a=(i-47.5)/47.5,b=(j-47.5)/47.5,r=Math.sqrt(a*a+b*b),k=(j*96+i)*4;if(r<1){im.data[k]=128+a*126;im.data[k+1]=128+b*126;im.data[k+2]=(1-r)*255;im.data[k+3]=Math.min(255,Math.max(0,(1-r)*900));}}x.putImageData(im,0,0);})();
  var drops=[],puffs=[],pc=stage.querySelector('.mist'),px=pc.getContext('2d'),puff=document.createElement('canvas');puff.width=puff.height=128;
  (function(){var x=puff.getContext('2d');for(var i=0;i<46;i++){var a=Math.random()*6.3,r=Math.pow(Math.random(),.8)*40,q=5+Math.random()*17*(1-r/60),cx=64+Math.cos(a)*r,cy=64+Math.sin(a)*r,g=x.createRadialGradient(cx,cy,0,cx,cy,q);g.addColorStop(0,'rgba(247,252,250,'+(.10+Math.random()*.3).toFixed(2)+')');g.addColorStop(1,'rgba(240,250,246,0)');x.fillStyle=g;x.fillRect(cx-q,cy-q,q*2,q*2);}
    for(i=0;i<60;i++){a=Math.random()*6.3;r=20+Math.random()*40;x.fillStyle='rgba(255,255,255,'+(.25+Math.random()*.5).toFixed(2)+')';x.beginPath();x.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,.5+Math.random()*.9,0,7);x.fill();}})();

  var W,H,view=[0,0,1200,950],DPR=1,sc=1;
  function size(){var r=stage.getBoundingClientRect();W=Math.max(300,r.width);H=Math.max(300,r.height);DPR=Math.min(window.devicePixelRatio||1,1.4);
    cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);dc.width=Math.round(W*.75);dc.height=Math.round(H*.75);pc.width=Math.round(W*.5);pc.height=Math.round(H*.5);
    sc=Math.max(W/1200,H/940);if(W<760)sc=Math.max(sc,W/640);
    var vw=W/sc,vh=H/sc,vx=Math.max(0,Math.min(1200-vw,(vw>1000?600:vw<700?792:842)-vw/2)),vy=Math.max(0,Math.min(946-vh,700-vh*(H<640?.7:.71)));
    view=[vx,vy,vw,vh];gl.viewport(0,0,cv.width,cv.height);}
  function toUV(x,y){return [(x-view[0])/view[2],(y-view[1])/view[3]];}

  var T=0,lev=1.25,state='wait',st=0,mx=0,my=0,tx=0,ty=0,lean=0,wantLean=0,kick=0,blows=0,first=true;
  function blow(){blows++;if(count)count.textContent=blows===1?'1 blow':blows+' blows';wantLean=1;setTimeout(function(){wantLean=0;},2600);
    var o=toUV(255,586),n=W<760?90:150;if(o[0]<.04)o[0]=.04;
    for(var i=0;i<n;i++){var e=i/n,a=-1.02+Math.random()*(.3+e*.42),s=(.45+Math.random()*1.15)*H*1.15*(1-e*.35);puffs.push({x:o[0]*W+Math.random()*26,y:o[1]*H+8,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:H*(.035+Math.random()*.06),l:0,m:1.5+Math.random()*1.9,d:e*.55});}
    setTimeout(land,520);sound();}
  function land(){var n=W<760?52:120,u=Math.min(W,1100);for(var i=0;i<n;i++){var r=(Math.random()<.16?.013:.0062)*u*(.55+Math.random()*.9);r=Math.max(3.2,r);
      drops.push({x:Math.pow(Math.random(),.82)*W,y:H*(.04+Math.random()*.93),r:r,v:0,g:.6+Math.random(),b:Math.random()*.5,s:.82+Math.random()*.3});}
    for(var k=0;k<fog.length;k++){var ix=k%GW/GW,iy=(k/GW|0)/GH;fog[k]=Math.min(.5,fog[k]+.36*Math.exp(-Math.pow((ix-.35)*1.5,2)-Math.pow((iy-.62)*1.35,2)));}
    if(drops.length>220)drops.splice(0,drops.length-220);}
  var ac=null,on=false;
  function sound(){if(!on)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var L=ac.sampleRate*1.6,b=ac.createBuffer(1,L,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<L;i++)d[i]=(Math.random()*2-1);
    var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime;s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(520,n);f.frequency.exponentialRampToValueAtTime(1700,n+.18);f.frequency.exponentialRampToValueAtTime(380,n+1.4);f.Q.value=.7;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.5,n+.07);g.gain.exponentialRampToValueAtTime(.001,n+1.5);s.connect(f);f.connect(g);g.connect(ac.destination);s.start();}catch(e){}}
  function go(s){state=s;st=T;}

  function frame(dt){T+=dt;
    if(state==='wait'&&T-st>(first?.25:1.5)){go('rise');}
    if(state==='rise'){var k=Math.min(1,(T-st)/(first?1.7:2.1));var e=1-Math.pow(1-k,2.6);lev=1.25*(1-e);if(Math.random()<.5&&k<.8){var o=toUV(200+Math.random()*520,590+Math.random()*190);poke(o[0],o[1],3+Math.random()*3,.34);}
      if(k>.55&&!frame.b){frame.b=true;blow();}
      if(k>=1){lev=0;go('up');frame.b=false;first=false;}}
    if(state==='sink'){var q=Math.min(1,(T-st)/1.25);lev=1.25*q*q;if(Math.random()<.5){var o2=toUV(200+Math.random()*520,600+Math.random()*180);poke(o2[0],o2[1],4,.3);}if(q>=1)go('wait');}
    mx+=(tx-mx)*Math.min(1,dt*1.5);my+=(ty-my)*Math.min(1,dt*1.5);lean+=(wantLean-lean)*Math.min(1,dt*(wantLean?5:1.6));
    var sl=(state==='rise')?-70*(lev/1.25):0;
    stepGrid();
    /* drops */
    var i,d;dx.clearRect(0,0,dc.width,dc.height);
    for(i=drops.length-1;i>=0;i--){d=drops[i];d.r-=dt*.32*(d.r<6?1.5:.7);if(d.r>W*.0085){d.v+=dt*d.g*70*(d.r/12);d.v*=.985;}else d.v*=.94;d.y+=d.v*dt;d.x+=Math.sin(d.y*.03+d.b*9)*d.v*dt*.12;
      if(d.v>26&&Math.random()<dt*7)drops.push({x:d.x+(Math.random()-.5)*3,y:d.y-d.r*1.6,r:d.r*.34,v:0,g:.4,b:0,s:1});
      if(d.r<2.2||d.y>H+30){drops.splice(i,1);continue;}
      var w=d.r*2.3*d.s*.75,h2=d.r*2.3*(1+Math.min(.34,d.v*.004))*.75;dx.drawImage(spr,d.x*.75-w/2,d.y*.75-h2/2,w,h2);}
    gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,GW,GH,0,gl.RGBA,gl.UNSIGNED_BYTE,G);
    gl.uniform1f(U.hasdr,drops.length?1:0);
    if(drops.length){gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,dc);}
    gl.uniform4f(U.view,view[0],view[1],view[2],view[3]);gl.uniform1f(U.t,T);gl.uniform1f(U.lev,lev);gl.uniform1f(U.lean,lean);gl.uniform2f(U.mv,mx+sl,my);
    gl.drawArrays(gl.TRIANGLES,0,3);
    /* the blow */
    if(puffs.length||frame.c){px.clearRect(0,0,pc.width,pc.height);frame.c=puffs.length;
      for(i=puffs.length-1;i>=0;i--){d=puffs[i];if(d.d>0){d.d-=dt;continue;}d.l+=dt;var p=d.l/d.m;if(p>=1){puffs.splice(i,1);continue;}d.vx*=1-dt*1.5;d.vy*=1-dt*2.1;d.vy+=dt*40;d.vx+=dt*130;d.x+=d.vx*dt;d.y+=d.vy*dt;var rr=d.r*(1+p*4.6);px.globalAlpha=Math.min(1,p*9)*(1-p)*(1-p)*.95;px.save();px.translate(d.x*.5,d.y*.5);px.rotate(d.m*9+d.l*.4);px.drawImage(puff,-rr*.5,-rr*.5,rr,rr);px.restore();}
      px.globalAlpha=1;}
  }

  var need=[['sea.webp',0,0],['whale.webp',1,1],['mask.webp',2,0]],got=0,ready=false;
  need.forEach(function(n){var im=new Image();im.onload=function(){tex(n[1],false);
      if(n[2]){
        /* full size for the sharp view, small copies for the view under water */
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,big(im));gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);}
      else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
      if(++got===3)start();};im.onerror=function(){stage.classList.add('stillonly');};im.src='img/'+n[0];});
  function big(im){var c=document.createElement('canvas');c.width=2048;c.height=512;c.getContext('2d').drawImage(im,0,0,2048,512);return c;}
  function start(){tex(3,false);tex(4,false);size();ready=true;frame(.001);stage.classList.add('live');last=0;tick();}

  var last=0,vis=true,run=false;
  function tick(){if(run)return;run=true;requestAnimationFrame(loop);}
  function loop(n){if(!vis||document.hidden){run=false;last=0;return;}var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;frame(dt);requestAnimationFrame(loop);}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&ready)tick();},{threshold:.02}).observe(stage);
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&ready&&vis)tick();});
  addEventListener('resize',function(){if(ready){size();frame(.001);}});

  var lx=null,ly=null;
  stage.addEventListener('pointermove',function(e){if(!ready)return;var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,sp=lx===null?0:Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;
    if(sp>1){poke(x,y,3.4,Math.min(.5,sp*.018));wipe(x,y,GH*.15);var rad=Math.max(34,W*.038);for(var i=drops.length-1;i>=0;i--){var d=drops[i];if(Math.hypot(d.x-x*W,d.y-y*H)<rad+d.r)drops.splice(i,1);}}
    var sx=view[0]+x*view[2],sy=view[1]+y*view[3];tx=Math.max(-46,Math.min(0,(sx-560)*.09-18));ty=Math.max(-9,Math.min(12,(sy-700)*.05));});
  stage.addEventListener('pointerleave',function(){lx=null;tx=0;ty=0;});
  stage.addEventListener('pointerdown',function(e){if(!ready||e.target.closest('a,button'))return;var r=stage.getBoundingClientRect();poke((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,6,1.5);});
  if(again)again.addEventListener('click',function(){on=true;if(!ready)return;if(state==='up')go('sink');});
  window.__sea={go:function(s){go(s);},step:function(n,dt){vis=false;for(var i=0;i<n;i++)frame(dt||.033);},st:function(){return {state:state,lev:lev,drops:drops.length,blows:blows,T:T};}};
})();
