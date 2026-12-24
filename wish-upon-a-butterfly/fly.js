// Butterflies cut from the farm's own photos, flown on one canvas. window.Flock(canvas,opts)
(function(){
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// name: [wing picture, width of one wing at full size, head line, body end (parts of the picture height), relative size]
const KIND={painted:{hy:.03,ty:.75,s:.78,body:'#6b4a2a'},monarch:{hy:.02,ty:.93,s:1.12,body:'#17120f'},black:{hy:.03,ty:.5,s:1.02,body:'#191b17'},admiral:{hy:.02,ty:.5,s:.72,body:'#2b211c'},giant:{hy:.05,ty:.52,s:1.28,body:'#20180f'},buckeye:{hy:.02,ty:.62,s:.7,body:'#57442f'}};
const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
// every wing is kept in 3 sizes, 3 light levels and an underside
function prep(k,im){const o=[];for(const w of[210,110,56]){const W=Math.min(w,im.width),H=W*im.height/im.width,row=[];for(let u=0;u<2;u++){const lv=[];for(const L of[.62,.86,1]){const c=cv(W,H),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,W,H);g.globalCompositeOperation='source-atop';if(u){g.fillStyle=k=='monarch'?'rgba(238,186,112,.4)':k=='painted'?'rgba(206,178,140,.5)':'rgba(150,132,104,.3)';g.fillRect(0,0,W,H)}if(L<1){g.fillStyle=`rgba(16,22,14,${1-L})`;g.fillRect(0,0,W,H)}lv.push(c)}row.push(lv)}o.push({W,H,row})}return o}
const cache={};
function kinds(list){return Promise.all(list.map(k=>cache[k]||(cache[k]=load('img/w-'+k+'.webp').then(i=>i&&(KIND[k].pic=prep(k,i))))))}
const R=Math.random,rr=(a,b)=>a+R()*(b-a);
// draw one butterfly: x,y, size (one wing in px), dir (screen angle of the head), th (wing angle), tilt (how much we look down on it)
function draw(g,k,x,y,size,dir,th,tilt){const K=KIND[k];if(!K.pic)return;size*=K.s;
const fx=Math.cos(dir),fy=Math.sin(dir),fz=.22,fl=Math.hypot(fx,fy,fz),F=[fx/fl,fy/fl,fz/fl];
let U=[0,-Math.cos(tilt),Math.sin(tilt)];let d=U[0]*F[0]+U[1]*F[1]+U[2]*F[2];U=[U[0]-F[0]*d,U[1]-F[1]*d,U[2]-F[2]*d];let n=Math.hypot(...U)||1;U=U.map(v=>v/n);
const S=[F[1]*U[2]-F[2]*U[1],F[2]*U[0]-F[0]*U[2],F[0]*U[1]-F[1]*U[0]];
const pk=size>105?0:size>54?1:2,P=K.pic[pk],m=size/P.W,cs=Math.cos(th),sn=Math.sin(th),cy=(K.hy+K.ty)/2*P.H;
const wings=[1,-1].map(q=>{const w=[S[0]*cs*q+U[0]*sn,S[1]*cs*q+U[1]*sn,S[2]*cs*q+U[2]*sn],N=[-S[0]*sn*q+U[0]*cs,-S[1]*sn*q+U[1]*cs,-S[2]*sn*q+U[2]*cs];return{w,N}}).sort((a,b)=>a.w[2]-b.w[2]);
const wing=o=>{const top=o.N[2]>0,s=top?1:-1,li=(o.N[0]*-.35+o.N[1]*-.6+o.N[2]*.72)*s,lv=li>.55?2:li>.15?1:0;g.save();g.transform(o.w[0]*m,o.w[1]*m,-F[0]*m,-F[1]*m,x+F[0]*m*cy,y+F[1]*m*cy);g.drawImage(P.row[top?0:1][lv],0,0);g.restore()};
wing(wings[0]);const bl=(K.ty-K.hy)*P.H*m*.5;
const up=th>.7;if(!up)wing(wings[1]);
if(size>13){g.strokeStyle=K.body;g.lineCap='round';g.lineWidth=Math.max(1,size*.062);g.beginPath();g.moveTo(x-F[0]*bl*.86,y-F[1]*bl*.86);g.lineTo(x+F[0]*bl*.8,y+F[1]*bl*.8);g.stroke();
if(size>24){g.lineWidth=Math.max(.7,size*.012);const hx=x+F[0]*bl*.9,hy=y+F[1]*bl*.9;for(const q of[1,-1]){const ex=hx+F[0]*size*.3+S[0]*q*size*.15,ey=hy+F[1]*size*.3+S[1]*q*size*.15;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+F[0]*size*.18,hy+F[1]*size*.18,ex,ey);g.stroke();g.fillStyle=K.body;g.beginPath();g.arc(ex,ey,Math.max(.8,size*.018),0,7);g.fill()}}}
if(up)wing(wings[1])}
class Fly{constructor(k,x,y,z){Object.assign(this,{k,x,y,z:z||rr(.55,1.1),vx:0,vy:0,ph:R()*7,f:rr(9,13),dir:-1.5,th:.3,mode:'air',age:0,glide:0,tx:null,ty:0,next:0,spot:null,tilt:rr(.75,1.1),wob:R()*9})}
aim(x,y,t){this.tx=x;this.ty=y;this.next=t}
step(dt,A){this.age+=dt;this.ph+=dt*this.f;this.wob+=dt;
if(this.mode=='sit'){const o=Math.sin(this.wob*1.25)*.5+.5;this.th+=((.35+o*1.02)-this.th)*Math.min(1,dt*3);this.tilt+=(1-this.tilt)*dt;if(this.spot){this.x=this.spot.x+(this.spot.dx||0);this.y=this.spot.y}
this.stay-=dt;if(this.stay<0&&A.spotsFree)this.lift(A);return}
// flutter: beats, then a short glide
if(this.glide>0)this.glide-=dt;else if(R()<dt*.55)this.glide=rr(.18,.5);
const beat=this.glide>0?.42:.38+Math.sin(this.ph*2.1)*.98;this.th+=(beat-this.th)*Math.min(1,dt*(this.glide>0?9:34));
this.next-=dt;if(this.tx==null||this.next<0)A.pick(this);
let dx=this.tx-this.x,dy=this.ty-this.y,L=Math.hypot(dx,dy)||1,sp=(this.mode=='land'?Math.min(150,40+L*1.5):this.fast||150)*(.55+.55*this.z);
const nx=Math.sin(this.wob*3.1+this.ph*.21)*70+Math.sin(this.wob*1.7)*46,ny=Math.cos(this.wob*2.3)*58+(this.glide>0?34:Math.sin(this.ph*2.1)*-66),q=this.mode=='land'?Math.min(1,L/140):1;
this.vx+=((dx/L*sp+nx*q)-this.vx)*Math.min(1,dt*3.2);this.vy+=((dy/L*sp+ny*q)-this.vy)*Math.min(1,dt*3.2);
this.x+=this.vx*dt;this.y+=this.vy*dt;
const want=Math.atan2(this.vy-46,this.vx);let e=want-this.dir;e=Math.atan2(Math.sin(e),Math.cos(e));this.dir+=e*Math.min(1,dt*4.5);
if(this.mode=='land'&&this.spot){this.tx=this.spot.x;this.ty=this.spot.y;this.z+=((this.spot.z||this.z)-this.z)*Math.min(1,dt*2);if(L<9){this.mode='sit';this.stay=this.spot.stay||rr(7,22);this.seat=this.dir}}}
lift(A){if(this.spot)this.spot.by=null;this.spot=null;this.mode='air';this.tx=null;this.vy=-90;this.glide=0}
draw(g,U){draw(g,this.k,this.x,this.y,U*this.z,this.mode=='sit'&&this.spot&&this.spot.a!=null?this.spot.a:this.dir,this.th,this.tilt)}}
window.WUB={painted:[4.25,'painted lady','painted ladies'],monarch:[9,'monarch','monarchs'],black:[9,'black swallowtail','black swallowtails'],admiral:[8,'red admiral','red admirals'],giant:[10,'giant swallowtail','giant swallowtails']};
window.wubEach=(k,n)=>k!='painted'||n<48?WUB[k][0]:n<60?3.83:n<72?3.61:n<84?3.40:n<96?3.19:2.55;
window.Fly=Fly;window.flyKit={KIND,kinds,draw,cv,rr,calm};
})();
