(function(){'use strict';
/* Their photo of the date on the 1824 bell, lit again by a lamp you carry. The relief is guessed from the photo's own light and shade. */
var b=document.getElementById('lamp');if(!b)return;var cv=b.querySelector('canvas'),im=b.querySelector('img'),W,H,nx,ny,base,g,out,L={x:.28,y:.42},T={x:.28,y:.42},raf=0,used=false,ok=false;
function prep(){W=Math.round(im.naturalWidth*.8);H=Math.round(im.naturalHeight*.8);cv.width=W;cv.height=H;g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,W,H);var d=g.getImageData(0,0,W,H).data,lum=new Float32Array(W*H),i,x,y;base=new Float32Array(W*H*3);for(i=0;i<W*H;i++){lum[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;}
function blur(s,r){var t=new Float32Array(W*H),o=new Float32Array(W*H),x,y,a;for(y=0;y<H;y++){a=0;for(x=-r;x<=r;x++)a+=s[y*W+Math.max(0,Math.min(W-1,x))];for(x=0;x<W;x++){t[y*W+x]=a/(2*r+1);a+=s[y*W+Math.min(W-1,x+r+1)]-s[y*W+Math.max(0,x-r)];}}for(x=0;x<W;x++){a=0;for(y=-r;y<=r;y++)a+=t[Math.max(0,Math.min(H-1,y))*W+x];for(y=0;y<H;y++){o[y*W+x]=a/(2*r+1);a+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x];}}return o;}
var big=blur(blur(lum,26),26),mid=blur(lum,2);for(i=0;i<W*H;i++){var k=.42/(big[i]*.72+.12);base[i*3]=d[i*4]*k;base[i*3+1]=d[i*4+1]*k*.97;base[i*3+2]=d[i*4+2]*k*.9;}
/* the photo is lit from the right, so brightness there is slope */
nx=new Float32Array(W*H);ny=new Float32Array(W*H);for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;nx[i]=(mid[i]-big[i])*3.4;ny[i]=(mid[i+W]-mid[i-W])*3.2;}out=g.createImageData(W,H);ok=true;b.classList.add('on');paint();}
function paint(){var lx=L.x*W,ly=L.y*H,R=W*.5,d=out.data,h=W*.2,x,y;for(y=0;y<H;y++)for(x=0;x<W;x++){var i=y*W+x,dx=lx-x,dy=ly-y,q=dx*dx+dy*dy,m=1/Math.sqrt(q+h*h),v=(nx[i]*dx+ny[i]*dy+h)*m,f=1/(1+q/(R*R)*3.4);if(v<0)v=0;v=.1+1.75*v*f*f+.12*f;var a=i*3,o=i*4;d[o]=base[a]*v*1.08;d[o+1]=base[a+1]*v*.98;d[o+2]=base[a+2]*v*.82;d[o+3]=255;}g.putImageData(out,0,0);}
function run(){raf=0;L.x+=(T.x-L.x)*.3;L.y+=(T.y-L.y)*.3;paint();if(Math.abs(T.x-L.x)+Math.abs(T.y-L.y)>.004)raf=requestAnimationFrame(run);}
function to(x,y){T.x=Math.max(-.05,Math.min(1.05,x));T.y=Math.max(-.05,Math.min(1.05,y));if(ok&&!raf)raf=requestAnimationFrame(run);}
b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();used=true;to((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);});b.addEventListener('pointerdown',function(e){var r=b.getBoundingClientRect();used=true;to((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);});
b.addEventListener('keydown',function(e){var k={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(!k)return;e.preventDefault();used=true;to(T.x+k[0],T.y+k[1]);});
if(im.complete&&im.naturalWidth)prep();else im.addEventListener('load',prep);
if(!CALM)new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(){if(used)return;var t=(performance.now()-t0)/1000;if(t>7)return;to(.5+.42*Math.sin(t*.9-1),.45+.16*Math.sin(t*1.7));setTimeout(f,40);})();},{threshold:.4}).observe(b);
window.LAMP=function(){return [L.x,L.y];};
})();
