/* First screen: yarn comes out of the fleece wherever your hand goes, in the color of a dye plant, and winds into a ball. */
(function(){
  var stage=document.querySelector('.hayfield'); if(!stage) return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=stage.querySelector('canvas'),yc=stage.querySelector('.yarn'),x=yc.getContext('2d'),bar=document.querySelector('.dyes');
  function still(){stage.classList.add('stillonly');if(bar)bar.hidden=true;}
  if(calm){still();return;}
  var gl=null;try{gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});}catch(e){}
  if(!gl){still();return;}
  var BW=1804,BH=1090,OX=760,OY=560,CW=1044,CH=490,NA=7;
  var VS='attribute vec2 p;varying vec2 v;uniform vec4 view;void main(){v=view.xy+vec2(p.x*.5+.5,.5-p.y*.5)*view.zw;gl_Position=vec4(p,0.,1.);}';
  var FS=['precision highp float;varying vec2 v;uniform sampler2D hay,cr;uniform vec4 an['+NA+'];uniform float rad['+NA+'];uniform float t;',
  'void main(){vec3 c=texture2D(hay,v/vec2('+BW+'.,'+BH+'.)).rgb;vec2 q=v-vec2('+OX+'.,'+OY+'.);',
  ' vec2 o=vec2(0.);for(int i=0;i<'+NA+';i++){vec2 d=q-an[i].xy-an[i].zw*.6;o+=an[i].zw*exp(-dot(d,d)/(2.*rad[i]*rad[i]));}q-=o;',
  ' vec2 u=q/vec2('+CW+'.,'+CH+'.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 k=texture2D(cr,u);c=mix(c,k.rgb,k.a);}gl_FragColor=vec4(c,1.);}'].join('\n');
  function sh(y,s){var o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;}
  var pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 0;}catch(e){still();return;}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
  var U={};['view','hay','cr','an','rad','t'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
  gl.uniform1i(U.hay,0);gl.uniform1i(U.cr,1);
  /* where the yarn leaves each animal */
  var SRC=[{x:OX+232,y:OY+262},{x:OX+694,y:OY+282}];
  var COL={undyed:null,osage:[226,200,84],indigo:[52,98,146],green:[62,120,98],plum:[66,52,98],orange:[226,124,48]},NAT=[[104,64,52],[196,124,72]],col='indigo';
  var W,H,D,view=[0,0,1,1],sc=1,small,TH=13;
  function size(){var r=stage.getBoundingClientRect();W=Math.max(300,r.width);H=Math.max(300,r.height);small=W<700;D=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);yc.width=cv.width;yc.height=cv.height;
    var s=Math.max(W/BW,H/BH,small?W/760:W<1100?W/1240:0);var vw=W/s,vh=H/s;view=[small?Math.min(BW-vw,OX+94):BW-vw,BH-vh,vw,vh];sc=s;TH=small?10.5:14.5*Math.max(.72,s);gl.viewport(0,0,cv.width,cv.height);stamps={};}
  function S(p){return [(p.x-view[0])*sc,(p.y-view[1])*sc];}
  /* one bit of twisted yarn, drawn once for each color */
  var stamps={};
  function shade(c,k,a){return 'rgba('+c.map(function(q){return Math.max(0,Math.min(255,Math.round(q*k)));}).join(',')+','+(a===undefined?1:a)+')';}
  function rgb(k,src){return COL[k]||NAT[src||0];}
  function make(key,c){var n=[],z=Math.ceil(TH*3.4*D);for(var v=0;v<5;v++){var k=document.createElement('canvas');k.width=k.height=z;var g=k.getContext('2d');g.translate(z/2,z/2);g.scale(D,D);
      g.save();g.rotate(-.78+(v-2)*.06);var e=g.createLinearGradient(0,-TH*.3,0,TH*.3);e.addColorStop(0,shade(c,.86));e.addColorStop(.3,shade(c,1.3));e.addColorStop(.62,shade(c,1.02));e.addColorStop(1,shade(c,.46));g.fillStyle=e;g.beginPath();g.ellipse(0,0,TH*(.6+v*.02),TH*(.27+(v%3)*.015),0,0,7);g.fill();
      g.lineCap='round';for(var f=0;f<7;f++){var yy=(f/6-.5)*TH*.44;g.strokeStyle=shade(c,f%2?1.5:.62,.4);g.lineWidth=.7;g.beginPath();g.moveTo(-TH*.5,yy*.6);g.quadraticCurveTo(0,yy*1.25-TH*.03,TH*.5,yy*.6);g.stroke();}g.restore();n.push(k);}
    /* the soft halo that alpaca yarn has */
    n.h=[];for(v=0;v<6;v++){k=document.createElement('canvas');k.width=k.height=z;g=k.getContext('2d');g.translate(z/2,z/2);g.scale(D,D);for(f=0;f<9;f++){var a=Math.random()*6.3,l=TH*(.72+Math.random()*.72),w=Math.random()<.5?1:-1;g.strokeStyle=shade(c,1.25+Math.random()*.4,.28+Math.random()*.3);g.lineWidth=.6;g.beginPath();g.moveTo(Math.cos(a)*TH*.3,Math.sin(a)*TH*.3);g.bezierCurveTo(Math.cos(a+.4*w)*l*.6,Math.sin(a+.4*w)*l*.6,Math.cos(a+.9*w)*l*.8,Math.sin(a+.9*w)*l*.8,Math.cos(a+1.1*w)*l,Math.sin(a+1.1*w)*l);g.stroke();}n.h.push(k);}
    
    return stamps[key]=n;}
  function ballpic(c,seed){var z=220,k=document.createElement('canvas');k.width=k.height=z;var g=k.getContext('2d');g.translate(z/2,z/2);g.beginPath();g.arc(0,0,104,0,7);g.fillStyle=shade(c,.8);g.fill();g.save();g.clip();
    for(var b=0;b<9;b++){var an=b*2.4+seed;g.save();g.rotate(an);var off=(b%3-1)*34;for(var i=-4;i<=4;i++){var y=off+i*11,q=g.createLinearGradient(0,y-6,0,y+6);q.addColorStop(0,shade(c,1.34));q.addColorStop(.5,shade(c,1.12));q.addColorStop(1,shade(c,.7));g.strokeStyle=q;g.lineWidth=11.5;g.beginPath();g.moveTo(-120,y+26);g.quadraticCurveTo(0,y-30,120,y+26);g.stroke();g.strokeStyle=shade(c,.66,.5);g.lineWidth=1.4;for(var m=-108;m<108;m+=8){var yy=y+26-56*(1-Math.pow(m/120,2))*.5*1.0;g.beginPath();g.moveTo(m,yy-5);g.lineTo(m+6,yy+5);g.stroke();}}g.restore();}
    var s=g.createRadialGradient(-34,-42,10,0,0,112);s.addColorStop(0,'rgba(255,255,255,.26)');s.addColorStop(.5,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(10,6,20,.38)');g.restore();for(var f=0;f<150;f++){var a=Math.random()*6.3,l=100+Math.random()*9;g.strokeStyle=shade(c,1.3,.35);g.lineWidth=1.1;g.beginPath();g.arc(0,0,l,a,a+.1+Math.random()*.16);g.stroke();}return {k:k,s:s};}
  var P=[],end=null,goal=null,from=0,cur='indigo',len=0,mode='auto',T0=0,ta=0,idle=0,ball=null,row=[],hand=false,over=false,sp=0,tug=[0,0],hp={x:0,y:0},ears=[0,0],nextEar=1.4;
  function begin(src,p){P=[];len=0;from=src;cur=col;end={x:SRC[src].x,y:SRC[src].y,vx:0,vy:0};P.push({x:end.x,y:end.y,a:0,v:0});}
  function lay(nx,ny){var l=P[P.length-1],dx=nx-l.x,dy=ny-l.y,d=Math.hypot(dx,dy),gap=TH*.4/sc,n=Math.floor(d/gap),a=Math.atan2(dy,dx);for(var i=1;i<=n;i++){P.push({x:l.x+dx/d*gap*i,y:l.y+dy/d*gap*i,a:a,v:(Math.random()*5)|0});}len+=n*gap;}
  function autoPath(k){/* loops across the hay */var X0=SRC[small?1:0].x,Y0=SRC[small?1:0].y;if(small){var q=k*6.4;return {x:X0-k*330+Math.sin(q*1.5)*70,y:Y0+110+Math.sin(k*3.1)*-40+(1-Math.cos(q*1.5))*46-(1-k)*110};}
    var e=Math.min(1,k*3.2),far=Math.max(240,Math.min(760,X0-view[0]-150));return {x:X0-k*far+Math.sin(k*15.7)*(Math.min(128,far*.2)*e),y:Y0+50*e+(1-Math.cos(k*15.7))*66*e+Math.sin(k*5)*14};}
  function wind(){if(mode==='wind'||P.length<12)return;mode='wind';ball={x:end.x,y:end.y,r:0,rot:0,c:rgb(cur,from),used:0,gone:false};ball.pic=ballpic(ball.c,Math.random()*6);}
  function step(dt){T0+=dt;var i;
    if(mode==='auto'){if(T0>.2){if(!P.length)begin(small?1:0);ta+=dt/2.7;var p=autoPath(Math.min(1,ta));end.x=p.x;end.y=p.y;lay(p.x,p.y);if(ta>=1){mode='hold';}}}
    else if(mode==='hand'&&goal){var ox=end.x,oy=end.y;end.vx+=((goal.x-end.x)*95-end.vx*17)*dt;end.vy+=((goal.y-end.y)*95-end.vy*17)*dt;end.x+=end.vx*dt;end.y+=end.vy*dt;lay(end.x,end.y);sp=Math.hypot(end.x-ox,end.y-oy)/dt;if(len>(small?2600:5200))wind();}
    else if(mode==='wind'){var n=Math.max(6,Math.round((small?1300:2300)*dt/(TH*.4/sc))),mv=Math.min(n,P.length);P.splice(0,mv);ball.used+=mv;ball.r=Math.min(62,9+Math.sqrt(ball.used)*2.1);ball.rot-=dt*14;if(P.length){ball.x=end.x;ball.y=end.y-ball.r*.5;}else{mode='roll';ball.slot=row.length>(small?2:5)?(row.shift(),row.forEach(function(b){b.slot--;}),row.length):row.length;row.push(ball);ball=null;end=null;}}
    else if(mode==='roll')mode='hold2';
    row.forEach(function(b){var tx=view[0]+(small?54:70)/sc+b.slot*(small?96:136)/Math.max(.62,sc)*(small?1:.86),ty=view[1]+view[3]-(small?44:54)/sc,dx=tx-b.x,k=Math.min(1,dt*3.6);b.x+=dx*k;b.y+=(ty-b.y)*Math.min(1,dt*4.4);b.rot+=dx*k/Math.max(20,b.r);});
    /* the animals */
    var pull=mode==='hand'?Math.min(1,sp/900):mode==='auto'&&T0>.2?.5:0;sp*=.9;for(i=0;i<2;i++){var w=(P.length&&from===i&&mode!=='wind')?pull:0;tug[i]+=(w-tug[i])*Math.min(1,dt*9);}
    var f=goal&&over?goal:end||{x:OX+470,y:OY+100};hp.x+=(f.x-hp.x)*Math.min(1,dt*2.2);hp.y+=(f.y-hp.y)*Math.min(1,dt*2.2);nextEar-=dt;if(nextEar<0){nextEar=1.2+Math.random()*2.6;ears[Math.random()<.5?0:1]=1;}ears[0]*=1-dt*5;ears[1]*=1-dt*5;}
  var AN=new Float32Array(NA*4),RD=new Float32Array([72,72,24,24,46,46,150]);
  function draw(){var h0=hp.x-OX,h1=hp.y-OY,lx=Math.max(-13,Math.min(13,(h0-368)*.035)),ly=Math.max(-10,Math.min(9,(h1-110)*.04)),rx=Math.max(-13,Math.min(13,(h0-592)*.035)),ry=Math.max(-10,Math.min(9,(h1-110)*.04)),s=Math.sin(T0*1.3);
    var g0=P.length>3?Math.atan2(P[Math.min(P.length-1,9)].y-P[0].y,P[Math.min(P.length-1,9)].x-P[0].x):-1.5;
    var A=[[368,100,lx+s*2.2,ly+Math.cos(T0*.9)*2],[592,96,rx-s*2,ry+Math.sin(T0*.8+1)*2],[290,38,-9*ears[0]*Math.sin(T0*34),6*ears[0]],[660,34,9*ears[1]*Math.sin(T0*31),6*ears[1]],[SRC[0].x-OX,SRC[0].y-OY+6,Math.cos(g0)*11*tug[0],Math.sin(g0)*11*tug[0]-3*tug[0]],[SRC[1].x-OX,SRC[1].y-OY+6,Math.cos(g0)*11*tug[1],Math.sin(g0)*11*tug[1]-3*tug[1]],[850,360,0,Math.sin(T0*1.9)*1.7]];
    A.forEach(function(q,i){AN.set(q,i*4);});gl.uniform4f(U.view,view[0],view[1],view[2],view[3]);gl.uniform4fv(U.an,AN);gl.uniform1fv(U.rad,RD);gl.drawArrays(gl.TRIANGLES,0,3);
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,yc.width,yc.height);var i,p,q,c=rgb(cur,from),key=cur+from,st=stamps[key]||make(key,c),z=st[0].width,hz=z/2;
    if(P.length>1){x.strokeStyle='rgba(28,16,8,.28)';x.lineWidth=TH*1.05*D;x.lineJoin='round';x.lineCap='round';x.beginPath();for(i=0;i<P.length;i+=3){q=S(P[i]);x[i?'lineTo':'moveTo'](q[0]*D+3*D,q[1]*D+7*D);}x.stroke();
      for(i=0;i<P.length;i++){p=P[i];var co=Math.cos(p.a),si=Math.sin(p.a),X=(p.x-view[0])*sc*D,Y=(p.y-view[1])*sc*D;x.setTransform(co,si,-si,co,X,Y);x.drawImage(st[p.v],-hz,-hz);}for(i=0;i<P.length;i+=2){p=P[i];co=Math.cos(p.a);si=Math.sin(p.a);x.setTransform(co,si,-si,co,(p.x-view[0])*sc*D,(p.y-view[1])*sc*D);x.drawImage(st.h[p.v],-hz,-hz);}
      x.setTransform(1,0,0,1,0,0);if(mode!=='wind'&&P[0]){/* tuft where it leaves the fleece */q=S(P[0]);x.lineWidth=1.3*D;var nc=NAT[from];for(i=0;i<26;i++){var a=g0+(i/25-.5)*4.4,l=(TH*(.55+((i*37)%11)/16))*D;x.strokeStyle=shade(nc,.8+((i*13)%7)/9,.75);x.beginPath();x.moveTo(q[0]*D-Math.cos(g0)*TH*.6*D,q[1]*D-Math.sin(g0)*TH*.6*D);x.quadraticCurveTo(q[0]*D+Math.cos(a)*l*.5,q[1]*D+Math.sin(a)*l*.5,q[0]*D+Math.cos(a*.6+g0*.4)*l,q[1]*D+Math.sin(a*.6+g0*.4)*l);x.stroke();}}}
    row.concat(ball&&ball.r?[ball]:[]).forEach(function(b){var q=S(b),R=b.r*Math.max(.66,Math.min(1,sc*1.05))*D;x.setTransform(1,0,0,1,q[0]*D,q[1]*D);x.fillStyle='rgba(28,16,8,.36)';x.beginPath();x.ellipse(R*.12,R*.86,R*.95,R*.26,0,0,7);x.fill();x.save();x.rotate(b.rot);x.drawImage(b.pic.k,-R*1.06,-R*1.06,R*2.12,R*2.12);x.restore();x.save();x.scale(R/104,R/104);x.fillStyle=b.pic.s;x.beginPath();x.arc(0,0,104,0,7);x.fill();x.restore();});
  }
  var got=0,ready=false;[['hay.webp',0],['crias.webp',1]].forEach(function(n){var im=new Image();im.onload=function(){gl.activeTexture(gl.TEXTURE0+n[1]);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);});[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);});var f=n[1]?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,im);if(++got===2){size();ready=true;step(.001);draw();stage.classList.add('live');last=0;tick();}};im.onerror=still;im.src='img/'+n[0];});
  var last=0,vis=true,run=false;function tick(){if(run)return;run=true;requestAnimationFrame(loop);}
  function loop(n){if(!vis||document.hidden){run=false;last=0;return;}var dt=last?Math.min(.04,(n-last)/1000):.016;last=n;step(dt);draw();requestAnimationFrame(loop);}
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&ready)tick();},{threshold:.02}).observe(stage);document.addEventListener('visibilitychange',function(){if(!document.hidden&&ready&&vis)tick();});
  addEventListener('resize',function(){if(!ready)return;var a=view;size();row.forEach(function(b){b.y=view[1]+view[3]-50/sc;});draw();});
  function at(e){if(!ready||mode==='wind'||mode==='roll')return;var r=stage.getBoundingClientRect();goal={x:view[0]+(e.clientX-r.left)/sc,y:view[1]+(e.clientY-r.top)/sc};over=true;if(mode==='auto'&&T0<.6)return;
    if(!end||!P.length){var a=Math.hypot(goal.x-SRC[0].x,goal.y-SRC[0].y),b=Math.hypot(goal.x-SRC[1].x,goal.y-SRC[1].y);begin(a<b?0:1);}mode='hand';}
  stage.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)at(e);});stage.addEventListener('pointerdown',function(e){if(!e.target.closest('a,button'))at(e);});stage.addEventListener('pointerleave',function(){over=false;});
  if(bar){var B=[].slice.call(bar.querySelectorAll('[data-c]'));B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(q){q.setAttribute('aria-pressed',q===b);});col=b.dataset.c;if(!ready)return;if(P.length>40&&mode!=='wind')wind();else if(P.length&&mode!=='wind')cur=col;});});var w=bar.querySelector('[data-wind]');if(w)w.addEventListener('click',function(){if(ready)wind();});}
  window.__pull={step:function(n,dt){vis=false;for(var i=0;i<n;i++)step(dt||.033);draw();},to:function(X,Y){if(!end||!P.length)begin(0);goal={x:X,y:Y};over=true;mode='hand';},st:function(){return {mode:mode,n:P.length,len:len,row:row.length};},view:function(){return view;}};
})();
