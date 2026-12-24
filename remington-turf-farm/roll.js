/* Push the roll: sod made from the farm's own photos goes down row by row. */
(function(){
var box=document.getElementById('yard');if(!box)return;var root=document.documentElement,cv=document.createElement('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){root.classList.add('nogl');return}
var FS='precision highp float;uniform vec2 R;uniform vec4 C,Y,O;uniform vec4 Q;uniform float K,A,T,LY,DR;uniform sampler2D P,G,S,D,E,V;uniform vec4 I;'+
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
// C: centre x, horizon y, focal, height. Y: half width, near z, far z, lane now. O: roll x, radius, drop, side(+1 rolls right)
'float laid(vec2 p){if(abs(p.x)>Y.x||p.y<Y.y||p.y>Y.z)return 0.;float l=floor((Y.z-p.y)/16.);if(l<Y.w-.5)return 1.;if(l>Y.w+.5)return 0.;return (O.x-p.x)*O.w>0.?1.:0.;}'+
'void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(p-Q.xy)/Q.zw;vec3 c=texture2D(P,vec2(1.-abs(1.-abs(q.x)),1.-abs(1.-abs(q.y)))).rgb;c=mix(c,mix(vec3(.44,.70,.96),vec3(.36,.63,.94),smoothstep(0.,-.12,q.y)),smoothstep(.20,.0,q.y));'+
'vec2 iv=(p-I.xy)/I.zw;vec2 is=(p-I.xy-I.zw*vec2(.5,.93))/(I.zw*vec2(.62,.10));c*=1.-.55*exp(-dot(is,is)*1.6)*step(.5,I.z);if(I.z>.5&&iv.x>0.&&iv.x<1.&&iv.y>0.&&iv.y<1.){vec4 pc=texture2D(V,iv);c=mix(c,pc.rgb,pc.a);}'+
'float dx=(p.x-C.x)/C.z,dy=(p.y-C.y)/C.z;'+
'if(dy>.001){float t=C.w/dy;vec2 g=vec2(dx*t,t);float bl=n(vec2(p.x*.62,p.y*.2))*1.2;float t2=(C.w-1.25-bl*.55)/dy;vec2 a=vec2(dx*t2,t2);a.x+=(n(vec2(p.y*.35,p.x*.05))-.5)*1.1;'+
'float d=min(min(g.x+Y.x,Y.x-g.x),min(g.y-Y.y,Y.z-g.y))+5.+(n(g*.22)-.5)*7.+(n(g*.9)-.5)*3.;float ym=smoothstep(0.,1.6,d);'+
'vec3 so=texture2D(D,g/46.).rgb;so*=mix(.86,1.12,n(g*.09));vec3 dirt=so*1.02;'+
'float LA=laid(a),LG=laid(g);float rz0=Y.z-16.*(Y.w+1.),rz1=rz0+16.;'+
// shadow of the roll and of the sod edge
'vec2 sd=vec2((g.x-O.x-O.y*.55)/(O.y*1.35),(g.y<rz0?rz0-g.y:g.y>rz1?g.y-rz1:0.)/4.5);float sh=LY>.5?exp(-dot(sd,sd)*1.1)*.62*(1.-O.z*.06):0.;'+
'vec3 col=mix(c,dirt,ym);float ed=laid(g+vec2(-1.2,1.6));col*=1.-.42*ed*(1.-LG)*ym;col*=1.-sh;'+
'if(LA>.5){float l=floor((Y.z-a.y)/16.),od=mod(l,2.);float u=a.x+Y.x+od*40.5,pc=floor(u/81.);float sx=min(fract(u/81.),1.-fract(u/81.))*81.,sz=min(fract((Y.z-a.y)/16.),1.-fract((Y.z-a.y)/16.))*16.;'+
'vec2 tc=a/vec2(30.,30.)+vec2(h(vec2(l,pc)),h(vec2(pc,l+3.)));vec3 gr=texture2D(G,tc).rgb;gr*=1.+(h(vec2(pc,l))-.5)*.14*(1.-K);gr*=1.+(od-.5)*mix(.13,.20,K);gr*=.80+.42*bl/1.5;gr*=mix(.9,1.1,n(a*.05));gr=mix(gr,gr*vec3(1.12,1.1,.8),.35);'+
'float se=1.-smoothstep(.12,.75,min(sx,sz)+(n(a*2.)-.5)*.5);gr*=1.-.62*se*(1.-K);vec2 s2=vec2((a.x-O.x-O.y*.55)/(O.y*1.35),(a.y<rz0?rz0-a.y:a.y>rz1?a.y-rz1:0.)/4.5);if(LY>.5)gr*=1.-exp(-dot(s2,s2)*1.1)*.5;float far=smoothstep(Y.y,Y.z,a.y);col=mix(gr,mix(gr,c,.12),far);}'+
'else if(LG>.5){col=texture2D(S,vec2(g.x/30.,p.y*.02)).rgb*(.62+.35*n(vec2(g.x*1.5,p.y*.3)));}'+
// the roll itself
'if(LY>.5){float cy=O.y+O.z;float X=dx*rz0-O.x,V=C.w-dy*rz0-cy;float r=length(vec2(X,V));float an=atan(V,X);float rr=O.y*(1.+(n(vec2(an*9.,2.))-.5)*.07+(n(vec2(an*31.,5.))-.5)*.06);'+
'if(r<rr){float ro=an+A;float q1=r/O.y;vec2 e=vec2(cos(ro),sin(ro))*q1;vec3 ec=texture2D(E,.5+e*.47).rgb;float sp=fract(r/1.75-DR*ro/6.2832+(n(e*7.)-.5)*.35);float ring=smoothstep(.0,.12,sp)*(1.-smoothstep(.36,.52,sp));vec3 sl=texture2D(S,.5+e*.3).rgb;ec*=.78+.5*n(e*24.);col=mix(ec*vec3(.95,1.02,.82),sl*.92,ring*.86);col=mix(col,sl*1.02,smoothstep(.86,.95,q1));col*=.80+.30*V/O.y*.6+.1;col*=mix(.55,1.,smoothstep(0.,.16,q1));}'+
'else{float aa=dx*dx+dy*dy,bb=-(dx*O.x)-dy*(C.w-cy),cc=O.x*O.x+(C.w-cy)*(C.w-cy)-O.y*O.y;float di=bb*bb-aa*cc;if(di>0.){float z=(-bb-sqrt(di))/aa;if(z>rz0&&z<rz1){vec2 N=vec2(dx*z-O.x,C.w-dy*z-cy)/O.y;float a2=atan(N.y,N.x)+A;vec3 s=texture2D(S,vec2(a2*O.y/26.,z/26.)).rgb;float li=.50+.62*max(dot(N,normalize(vec2(-.35,1.))),0.);li*=.88+.25*n(vec2(a2*O.y*1.3,z*1.3));col=s*li*1.12;}}}}'+
'}gl_FragColor=vec4(col0(c),1.);}';
FS=FS.replace('gl_FragColor=vec4(col0(c),1.);','').replace("if(dy>.001){","vec3 outc=c;if(dy>.001){").replace(/\}$/,'gl_FragColor=vec4(outc,1.);}');
// the ground block writes its result out
FS=FS.replace("col=s*li*1.12;}}}}}","col=s*li*1.12;}}}}outc=col;}");
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,35713))console.error(gl.getShaderInfoLog(o));return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(pr,sh(35632,FS));gl.linkProgram(pr);gl.useProgram(pr);var U={};for(var i=0,m=gl.getProgramParameter(pr,35718);i<m;i++){var q=gl.getActiveUniform(pr,i).name;U[q]=gl.getUniformLocation(pr,q)}
var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,5126,false,0,0);
var D=1,q8=1,W=0,H=0,ph=false,cam,hw=121.5,LN=5,Z0=78,R0=6.4,RC=1.25,lane=0,s=0,v=0,drop=0,dv=0,knit=0,done=false,T=0,ang=0,boost=false,touched=false,on=true,run=false,ready=false,wait=.9;
function dir(){return lane%2?-1:1}
function size(){var r=box.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,1.4)*q8;W=r.width;H=r.height;var p2=W<760;if(p2!=ph||!cam){ph=p2;hw=ph?40.5:121.5;LN=ph?6:5}Z0=ph?90:78;cv.width=Math.round(W*D);cv.height=Math.round(H*D);
var sc=ph?Math.max(.42,H*.00054):Math.max(W/2155,H/1180),yh=ph?H*.47:H*.425,yb=ph?H*.835:H*.985,HC=47,tall=!ph&&H>W*.85;if(tall){sc=Math.max(W/1500,H/1500);yh=H*.42;yb=W<861?H-112:H*.96}cam={sc:sc,yh:yh,f:(yb-yh)*Z0/HC,h:HC,cx:W*.5,px:ph?-(985*sc-W*.5):tall?-(1070*sc-W*.40):(W-2155*sc)*.5,py:yh-338*sc};var y1=yh+(yb-yh)*Z0/(Z0+LN*16),ih=ph?H*.165:Math.min(H*.40,W*(tall?.25:.24)),iw=ih*722/680;cam.I=[ph?W-iw*.86:W*.965-iw,y1-ih+(ph?6:4),iw,ih]}
function rem(){var L=lane%2?s+40.5:s,k=Math.floor(L/81+1e-6);return Math.min(81-(L-k*81),2*hw-s)}
function rad(){var r=rem();return Math.sqrt(RC*RC+(R0*R0-RC*RC)*Math.min(1,r/81))}
function rolls(){return done?LN*hw*2/81:Math.min(LN*hw*2/81,Math.floor((lane*2*hw+s)/81)+1)}
function step(d){T+=d;if(done){knit=Math.min(1,knit+d/3.5);return}if(wait>0){wait-=d;return}
if(drop>0||dv){dv-=150*d;drop+=dv*d;if(drop<=0){drop=0;if(dv<-14)dv*=-.28;else dv=0;if(dv>0)drop=.01}if(drop>1.2)return}
var base=still?0:touched?20:46;if(boost)v+=(230-v)*Math.min(1,d*5);else if(v<base)v=base;else v-=(v-base)*Math.min(1,d*1.5);v=Math.min(v,340);
var r0=rem(),st=Math.min(v*d,r0);s+=st;ang-=dir()*st/rad();if(st>=r0-1e-4){if(s>=2*hw-.01){lane++;s=0;v*=.35;boost=false;if(lane>=LN){done=true;lane=LN-1;s=2*hw;v=0;ui();return}}drop=6;dv=-10}ui()}
var RT=document.getElementById('rolls'),PT=document.getElementById('cost'),NT=document.getElementById('note'),LB=document.getElementById('lay'),lr=-1;
function ui(){var r=rolls();if(r==lr&&!done)return;lr=r;RT.textContent=r+(r==1?' roll':' rolls');PT.textContent='$'+r*5;if(done){NT.textContent='Small roots start in about a week.';LB.textContent='Start over'}}
function draw(){gl.viewport(0,0,cv.width,cv.height);var hx=dir(),x=-hx*hw+hx*s;gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4f(U.C,cam.cx*D,cam.yh*D,cam.f*D,cam.h);gl.uniform4f(U.Y,hw,Z0,Z0+LN*16,done?LN:lane);gl.uniform4f(U.O,x,rad(),drop,hx);gl.uniform4f(U.Q,cam.px*D,cam.py*D,2155*cam.sc*D,940*cam.sc*D);gl.uniform4f(U.I,cam.I[0]*D,cam.I[1]*D,cam.I[2]*D,cam.I[3]*D);gl.uniform1f(U.K,knit);gl.uniform1f(U.A,ang);if(U.T)gl.uniform1f(U.T,T);gl.uniform1f(U.LY,done?0:1);gl.uniform1f(U.DR,hx);gl.drawArrays(4,0,3)}
var last=0,slow=0;function loop(t){if(!run)return;var d=Math.min(.05,(t-last)/1000||.016);if(t-last>40&&last){if(++slow==30&&q8>.55){q8*=.75;slow=0;size()}}else slow=Math.max(0,slow-1);last=t;var was=done&&knit>=1;step(d);if(!was)draw();requestAnimationFrame(loop)}
function go(){var y=ready&&on&&!document.hidden&&!still;if(y&&!run){run=true;last=0;requestAnimationFrame(loop)}else if(!y)run=false}
function rs(){lane=0;s=0;v=0;knit=0;done=false;drop=7;dv=-6;ang=0;lr=-1;NT.textContent='$5 each up to 34 rolls.';LB.textContent='Roll out a row';ui()}
var names=['plate','t-grass','t-soil','t-dirt','t-end','pallet-cut'],left=6;names.forEach(function(nm,i){var im=new Image;im.onload=function(){gl.activeTexture(33984+i);gl.bindTexture(3553,gl.createTexture());gl.texImage2D(3553,0,6408,6408,5121,im);var p=i>0&&i<5;gl.texParameteri(3553,10242,p&&i<4?10497:33071);gl.texParameteri(3553,10243,p&&i<4?10497:33071);if(p){gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987)}else gl.texParameteri(3553,10241,9729);if(!--left)begin()};im.src='img/'+nm+'.webp'});
function begin(){['P','G','S','D','E','V'].forEach(function(k,i){gl.uniform1i(U[k],i)});box.appendChild(cv);size();if(still){lane=ph?2:2;s=hw*1.1}ui();draw();ready=true;box.classList.add('ready');root.classList.add('gl');new IntersectionObserver(function(e){on=e[0].isIntersecting;go()}).observe(box);document.addEventListener('visibilitychange',go);addEventListener('resize',function(){size();draw()});go()}
var lx=0,ld=0;box.addEventListener('pointerdown',function(e){lx=e.clientX;ld=1});addEventListener('pointerup',function(){ld=0});box.addEventListener('pointermove',function(e){var dx=(e.clientX-lx)*dir();lx=e.clientX;if(done||Math.abs(dx)>250)return;var dn=e.buttons||e.pointerType!='mouse';touched=true;wait=0;if(dx>0)v=Math.min(340,v+dx*(dn?2.6:.55));if(still){s=Math.min(2*hw-.1,s+Math.max(0,dx)*.4);ui();draw()}});
LB.onclick=function(){touched=true;wait=0;if(done){rs();if(still)draw();return}if(still){lane++;s=0;if(lane>=LN){lane=LN-1;done=true;knit=1;s=2*hw}lr=-1;ui();draw();return}boost=true};
window.TEST={cv:cv,stop:function(){still=true;run=false},skip:function(x){var k=still;still=false;for(var i=0;i<x*60;i++)step(1/60);still=k;draw()},set:function(l,x){lane=l;s=x;wait=0;drop=0;dv=0;ui();draw()},row:function(){boost=true}};
})();
