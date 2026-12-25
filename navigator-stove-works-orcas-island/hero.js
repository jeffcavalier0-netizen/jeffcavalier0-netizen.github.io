(function(){
var h=document.getElementById('hero');if(!h)return;
var c=document.getElementById('stove'),rg=document.getElementById('air'),out=document.getElementById('airt'),
 say=document.getElementById('col'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,
 PAL={tan:[[.225,.018,.013],'Tanbark red'],cob:[[.001,.036,.36],'Cobalt blue'],grn:[[.006,.092,.034],'Green'],wgr:[null,'Warm gray'],blk:[[.008,.008,.009],'Very black']};
var S={th:1,tht:1,fire:0,col:'wgr',prev:'wgr',sw:1,t0:0,touched:false,auto:0};window.__NSW=S;
var g=null;try{g=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:!!window.__KEEP})}catch(e){}
if(!g){h.classList.add('flat')}
function lab(){var o=Math.round((1-S.tht)*100);rg.value=o;c.setAttribute('aria-valuenow',o);
 var t=o<4?'Shut. The fire goes down to embers.':o<40?'A crack open. A slow, long fire.':o<80?'Half open. A steady fire for the oven.':'Wide open. The fire roars.';
 c.setAttribute('aria-valuetext',t);if(out.textContent!==t)out.textContent=t}
function air(v){S.touched=true;S.tht=1-Math.max(0,Math.min(100,v))/100;lab();kick()}
rg.addEventListener('input',function(){air(+rg.value)});
c.addEventListener('keydown',function(e){var d={ArrowRight:8,ArrowUp:8,ArrowLeft:-8,ArrowDown:-8,Home:-100,End:100}[e.key];if(d){e.preventDefault();air((1-S.tht)*100+d)}});
function paint(k,quiet){if(!PAL[k])return;if(k!==S.col){S.prev=S.col;S.col=k;S.sw=still?1:0}
 document.documentElement.setAttribute('data-c',k);try{sessionStorage.setItem('nswc',k)}catch(e){}
 [].forEach.call(h.querySelectorAll('[data-e]'),function(b){b.setAttribute('aria-pressed',b.dataset.e===k)});
 say.textContent=PAL[k][1];if(!quiet)S.touched=true;kick()}
h.addEventListener('click',function(e){var b=e.target.closest('[data-e]');if(b)paint(b.dataset.e)});
if(!g){paint('tan',1);S.tht=.1;lab();return}
var V='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
var F=`precision highp float;varying vec2 v;uniform sampler2D P,M;uniform vec4 R;uniform float t,th,fi,sw,dk;uniform vec3 C0,C1;uniform vec2 K;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 enam(vec3 q,vec3 col){float l=dot(q,vec3(.3,.59,.11));float s=l/.085;float d=s<1.?s:1.+.42*(1.-exp(-(s-1.)*1.3));float sp=smoothstep(.13,.60,l)*l;
 return col*d+vec3(sp)*.95+vec3(.0025)*d;}
vec2 inq(vec2 p,vec2 a,vec2 b,vec2 c,vec2 d){vec2 e=b-a,f=d-a,g=a-b+c-d,h=p-a;float k2=g.x*f.y-g.y*f.x,k1=e.x*f.y-e.y*f.x+h.x*g.y-h.y*g.x,k0=h.x*e.y-h.y*e.x;
 float w=k1*k1-4.*k0*k2;w=sqrt(max(w,0.));float y=abs(k2)<1e-4?-k0/k1:(-k1-w)/(2.*k2);if(y<-.5||y>1.5)y=(-k1+w)/(2.*k2);float x=(h.x-f.x*y)/(e.x+g.x*y);return vec2(x,y);}
vec3 ramp(float x){return clamp(vec3(1.9*x,1.25*x*x*x*.95+.12*x*x,.9*pow(x,6.)*.5),0.,3.);}
vec3 blaze(vec2 u){float y=1.-u.y,x=u.x;float w=fi;
 vec2 q=vec2(x*3.2,y*1.9-t*(1.1+w*.7));float n=fb(q+vec2(fb(q*1.3+t*.3)*1.1,0.));float n2=fb(vec2(x*7.,y*3.6-t*2.2));
 float hgt=.16+w*1.15*(.62+.38*ns(vec2(x*3.+t*.25,t*.7)));float env=smoothstep(0.,.18,x)*smoothstep(1.,.82,x);
 float f=(n*1.25+n2*.42)*smoothstep(hgt,hgt*.12,y)*(.55+.45*env);f=smoothstep(.27,.98,f)*(.35+w*.62);
 float co=fb(vec2(x*9.,y*13.+2.));float bed=smoothstep(.27+.05*ns(vec2(x*8.,1.)),.10,y);
 float ember=bed*(.25+.75*smoothstep(.38,.68,co+.10*sin(t*1.7+co*20.)))*(.30+.50*w);
 vec3 c=ramp(f)*1.12+ramp(ember*.82)*vec3(1.2,.75,.6);
 float cell=smoothstep(.30,.62,fb(vec2(x*13.,y*21.)));c=mix(c,vec3(.035,.010,.004)+ramp(ember*.7)*.8,bed*.78*cell);
 float sp=0.;for(int i=0;i<5;i++){float k=float(i);float lt=fract(t*(.35+.1*k)+k*.37);vec2 o=vec2(.2+.6*hs(vec2(k,floor(t*(.35+.1*k)+k*.37))),.15+lt*.9);o.x+=.05*sin(lt*9.+k);sp+=smoothstep(.016,.0,length((vec2(x,y)-o)*vec2(1.3,1.)))*(1.-lt);}
 return c+vec3(2.,.8,.2)*sp*w;}
void main(){vec2 u=R.xy+v*R.zw;vec2 px=u*vec2(1600.,1197.);vec3 m=texture2D(M,u).rgb;vec3 q=lin(texture2D(P,u).rgb);
 vec2 e=(px-vec2(510.6,824.))/vec2(82.,73.);float r=length(e);float hole=0.;float plate=0.;float inw=0.;
 if(r<1.02){float a=-th*1.0472;vec2 e2=mat2(cos(a),-sin(a),sin(a),cos(a))*e;vec2 u2=(vec2(510.6,824.)+e2*vec2(82.,73.))/vec2(1600.,1197.);
  float k=smoothstep(.90,.86,r);vec3 w=lin(texture2D(P,u2).rgb);float hw=texture2D(M,u2).b;inw=k;
  float open=smoothstep(.2,.6,m.b);hole=hw*k*open;plate=hw*k*(1.-open);q=mix(q,w,k);
  q=mix(q,vec3(.030,.027,.029)*(.7+.5*fb(px*.09)),plate);}
 float ed=u.y*.62+(1.-abs(u.x-.48))*.16+.055*(ns(px*.012)+.6*ns(px*.03))-.10;float edge=sw*1.02;float on=smoothstep(edge+.004,edge-.004,ed);
 vec3 a0=C0.x<0.?q:enam(q,C0),a1=C1.x<0.?q:enam(q,C1);vec3 ir=mix(a0,a1,on);
 float wet=smoothstep(.035,.0,abs(ed-edge+.018))*step(sw,.995);ir+=wet*(C1.x<0.?vec3(.05):C1*1.4+.05);
 float irm=m.r*(1.-hole);vec3 col=mix(q,ir,irm);
 float dim=mix(1.,.36,dk*fi);vec3 cool=mix(vec3(1.),vec3(.84,.92,1.10),dk*fi);
 vec3 base=col*dim*cool;
 float fl=fi*(.86+.10*sin(t*9.1)*ns(vec2(t*3.,2.))+.16*ns(vec2(t*5.,0.)));vec3 warm=vec3(1.,.42,.12);
 vec2 wc=vec2(468.,465.);vec2 d=px-wc;float dd=length(max(abs(d)-vec2(118.,92.),0.));
 float L=fl*(1.15*exp(-dd/46.)*(1.-m.g)+.42*exp(-dd/210.));
 float below=smoothstep(880.,960.,px.y);L+=fl*1.35*below*exp(-pow((px.x-470.)/300.,2.))*exp(-max(px.y-900.,0.)/150.);
 L+=fl*.55*smoothstep(1000.,1080.,px.y)*exp(-pow((px.x-520.)/420.,2.));
 float wd=length(px-vec2(510.6,824.));L+=fl*(1.-th)*1.1*exp(-max(wd-80.,0.)/60.)*(1.-hole);
 base+=(col*1.5+.012*irm)*warm*L*2.1;
 vec2 rf=vec2(px.x,2.*905.-px.y+40.);float rfm=smoothstep(925.,945.,px.y)*smoothstep(1065.,1040.,px.y)*m.r;
 float rr=exp(-pow((px.x-535.)/95.,2.))*exp(-pow((px.y-972.)/34.,2.));base+=warm*rfm*rr*fl*(1.-th)*.20*(.7+.6*ns(vec2(px.x*.03,px.y*.12)));
 float gl=exp(-pow((px.x-455.)/120.,2.))*exp(-pow((px.y-1000.)/40.,2.));base+=warm*rfm*gl*fl*.10;
 if(m.g>.01){vec2 w=inq(px,vec2(334.,372.),vec2(590.,363.),vec2(601.,552.),vec2(363.,576.));vec3 b=blaze(clamp(w,0.,1.));
  vec3 rfl=q*.55;b+=rfl;b=mix(b,vec3(0.),.55*smoothstep(.5,.72,max(abs(w.x-.5),abs(w.y-.5))));base=mix(base,b,m.g);}
 if(hole>.01){vec2 z=e*2.2;float n=fb(z*2.+vec2(0.,-t*1.3));vec3 b=ramp(.25+n*.75*fi)*fl*(.55+.7*smoothstep(.9,-.5,e.y));base=mix(base,vec3(.004)+b*1.1,hole);}
 base=base/(1.+max(max(base.r,base.g),base.b)*.18);base*=1.10;
 gl_FragColor=vec4(pow(clamp(base,0.,1.),vec3(1./2.2)),1.);}`;
function sh(k,s){var o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(o));return null}return o}
var a=sh(g.VERTEX_SHADER,V),b=sh(g.FRAGMENT_SHADER,F);if(!a||!b){h.classList.add('flat');paint('tan',1);return}
var p=g.createProgram();g.attachShader(p,a);g.attachShader(p,b);g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){h.classList.add('flat');return}g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var al=g.getAttribLocation(p,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
function U(n){return g.getUniformLocation(p,n)}var u={R:U('R'),t:U('t'),th:U('th'),fi:U('fi'),sw:U('sw'),dk:U('dk'),C0:U('C0'),C1:U('C1')};
g.uniform1i(U('P'),0);g.uniform1i(U('M'),1);g.uniform1f(u.dk,1);
var box={x:0,y:0,w:1,h:1},W=1,H=1,ready=0,run=false,last=0,clock=3,vis=true,raf=0,q=1;
function tex(i,src){var im=new Image();im.onload=function(){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
 g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});
 if(++ready===2)start()};im.src=src}
function size(){var b=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.4)*q;W=b.width;H=b.height;if(!W)return;c.width=Math.round(W*d);c.height=Math.round(H*d);g.viewport(0,0,c.width,c.height);
 var s=Math.max(W/1600,H/1197),w=W/(1600*s),hh=H/(1197*s);box={w:w,h:hh,x:Math.max(0,Math.min(1-w,.475-w/2)),y:Math.max(0,Math.min(1-hh,.52-hh/2))};
 var r=h.getBoundingClientRect(),X=(510.6/1600-box.x)/box.w*W+b.left-r.left,Y=(824/1197-box.y)/box.h*H+b.top-r.top;h.style.setProperty('--wx',X+'px');h.style.setProperty('--wy',Y+'px');h.style.setProperty('--wr',(82*s)+'px')}
function vec(k){return PAL[k][0]||[-1,-1,-1]}
function draw(){g.uniform4f(u.R,box.x,box.y,box.w,box.h);g.uniform1f(u.t,clock);g.uniform1f(u.th,S.th);g.uniform1f(u.fi,S.fire);g.uniform1f(u.sw,S.sw);g.uniform3fv(u.C0,vec(S.prev));g.uniform3fv(u.C1,vec(S.col));g.drawArrays(g.TRIANGLES,0,3)}
var slow=0;
function tick(n){raf=0;if(!vis||document.hidden){run=false;return}var dt=Math.min(.05,(n-last)/1000||.016);if(n-last>40)slow++;else slow=Math.max(0,slow-1);last=n;if(slow>25&&q>.55){q*=.75;slow=0;size()}
 clock+=dt;S.t0+=dt;
 if(!S.touched){if(S.auto===0&&S.t0>.5){S.auto=1;S.tht=.06;lab()}if(S.auto===1&&S.t0>3.1){S.auto=2;paint('tan',1)}}
 S.th+=(S.tht-S.th)*(1-Math.exp(-dt*(drag?22:4)));var o=1-S.th,f=.10+.90*Math.pow(o,.8);S.fire+=(f-S.fire)*(1-Math.exp(-dt*(f>S.fire?1.9:.9)));if(S.sw<1)S.sw=Math.min(1,S.sw+dt/1.5);
 draw();raf=requestAnimationFrame(tick)}
function kick(){if(!ready||ready<2)return;if(still){S.th=S.tht;S.fire=.10+.90*Math.pow(1-S.th,.8);S.sw=1;draw();return}if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}}
function start(){h.classList.add('live');size();if(still){S.tht=.06;lab();paint('tan',1)}else{lab();paint('wgr',1);kick()}}
addEventListener('resize',function(){size();if(still)kick()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)kick()}).observe(c);document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
var drag=null;function ang(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/W*box.w+box.x,y=(e.clientY-b.top)/H*box.h+box.y;return Math.atan2((y*1197-824)/73,(x*1600-510.6)/82)}
function dist(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/W*box.w+box.x,y=(e.clientY-b.top)/H*box.h+box.y;return Math.hypot(x*1600-510.6,y*1197-824)}
c.addEventListener('pointerdown',function(e){var on=dist(e)<230;drag={on:on,a:ang(e),x:e.clientX,v:S.tht,mv:0};c.setPointerCapture(e.pointerId);S.touched=true;h.classList.add('held')});
c.addEventListener('pointermove',function(e){if(!drag)return;if(drag.on){var a=ang(e),d=a-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;drag.a=a;drag.v+=d/1.0472*.8;drag.mv+=Math.abs(d)}else{drag.v-=(e.clientX-drag.x)/(W*.35);drag.mv+=Math.abs(e.clientX-drag.x)/60;drag.x=e.clientX}
 drag.v=Math.max(0,Math.min(1,drag.v));S.tht=drag.v;lab();kick()});
function up(){if(drag&&drag.mv<.05){air(S.tht>.5?94:0)}drag=null;h.classList.remove('held')}
c.addEventListener('pointerup',up);c.addEventListener('pointercancel',function(){drag=null;h.classList.remove('held')});
S.draw=function(o){for(var k in o)S[k]=o[k];draw()};
tex(0,'img/hal.jpg');tex(1,'img/mask.png');
})();
