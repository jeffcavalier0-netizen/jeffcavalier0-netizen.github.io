(function(){'use strict';
var hero=document.querySelector('.view'),img=document.getElementById('gable'),cv=document.getElementById('swing'),glow=document.getElementById('glow'),src=new Image(),AX=620,AY=682.5,AL=.262,live=false,sounding=false;
/* outline of their bell read off the photo: height from the axle, radius, in photo pixels */
var PR=[[57,0],[56,18],[54,32],[51,40.5],[47,45],[40,46.8],[20,47.6],[0,49.2],[-14,51.2],[-26,55],[-36,60.5],[-46,68],[-55,76],[-63,83.5],[-70,89.5],[-75,92.6],[-78,93]],
YK=[[318,378],[312,250],[345,170],[410,115],[440,74],[440,53],[790,51],[790,74],[835,120],[880,182],[904,250],[904,366],[842,366],[830,432],[819,432],[815,250],[780,206],[702,178],[660,172],[552,172],[482,188],[424,218],[402,262],[393,378]].map(function(p){return [470+p[0]/4,580+p[1]/4];});
var th=0,om=0,ga=0,go=0,pull=0,energy=0,rope=[],K=1,S=1,OX=0,OY=0,VW=0,VH=0,g,im,zb,W,H,bx=436,by=590,bw=368,bh=212,pts,n=0,last=0,raf=0,LIM=.4,grab=null,refr=0;
function build(){var c=document.createElement('canvas');c.width=300;c.height=250;var q=c.getContext('2d',{willReadFrequently:true});q.drawImage(src,0,0,300,250);var d=q.getImageData(0,0,300,250).data;
function px(x,y){x=Math.max(0,Math.min(298.9,x-470));y=Math.max(0,Math.min(248.9,y-580));var i=x|0,j=y|0,u=x-i,v=y-j,o=(j*300+i)*4,r=[0,0,0];for(var k=0;k<3;k++)r[k]=(d[o+k]*(1-u)+d[o+4+k]*u)*(1-v)+(d[o+1200+k]*(1-u)+d[o+1204+k]*u)*v;return r;}
var ca=Math.cos(AL),sa=Math.sin(AL),a=[],st=.8/K,Y,i,j;
function add(x,y,z,c,f){a.push(x,y,z,c[0],c[1],c[2],f);}
/* outer skin, painted with the photo itself */
var arc=[];for(i=0;i<PR.length-1;i++){var p0=PR[i],p1=PR[i+1],q0=Math.ceil(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])/(st*.72));for(j=0;j<q0;j++)arc.push([p0[0]+(p1[0]-p0[0])*j/q0,p0[1]+(p1[1]-p0[1])*j/q0]);}
arc.forEach(function(o){var Y=o[0],r=o[1],m=Math.max(10,Math.ceil(2*Math.PI*r/st*1.12));for(j=0;j<m;j++){var t=j/m*2*Math.PI,sn=Math.sin(t),cs=Math.cos(t),fr=cs>=0,rr=r*.965,yy=AY-Y*ca-Math.abs(cs)*rr*sa,c;if(Y>46){c=px(AX+sn*Math.max(10,r)*.8,AY-40*ca-20*sa);var kk=.55+.3*(r/45)+.12*cs;c=c.map(function(v){return v*kk;});}else c=px(AX+sn*rr,Math.max(yy,626.5));if(!fr)c=c.map(function(v){return v*.62;});add(sn*r,Y,cs*r,c,0);}});
/* inside, dark, with a little warm light near the lip */
arc.forEach(function(o){var Y=o[0],r=o[1]*.955-1;if(r<4||Y>50)return;var m=Math.ceil(2*Math.PI*r/st*1.1),k=Math.max(0,(-Y-20)/58);for(j=0;j<m;j++){var t=j/m*2*Math.PI,l=.5+.5*Math.sin(t+.6);add(Math.sin(t)*r,Y,Math.cos(t)*r,[22+34*k*l,11+17*k*l,6+7*k*l],1);}});
/* lip ring */
for(var q2=0;q2<6;q2++){var rl=88.3+q2*.95;for(j=0;j<2*Math.PI*rl/st*1.1;j++){var t2=j/(2*Math.PI*rl/st*1.1)*2*Math.PI;add(Math.sin(t2)*rl,-78,Math.cos(t2)*rl,[128+30*Math.sin(t2),86+18*Math.sin(t2),30],1);}}
/* yoke: a flat casting, 9 thick */
function inp(x,y){var c=false;for(var i=0,j=YK.length-1;i<YK.length;j=i++){var A=YK[i],B=YK[j];if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0])c=!c;}return c;}
for(var y=592;y<690;y+=st)for(var x=546;x<698;x+=st){if(!inp(x,y))continue;var c2=px(x,y),yy2=(AY-y)/ca,e=!inp(x-1.6,y)||!inp(x+1.6,y)||!inp(x,y-1.6)||!inp(x,y+1.6);add(x-AX,yy2,5,c2,0);add(x-AX,yy2,-5,[70,48,24],0);if(e)for(var z=-5;z<5;z+=st*.9)add(x-AX,yy2,z,[66,46,24],0);}
pts=new Float32Array(a);n=a.length/7;}
function size(){var b=hero.getBoundingClientRect();VW=b.width;VH=b.height;S=Math.max(VH/640,VW/905);OX=VW/2-AX*S;OY=VH-838*S;img.style.width=1270*S+'px';img.style.transform=glow.style.transform='translate('+(OX+2*S)+'px,'+(OY+2*S)+'px)';glow.style.width=1270*S+'px';glow.style.height=939*S+'px';var dp=Math.min(2,devicePixelRatio||1),nk=Math.min(2.1,S*dp);cv.style.width=VW+'px';cv.style.height=VH+'px';cv.width=Math.round(VW*dp);cv.height=Math.round(VH*dp);g=cv.getContext('2d');if(!pts||Math.abs(nk-K)>.05){K=nk;W=Math.ceil(bw*K);H=Math.ceil(bh*K);im=new ImageData(W,H);zb=new Float32Array(W*H);buf.width=W;buf.height=H;build();}ropes();}
var buf=document.createElement('canvas'),N=15;
function ropes(){rope=[];var t=pin();for(var i=0;i<N;i++)rope.push([t[0],t[1]+i*RL(),t[0],t[1]+i*RL()]);}
function RL(){return 11.2;}
function pin(){var a=AL+th,Y=(AY-644.5)/Math.cos(AL),Z=14;return [543,AY-(Y*Math.cos(a)+Z*Math.sin(a))+4];}
function draw(){var a=AL+th,c=Math.cos(a),s=Math.sin(a),d=im.data,i,lt=1+.3*Math.sin(-th)+energy*.05;d.fill(0);zb.fill(-1e9);var P=pts,ox=(AX-bx)*K,oy=(AY-by)*K;
for(i=0;i<n;i++){var o=i*7,Y=P[o+1],Z=P[o+2],y=(oy-(Y*c+Z*s)*K)|0,x=(ox+P[o]*K)|0;if(y<0||y>=H||x<0||x>=W)continue;var dz=Z*c-Y*s,k=y*W+x;if(dz<=zb[k])continue;zb[k]=dz;k*=4;var l=P[o+6]?1:lt;d[k]=P[o+3]*l;d[k+1]=P[o+4]*l;d[k+2]=P[o+5]*l;d[k+3]=255;}
/* close pin holes */
for(var yy=1;yy<H-1;yy++)for(var xx=1;xx<W-1;xx++){var q=(yy*W+xx)*4;if(d[q+3])continue;var u=q-W*4,v=q+W*4;if(d[u+3]&&d[v+3]){d[q]=d[u];d[q+1]=d[u+1];d[q+2]=d[u+2];d[q+3]=255;}else if(d[q-1]&&d[q+7]){d[q]=d[q-4];d[q+1]=d[q-3];d[q+2]=d[q-2];d[q+3]=255;}}
/* clapper, hung from the crown, hidden by the bell where it should be */
var ca=Math.cos(AL+ga+th),sa=Math.sin(AL+ga+th),t,r;function dot(Y,Z,R,C){var cx=ox,cy=oy-(Y)*K,z0=Z,R2=R*K,jx,jy;for(jy=-R2|0;jy<=R2;jy++)for(jx=-R2|0;jx<=R2;jx++){var e=R2*R2-jx*jx-jy*jy;if(e<0)continue;var X=(cx+jx)|0,YY=(cy+jy)|0;if(X<0||X>=W||YY<0||YY>=H)continue;var k=YY*W+X,zz=z0+Math.sqrt(e)/K;if(zz<=zb[k])continue;zb[k]=zz;var l=.35+.65*Math.max(0,(Math.sqrt(e)-jx*.5-jy*.6)/R2);k*=4;d[k]=C[0]*l;d[k+1]=C[1]*l;d[k+2]=C[2]*l;d[k+3]=255;}}
var top=[38*c,-38*s];for(t=0;t<=1.001;t+=.02){r=t*118;dot(top[0]-r*ca,top[1]+r*sa,t>.9?(t>.96?6:10.5):2.6,t>.86?[74,58,44]:[44,33,25]);}
buf.getContext('2d').putImageData(im,0,0);
var dp=cv.width/VW,e=S*dp;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingQuality='high';g.setTransform(e,0,0,e,OX*dp,OY*dp);g.drawImage(buf,bx,by,bw,bh);
/* the two rails pass in front of the bell */
g.drawImage(img,bx-2,783,bw,30,bx,785,bw,30);
g.lineCap='round';g.lineJoin='round';function path(){g.beginPath();g.moveTo(rope[0][0],rope[0][1]);for(var i=1;i<N-1;i++)g.quadraticCurveTo(rope[i][0],rope[i][1],(rope[i][0]+rope[i+1][0])/2,(rope[i][1]+rope[i+1][1])/2);g.lineTo(rope[N-1][0],rope[N-1][1]);}
g.shadowColor='rgba(10,4,0,.55)';g.shadowBlur=5*e;g.shadowOffsetX=3*e;path();g.strokeStyle='#4a3216';g.lineWidth=5.6;g.stroke();g.shadowColor='transparent';g.strokeStyle='#e9cf9b';g.lineWidth=4.2;g.stroke();g.setLineDash([1.3,2.5]);g.strokeStyle='#a87e3f';g.lineWidth=3.4;g.stroke();g.setLineDash([]);
g.beginPath();for(i=N-7;i<N-1;i++)i===N-7?g.moveTo(rope[i][0],rope[i][1]):g.lineTo(rope[i][0],rope[i][1]);g.strokeStyle='#a3231d';g.lineWidth=9.5;g.stroke();g.lineCap='butt';g.setLineDash([5,8]);g.lineDashOffset=-4;g.strokeStyle='#f6ead0';g.lineWidth=9;g.stroke();g.setLineDash([]);g.lineDashOffset=0;var E=rope[N-1];g.beginPath();g.arc(E[0],E[1],5.6,0,7);g.fillStyle='#d9b777';g.fill();g.strokeStyle='#8a622b';g.lineWidth=1.2;g.stroke();
glow.style.opacity=Math.min(1,energy).toFixed(3);}
function strike(v){if(v<.7||refr>0)return;refr=.22;var p=Math.min(1,v/6);energy=Math.min(1.1,energy+.35+.6*p);window.HITS=(window.HITS||0)+1;if(sounding)BELL('bronze',523,p);}
function step(dt){var w=4.1;refr-=dt;om+=(-w*w*Math.sin(th)+pull*24-om*(grab?.9:.34))*dt;th+=om*dt;if(th>.92){th=.92;om*=-.2;}if(th<-.92){th=-.92;om*=-.2;}
/* clapper angle is kept relative to the bell */
go+=(-w*w*1.5*Math.sin(ga+th)+w*w*Math.sin(th)*.72-go*.5-pull*24*.8)*dt;ga+=go*dt;if(ga>LIM){strike(go);ga=LIM;go*=-.18;}if(ga<-LIM){strike(-go);ga=-LIM;go*=-.18;}
energy*=Math.exp(-dt*.75);
var t=pin(),L=RL(),i,j;for(i=1;i<N;i++){var p=rope[i],vx=(p[0]-p[2])*.985,vy=(p[1]-p[3])*.985;p[2]=p[0];p[3]=p[1];p[0]+=vx;p[1]+=vy+900*dt*dt;}rope[0][0]=t[0];rope[0][1]=t[1];if(grab){rope[N-4][0]+=(grab.x-rope[N-4][0])*.5;rope[N-4][1]+=(grab.y-rope[N-4][1])*.5;}
for(j=0;j<9;j++){for(i=1;i<N;i++){var a=rope[i-1],b=rope[i],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,f=(m-L)/m;if(i===1){b[0]-=dx*f;b[1]-=dy*f;}else{a[0]+=dx*f*.5;a[1]+=dy*f*.5;b[0]-=dx*f*.5;b[1]-=dy*f*.5;}}rope[0][0]=t[0];rope[0][1]=t[1];}}
function loop(t){raf=0;var dt=Math.min(.034,(t-last)/1000||.016);last=t;step(dt/2);step(dt/2);draw();if(vis&&(grab||pull||Math.abs(th)+Math.abs(om)*.3+Math.abs(ga)*.2>.004||energy>.01))raf=requestAnimationFrame(loop);}
function go2(){if(live&&!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop);}}
var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go2();}).observe(hero);
function tug(k,ms){pull=-k;go2();setTimeout(function(){if(!grab)pull=0;},ms);}
/* three pulls, each given when the bell is ready for it */
var ring=document.getElementById('ring');function peal(c){if(c<=0)return;tug(.55,230);setTimeout(function(){peal(c-1);},1660);}
ring.addEventListener('click',function(){sounding=true;BELLWARM('bronze',523);if(CALM){energy=1;BELL('bronze',523,.7);draw();return;}peal(4);});
function at(e){var b=hero.getBoundingClientRect();return {x:(e.clientX-b.left-OX)/S,y:(e.clientY-b.top-OY)/S};}
var y0=0,t0=0,moved=0;hero.addEventListener('pointerdown',function(e){if(e.button)return;sounding=true;BELLWARM('bronze',523);var p=at(e);y0=p.y;t0=performance.now();moved=0;grab={x:543+(p.x-543)*.25,y:rope[N-4][1]};hero.setPointerCapture(e.pointerId);hero.classList.add('held');go2();});
hero.addEventListener('pointermove',function(e){if(!grab)return;var p=at(e),d=p.y-y0;moved=Math.max(moved,Math.abs(d));d=Math.max(-20,Math.min(90,d));grab.x+=(543+(p.x-543)*.3-grab.x)*.4;grab.y=rope[0][1]+(N-4)*RL()+d*.35;pull=-Math.max(0,d)/90*.62;go2();});
function end(){if(!grab)return;grab=null;hero.classList.remove('held');pull=0;if(moved<6)tug(1,300);go2();}['pointerup','pointercancel'].forEach(function(k){hero.addEventListener(k,end);});
src.onload=function(){size();draw();hero.classList.add('on');live=true;if(!CALM)setTimeout(function(){if(!sounding)peal(2);},700);window.READY=1;};src.src='img/bell.webp';
var rw=0;addEventListener('resize',function(){clearTimeout(rw);rw=setTimeout(function(){if(live){size();draw();}},80);});
window.STATE=function(){return [th,ga,energy,rope[N-1][1]];};
})();
