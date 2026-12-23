(function(){
/* Haul the trap. South Freeport harbor from their own photograph, soft in the distance; the water in front is made here, and a wire trap comes up through it on a rope. */
var st=document.getElementById('harbor');if(!st)return;
var cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,g=cv.getContext('webgl',{antialias:false,alpha:false});if(!g)return;
var DISH=[['tray','Lobster Delight',32.95,'Lobster Delight','A lobster, a dozen steamed clams, corn, butter and broth'],['roll-and-fries','Lobster roll with fries',27.75,'Lobster roll with fries',''],['clams-batter','Clam basket',32.95,'Clam basket','With french fries and cole slaw'],['lobster-roll','Lobster roll',25,'Lobster roll',''],['fried-fish','Fish basket',22.95,'Fish basket','With french fries and cole slaw']],PH=DISH.map(function(d){var i=new Image;i.src='img/'+d[0]+'.webp';return i});
var FS=`precision highp float;uniform sampler2D A,B,L;uniform vec2 R,LX;uniform float T,HZ,YW,SC,DP,WK,BX;uniform vec4 Q[10];uniform vec4 U[3];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec4 lay(vec2 f){vec2 u=vec2((f.x-LX.x)/LX.y,f.y/R.y);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);return texture2D(L,u);}
vec3 grade(vec3 c,vec2 f){float t=f.y/R.y,l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.25);c=pow(max(c,0.),vec3(1.18))*vec3(.80,.97,1.0);
 float w=smoothstep(HZ*1.12,HZ*.55,f.y)*0.+exp(-abs(f.y-HZ)/(R.y*.17));c+=vec3(.50,.28,.10)*w*(.25+.75*smoothstep(.15,.95,f.x/R.x))*(.35+l);
 c*=mix(.62,1.,smoothstep(-.05,.34,t));return c;}
vec3 bg(vec2 f){vec2 u=vec2((f.x-R.x*BX)/(SC*320.)+.5,91.7/211.+(f.y-HZ)/(SC*211.));u=abs(u);u=1.-abs(1.-u);return grade(texture2D(A,clamp(u,.004,.996)).rgb,f);}
float wh(vec2 q){float t=T*.6;return n(q*vec2(.9,1.7)+vec2(t*.35,-t*.6))*.42+n(q*vec2(2.1,4.6)+vec2(-t*.5,-t*1.1)+5.)*.25+n(q*vec2(5.2,12.)+vec2(t*.9,-t*2.)+9.)*.13+n(q*vec2(12.,27.)+vec2(-t*1.6,t*2.6))*.055;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=f.y-HZ;vec3 c;vec4 l0=lay(f);
 vec3 b=bg(f);c=b;vec2 sl=vec2(0.);float foam=0.;
 if(d>0.){float v=(d+R.y*.012)/(R.y*.62),z=1./v;vec2 w=vec2((f.x-R.x*.5)/(R.y*.62)*z,z);
  float e=.02*max(1.,z*.35),h0=wh(w);sl=vec2(wh(w+vec2(e,0.))-h0,wh(w+vec2(0.,e))-h0)/e*.16*smoothstep(15.,1.5,z);
  float rg=0.;for(int i=0;i<10;i++){vec4 a=Q[i];if(a.w<=0.)continue;vec2 o=w-a.xy;float r=length(o)+1e-4,x=r-a.z*.50,en=exp(-x*x*20.)*exp(-a.z*.85)*a.w*smoothstep(0.,.1,a.z);sl+=o/r*cos(x*27.)*en*.40;rg+=en;}
  float fr=mix(.90,.13,smoothstep(0.,.72,v));fr=clamp(fr+sl.y*1.05,.03,1.);
  vec2 mr=vec2(f.x+sl.x*R.y*.26*(.2+v),HZ-d*.62-sl.y*R.y*.34*(.15+v)-R.y*.004);mr.y=min(mr.y,HZ-1.);
  vec3 re=bg(mr);
  vec3 dp=mix(vec3(.030,.255,.255),vec3(.012,.120,.130),smoothstep(.15,1.,v));dp*=.85+.5*n(w*1.3+T*.1);dp+=vec3(.0,.10,.09)*max(0.,sl.y)*1.3;
  vec3 wa=mix(dp,re*1.06,fr);
  /* sun on the water */
  float sx=abs(f.x-R.x*.80)/R.x;float gl=pow(max(0.,1.-abs(sl.x*1.5+(f.x-R.x*.80)/R.x*.9)),6.)*smoothstep(-.02,.13,sl.y);
  wa+=vec3(1.,.80,.52)*gl*exp(-sx*sx*16.)*smoothstep(1.05,.30,v)*.80;
  float sp=pow(n(w*vec2(30.,70.)+vec2(T*1.1,T*1.7))*n(w*vec2(9.,21.)-vec2(T*.7,0.)),4.)*8.;wa+=vec3(1.,.92,.76)*sp*exp(-sx*sx*9.)*.5;
  wa+=rg*vec3(.10,.14,.14);
  float sh=smoothstep(R.y*.10,R.y*.21,d);c=mix(mix(b,wa,.42*smoothstep(0.,R.y*.05,d)),wa,sh);
  /* reflection of what hangs above the water */
  if(f.y>YW){vec2 q=vec2(f.x+sl.x*R.y*.16,2.*YW-f.y-sl.y*R.y*.22-R.y*.01);vec4 r=lay(q);c=mix(c,r.rgb/max(r.a,.01)*vec3(.42,.52,.52),r.a*.38*smoothstep(0.,14.*DP,f.y-YW)*smoothstep(R.y*.42,R.y*.05,f.y-YW));}
  /* and what is still under it */
  float un=smoothstep(-2.*DP,2.*DP,f.y-YW-(h0-.42)*10.*DP);
  if(un>0.){float dd=max(0.,f.y-YW);vec2 q=f+vec2(sl.x,sl.y)*R.y*.075*smoothstep(0.,30.*DP,dd)+vec2(sin(f.y*.03/DP+T*2.)*2.*DP*smoothstep(0.,40.*DP,dd),0.);vec4 u=lay(q);
   if(u.a>.01){vec3 uc=u.rgb/u.a;float k=exp(-dd/(R.y*.13));uc=mix(vec3(.02,.17,.17),uc*vec3(.50,.86,.80),k);c=mix(c,uc+c*.22,u.a*un*(.22+.74*k));}
   vec4 cr=lay(vec2(f.x+sl.x*20.*DP,YW-3.*DP));foam=max(cr.a,.0)*exp(-abs(f.y-YW-4.*DP)/(7.*DP))*(.35+.65*n(vec2(f.x*.09/DP,T*5.)))*(.45+WK);}
 }
 /* buoys */
 for(int i=0;i<3;i++){vec4 u=U[i];float s=u.z;vec2 p=f-u.xy;float a=u.w,ca=cos(a),sa=sin(a);
  vec2 q=mat2(ca,-sa,sa,ca)*p/s;vec2 uv=vec2(q.x/.4+.5,q.y+.60);
  float wl=p.y-(sl.x*18.*DP);float ab=smoothstep(1.5*DP,-1.5*DP,wl);
  if(uv.x>.0&&uv.x<1.&&uv.y>0.&&uv.y<1.&&ab>0.){vec4 t=texture2D(B,vec2((uv.x+float(i))/3.,uv.y));c=mix(c,t.rgb*vec3(.98,.92,.86),t.a*ab);}
  if(p.y>-3.*DP&&d>0.){vec2 m=vec2(p.x+sl.x*s*.55,-p.y*1.0-sl.y*s*.6);vec2 k=mat2(ca,sa,-sa,ca)*m/s;vec2 ur=vec2(k.x/.4+.5,k.y+.60);if(ur.x>0.&&ur.x<1.&&ur.y>0.&&ur.y<1.){vec4 t=texture2D(B,vec2((ur.x+float(i))/3.,ur.y));c=mix(c,t.rgb*vec3(.36,.48,.48),t.a*.55*(1.-ab)*smoothstep(s*.6,0.,p.y));}
   foam=max(foam,exp(-abs(length(p*vec2(1.,3.4))-s*.135)/(2.2*DP))*.35*(1.-ab*.6));}}
 c=mix(c,l0.rgb+c*(1.-l0.a),smoothstep(1.5*DP,-1.5*DP,f.y-YW));
 c+=foam*vec3(.86,.95,.95)*.75;
 c*=1.-.62*smoothstep(R.x*.62,0.,f.x)*smoothstep(700.,900.,R.x/DP)*smoothstep(R.y*1.02,R.y*.1,f.y);c*=1.-.5*smoothstep(R.y*.2,0.,f.y);
 c+=(h(f+T)-.5)*.02;gl_FragColor=vec4(c,1.);}`;
function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,35713))throw g.getShaderInfoLog(o);return o}
var pr=g.createProgram();try{g.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(pr,sh(35632,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,35714))throw g.getProgramInfoLog(pr);g.useProgram(pr)}catch(e){console.warn(e);return}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,5126,false,0,0);
var U={};'A B L R LX T HZ YW SC DP WK BX Q U'.split(' ').forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
function tex(i,src,p){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.pixelStorei(37441,!!p);if(src)g.texImage2D(3553,0,6408,6408,5121,src);[[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(a){g.texParameteri(3553,a[0],a[1])});return t}
var lc=document.createElement('canvas'),x=lc.getContext('2d'),lt;
var W,H,dp,q8=1,slow=0,last=0,ok=false,T=0,LW=700,lx=0,tx=0,hy=0,yw=0,hz=0,tw=440,th=240,td=180,D=0,DM=600,V=0,yaw=-.42,vyaw=0,ph=0,vph=0,wet=0,wk=0,idx=0,mode='auto',mt=0,drag=null,DR=[],Q=[],ropeP=0,ldp=1;
var tag=document.getElementById('tag'),rp=document.getElementById('rope'),btn=document.getElementById('next'),hint=document.getElementById('hint');
function size(){document.documentElement.style.setProperty('--top',(document.querySelector('.conceptbar').offsetHeight+document.querySelector('header').offsetHeight)+'px');W=cv.clientWidth;H=cv.clientHeight;dp=Math.min(devicePixelRatio||1,1.3)*q8;cv.width=Math.round(W*dp);cv.height=Math.round(H*dp);g.viewport(0,0,cv.width,cv.height);var p=W<760;
 tw=p?Math.min(300,W*.74):Math.min(520,W*.34,H*.62);th=tw*.53;td=tw*.40;tx=p?W*.5:W*.70;LW=Math.min(W,tw*1.75);lx=tx-LW/2;ldp=Math.min(devicePixelRatio||1,1.5);lc.width=Math.round(LW*ldp);lc.height=Math.round(H*ldp);hz=H*(p?.42:.36);yw=H*(p?.70:.745);hy=p?H*.47:H*.36;DM=H*.98;rp.style.left=(tx-60)+'px';rp.style.height=(yw)+'px'}
/* the trap: a wire box in space */
function pt(X,Y,Z){var c=Math.cos(yaw),s=Math.sin(yaw),a=X*c+Z*s,b=-X*s+Z*c,p=.20,y=Y*Math.cos(p)-b*Math.sin(p),z=Y*Math.sin(p)+b*Math.cos(p),k=1500/(1500+z),r=Math.cos(ph),q=Math.sin(ph),px=a*k,py=y*k;return[LW/2+Math.sin(ph)*(hy+90)*-1+px*r-py*q,hy+D+px*q+py*r]}
function face(o,u,v,nu,nv){x.beginPath();for(var i=0;i<=nu;i++){var t=i/nu,a=pt(o[0]+u[0]*t,o[1]+u[1]*t,o[2]+u[2]*t),b=pt(o[0]+u[0]*t+v[0],o[1]+u[1]*t+v[1],o[2]+u[2]*t+v[2]);x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])}for(i=0;i<=nv;i++){t=i/nv;a=pt(o[0]+v[0]*t,o[1]+v[1]*t,o[2]+v[2]*t);b=pt(o[0]+v[0]*t+u[0],o[1]+v[1]*t+u[1],o[2]+v[2]*t+u[2]);x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])}}
function wire(c1,c2,w){x.strokeStyle=c1;x.lineWidth=w+1.3;x.stroke();x.strokeStyle=c2;x.lineWidth=w;x.stroke()}
function edge(L,c1,c2,w){x.beginPath();L.forEach(function(l){var a=pt.apply(0,l[0]),b=pt.apply(0,l[1]);x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])});x.lineCap='round';wire(c1,c2,w)}
function weed(X,Y,Z,l,s){var a=pt(X,Y,Z);x.beginPath();x.moveTo(a[0],a[1]);for(var i=1;i<=8;i++)x.lineTo(a[0]+Math.sin(i*.8+s+T*1.6)*(3+i*1.1)-vph*i*16,a[1]+l*i/8);x.strokeStyle='#1d3a22';x.lineWidth=7;x.lineJoin='round';x.stroke();x.strokeStyle='#4f7a35';x.lineWidth=4;x.stroke();x.strokeStyle='#86a84a';x.lineWidth=1.2;x.stroke()}
function layer(){x.setTransform(ldp,0,0,ldp,0,0);x.clearRect(0,0,LW,H);var w=tw/2,h=th/2,d=td/2,Y='#F2C12E',YD='#7d5a08',a,b,c;
 /* rope */var k=pt(0,-h-tw*.20,0),t0=[LW/2,-12];x.lineCap='butt';x.beginPath();x.moveTo(t0[0],t0[1]);x.quadraticCurveTo((t0[0]+k[0])/2+Math.sin(T*2.2)*1.5,(t0[1]+k[1])/2,k[0],k[1]);x.strokeStyle='#4b3516';x.lineWidth=11;x.stroke();x.strokeStyle='#C79A56';x.lineWidth=8.4;x.stroke();x.setLineDash([4.5,5.5]);x.lineDashOffset=-ropeP;x.strokeStyle='#8a622b';x.lineWidth=8.4;x.stroke();x.setLineDash([]);x.strokeStyle='rgba(255,236,190,.55)';x.lineWidth=1.8;x.stroke();
 if(D<H*1.1){[[-w*.62,-h,-d],[w*.62,-h,-d],[-w*.62,-h,d],[w*.62,-h,d]].forEach(function(c){a=pt.apply(0,c);x.beginPath();x.moveTo(k[0],k[1]);x.lineTo(a[0],a[1]);x.strokeStyle='#4b3516';x.lineWidth=6;x.stroke();x.strokeStyle='#C79A56';x.lineWidth=4;x.stroke()});x.fillStyle='#8a622b';x.beginPath();x.ellipse(k[0],k[1],10,13,0,0,7);x.fill();x.fillStyle='#C79A56';x.beginPath();x.ellipse(k[0]-1,k[1]-1,7.5,10.5,0,0,7);x.fill();
  /* far side, floor, ends */x.fillStyle='rgba(6,26,28,.55)';x.beginPath();[[-w,-h,d],[w,-h,d],[w,h,d],[-w,h,d]].forEach(function(c,i){a=pt.apply(0,c);i?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1])});x.fill();
  face([-w,-h,d],[tw,0,0],[0,th,0],16,8);wire('#3d2c05','#a47f15',1.1);face([-w,h,-d],[tw,0,0],[0,0,td],16,6);wire('#3d2c05','#a47f15',1.1);face([-w,-h,-d],[0,0,td],[0,th,0],6,8);wire(YD,yaw<0?'#caa01f':'#a47f15',1.4);
  /* the photograph inside */var im=PH[idx];if(im.complete&&im.naturalWidth){var pw=tw*.93,phh=th*.90,o=pt(-pw/2,-phh/2,0),ux=pt(pw/2,-phh/2,0),uy=pt(-pw/2,phh/2,0),ir=im.naturalWidth/im.naturalHeight,pr2=pw/phh,sw=im.naturalWidth,sh2=im.naturalHeight,sx=0,sy=0;if(ir>pr2){sw=sh2*pr2;sx=idx===0?im.naturalWidth*.055+0:(im.naturalWidth-sw)/2}else{sh2=sw/pr2;sy=(im.naturalHeight-sh2)*.5}
   x.save();x.transform((ux[0]-o[0])/pw,(ux[1]-o[1])/pw,(uy[0]-o[0])/phh,(uy[1]-o[1])/phh,o[0],o[1]);x.fillStyle='#fff';x.fillRect(-5,-5,pw+10,phh+10);x.imageSmoothingQuality='high';x.drawImage(im,sx,sy,sw,sh2,0,0,pw,phh);
   if(wet>.02){x.globalAlpha=Math.min(.8,wet);for(var i=0;i<46;i++){var r1=(i*.618)%1,r2=(i*.381+.13)%1,ry=(r2+(T*.02*(1+i%4)))%1,rr=1.6+(i%5)*.9;x.fillStyle='rgba(8,34,36,.35)';x.beginPath();x.arc(r1*pw+.8,ry*phh+1.4,rr,0,7);x.fill();x.fillStyle='rgba(255,255,255,.62)';x.beginPath();x.arc(r1*pw,ry*phh,rr*.8,0,7);x.fill()}x.globalAlpha=1}x.restore()}
  /* near side */face([w,-h,-d],[0,0,td],[0,th,0],6,8);wire(YD,yaw<0?'#a47f15':Y,1.5);face([-w,-h,-d],[tw,0,0],[0,0,td],16,6);wire(YD,'#ffd95a',1.6);
  x.globalAlpha=.80;face([-w,-h,-d],[tw,0,0],[0,th,0],9,5);wire('rgba(80,56,4,.55)',Y,1.25);x.globalAlpha=1;
  edge([[[-w,-h,d],[w,-h,d]],[[-w,-h,-d],[-w,-h,d]],[[w,-h,-d],[w,-h,d]],[[w,h,-d],[w,h,d]],[[w,-h,d],[w,h,d]],[[-w,-h,d],[-w,h,d]]],YD,Y,3);edge([[[-w,-h,-d],[w,-h,-d]],[[-w,h,-d],[w,h,-d]],[[-w,-h,-d],[-w,h,-d]],[[w,-h,-d],[w,h,-d]]],'#6b4c06','#ffd23c',4.4);
  /* oak runners */[-1,1].forEach(function(s){a=pt(-w-6,h+7,s*d);b=pt(w+6,h+7,s*d);x.lineCap='butt';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.strokeStyle='#2c1c0c';x.lineWidth=15;x.stroke();x.strokeStyle='#8b6238';x.lineWidth=11.5;x.stroke();x.strokeStyle='rgba(255,226,180,.35)';x.lineWidth=2;x.stroke()});
  weed(-w*.86,-h,-d,tw*.36,1);weed(w*.42,h+6,-d,tw*.17,3);weed(-w*.30,h+6,-d,tw*.12,5)}
 /* water running off */x.lineCap='round';DR.forEach(function(p){x.strokeStyle='rgba(235,252,250,'+Math.min(.95,p[5])+')';x.lineWidth=p[4];x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-p[2]*.018,p[1]-Math.min(26,p[3]*.022));x.stroke()});
 g.activeTexture(33986);g.bindTexture(3553,lt);g.pixelStorei(37441,true);g.texImage2D(3553,0,6408,6408,5121,lc)}
function ring(X,Y,a){var v=((Y-hz)+H*.012)/(H*.62);if(v<.1)return;Q.push([(X-W*.5)/(H*.62)/v,1/v,T,a]);if(Q.length>10)Q.shift()}
var BU=[[.525,.90,196,0],[.455,.545,74,2],[.945,.63,128,1]],BP=[[.86,.575,64,0],[.13,.60,78,1],[.95,.93,130,2]];
function draw(){layer();g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.LX,lx*dp,LW*dp);g.uniform1f(U.T,T);g.uniform1f(U.HZ,hz*dp);g.uniform1f(U.YW,yw*dp);g.uniform1f(U.SC,Math.max(W/320,hz*1.0/88)*dp);g.uniform1f(U.BX,W<760?.62:.5);g.uniform1f(U.DP,dp);g.uniform1f(U.WK,wk);
 var a=new Float32Array(40);Q.forEach(function(q,i){a.set([q[0],q[1],T-q[2],q[3]],i*4)});g.uniform4fv(U.Q,a);var L=W<760?BP:BU,b=new Float32Array(12);L.forEach(function(q){var k=q[3],s=q[2]*(W<760?1:Math.max(.85,H/780)),f=T*1.3+q[0]*9;b.set([q[0]*W*dp,(q[1]*H+Math.sin(f)*s*.045)*dp,s*dp,Math.sin(f*.8+1)*.13+.05],k*4)});g.uniform4fv(U.U,b);g.drawArrays(4,0,3);
 var o=D<26&&mode!=='down';tag.classList.toggle('out',o);if(o||calm){var p=pt(0,th/2+7,-td/2);tag.style.transform='translate('+(W<760?W/2:lx+p[0]).toFixed(1)+'px,'+(p[1]+(W<760?20:30)).toFixed(1)+'px) translate(-50%,0) rotate('+(ph*30).toFixed(2)+'deg)'}}
function label(){var d=DISH[idx];document.getElementById('tn').textContent=d[1];document.getElementById('tp').textContent='$'+d[2].toFixed(2);document.getElementById('td').textContent=d[4];var a=document.getElementById('ta');a.dataset.n=d[3];a.textContent='Add';a.setAttribute('aria-label','Add '+d[1]+' to my order');document.dispatchEvent(new Event('trapdish'))}
function sim(dt){T+=dt;var oD=D;mt+=dt;
 if(mode==='auto'){if(mt>.7){var pull=.35+1.0*Math.pow(Math.abs(Math.sin((mt-.7)*3.1)),1.4);D=Math.max(0,D-pull*H*.52*dt*Math.min(1,.25+D/(H*.16)));if(D<1.5){D=0;mode='up'}}}
 else if(mode==='down'){V+=1500*dt;V*=D>yw-hy?Math.exp(-dt*2.6):1;D+=V*dt;if(D>DM){D=DM;idx=(idx+1)%DISH.length;label();mode=want;mt=want==='auto'?.2:0;V=0}}
 else if(mode==='hand'){if(!drag){if(D+hy+th/2<yw-6)D+=(0-D)*Math.min(1,dt*3.2);else D=Math.min(DM,D+16*dt)}}
 else D+=(0-D)*Math.min(1,dt*5);
 var v=(D-oD)/dt;ropeP+=D-oD;
 vph+=(-ph*7.5-vph*.55+Math.sin(T*.9)*.012+(Math.random()-.5)*.02*Math.min(4,Math.abs(v)/160))*dt*1.4;ph+=vph*dt;vyaw+=(((-.40+.13*Math.sin(T*.45))-yaw)*2.2-vyaw*.9)*dt;yaw+=vyaw*dt;
 var top=hy+D-th/2-td*.1,bot=hy+D+th/2+10,cross=top<yw&&bot>yw,sp=Math.min(1,Math.abs(v)/420);wk+=((cross?sp:0)-wk)*Math.min(1,dt*4);
 if(cross&&Math.random()<dt*(3+sp*14))ring(tx+(Math.random()-.5)*tw*.8,yw+4,.45+sp*.75);
 if(cross&&sp>.18)for(var i=0;i<(calm?0:3);i++)if(Math.random()<sp)DR.push([LW/2+(Math.random()-.5)*tw*1.05,yw-4,(Math.random()-.5)*170,-120-Math.random()*330*sp,1.2+Math.random()*2.6,.9]);
 if(top<yw&&v<-20)wet=1;wet*=Math.exp(-dt*.16);
 if(bot<yw+30||cross){var m=wet*wet*70*dt;while(Math.random()<m){m--;var e=Math.random(),p=pt((e-.5)*tw,th/2+12,Math.random()<.7?-td/2:td/2);if(p[1]<yw)DR.push([p[0],p[1],0,20+Math.random()*40,1.2+Math.random()*1.7,.85])}}
 DR=DR.filter(function(p){p[3]+=980*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;if(p[1]>yw+2&&p[3]>0){if(Math.random()<.34)ring(lx+p[0],yw+Math.random()*24,.35);return false}return DR.length<420})}
var want='auto';
function step(now){if(!ok)return;requestAnimationFrame(step);var dt=Math.max(.001,Math.min(.045,(now-last)/1000));slow+=((now-last>27?1:0)-slow)*.03;if(slow>.7&&q8>.5){q8-=.17;slow=0;size()}last=now;sim(dt);draw()}
btn.addEventListener('click',function(){if(calm){idx=(idx+1)%DISH.length;label();draw();return}if(mode==='down')return;want='auto';if(D>yw-hy){idx=(idx+1)%DISH.length;label();mode='auto';mt=.5}else{mode='down';V=60}});
function dn(e){if(mode==='down')return;drag=[e.clientY,performance.now(),e.clientX];mode='hand';e.currentTarget.setPointerCapture(e.pointerId);st.classList.add('gr')}
function mv(e){if(!drag)return;var d=e.clientY-drag[0],dx=e.clientX-drag[2];drag=[e.clientY,performance.now(),e.clientX];D=Math.max(0,Math.min(DM,D+d*1.7));vph-=dx*.0022;vyaw+=dx*.011}
function up(){drag=null;st.classList.remove('gr')}
rp.addEventListener('pointerdown',dn);rp.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(function(t){rp.addEventListener(t,up);cv.addEventListener(t,up)});
cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;if(e.pointerType==='mouse'&&Math.abs(X-tx)<tw*.65&&Y<hy+D+th*.8)dn(e);else if(Y>hz+20)ring(X,Y,1.3)});cv.addEventListener('pointermove',mv);
var pn=0;st.addEventListener('pointermove',function(e){var n=performance.now();if(drag||n-pn<110)return;pn=n;var r=cv.getBoundingClientRect(),Y=e.clientY-r.top;if(Y>hz+30)ring(e.clientX-r.left,Y,.35)},{passive:true});
var left=2,I1=new Image,I2=new Image;function rdy(){if(--left)return;tex(0,I1);tex(1,I2);lt=tex(2,null,true);g.uniform1i(U.A,0);g.uniform1i(U.B,1);g.uniform1i(U.L,2);document.body.classList.add('on');size();D=H*.62;label();addEventListener('resize',function(){size();if(calm)draw()});
 if(calm){D=0;mode='up';wet=.6;T=3;PH[0].complete?draw():PH[0].onload=draw;setTimeout(draw,500);return}
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!ok){ok=true;last=performance.now();requestAnimationFrame(step)}else if(!v)ok=false}).observe(st)}
I1.onload=I2.onload=rdy;I1.src='img/h-harbor.webp';I2.src='img/h-buoys.webp';
window.TEST={run:function(s){for(var i=0;i<s*40;i++)sim(.025);draw()},set:function(d,m){D=d*H;mode=m||'hand';mt=0},next:function(){btn.click()},get:function(){return[T,D,mode,idx,q8]}};
})();
