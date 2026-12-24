/* Shake the fir: their own snowy tree, snow comes off branch by branch. */
(function(){
var box=document.getElementById('fir');if(!box)return;var root=document.documentElement,cv=document.createElement('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){root.classList.add('nogl');return}
var NO='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
function prog(v,f){var p=gl.createProgram();[[35633,v],[35632,f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,'precision highp float;'+a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))console.error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,35718);for(var i=0;i<n;i++){var q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p:p,u:u}}
var bg=prog('attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}','uniform sampler2D S;uniform vec2 R;uniform vec4 Q,E;uniform float G;'+NO+
'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(p-Q.xy)/Q.zw;vec3 c=texture2D(S,vec2(1.-abs(1.-abs(q.x)),clamp(q.y,0.,1.))).rgb;'+
'vec2 e=(p-E.xy)/E.zw;float sh=exp(-dot(e,e)*1.7)*.62;c*=mix(vec3(1.),vec3(.52,.64,.82),sh);float gl0=smoothstep(.55,1.,q.y);c*=1.-.10*(1.-gl0)*0.;gl_FragColor=vec4(c,1.);}');
var tr=prog('attribute vec2 a;uniform vec4 P;uniform vec2 R;uniform float B,V;varying vec2 v;void main(){float t=1.-a.y;vec2 q=P.xy+vec2((a.x-.5)*P.z,(a.y-1.)*P.w);q.x+=(B*pow(t,1.6)+V*sin(a.y*8.)*t)*P.w;q.y+=abs(B)*t*t*P.w*.25;gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0,1);v=a;}',
'uniform sampler2D S,N,Z;uniform float T,L;varying vec2 v;'+NO+
'void main(){vec2 j=vec2(n(v*vec2(17.,22.)),n(v*vec2(19.,15.)+7.))-.5;vec4 z=texture2D(Z,v+j*vec2(.085,.06));float up=(z.g-.5)*.034;vec2 q=v+vec2((z.b-.5)*.018,up);q.y+=sin(T*1.4+v.x*9.+v.y*6.)*.0008;'+
'vec4 s=texture2D(S,q),g=texture2D(N,q);float k=smoothstep(.12,.72,z.r*1.12-(n(v*vec2(60.,80.))-.5)*.3);vec4 c=mix(g,s,k);'+
// a drift lies over the foot of the tree and grows with what falls
'float dr=.925-L*.035-.03*n(vec2(v.x*9.,3.))-.012*n(vec2(v.x*34.,1.))+.05*pow(abs(v.x-.5)*2.,2.);float f=1.-smoothstep(0.,.02,v.y-dr);c*=f;gl_FragColor=c;}');
var pt=prog('attribute vec4 a;attribute vec4 c;uniform vec2 R;varying vec4 k;varying float t;void main(){gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0,1);gl_PointSize=a.z;t=a.w;k=c;}',NO+
'varying vec4 k;varying float t;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(t<0.){float e=smoothstep(1.,.35,r);gl_FragColor=vec4(k.rgb,1.)*e*k.a;return;}'+
'if(t>90.){float e=exp(-r*r*3.2)*smoothstep(1.,.7,r)*(.55+.9*n(p*2.4+t));gl_FragColor=vec4(k.rgb,1.)*e*k.a;return;}'+
'vec2 o1=vec2(sin(t*7.),cos(t*5.))*.32,o2=vec2(cos(t*3.),sin(t*11.))*.36;float d1=length((p-o1)*vec2(1.,1.15))-.44,d2=length(p-o2)-.36,d3=length(p+o1*.7)-.40;float q=.16,m=-log(exp(-d1/q)+exp(-d2/q)+exp(-d3/q))*q+(n(p*4.+t)-.5)*.16;float e=smoothstep(.02,-.16,m);float l=smoothstep(.7,-.6,p.y+p.x*.35)+.18*n(p*5.+t);gl_FragColor=vec4(mix(vec3(.62,.74,.90),vec3(1.),clamp(l,0.,1.)),1.)*e*k.a;}');
function buf(d,m){var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,d,m||35044);return b}
var bq=buf(new Float32Array([-1,-1,3,-1,-1,3])),G=[],NN=24;for(var i=0;i<=NN;i++)G.push(0,i/NN,1,i/NN);var bt=buf(new Float32Array(G)),MX=900,bp=buf(new Float32Array(8*MX),35048);
function tex(im,pre,w,h){var t=gl.createTexture();gl.bindTexture(3553,t);gl.pixelStorei(37441,!!pre);if(w)gl.texImage2D(3553,0,6408,w,h,0,6408,5121,im);else gl.texImage2D(3553,0,6408,6408,5121,im);gl.pixelStorei(37441,false);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);gl.texParameteri(3553,10241,9729);gl.texParameteri(3553,10240,9729);return t}
var ZW=20,ZH=26,zd=new Uint8Array(ZW*ZH*4),Z=[],tz,tS,tN,tP,D=1,W=0,H=0,ph=false,X=0,Y=0,TW=0,TH=0,T=0,bend=0,bv=0,vib=0,pile=0,snow=0,cl=[],pf=[],fl=[],Q=[],on=true,run=false,seq=0,AR=492/636;
function rnd(a,b){return a+Math.random()*(b-a)}
function half(v){return v<.1?.03:v<.2?.03+(v-.1)*1.1:.14+(v-.2)*.42}
for(var y=0;y<ZH;y++)for(var x=0;x<ZW;x++){var vx=(x+.5)/ZW,vy=(y+.5)/ZH;Z.push({r:1,g:0,gv:0,b:0,x:vx,y:vy,on:Math.abs(vx-.5)<half(vy)+.03&&vy>.08&&vy<.97})}
function size(){var r=box.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;ph=W<760||W<H*.86;cv.width=W*D;cv.height=H*D;TH=ph?Math.min(H*.555,W*1.2):Math.min(H*.90,W*.62);TW=TH*AR;X=ph?W*.5:W*.69;Y=ph?H*.90:H*.975;while(fl.length<(ph?70:150))fl.push({x:Math.random()*2,y:Math.random(),s:rnd(1.8,6.5),w:rnd(0,6),k:Math.random()})}
function px(z){return[X+(z.x-.5)*TW,Y+(z.y-1)*TH]}
function drop(z,pw){if(!z||!z.on||z.r<.28)return;var p=px(z),m=z.r;z.r=0;z.gv+=rnd(5,9)*(pw||1);var n=1+Math.round(rnd(1,2.6)*m);for(var i=0;i<n&&cl.length<330;i++)cl.push({x:p[0]+rnd(-.03,.03)*TW,y:p[1]+rnd(-.02,.02)*TH,vx:rnd(-40,40)+bv*TH*.25*(1-z.y),vy:rnd(0,60),s:rnd(.014,.044)*TH*(.6+m*.4),t:rnd(0,60),gy:Y-TH*rnd(-.012,.10)});if(pf.length<150)pf.push({x:p[0],y:p[1],vx:rnd(-26,26),vy:rnd(14,60),s:rnd(.09,.19)*TH,l:1,t:rnd(91,160),a:.23});
// what falls knocks the branch under it
var i=Z.indexOf(z);[ZW,ZW-1,ZW+1].forEach(function(o){if(Math.random()<.4)Q.push({t:T+rnd(.06,.2),z:Z[i+o]})})}
function hit(x,y,r,pw){Z.forEach(function(z){if(!z.on)return;var p=px(z),dx=(p[0]-x)/TW,dy=(p[1]-y)/TH,d=Math.hypot(dx,dy);if(d<r){if(Math.random()<.75)Q.push({t:T+rnd(0,.12),z:z});z.gv+=pw*3}})}
function shake(){seq=1;snow=0;bv+=1.5;vib=1;var o=T;[.18,.42,.66,.9].forEach(function(t,i){Q.push({t:o+t,f:function(){bv+=i%2?1.7:-1.9;vib=1}})});Z.forEach(function(z){if(z.on)Q.push({t:o+.1+z.y*1.15+rnd(0,.55),z:z})})}
function letsnow(){snow=1;seq=0}
function step(d){T+=d;var i,p;bv+=(-bend*150-bv*4.6)*d*1;bend+=bv*d*.12;bend=Math.max(-.09,Math.min(.09,bend));vib*=Math.exp(-d*3.4);
for(i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].t<=T){p=Q[i];Q.splice(i,1);if(p.f)p.f();else drop(p.z)}
var full=0,cnt=0;Z.forEach(function(z){if(!z.on)return;z.gv+=(-z.g*90-z.gv*7)*d;z.g+=z.gv*d;if(snow&&z.r<1&&T>1)z.r=Math.min(1,z.r+d*(.10+.22*((z.x*37+z.y*91)%1)));z.b+=(bv*.5-z.b)*Math.min(1,d*8);full+=z.r;cnt++});box._f=full/cnt;if(snow&&full/cnt>.995){snow=0;seq=0}
for(i=cl.length-1;i>=0;i--){p=cl[i];p.vy+=780*d;p.vy*=1-d*.9;p.vx*=1-d*1.2;p.x+=p.vx*d;p.y+=p.vy*d;if(p.y>p.gy){cl.splice(i,1);pile=Math.min(1,pile+.0045);if(pf.length<150&&Math.random()<.5)pf.push({x:p.x,y:p.gy,vx:rnd(-46,46),vy:rnd(-30,-4),s:p.s*rnd(2.4,4.4),l:.8,t:rnd(91,160),a:.42})}else if(Math.random()<d*2&&pf.length<150)pf.push({x:p.x,y:p.y,vx:p.vx*.3,vy:p.vy*.25,s:p.s*2.6,l:.6,t:rnd(91,160),a:.24})}
for(i=pf.length-1;i>=0;i--){p=pf[i];p.l-=d*.75;p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=1-d;p.vy*=1-d*1.2;p.s+=d*TH*.07;if(p.l<=0)pf.splice(i,1)}
if(snow)pile=Math.max(.0,pile-d*.03);
var am=snow?1:.42;fl.forEach(function(f){f.w+=d*1.3;f.y+=(.035+f.s*.016)*d*(snow?1.7:1);f.x+=(Math.sin(f.w)*.012+.014)*d;if(f.y>1.02){f.y=-.03;f.x=Math.random()*1.1-.05}if(f.x>1.05)f.x-=1.1;f.o=(f.o||0)+((f.k<am?1:0)-(f.o||0))*Math.min(1,d*1.5)})}
function pts(A){if(!A.length)return;gl.useProgram(pt.p);gl.uniform2f(pt.u.R,cv.width,cv.height);gl.bindBuffer(34962,bp);gl.bufferSubData(34962,0,new Float32Array(A.slice(0,MX*8)));var a=gl.getAttribLocation(pt.p,'a'),c=gl.getAttribLocation(pt.p,'c');gl.enableVertexAttribArray(a);gl.enableVertexAttribArray(c);gl.vertexAttribPointer(a,4,5126,false,32,0);gl.vertexAttribPointer(c,4,5126,false,32,16);gl.drawArrays(0,0,Math.min(MX,A.length/8));gl.disableVertexAttribArray(c)}
function flakes(back){var A=[];fl.forEach(function(f){if((f.s<4)!=back||f.o<.02)return;var x=(f.x%1.1)*W;A.push(x*D,f.y*H*D,f.s*D*(back?1:1.5),-1,1,1,1,f.o*(back?.75:.85))});pts(A)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.disable(3042);gl.useProgram(bg.p);gl.activeTexture(33984);gl.bindTexture(3553,tP);gl.uniform1i(bg.u.S,0);gl.uniform2f(bg.u.R,cv.width,cv.height);
var s=ph?H/900*1.02:Math.max(W/1760,H/900*1.0),pw=1760*s,phh=900*s,ox=ph?-(pw*.60-W*.5):W-pw-(W-pw)*.35;gl.uniform4f(bg.u.Q,(ox-bend*30)*D,(H-phh)*D,pw*D,phh*D);gl.uniform4f(bg.u.E,(X+TW*.10)*D,(Y-TH*.035)*D,TW*.60*D,TH*.075*D);
gl.bindBuffer(34962,bq);var a=gl.getAttribLocation(bg.p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,5126,false,0,0);gl.drawArrays(4,0,3);
gl.enable(3042);gl.blendFunc(1,771);flakes(true);
for(var i=0;i<Z.length;i++){var z=Z[i];zd[i*4]=z.r*255;zd[i*4+1]=Math.max(0,Math.min(255,128+z.g*150));zd[i*4+2]=Math.max(0,Math.min(255,128+z.b*127));zd[i*4+3]=255}
gl.useProgram(tr.p);gl.activeTexture(33986);gl.bindTexture(3553,tz);gl.texSubImage2D(3553,0,0,0,ZW,ZH,6408,5121,zd);gl.activeTexture(33985);gl.bindTexture(3553,tN);gl.activeTexture(33984);gl.bindTexture(3553,tS);var u=tr.u;gl.uniform1i(u.S,0);gl.uniform1i(u.N,1);gl.uniform1i(u.Z,2);gl.uniform2f(u.R,cv.width,cv.height);gl.uniform4f(u.P,X*D,Y*D,TW*D,TH*D);gl.uniform1f(u.B,bend);gl.uniform1f(u.V,vib*Math.sin(T*38)*.006);gl.uniform1f(u.T,still?0:T);gl.uniform1f(u.L,pile);
gl.bindBuffer(34962,bt);a=gl.getAttribLocation(tr.p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,5126,false,0,0);gl.drawArrays(5,0,(NN+1)*2);
var A=[];cl.forEach(function(p){A.push(p.x*D,p.y*D,p.s*D,p.t,1,1,1,1)});pf.forEach(function(p){A.push(p.x*D,p.y*D,Math.min(p.s*D,250),p.t,1,1,1,p.a*Math.min(1,p.l*1.6))});pts(A);flakes(false)}
var last=0,slow=0;function loop(t){if(!run)return;var d=Math.min(.04,(t-last)/1000||.016);if(t-last>45&&last){if(++slow==40&&D>.8){D=.8;cv.width=W*D;cv.height=H*D}}else slow=Math.max(0,slow-1);last=t;step(d);draw();ui();requestAnimationFrame(loop)}
var sb=document.getElementById('shake'),lb=document.getElementById('snow'),wasG=false;function ui(){var g=box._f<.25;if(g!=wasG){wasG=g;root.classList.toggle('green',g)}}
function go(){var y=on&&!document.hidden&&!still;if(y&&!run){run=true;last=0;requestAnimationFrame(loop)}else if(!y)run=false}
function img(s,f){var i=new Image;i.onload=function(){f(i)};i.src=s}
img('img/field.webp',function(a){img('img/tree-snow.webp',function(b){img('img/tree-green.webp',function(c){tP=tex(a);tS=tex(b,true);tN=tex(c,true);tz=tex(null,false,ZW,ZH);box.appendChild(cv);size();for(var i=0;i<60;i++)step(1/60);draw();box.classList.add('ready');root.classList.add('gl');
new IntersectionObserver(function(e){on=e[0].isIntersecting;go()}).observe(box);document.addEventListener('visibilitychange',go);addEventListener('resize',function(){size();draw()});go();if(!still)setTimeout(function(){bv+=.9;vib=.7;hit(X+TW*.10,Y-TH*.74,.15,1)},1300)})})});
function at(e){var r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
var lx=0,ly=0,lt=0;box.addEventListener('pointermove',function(e){var p=at(e),dx=p[0]-lx,dy=p[1]-ly,sp=Math.hypot(dx,dy);lx=p[0];ly=p[1];if(sp>200||sp<2)return;var ux=(p[0]-X)/TW,uy=1+(p[1]-Y)/TH;if(uy>0&&uy<1&&Math.abs(ux)<half(uy)+.06){bv+=dx/TW*(e.buttons?7:2.6)*(1.2-uy);if(e.buttons)vib=Math.min(1,vib+.3);hit(p[0],p[1],e.buttons?.13:.075,Math.min(1,sp/40));if(!run)draw()}});
box.addEventListener('pointerdown',function(e){var p=at(e);lx=p[0];ly=p[1];bv+=(p[0]<X?1:-1)*.8;vib=1;hit(p[0],p[1],.15,1)});
function fin(g){if(run)return;Z.forEach(function(z){z.r=g?0:1;z.g=0});Q=[];pile=g?.8:0;step(.001);draw();ui()}
sb.onclick=function(){if(still)fin(true);else shake()};lb.onclick=function(){if(still)fin(false);else letsnow()};
window.TEST={shake:shake,snow:letsnow,stop:function(){still=true;run=false},skip:function(s){for(var i=0;i<s*60;i++)step(1/60);draw();ui()},cv:cv,f:function(){return box._f}};
})();
