/* Ink engine: a nib that leaves a line. Round, flexible and chisel nibs. */
(function(){'use strict';
var INKS={blueblack:['#31508f','#111a3e'],blue:['#2f6fd6','#15378f'],black:['#44444e','#101014'],green:['#2b9462','#0d4a2e'],white:['#ffffff','#dfe4ff']};
/* a: line in mm with no pressure, f: how much it opens, c: chisel [width, thickness, angle] */
var NIBS={needle:{a:.3,f:.05},fine:{a:.5,f:.1},medium:{a:.7,f:.12},broad:{a:1.05,f:.15},semi:{a:.5,f:.6},flex:{a:.4,f:1.65},superflex:{a:.34,f:2.5},italic:{c:[1.35,.24,-10]},stub:{c:[1.25,.45,-12]},oblique:{c:[1.3,.3,-42]}};
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
var IC={};for(var k in INKS)IC[k]=INKS[k].map(hex);
function col(ink,t){var a=IC[ink][0],b=IC[ink][1];return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}
function Pad(cv,wet,mm){this.c=cv;this.x=cv.getContext('2d');this.w=wet;this.wx=wet&&wet.getContext('2d');this.mm=mm||6;this.nib='flex';this.ink='blueblack';this.recent=[];this.r=1}
Pad.NIBS=NIBS;Pad.INKS=INKS;Pad.col=col;
Pad.prototype={
 size:function(w,h){this.r=Math.min(1.5,window.devicePixelRatio||1);this.W=w;this.H=h;[this.c,this.w].forEach(function(c){if(!c)return;c.width=Math.round(w*this.r);c.height=Math.round(h*this.r);c.style.width=w+'px';c.style.height=h+'px';c.getContext('2d').setTransform(this.r,0,0,this.r,0,0)},this);this.recent=[]},
 clear:function(){this.x.clearRect(0,0,this.W,this.H);this.recent=[];if(this.wx)this.wx.clearRect(0,0,this.W,this.H)},
 begin:function(x,y){this.p={x:x,y:y};this.pr=.12;this.flow=.8;this.dot(x,y)},
 width:function(){var n=NIBS[this.nib];return n.c?n.c[0]*this.mm:(n.a+n.f*this.pr)*this.mm},
 dot:function(x,y){var g=this.x,n=NIBS[this.nib];g.fillStyle=col(this.ink,.8);g.beginPath();if(n.c){this.quad(g,x,y,x+.5,y+.5)}else g.arc(x,y,this.width()/2,0,7);g.fill()},
 quad:function(g,x1,y1,x2,y2){var c=NIBS[this.nib].c,a=c[2]*Math.PI/180,ex=Math.cos(a)*c[0]*this.mm/2,ey=Math.sin(a)*c[0]*this.mm/2;g.moveTo(x1-ex,y1-ey);g.lineTo(x1+ex,y1+ey);g.lineTo(x2+ex,y2+ey);g.lineTo(x2-ex,y2-ey);g.closePath()},
 /* press 0..1 is what the hand asks for, the nib follows a little late */
 to:function(x,y,press,speed){var p=this.p;if(!p)return this.begin(x,y);var dx=x-p.x,dy=y-p.y,L=Math.hypot(dx,dy);if(L<.6)return;var n=NIBS[this.nib],g=this.x,st=Math.max(1,Math.ceil(L/2)),fl=Math.max(0,Math.min(1,1-(speed||.6)/2.2));
  for(var i=1;i<=st;i++){var a=(i-1)/st,b=i/st,x1=p.x+dx*a,y1=p.y+dy*a,x2=p.x+dx*b,y2=p.y+dy*b;this.pr+=(press-this.pr)*.13;this.flow+=((.35+.65*fl)-this.flow)*.05;
   var w;g.fillStyle=g.strokeStyle=col(this.ink,Math.max(0,Math.min(1,this.flow+(n.c?0:.1-this.pr*.25))));
   if(n.c){g.beginPath();this.quad(g,x1,y1,x2,y2);g.fill();g.lineWidth=n.c[1]*this.mm;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();w=n.c[0]*this.mm*.6}
   else{w=this.width();g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
   if(this.wx)this.recent.push([x1,y1,x2,y2,w,performance.now()])}
  this.p={x:x,y:y}},
 end:function(){this.p=null},
 /* fresh ink shines, then dries */
 wetFrame:function(now){if(!this.wx)return false;var g=this.wx,R=this.recent;if(!R.length){if(this.was){g.clearRect(0,0,this.W,this.H);this.was=false}return false}
  while(R.length&&now-R[0][5]>1500)R.shift();if(R.length>900)R.splice(0,R.length-900);g.clearRect(0,0,this.W,this.H);this.was=true;g.lineCap='round';
  for(var i=0;i<R.length;i++){var s=R[i],k=1-(now-s[5])/1500;if(k<=0)continue;g.strokeStyle='rgba(8,12,40,'+(.45*k)+')';g.lineWidth=s[4]*(1+.12*k);g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()}
  for(i=0;i<R.length;i+=1){s=R[i];k=1-(now-s[5])/1500;if(k<=0||s[4]<2.4)continue;g.strokeStyle='rgba(255,255,255,'+(.75*k*k)+')';g.lineWidth=Math.max(.7,s[4]*.2);var o=s[4]*.2;g.beginPath();g.moveTo(s[0]-o,s[1]-o);g.lineTo(s[2]-o,s[3]-o);g.stroke()}
  return true}
};
/* text to pen strokes, in px */
function measure(t){var w=0;for(var i=0;i<t.length;i++){var c=t[i];w+=c===' '?11:(GLYPH[c]?GLYPH[c][0]:0)}return w}
function smooth(s){var o=[],n=s.length;for(var i=0;i<n-1;i++){var a=s[Math.max(0,i-1)],b=s[i],c=s[i+1],d=s[Math.min(n-1,i+2)],q=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/2.4));for(var k=0;k<q;k++){var u=k/q,r=[0,1].map(function(j){return .5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u)});o.push(r)}}o.push(s[n-1]);return o}
function script(t,x,y,s,slant){slant=slant==null?.2:slant;var S=[],cx=0,last=null;for(var i=0;i<t.length;i++){var c=t[i];if(c===' '){cx+=11;last=null;continue}var G=GLYPH[c];if(!G)continue;G[1].forEach(function(st){var P=[];for(var j=0;j<st.length;j+=2)P.push([x+(cx+st[j]-st[j+1]*slant)*s,y+st[j+1]*s]);if(last&&Math.hypot(P[0][0]-last[last.length-1][0],P[0][1]-last[last.length-1][1])<2.6*s){P.shift();P.forEach(function(p){last.push(p)})}else{S.push(P);last=P}});cx+=G[0]}
 return S.map(smooth)}
/* plays strokes with a pad. move(x,y,down) tells where the pen is */
function Play(pad,strokes,speed,move,done){var i=0,j=0,from=null,t0=0,live=true,lastT=0,pos=null;
 this.stop=function(){live=false;pad.end()};
 this.step=function(now){if(!live)return false;if(!lastT){lastT=now}var dt=Math.min(40,now-lastT);lastT=now;var left=dt*speed;
  while(left>0){var s=strokes[i];if(!s){live=false;pad.end();done&&done();return false}
   if(j===0){if(!from){from=pos||[s[0][0]+60,s[0][1]+60];t0=0}var D=Math.hypot(s[0][0]-from[0],s[0][1]-from[1]),T=Math.min(420,70+D*.7);t0+=dt;var u=Math.min(1,t0/T),e=u*u*(3-2*u);if(u<1){move(from[0]+(s[0][0]-from[0])*e,from[1]+(s[0][1]-from[1])*e,Math.sin(u*Math.PI));return true}pad.begin(s[0][0],s[0][1]);pos=s[0];j=1;from=null;continue}
   var p=s[j],d=Math.hypot(p[0]-pos[0],p[1]-pos[1]),dir=d?(p[1]-pos[1])/d:0,v=(1.15-.55*Math.max(0,dir));
   if(d/v>left){var f=left*v/d;p=[pos[0]+(p[0]-pos[0])*f,pos[1]+(p[1]-pos[1])*f];left=0}else{left-=d/v;j++}
   pad.to(p[0],p[1],Math.pow(Math.max(0,dir),1.4),dir>0?.3:1.3);pos=p;
   if(j>=s.length){pad.end();i++;j=0;from=pos;t0=0}}
  if(pos)move(pos[0],pos[1],0);return true};
 this.all=function(){strokes.forEach(function(s){pad.begin(s[0][0],s[0][1]);for(var k=1;k<s.length;k++){var d=Math.hypot(s[k][0]-s[k-1][0],s[k][1]-s[k-1][1])||1,dir=(s[k][1]-s[k-1][1])/d;pad.to(s[k][0],s[k][1],Math.pow(Math.max(0,dir),1.4),dir>0?.3:1.3)}pad.end();pos=s[s.length-1]});pad.recent=[];live=false;return pos}}
window.Ink={Pad:Pad,script:script,measure:measure,smooth:smooth,Play:Play,NIBS:NIBS,INKS:INKS,col:col};
})();
