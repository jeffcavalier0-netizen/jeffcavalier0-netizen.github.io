// Cuts lettering into a board and lays the leaf: distance to the edge gives the slope of the cut.
const CV=(()=>{
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
function edt(al,w,h){ // distance from every inside pixel to the outside
  const I=1e9,f=new Float32Array(w*h),n=Math.max(w,h),v=new Int32Array(n),z=new Float32Array(n+1),g=new Float32Array(n);
  for(let i=0;i<w*h;i++)f[i]=al[i]>127?I:0;
  const line=(o,s,m)=>{let k=0;for(let i=0;i<m;i++)g[i]=f[o+i*s];v[0]=0;z[0]=-I;z[1]=I;
    for(let q=1;q<m;q++){let r;do{const p=v[k];r=(g[q]+q*q-g[p]-p*p)/(2*q-2*p)}while(r<=z[k]&&--k>=0);k++;v[k]=q;z[k]=r;z[k+1]=I}
    k=0;for(let q=0;q<m;q++){while(z[k+1]<q)k++;const p=v[k];f[o+q*s]=(q-p)*(q-p)+g[p]}};
  for(let x=0;x<w;x++)line(x,w,h);for(let y=0;y<h;y++)line(y*w,1,w);
  for(let i=0;i<w*h;i++)f[i]=Math.sqrt(Math.min(f[i],1e6));return f}
function soft(f,w,h){const t=new Float32Array(f.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;t[i]=(f[i]*2+(x?f[i-1]:0)+(x<w-1?f[i+1]:0)+(y?f[i-w]:0)+(y<h-1?f[i+w]:0))/6}return t}
function field(c){const w=c.width,h=c.height,p=c.getContext('2d').getImageData(0,0,w,h).data,a=new Uint8Array(w*h);for(let i=0;i<a.length;i++)a[i]=p[i*4+3];const d=soft(soft(edt(a,w,h),w,h),w,h);return{w,h,a,d}}
const stops={gold:[[70,40,12],[128,82,28],[196,140,58],[236,190,104],[255,236,178],[255,250,226]],silver:[[62,68,76],[112,120,130],[164,172,182],[206,212,220],[238,242,246],[255,255,255]],white:[[128,132,140],[176,180,188],[214,217,223],[236,238,241],[250,250,250],[255,255,255]]};
const ramps={};for(const k in stops){const r=new Uint8Array(256*3),s=stops[k];for(let i=0;i<256;i++){const t=i/255*(s.length-1),j=Math.min(s.length-2,t|0),u=t-j;for(let c=0;c<3;c++)r[i*3+c]=s[j][c]*(1-u)+s[j+1][c]*u}ramps[k]=r}
let NZ;function noise(){if(NZ)return NZ;const n=256,o=new Float32Array(n*n);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(const[g,amp]of[[8,.5],[24,.35],[64,.3]]){const q=Float32Array.from({length:g*g},R);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*g,v=y/n*g,i=u|0,j=v|0,a=u-i,b=v-j,A=a*a*(3-2*a),B=b*b*(3-2*b),e=(I,J)=>q[(J%g)*g+I%g];o[y*n+x]+=amp*((e(i,j)*(1-A)+e(i+1,j)*A)*(1-B)+(e(i,j+1)*(1-A)+e(i+1,j+1)*A)*B-.5)}}return NZ=o}
// profile 'v' = cut groove, 'bead' = round moulding of width D
function gild(c,o={}){const F=o.field||field(c),{w,h,a,d}=F,out=mk(w,h),x=out.getContext('2d'),im=x.createImageData(w,h),q=im.data,R=ramps[o.finish||'gold'],nz=noise();
  const lx=o.lx??-.42,ly=o.ly??-.62,lz=.66,bead=o.profile==='bead',D=o.D||6,sl=o.slope||1.15;
  for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X;if(!a[i])continue;
    let gx=(X<w-1?d[i+1]:0)-(X?d[i-1]:0),gy=(y<h-1?d[i+w]:0)-(y?d[i-w]:0);gx*=.5;gy*=.5;
    let k=sl;if(bead){k=-Math.cos(Math.min(1,d[i]/D)*Math.PI)*1.25}
    const n=nz[(y&255)*256+(X&255)],nx=gx*k+n*.16,ny=gy*k+nz[((y+90)&255)*256+((X+40)&255)]*.16,l=1/Math.sqrt(nx*nx+ny*ny+1);
    let t=(nx*lx+ny*ly+lz)*l*.5+.36+n*.1;if(!bead&&d[i]<1.6)t-=.1;t=t<0?0:t>1?1:t;const r=(t*255|0)*3,j=i*4;q[j]=R[r];q[j+1]=R[r+1];q[j+2]=R[r+2];q[j+3]=a[i]}
  x.putImageData(im,0,0);return out}
// lettering with even spacing; returns the size used and the box of each letter
function text(x,s,o){const face=FACES[o.face||'caxton'];let z=o.size;const set=z=>{x.font=`${face.w} ${z}px "${face.f}"`};x.textBaseline='alphabetic';x.textAlign='left';
  const ls=o.ls??face.ls,wid=z=>{set(z);return x.measureText(s).width+ls*z*(s.length-1)};let w=wid(z);if(w>o.max){z*=o.max/w;w=wid(z)}
  const m=x.measureText('H'),cap=m.actualBoundingBoxAscent,sk=o.slant?-.2:0;let X=o.cx-w/2;const Y=o.cy+cap/2,B=[];x.fillStyle=x.strokeStyle='#fff';x.lineJoin='miter';x.miterLimit=3;x.lineWidth=z*(o.bold??.028);const put=(c,a,b)=>{x.fillText(c,a,b);if(x.lineWidth>.2)x.strokeText(c,a,b)};
  if(o.arc){const R=o.arc;for(let i=0;i<s.length;i++){const adv=x.measureText(s.slice(0,i)).width+ls*z*i,cw=x.measureText(s[i]).width,th=(X+adv+cw/2-o.cx)/R;x.save();x.translate(o.cx+Math.sin(th)*R,o.cy+R-Math.cos(th)*R);x.rotate(th);put(s[i],-cw/2,cap/2);x.restore()}return{z,w,cap,B}}
  x.save();if(sk){x.transform(1,0,sk,1,-sk*(Y-cap/2),0)}
  for(let i=0;i<s.length;i++){const adv=x.measureText(s.slice(0,i)).width+ls*z*i,cw=x.measureText(s[i]).width;put(s[i],X+adv,Y);B.push([X+adv,cw])}x.restore();return{z,w,cap,B}}
const loads={};const img=src=>loads[src]||(loads[src]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src}));
const fonts=()=>Promise.all([document.fonts.load('700 40px Caudex','A1'),document.fonts.load('700 40px Cinzel','A1')]).catch(()=>0);
// a painted surface: colour, a soft reflection from the window
function paint(x,w,h,col,path){x.save();path(x);x.clip();x.fillStyle=`rgb(${col})`;x.fillRect(0,0,w,h);const l=(col[0]+col[1]+col[2])/3,g=x.createLinearGradient(0,0,w*.35,h);g.addColorStop(0,`rgba(255,255,255,${l>150?.5:.15})`);g.addColorStop(.42,'rgba(255,255,255,.03)');g.addColorStop(.43,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${l>150?.08:.3})`);x.fillStyle=g;x.fillRect(0,0,w,h);x.restore()}
// real quarterboard, repainted: ends kept, middle stretched to the length asked for
function reboard(I,M,o){const iw=I.width,ih=I.height,H=o.h,W=o.w,c=mk(W,H),x=c.getContext('2d'),m=mk(W,H),y=m.getContext('2d');
  const put=(X,src)=>{if(o.whole){X.drawImage(src,0,0,W,H);return}const e=o.end*iw,ew=e*H/ih,mw=W-2*ew;X.drawImage(src,e-2,0,iw*.012,ih,ew-1,0,mw+2,H);X.drawImage(src,0,0,e,ih,0,0,ew,H);X.save();X.translate(W,0);X.scale(-1,1);X.drawImage(src,0,0,e,ih,0,0,ew,H);X.restore()};
  x.imageSmoothingQuality='high';put(x,I);y.fillStyle='#000';y.fillRect(0,0,W,H);put(y,M);
  const p=x.getImageData(0,0,c.width,c.height),q=p.data,k=y.getImageData(0,0,c.width,c.height).data,[r,g,b]=o.col,N=c.width*c.height;let s=0,n=0;for(let i=0;i<N;i+=37)if(k[i*4]>240&&q[i*4+3]>240){s+=q[i*4]+q[i*4+1]+q[i*4+2];n++}const med=n?s/n/3:20;
  for(let i=0;i<N;i++){const j=i*4,t=k[j]/255;if(t<.02||!q[j+3])continue;const l=((q[j]+q[j+1]+q[j+2])/3-med)*.75;q[j]=q[j]*(1-t)+(r+l)*t;q[j+1]=q[j+1]*(1-t)+(g+l)*t;q[j+2]=q[j+2]*(1-t)+(b+l)*t}
  x.putImageData(p,0,0);return c}
async function quarterboard(o){ // o: style,len,h (inches),ppi,name,col,finish,face,slant,motif
  const S=QB[o.style],W=Math.round(o.len*o.ppi),H=Math.round(o.h*o.ppi),[I,M]=await Promise.all([img(`img/q_${S.img}.webp`),img(`img/qm_${S.img}.webp`),fonts()]);
  const c=reboard(I,M,{w:W,h:H,end:S.end,whole:S.banner,col:o.col}),x=c.getContext('2d');let room=S.text*W;
  if(S.motif){const m=await img(`img/${o.motif||'shell2'}.webp`),mh=H*.56,mw=mh*m.width/m.height,cw=Math.min(mw,H*.62),k=cw/mw;for(const px of[H*.62,W-H*.62]){x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=H*.05;x.shadowOffsetY=H*.03;x.drawImage(m,px-cw/2,H/2-mh*k/2,cw,mh*k);x.restore()}room=W-H*2.5}
  const s=(o.name||'').toUpperCase();if(s){const t=mk(W,H),y=t.getContext('2d');
    if(S.banner)text(y,s,{face:o.face,size:H*.3,max:W*.52,cx:W/2,cy:H*.262,arc:W*.99});
    else text(y,s,{face:o.face,slant:o.slant,size:H*.7,max:room,cx:W/2,cy:H*(o.style==='W'?.49:.5)});
    x.drawImage(gild(t,{finish:o.finish}),0,0)}
  return c}
async function oval(o){ // o: w,h px, name, col, finish, edge, motif, flip
  await fonts();const W=Math.round(o.w),H=Math.round(o.h),c=mk(W,H),x=c.getContext('2d'),u=Math.min(W,H),el=(X,i)=>{X.beginPath();X.ellipse(W/2,H/2,W/2-i,H/2-i,0,0,7)};
  paint(x,W,H,o.col,X=>el(X,u*.004));
  const g=mk(W,H),y=g.getContext('2d');
  if(o.edge==='cove'){const T=u*.062;y.fillStyle='#fff';el(y,u*.004);y.fill();y.globalCompositeOperation='destination-out';el(y,T);y.fill();x.drawImage(gild(g,{profile:'bead',D:T*.95,finish:o.finish}),0,0);x.save();el(x,T);x.lineWidth=u*.006;x.strokeStyle='rgba(0,0,0,.45)';x.stroke();x.restore()}
  else if(o.edge==='inline'){y.strokeStyle='#fff';y.lineWidth=u*.016;el(y,u*.07);y.stroke();x.drawImage(gild(g,{profile:'bead',D:u*.016,finish:o.finish}),0,0)}
  else{const a=W/2-u*.075,b=H/2-u*.075,N=Math.round(Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b)))/(u*.052));y.fillStyle='#fff';let L=[],tot=0,px=a,py=0;const K=1200;for(let i=0;i<=K;i++){const t=i/K*2*Math.PI,X=a*Math.cos(t),Y=b*Math.sin(t);if(i)tot+=Math.hypot(X-px,Y-py);L.push([tot,t]);px=X;py=Y}let j=0;for(let i=0;i<N;i++){const s=tot*i/N;while(L[j][0]<s)j++;const t=L[j][1],X=W/2+a*Math.cos(t),Y=H/2+b*Math.sin(t),an=Math.atan2(b*Math.cos(t),-a*Math.sin(t));y.save();y.translate(X,Y);y.rotate(an+.62);y.beginPath();y.ellipse(0,0,u*.034,u*.0135,0,0,7);y.fill();y.restore()}x.drawImage(gild(g,{profile:'bead',D:u*.024,finish:o.finish}),0,0)}
  const s=(o.name||'');let cy=H/2,size,max;const up=H>W;if(o.motif){const m=await img(`img/${o.motif}.webp`);let mh,mw,my;if(up){mh=H*.36;mw=mh*m.width/m.height;if(mw>W*.6){mh*=W*.6/mw;mw=W*.6}my=H*.31;cy=H*.69;size=H*.25;max=W*.66}else{mh=H*.31;mw=mh*m.width/m.height;my=H*.265;cy=H*.65;size=H*.42;max=W*.66}
    x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=u*.03;x.shadowOffsetY=u*.018;x.shadowOffsetX=u*.01;x.drawImage(m,W/2-mw/2,my-mh/2,mw,mh);x.restore()}else{size=up?H*.34:H*.6;max=W*(up?.66:.74)}
  if(s){const t=mk(W,H);text(t.getContext('2d'),s,{face:'caxton',size,max,cx:W/2,cy,ls:.02});x.drawImage(gild(t,{finish:o.finish}),0,0)}
  return c}
return{mk,edt,field,gild,text,img,fonts,paint,quarterboard,oval,noise,ramps}})();
