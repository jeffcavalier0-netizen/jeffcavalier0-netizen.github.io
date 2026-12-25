(function(){
var h=document.getElementById('hero');if(!h)return;
var c=document.getElementById('wheel'),rg=document.getElementById('belly'),ln=document.getElementById('lb'),grip=h.querySelector('.grip'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var N=64,Y0=548,Y1=1028,off=new Float32Array(N),S={sp:1,want:1,rot:0,st:0,n:12,touched:false,t:0,calm:0};window.__GWP=S;S.off=off;
var DATA={2:'two pounds',4:'four pounds',6:'six pounds',9:'nine pounds',12:'twelve pounds',16:'sixteen pounds'},COME={2:'It comes as the Persephone Basket.',4:'It comes as the Persephone Basket or the Cornish Rim Pot.',6:'It comes in six shapes, red or white.',9:'It comes in seven shapes, red or white.',12:'It comes in four shapes, red or white.',16:'Only the Peabody Pot is this big.'},PR={2:25,4:40,6:60,9:90,12:120,16:160};
function say(){ln.innerHTML='<b>#'+S.n+'</b> is '+DATA[S.n]+' of wet clay, $'+PR[S.n]+'. '+COME[S.n]}
function pick(n,quiet){S.n=n;[].forEach.call(document.querySelectorAll('[data-w]'),function(b){b.setAttribute('aria-pressed',+b.dataset.w===n)});say();if(window.__shelf)window.__shelf(n);if(!quiet){S.touched=true;spin(1.1)}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-w]');if(b)pick(+b.dataset.w)});
window.__pick=pick;
var g=null;try{g=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:!!window.__KEEP})}catch(e){}
function spin(s){S.calm=s;S.want=1;if(still){S.st=1;mk();draw()}else kick()}
if(!g){h.classList.add('flat');pick(12,1);return}
var V='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
var F=`precision highp float;varying vec2 v;uniform sampler2D P,O,T;uniform vec4 R;uniform float rot,sp,st,t;
const float A=548.,B=1028.;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float nx(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,m),b=mod(i.x+1.,m);return mix(mix(hs(vec2(a,i.y)),hs(vec2(b,i.y)),f.x),mix(hs(vec2(a,i.y+1.)),hs(vec2(b,i.y+1.)),f.x),f.y);}
vec2 LR(float y){float s=(y-790.)/240.;return vec2(-1.859*s*s+28.518*s+662.86,3.292*s*s-26.628*s+1082.42);}
float of1(float i){vec4 q=texture2D(O,vec2((i+.5)/64.,.5));return (q.r*255.*256.+q.g*255.)/65535.*160.-60.;}
float of(float y){float k=clamp((y-A)/(B-A),0.,1.)*63.;float i=floor(k);return mix(of1(i),of1(min(i+1.,63.)),k-i);}
float ht(vec2 u){return texture2D(T,u).r;}
void main(){vec2 px=(R.xy+v*R.zw)*vec2(1227.,1170.);float y=px.y;vec2 q=px;float pot=0.;float wob=sp*.9*sin(rot*1.);
 float hh=y,u=2.,r1=1.,r0=1.,cx=0.,b=.13;
 for(int i=0;i<4;i++){float k=clamp(hh,A-40.,B);vec2 e=LR(k);cx=(e.x+e.y)*.5;r0=(e.y-e.x)*.5;r1=r0+of(k)+wob*step(A,hh)*smoothstep(A,A+60.,hh);u=(px.x-cx)/r1;hh=y-b*r1*sqrt(max(0.,1.-u*u));}
 vec3 col;float sh=1.;
 float edge=(1.-abs(u))*r1;
 if(abs(u)<1.&&hh>A&&hh<B){pot=smoothstep(0.,1.6,edge);}
 // the wall behind the pot shows again where the clay went in
 vec2 e0=LR(clamp(y,A,B));float xx=px.x;float gone=0.;
 if(abs(u)>=1.-1.8/r1&&y>A&&y<B+4.){if(px.x>e0.x-7.&&px.x<(e0.x+e0.y)*.5&&pot<1.){xx=2.*(e0.x-7.)-px.x;gone=1.;}else if(px.x<e0.y+7.&&px.x>(e0.x+e0.y)*.5&&pot<1.){xx=2.*(e0.y+7.)-px.x;gone=1.;}}
 vec3 bg=texture2D(P,vec2(xx,y)/vec2(1227.,1170.)).rgb;
 // slurry turning on the wheel head
 vec2 w=(px-vec2(875.,1034.))/vec2(384.,78.);float wr=length(w);
 if(y>940.&&pot<1.){float an=atan(w.y,w.x)/6.28318;float f=fract(an+rot/6.28318);float n=nx(vec2(f*26.,wr*13.),26.)*.6+nx(vec2(f*60.,wr*24.),60.)*.4;
  float m=smoothstep(1.,.96,wr)*smoothstep(.45,.55,wr);bg*=1.+m*(n-.5)*mix(.55,.22,sp);
  float hl=m*smoothstep(.62,.8,n)*smoothstep(-.9,.2,w.x)*.05;bg+=hl*vec3(1.,.75,.6);}
 col=bg;
 if(pot>0.){float x0=cx+clamp(u,-.985,.985)*r0;float y0=hh+b*r0*sqrt(max(0.,1.-u*u));vec3 c=texture2D(P,vec2(x0,y0)/vec2(1227.,1170.)).rgb;
  float d=(of(hh+7.)-of(hh-7.))/14.;float inn=smoothstep(A,A+30.,hh)*smoothstep(B,B-24.,hh);
  float lit=smoothstep(.9,-.6,u);c*=1.-clamp(d,-.6,.6)*mix(.35,.85,lit)*inn;
  float a=asin(clamp(u,-1.,1.));float f=fract((a+rot)/6.28318);
  float str=nx(vec2(f*18.,hh*.06),18.)*.55+nx(vec2(f*40.+hh*.02,hh*.16),40.)*.45;c*=1.+(str-.5)*mix(.13,.10,sp)*inn*(.4+.6*lit);
  float rings=sin(hh*.42+sin(hh*.06)*3.)*.5+sin(hh*.9+1.)*.25;float mv=clamp(abs(of(hh))/26.,0.,1.);c*=1.+rings*.035*mv*lit;
  float wet=exp(-pow((u+.30)/.16,2.))*(.5+.5*nx(vec2(f*9.,hh*.03),9.));c+=vec3(1.,.80,.68)*wet*.055*inn*(.35+.65*sp);
  // the stamp
  if(st>.003){vec2 s=vec2((a+.13)*r1/264.+.5,(hh-588.)/264.);if(s.x>.0&&s.x<1.&&s.y>.0&&s.y<1.){float z=1./256.;float C=ht(s);
   vec2 gr=vec2(ht(s+vec2(z,0.))-ht(s-vec2(z,0.)),ht(s+vec2(0.,z))-ht(s-vec2(0.,z)))+.6*vec2(ht(s+vec2(2.*z,0.))-ht(s-vec2(2.*z,0.)),ht(s+vec2(0.,2.*z))-ht(s-vec2(0.,2.*z)));
   float em=dot(gr,vec2(.75,.66));c*=1.-st*(.34*C);c*=1.-st*clamp(em*1.25,0.,1.)*.70;c+=st*clamp(-em,0.,1.)*vec3(.42,.27,.20);}}
  c*=mix(.72,1.,smoothstep(0.,9.,edge));
  col=mix(bg,c,pot);}
 // shade the pot throws on the wheel, wider when the belly is wider
 gl_FragColor=vec4(col,1.);}`;
function sh(k,s){var o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(o));return null}return o}
var a=sh(g.VERTEX_SHADER,V),b=sh(g.FRAGMENT_SHADER,F);if(!a||!b){h.classList.add('flat');pick(12,1);return}
var p=g.createProgram();g.attachShader(p,a);g.attachShader(p,b);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){h.classList.add('flat');pick(12,1);return}g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
function U(n){return g.getUniformLocation(p,n)}var u={R:U('R'),rot:U('rot'),sp:U('sp'),st:U('st')};g.uniform1i(U('P'),0);g.uniform1i(U('O'),1);g.uniform1i(U('T'),2);
function par(f){[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])})}
var tO=g.createTexture(),buf=new Uint8Array(N*4),dirty=true;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tO);par(g.NEAREST);
function up(){for(var i=0;i<N;i++){var q=Math.round((off[i]+60)/160*65535);buf[i*4]=q>>8;buf[i*4+1]=q&255;buf[i*4+3]=255}g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tO);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,1,0,g.RGBA,g.UNSIGNED_BYTE,buf);dirty=false}
var tT=g.createTexture(),sc=document.createElement('canvas');sc.width=sc.height=512;var sx=sc.getContext('2d'),made=0;
function mk(){made=S.n;sx.fillStyle='#000';sx.fillRect(0,0,512,512);sx.fillStyle='#fff';sx.textAlign='center';sx.textBaseline='alphabetic';
 var w='G.WOLFF',fs=78,rad=520;sx.font='400 '+fs+'px "Suez One",Georgia,serif';var tot=0,ws=w.split('').map(function(k){var m=sx.measureText(k).width+7;tot+=m;return m}),x=-tot/2;
 w.split('').forEach(function(k,i){var m=x+ws[i]/2,an=m/rad;sx.save();sx.translate(256+Math.sin(an)*rad,112+rad-Math.cos(an)*rad);sx.rotate(an+(i%2?.02:-.02));sx.fillText(k,0,0);sx.restore();x+=ws[i]});
 sx.font='400 62px "Suez One",Georgia,serif';sx.fillText(new Date().getFullYear(),256,214);sx.fillRect(212,262,88,7);sx.font='400 172px "Suez One",Georgia,serif';sx.fillText(S.n,256,412);
 var d=sx.getImageData(0,0,512,512),f=new Uint8Array(256*256);for(var j=0;j<256;j++)for(var i=0;i<256;i++){var o=(j*2*512+i*2)*4;f[j*256+i]=(d.data[o]+d.data[o+4]+d.data[o+2048]+d.data[o+2052])/4}
 for(var k=0;k<2;k++){var e=new Uint8Array(f);for(j=1;j<255;j++)for(i=1;i<255;i++){o=j*256+i;f[o]=(e[o]*4+(e[o-1]+e[o+1]+e[o-256]+e[o+256])*2+e[o-257]+e[o-255]+e[o+255]+e[o+257])/16}}
 g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,tT);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,256,256,0,g.LUMINANCE,g.UNSIGNED_BYTE,f);par(g.LINEAR)}
var box={x:0,y:0,w:1,h:1},W=1,H=1,ready=0,last=0,vis=true,raf=0,q=1,sc1=1;
function size(){var b=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4)*q;W=b.width;H=b.height;if(!W)return;c.width=Math.round(W*d);c.height=Math.round(H*d);g.viewport(0,0,c.width,c.height);
 var s=Math.max(W/1227,H/1170);sc1=s;var w=W/(1227*s),k=H/(1170*s);box={w:w,h:k,x:Math.max(0,Math.min(1-w,.60-w/2)),y:Math.max(0,Math.min(1-k,(.555-k/2)))};place()}
function place(){var b=c.getBoundingClientRect(),r=h.getBoundingClientRect(),i=Math.round(N*.45),x=1086+off[i],y=780;grip.style.transform='translate('+(((x/1227-box.x)/box.w*W)+b.left-r.left)+'px,'+(((y/1170-box.y)/box.h*H)+b.top-r.top)+'px)'}
function draw(){if(dirty)up();g.uniform4f(u.R,box.x,box.y,box.w,box.h);g.uniform1f(u.rot,S.rot);g.uniform1f(u.sp,S.sp);g.uniform1f(u.st,S.st);g.drawArrays(g.TRIANGLES,0,3)}
function win(i){var t=i/(N-1);return Math.min(1,Math.sin(Math.PI*t)*1.9)}
// push the wall at row i to offset v; what leaves here goes above and below
function push(i,v,rate){var sg=8,sum=0;for(var j=0;j<N;j++){var k=Math.exp(-Math.pow((j-i)/sg,2)),d=(v-off[j])*k*rate;off[j]+=d;sum+=d}
 var m=sum/N*.55;for(j=0;j<N;j++){off[j]=Math.max(-44,Math.min(74,off[j]-m));off[j]*=.985+.015*win(j);var lim=win(j);if(off[j]>74*lim)off[j]=74*lim;if(off[j]<-44*lim)off[j]=-44*lim}dirty=true}
function smooth(){var e=off.slice();for(var j=1;j<N-1;j++)off[j]=e[j]*.8+(e[j-1]+e[j+1])*.1;dirty=true}
var drag=null,slow=0;
function tick(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(n-last)/1000||.016);if(n-last>42)slow++;else slow=Math.max(0,slow-1);last=n;if(slow>25&&q>.55){q*=.75;slow=0;size()}
 S.t+=dt;
 if(!S.touched&&S.t<2.6){var t=(S.t-.3)/2.0;if(t>0&&t<1)push(Math.round(54-44*t),34*Math.sin(Math.PI*Math.min(1,t*1.15))+4,dt*7);S.calm=.05;place()}
 if(drag){S.calm=.45;push(drag.i,drag.v,dt*13);place()}
 if(S.belly!=null){for(var j=0;j<N;j++)off[j]+=(S.belly*win(j)*Math.sin(Math.PI*j/(N-1))-off[j])*(1-Math.exp(-dt*9));dirty=true;place()}
 S.calm-=dt;S.want=S.calm>0?1:0;S.sp+=(S.want-S.sp)*(1-Math.exp(-dt*(S.want?9:2.6)));if(!S.want&&S.sp<.12)S.sp=Math.max(0,S.sp-dt*.12);S.rot-=dt*(S.sp*13);
 if(S.want){S.st=Math.max(0,S.st-dt*7);smooth()}else if(S.sp<.07){if(made!==S.n)mk();if(S.st<.01&&made===S.n)mk();S.st=Math.min(1,S.st+dt*3.6)}
 draw();if(S.sp<=0&&S.st>=1&&!drag){S.done=1;return}S.done=0;raf=requestAnimationFrame(tick)}
function kick(){if(!ready)return;if(still){draw();return}if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}}
function start(){ready=1;h.classList.add('live');mk();size();if(still){S.sp=0;S.st=1;S.rot=1;for(var j=0;j<N;j++)off[j]=9*win(j)*Math.sin(Math.PI*j/(N-1));dirty=true;place()}kick()}
rg.addEventListener('input',function(){S.touched=true;var v=+rg.value;S.belly=v>0?v*.68:v*.40;c.setAttribute('aria-valuenow',v);if(still){for(var j=0;j<N;j++)off[j]=S.belly*win(j)*Math.sin(Math.PI*j/(N-1));dirty=true;place();draw()}else spin(.5)});
rg.addEventListener('change',function(){setTimeout(function(){S.belly=null},400)});
c.addEventListener('keydown',function(e){var d={ArrowRight:10,ArrowUp:10,ArrowLeft:-10,ArrowDown:-10}[e.key];if(d){e.preventDefault();rg.value=+rg.value+d;rg.dispatchEvent(new Event('input'));rg.dispatchEvent(new Event('change'))}});
function at(e){var b=c.getBoundingClientRect();return{x:((e.clientX-b.left)/W*box.w+box.x)*1227,y:((e.clientY-b.top)/H*box.h+box.y)*1170}}
function row(y){return Math.max(5,Math.min(N-6,Math.round((y-14-Y0)/(Y1-Y0)*(N-1))))}
c.addEventListener('pointerdown',function(e){var m=at(e);if(m.y<430||m.x<520||m.x>1215)return;var i=row(m.y);drag={i:i,s:m.x<873?-1:1,x:m.x,b:off[i],v:off[i]};S.belly=null;S.touched=true;try{c.setPointerCapture(e.pointerId)}catch(z){}h.classList.add('held');kick()});
c.addEventListener('pointermove',function(e){var m=at(e);if(!drag){h.classList.toggle('over',m.y>520&&m.y<1060&&m.x>600&&m.x<1150);return}drag.i=row(m.y);drag.v=Math.max(-44,Math.min(74,drag.b+(m.x-drag.x)*drag.s));if(still){push(drag.i,drag.v,.6);smooth();place();draw()}});
function end(){if(!drag)return;drag=null;h.classList.remove('held');h.classList.add('used')}
c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
addEventListener('resize',function(){size();draw()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!S.done)kick()}).observe(c);document.addEventListener('visibilitychange',function(){if(!document.hidden&&!S.done)kick()});
pick(12,1);S.draw=function(o){for(var k in o)S[k]=o[k];if(made!==S.n)mk();dirty=true;draw()};
var im=new Image();im.onload=function(){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);par(g.LINEAR);
 var go=0,f=function(){if(!go){go=1;start()}};if(document.fonts&&document.fonts.load){document.fonts.load('400 60px "Suez One"').then(f,f);setTimeout(f,900)}else f()};im.src='img/hero.jpg';
})();
