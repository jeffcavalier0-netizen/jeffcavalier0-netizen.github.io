(function(){
// Hook the rug: every wool loop of the real photo is one cell. The hook pulls them up through the linen.
var st=document.querySelector('[data-hook]');if(!st||!window.KITS)return;
var $=function(s){return st.querySelector(s)},pan=$('.pan'),rug=$('.rug'),cv=$('.rug canvas'),im=$('.rug img'),ln=$('.lines'),hk=$('.hk'),say=$('[data-say]'),cnt=$('[data-n]'),KB=[].slice.call(st.querySelectorAll('[data-kit]'));
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(devicePixelRatio||1,1.4),MG=.035;
var K=null,name='',cols,rows,cell,W,H,N=0,done=0,reg,T0,prog,jx,jy,live=[],S,gl=null,g2=null,U={},ph=null,ready=false,vis=true,raf=0,auto=null,touched=false,over=false,fin=false,hx=0,hy=0,tx=0,ty=0,bob=0,work=0,last=0;
function rnd(i){var v=Math.sin(i*91.7+13.1)*43758.5453;return v-Math.floor(v)}
function cx(k){var j=(k/cols)|0,i=k%cols;return(i+.5+(j%2?.25:-.25)+(jx[k]-.5)*.34)*cell}
function cy(k){return(((k/cols)|0)+.5+(jy[k]-.5)*.34)*cell}
var VS='attribute vec2 a;varying vec2 v;uniform vec2 A;uniform float m;void main(){v=vec2((a.x*.5+.5)*(1.+2.*m)-m,(.5-a.y*.5)*(1.+2.*m)-m)*A;gl_Position=vec4(a,0.,1.);}';
var FS='precision highp float;varying vec2 v;uniform sampler2D P,S;uniform vec2 G,A;uniform float c;'+
'float pop(float p){return p<.62?mix(.25,1.2,sin(p/.62*1.5708)):mix(1.2,1.,(p-.62)/.38);}'+
'vec4 st(vec2 q){if(q.x<0.||q.y<0.||q.x>=G.x||q.y>=G.y)return vec4(0.);return texture2D(S,(q+.5)/G);}'+
'vec2 ctr(vec2 q,vec4 s){return(q+.5+vec2(mod(q.y,2.)>.5?.25:-.25,0.)+(s.yz-.5)*.34)*c;}'+
'void main(){vec2 g=v/c;float mn=1.;float bh=-1.;vec2 bc=vec2(0.),bd=vec2(0.);float bs=1.,bp=0.;float sh=0.;vec2 lv=v+vec2(-.42,-.62)*c;'+
'for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=floor(g)+vec2(float(i),float(j));vec4 s=st(q);if(s.w<.5)continue;vec2 k=ctr(q,s);float p=s.x;vec2 d=(v-k)/c;if(length(d)<1.02)mn=min(mn,p);if(p>.001){float z=pop(p);float r=length(d*vec2(1.,1.08))/(.8*z);float h=(1.-r*r)*z;if(h>bh){bh=h;bc=k;bd=d/z;bs=z;bp=p;}float r2=length((lv-k)/c)/(.86*z);sh=max(sh,smoothstep(1.05,.55,r2));}}'+
'float dome=smoothstep(0.,.16,bh);vec4 t=texture2D(P,(bc+(v-bc)/max(bs,.3))/A);vec3 col=t.rgb;float lit=.66+.42*clamp(bh,0.,1.)-.34*dot(bd,vec2(.55,.83));col*=mix(lit,lit*1.12,1.-bp);float al=dome*step(.35,texture2D(P,bc/A).a);'+
'vec4 f=texture2D(P,clamp(v/A,0.,1.));if(v.x<0.||v.y<0.||v.x>A.x||v.y>A.y)f=vec4(0.);float set=smoothstep(.93,1.,mn);'+
'vec3 oc=mix(col*al,f.rgb*f.a,set);float oa=mix(al,f.a,set);float s2=sh*.5*(1.-oa);gl_FragColor=vec4(oc,oa+s2);}';
function initGL(){try{var o={alpha:true,premultipliedAlpha:true,antialias:false};gl=cv.getContext('webgl',o)}catch(e){}
 if(!gl)return false;function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x}
 try{var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p)}catch(e){window.HOOKERR=e;gl=null;return false}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 ['P','S','G','A','c','m'].forEach(function(n){U[n]=gl.getUniformLocation(p,n)});U.tp=gl.createTexture();U.ts=gl.createTexture();gl.uniform1i(U.P,0);gl.uniform1i(U.S,1);gl.uniform1f(U.m,MG);return true}
function tex(unit,t,f){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f)}
function size(){var w=Math.round(cv.clientWidth*DPR),h=Math.round(cv.clientHeight*DPR);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;if(g2&&prog)all2()}}
function draw(){if(!ready)return;size();if(gl){gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,U.ts);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,S);gl.drawArrays(gl.TRIANGLES,0,3)}}
// no WebGL: the same loops, stamped one by one on a plain canvas
function k2(){return cv.width/(W*(1+2*MG))}
function stamp(k,p){var z=k2(),x=(cx(k)+W*MG)*z,y=(cy(k)+W*MG*(H/W))*z,s=p<.62?.25+.95*Math.sin(p/.62*1.57):1.2-.2*(p-.62)/.38,r=cell*z*(p>=1?1.02:.8*s),q=cell*1.1;
 if(p<1){g2.fillStyle='rgba(30,20,12,.16)';g2.beginPath();g2.arc(x+r*.4,y+r*.6,r,0,7);g2.fill()}
 g2.save();g2.beginPath();g2.arc(x,y,r,0,7);g2.clip();g2.drawImage(ph,cx(k)-q,cy(k)-q,q*2,q*2,x-q*z,y-q*z,q*2*z,q*2*z);g2.restore()}
function all2(){g2.clearRect(0,0,cv.width,cv.height);for(var k=0;k<reg.length;k++)if(prog[k]>=1)stamp(k,1)}
function pull(k,d){if(k<0||!reg[k]||T0[k])return false;T0[k]=performance.now()+(d||0);live.push(k);done++;return true}
function put(k){if(reg[k]&&!T0[k]){T0[k]=1;prog[k]=1;S[k*4]=255;done++}}
function tick(n){raf=0;if(!ready||!vis)return;var dt=Math.min(50,n-last||16);last=n;
 if(auto&&!touched){auto.c+=dt*auto.v;var k=-1;while(auto.i<auto.c&&auto.i<auto.q.length){k=auto.q[auto.i++];pull(k,rnd(k)*120)}if(k>=0){tx=cx(k)/W;ty=cy(k)/H;work=n}if(auto.i>=auto.q.length){auto=null;tell()}}
 var L=[];for(var i=0;i<live.length;i++){var c=live[i],p=(n-T0[c])/460;if(p<0){L.push(c);continue}if(p>1)p=1;prog[c]=p;S[c*4]=Math.max(1,Math.round(p*255));if(g2){stamp(c,p);if(p>=1)for(var y=-1;y<2;y++)for(var x=-1;x<2;x++){var o=c+y*cols+x;if(o!==c&&prog[o]>=1)stamp(o,1)}}if(p<1)L.push(c)}
 var ch=live.length>0;live=L;if(ch)draw();
 var e=over?.55:.2;hx+=(tx-hx)*e;hy+=(ty-hy)*e;var b=n-work<140?1:0;bob+=(b-bob)*.2;place(n);
 if(ch){cnt.textContent=done.toLocaleString('en-US');if(done>=N&&!live.length&&!fin)finish()}
 if(live.length||auto&&!touched||Math.abs(tx-hx)+Math.abs(ty-hy)>.0006||bob>.02)go()}
function go(){if(!raf&&vis)raf=requestAnimationFrame(tick)}
function place(n){var a=Math.sin(n/38)*bob;hk.style.transform='translate('+(hx*rug.clientWidth).toFixed(1)+'px,'+(hy*rug.clientHeight+Math.max(0,a)*-7).toFixed(1)+'px) rotate('+(a*4+(hx-.5)*16).toFixed(2)+'deg)'}
function tell(){if(fin)return;say.textContent=touched?'':matchMedia('(pointer:coarse)').matches?'Your turn. Rub a finger across the bare cloth, or tap a shape to fill it.':'Your turn. Move the hook over the bare cloth.'}
function finish(){fin=true;st.classList.add('fin');say.textContent='All hooked. '+K.name+', '+K.size+'.';over=false;tx=.62;ty=1.02;go()}
function brush(px,py,r){var i0=Math.floor(px*W/cell),j0=Math.floor(py*H/cell),R=Math.ceil(r)+1,hit=0;for(var j=j0-R;j<=j0+R;j++)for(var i=i0-R;i<=i0+R;i++){if(i<0||j<0||i>=cols||j>=rows)continue;var k=j*cols+i,d=Math.hypot(cx(k)/cell-px*W/cell,cy(k)/cell-py*H/cell);if(d<=r&&pull(k,d*26+rnd(k)*40))hit++}if(hit)work=performance.now();return hit}
function flood(px,py){var i=Math.floor(px*W/cell),j=Math.floor(py*H/cell),b=-1,bd=9;for(var v=-3;v<=3;v++)for(var u=-3;u<=3;u++){var I=i+u,J=j+v;if(I<0||J<0||I>=cols||J>=rows)continue;var k=J*cols+I,d=u*u+v*v;if(reg[k]&&!T0[k]&&d<bd){bd=d;b=k}}
 if(b<0)return 0;var id=reg[b],q=[b],seen={},n=0;seen[b]=1;var dep={};dep[b]=0;while(q.length){var c=q.shift();if(pull(c,Math.min(1700,dep[c]*34)+rnd(c)*60))n++;[1,-1,cols,-cols].forEach(function(o){var e=c+o;if(e<0||e>=reg.length||seen[e]||reg[e]!==id||(Math.abs(o)===1&&((e/cols)|0)!==((c/cols)|0)))return;seen[e]=1;dep[e]=dep[c]+1;q.push(e)})}work=performance.now()+Math.min(1500,n*2);go();return n}
function rest(){var a=[];for(var k=0;k<reg.length;k++)if(reg[k]&&!T0[k])a.push(k);a.sort(function(x,y){return cx(y)-cx(x)});a.forEach(function(k,i){pull(k,calm?0:i/a.length*2600)});touched=true;auto=null;work=performance.now()+2400;go()}
function bare(){var a=[],b=[],seq=[];T0=new Float64Array(reg.length);prog=new Float32Array(reg.length);live=[];done=0;fin=false;st.classList.remove('fin');
 for(var k=0;k<reg.length;k++){S[k*4]=0;if(!reg[k])continue;var x=cx(k)/W+Math.sin(cy(k)/H*9)*.035+(rnd(k)-.5)*.02;if(x>(calm?.3:.56))put(k);else if(x>.3)a.push(k)}
 a.sort(function(p,q){var u=Math.floor((1-cx(p)/W)*cols/7),v=Math.floor((1-cx(q)/W)*cols/7);return u-v||(u%2?cy(q)-cy(p):cy(p)-cy(q))});auto=calm?null:{q:a,i:0,c:0,v:a.length/4600};touched=false;if(calm)tell();else say.textContent='We hook from right to left.';
 if(g2)all2();cnt.textContent=done.toLocaleString('en-US');hx=tx=.6;hy=ty=.3;draw();place(0);go()}
var tok=0;function load(n){var k=window.KITS[n];if(!k)return;var my=++tok;KB.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.kit===n)});var p=new Image();p.onload=function(){if(my!==tok)return;
  K=k;name=n;W=k.w;H=k.h;cols=k.cols;rows=k.rows;cell=W/cols;var s=atob(k.r);reg=new Uint8Array(s.length);N=0;S=new Uint8Array(s.length*4);jx=new Float32Array(s.length);jy=new Float32Array(s.length);for(var i=0;i<s.length;i++){reg[i]=s.charCodeAt(i);if(reg[i])N++;var a=Math.round(rnd(i)*255),b=Math.round(rnd(i+7777)*255);S[i*4+1]=a;S[i*4+2]=b;S[i*4+3]=reg[i]?255:0;jx[i]=a/255;jy[i]=b/255}
  ph=p;st.style.setProperty('--ar',W/H);rug.style.setProperty('--ar',W/H);im.src=p.src;im.alt=k.alt;ln.style.backgroundImage='url(img/'+n+'_l.webp)';
  st.querySelector('[data-kn]').textContent=k.name;st.querySelector('[data-ks]').textContent=k.size+', '+k.cut;st.querySelector('[data-kp]').textContent=k.price;st.querySelector('[data-t]').textContent=N.toLocaleString('en-US');
  if(gl){gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);tex(0,U.tp,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,p);tex(1,U.ts,gl.NEAREST);gl.uniform2f(U.G,cols,rows);gl.uniform2f(U.A,W,H);gl.uniform1f(U.c,cell)}
  ready=true;st.classList.add('on');T0=prog=null;bare()};p.src='img/'+n+'.webp'}
if(!initGL()){gl=null;var nc=cv.cloneNode();cv.parentNode.replaceChild(nc,cv);cv=nc;g2=cv.getContext('2d')}
if(!gl&&!g2)return;
function at(e){var r=rug.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
var dn=null,lp=null;function move(e,lift){if(!ready)return;var p=at(e);if(lift)p[1]-=26/rug.clientHeight;tx=p[0];ty=p[1];over=true;if(!touched){touched=true;auto=null;tell()}
 var a=lp||p,n=Math.min(24,Math.ceil(Math.hypot((p[0]-a[0])*W,(p[1]-a[1])*H)/cell)),h=0;for(var i=0;i<=n;i++){var f=n?i/n:1;h+=brush(a[0]+(p[0]-a[0])*f,a[1]+(p[1]-a[1])*f,lift?2.7:2.2)}lp=p;go()}
pan.addEventListener('pointermove',function(e){if(e.pointerType==='touch'){if(dn)move(e,true)}else move(e,false)});
pan.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY,t:performance.now()};lp=null});
pan.addEventListener('pointerup',function(e){if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<9&&ready){var p=at(e);touched=true;auto=null;tx=p[0];ty=p[1];over=false;flood(p[0],p[1]);tell()}dn=null;lp=null});
pan.addEventListener('pointercancel',function(){dn=null;lp=null});pan.addEventListener('pointerleave',function(){lp=null;over=false});
pan.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!ready)return;if(d){e.preventDefault();touched=true;auto=null;tx=Math.max(0,Math.min(1,tx+d[0]*.02));ty=Math.max(0,Math.min(1,ty+d[1]*.03));brush(tx,ty,2.6);go()}else if(e.key===' '||e.key==='Enter'){e.preventDefault();touched=true;auto=null;flood(tx,ty)}});
$('[data-rest]').onclick=function(){if(ready)rest()};$('[data-again]').onclick=function(){if(ready)bare()};
KB.forEach(function(b){b.onclick=function(){load(b.dataset.kit)}});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go()}).observe(pan);
addEventListener('resize',function(){draw();place(0)});
window.TEST={go:function(ms){var n=performance.now()+ms;for(var i=0;i<live.length;i++)T0[live[i]]-=ms;go()},state:function(){return[done,N,fin,!!gl,ready]},rest:rest,flood:flood,brush:brush,load:load};
load(st.dataset.hook);
})();
