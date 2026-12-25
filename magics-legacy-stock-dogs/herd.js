/* First screen: you stand in the flock. The dog runs behind the sheep wherever your hand goes, and they lean away from him. */
(function(){
  var stage=document.querySelector('.field'); if(!stage) return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=stage.querySelector('canvas'),pick=[].slice.call(document.querySelectorAll('[data-dog]'));
  function still(){stage.classList.add('stillonly');var s=document.querySelector('.send');if(s)s.hidden=true;}
  if(calm){still();return;}
  var gl=null;try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
  if(!gl){still();return;}
  var L=300,T=260,FY=360,FW=1824,FH=617;
  /* heads: x, y in the photo, reach, how easily they move */
  var HD=[[88,525,92,.9],[272,505,104,1.1],[556,560,84,.8],[728,575,96,.35],[842,455,104,1.25],[980,560,90,.35],[540,650,104,.8],[722,730,92,.7],[1130,650,96,.7],[36,610,70,.8],[262,830,100,.7],[-84,570,104,1],[1120,612,92,1.1],[1606,455,104,1.2],[-250,520,96,1],[850,720,92,.7]];
  var N=HD.length;
  var VS='attribute vec2 p;varying vec2 v;uniform vec4 box;uniform vec4 view;void main(){v=p;vec2 s=box.xy+p*box.zw;vec2 c=(s-view.xy)/view.zw*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);}';
  var FS=['precision highp float;varying vec2 v;uniform sampler2D tx;uniform int mode;uniform vec4 src;uniform float ph,run,flip,shade,t;uniform vec4 hd['+N+'];uniform vec2 dr;',
  'void main(){',
  ' if(mode==0){vec2 u=v;vec3 c=texture2D(tx,u).rgb;gl_FragColor=vec4(c,1.);return;}',
  ' if(mode==1){vec2 u=v;if(flip>.5)u.x=1.-u.x;',
  '  float leg=smoothstep(.52,1.,u.y);float fr=u.x<.5?1.:-1.;u.x+=leg*run*.055*sin(ph+fr*1.3+u.x*5.);u.y+=run*.03*sin(ph*1.+u.x*4.2)*(1.-u.y*.6);',
  '  if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)discard;vec4 c=texture2D(tx,src.xy+u*src.zw);c.rgb*=shade;gl_FragColor=vec4(c.rgb*c.a,c.a);return;}',
  ' if(mode==3){vec2 q=(v-.5)*2.;float a=(1.-smoothstep(.1,1.,length(q)))*.42;gl_FragColor=vec4(vec3(.03,.07,.02)*a,a);return;}',
  ' vec2 P=vec2(v.x*'+FW+'.-'+L+'.,v.y*'+(FH+60)+'.+'+(FY-60)+'.);vec2 o=vec2(0.);float ws=.0001;',
  ' for(int i=0;i<'+N+';i++){vec4 h=hd[i];vec2 q=(P-h.xy-h.zw*.8)/vec2(1.,1.25);float w=exp(-dot(q,q)/(2.*62.*62.));o+=h.zw*w;ws+=w;}',
  ' o/=max(1.,ws);P-=o;P-=dr*smoothstep(1100.,700.,P.y+100.);',
  ' vec2 u=vec2((P.x+'+L+'.)/'+FW+'.,(P.y-'+FY+'.)/'+FH+'.);if(u.y<0.003)discard;u.x=clamp(u.x,.001,.999);u.y=min(u.y,.998);vec4 c=texture2D(tx,u);gl_FragColor=vec4(c.rgb*c.a,c.a);}'].join('\n');
  function sh(y,s){var o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;}
  var pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 0;}catch(e){still();window.__glerr=String(e);return;}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
  var pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
  var U={};['box','view','tx','mode','src','ph','run','flip','shade','t','hd','dr'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
  var SP={collie:[4,4,199,135,1,'l'],corgi:[209,4,182,102,.78,'r'],merle:[397,4,218,183,1.02,'l'],curly:[621,4,181,152,.92,'l'],down:[4,193,255,144,.86,'l'],man:[265,193,109,319,1,'l']};
  var W,H,view=[0,0,1,1],small,MF=352,MS=1,LO=190,vhs=false;
  function size(){var r=stage.getBoundingClientRect();W=Math.max(300,r.width);H=Math.max(300,r.height);small=W<700;var D=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
    var s=Math.max(W/1640,H/1130,small?W/640:0,W>=700?H/830:0);var vw=W/s,vh=H/s,cx=small?600:612,top=Math.max(-T,(small?705:662)-vh);view=[Math.max(-L,Math.min(w2()-vw,cx-vw/2)),top,vw,vh];vhs=!small&&vh<700;MS=small?.84:vhs?.8:1;MF=small?378:Math.max(352,view[1]+20+319*MS);LO=Math.max(200,Math.min(424,view[1]+vh*(small?.52:vh<700?.66:.575)));gl.viewport(0,0,cv.width,cv.height);}
  function w2(){return FW-L;}
  var T0=0,dog={x:1500,y:300,vx:0,vy:0,f:-1,ph:0,kind:'collie',idle:0,run:0},goal={x:330,y:330},hand=false,hs=[],flock=0,fv=0,intro=0,auto=0,busy=0;
  HD.forEach(function(h,i){hs.push({x:0,y:0,vx:0,vy:0,p:i*1.7,n:Math.random()*4});});
  function dscale(y){return .34+.66*Math.max(0,Math.min(1.1,(y-150)/300));}
  function step(dt){T0+=dt;
    if(!hand){auto-=dt;if(auto<=0){intro++;var c=view[0]+view[2]/2,r=view[2]*.36;if(intro===1){goal.x=c-r;goal.y=400;auto=2.1;}else{var side=intro%2?-1:1;goal.x=c+side*r*(.5+Math.random()*.5);goal.y=LO+10+Math.random()*(440-LO);auto=2.6+Math.random()*2.6;}}}
    var dx=goal.x-dog.x,dy=goal.y-dog.y,d=Math.hypot(dx,dy),mx=(intro===1&&!hand?760:620),want=Math.min(mx,d*3.1);if(d<10)want=0;
    var ax=(d?dx/d*want:0)-dog.vx,ay=(d?dy/d*want*.7:0)-dog.vy;dog.vx+=ax*Math.min(1,dt*5.5);dog.vy+=ay*Math.min(1,dt*5.5);dog.x+=dog.vx*dt;dog.y+=dog.vy*dt;dog.y=Math.max(LO,Math.min(452,dog.y));
    var sp=Math.hypot(dog.vx,dog.vy);dog.run+=(Math.min(1,sp/260)-dog.run)*Math.min(1,dt*8);dog.ph+=dt*(7+sp*.022);if(Math.abs(dog.vx)>24)dog.f=dog.vx<0?-1:1;dog.idle=sp<26?dog.idle+dt:0;
    /* the whole flock moves off, the near heads turn and lift first */
    var near=Math.max(0,Math.min(1,(dog.y-170)/250)),target=Math.max(-150,Math.min(150,(612-dog.x)*.3))*(.35+.65*near);var fa=(target-flock)*2.6-fv*2.7;fv+=fa*dt;flock+=fv*dt;
    var walk=Math.min(1,Math.abs(fv)/46);
    for(var i=0;i<N;i++){var h=HD[i],s=hs[i],ex=h[0]+flock-dog.x,inf=Math.exp(-Math.pow(ex/330,2))*(.25+.75*near)*Math.min(1,.45+sp/300+(dog.idle>0?.15:0));
      var gx=(ex<0?-1:1)*64*inf*h[3],gy=(-34*inf+15*(1-inf)*(.5+.5*Math.sin(T0*.55+s.p*2.1)))*h[3];gy+=Math.sin(T0*9+s.p*2)*7*walk*h[3];gx+=Math.sin(T0*1.1+s.p)*3;
      s.vx+=((gx-s.x)*42-s.vx*9)*dt;s.vy+=((gy-s.y)*52-s.vy*9)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;}
  }
  var hb=new Float32Array(N*4);
  function quad(m,tex,x,y,w,h){gl.uniform1i(U.mode,m);gl.uniform1i(U.tx,tex);gl.uniform4f(U.box,x,y,w,h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  function sprite(k,x,feet,sc,flip,run,ph,shade){var s=SP[k],w=s[2]*sc*s[4],h=s[3]*sc*s[4];quad(3,0,x-w*.52,feet-h*.11,w*1.04,h*.2);gl.uniform4f(U.src,s[0]/1024,s[1]/512,s[2]/1024,s[3]/512);gl.uniform1f(U.flip,flip?1:0);gl.uniform1f(U.run,run);gl.uniform1f(U.ph,ph);gl.uniform1f(U.shade,shade);quad(1,1,x-w/2,feet-h,w,h);}
  function draw(){gl.uniform4f(U.view,view[0],view[1],view[2],view[3]);gl.uniform1f(U.t,T0);
    quad(0,0,-L,-T,FW,920);
    var mx=small?view[0]+view[2]*.84:Math.min(1050,view[0]+view[2]*.8),man=function(){sprite('man',mx,MF,MS,dog.x>mx,0,0,1);};
    var dg=function(){var k=dog.kind,lie=k==='collie'&&dog.idle>1.1,s=SP[lie?'down':k],sc=dscale(dog.y)*(vhs?.8:1);sprite(lie?'down':k,dog.x,dog.y-(dog.run*Math.abs(Math.sin(dog.ph*.5))*9*sc),sc,s[5]==='l'?dog.f>0:dog.f<0,dog.run,dog.ph,.9+.1*sc);};
    if(dog.y<MF){dg();man();}else{man();dg();}
    for(var i=0;i<N;i++){hb[i*4]=HD[i][0];hb[i*4+1]=HD[i][1];hb[i*4+2]=hs[i].x;hb[i*4+3]=hs[i].y;}
    gl.uniform4fv(U.hd,hb);gl.uniform2f(U.dr,flock,Math.sin(T0*8)*2.4*Math.min(1,Math.abs(fv)/46));quad(2,2,-L,FY-60,FW,FH+60);}
  /* the flock quad starts 60 px higher so lifted heads are not cut */
  FS=null;
  var need=[['field.webp',0],['dogs.webp',1],['flock.webp',2]],got=0,ready=false;
  need.forEach(function(n){var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+n[1]);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);});[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);});
      var f=n[1]?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,im);if(++got===3){size();dog.x=view[0]+view[2]+140;dog.y=300;ready=true;step(.001);draw();stage.classList.add('live');last=0;tick();}};im.onerror=still;im.src='img/'+n[0];});
  var last=0,vis=true,run=false;
  function tick(){if(run)return;run=true;requestAnimationFrame(loop);}
  function loop(n){if(!vis||document.hidden){run=false;last=0;return;}var dt=last?Math.min(.04,(n-last)/1000):.016;last=n;step(dt);draw();requestAnimationFrame(loop);}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&ready)tick();},{threshold:.02}).observe(stage);
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&ready&&vis)tick();});
  addEventListener('resize',function(){if(ready){size();draw();}});
  function at(e){var r=stage.getBoundingClientRect(),k=(e.clientY-r.top)/r.height;hand=true;goal.x=view[0]+(e.clientX-r.left)/r.width*view[2];goal.y=Math.max(200,Math.min(450,view[1]+k*view[3]+34));}
  stage.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)at(e);});stage.addEventListener('pointerdown',function(e){if(!e.target.closest('a,button'))at(e);});
  stage.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hand=false;auto=1.6;}});stage.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'){setTimeout(function(){hand=false;auto=1.8;},50);}});
  pick.forEach(function(b){b.addEventListener('click',function(){pick.forEach(function(q){q.setAttribute('aria-pressed',q===b);});dog.kind=b.dataset.dog;dog.x=view[0]-160;dog.y=330;dog.vx=300;hand=false;goal.x=view[0]+view[2]*.7;goal.y=410;auto=1.8;});});
  window.__herd={step:function(n,dt){vis=false;for(var i=0;i<n;i++)step(dt||.033);draw();},dog:dog,to:function(x,y){hand=true;goal.x=x;goal.y=y;},flock:function(){return flock;},view:function(){return view;}};
})();
