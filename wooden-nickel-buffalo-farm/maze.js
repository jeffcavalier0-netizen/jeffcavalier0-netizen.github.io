(()=>{var eh=0,ua=1,th=2;var ZA=1,ih=2,sA=3,Wi=0,Yt=1,oi=2,Dn=0,rA=1,fa=2,Qa=3,Ba=4,nh=5;var Sn=100,Ah=101,sh=102,rh=103,oh=104,ah=200,ch=201,hh=202,lh=203,Ca=204,wa=205,gh=206,dh=207,uh=208,fh=209,Qh=210,Bh=211,Ch=212,wh=213,ph=214,Xs=0,Js=1,Zs=2,Xn=3,qs=4,js=5,$s=6,er=7,pa=0,Eh=1,Mh=2,Fi=0,Ea=1,Ma=2,ma=3,qA=4,Da=5,Sa=6,Ia=7;var Ua=300,Oi=301,sn=302,jA=303,$A=304,tr=1e3,mi=1001,ir=1002,Et=1003,vr=1004;var xa=1005;var yt=1006,mh=1007;var In=1008;var ii=1009,Fa=1010,La=1011,oA=1012,Tr=1013,Qi=1014,ni=1015,Bi=1016,Rr=1017,br=1018,Un=1020,va=35902,Ta=35899,Ra=1021,ba=1022,Ci=1023,Si=1026,Li=1027,yr=1028,zr=1029,rn=1030,Pr=1031;var Yr=1033,es=33776,ts=33777,is=33778,ns=33779,Nr=35840,kr=35841,Hr=35842,_r=35843,Wr=36196,Or=37492,Gr=37496,Kr=37488,Vr=37489,As=37490,Xr=37491,Jr=37808,Zr=37809,qr=37810,jr=37811,$r=37812,eo=37813,to=37814,io=37815,no=37816,Ao=37817,so=37818,ro=37819,oo=37820,ao=37821,co=36492,ho=36494,lo=36495,go=36283,uo=36284,ss=36285,fo=36286;var MA=2300,nr=2301,Gs=2302,Aa=2303,sa=2400,ra=2401,oa=2402;var Dh=3200;var ya=0,Sh=1,wi="",Vt="srgb",mA="srgb-linear",DA="linear",at="srgb";var Ks=7680;var Ih=519,Uh=512,xh=513,Fh=514,za=515,Lh=516,vh=517,Pa=518,Ya=519,Th=35044;var Na="300 es",si=2e3,SA=2001;function Ol(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Gl={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gl.Float16Array=Float16Array);function Kl(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jn(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rh(){let n=Jn("canvas");return n.style.display="block",n}var Ec={},Zn=null;function ka(...n){let e="THREE."+n.shift();Zn?Zn("log",e,...n):console.log(e,...n)}function bh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=bh(n);let e="THREE."+n.shift();if(Zn)Zn("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=bh(n);let e="THREE."+n.shift();if(Zn)Zn("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Di(...n){let e=n.join(" ");e in Ec||(Ec[e]=!0,ke(...n))}function yh(n,e,t){return new Promise(function(i,A){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:A();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var zh={[Xs]:Xs,[Zs]:$s,[qs]:qs,[Xn]:js,[Js]:Js,[$s]:Zs,[er]:er,[js]:Xn},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let A=i[e];if(A!==void 0){let s=A.indexOf(t);s!==-1&&A.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let A=i.slice(0);for(let s=0,r=A.length;s<r;s++)A[s].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,Ar=180/Math.PI;function aA(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[i&255]+_t[i>>8&255]+_t[i>>16&255]+_t[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Vl(n,e){return(n%e+e)%e}function Ro(n,e,t){return(1-t)*n+t*e}function Qo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ha(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xl(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jl(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,A=e.elements;return this.x=A[0]*t+A[3]*i+A[6],this.y=A[1]*t+A[4]*i+A[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),A=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*A+e.x,this.y=s*A+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(e=0,t=0,i=0,A=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=A}static slerpFlat(e,t,i,A,s,r,o){let a=i[A+0],c=i[A+1],h=i[A+2],d=i[A+3],g=s[r+0],u=s[r+1],B=s[r+2],m=s[r+3];if(d!==m||a!==g||c!==u||h!==B){let l=a*g+c*u+h*B+d*m;l<0&&(g=-g,u=-u,B=-B,m=-m,l=-l);let Q=1-o;if(l<.9995){let w=Math.acos(l),S=Math.sin(w);Q=Math.sin(Q*w)/S,o=Math.sin(o*w)/S,a=a*Q+g*o,c=c*Q+u*o,h=h*Q+B*o,d=d*Q+m*o}else{a=a*Q+g*o,c=c*Q+u*o,h=h*Q+B*o,d=d*Q+m*o;let w=1/Math.sqrt(a*a+c*c+h*h+d*d);a*=w,c*=w,h*=w,d*=w}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,A,s,r){let o=i[A],a=i[A+1],c=i[A+2],h=i[A+3],d=s[r],g=s[r+1],u=s[r+2],B=s[r+3];return e[t]=o*B+h*d+a*u-c*g,e[t+1]=a*B+h*g+c*d-o*u,e[t+2]=c*B+h*u+o*g-a*d,e[t+3]=h*B-o*d-a*g-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,A){return this._x=e,this._y=t,this._z=i,this._w=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,A=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(i/2),h=o(A/2),d=o(s/2),g=a(i/2),u=a(A/2),B=a(s/2);switch(r){case"XYZ":this._x=g*h*d+c*u*B,this._y=c*u*d-g*h*B,this._z=c*h*B+g*u*d,this._w=c*h*d-g*u*B;break;case"YXZ":this._x=g*h*d+c*u*B,this._y=c*u*d-g*h*B,this._z=c*h*B-g*u*d,this._w=c*h*d+g*u*B;break;case"ZXY":this._x=g*h*d-c*u*B,this._y=c*u*d+g*h*B,this._z=c*h*B+g*u*d,this._w=c*h*d-g*u*B;break;case"ZYX":this._x=g*h*d-c*u*B,this._y=c*u*d+g*h*B,this._z=c*h*B-g*u*d,this._w=c*h*d+g*u*B;break;case"YZX":this._x=g*h*d+c*u*B,this._y=c*u*d+g*h*B,this._z=c*h*B-g*u*d,this._w=c*h*d-g*u*B;break;case"XZY":this._x=g*h*d-c*u*B,this._y=c*u*d-g*h*B,this._z=c*h*B+g*u*d,this._w=c*h*d+g*u*B;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,A=Math.sin(i);return this._x=e.x*A,this._y=e.y*A,this._z=e.z*A,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],A=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],d=t[10],g=i+o+d;if(g>0){let u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(h-a)*u,this._y=(s-c)*u,this._z=(r-A)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-a)/u,this._x=.25*u,this._y=(A+r)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(A+r)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(r-A)/u,this._x=(s+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let A=Math.min(1,t/i);return this.slerp(e,A),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,A=e._y,s=e._z,r=e._w,o=t._x,a=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+A*c-s*a,this._y=A*h+r*a+s*o-i*c,this._z=s*h+r*c+i*a-A*o,this._w=r*h-i*o-A*a-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,A=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,A=-A,s=-s,r=-r,o=-o);let a=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);a=Math.sin(a*c)/h,t=Math.sin(t*c)/h,this._x=this._x*a+i*t,this._y=this._y*a+A*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+A*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),A=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(A*Math.sin(e),A*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,A=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*A,this.y=s[1]*t+s[4]*i+s[7]*A,this.z=s[2]*t+s[5]*i+s[8]*A,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,A=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*A+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*A+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*A+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*A+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,A=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*A-o*i),h=2*(o*t-s*A),d=2*(s*i-r*t);return this.x=t+a*c+r*d-o*h,this.y=i+a*h+o*c-s*d,this.z=A+a*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,A=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*A,this.y=s[1]*t+s[5]*i+s[9]*A,this.z=s[2]*t+s[6]*i+s[10]*A,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,A=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=A*a-s*o,this.y=s*r-i*a,this.z=i*o-A*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,A=this.z-e.z;return t*t+i*i+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let A=Math.sin(t)*e;return this.x=A*Math.sin(i),this.y=Math.cos(t)*e,this.z=A*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),A=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=A,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new y,Mc=new fi,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,A,s,r,o,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,A,s,r,o,a,c)}set(e,t,i,A,s,r,o,a,c){let h=this.elements;return h[0]=e,h[1]=A,h[2]=o,h[3]=t,h[4]=s,h[5]=a,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,A=t.elements,s=this.elements,r=i[0],o=i[3],a=i[6],c=i[1],h=i[4],d=i[7],g=i[2],u=i[5],B=i[8],m=A[0],l=A[3],Q=A[6],w=A[1],S=A[4],M=A[7],x=A[2],D=A[5],f=A[8];return s[0]=r*m+o*w+a*x,s[3]=r*l+o*S+a*D,s[6]=r*Q+o*M+a*f,s[1]=c*m+h*w+d*x,s[4]=c*l+h*S+d*D,s[7]=c*Q+h*M+d*f,s[2]=g*m+u*w+B*x,s[5]=g*l+u*S+B*D,s[8]=g*Q+u*M+B*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],A=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*s*h+i*o*a+A*s*c-A*r*a}invert(){let e=this.elements,t=e[0],i=e[1],A=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8],d=h*r-o*c,g=o*a-h*s,u=c*s-r*a,B=t*d+i*g+A*u;if(B===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/B;return e[0]=d*m,e[1]=(A*c-h*i)*m,e[2]=(o*i-A*r)*m,e[3]=g*m,e[4]=(h*t-A*a)*m,e[5]=(A*s-o*t)*m,e[6]=u*m,e[7]=(i*a-c*t)*m,e[8]=(r*t-i*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,A,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(i*a,i*c,-i*(a*r+c*o)+r+e,-A*c,A*a,-A*(-c*r+a*o)+o+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let A=0;A<9;A++)if(t[A]!==i[A])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yo=new We,mc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zl(){let n={enabled:!0,workingColorSpace:mA,spaces:{},convert:function(A,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===at&&(A.r=Yi(A.r),A.g=Yi(A.g),A.b=Yi(A.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(A.applyMatrix3(this.spaces[s].toXYZ),A.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===at&&(A.r=Vn(A.r),A.g=Vn(A.g),A.b=Vn(A.b))),A},workingToColorSpace:function(A,s){return this.convert(A,this.workingColorSpace,s)},colorSpaceToWorking:function(A,s){return this.convert(A,s,this.workingColorSpace)},getPrimaries:function(A){return this.spaces[A].primaries},getTransfer:function(A){return A===wi?DA:this.spaces[A].transfer},getToneMappingMode:function(A){return this.spaces[A].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(A,s=this.workingColorSpace){return A.fromArray(this.spaces[s].luminanceCoefficients)},define:function(A){Object.assign(this.spaces,A)},_getMatrix:function(A,s,r){return A.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(A){return this.spaces[A].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(A=this.workingColorSpace){return this.spaces[A].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mA]:{primaries:e,whitePoint:i,transfer:DA,toXYZ:mc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:mc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var nt=Zl();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tn,sr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tn===void 0&&(Tn=Jn("canvas")),Tn.width=e.width,Tn.height=e.height;let A=Tn.getContext("2d");e instanceof ImageData?A.putImageData(e,0,0):A.drawImage(e,0,0,e.width,e.height),i=Tn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let A=i.getImageData(0,0,e.width,e.height),s=A.data;for(let r=0;r<s.length;r++)s[r]=Yi(s[r]/255)*255;return i.putImageData(A,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ql=0,qn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=aA(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},A=this.data;if(A!==null){let s;if(Array.isArray(A)){s=[];for(let r=0,o=A.length;r<o;r++)A[r].isDataTexture?s.push(zo(A[r].image)):s.push(zo(A[r]))}else s=zo(A);i.url=s}return t||(e.images[this.uuid]=i),i}};function zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var jl=0,Po=new y,zt=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,A=mi,s=yt,r=In,o=Ci,a=ii,c=n.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=aA(),this.name="",this.source=new qn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=A,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let A=this[t];if(A===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}A&&i&&A.isVector2&&i.isVector2||A&&i&&A.isVector3&&i.isVector3||A&&i&&A.isMatrix3&&i.isMatrix3?A.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ua)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ua;zt.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,A=1){this.x=e,this.y=t,this.z=i,this.w=A}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,A){return this.x=e,this.y=t,this.z=i,this.w=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,A=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*A+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*A+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*A+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*A+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,A,s,a=e.elements,c=a[0],h=a[4],d=a[8],g=a[1],u=a[5],B=a[9],m=a[2],l=a[6],Q=a[10];if(Math.abs(h-g)<.01&&Math.abs(d-m)<.01&&Math.abs(B-l)<.01){if(Math.abs(h+g)<.1&&Math.abs(d+m)<.1&&Math.abs(B+l)<.1&&Math.abs(c+u+Q-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(u+1)/2,x=(Q+1)/2,D=(h+g)/4,f=(d+m)/4,E=(B+l)/4;return S>M&&S>x?S<.01?(i=0,A=.707106781,s=.707106781):(i=Math.sqrt(S),A=D/i,s=f/i):M>x?M<.01?(i=.707106781,A=0,s=.707106781):(A=Math.sqrt(M),i=D/A,s=E/A):x<.01?(i=.707106781,A=.707106781,s=0):(s=Math.sqrt(x),i=f/s,A=E/s),this.set(i,A,s,t),this}let w=Math.sqrt((l-B)*(l-B)+(d-m)*(d-m)+(g-h)*(g-h));return Math.abs(w)<.001&&(w=1),this.x=(l-B)/w,this.y=(d-m)/w,this.z=(g-h)/w,this.w=Math.acos((c+u+Q-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let A=i.count;for(let s=0;s<A;s++)this.textures[s]=new zt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;a.width=e,a.height=t,a.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=a.depth>1)}let A=this._depthTexture;this.textures.length===0&&A!==null&&A.renderTarget===this&&(A.image.width=e,A.image.height=t,A.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let A=Object.assign({},e.textures[t].image);this.textures[t].source=new qn(A)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends rr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},IA=class extends zt{constructor(e=null,t=1,i=1,A=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:A},this.magFilter=Et,this.minFilter=Et,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends zt{constructor(e=null,t=1,i=1,A=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:A},this.magFilter=Et,this.minFilter=Et,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,A,s,r,o,a,c,h,d,g,u,B,m,l){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,A,s,r,o,a,c,h,d,g,u,B,m,l)}set(e,t,i,A,s,r,o,a,c,h,d,g,u,B,m,l){let Q=this.elements;return Q[0]=e,Q[4]=t,Q[8]=i,Q[12]=A,Q[1]=s,Q[5]=r,Q[9]=o,Q[13]=a,Q[2]=c,Q[6]=h,Q[10]=d,Q[14]=g,Q[3]=u,Q[7]=B,Q[11]=m,Q[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,A=1/Rn.setFromMatrixColumn(e,0).length(),s=1/Rn.setFromMatrixColumn(e,1).length(),r=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*A,t[1]=i[1]*A,t[2]=i[2]*A,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,A=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),a=Math.cos(A),c=Math.sin(A),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let g=r*h,u=r*d,B=o*h,m=o*d;t[0]=a*h,t[4]=-a*d,t[8]=c,t[1]=u+B*c,t[5]=g-m*c,t[9]=-o*a,t[2]=m-g*c,t[6]=B+u*c,t[10]=r*a}else if(e.order==="YXZ"){let g=a*h,u=a*d,B=c*h,m=c*d;t[0]=g+m*o,t[4]=B*o-u,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=u*o-B,t[6]=m+g*o,t[10]=r*a}else if(e.order==="ZXY"){let g=a*h,u=a*d,B=c*h,m=c*d;t[0]=g-m*o,t[4]=-r*d,t[8]=B+u*o,t[1]=u+B*o,t[5]=r*h,t[9]=m-g*o,t[2]=-r*c,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let g=r*h,u=r*d,B=o*h,m=o*d;t[0]=a*h,t[4]=B*c-u,t[8]=g*c+m,t[1]=a*d,t[5]=m*c+g,t[9]=u*c-B,t[2]=-c,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let g=r*a,u=r*c,B=o*a,m=o*c;t[0]=a*h,t[4]=m-g*d,t[8]=B*d+u,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+B,t[10]=g-m*d}else if(e.order==="XZY"){let g=r*a,u=r*c,B=o*a,m=o*c;t[0]=a*h,t[4]=-d,t[8]=c*h,t[1]=g*d+m,t[5]=r*h,t[9]=u*d-B,t[2]=B*d-u,t[6]=o*h,t[10]=m*d+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($l,e,eg)}lookAt(e,t,i){let A=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Xi.crossVectors(i,qt),Xi.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Xi.crossVectors(i,qt)),Xi.normalize(),Bs.crossVectors(qt,Xi),A[0]=Xi.x,A[4]=Bs.x,A[8]=qt.x,A[1]=Xi.y,A[5]=Bs.y,A[9]=qt.y,A[2]=Xi.z,A[6]=Bs.z,A[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,A=t.elements,s=this.elements,r=i[0],o=i[4],a=i[8],c=i[12],h=i[1],d=i[5],g=i[9],u=i[13],B=i[2],m=i[6],l=i[10],Q=i[14],w=i[3],S=i[7],M=i[11],x=i[15],D=A[0],f=A[4],E=A[8],L=A[12],U=A[1],v=A[5],N=A[9],b=A[13],H=A[2],O=A[6],P=A[10],Y=A[14],V=A[3],G=A[7],q=A[11],ce=A[15];return s[0]=r*D+o*U+a*H+c*V,s[4]=r*f+o*v+a*O+c*G,s[8]=r*E+o*N+a*P+c*q,s[12]=r*L+o*b+a*Y+c*ce,s[1]=h*D+d*U+g*H+u*V,s[5]=h*f+d*v+g*O+u*G,s[9]=h*E+d*N+g*P+u*q,s[13]=h*L+d*b+g*Y+u*ce,s[2]=B*D+m*U+l*H+Q*V,s[6]=B*f+m*v+l*O+Q*G,s[10]=B*E+m*N+l*P+Q*q,s[14]=B*L+m*b+l*Y+Q*ce,s[3]=w*D+S*U+M*H+x*V,s[7]=w*f+S*v+M*O+x*G,s[11]=w*E+S*N+M*P+x*q,s[15]=w*L+S*b+M*Y+x*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],A=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],h=e[2],d=e[6],g=e[10],u=e[14],B=e[3],m=e[7],l=e[11],Q=e[15],w=a*u-c*g,S=o*u-c*d,M=o*g-a*d,x=r*u-c*h,D=r*g-a*h,f=r*d-o*h;return t*(m*w-l*S+Q*M)-i*(B*w-l*x+Q*D)+A*(B*S-m*x+Q*f)-s*(B*M-m*D+l*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],A=e[8],s=e[1],r=e[5],o=e[9],a=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(s*h-o*a)+A*(s*c-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let A=this.elements;return e.isVector3?(A[12]=e.x,A[13]=e.y,A[14]=e.z):(A[12]=e,A[13]=t,A[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],A=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],h=e[8],d=e[9],g=e[10],u=e[11],B=e[12],m=e[13],l=e[14],Q=e[15],w=t*o-i*r,S=t*a-A*r,M=t*c-s*r,x=i*a-A*o,D=i*c-s*o,f=A*c-s*a,E=h*m-d*B,L=h*l-g*B,U=h*Q-u*B,v=d*l-g*m,N=d*Q-u*m,b=g*Q-u*l,H=w*b-S*N+M*v+x*U-D*L+f*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/H;return e[0]=(o*b-a*N+c*v)*O,e[1]=(A*N-i*b-s*v)*O,e[2]=(m*f-l*D+Q*x)*O,e[3]=(g*D-d*f-u*x)*O,e[4]=(a*U-r*b-c*L)*O,e[5]=(t*b-A*U+s*L)*O,e[6]=(l*M-B*f-Q*S)*O,e[7]=(h*f-g*M+u*S)*O,e[8]=(r*N-o*U+c*E)*O,e[9]=(i*U-t*N-s*E)*O,e[10]=(B*D-m*M+Q*w)*O,e[11]=(d*M-h*D-u*w)*O,e[12]=(o*L-r*v-a*E)*O,e[13]=(t*v-i*L+A*E)*O,e[14]=(m*S-B*x-l*w)*O,e[15]=(h*x-d*S+g*w)*O,this}scale(e){let t=this.elements,i=e.x,A=e.y,s=e.z;return t[0]*=i,t[4]*=A,t[8]*=s,t[1]*=i,t[5]*=A,t[9]*=s,t[2]*=i,t[6]*=A,t[10]*=s,t[3]*=i,t[7]*=A,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],A=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,A))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),A=Math.sin(t),s=1-i,r=e.x,o=e.y,a=e.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-A*a,c*a+A*o,0,c*o+A*a,h*o+i,h*a-A*r,0,c*a-A*o,h*a+A*r,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,A,s,r){return this.set(1,i,s,0,e,1,r,0,t,A,1,0,0,0,0,1),this}compose(e,t,i){let A=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,c=s+s,h=r+r,d=o+o,g=s*c,u=s*h,B=s*d,m=r*h,l=r*d,Q=o*d,w=a*c,S=a*h,M=a*d,x=i.x,D=i.y,f=i.z;return A[0]=(1-(m+Q))*x,A[1]=(u+M)*x,A[2]=(B-S)*x,A[3]=0,A[4]=(u-M)*D,A[5]=(1-(g+Q))*D,A[6]=(l+w)*D,A[7]=0,A[8]=(B+S)*f,A[9]=(l-w)*f,A[10]=(1-(g+m))*f,A[11]=0,A[12]=e.x,A[13]=e.y,A[14]=e.z,A[15]=1,this}decompose(e,t,i){let A=this.elements;e.x=A[12],e.y=A[13],e.z=A[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=Rn.set(A[0],A[1],A[2]).length(),o=Rn.set(A[4],A[5],A[6]).length(),a=Rn.set(A[8],A[9],A[10]).length();s<0&&(r=-r),hi.copy(this);let c=1/r,h=1/o,d=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,A,s,r,o=si,a=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-A),g=(t+e)/(t-e),u=(i+A)/(i-A),B,m;if(a)B=s/(r-s),m=r*s/(r-s);else if(o===si)B=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===SA)B=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=B,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,A,s,r,o=si,a=!1){let c=this.elements,h=2/(t-e),d=2/(i-A),g=-(t+e)/(t-e),u=-(i+A)/(i-A),B,m;if(a)B=1/(r-s),m=r/(r-s);else if(o===si)B=-2/(r-s),m=-(r+s)/(r-s);else if(o===SA)B=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=B,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let A=0;A<16;A++)if(t[A]!==i[A])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rn=new y,hi=new gt,$l=new y(0,0,0),eg=new y(1,1,1),Xi=new y,Bs=new y,qt=new y,Sc=new gt,Ic=new fi,Ni=class n{constructor(e=0,t=0,i=0,A=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=A}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,A=this._order){return this._x=e,this._y=t,this._z=i,this._order=A,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let A=e.elements,s=A[0],r=A[4],o=A[8],a=A[1],c=A[5],h=A[9],d=A[2],g=A[6],u=A[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var UA=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,Uc=new y,bn=new fi,Ri=new gt,Cs=new y,dA=new y,ig=new y,ng=new fi,xc=new y(1,0,0),Fc=new y(0,1,0),Lc=new y(0,0,1),vc={type:"added"},Ag={type:"removed"},yn={type:"childadded",child:null},Yo={type:"childremoved",child:null},No=!0,ko=!0,ri=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=aA(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new y,t=new Ni,i=new fi,A=new y(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:A},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=No,this.matrixWorldAutoUpdate=ko,this.matrixWorldNeedsUpdate=!1,this.layers=new UA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.multiply(bn),this}rotateOnWorldAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.premultiply(bn),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Lc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cs.copy(e):Cs.set(e,t,i);let A=this.parent;this.updateWorldMatrix(!0,!1),dA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(dA,Cs,this.up):Ri.lookAt(Cs,dA,this.up),this.quaternion.setFromRotationMatrix(Ri),A&&(Ri.extractRotation(A.matrixWorld),bn.setFromRotationMatrix(Ri),this.quaternion.premultiply(bn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),yn.child=e,this.dispatchEvent(yn),yn.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),yn.child=e,this.dispatchEvent(yn),yn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,A=this.children.length;i<A;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let A=this.children;for(let s=0,r=A.length;s<r;s++)A[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dA,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dA,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,A=t.length;i<A;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,A=t.length;i<A;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,A=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*A,s[13]+=i-s[1]*t-s[5]*i-s[9]*A,s[14]+=A-s[2]*t-s[6]*i-s[10]*A}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,A=t.length;i<A;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let A={};A.uuid=this.uuid,A.type=this.type,A.name=this.name,A.castShadow=this.castShadow,A.receiveShadow=this.receiveShadow,A.visible=this.visible,A.frustumCulled=this.frustumCulled,A.renderOrder=this.renderOrder,A.static=this.static,A.matrixAutoUpdate=this.matrixAutoUpdate,A.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(A.userData=this.userData),A.layers=this.layers.mask,A.matrix=this.matrix.toArray(),A.up=this.up.toArray(),this.pivot!==null&&(A.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(A.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(A.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(A.count=this.count),this.isInstancedMesh&&(A.type="InstancedMesh",A.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(A.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(A.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(A.type="BatchedMesh",A.perObjectFrustumCulled=this.perObjectFrustumCulled,A.sortObjects=this.sortObjects,A.drawRanges=this._drawRanges,A.reservedRanges=this._reservedRanges,A.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),A.instanceInfo=this._instanceInfo.map(o=>({...o})),A.availableInstanceIds=this._availableInstanceIds.slice(),A.availableGeometryIds=this._availableGeometryIds.slice(),A.nextIndexStart=this._nextIndexStart,A.nextVertexStart=this._nextVertexStart,A.geometryCount=this._geometryCount,A.maxInstanceCount=this._maxInstanceCount,A.maxVertexCount=this._maxVertexCount,A.maxIndexCount=this._maxIndexCount,A.geometryInitialized=this._geometryInitialized,A.matricesTexture=this._matricesTexture.toJSON(e),A.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(A.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(A.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(A.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?A.background=this.background.toJSON():this.background.isTexture&&(A.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(A.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){A.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let d=a[c];s(e.shapes,d)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(A.bindMode=this.bindMode,A.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),A.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));A.material=o}else A.material=s(e.materials,this.material);if(this.children.length>0){A.children=[];for(let o=0;o<this.children.length;o++)A.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){A.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];A.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),g=r(e.skeletons),u=r(e.animations),B=r(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),g.length>0&&(i.skeletons=g),u.length>0&&(i.animations=u),B.length>0&&(i.nodes=B)}return i.object=A,i;function r(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let A=e.children[i];this.add(A.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ko=e}};ri.DEFAULT_UP=new y(0,1,0);var Jt=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let A=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let m of e.hand.values()){let l=t.getJointPose(m,i),Q=this._getHandJoint(c,m);l!==null&&(Q.matrix.fromArray(l.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldNeedsUpdate=!0,Q.jointRadius=l.radius),Q.visible=l!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],g=h.position.distanceTo(d.position),u=.02,B=.005;c.inputState.pinching&&g>u+B?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=u-B&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(A=t.getPose(e.targetRaySpace,i),A===null&&s!==null&&(A=s),A!==null&&(o.matrix.fromArray(A.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,A.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(A.linearVelocity)):o.hasLinearVelocity=!1,A.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(A.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=A!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},gn={h:0,s:0,l:0};function Ho(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let A=e;A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,A=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,A),this}setHSL(e,t,i,A=nt.workingColorSpace){if(e=Vl(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Ho(r,s,e+1/3),this.g=Ho(r,s,e),this.b=Ho(r,s,e-1/3)}return nt.colorSpaceToWorking(this,A),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let A;if(A=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=A[1],o=A[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(A=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=A[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Ph[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return nt.workingToColorSpace(Wt.copy(this),e),Math.round(et(Wt.r*255,0,255))*65536+Math.round(et(Wt.g*255,0,255))*256+Math.round(et(Wt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,A=Wt.g,s=Wt.b,r=Math.max(i,A,s),o=Math.min(i,A,s),a,c,h=(o+r)/2;if(o===r)a=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:a=(A-s)/d+(A<s?6:0);break;case A:a=(s-i)/d+2;break;case s:a=(i-A)/d+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Vt){nt.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,A=Wt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${A.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(A*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(gn),li.s===0&&(li.h=gn.h),gn.s===0&&(gn.h=li.h);let i=Ro(li.h,gn.h,t),A=Ro(li.s,gn.s,t),s=Ro(li.l,gn.l,t);return this.setHSL(i,A,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,A=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*A,this.g=s[1]*t+s[4]*i+s[7]*A,this.b=s[2]*t+s[5]*i+s[8]*A,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Pe;Pe.NAMES=Ph;var xA=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new y,bi=new y,_o=new y,yi=new y,zn=new y,Pn=new y,Tc=new y,Wo=new y,Oo=new y,Go=new y,Ko=new Qt,Vo=new Qt,Xo=new Qt,FA=class n{constructor(e=new y,t=new y,i=new y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,A){A.subVectors(i,t),gi.subVectors(e,t),A.cross(gi);let s=A.lengthSq();return s>0?A.multiplyScalar(1/Math.sqrt(s)):A.set(0,0,0)}static getBarycoord(e,t,i,A,s){gi.subVectors(A,t),bi.subVectors(i,t),_o.subVectors(e,t);let r=gi.dot(gi),o=gi.dot(bi),a=gi.dot(_o),c=bi.dot(bi),h=bi.dot(_o),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;let g=1/d,u=(c*a-o*h)*g,B=(r*h-o*a)*g;return s.set(1-u-B,B,u)}static containsPoint(e,t,i,A){return this.getBarycoord(e,t,i,A,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,A,s,r,o,a){return this.getBarycoord(e,t,i,A,yi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,yi.x),a.addScaledVector(r,yi.y),a.addScaledVector(o,yi.z),a)}static getInterpolatedAttribute(e,t,i,A,s,r){return Ko.setScalar(0),Vo.setScalar(0),Xo.setScalar(0),Ko.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Xo.fromBufferAttribute(e,A),r.setScalar(0),r.addScaledVector(Ko,s.x),r.addScaledVector(Vo,s.y),r.addScaledVector(Xo,s.z),r}static isFrontFacing(e,t,i,A){return gi.subVectors(i,t),bi.subVectors(e,t),gi.cross(bi).dot(A)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,A){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[A]),this}setFromAttributeAndIndices(e,t,i,A){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,A),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),gi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,A,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,A,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,A=this.b,s=this.c,r,o;zn.subVectors(A,i),Pn.subVectors(s,i),Wo.subVectors(e,i);let a=zn.dot(Wo),c=Pn.dot(Wo);if(a<=0&&c<=0)return t.copy(i);Oo.subVectors(e,A);let h=zn.dot(Oo),d=Pn.dot(Oo);if(h>=0&&d<=h)return t.copy(A);let g=a*d-h*c;if(g<=0&&a>=0&&h<=0&&a-h>0)return r=a/(a-h),t.copy(i).addScaledVector(zn,r);Go.subVectors(e,s);let u=zn.dot(Go),B=Pn.dot(Go);if(B>=0&&u<=B)return t.copy(s);let m=u*c-a*B;if(m<=0&&c>=0&&B<=0)return o=c/(c-B),t.copy(i).addScaledVector(Pn,o);let l=h*B-u*d;if(l<=0&&d-h>=0&&u-B>=0)return Tc.subVectors(s,A),o=(d-h)/(d-h+(u-B)),t.copy(A).addScaledVector(Tc,o);let Q=1/(l+m+g);return r=m*Q,o=g*Q,t.copy(i).addScaledVector(zn,r).addScaledVector(Pn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,di):di.fromBufferAttribute(s,r),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let A=e.children;for(let s=0,r=A.length;s<r;s++)this.expandByObject(A[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(uA),ps.subVectors(this.max,uA),Yn.subVectors(e.a,uA),Nn.subVectors(e.b,uA),kn.subVectors(e.c,uA),!Jo(rg,Yn,Nn,kn,ps)))return!1;Ji.subVectors(Nn,Yn),Zi.subVectors(kn,Nn),dn.subVectors(Yn,kn);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-dn.z,dn.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,dn.z,0,-dn.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-dn.y,dn.x,0];return Jo(t,Yn,Nn,kn,ps)?(Es.crossVectors(Ji,Zi),t=[Es.x,Es.y,Es.z],Jo(t,Yn,Nn,kn,ps)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new y,new y,new y,new y,new y,new y,new y,new y],di=new y,ws=new Ui,Yn=new y,Nn=new y,kn=new y,Ji=new y,Zi=new y,dn=new y,uA=new y,ps=new y,Es=new y,un=new y,rg=[1,0,0,0,1,0,0,0,1];function Jo(n,e,t,i,A){for(let s=0,r=n.length-3;s<=r;s+=3){un.fromArray(n,s);let o=A.x*Math.abs(un.x)+A.y*Math.abs(un.y)+A.z*Math.abs(un.z),a=e.dot(un),c=t.dot(un),h=i.dot(un);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>o)return!1}return!0}var Ut=new y,Ms=new ae,og=0,bt=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Ha(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let A=0,s=this.itemSize;A<s;A++)this.array[e+A]=t.array[i+A];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,A){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),A=this._normalize(A)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=A,this}setXYZW(e,t,i,A,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),A=this._normalize(A),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=A,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jl(e,this.array)}};var LA=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vA=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ag=new Ui,fA=new y,Zo=new y,xi=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ag.setFromPoints(e).getCenter(i);let A=0;for(let s=0,r=e.length;s<r;s++)A=Math.max(A,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(A),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fA.subVectors(e,this.center);let t=fA.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),A=(i-this.radius)*.5;this.center.addScaledVector(fA,A/i),this.radius+=A}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fA.copy(e.center).add(Zo)),this.expandByPoint(fA.copy(e.center).sub(Zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cg=0,Ai=new gt,qo=new ri,Hn=new y,jt=new Ui,QA=new Ui,Ei=new y,ms=new y,Ds=new y,Rt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=aA(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ol(e)?vA:LA)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let A=this.attributes.tangent;return A!==void 0&&(A.transformDirection(e),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let A=0,s=e.length;A<s;A++){let r=e[A];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let A=0;A<i;A++){let s=e[A];t.setXYZ(A,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,A=t.length;i<A;i++){let s=t[i];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(ms.addVectors(this.boundingBox.min,jt.min),Ds.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(ms),this.boundingBox.expandByPoint(Ds)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(e){let i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];QA.setFromBufferAttribute(o),this.morphTargetsRelative?(ms.addVectors(jt.min,QA.min),Ds.addVectors(jt.max,QA.max),jt.expandByPoint(ms),jt.expandByPoint(Ds)):(jt.expandByPoint(QA.min),jt.expandByPoint(QA.max))}jt.getCenter(i);let A=0;for(let s=0,r=e.count;s<r;s++)Ei.fromBufferAttribute(e,s),A=Math.max(A,i.distanceToSquared(Ei));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),a&&(Hn.fromBufferAttribute(e,c),Ei.add(Hn)),A=Math.max(A,i.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(A),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,A=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],a=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new y,a[L]=new y;let h=new y,d=new y,g=new y,u=new ae,B=new ae,m=new ae,l=new y,Q=new y;function w(L,U,v){c[L]=c[U]=c[v]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,U),g.fromBufferAttribute(i,v),u.fromBufferAttribute(s,L),B.fromBufferAttribute(s,U),m.fromBufferAttribute(s,v),d.sub(h),g.sub(h),B.sub(u),m.sub(u);let N=1/(B.x*m.y-m.x*B.y);isFinite(N)&&(l.copy(d).multiplyScalar(m.y).addScaledVector(g,-B.y).multiplyScalar(N),Q.copy(g).multiplyScalar(B.x).addScaledVector(d,-m.x).multiplyScalar(N),o[L].add(l),o[U].add(l),o[v].add(l),a[L].add(Q),a[U].add(Q),a[v].add(Q))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,U=S.length;L<U;++L){let v=S[L],N=v.start,b=v.count;for(let H=N,O=Math.min(e.count,N+b);H<O;H+=3)w(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new y,x=new y,D=new y,f=new y;function E(L){D.fromBufferAttribute(A,L),f.copy(D);let U=o[L];M.copy(U),M.sub(D.multiplyScalar(D.dot(U))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),x.crossVectors(f,U);let N=x.dot(a[L])<0?-1:1;r.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,U=i.count;L<U;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,u=i.count;g<u;g++)i.setXYZ(g,0,0,0);let A=new y,s=new y,r=new y,o=new y,a=new y,c=new y,h=new y,d=new y;if(e)for(let g=0,u=e.count;g<u;g+=3){let B=e.getX(g+0),m=e.getX(g+1),l=e.getX(g+2);A.fromBufferAttribute(t,B),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,l),h.subVectors(r,s),d.subVectors(A,s),h.cross(d),o.fromBufferAttribute(i,B),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,l),o.add(h),a.add(h),c.add(h),i.setXYZ(B,o.x,o.y,o.z),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(l,c.x,c.y,c.z)}else for(let g=0,u=t.count;g<u;g+=3)A.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),r.fromBufferAttribute(t,g+2),h.subVectors(r,s),d.subVectors(A,s),h.cross(d),i.setXYZ(g+0,h.x,h.y,h.z),i.setXYZ(g+1,h.x,h.y,h.z),i.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,a){let c=o.array,h=o.itemSize,d=o.normalized,g=new c.constructor(a.length*h),u=0,B=0;for(let m=0,l=a.length;m<l;m++){o.isInterleavedBufferAttribute?u=a[m]*o.data.stride+o.offset:u=a[m]*h;for(let Q=0;Q<h;Q++)g[B++]=c[u++]}return new bt(g,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,A=this.attributes;for(let o in A){let a=A[o],c=e(a,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let g=c[h],u=e(g,i);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let A={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let d=0,g=c.length;d<g;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(A[a]=h,s=!0)}s&&(e.data.morphAttributes=A,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let A=e.attributes;for(let c in A){let h=A[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let g=0,u=d.length;g<u;g++)h.push(d[g].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jo=new y,hg=new y,lg=new We,ui=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,A){return this.normal.set(e,t,i),this.constant=A,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let A=jo.subVectors(i,t).cross(hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(A,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let A=e.delta(jo),s=this.normal.dot(A);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(A,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lg.getNormalMatrix(e),A=this.coplanarPoint(jo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-A.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gg=0,Cn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=aA(),this.name="",this.type="Material",this.blending=rA,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=wa,this.blendEquation=Sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let A=this[t];if(A===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}A&&A.isColor?A.set(i):A&&A.isVector2&&i&&i.isVector2||A&&A.isEuler&&i&&i.isEuler||A&&A.isVector3&&i&&i.isVector3?A.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function A(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=A(e.textures),r=A(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let A=t.length;i=new Array(A);for(let s=0;s!==A;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new y,$o=new y,Ss=new y,Is=new y,ar=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,A){$o.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Is.copy(this.origin).sub($o);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ss),o=Is.dot(this.direction),a=-Is.dot(Ss),c=Is.lengthSq(),h=Math.abs(1-r*r),d,g,u,B;if(h>0)if(d=r*a-o,g=r*o-a,B=s*h,d>=0)if(g>=-B)if(g<=B){let m=1/h;d*=m,g*=m,u=d*(d+r*g+2*o)+g*(r*d+g+2*a)+c}else g=s,d=Math.max(0,-(r*g+o)),u=-d*d+g*(g+2*a)+c;else g=-s,d=Math.max(0,-(r*g+o)),u=-d*d+g*(g+2*a)+c;else g<=-B?(d=Math.max(0,-(-r*s+o)),g=d>0?-s:Math.min(Math.max(-s,-a),s),u=-d*d+g*(g+2*a)+c):g<=B?(d=0,g=Math.min(Math.max(-s,-a),s),u=g*(g+2*a)+c):(d=Math.max(0,-(r*s+o)),g=d>0?s:Math.min(Math.max(-s,-a),s),u=-d*d+g*(g+2*a)+c);else g=r>0?-s:s,d=Math.max(0,-(r*g+o)),u=-d*d+g*(g+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),A&&A.copy($o).addScaledVector(Ss,g),u}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),A=Pi.dot(Pi)-i*i,s=e.radius*e.radius;if(A>s)return null;let r=Math.sqrt(s-A),o=i-r,a=i+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,A,s,r,o,a,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,g=this.origin;return c>=0?(i=(e.min.x-g.x)*c,A=(e.max.x-g.x)*c):(i=(e.max.x-g.x)*c,A=(e.min.x-g.x)*c),h>=0?(s=(e.min.y-g.y)*h,r=(e.max.y-g.y)*h):(s=(e.max.y-g.y)*h,r=(e.min.y-g.y)*h),i>r||s>A||((s>i||isNaN(i))&&(i=s),(r<A||isNaN(A))&&(A=r),d>=0?(o=(e.min.z-g.z)*d,a=(e.max.z-g.z)*d):(o=(e.max.z-g.z)*d,a=(e.min.z-g.z)*d),i>a||o>A)||((o>i||i!==i)&&(i=o),(a<A||A!==A)&&(A=a),A<0)?null:this.at(i>=0?i:A,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,A,s){let r=this.origin,o=this.direction,a=o.x,c=o.y,h=o.z,d=e.x-r.x,g=e.y-r.y,u=e.z-r.z,B=t.x-r.x,m=t.y-r.y,l=t.z-r.z,Q=i.x-r.x,w=i.y-r.y,S=i.z-r.z,M=Math.abs(a),x=Math.abs(c),D=Math.abs(h),f,E,L,U,v,N,b,H,O,P,Y,V;if(M>=x&&M>=D?(L=a,N=d,O=B,V=Q,a>=0?(f=c,E=h,U=g,v=u,b=m,H=l,P=w,Y=S):(f=h,E=c,U=u,v=g,b=l,H=m,P=S,Y=w)):x>=D?(L=c,N=g,O=m,V=w,c>=0?(f=h,E=a,U=u,v=d,b=l,H=B,P=S,Y=Q):(f=a,E=h,U=d,v=u,b=B,H=l,P=Q,Y=S)):(L=h,N=u,O=l,V=S,h>=0?(f=a,E=c,U=d,v=g,b=B,H=m,P=Q,Y=w):(f=c,E=a,U=g,v=d,b=m,H=B,P=w,Y=Q)),L===0)return null;let G=f/L,q=E/L,ce=1/L,k=U-G*N,ie=v-q*N,z=b-G*O,j=H-q*O,ne=P-G*V,he=Y-q*V,oe=ne*j-he*z,Se=k*he-ie*ne,Oe=z*ie-j*k;if(A){if(oe<0||Se<0||Oe<0)return null}else if((oe<0||Se<0||Oe<0)&&(oe>0||Se>0||Oe>0))return null;let Fe=oe+Se+Oe;if(Fe===0)return null;let Ge=ce*(oe*N+Se*O+Oe*V);return(Fe>0?Ge<0:Ge>0)?null:this.at(Ge/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rc=new gt,fn=new ar,Us=new xi,bc=new y,xs=new y,Fs=new y,Ls=new y,yc=new y,zc=new y,Pc=new y,vs=new ae,Ts=new ae,Rs=new ae,ea=new Qt,bs=new Qt,Yc=new y,ys=new y,Dt=class extends ri{constructor(e=new Rt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let A=t[i[0]];if(A!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=A.length;s<r;s++){let o=A[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let A=this.geometry,s=A.attributes[e],r=A.morphAttributes[e],o=A.morphTargetsRelative;i.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bs.setScalar(0);for(let c=0,h=r.length;c<h;c++){let d=a[c];d!==0&&(ea.fromBufferAttribute(r[c],t),o?bs.addScaledVector(ea,d):bs.addScaledVector(ea.sub(i),d))}i.add(bs)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,A=this.material,s=this.matrixWorld;A!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(s),fn.copy(e.ray).recast(e.near),!(Us.containsPoint(fn.origin)===!1&&(fn.intersectSphere(Us,bc)===null||fn.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Rc.copy(s).invert(),fn.copy(e.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,i){let A,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,g=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let B=0,m=g.length;B<m;B++){let l=g[B],Q=r[l.materialIndex],w=Math.max(l.start,u.start),S=Math.min(o.count,Math.min(l.start+l.count,u.start+u.count));for(let M=w,x=S;M<x;M+=3){let D=o.getX(M),f=o.getX(M+1),E=o.getX(M+2);A=zs(this,Q,e,i,c,h,d,D,f,E),A&&(A.faceIndex=Math.floor(M/3),A.face.materialIndex=l.materialIndex,t.push(A))}}else{let B=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let l=B,Q=m;l<Q;l+=3){let w=o.getX(l),S=o.getX(l+1),M=o.getX(l+2);A=zs(this,r,e,i,c,h,d,w,S,M),A&&(A.faceIndex=Math.floor(l/3),t.push(A))}}else if(a!==void 0)if(Array.isArray(r))for(let B=0,m=g.length;B<m;B++){let l=g[B],Q=r[l.materialIndex],w=Math.max(l.start,u.start),S=Math.min(a.count,Math.min(l.start+l.count,u.start+u.count));for(let M=w,x=S;M<x;M+=3){let D=M,f=M+1,E=M+2;A=zs(this,Q,e,i,c,h,d,D,f,E),A&&(A.faceIndex=Math.floor(M/3),A.face.materialIndex=l.materialIndex,t.push(A))}}else{let B=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let l=B,Q=m;l<Q;l+=3){let w=l,S=l+1,M=l+2;A=zs(this,r,e,i,c,h,d,w,S,M),A&&(A.faceIndex=Math.floor(l/3),t.push(A))}}}};function dg(n,e,t,i,A,s,r,o){let a;if(e.side===Yt?a=i.intersectTriangle(r,s,A,!0,o):a=i.intersectTriangle(A,s,r,e.side===Wi,o),a===null)return null;ys.copy(o),ys.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ys);return c<t.near||c>t.far?null:{distance:c,point:ys.clone(),object:n}}function zs(n,e,t,i,A,s,r,o,a,c){n.getVertexAttribute("position",o,xs),n.getVertexAttribute("position",a,Fs),n.getVertexAttribute("position",c,Ls);let h=dg(n,e,t,i,xs,Fs,Ls,Yc);if(h){let d=new y;FA.getBarycoord(Yc,xs,Fs,Ls,d),A&&(n.getVertexAttribute("uv",o,vs),n.getVertexAttribute("uv",a,Ts),n.getVertexAttribute("uv",c,Rs),h.uv=new ae().addScaledVector(vs,d.x).addScaledVector(Ts,d.y).addScaledVector(Rs,d.z)),s&&(n.getVertexAttribute("uv1",o,vs),n.getVertexAttribute("uv1",a,Ts),n.getVertexAttribute("uv1",c,Rs),h.uv1=new ae().addScaledVector(vs,d.x).addScaledVector(Ts,d.y).addScaledVector(Rs,d.z)),r&&(n.getVertexAttribute("normal",o,yc),n.getVertexAttribute("normal",a,zc),n.getVertexAttribute("normal",c,Pc),h.normal=new y().addScaledVector(yc,d.x).addScaledVector(zc,d.y).addScaledVector(Pc,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let g={a:o,b:a,c,normal:new y,materialIndex:0};FA.getNormal(xs,Fs,Ls,g.normal),h.face=g,h.barycoord=d}return h}var TA=class extends zt{constructor(e=null,t=1,i=1,A,s,r,o,a,c=Et,h=Et,d,g){super(null,r,o,a,c,h,A,s,d,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends bt{constructor(e,t,i,A=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=A}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_n=new gt,Nc=new gt,Ps=[],kc=new Ui,ug=new gt,BA=new Dt,CA=new xi,$i=class extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let A=0;A<i;A++)this.setMatrixAt(A,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),kc.copy(e.boundingBox).applyMatrix4(_n),this.boundingBox.union(kc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),CA.copy(e.boundingSphere).applyMatrix4(_n),this.boundingSphere.union(CA)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,A=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=A[r+o]}raycast(e,t){let i=this.matrixWorld,A=this.count;if(BA.geometry=this.geometry,BA.material=this.material,BA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),CA.copy(this.boundingSphere),CA.applyMatrix4(i),e.ray.intersectsSphere(CA)!==!1))for(let s=0;s<A;s++){this.getMatrixAt(s,_n),Nc.multiplyMatrices(i,_n),BA.matrixWorld=Nc,BA.raycast(e,Ps);for(let r=0,o=Ps.length;r<o;r++){let a=Ps[r];a.instanceId=s,a.object=this,t.push(a)}Ps.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,A=i.length+1;this.morphTexture===null&&(this.morphTexture=new TA(new Float32Array(A*this.count),A,this.count,yr,ni));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=A*e;return s[a]=o,s.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qn=new xi,fg=new ae(.5,.5),Ys=new y,pn=class{constructor(e=new ui,t=new ui,i=new ui,A=new ui,s=new ui,r=new ui){this.planes=[e,t,i,A,s,r]}set(e,t,i,A,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(A),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let A=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],g=s[6],u=s[7],B=s[8],m=s[9],l=s[10],Q=s[11],w=s[12],S=s[13],M=s[14],x=s[15];if(A[0].setComponents(c-r,u-h,Q-B,x-w).normalize(),A[1].setComponents(c+r,u+h,Q+B,x+w).normalize(),A[2].setComponents(c+o,u+d,Q+m,x+S).normalize(),A[3].setComponents(c-o,u-d,Q-m,x-S).normalize(),i)A[4].setComponents(a,g,l,M).normalize(),A[5].setComponents(c-a,u-g,Q-l,x-M).normalize();else if(A[4].setComponents(c-a,u-g,Q-l,x-M).normalize(),t===si)A[5].setComponents(c+a,u+g,Q+l,x+M).normalize();else if(t===SA)A[5].setComponents(a,g,l,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=fg.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,i=e.center,A=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<A)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let A=t[i];if(Ys.x=A.normal.x>0?e.max.x:e.min.x,Ys.y=A.normal.y>0?e.max.y:e.min.y,Ys.z=A.normal.z>0?e.max.z:e.min.z,A.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hc=new gt,cr=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let A=0;A<t.length;A++){let s=t[A];Hc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[A]===void 0&&(i[A]=new pn),i[A].setFromProjectionMatrix(Hc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let A=0;A<e._count;A++)t[A]===void 0&&(t[A]=new pn),t[A].copy(i[A]);return this._count=e._count,this}clone(){return new n().copy(this)}};var RA=class extends zt{constructor(e=[],t=Oi,i,A,s,r,o,a,c,h){super(e,t,i,A,s,r,o,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ki=class extends zt{constructor(e,t,i=Qi,A,s,r,o=Et,a=Et,c,h=Si,d=1){if(h!==Si&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:d};super(g,A,s,r,o,a,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bA=class extends ki{constructor(e,t=Qi,i=Oi,A,s,r=Et,o=Et,a,c=Si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,A,s,r,o,a,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yA=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class n extends Rt{constructor(e=1,t=1,i=1,A=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:A,heightSegments:s,depthSegments:r};let o=this;A=Math.floor(A),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],d=[],g=0,u=0;B("z","y","x",-1,-1,i,t,e,r,s,0),B("z","y","x",1,-1,i,t,-e,r,s,1),B("x","z","y",1,1,e,i,t,A,r,2),B("x","z","y",1,-1,e,i,-t,A,r,3),B("x","y","z",1,-1,e,t,i,A,s,4),B("x","y","z",-1,-1,e,t,-i,A,s,5),this.setIndex(a),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function B(m,l,Q,w,S,M,x,D,f,E,L){let U=M/f,v=x/E,N=M/2,b=x/2,H=D/2,O=f+1,P=E+1,Y=0,V=0,G=new y;for(let q=0;q<P;q++){let ce=q*v-b;for(let k=0;k<O;k++){let ie=k*U-N;G[m]=ie*w,G[l]=ce*S,G[Q]=H,c.push(G.x,G.y,G.z),G[m]=0,G[l]=0,G[Q]=D>0?1:-1,h.push(G.x,G.y,G.z),d.push(k/f),d.push(1-q/E),Y+=1}}for(let q=0;q<E;q++)for(let ce=0;ce<f;ce++){let k=g+ce+O*q,ie=g+ce+O*(q+1),z=g+(ce+1)+O*(q+1),j=g+(ce+1)+O*q;a.push(k,ie,j),a.push(ie,z,j),V+=6}o.addGroup(u,V,L),u+=V,g+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var En=class n extends Rt{constructor(e=1,t=32,i=0,A=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:A},t=Math.max(3,t);let s=[],r=[],o=[],a=[],c=new y,h=new ae;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let d=0,g=3;d<=t;d++,g+=3){let u=i+d/t*A;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[g]/e+1)/2,h.y=(r[g+1]/e+1)/2,a.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_i=class n extends Rt{constructor(e=1,t=1,i=1,A=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:A,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;A=Math.floor(A),s=Math.floor(s);let h=[],d=[],g=[],u=[],B=0,m=[],l=i/2,Q=0;w(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(u,2));function w(){let M=new y,x=new y,D=0,f=(t-e)/i;for(let E=0;E<=s;E++){let L=[],U=E/s,v=U*(t-e)+e;for(let N=0;N<=A;N++){let b=N/A,H=b*a+o,O=Math.sin(H),P=Math.cos(H);x.x=v*O,x.y=-U*i+l,x.z=v*P,d.push(x.x,x.y,x.z),M.set(O,f,P).normalize(),g.push(M.x,M.y,M.z),u.push(b,1-U),L.push(B++)}m.push(L)}for(let E=0;E<A;E++)for(let L=0;L<s;L++){let U=m[L][E],v=m[L+1][E],N=m[L+1][E+1],b=m[L][E+1];(e>0||L!==0)&&(h.push(U,v,b),D+=3),(t>0||L!==s-1)&&(h.push(v,N,b),D+=3)}c.addGroup(Q,D,0),Q+=D}function S(M){let x=B,D=new ae,f=new y,E=0,L=M===!0?e:t,U=M===!0?1:-1;for(let N=1;N<=A;N++)d.push(0,l*U,0),g.push(0,U,0),u.push(.5,.5),B++;let v=B;for(let N=0;N<=A;N++){let H=N/A*a+o,O=Math.cos(H),P=Math.sin(H);f.x=L*P,f.y=l*U,f.z=L*O,d.push(f.x,f.y,f.z),g.push(0,U,0),D.x=O*.5+.5,D.y=P*.5*U+.5,u.push(D.x,D.y),B++}for(let N=0;N<A;N++){let b=x+N,H=v+N;M===!0?h.push(H,H+1,b):h.push(H+1,H,b),E+=3}c.addGroup(Q,E,M===!0?1:2),Q+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hr=class n extends Rt{constructor(e=[],t=[],i=1,A=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:A};let s=[],r=[];o(A),c(i),h(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(r,2)),A===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let S=new y,M=new y,x=new y;for(let D=0;D<t.length;D+=3)u(t[D+0],S),u(t[D+1],M),u(t[D+2],x),a(S,M,x,w)}function a(w,S,M,x){let D=x+1,f=[];for(let E=0;E<=D;E++){f[E]=[];let L=w.clone().lerp(M,E/D),U=S.clone().lerp(M,E/D),v=D-E;for(let N=0;N<=v;N++)N===0&&E===D?f[E][N]=L:f[E][N]=L.clone().lerp(U,N/v)}for(let E=0;E<D;E++)for(let L=0;L<2*(D-E)-1;L++){let U=Math.floor(L/2);L%2===0?(g(f[E][U+1]),g(f[E+1][U]),g(f[E][U])):(g(f[E][U+1]),g(f[E+1][U+1]),g(f[E+1][U]))}}function c(w){let S=new y;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(w),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){let w=new y;for(let S=0;S<s.length;S+=3){w.x=s[S+0],w.y=s[S+1],w.z=s[S+2];let M=l(w)/2/Math.PI+.5,x=Q(w)/Math.PI+.5;r.push(M,1-x)}B(),d()}function d(){for(let w=0;w<r.length;w+=6){let S=r[w+0],M=r[w+2],x=r[w+4],D=Math.max(S,M,x),f=Math.min(S,M,x);D>.9&&f<.1&&(S<.2&&(r[w+0]+=1),M<.2&&(r[w+2]+=1),x<.2&&(r[w+4]+=1))}}function g(w){s.push(w.x,w.y,w.z)}function u(w,S){let M=w*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function B(){let w=new y,S=new y,M=new y,x=new y,D=new ae,f=new ae,E=new ae;for(let L=0,U=0;L<s.length;L+=9,U+=6){w.set(s[L+0],s[L+1],s[L+2]),S.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),D.set(r[U+0],r[U+1]),f.set(r[U+2],r[U+3]),E.set(r[U+4],r[U+5]),x.copy(w).add(S).add(M).divideScalar(3);let v=l(x);m(D,U+0,w,v),m(f,U+2,S,v),m(E,U+4,M,v)}}function m(w,S,M,x){x<0&&w.x===1&&(r[S]=w.x-1),M.x===0&&M.z===0&&(r[S]=x/2/Math.PI+.5)}function l(w){return Math.atan2(w.z,-w.x)}function Q(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,A=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(A),t.push(s),A=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),A=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,a=s-1,c;for(;o<=a;)if(A=Math.floor(o+(a-o)/2),c=i[A]-r,c<0)o=A+1;else if(c>0)a=A-1;else{a=A;break}if(A=a,i[A]===r)return A/(s-1);let h=i[A],g=i[A+1]-h,u=(r-h)/g;return(A+u)/(s-1)}getTangent(e,t){let A=e-1e-4,s=e+1e-4;A<0&&(A=0),s>1&&(s=1);let r=this.getPoint(A),o=this.getPoint(s),a=t||(r.isVector2?new ae:new y);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new y,A=[],s=[],r=[],o=new y,a=new gt;for(let u=0;u<=e;u++){let B=u/e;A[u]=this.getTangentAt(B,new y)}s[0]=new y,r[0]=new y;let c=Number.MAX_VALUE,h=Math.abs(A[0].x),d=Math.abs(A[0].y),g=Math.abs(A[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),g<=c&&i.set(0,0,1),o.crossVectors(A[0],i).normalize(),s[0].crossVectors(A[0],o),r[0].crossVectors(A[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(A[u-1],A[u]),o.length()>Number.EPSILON){o.normalize();let B=Math.acos(et(A[u-1].dot(A[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,B))}r[u].crossVectors(A[u],s[u])}if(t===!0){let u=Math.acos(et(s[0].dot(s[e]),-1,1));u/=e,A[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let B=1;B<=e;B++)s[B].applyMatrix4(a.makeRotationAxis(A[B],u*B)),r[B].crossVectors(A[B],s[B])}return{tangents:A,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$n=class extends ei{constructor(e=0,t=0,i=1,A=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=A,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new ae){let i=t,A=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=A;for(;s>A;)s-=A;s<Number.EPSILON&&(r?s=0:s=A),this.aClockwise===!0&&!r&&(s===A?s=-A:s=s-A);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=a-this.aX,u=c-this.aY;a=g*h-u*d+this.aX,c=g*d+u*h+this.aY}return i.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lr=class extends $n{constructor(e,t,i,A,s,r){super(e,t,i,i,A,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function _a(){let n=0,e=0,t=0,i=0;function A(s,r,o,a){n=s,e=o,t=-3*s+3*r-2*o-a,i=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){A(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,h,d){let g=(r-s)/c-(o-s)/(c+h)+(o-r)/h,u=(o-r)/h-(a-r)/(h+d)+(a-o)/d;g*=h,u*=h,A(r,o,g,u)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+i*o}}}var _c=new y,Wc=new y,ta=new _a,ia=new _a,na=new _a,zA=class extends ei{constructor(e=[],t=!1,i="centripetal",A=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=A}getPoint(e,t=new y){let i=t,A=this.points,s=A.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,h;this.closed||o>0?c=A[(o-1)%s]:(Wc.subVectors(A[0],A[1]).add(A[0]),c=Wc);let d=A[o%s],g=A[(o+1)%s];if(this.closed||o+2<s?h=A[(o+2)%s]:(_c.subVectors(A[s-1],A[s-2]).add(A[s-1]),h=_c),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,B=Math.pow(c.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(g),u),l=Math.pow(g.distanceToSquared(h),u);m<1e-4&&(m=1),B<1e-4&&(B=m),l<1e-4&&(l=m),ta.initNonuniformCatmullRom(c.x,d.x,g.x,h.x,B,m,l),ia.initNonuniformCatmullRom(c.y,d.y,g.y,h.y,B,m,l),na.initNonuniformCatmullRom(c.z,d.z,g.z,h.z,B,m,l)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(c.x,d.x,g.x,h.x,this.tension),ia.initCatmullRom(c.y,d.y,g.y,h.y,this.tension),na.initCatmullRom(c.z,d.z,g.z,h.z,this.tension));return i.set(ta.calc(a),ia.calc(a),na.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let A=e.points[t];this.points.push(A.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let A=this.points[t];e.points.push(A.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let A=e.points[t];this.points.push(new y().fromArray(A))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oc(n,e,t,i,A){let s=(i-e)*.5,r=(A-t)*.5,o=n*n,a=n*o;return(2*t-2*i+s+r)*a+(-3*t+3*i-2*s-r)*o+s*n+t}function Qg(n,e){let t=1-n;return t*t*e}function Bg(n,e){return 2*(1-n)*n*e}function Cg(n,e){return n*n*e}function pA(n,e,t,i){return Qg(n,e)+Bg(n,t)+Cg(n,i)}function wg(n,e){let t=1-n;return t*t*t*e}function pg(n,e){let t=1-n;return 3*t*t*n*e}function Eg(n,e){return 3*(1-n)*n*n*e}function Mg(n,e){return n*n*n*e}function EA(n,e,t,i,A){return wg(n,e)+pg(n,t)+Eg(n,i)+Mg(n,A)}var PA=class extends ei{constructor(e=new ae,t=new ae,i=new ae,A=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=A}getPoint(e,t=new ae){let i=t,A=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(EA(e,A.x,s.x,r.x,o.x),EA(e,A.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gr=class extends ei{constructor(e=new y,t=new y,i=new y,A=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=A}getPoint(e,t=new y){let i=t,A=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(EA(e,A.x,s.x,r.x,o.x),EA(e,A.y,s.y,r.y,o.y),EA(e,A.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},YA=class extends ei{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends ei{constructor(e=new y,t=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},NA=class extends ei{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,A=this.v0,s=this.v1,r=this.v2;return i.set(pA(e,A.x,s.x,r.x),pA(e,A.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends ei{constructor(e=new y,t=new y,i=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new y){let i=t,A=this.v0,s=this.v1,r=this.v2;return i.set(pA(e,A.x,s.x,r.x),pA(e,A.y,s.y,r.y),pA(e,A.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kA=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,A=this.points,s=(A.length-1)*e,r=Math.floor(s),o=s-r,a=A[r===0?r:r-1],c=A[r],h=A[r>A.length-2?A.length-1:r+1],d=A[r>A.length-3?A.length-1:r+2];return i.set(Oc(o,a.x,c.x,h.x,d.x),Oc(o,a.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let A=e.points[t];this.points.push(A.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let A=this.points[t];e.points.push(A.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let A=e.points[t];this.points.push(new ae().fromArray(A))}return this}},aa=Object.freeze({__proto__:null,ArcCurve:lr,CatmullRomCurve3:zA,CubicBezierCurve:PA,CubicBezierCurve3:gr,EllipseCurve:$n,LineCurve:YA,LineCurve3:dr,QuadraticBezierCurve:NA,QuadraticBezierCurve3:ur,SplineCurve:kA}),fr=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),A=this.getCurveLengths(),s=0;for(;s<A.length;){if(A[s]>=i){let r=A[s]-i,o=this.curves[s],a=o.getLength(),c=a===0?0:1-r/a;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,A=this.curves.length;i<A;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let A=0,s=this.curves;A<s.length;A++){let r=s[A],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let c=0;c<a.length;c++){let h=a[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let A=e.curves[t];this.curves.push(A.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let A=this.curves[t];e.curves.push(A.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let A=e.curves[t];this.curves.push(new aa[A.type]().fromJSON(A))}return this.cacheLengths=null,this}},HA=class extends fr{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new YA(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,A){let s=new NA(this.currentPoint.clone(),new ae(e,t),new ae(i,A));return this.curves.push(s),this.currentPoint.set(i,A),this}bezierCurveTo(e,t,i,A,s,r){let o=new PA(this.currentPoint.clone(),new ae(e,t),new ae(i,A),new ae(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new kA(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,A,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,i,A,s,r),this}absarc(e,t,i,A,s,r){return this.absellipse(e,t,i,i,A,s,r),this}ellipse(e,t,i,A,s,r,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,A,s,r,o,a),this}absellipse(e,t,i,A,s,r,o,a){let c=new $n(e,t,i,A,s,r,o,a);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends HA{constructor(e){super(e),this.uuid=aA(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,A=this.holes.length;i<A;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let A=e.holes[t];this.holes.push(A.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let A=this.holes[t];e.holes.push(A.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let A=e.holes[t];this.holes.push(new HA().fromJSON(A))}return this}};function mg(n,e,t=2){let i=e&&e.length,A=i?e[0]*t:n.length,s=Yh(n,0,A,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,c;if(i&&(s=xg(n,e,s,t)),n.length>80*t){o=n[0],a=n[1];let h=o,d=a;for(let g=t;g<A;g+=t){let u=n[g],B=n[g+1];u<o&&(o=u),B<a&&(a=B),u>h&&(h=u),B>d&&(d=B)}c=Math.max(h-o,d-a),c=c!==0?32767/c:0}return _A(s,r,t,o,a,c,0),r}function Yh(n,e,t,i,A){let s;if(A===Ng(n,e,t,i)>0)for(let r=e;r<t;r+=i)s=Gc(r/i|0,n[r],n[r+1],s);else for(let r=t-i;r>=e;r-=i)s=Gc(r/i|0,n[r],n[r+1],s);return s&&eA(s,s.next)&&(OA(s),s=s.next),s}function mn(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(eA(t,t.next)||pt(t.prev,t,t.next)===0)){if(OA(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _A(n,e,t,i,A,s,r){if(!n)return;!r&&s&&Rg(n,i,A,s);let o=n;for(;n.prev!==n.next;){let a=n.prev,c=n.next;if(s?Sg(n,i,A,s):Dg(n)){e.push(a.i,n.i,c.i),OA(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=Ig(mn(n),e),_A(n,e,t,i,A,s,2)):r===2&&Ug(n,e,t,i,A,s):_A(mn(n),e,t,i,A,s,1);break}}}function Dg(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let A=e.x,s=t.x,r=i.x,o=e.y,a=t.y,c=i.y,h=Math.min(A,s,r),d=Math.min(o,a,c),g=Math.max(A,s,r),u=Math.max(o,a,c),B=i.next;for(;B!==e;){if(B.x>=h&&B.x<=g&&B.y>=d&&B.y<=u&&wA(A,o,s,a,r,c,B.x,B.y)&&pt(B.prev,B,B.next)>=0)return!1;B=B.next}return!0}function Sg(n,e,t,i){let A=n.prev,s=n,r=n.next;if(pt(A,s,r)>=0)return!1;let o=A.x,a=s.x,c=r.x,h=A.y,d=s.y,g=r.y,u=Math.min(o,a,c),B=Math.min(h,d,g),m=Math.max(o,a,c),l=Math.max(h,d,g),Q=ca(u,B,e,t,i),w=ca(m,l,e,t,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=Q&&M&&M.z<=w;){if(S.x>=u&&S.x<=m&&S.y>=B&&S.y<=l&&S!==A&&S!==r&&wA(o,h,a,d,c,g,S.x,S.y)&&pt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=m&&M.y>=B&&M.y<=l&&M!==A&&M!==r&&wA(o,h,a,d,c,g,M.x,M.y)&&pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=Q;){if(S.x>=u&&S.x<=m&&S.y>=B&&S.y<=l&&S!==A&&S!==r&&wA(o,h,a,d,c,g,S.x,S.y)&&pt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=w;){if(M.x>=u&&M.x<=m&&M.y>=B&&M.y<=l&&M!==A&&M!==r&&wA(o,h,a,d,c,g,M.x,M.y)&&pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ig(n,e){let t=n;do{let i=t.prev,A=t.next.next;!eA(i,A)&&kh(i,t,t.next,A)&&WA(i,A)&&WA(A,i)&&(e.push(i.i,t.i,A.i),OA(t),OA(t.next),t=n=A),t=t.next}while(t!==n);return mn(t)}function Ug(n,e,t,i,A,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&zg(r,o)){let a=Hh(r,o);r=mn(r,r.next),a=mn(a,a.next),_A(r,e,t,i,A,s,0),_A(a,e,t,i,A,s,0);return}o=o.next}r=r.next}while(r!==n)}function xg(n,e,t,i){let A=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*i,a=s<r-1?e[s+1]*i:n.length,c=Yh(n,o,a,i,!1);c===c.next&&(c.steiner=!0),A.push(yg(c))}A.sort(Fg);for(let s=0;s<A.length;s++)t=Lg(A[s],t);return t}function Fg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),A=(e.next.y-e.y)/(e.next.x-e.x);t=i-A}return t}function Lg(n,e){let t=vg(n,e);if(!t)return e;let i=Hh(t,n);return mn(i,i.next),mn(t,t.next)}function vg(n,e){let t=e,i=n.x,A=n.y,s=-1/0,r;if(eA(n,t))return t;do{if(eA(n,t.next))return t.next;if(A<=t.y&&A>=t.next.y&&t.next.y!==t.y){let d=t.x+(A-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,r=t.x<t.next.x?t:t.next,d===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,a=r.x,c=r.y,h=1/0;t=r;do{if(i>=t.x&&t.x>=a&&i!==t.x&&Nh(A<c?i:s,A,a,c,A<c?s:i,A,t.x,t.y)){let d=Math.abs(A-t.y)/(i-t.x);WA(t,n)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&Tg(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function Tg(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function Rg(n,e,t,i){let A=n;do A.z===0&&(A.z=ca(A.x,A.y,e,t,i)),A.prevZ=A.prev,A.nextZ=A.next,A=A.next;while(A!==n);A.prevZ.nextZ=null,A.prevZ=null,bg(A)}function bg(n){let e,t=1;do{let i=n,A;n=null;let s=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let a=t;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||i.z<=r.z)?(A=i,i=i.nextZ,o--):(A=r,r=r.nextZ,a--),s?s.nextZ=A:n=A,A.prevZ=s,s=A;i=r}s.nextZ=null,t*=2}while(e>1);return n}function ca(n,e,t,i,A){return n=(n-t)*A|0,e=(e-i)*A|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nh(n,e,t,i,A,s,r,o){return(A-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(A-r)*(i-o)}function wA(n,e,t,i,A,s,r,o){return!(n===r&&e===o)&&Nh(n,e,t,i,A,s,r,o)}function zg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pg(n,e)&&(WA(n,e)&&WA(e,n)&&Yg(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||eA(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function eA(n,e){return n.x===e.x&&n.y===e.y}function kh(n,e,t,i){let A=ks(pt(n,e,t)),s=ks(pt(n,e,i)),r=ks(pt(t,i,n)),o=ks(pt(t,i,e));return!!(A!==s&&r!==o||A===0&&Ns(n,t,e)||s===0&&Ns(n,i,e)||r===0&&Ns(t,n,i)||o===0&&Ns(t,e,i))}function Ns(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ks(n){return n>0?1:n<0?-1:0}function Pg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&kh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function WA(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function Yg(n,e){let t=n,i=!1,A=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&A<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hh(n,e){let t=ha(n.i,n.x,n.y),i=ha(e.i,e.x,e.y),A=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=A,A.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Gc(n,e,t,i){let A=ha(n,e,t);return i?(A.next=i.next,A.prev=i,i.next.prev=A,i.next=A):(A.prev=A,A.next=A),A}function OA(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ha(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(n,e,t,i){let A=0;for(let s=e,r=t-i;s<t;s+=i)A+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return A}var la=class{static triangulate(e,t,i=2){return mg(e,t,i)}},Bn=class n{static area(e){let t=e.length,i=0;for(let A=t-1,s=0;s<t;A=s++)i+=e[A].x*e[s].y-e[s].x*e[A].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],A=[],s=[];Kc(e),Vc(i,e);let r=e.length;t.forEach(Kc);for(let a=0;a<t.length;a++)A.push(r),r+=t[a].length,Vc(i,t[a]);let o=la.triangulate(i,A);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function Kc(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var tA=class n extends Rt{constructor(e=new Mn([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,A=[],s=[];for(let o=0,a=e.length;o<a;o++){let c=e[o];r(c)}this.setAttribute("position",new ct(A,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function r(o){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,B=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,l=t.bevelSegments!==void 0?t.bevelSegments:3,Q=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:kg,S,M=!1,x,D,f,E;if(Q){S=Q.getSpacedPoints(h),M=!0,g=!1;let te=Q.isCatmullRomCurve3?Q.closed:!1;x=Q.computeFrenetFrames(h,te),D=new y,f=new y,E=new y}g||(l=0,u=0,B=0,m=0);let L=o.extractPoints(c),U=L.shape,v=L.holes;!Bn.isClockWise(U)&&(U=U.reverse());for(let te=0,fe=v.length;te<fe;te++){let ge=v[te];Bn.isClockWise(ge)&&(v[te]=ge.reverse())}function b(te){let ge=10000000000000001e-36,Ue=te[0];for(let pe=1;pe<=te.length;pe++){let Ke=pe%te.length,be=te[Ke],qe=be.x-Ue.x,tt=be.y-Ue.y,rt=qe*qe+tt*tt,R=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Ue.x),Math.abs(Ue.y)),St=ge*R*R;if(rt<=St){te.splice(Ke,1),pe--;continue}Ue=be}}b(U),v.forEach(b);let H=v.length,O=U;for(let te=0;te<H;te++){let fe=v[te];U=U.concat(fe)}function P(te,fe,ge){return fe||Ye("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(fe,ge)}let Y=U.length;function V(te,fe,ge){let Ue,pe,Ke,be=te.x-fe.x,qe=te.y-fe.y,tt=ge.x-te.x,rt=ge.y-te.y,R=be*be+qe*qe,St=be*rt-qe*tt;if(Math.abs(St)>Number.EPSILON){let je=Math.sqrt(R),ht=Math.sqrt(tt*tt+rt*rt),de=fe.x-qe/je,Mt=fe.y+be/je,ze=ge.x-rt/ht,_e=ge.y+tt/ht,I=((ze-de)*rt-(_e-Mt)*tt)/(be*rt-qe*tt);Ue=de+be*I-te.x,pe=Mt+qe*I-te.y;let C=Ue*Ue+pe*pe;if(C<=2)return new ae(Ue,pe);Ke=Math.sqrt(C/2)}else{let je=!1;be>Number.EPSILON?tt>Number.EPSILON&&(je=!0):be<-Number.EPSILON?tt<-Number.EPSILON&&(je=!0):Math.sign(qe)===Math.sign(rt)&&(je=!0),je?(Ue=-qe,pe=be,Ke=Math.sqrt(R)):(Ue=be,pe=qe,Ke=Math.sqrt(R/2))}return new ae(Ue/Ke,pe/Ke)}let G=[];for(let te=0,fe=O.length,ge=fe-1,Ue=te+1;te<fe;te++,ge++,Ue++)ge===fe&&(ge=0),Ue===fe&&(Ue=0),G[te]=V(O[te],O[ge],O[Ue]);let q=[],ce,k=G.concat();for(let te=0,fe=H;te<fe;te++){let ge=v[te];ce=[];for(let Ue=0,pe=ge.length,Ke=pe-1,be=Ue+1;Ue<pe;Ue++,Ke++,be++)Ke===pe&&(Ke=0),be===pe&&(be=0),ce[Ue]=V(ge[Ue],ge[Ke],ge[be]);q.push(ce),k=k.concat(ce)}let ie;if(l===0)ie=Bn.triangulateShape(O,v);else{let te=[],fe=[];for(let ge=0;ge<l;ge++){let Ue=ge/l,pe=u*Math.cos(Ue*Math.PI/2),Ke=B*Math.sin(Ue*Math.PI/2)+m;for(let be=0,qe=O.length;be<qe;be++){let tt=P(O[be],G[be],Ke);Se(tt.x,tt.y,-pe),Ue===0&&te.push(tt)}for(let be=0,qe=H;be<qe;be++){let tt=v[be];ce=q[be];let rt=[];for(let R=0,St=tt.length;R<St;R++){let je=P(tt[R],ce[R],Ke);Se(je.x,je.y,-pe),Ue===0&&rt.push(je)}Ue===0&&fe.push(rt)}}ie=Bn.triangulateShape(te,fe)}let z=ie.length,j=B+m;for(let te=0;te<Y;te++){let fe=g?P(U[te],k[te],j):U[te];M?(f.copy(x.normals[0]).multiplyScalar(fe.x),D.copy(x.binormals[0]).multiplyScalar(fe.y),E.copy(S[0]).add(f).add(D),Se(E.x,E.y,E.z)):Se(fe.x,fe.y,0)}for(let te=1;te<=h;te++)for(let fe=0;fe<Y;fe++){let ge=g?P(U[fe],k[fe],j):U[fe];M?(f.copy(x.normals[te]).multiplyScalar(ge.x),D.copy(x.binormals[te]).multiplyScalar(ge.y),E.copy(S[te]).add(f).add(D),Se(E.x,E.y,E.z)):Se(ge.x,ge.y,d/h*te)}for(let te=l-1;te>=0;te--){let fe=te/l,ge=u*Math.cos(fe*Math.PI/2),Ue=B*Math.sin(fe*Math.PI/2)+m;for(let pe=0,Ke=O.length;pe<Ke;pe++){let be=P(O[pe],G[pe],Ue);Se(be.x,be.y,d+ge)}for(let pe=0,Ke=v.length;pe<Ke;pe++){let be=v[pe];ce=q[pe];for(let qe=0,tt=be.length;qe<tt;qe++){let rt=P(be[qe],ce[qe],Ue);M?Se(rt.x,rt.y+S[h-1].y,S[h-1].x+ge):Se(rt.x,rt.y,d+ge)}}}ne(),he();function ne(){let te=A.length/3;if(g){let fe=0,ge=Y*fe;for(let Ue=0;Ue<z;Ue++){let pe=ie[Ue];Oe(pe[2]+ge,pe[1]+ge,pe[0]+ge)}fe=h+l*2,ge=Y*fe;for(let Ue=0;Ue<z;Ue++){let pe=ie[Ue];Oe(pe[0]+ge,pe[1]+ge,pe[2]+ge)}}else{for(let fe=0;fe<z;fe++){let ge=ie[fe];Oe(ge[2],ge[1],ge[0])}for(let fe=0;fe<z;fe++){let ge=ie[fe];Oe(ge[0]+Y*h,ge[1]+Y*h,ge[2]+Y*h)}}i.addGroup(te,A.length/3-te,0)}function he(){let te=A.length/3,fe=0;oe(O,fe),fe+=O.length;for(let ge=0,Ue=v.length;ge<Ue;ge++){let pe=v[ge];oe(pe,fe),fe+=pe.length}i.addGroup(te,A.length/3-te,1)}function oe(te,fe){let ge=te.length;for(;--ge>=0;){let Ue=ge,pe=ge-1;pe<0&&(pe=te.length-1);for(let Ke=0,be=h+l*2;Ke<be;Ke++){let qe=Y*Ke,tt=Y*(Ke+1),rt=fe+Ue+qe,R=fe+pe+qe,St=fe+pe+tt,je=fe+Ue+tt;Fe(rt,R,St,je)}}}function Se(te,fe,ge){a.push(te),a.push(fe),a.push(ge)}function Oe(te,fe,ge){Ge(te),Ge(fe),Ge(ge);let Ue=A.length/3,pe=w.generateTopUV(i,A,Ue-3,Ue-2,Ue-1);At(pe[0]),At(pe[1]),At(pe[2])}function Fe(te,fe,ge,Ue){Ge(te),Ge(fe),Ge(Ue),Ge(fe),Ge(ge),Ge(Ue);let pe=A.length/3,Ke=w.generateSideWallUV(i,A,pe-6,pe-3,pe-2,pe-1);At(Ke[0]),At(Ke[1]),At(Ke[3]),At(Ke[1]),At(Ke[2]),At(Ke[3])}function Ge(te){A.push(a[te*3+0]),A.push(a[te*3+1]),A.push(a[te*3+2])}function At(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hg(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}let A=e.options.extrudePath;return A!==void 0&&(e.options.extrudePath=new aa[A.type]().fromJSON(A)),new n(i,e.options)}},kg={generateTopUV:function(n,e,t,i,A){let s=e[t*3],r=e[t*3+1],o=e[i*3],a=e[i*3+1],c=e[A*3],h=e[A*3+1];return[new ae(s,r),new ae(o,a),new ae(c,h)]},generateSideWallUV:function(n,e,t,i,A,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],g=e[A*3],u=e[A*3+1],B=e[A*3+2],m=e[s*3],l=e[s*3+1],Q=e[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ae(r,1-a),new ae(c,1-d),new ae(g,1-B),new ae(m,1-Q)]:[new ae(o,1-a),new ae(h,1-d),new ae(u,1-B),new ae(l,1-Q)]}};function Hg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,A=n.length;i<A;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var GA=class n extends hr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,A=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(A,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var iA=class n extends Rt{constructor(e=1,t=1,i=1,A=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:A};let s=e/2,r=t/2,o=Math.floor(i),a=Math.floor(A),c=o+1,h=a+1,d=e/o,g=t/a,u=[],B=[],m=[],l=[];for(let Q=0;Q<h;Q++){let w=Q*g-r;for(let S=0;S<c;S++){let M=S*d-s;B.push(M,-w,0),m.push(0,0,1),l.push(S/o),l.push(1-Q/a)}}for(let Q=0;Q<a;Q++)for(let w=0;w<o;w++){let S=w+c*Q,M=w+c*(Q+1),x=w+1+c*(Q+1),D=w+1+c*Q;u.push(S,M,D),u.push(M,x,D)}this.setIndex(u),this.setAttribute("position",new ct(B,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var en=class n extends Rt{constructor(e=1,t=32,i=16,A=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:A,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(r+o,Math.PI),c=0,h=[],d=new y,g=new y,u=[],B=[],m=[],l=[];for(let Q=0;Q<=i;Q++){let w=[],S=Q/i,M=r+S*o,x=e*Math.cos(M),D=Math.sqrt(e*e-x*x),f=0;Q===0&&r===0?f=.5/t:Q===i&&a===Math.PI&&(f=-.5/t);for(let E=0;E<=t;E++){let L=E/t,U=A+L*s;d.x=-D*Math.cos(U),d.y=x,d.z=D*Math.sin(U),B.push(d.x,d.y,d.z),g.copy(d).normalize(),m.push(g.x,g.y,g.z),l.push(L+f,1-S),w.push(c++)}h.push(w)}for(let Q=0;Q<i;Q++)for(let w=0;w<t;w++){let S=h[Q][w+1],M=h[Q][w],x=h[Q+1][w],D=h[Q+1][w+1];(Q!==0||r>0)&&u.push(S,M,D),(Q!==i-1||a<Math.PI)&&u.push(M,x,D)}this.setIndex(u),this.setAttribute("position",new ct(B,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function xn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let A=n[t][i];if(Xc(A))A.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=A.clone();else if(Array.isArray(A))if(Xc(A[0])){let s=[];for(let r=0,o=A.length;r<o;r++)s[r]=A[r].clone();e[t][i]=s}else e[t][i]=A.slice();else e[t][i]=A}}return e}function Ot(n){let e={};for(let t=0;t<n.length;t++){let i=xn(n[t]);for(let A in i)e[A]=i[A]}return e}function Xc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _g(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wa(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var _h={clone:xn,merge:Ot},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xn(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let A in this.uniforms){let r=this.uniforms[A].value;r&&r.isTexture?t.uniforms[A]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[A]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[A]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[A]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[A]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[A]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[A]={type:"m4",value:r.toArray()}:t.uniforms[A]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let A in this.extensions)this.extensions[A]===!0&&(i[A]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let A=e.uniforms[i];switch(this.uniforms[i]={},A.type){case"t":this.uniforms[i].value=t[A.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(A.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(A.value);break;case"v3":this.uniforms[i].value=new y().fromArray(A.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(A.value);break;case"m3":this.uniforms[i].value=new We().fromArray(A.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(A.value);break;default:this.uniforms[i].value=A.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Br=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cr=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hs(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tn=class{constructor(e,t,i,A){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=A!==void 0?A:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,A=t[i],s=t[i-1];i:{e:{let r;t:{n:if(!(e<A)){for(let o=i+2;;){if(A===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=A,A=t[++i],e<A)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(A=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(A=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,A)}return this.interpolate_(i,s,e,A)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,A=this.valueSize,s=e*A;for(let r=0;r!==A;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wr=class extends tn{constructor(e,t,i,A){super(e,t,i,A),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sa,endingEnd:sa}}intervalChanged_(e,t,i){let A=this.parameterPositions,s=e-2,r=e+1,o=A[s],a=A[r];if(o===void 0)switch(this.getSettings_().endingStart){case ra:s=e,o=2*t-i;break;case oa:s=A.length-2,o=t+A[s]-A[s+1];break;default:s=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case ra:r=e,a=2*i-t;break;case oa:r=1,a=i+A[1]-A[0];break;default:r=e-1,a=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(a-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,i,A){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,h=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,u=this._weightNext,B=(i-t)/(A-t),m=B*B,l=m*B,Q=-g*l+2*g*m-g*B,w=(1+g)*l+(-1.5-2*g)*m+(-.5+g)*B+1,S=(-1-u)*l+(1.5+u)*m+.5*B,M=u*l-u*m;for(let x=0;x!==o;++x)s[x]=Q*r[h+x]+w*r[c+x]+S*r[a+x]+M*r[d+x];return s}},pr=class extends tn{constructor(e,t,i,A){super(e,t,i,A)}interpolate_(e,t,i,A){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,h=(i-t)/(A-t),d=1-h;for(let g=0;g!==o;++g)s[g]=r[c+g]*d+r[a+g]*h;return s}},Er=class extends tn{constructor(e,t,i,A){super(e,t,i,A)}interpolate_(e){return this.copySampleValue_(e-1)}},Mr=class extends tn{interpolate_(e,t,i,A){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let B=(i-t)/(A-t),m=1-B;for(let l=0;l!==o;++l)s[l]=r[c+l]*m+r[a+l]*B;return s}let g=o*2,u=e-1;for(let B=0;B!==o;++B){let m=r[c+B],l=r[a+B],Q=u*g+B*2,w=d[Q],S=d[Q+1],M=e*g+B*2,x=h[M],D=h[M+1],f=Kg(i,t,w,x,A);s[B]=Wh(f,m,S,D,l)}return s}};function Wh(n,e,t,i,A){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*A}function Gg(n,e,t,i,A){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(A-i)}function Kg(n,e,t,i,A){let s=(n-e)/(A-e);for(let r=0;r<8;r++){let o=Wh(s,e,t,i,A)-n;if(Math.abs(o)<1e-10)break;let a=Gg(s,e,t,i,A);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-o/a))}return s}var ti=class{constructor(e,t,i,A){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wn(t,this.TimeBufferType),this.values=Wn(i,this.ValueBufferType),this.setInterpolation(A||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wn(e.times,Array),values:Wn(e.values,Array)};let A=e.getInterpolation();A!==e.DefaultInterpolation&&(i.interpolation=A),Hs(e.settings)&&(i.settings={inTangents:Wn(e.settings.inTangents,Array),outTangents:Wn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Er(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case MA:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case Gs:t=this.InterpolantFactoryMethodSmooth;break;case Aa:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return MA;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return Gs;case this.InterpolantFactoryMethodBezier:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,A=t.length;i!==A;++i)t[i]+=e;Hs(this.settings)&&(Jc(this.settings.inTangents,e),Jc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,A=t.length;i!==A;++i)t[i]*=e;Hs(this.settings)&&(Zc(this.settings.inTangents,e),Zc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,A=i.length,s=0,r=A-1;for(;s!==A&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==A){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,A=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=i[o];if(typeof a=="number"&&isNaN(a)){Ye("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Ye("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(A!==void 0&&Kl(A))for(let o=0,a=A.length;o!==a;++o){let c=A[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),A=this.getInterpolation()===Gs,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(A)a=!0;else{let d=o*i,g=d-i,u=d+i;for(let B=0;B!==i;++B){let m=t[d+B];if(m!==t[g+B]||m!==t[u+B]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let d=o*i,g=r*i;for(let u=0;u!==i;++u)t[g+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,a=r*i,c=0;c!==i;++c)t[a+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,A=new i(this.name,e,t);return A.createInterpolant=this.createInterpolant,Hs(this.settings)&&(A.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),A}};function Jc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Zc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=nr;var nn=class extends ti{constructor(e,t,i){super(e,t,i)}};nn.prototype.ValueTypeName="bool";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=MA;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends ti{constructor(e,t,i,A){super(e,t,i,A)}};mr.prototype.ValueTypeName="color";var Dr=class extends ti{constructor(e,t,i,A){super(e,t,i,A)}};Dr.prototype.ValueTypeName="number";var Sr=class extends tn{constructor(e,t,i,A){super(e,t,i,A)}interpolate_(e,t,i,A){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(i-t)/(A-t),c=e*o;for(let h=c+o;c!==h;c+=4)fi.slerpFlat(s,0,r,c-o,r,c,a);return s}},KA=class extends ti{constructor(e,t,i,A){super(e,t,i,A)}InterpolantFactoryMethodLinear(e){return new Sr(this.times,this.values,this.getValueSize(),e)}};KA.prototype.ValueTypeName="quaternion";KA.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends ti{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=MA;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends ti{constructor(e,t,i,A){super(e,t,i,A)}};Ir.prototype.ValueTypeName="vector";var Vs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(qc(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!qc(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function qc(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ur=class{constructor(e,t,i){let A=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&A.onStart!==void 0&&A.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,A.onProgress!==void 0&&A.onProgress(h,r,o),r===o&&(s=!1,A.onLoad!==void 0&&A.onLoad())},this.itemError=function(h){A.onError!==void 0&&A.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,g=c.length;d<g;d+=2){let u=c[d],B=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return B}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oh=new Ur,nA=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(A,s){i.load(e,A,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nA.DEFAULT_MATERIAL_NAME="__DEFAULT";var On=new WeakMap,xr=class extends nA{constructor(e){super(e)}load(e,t,i,A){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Vs.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=On.get(r);d===void 0&&(d=[],On.set(r,d)),d.push({onLoad:t,onError:A})}return r}let o=Jn("img");function a(){h(),t&&t(this);let d=On.get(this)||[];for(let g=0;g<d.length;g++){let u=d[g];u.onLoad&&u.onLoad(this)}On.delete(this),s.manager.itemEnd(e)}function c(d){h(),A&&A(d),Vs.remove(`image:${e}`);let g=On.get(this)||[];for(let u=0;u<g.length;u++){let B=g[u];B.onError&&B.onError(d)}On.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vs.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var VA=class extends nA{constructor(e){super(e)}load(e,t,i,A){let s=new zt,r=new xr(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,A),s}};var _s=new y,Ws=new fi,Mi=new y,XA=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_s,Ws,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,Ws,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let A=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_s,Ws,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,Ws,Mi.set(1,1,1)).invert(),A}clone(){return new this.constructor().copy(this)}},qi=new y,jc=new ae,$c=new ae,Xt=class extends XA{constructor(e=50,t=1,i=.1,A=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=A,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,jc,$c),t.subVectors($c,jc)}setViewOffset(e,t,i,A,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,i=2*t,A=this.aspect*i,s=-.5*A,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*A/a,t-=r.offsetY*i/c,A*=r.width/a,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+A,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fr=class extends XA{constructor(e=-1,t=1,i=1,A=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=A,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,A,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=A,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,A=(this.top+this.bottom)/2,s=i-e,r=i+e,o=A+t,a=A-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var JA=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gn=-90,Kn=1,AA=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let A=new Xt(Gn,Kn,e,t);A.layers=this.layers,this.add(A);let s=new Xt(Gn,Kn,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Gn,Kn,e,t);r.layers=this.layers,this.add(r);let o=new Xt(Gn,Kn,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Gn,Kn,e,t);a.layers=this.layers,this.add(a);let c=new Xt(Gn,Kn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,A,s,r,o,a]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),A.up.set(0,1,0),A.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===SA)i.up.set(0,-1,0),i.lookAt(-1,0,0),A.up.set(0,-1,0),A.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:A}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,h]=this.children,d=e.getRenderTarget(),g=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),B=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let l=!1;e.isWebGLRenderer===!0?l=e.state.buffers.depth.getReversed():l=e.reversedDepthBuffer,e.setRenderTarget(i,0,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,A),l&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,g,u),e.xr.enabled=B,i.texture.needsPMREMUpdate=!0}},Lr=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oa="\\[\\]\\.:\\/",Vg=new RegExp("["+Oa+"]","g"),Ga="[^"+Oa+"]",Xg="[^"+Oa.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Ga),Zg=/(WCOD+)?/.source.replace("WCOD",Xg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ga),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ga),$g=new RegExp("^"+Jg+Zg+qg+jg+"$"),ed=["material","materials","bones","map"],Os=["__proto__","constructor","prototype"],ga=class{constructor(e,t,i){let A=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,A)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,A=this._bindings[i];A!==void 0&&A.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let A=this._targetGroup.nCachedObjects_,s=i.length;A!==s;++A)i[A].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){let t=$g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},A=i.nodeName&&i.nodeName.lastIndexOf(".");if(A!==void 0&&A!==-1){let s=i.nodeName.substring(A+1);ed.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,A),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},A=i(e.children);if(A)return A}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let A=0,s=i.length;A!==s;++A)e[t++]=i[A]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let A=0,s=i.length;A!==s;++A)i[A]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let A=0,s=i.length;A!==s;++A)i[A]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let A=0,s=i.length;A!==s;++A)i[A]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,A=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Os.includes(i)||Os.includes(t.objectIndex)||Os.includes(A)||Os.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[A];if(r===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+A+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(A==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=A;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=ga;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eC=new Float32Array(1);var da=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,A){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,A)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,A){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=A,this}};function Ka(n,e,t,i){let A=td(i);switch(t){case Ra:return n*e;case yr:return n*e/A.components*A.byteLength;case zr:return n*e/A.components*A.byteLength;case rn:return n*e*2/A.components*A.byteLength;case Pr:return n*e*2/A.components*A.byteLength;case ba:return n*e*3/A.components*A.byteLength;case Ci:return n*e*4/A.components*A.byteLength;case Yr:return n*e*4/A.components*A.byteLength;case es:case ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case is:case ns:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kr:case _r:return Math.max(n,16)*Math.max(e,8)/4;case Nr:case Hr:return Math.max(n,8)*Math.max(e,8)/2;case Wr:case Or:case Kr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gr:case As:case Xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $r:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ao:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case co:case ho:case lo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case go:case uo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ss:case fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(n){switch(n){case ii:case Fa:return{byteLength:1,components:1};case oA:case La:case Bi:return{byteLength:2,components:1};case Rr:case br:return{byteLength:2,components:4};case Qi:case Tr:case ni:return{byteLength:4,components:1};case va:case Ta:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gl(){let n=null,e=!1,t=null,i=null;function A(s,r){i=n.requestAnimationFrame(A),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(A),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rd(n){let e=new WeakMap;function t(a,c){let h=a.array,d=a.usage,g=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),a.onUploadCallback();let B;if(h instanceof Float32Array)B=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)B=n.HALF_FLOAT;else if(h instanceof Uint16Array)B=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)B=n.SHORT;else if(h instanceof Uint32Array)B=n.UNSIGNED_INT;else if(h instanceof Int32Array)B=n.INT;else if(h instanceof Int8Array)B=n.BYTE;else if(h instanceof Uint8Array)B=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)B=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:B,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,c,h){let d=c.array,g=c.updateRanges;if(n.bindBuffer(h,a),g.length===0)n.bufferSubData(h,0,d);else{g.sort(A);let u=0;for(let B=1;B<g.length;B++){let m=g[u],l=g[B];l.start<=m.start+m.count+1?m.count=Math.max(m.count,l.start+l.count-m.start):(++u,g[u]=l)}g.length=u+1;for(let B=0,m=g.length;B<m;B++){let l=g[B];n.bufferSubData(h,l.start*d.BYTES_PER_ELEMENT,d,l.start,l.count)}c.clearUpdateRanges()}c.onUploadCallback()}function A(a,c){return a.start-c.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ed=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Au=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,su=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ru=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,au=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,du=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Du=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Su=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ku=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_u=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ju=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ju=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$u=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ff=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ef=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Df=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,If=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ff=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ld,alphatest_pars_fragment:gd,aomap_fragment:dd,aomap_pars_fragment:ud,batching_pars_vertex:fd,batching_vertex:Qd,begin_vertex:Bd,beginnormal_vertex:Cd,bsdfs:wd,iridescence_fragment:pd,bumpmap_pars_fragment:Ed,clipping_planes_fragment:Md,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Sd,color_fragment:Id,color_pars_fragment:Ud,color_pars_vertex:xd,color_vertex:Fd,common:Ld,defaultnormal_vertex:vd,displacementmap_pars_vertex:Td,displacementmap_vertex:Rd,emissivemap_fragment:bd,emissivemap_pars_fragment:yd,colorspace_fragment:zd,colorspace_pars_fragment:Pd,envmap_fragment:Yd,envmap_common_pars_fragment:Nd,envmap_pars_fragment:kd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:jd,envmap_vertex:_d,fog_vertex:Wd,fog_pars_vertex:Od,fog_fragment:Gd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Zd,lights_pars_begin:qd,lights_toon_fragment:$d,lights_toon_pars_fragment:eu,lights_phong_fragment:tu,lights_phong_pars_fragment:iu,lights_physical_fragment:nu,lights_physical_pars_fragment:Au,lights_fragment_begin:su,lights_fragment_maps:ru,lights_fragment_end:ou,lightprobes_pars_fragment:au,logdepthbuf_fragment:cu,logdepthbuf_pars_fragment:hu,logdepthbuf_pars_vertex:lu,logdepthbuf_vertex:gu,map_fragment:du,map_pars_fragment:uu,map_particle_fragment:fu,map_particle_pars_fragment:Qu,metalnessmap_fragment:Bu,metalnessmap_pars_fragment:Cu,morphinstance_vertex:wu,morphcolor_vertex:pu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Mu,morphtarget_vertex:mu,normal_fragment_begin:Du,normal_fragment_maps:Su,normal_pars_fragment:Iu,normal_pars_vertex:Uu,normal_vertex:xu,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:Lu,clearcoat_normal_fragment_maps:vu,clearcoat_pars_fragment:Tu,iridescence_pars_fragment:Ru,opaque_fragment:bu,packing:yu,premultiplied_alpha_fragment:zu,project_vertex:Pu,dithering_fragment:Yu,dithering_pars_fragment:Nu,roughnessmap_fragment:ku,roughnessmap_pars_fragment:Hu,shadowmap_pars_fragment:_u,shadowmap_pars_vertex:Wu,shadowmap_vertex:Ou,shadowmask_pars_fragment:Gu,skinbase_vertex:Ku,skinning_pars_vertex:Vu,skinning_vertex:Xu,skinnormal_vertex:Ju,specularmap_fragment:Zu,specularmap_pars_fragment:qu,tonemapping_fragment:ju,tonemapping_pars_fragment:$u,transmission_fragment:ef,transmission_pars_fragment:tf,uv_pars_fragment:nf,uv_pars_vertex:Af,uv_vertex:sf,worldpos_vertex:rf,background_vert:of,background_frag:af,backgroundCube_vert:cf,backgroundCube_frag:hf,cube_vert:lf,cube_frag:gf,depth_vert:df,depth_frag:uf,distance_vert:ff,distance_frag:Qf,equirect_vert:Bf,equirect_frag:Cf,linedashed_vert:wf,linedashed_frag:pf,meshbasic_vert:Ef,meshbasic_frag:Mf,meshlambert_vert:mf,meshlambert_frag:Df,meshmatcap_vert:Sf,meshmatcap_frag:If,meshnormal_vert:Uf,meshnormal_frag:xf,meshphong_vert:Ff,meshphong_frag:Lf,meshphysical_vert:vf,meshphysical_frag:Tf,meshtoon_vert:Rf,meshtoon_frag:bf,points_vert:yf,points_frag:zf,shadow_vert:Pf,shadow_frag:Yf,sprite_vert:Nf,sprite_frag:kf},as=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},A=[i,i,i,i,i,i];this.texture=new RA(A),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},A=new Hi(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Dn});s.uniforms.tEquirect.value=t;let r=new Dt(A,s),o=t.minFilter;return t.minFilter===In&&(t.minFilter=yt),new AA(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,A=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,A);e.setRenderTarget(s)}},wo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new AA(1,10,null),this._boxMesh=new Dt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Oi||e.mapping===sn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let A=this._boxMesh,s=this._cubeCamera;A.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,A),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function po(n,e,t){return new as(n,{minFilter:In,generateMipmaps:e,type:Bi,colorSpace:mA,depthBuffer:t})}function hA(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Yt,blending:Dn,depthTest:!1,depthWrite:!1})}function Gh(n){return hA(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kh(n){return hA(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hf=256,Vh=256,_f=512,Ja=class{constructor(e){this._cubeMapGenerator=new wo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let A=t*9-1,s=(A<0?Math.max(A+1,0):Math.pow(2,A))/64,r=Math.min(Math.max(Qo(6/s),16),Hf),o=Math.min(2*r,Vh),a=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-a*a/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=po(r,!1,!1),i.texture.minFilter=yt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wf());let g=this._blurMaterial.uniforms;return g.envMap.value=d.texture,g.falloff.value=-.5/(h*h),g.level.value=Math.log2(d.width/o),g.sourceSize.value=o,g.radius.value=r>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,A=e.mapping===Oi||e.mapping===sn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qo(A),Vh),_f);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=po(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wf(){return hA("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var De={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ti={basic:{uniforms:Ot([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Ot([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Ot([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Ot([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Ot([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Ot([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Ot([De.points,De.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Ot([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Ot([De.common,De.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Ot([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Ot([De.sprite,De.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Ot([De.common,De.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Ot([De.lights,De.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ti.physical={uniforms:Ot([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Bo={r:0,b:0,g:0},Of=new gt,dl=new We;dl.set(-1,0,0,0,1,0,0,0,1);function Gf(n,e,t,i,A,s){let r=new Pe(0),o=A===!0?0:1,a,c,h=null,d=0,g=null,u=new WeakMap,B=null;function m(x){let D=x.isScene===!0?x.background:null;if(D&&D.isTexture){let f=D.mapping;(f===Oi||f===sn||f===jA||f===$A)&&x.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=l(x):D=e.get(D)}return D}function l(x){let D=x.background,f=u.get(x);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},u.set(x,f));let E=x.backgroundBlurriness;if(f.texture!==D||f.version!==D.pmremVersion||f.blurriness!==E){let L=D.image;if(!(L&&(D.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;B===null&&(B=new Ja(n)),f.renderTarget=B.fromTexture(D,E,f.renderTarget),f.texture!==D&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),D.addEventListener("dispose",f.onTextureDispose),f.texture=D),f.version=D.pmremVersion,f.blurriness=E}return f.renderTarget.texture}function Q(x){let D=!1,f=m(x);f===null?S(r,o):f&&f.isColor&&(S(f,1),D=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(x,D){let f=m(D);f&&f.isCubeTexture?(c===void 0&&(c=new Dt(new Hi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:xn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Of.makeRotationFromEuler(D.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dl),c.material.toneMapped=nt.getTransfer(f.colorSpace)!==at,(h!==f||d!==f.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,g=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(a===void 0&&(a=new Dt(new iA(2,2),new Pt({name:"BackgroundMaterial",uniforms:xn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=f,a.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,a.material.toneMapped=nt.getTransfer(f.colorSpace)!==at,f.matrixAutoUpdate===!0&&f.updateMatrix(),a.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||g!==n.toneMapping)&&(a.material.needsUpdate=!0,h=f,d=f.version,g=n.toneMapping),a.layers.enableAll(),x.unshift(a,a.geometry,a.material,0,0,null))}function S(x,D){x.getRGB(Bo,Wa(n)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,D,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),u=new WeakMap,B!==null&&(B.dispose(),B=null)}return{getClearColor:function(){return r},setClearColor:function(x,D=1){r.set(x),o=D,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,S(r,o)},render:Q,addToRenderList:w,dispose:M}}function Kf(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},A=g(null),s=A,r=!1;function o(v,N,b,H,O){let P=!1,Y=d(v,H,b,N);s!==Y&&(s=Y,c(s.object)),P=u(v,H,b,O),P&&B(v,H,b,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,M(v,N,b,H),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function a(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,N,b,H){let O=H.wireframe===!0,P=i[N.id];P===void 0&&(P={},i[N.id]=P);let Y=v.isInstancedMesh===!0?v.id:0,V=P[Y];V===void 0&&(V={},P[Y]=V);let G=V[b.id];G===void 0&&(G={},V[b.id]=G);let q=G[O];return q===void 0&&(q=g(a()),G[O]=q),q}function g(v){let N=[],b=[],H=[];for(let O=0;O<t;O++)N[O]=0,b[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:b,attributeDivisors:H,object:v,attributes:{},index:null}}function u(v,N,b,H){let O=s.attributes,P=N.attributes,Y=0,V=b.getAttributes();for(let G in V)if(V[G].location>=0){let ce=O[G],k=P[G];if(k===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(k=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(k=v.instanceColor)),ce===void 0||ce.attribute!==k||k&&ce.data!==k.data)return!0;Y++}return s.attributesNum!==Y||s.index!==H}function B(v,N,b,H){let O={},P=N.attributes,Y=0,V=b.getAttributes();for(let G in V)if(V[G].location>=0){let ce=P[G];ce===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let k={};k.attribute=ce,ce&&ce.data&&(k.data=ce.data),O[G]=k,Y++}s.attributes=O,s.attributesNum=Y,s.index=H}function m(){let v=s.newAttributes;for(let N=0,b=v.length;N<b;N++)v[N]=0}function l(v){Q(v,0)}function Q(v,N){let b=s.newAttributes,H=s.enabledAttributes,O=s.attributeDivisors;b[v]=1,H[v]===0&&(n.enableVertexAttribArray(v),H[v]=1),O[v]!==N&&(n.vertexAttribDivisor(v,N),O[v]=N)}function w(){let v=s.newAttributes,N=s.enabledAttributes;for(let b=0,H=N.length;b<H;b++)N[b]!==v[b]&&(n.disableVertexAttribArray(b),N[b]=0)}function S(v,N,b,H,O,P,Y){Y===!0?n.vertexAttribIPointer(v,N,b,O,P):n.vertexAttribPointer(v,N,b,H,O,P)}function M(v,N,b,H){m();let O=H.attributes,P=b.getAttributes(),Y=N.defaultAttributeValues;for(let V in P){let G=P[V];if(G.location>=0){let q=O[V];if(q===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),q!==void 0){let ce=q.normalized,k=q.itemSize,ie=e.get(q);if(ie===void 0)continue;let z=ie.buffer,j=ie.type,ne=ie.bytesPerElement,he=j===n.INT||j===n.UNSIGNED_INT||q.gpuType===Tr;if(q.isInterleavedBufferAttribute){let oe=q.data,Se=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Oe=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Fe=0;Fe<G.locationSize;Fe++)Q(G.location+Fe,oe.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<G.locationSize;Fe++)l(G.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Fe=0;Fe<G.locationSize;Fe++)S(G.location+Fe,k/G.locationSize,j,ce,Se*ne,(Oe+k/G.locationSize*Fe)*ne,he)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)Q(G.location+oe,q.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<G.locationSize;oe++)l(G.location+oe);n.bindBuffer(n.ARRAY_BUFFER,z);for(let oe=0;oe<G.locationSize;oe++)S(G.location+oe,k/G.locationSize,j,ce,k*ne,k/G.locationSize*oe*ne,he)}}else if(Y!==void 0){let ce=Y[V];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(G.location,ce);break;case 3:n.vertexAttrib3fv(G.location,ce);break;case 4:n.vertexAttrib4fv(G.location,ce);break;default:n.vertexAttrib1fv(G.location,ce)}}}}w()}function x(){L();for(let v in i){let N=i[v];for(let b in N){let H=N[b];for(let O in H){let P=H[O];for(let Y in P)h(P[Y].object),delete P[Y];delete H[O]}}delete i[v]}}function D(v){if(i[v.id]===void 0)return;let N=i[v.id];for(let b in N){let H=N[b];for(let O in H){let P=H[O];for(let Y in P)h(P[Y].object),delete P[Y];delete H[O]}}delete i[v.id]}function f(v){for(let N in i){let b=i[N];for(let H in b){let O=b[H];if(O[v.id]===void 0)continue;let P=O[v.id];for(let Y in P)h(P[Y].object),delete P[Y];delete O[v.id]}}}function E(v){for(let N in i){let b=i[N],H=v.isInstancedMesh===!0?v.id:0,O=b[H];if(O!==void 0){for(let P in O){let Y=O[P];for(let V in Y)h(Y[V].object),delete Y[V];delete O[P]}delete b[H],Object.keys(b).length===0&&delete i[N]}}}function L(){U(),r=!0,s!==A&&(s=A,c(s.object))}function U(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:o,reset:L,resetDefaultState:U,dispose:x,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:f,initAttributes:m,enableAttribute:l,disableUnusedAttributes:w}}function Vf(n,e,t){let i;function A(a){i=a}function s(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function r(a,c,h){h!==0&&(n.drawArraysInstanced(i,a,c,h),t.update(c,i,h))}function o(a,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,h);let g=0;for(let u=0;u<h;u++)g+=c[u];t.update(g,i,1)}this.setMode=A,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Xf(n,e,t,i){let A;function s(){if(A!==void 0)return A;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");A=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else A=0;return A}function r(f){return!(f!==Ci&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let E=f===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==ii&&f!==ni&&!E&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),B=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),l=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),Q=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),D=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:B,maxTextureSize:m,maxCubemapSize:l,maxAttributes:Q,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,maxSamples:x,samples:D}}function Jf(n){let e=this,t=null,i=0,A=!1,s=!1,r=new ui,o=new We,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let u=d.length!==0||g||i!==0||A;return A=g,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,g){t=h(d,g,0)},this.setState=function(d,g,u){let B=d.clippingPlanes,m=d.clipIntersection,l=d.clipShadows,Q=n.get(d);if(!A||B===null||B.length===0||s&&!l)s?h(null):c();else{let w=s?0:i,S=w*4,M=Q.clippingState||null;a.value=M,M=h(B,g,S,u);for(let x=0;x!==S;++x)M[x]=t[x];Q.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,g,u,B){let m=d!==null?d.length:0,l=null;if(m!==0){if(l=a.value,B!==!0||l===null){let Q=u+m*4,w=g.matrixWorldInverse;o.getNormalMatrix(w),(l===null||l.length<Q)&&(l=new Float32Array(Q));for(let S=0,M=u;S!==m;++S,M+=4)r.copy(d[S]).applyMatrix4(w,o),r.normal.toArray(l,M),l[M+3]=r.constant}a.value=l,a.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,l}}var Xh=256,Zf=3,qf=20,ul=256,fl=16,jf=3,$f=new y,eQ=new Pe,Eo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,A=100,s={}){let{size:r=256,position:o=$f}=s,a=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=a.autoClear,g=a.autoClearColor,u=a.autoClearDepth,B=a.autoClearStencil,m=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,m===null&&(e.background=a.getClearColor(eQ));let l=new AA(i,A,h);return l.position.copy(o),l.update(a,e),a.autoClear=d,a.autoClearColor=g,a.autoClearDepth=u,a.autoClearStencil=B,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xh,Qo(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===sn?this._setSize(e.image.length===0?Xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=po(e,!1,!1),i=Math.log2(e)-Zf;for(let A=0;A<=i;A++)t.texture.mipmaps.push({width:e>>A,height:e>>A});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=po(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tQ(),this._integrationMaterial=iQ());let t=this._cubeSize,i=e.texture.mipmaps.length-1,A=this._ggxMaterial.uniforms;A.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/fl);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-jf)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+.5*Math.log2(6/(ul*Math.pow(o,4)))+.5:0;A.roughness.value=o,A.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nQ());let i=this._blurMaterial,A=i.uniforms,s=this._sourceTarget;A.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,A.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),A.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function tQ(){return hA("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ul}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iQ(){return hA("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nQ(){return hA("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function AQ(n){let e=new WeakMap,t=new WeakMap,i=null;function A(g,u=!1){return g==null?null:u?r(g):s(g)}function s(g){if(g&&g.isTexture){let u=g.mapping;if(u===jA||u===$A)if(e.has(g)){let B=e.get(g).texture;return o(B,g.mapping)}else{let B=g.image;if(B&&B.height>0){let m=new as(B.height);return m.fromEquirectangularTexture(n,g),e.set(g,m),g.addEventListener("dispose",c),o(m.texture,g.mapping)}else return null}}return g}function r(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let u=g.mapping,B=u===jA||u===$A,m=u===Oi||u===sn;if(B||m){let l=t.get(g),Q=l!==void 0?l.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==Q)return i===null&&(i=new Eo(n)),l=B?i.fromEquirectangular(g,l):i.fromCubemap(g,l),l.texture.pmremVersion=g.pmremVersion,t.set(g,l),l.texture;if(l!==void 0)return l.texture;{let w=g.image;return B&&w&&w.height>0||m&&w&&a(w)?(i===null&&(i=new Eo(n)),l=B?i.fromEquirectangular(g):i.fromCubemap(g),l.texture.pmremVersion=g.pmremVersion,t.set(g,l),g.addEventListener("dispose",h),l.texture):null}}}return g}function o(g,u){return u===jA?g.mapping=Oi:u===$A&&(g.mapping=sn),g}function a(g){let u=0,B=6;for(let m=0;m<B;m++)g[m]!==void 0&&u++;return u===B}function c(g){let u=g.target;u.removeEventListener("dispose",c);let B=e.get(u);B!==void 0&&(e.delete(u),B.dispose())}function h(g){let u=g.target;u.removeEventListener("dispose",h);let B=t.get(u);B!==void 0&&(t.delete(u),B.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:A,dispose:d}}function sQ(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let A=n.getExtension(i);return e[i]=A,A}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let A=t(i);return A===null&&Di("WebGLRenderer: "+i+" extension not supported."),A}}}function rQ(n,e,t,i){let A={},s=new WeakMap,r=new FinalizationRegistry(B=>delete A[B]);function o(B){a(B.target)}function a(B){B.index!==null&&e.remove(B.index);for(let l in B.attributes)e.remove(B.attributes[l]);B.removeEventListener("dispose",o),delete A[B.id],r.unregister(B);let m=s.get(B);m&&(e.remove(m),s.delete(B)),i.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0&&delete B._maxInstanceCount,t.memory.geometries--}function c(B,m){return A[m.id]!==void 0||(m.addEventListener("dispose",o),A[m.id]=new WeakRef(m),r.register(m,m.id,m),t.memory.geometries++),m}function h(B){let m=B.attributes;for(let l in m)e.update(m[l],n.ARRAY_BUFFER)}function d(B){let m=B.index,l=B.attributes.position,Q=0;if(l===void 0)return;let w=m!==null?m.count:l.count-1,S=l.count>=65535?vA:LA,M=new S(Math.ceil(w/3)*6,1),x=M.array;if(m!==null){let f=m.array;Q=m.version;for(let E=0,L=0;E<w;E+=3){let U=f[E+0],v=f[E+1],N=f[E+2];x[L++]=U,x[L++]=v,x[L++]=v,x[L++]=N,x[L++]=N,x[L++]=U}}else{Q=l.version;for(let f=0,E=0;f<w;f+=3){let L=f+0,U=f+1,v=f+2;x[E++]=L,x[E++]=U,x[E++]=U,x[E++]=v,x[E++]=v,x[E++]=L}}M.version=Q;let D=s.get(B);D&&e.remove(D),s.set(B,M)}function g(B){let m=s.get(B);if(m){let l=B.index;l!==null&&m.version<l.version&&d(B)}else d(B);return s.get(B)}function u(){for(let B in A){let m=A[B].deref();m!==void 0&&a(m)}}return{get:c,update:h,getWireframeAttribute:g,dispose:u}}function oQ(n,e,t){let i;function A(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function a(d,g){n.drawElements(i,g,s,d*r),t.update(g,i,1)}function c(d,g,u){u!==0&&(n.drawElementsInstanced(i,g,s,d*r,u),t.update(g,i,u))}function h(d,g,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,d,0,u);let m=0;for(let l=0;l<u;l++)m+=g[l];t.update(m,i,1)}this.setMode=A,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function aQ(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",r);break}}function A(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:A,update:i}}function cQ(n,e,t){let i=new WeakMap,A=new Qt;function s(r,o,a){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,g=i.get(o);if(g===void 0||g.count!==d){let L=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let u=o.morphAttributes.position!==void 0,B=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,l=o.morphAttributes.position||[],Q=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;u===!0&&(S=1),B===!0&&(S=2),m===!0&&(S=3);let M=o.attributes.position.count*S,x=1;M>e.maxTextureSize&&(x=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*x*4*d),f=new IA(D,M,x,d);f.type=ni,f.needsUpdate=!0;let E=S*4;for(let U=0;U<d;U++){let v=l[U],N=Q[U],b=w[U],H=M*x*4*U;for(let O=0;O<v.count;O++){let P=O*E;u===!0&&(A.fromBufferAttribute(v,O),D[H+P+0]=A.x,D[H+P+1]=A.y,D[H+P+2]=A.z,D[H+P+3]=0),B===!0&&(A.fromBufferAttribute(N,O),D[H+P+4]=A.x,D[H+P+5]=A.y,D[H+P+6]=A.z,D[H+P+7]=0),m===!0&&(A.fromBufferAttribute(b,O),D[H+P+8]=A.x,D[H+P+9]=A.y,D[H+P+10]=A.z,D[H+P+11]=b.itemSize===4?A.w:1)}}g={count:d,texture:f,size:new ae(M,x)},i.set(o,g),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let B=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",B),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:s}}function hQ(n,e,t,i,A){let s=new WeakMap;function r(c){let h=A.render.frame,d=c.geometry,g=e.get(c,d);if(s.get(g)!==h&&(e.update(g),s.set(g,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return g}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var lQ={[Ea]:"LINEAR_TONE_MAPPING",[Ma]:"REINHARD_TONE_MAPPING",[ma]:"CINEON_TONE_MAPPING",[qA]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[Ia]:"NEUTRAL_TONE_MAPPING",[Da]:"CUSTOM_TONE_MAPPING"};function gQ(n,e,t,i,A,s){let r=new $t(e,t,{type:n,depthBuffer:A,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,a=null,c=null,h=new Rt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Dt(h,d),u=new Fr(-1,1,1,-1,0,1),B=null,m=null,l=!1,Q,w=null,S=[],M=!1,x=performance.now();this.setSize=function(D,f){r.setSize(D,f),o!==null&&o.setSize(D,f),a!==null&&a.setSize(D,f);for(let E=0;E<S.length;E++){let L=S[E];L.setSize&&L.setSize(D,f)}},this.setEffects=function(D){S=D,M=S.length>0&&S[0].isRenderPass===!0;let f=r.width,E=r.height;S.length>0&&o===null&&(o=new $t(f,E,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),a=new $t(f,E,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let L=A===!0&&S.some(U=>U.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new ki(f,E),s===!0&&(c.format=Li,c.type=Un)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let U=0;U<S.length;U++){let v=S[U];v.setSize&&v.setSize(f,E),L&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(c)}},this.begin=function(D,f){if(l||D.toneMapping===Fi&&S.length===0)return!1;if(w=f,f!==null){let E=f.width,L=f.height;(r.width!==E||r.height!==L)&&this.setSize(E,L)}return M===!1&&D.setRenderTarget(r),Q=D.toneMapping,D.toneMapping=Fi,!0},this.hasRenderPass=function(){return M},this.end=function(D){D.toneMapping=Q,l=!0;let f=performance.now(),E=(f-x)/1e3;x=f;let L=r,U=o;for(let v=0;v<S.length;v++){let N=S[v];N.enabled!==!1&&(N.render(D,U,L,E),N.needsSwap!==!1&&(L=U,U=U===o?a:o))}if(B!==D.outputColorSpace||m!==D.toneMapping){B=D.outputColorSpace,m=D.toneMapping,d.defines={},nt.getTransfer(B)===at&&(d.defines.SRGB_TRANSFER="");let v=lQ[m];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,D.setRenderTarget(w),D.render(g,u),w=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ql=new zt,Bl=new ki(1,1),Cl=new bA(1),wl=new IA,pl=new or,El=new RA,Jh=[],Zh=[],qh=new Float32Array(16),jh=new Float32Array(9),$h=new Float32Array(4);function lA(n,e,t){let i=n[0];if(i<=0||i>0)return n;let A=e*t,s=Jh[A];if(s===void 0&&(s=new Float32Array(A),Jh[A]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mo(n,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dQ(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),vt(t,e)}}function fQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),vt(t,e)}}function QQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),vt(t,e)}}function BQ(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(Lt(t,i))return;$h.set(i),n.uniformMatrix2fv(this.addr,!1,$h),vt(t,i)}}function CQ(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(Lt(t,i))return;jh.set(i),n.uniformMatrix3fv(this.addr,!1,jh),vt(t,i)}}function wQ(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(Lt(t,i))return;qh.set(i),n.uniformMatrix4fv(this.addr,!1,qh),vt(t,i)}}function pQ(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),vt(t,e)}}function MQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),vt(t,e)}}function mQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),vt(t,e)}}function DQ(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function SQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),vt(t,e)}}function IQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),vt(t,e)}}function UQ(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),vt(t,e)}}function Do(n){return n.version===0&&(n.compareFunction=Ya,n.needsUpdate=!0),n}function xQ(n,e,t){let i=this.cache,A=t.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A);let s;this.type===n.SAMPLER_2D_SHADOW?s=Do(Bl):s=Ql,t.setTexture2D(e||s,A)}function FQ(n,e,t){let i=this.cache,A=t.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),t.setTexture3D(e||pl,A)}function LQ(n,e,t){let i=this.cache,A=t.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Do(Cl):s=El,t.setTextureCube(e||s,A)}function vQ(n,e,t){let i=this.cache,A=t.allocateTextureUnit();i[0]!==A&&(n.uniform1i(this.addr,A),i[0]=A),t.setTexture2DArray(e||wl,A)}function TQ(n){switch(n){case 5126:return dQ;case 35664:return uQ;case 35665:return fQ;case 35666:return QQ;case 35674:return BQ;case 35675:return CQ;case 35676:return wQ;case 5124:case 35670:return pQ;case 35667:case 35671:return EQ;case 35668:case 35672:return MQ;case 35669:case 35673:return mQ;case 5125:return DQ;case 36294:return SQ;case 36295:return IQ;case 36296:return UQ;case 35678:case 36198:case 36298:case 36306:case 35682:return xQ;case 35679:case 36299:case 36307:return FQ;case 35680:case 36300:case 36308:case 36293:return LQ;case 36289:case 36303:case 36311:case 36292:return vQ}}function RQ(n,e){n.uniform1fv(this.addr,e)}function bQ(n,e){let t=lA(e,this.size,2);n.uniform2fv(this.addr,t)}function yQ(n,e){let t=lA(e,this.size,3);n.uniform3fv(this.addr,t)}function zQ(n,e){let t=lA(e,this.size,4);n.uniform4fv(this.addr,t)}function PQ(n,e){let t=lA(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function YQ(n,e){let t=lA(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function NQ(n,e){let t=lA(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kQ(n,e){n.uniform1iv(this.addr,e)}function HQ(n,e){n.uniform2iv(this.addr,e)}function _Q(n,e){n.uniform3iv(this.addr,e)}function WQ(n,e){n.uniform4iv(this.addr,e)}function OQ(n,e){n.uniform1uiv(this.addr,e)}function GQ(n,e){n.uniform2uiv(this.addr,e)}function KQ(n,e){n.uniform3uiv(this.addr,e)}function VQ(n,e){n.uniform4uiv(this.addr,e)}function XQ(n,e,t){let i=this.cache,A=e.length,s=mo(t,A);Lt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Do(Bl):r=Ql;for(let o=0;o!==A;++o)t.setTexture2D(e[o]||r,s[o])}function JQ(n,e,t){let i=this.cache,A=e.length,s=mo(t,A);Lt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let r=0;r!==A;++r)t.setTexture3D(e[r]||pl,s[r])}function ZQ(n,e,t){let i=this.cache,A=e.length,s=mo(t,A);Lt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Do(Cl):r=El;for(let o=0;o!==A;++o)t.setTextureCube(e[o]||r,s[o])}function qQ(n,e,t){let i=this.cache,A=e.length,s=mo(t,A);Lt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let r=0;r!==A;++r)t.setTexture2DArray(e[r]||wl,s[r])}function jQ(n){switch(n){case 5126:return RQ;case 35664:return bQ;case 35665:return yQ;case 35666:return zQ;case 35674:return PQ;case 35675:return YQ;case 35676:return NQ;case 5124:case 35670:return kQ;case 35667:case 35671:return HQ;case 35668:case 35672:return _Q;case 35669:case 35673:return WQ;case 5125:return OQ;case 36294:return GQ;case 36295:return KQ;case 36296:return VQ;case 35678:case 36198:case 36298:case 36306:case 35682:return XQ;case 35679:case 36299:case 36307:return JQ;case 35680:case 36300:case 36308:case 36293:return ZQ;case 36289:case 36303:case 36311:case 36292:return qQ}}var Za=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TQ(t.type)}},qa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jQ(t.type)}},ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let A=this.seq;for(let s=0,r=A.length;s!==r;++s){let o=A[s];o.setValue(e,t[o.id],i)}}},Va=/(\w+)(\])?(\[|\.)?/g;function el(n,e){n.seq.push(e),n.map[e.id]=e}function $Q(n,e,t){let i=n.name,A=i.length;for(Va.lastIndex=0;;){let s=Va.exec(i),r=Va.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===A){el(t,c===void 0?new Za(o,n,e):new qa(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new ja(o),el(t,d)),t=d}}}var cA=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);$Q(o,a,this)}let A=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?A.push(r):s.push(r);A.length>0&&(this.seq=A.concat(s))}setValue(e,t,i,A){let s=this.map[t];s!==void 0&&s.setValue(e,i,A)}setOptional(e,t,i){let A=t[i];A!==void 0&&this.setValue(e,i,A)}static upload(e,t,i,A){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=i[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,A)}}static seqWithValue(e,t){let i=[];for(let A=0,s=e.length;A!==s;++A){let r=e[A];r.id in t&&i.push(r)}return i}};function tl(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var eB=37297,tB=0;function iB(n,e){let t=n.split(`
`),i=[],A=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=A;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var il=new We;function nB(n){nt._getMatrix(il,nt.workingColorSpace,n);let e=`mat3( ${il.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case DA:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nl(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+iB(n.getShaderSource(e),o)}else return s}function AB(n,e){let t=nB(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sB={[Ea]:"Linear",[Ma]:"Reinhard",[ma]:"Cineon",[qA]:"ACESFilmic",[Sa]:"AgX",[Ia]:"Neutral",[Da]:"Custom"};function rB(n,e){let t=sB[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Co=new y;function oB(){nt.getLuminanceCoefficients(Co);let n=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aB(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function cB(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hB(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let A=0;A<i;A++){let s=n.getActiveAttrib(e,A),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function os(n){return n!==""}function Al(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lB=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(n){return n.replace(lB,gB)}function gB(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $a(t)}var dB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(n){return n.replace(dB,uB)}function uB(n,e,t,i){let A="";for(let s=parseInt(e);s<parseInt(t);s++)A+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return A}function ol(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var fB={[ZA]:"SHADOWMAP_TYPE_PCF",[sA]:"SHADOWMAP_TYPE_VSM"};function QB(n){return fB[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BB={[sn]:"ENVMAP_MODE_REFRACTION"};function CB(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BB[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wB={[pa]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function pB(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wB[n.combine]||"ENVMAP_BLENDING_NONE"}function EB(n,e,t,i){let A=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=QB(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=CB(t),d=pB(t),g=aB(t),u=cB(s),B=A.createProgram(),m,l,Q=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(os).join(`
`),m.length>0&&(m+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(os).join(`
`),l.length>0&&(l+=`
`)):(m=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),l=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Fi?rB("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,AB("linearToOutputTexel",t.outputColorSpace),oB(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),r=$a(r),r=Al(r,t),r=sl(r,t),o=$a(o),o=Al(o,t),o=sl(o,t),r=rl(r),o=rl(o),t.isRawShaderMaterial!==!0&&(Q=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,l=["#define varying in",t.glslVersion===Na?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Na?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let w=Q+m+r,S=Q+l+o,M=tl(A,A.VERTEX_SHADER,w),x=tl(A,A.FRAGMENT_SHADER,S);A.attachShader(B,M),A.attachShader(B,x),t.index0AttributeName!==void 0?A.bindAttribLocation(B,0,t.index0AttributeName):t.hasPositionAttribute===!0&&A.bindAttribLocation(B,0,"position"),A.linkProgram(B);function D(U){if(n.debug.checkShaderErrors){let v=A.getProgramInfoLog(B)||"",N=A.getShaderInfoLog(M)||"",b=A.getShaderInfoLog(x)||"",H=v.trim(),O=N.trim(),P=b.trim(),Y=!0,V=!0;if(A.getProgramParameter(B,A.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(A,B,M,x);else{let G=nl(A,M,"vertex"),q=nl(A,x,"fragment");Ye("WebGLProgram: Shader Error "+A.getError()+" - VALIDATE_STATUS "+A.getProgramParameter(B,A.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+G+`
`+q)}else H!==""?ke("WebGLProgram: Program Info Log:",H):(O===""||P==="")&&(V=!1);V&&(U.diagnostics={runnable:Y,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:P,prefix:l}})}A.deleteShader(M),A.deleteShader(x),f=new cA(A,B),E=hB(A,B)}let f;this.getUniforms=function(){return f===void 0&&D(this),f};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=A.getProgramParameter(B,eB)),L},this.destroy=function(){i.releaseStatesOfProgram(this),A.deleteProgram(B),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tB++,this.cacheKey=e,this.usedTimes=1,this.program=B,this.vertexShader=M,this.fragmentShader=x,this}var MB=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let A=this._getShaderCacheForMaterial(e);return A.has(t)===!1&&(A.add(t),t.usedTimes++),A.has(i)===!1&&(A.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tc(e),t.set(e,i)),i}},tc=class{constructor(e){this.id=MB++,this.code=e,this.usedTimes=0}};function mB(n){return n===rn||n===As||n===ss}function DB(n,e,t,i,A,s){let r=new UA,o=new ec,a=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(f){return a.add(f),f===0?"uv":`uv${f}`}function B(f,E,L,U,v,N){let b=U.fog,H=v.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?U.environment:null,P=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,Y=e.get(f.envMap||O,P),V=g[f.type],G=i.precision;f.precision!==null&&(G=i.getMaxPrecision(f.precision),G!==f.precision&&ke("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=q!==void 0?q.length:0,k=0;H.morphAttributes.position!==void 0&&(k=1),H.morphAttributes.normal!==void 0&&(k=2),H.morphAttributes.color!==void 0&&(k=3);let ie,z,j,ne;if(V){let me=Ti[V];ie=me.vertexShader,z=me.fragmentShader}else{ie=f.vertexShader,z=f.fragmentShader;let me=o.getVertexShaderStage(f),Xe=o.getFragmentShaderStage(f);o.update(f,me,Xe),j=me.id,ne=Xe.id}let he=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Se=v.isInstancedMesh===!0,Oe=v.isBatchedMesh===!0,Fe=!!f.map,Ge=!!f.matcap,At=!!Y,te=At&&Y.isPMREMTexture===!0,fe=!!f.aoMap,ge=!!f.lightMap,Ue=!!f.bumpMap&&f.wireframe===!1,pe=!!f.normalMap,Ke=!!f.displacementMap,be=!!f.emissiveMap,qe=!!f.metalnessMap,tt=!!f.roughnessMap,rt=f.anisotropy>0,R=f.clearcoat>0,St=f.diffuseRoughness>0,je=f.dispersion>0,ht=f.retroreflectivity>0,de=f.iridescence>0,Mt=f.sheen>0,ze=f.transmission>0,_e=rt&&!!f.anisotropyMap,I=R&&!!f.clearcoatMap,C=R&&!!f.clearcoatNormalMap,_=R&&!!f.clearcoatRoughnessMap,Ae=St&&!!f.diffuseRoughnessMap,ee=de&&!!f.iridescenceMap,ue=de&&!!f.iridescenceThicknessMap,Be=Mt&&!!f.sheenColorMap,Z=Mt&&!!f.sheenRoughnessMap,$=!!f.specularMap,Qe=!!f.specularColorMap,xe=!!f.specularIntensityMap,F=ze&&!!f.transmissionMap,J=ze&&!!f.thicknessMap,se=!!f.gradientMap,le=!!f.alphaMap,Ee=f.alphaTest>0,Me=!!f.alphaHash,Ne=!!f.extensions,re=Fi;f.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ve=te?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Re={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:z,defines:f.defines,customVertexShaderID:j,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Oe,batchingColor:Oe&&v._colorsTexture!==null,instancing:Se,instancingColor:Se&&v.instanceColor!==null,instancingMorph:Se&&v.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Fe,matcap:Ge,envMap:At,envMapMode:At&&Y.mapping,envMapPMREM:te,envMapMaxLod:te?Ve.length-1:null,envMapSize:te?Ve[0].width:null,aoMap:fe,lightMap:ge,bumpMap:Ue,normalMap:pe,displacementMap:Ke,emissiveMap:be,normalMapObjectSpace:pe&&f.normalMapType===Sh,normalMapTangentSpace:pe&&f.normalMapType===ya,packedNormalMap:pe&&f.normalMapType===ya&&mB(f.normalMap.format),metalnessMap:qe,roughnessMap:tt,anisotropy:rt,anisotropyMap:_e,clearcoat:R,clearcoatMap:I,clearcoatNormalMap:C,clearcoatRoughnessMap:_,diffuseRoughness:St,diffuseRoughnessMap:Ae,dispersion:je,retroreflection:ht,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:Mt,sheenColorMap:Be,sheenRoughnessMap:Z,specularMap:$,specularColorMap:Qe,specularIntensityMap:xe,transmission:ze,transmissionMap:F,thicknessMap:J,gradientMap:se,opaque:f.transparent===!1&&f.blending===rA&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:Ee,alphaHash:Me,combine:f.combine,mapUv:Fe&&u(f.map.channel),aoMapUv:fe&&u(f.aoMap.channel),lightMapUv:ge&&u(f.lightMap.channel),bumpMapUv:Ue&&u(f.bumpMap.channel),normalMapUv:pe&&u(f.normalMap.channel),displacementMapUv:Ke&&u(f.displacementMap.channel),emissiveMapUv:be&&u(f.emissiveMap.channel),metalnessMapUv:qe&&u(f.metalnessMap.channel),roughnessMapUv:tt&&u(f.roughnessMap.channel),anisotropyMapUv:_e&&u(f.anisotropyMap.channel),clearcoatMapUv:I&&u(f.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_&&u(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&u(f.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(f.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&u(f.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&u(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(f.sheenRoughnessMap.channel),specularMapUv:$&&u(f.specularMap.channel),specularColorMapUv:Qe&&u(f.specularColorMap.channel),specularIntensityMapUv:xe&&u(f.specularIntensityMap.channel),transmissionMapUv:F&&u(f.transmissionMap.channel),thicknessMapUv:J&&u(f.thicknessMap.channel),alphaMapUv:le&&u(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(pe||rt),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!H.attributes.uv&&(Fe||le),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&pe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:k,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Fe&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===at,decodeVideoTextureEmissive:be&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===at,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===oi,flipSided:f.side===Yt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ne&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&f.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=a.has(1),Re.vertexUv2s=a.has(2),Re.vertexUv3s=a.has(3),a.clear(),Re}function m(f){let E=[];if(f.shaderID?E.push(f.shaderID):(E.push(f.customVertexShaderID),E.push(f.customFragmentShaderID)),f.defines!==void 0)for(let L in f.defines)E.push(L),E.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(l(E,f),Q(E,f)),E.push(f.customProgramCacheKey),E.join()}function l(f,E){f.push(E.precision),f.push(E.outputColorSpace),f.push(E.envMapMode),f.push(E.envMapPMREM),f.push(E.envMapMaxLod),f.push(E.envMapSize),f.push(E.mapUv),f.push(E.alphaMapUv),f.push(E.lightMapUv),f.push(E.aoMapUv),f.push(E.bumpMapUv),f.push(E.normalMapUv),f.push(E.displacementMapUv),f.push(E.emissiveMapUv),f.push(E.metalnessMapUv),f.push(E.roughnessMapUv),f.push(E.anisotropyMapUv),f.push(E.clearcoatMapUv),f.push(E.clearcoatNormalMapUv),f.push(E.clearcoatRoughnessMapUv),f.push(E.diffuseRoughnessMapUv),f.push(E.iridescenceMapUv),f.push(E.iridescenceThicknessMapUv),f.push(E.sheenColorMapUv),f.push(E.sheenRoughnessMapUv),f.push(E.specularMapUv),f.push(E.specularColorMapUv),f.push(E.specularIntensityMapUv),f.push(E.transmissionMapUv),f.push(E.thicknessMapUv),f.push(E.combine),f.push(E.fogExp2),f.push(E.sizeAttenuation),f.push(E.morphTargetsCount),f.push(E.numSunLights),f.push(E.numDirLights),f.push(E.numPointLights),f.push(E.numSpotLights),f.push(E.numSpotLightMaps),f.push(E.numHemiLights),f.push(E.numRectAreaLights),f.push(E.numSunLightShadows),f.push(E.numDirLightShadows),f.push(E.numPointLightShadows),f.push(E.numSpotLightShadows),f.push(E.numSpotLightShadowsWithMaps),f.push(E.numLightProbeGrids),f.push(E.shadowMapType),f.push(E.toneMapping),f.push(E.numClippingPlanes),f.push(E.numClipIntersection),f.push(E.depthPacking)}function Q(f,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function w(f){let E=g[f.type],L;if(E){let U=Ti[E];L=_h.clone(U.uniforms)}else L=f.uniforms;return L}function S(f,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new EB(n,E,f,A),c.push(L),h.set(E,L)),L}function M(f){if(--f.usedTimes===0){let E=c.indexOf(f);c[E]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function x(f){o.remove(f)}function D(){o.dispose()}return{getParameters:B,getProgramCacheKey:m,getUniforms:w,acquireProgram:S,releaseProgram:M,releaseShaderCache:x,programs:c,dispose:D}}function SB(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function A(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:A,dispose:s}}function IB(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function al(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cl(){let n=[],e=0,t=[],i=[],A=[];function s(){e=0,t.length=0,i.length=0,A.length=0}function r(g){let u=0;return g.isInstancedMesh&&(u+=2),g.isSkinnedMesh&&(u+=1),u}function o(g,u,B,m,l,Q){let w=n[e];return w===void 0?(w={id:g.id,object:g,geometry:u,material:B,materialVariant:r(g),groupOrder:m,renderOrder:g.renderOrder,z:l,group:Q},n[e]=w):(w.id=g.id,w.object=g,w.geometry=u,w.material=B,w.materialVariant=r(g),w.groupOrder=m,w.renderOrder=g.renderOrder,w.z=l,w.group=Q),e++,w}function a(g,u,B,m,l,Q,w){w.reversedDepth===!0&&(l=-l);let S=o(g,u,B,m,l,Q);B.transmission>0?i.push(S):B.transparent===!0?A.push(S):t.push(S)}function c(g,u,B,m,l,Q){let w=o(g,u,B,m,l,Q);B.transmission>0?i.unshift(w):B.transparent===!0?A.unshift(w):t.unshift(w)}function h(g,u){t.length>1&&t.sort(g||IB),i.length>1&&i.sort(u||al),A.length>1&&A.sort(u||al)}function d(){for(let g=e,u=n.length;g<u;g++){let B=n[g];if(B.id===null)break;B.id=null,B.object=null,B.geometry=null,B.material=null,B.group=null}}return{opaque:t,transmissive:i,transparent:A,init:s,push:a,unshift:c,finish:d,sort:h}}function UB(){let n=new WeakMap;function e(i,A){let s=n.get(i),r;return s===void 0?(r=new cl,n.set(i,[r])):A>=s.length?(r=new cl,s.push(r)):r=s[A],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function xB(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new y,color:new Pe};break;case"SpotLight":t={position:new y,direction:new y,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new y,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new y,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new y,halfWidth:new y,halfHeight:new y};break}return n[e.id]=t,t}}}function FB(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var LB=0;function vB(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TB(n){let e=new xB,t=FB(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},A=new y,s=new gt,r=new gt;function o(c){let h=0,d=0,g=0,u=0,B=0,m=0,l=0,Q=0,w=0,S=0,M=0,x=0,D=0,f=0,E=0,L=0;c.sort(vB);for(let v=0,N=c.length;v<N;v++){let b=c[v],H=b.color,O=b.intensity,P=b.distance,Y=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===rn?Y=b.shadow.map.texture:Y=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=H.r*O,d+=H.g*O,g+=H.b*O;else if(b.isSunLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,q=t.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[B]=q,i.sunShadowMap[B]=Y;let ce=G.getViewportCount();for(let k=0;k<ce;k++)i.sunShadowMatrix[m+k]=G.getMatrix(k),i.sunShadowCascade[m+k]=G._cascadeData[k];m+=ce,B++}i.sun[u]=V,u++}else if(b.isDirectionalLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,q=t.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[l]=q,i.directionalShadowMap[l]=Y,i.directionalShadowMatrix[l]=b.shadow.matrix,x++}i.directional[l]=V,l++}else if(b.isSpotLight){let V=e.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=P,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,i.spot[w]=V;let G=b.shadow;if(b.map&&(i.spotLightMap[E]=b.map,E++,G.updateMatrices(b),b.castShadow&&L++),i.spotLightMatrix[w]=G.matrix,b.castShadow){let q=t.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[w]=q,i.spotShadowMap[w]=Y,f++}w++}else if(b.isRectAreaLight){let V=e.get(b);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),i.rectArea[S]=V,S++}else if(b.isPointLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){let G=b.shadow,q=t.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[Q]=q,i.pointShadowMap[Q]=Y,i.pointShadowMatrix[Q]=b.shadow.matrix,D++}i.point[Q]=V,Q++}else if(b.isHemisphereLight){let V=e.get(b);V.skyColor.copy(b.color).multiplyScalar(O),V.groundColor.copy(b.groundColor).multiplyScalar(O),i.hemi[M]=V,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=g;let U=i.hash;(U.sunLength!==u||U.directionalLength!==l||U.pointLength!==Q||U.spotLength!==w||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==B||U.numDirectionalShadows!==x||U.numPointShadows!==D||U.numSpotShadows!==f||U.numSpotMaps!==E)&&(i.sun.length=u,i.directional.length=l,i.spot.length=w,i.rectArea.length=S,i.point.length=Q,i.hemi.length=M,i.sunShadow.length=B,i.sunShadowMap.length=B,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=D,i.pointShadowMap.length=D,i.pointShadowMatrix.length=D,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,U.sunLength=u,U.directionalLength=l,U.pointLength=Q,U.spotLength=w,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=B,U.numDirectionalShadows=x,U.numPointShadows=D,U.numSpotShadows=f,U.numSpotMaps=E,i.version=LB++)}function a(c,h){let d=0,g=0,u=0,B=0,m=0,l=0,Q=h.matrixWorldInverse;for(let w=0,S=c.length;w<S;w++){let M=c[w];if(M.isSunLight){let x=i.sun[d];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(Q),d++}else if(M.isDirectionalLight){let x=i.directional[g];x.direction.setFromMatrixPosition(M.matrixWorld),A.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(A),x.direction.transformDirection(Q),g++}else if(M.isSpotLight){let x=i.spot[B];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(Q),x.direction.setFromMatrixPosition(M.matrixWorld),A.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(A),x.direction.transformDirection(Q),B++}else if(M.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(Q),r.identity(),s.copy(M.matrixWorld),s.premultiply(Q),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(Q),u++}else if(M.isHemisphereLight){let x=i.hemi[l];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(Q),l++}}}return{setup:o,setupView:a,state:i}}function hl(n){let e=new TB(n),t=[],i=[],A=[];function s(d){h.camera=d,t.length=0,i.length=0,A.length=0}function r(d){d.isLightProbeGrid?A.push(d):t.push(d)}function o(d){i.push(d)}function a(){e.setup(t),A.sort((d,g)=>d.priority-g.priority||d.id-g.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:A,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function RB(n){let e=new WeakMap;function t(A,s=0){let r=e.get(A),o;return r===void 0?(o=new hl(n),e.set(A,[o])):s>=r.length?(o=new hl(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yB=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zB=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],PB=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],ll=new gt,rs=new y,Xa=new y;function YB(n,e,t){let i=new pn,A=new ae,s=new ae,r=new Qt,o=new Br,a=new Cr,c={},h=t.maxTextureSize,d={[Wi]:Yt,[Yt]:Wi,[oi]:oi},g=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:bB,fragmentShader:yB}),u=g.clone();u.defines.HORIZONTAL_PASS=1;let B=new Rt;B.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Dt(B,g),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ZA;let Q=this.type;this.render=function(D,f,E){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||D.length===0)return;this.type===ih&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ZA);let L=n.getRenderTarget(),U=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Dn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let b=Q!==this.type;b&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(O=>O.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,O=D.length;H<O;H++){let P=D[H],Y=P.shadow;if(Y===void 0){ke("WebGLShadowMap:",P,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;A.copy(Y.mapSize);let V=Y.getFrameExtents();A.multiply(V),s.copy(Y.mapSize),(A.x>h||A.y>h)&&(A.x>h&&(s.x=Math.floor(h/V.x),A.x=s.x*V.x,Y.mapSize.x=s.x),A.y>h&&(s.y=Math.floor(h/V.y),A.y=s.y*V.y,Y.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=G,Y.map===null||b===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===sA){if(P.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new $t(A.x,A.y,{format:rn,type:Bi,minFilter:yt,magFilter:yt,generateMipmaps:!1}),Y.map.texture.name=P.name+".shadowMap",Y.map.depthTexture=new ki(A.x,A.y,ni),Y.map.depthTexture.name=P.name+".shadowMapDepth",Y.map.depthTexture.format=Si,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Et,Y.map.depthTexture.magFilter=Et}else P.isPointLight?(Y.map=new as(A.x),Y.map.depthTexture=new bA(A.x,Qi)):(Y.map=new $t(A.x,A.y),Y.map.depthTexture=new ki(A.x,A.y,Qi)),Y.map.depthTexture.name=P.name+".shadowMap",Y.map.depthTexture.format=Si,this.type===ZA?(Y.map.depthTexture.compareFunction=G?Pa:za,Y.map.depthTexture.minFilter=yt,Y.map.depthTexture.magFilter=yt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Et,Y.map.depthTexture.magFilter=Et);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==A.x||Y.map.height!==A.y)&&Y.map.setSize(A.x,A.y);let q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();P.isPointLight!==!0&&Y.updateMatrices(P,E);let ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let k=0;k<q;k++){let ie=Y.getCamera(k);if(P.isPointLight){let z=Y.camera,j=Y.matrix,ne=P.distance||z.far;ne!==z.far&&(z.far=ne,z.updateProjectionMatrix()),rs.setFromMatrixPosition(P.matrixWorld),z.position.copy(rs),Xa.copy(z.position),Xa.add(zB[k]),z.up.copy(PB[k]),z.lookAt(Xa),z.updateMatrixWorld(),j.makeTranslation(-rs.x,-rs.y,-rs.z),ll.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ll,z.coordinateSystem,z.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,k),n.clear();else{k===0&&(n.setRenderTarget(Y.map),n.clear());let z=Y.getViewport(k);r.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),N.viewport(r)}i=Y.getFrustum(k),M(f,E,ie,P,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===sA&&w(Y,E),Y.needsUpdate=!1}Q=this.type,l.needsUpdate=!1,n.setRenderTarget(L,U,v)};function w(D,f){let E=e.update(m);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,u.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),D.mapPass===null?D.mapPass=new $t(A.x,A.y,{format:rn,type:Bi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(f,null,E,g,m,null),u.uniforms.shadow_pass.value=D.mapPass.texture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(f,null,E,u,m,null)}function S(D,f,E,L){let U=null,v=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(v!==void 0)U=v;else if(U=E.isPointLight===!0?a:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=U.uuid,b=f.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let O=H[b];O===void 0&&(O=U.clone(),H[b]=O,f.addEventListener("dispose",x)),U=O}if(U.visible=f.visible,U.wireframe=f.wireframe,L===sA?U.side=f.shadowSide!==null?f.shadowSide:f.side:U.side=f.shadowSide!==null?f.shadowSide:d[f.side],U.alphaMap=f.alphaMap,U.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,U.map=f.map,U.clipShadows=f.clipShadows,U.clippingPlanes=f.clippingPlanes,U.clipIntersection=f.clipIntersection,U.displacementMap=f.displacementMap,U.displacementScale=f.displacementScale,U.displacementBias=f.displacementBias,U.wireframeLinewidth=f.wireframeLinewidth,U.linewidth=f.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let N=n.properties.get(U);N.light=E}return U}function M(D,f,E,L,U,v){if(D.visible===!1)return;if(D.layers.test(U)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&v===sA)&&(!D.frustumCulled||D.intersectsFrustum(i))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);let H=e.update(D),O=D.material;if(Array.isArray(O)){let P=H.groups;for(let Y=0,V=P.length;Y<V;Y++){let G=P[Y],q=O[G.materialIndex];if(q&&q.visible){let ce=S(D,q,L,v);D.onBeforeShadow(n,D,f,E,H,ce,G),n.renderBufferDirect(E,null,H,ce,D,G),D.onAfterShadow(n,D,f,E,H,ce,G)}}}else if(O.visible){let P=S(D,O,L,v);D.onBeforeShadow(n,D,f,E,H,P,null),n.renderBufferDirect(E,null,H,P,D,null),D.onAfterShadow(n,D,f,E,H,P,null)}}let b=D.children;for(let H=0,O=b.length;H<O;H++)M(b[H],f,E,L,U,v)}function x(D){D.target.removeEventListener("dispose",x);for(let E in c){let L=c[E],U=D.target.uuid;U in L&&(L[U].dispose(),delete L[U])}}}function NB(n,e){function t(){let F=!1,J=new Qt,se=null,le=new Qt(0,0,0,0);return{setMask:function(Ee){se!==Ee&&!F&&(n.colorMask(Ee,Ee,Ee,Ee),se=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Me,Ne,re,Ve){Ve===!0&&(Ee*=re,Me*=re,Ne*=re),J.set(Ee,Me,Ne,re),le.equals(J)===!1&&(n.clearColor(Ee,Me,Ne,re),le.copy(J))},reset:function(){F=!1,se=null,le.set(-1,0,0,0)}}}function i(){let F=!1,J=!1,se=null,le=null,Ee=null;return{setReversed:function(Me){if(J!==Me){let Ne=e.get("EXT_clip_control");Me?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),J=Me;let re=Ee;Ee=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(Me){Me?oe(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Me){se!==Me&&!F&&(n.depthMask(Me),se=Me)},setFunc:function(Me){if(J&&(Me=zh[Me]),le!==Me){switch(Me){case Xs:n.depthFunc(n.NEVER);break;case Js:n.depthFunc(n.ALWAYS);break;case Zs:n.depthFunc(n.LESS);break;case Xn:n.depthFunc(n.LEQUAL);break;case qs:n.depthFunc(n.EQUAL);break;case js:n.depthFunc(n.GEQUAL);break;case $s:n.depthFunc(n.GREATER);break;case er:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Me}},setLocked:function(Me){F=Me},setClear:function(Me){Ee!==Me&&(Ee=Me,J&&(Me=1-Me),n.clearDepth(Me))},reset:function(){F=!1,se=null,le=null,Ee=null,J=!1}}}function A(){let F=!1,J=null,se=null,le=null,Ee=null,Me=null,Ne=null,re=null,Ve=null;return{setTest:function(Re){F||(Re?oe(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(Re){J!==Re&&!F&&(n.stencilMask(Re),J=Re)},setFunc:function(Re,me,Xe){(se!==Re||le!==me||Ee!==Xe)&&(n.stencilFunc(Re,me,Xe),se=Re,le=me,Ee=Xe)},setOp:function(Re,me,Xe){(Me!==Re||Ne!==me||re!==Xe)&&(n.stencilOp(Re,me,Xe),Me=Re,Ne=me,re=Xe)},setLocked:function(Re){F=Re},setClear:function(Re){Ve!==Re&&(n.clearStencil(Re),Ve=Re)},reset:function(){F=!1,J=null,se=null,le=null,Ee=null,Me=null,Ne=null,re=null,Ve=null}}}let s=new t,r=new i,o=new A,a={},c=new WeakMap,h={},d={},g={},u=new WeakMap,B=[],m=null,l=!1,Q=null,w=null,S=null,M=null,x=null,D=null,f=null,E=new Pe(0,0,0),L=0,U=!1,v=null,N=null,b=null,H=null,O=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=V>=2);let q=null,ce={},k=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),z=new Qt().fromArray(k),j=new Qt().fromArray(ie);function ne(F,J,se,le){let Ee=new Uint8Array(4),Me=n.createTexture();n.bindTexture(F,Me),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<se;Ne++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(J+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Me}let he={};he[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),r.setFunc(Xn),pe(!1),Ke(ua),oe(n.CULL_FACE),ge(Dn);function oe(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Se(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Oe(F,J){return F===n.FRAMEBUFFER?g[n.DRAW_FRAMEBUFFER]===J&&g[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),g[n.DRAW_FRAMEBUFFER]=J,g[n.READ_FRAMEBUFFER]=J,!0):g[F]===J?!1:(n.bindFramebuffer(F,J),g[F]=J,!0)}function Fe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),g[F]||null}function Ge(F,J){let se=B,le=!1;if(F){se=u.get(J),se===void 0&&(se=[],u.set(J,se));let Ee=F.textures;if(se.length!==Ee.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ne=Ee.length;Me<Ne;Me++)se[Me]=n.COLOR_ATTACHMENT0+Me;se.length=Ee.length,le=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,le=!0);le&&n.drawBuffers(se)}function At(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let te={[Sn]:n.FUNC_ADD,[Ah]:n.FUNC_SUBTRACT,[sh]:n.FUNC_REVERSE_SUBTRACT};te[rh]=n.MIN,te[oh]=n.MAX;let fe={[ah]:n.ZERO,[ch]:n.ONE,[hh]:n.SRC_COLOR,[Ca]:n.SRC_ALPHA,[Qh]:n.SRC_ALPHA_SATURATE,[uh]:n.DST_COLOR,[gh]:n.DST_ALPHA,[lh]:n.ONE_MINUS_SRC_COLOR,[wa]:n.ONE_MINUS_SRC_ALPHA,[fh]:n.ONE_MINUS_DST_COLOR,[dh]:n.ONE_MINUS_DST_ALPHA,[Bh]:n.CONSTANT_COLOR,[Ch]:n.ONE_MINUS_CONSTANT_COLOR,[wh]:n.CONSTANT_ALPHA,[ph]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(F,J,se,le,Ee,Me,Ne,re,Ve,Re){if(F===Dn){l===!0&&(Se(n.BLEND),l=!1);return}if(l===!1&&(oe(n.BLEND),l=!0),F!==nh){if(F!==Q||Re!==U){if((w!==Sn||x!==Sn)&&(n.blendEquation(n.FUNC_ADD),w=Sn,x=Sn),Re)switch(F){case rA:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFunc(n.ONE,n.ONE);break;case Qa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ba:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case rA:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qa:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ba:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}S=null,M=null,D=null,f=null,E.set(0,0,0),L=0,Q=F,U=Re}return}Ee=Ee||J,Me=Me||se,Ne=Ne||le,(J!==w||Ee!==x)&&(n.blendEquationSeparate(te[J],te[Ee]),w=J,x=Ee),(se!==S||le!==M||Me!==D||Ne!==f)&&(n.blendFuncSeparate(fe[se],fe[le],fe[Me],fe[Ne]),S=se,M=le,D=Me,f=Ne),(re.equals(E)===!1||Ve!==L)&&(n.blendColor(re.r,re.g,re.b,Ve),E.copy(re),L=Ve),Q=F,U=!1}function Ue(F,J){F.side===oi?Se(n.CULL_FACE):oe(n.CULL_FACE);let se=F.side===Yt;J&&(se=!se),pe(se),F.blending===rA&&F.transparent===!1?ge(Dn):ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let le=F.stencilWrite;o.setTest(le),le&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function Ke(F){F!==eh?(oe(n.CULL_FACE),F!==N&&(F===ua?n.cullFace(n.BACK):F===th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),N=F}function be(F){F!==b&&(Y&&n.lineWidth(F),b=F)}function qe(F,J,se){F?(oe(n.POLYGON_OFFSET_FILL),(H!==J||O!==se)&&(H=J,O=se,r.getReversed()&&(J=-J,se=-se),n.polygonOffset(J,se))):Se(n.POLYGON_OFFSET_FILL)}function tt(F){F?oe(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function rt(F){F===void 0&&(F=n.TEXTURE0+P-1),q!==F&&(n.activeTexture(F),q=F)}function R(F,J,se){se===void 0&&(q===null?se=n.TEXTURE0+P-1:se=q);let le=ce[se];le===void 0&&(le={type:void 0,texture:void 0},ce[se]=le),(le.type!==F||le.texture!==J)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(F,J||he[F]),le.type=F,le.texture=J)}function St(){let F=ce[q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function de(){try{n.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function I(){try{n.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function C(){try{n.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function _(){try{n.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ae(){try{n.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ee(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function ue(F,J){d[F]!==J&&(n.pixelStorei(F,J),d[F]=J)}function Be(F){z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function Z(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function $(F,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let le=se.get(F);le===void 0&&(le=n.getUniformBlockIndex(J,F.name),n.uniformBlockBinding(J,le,le),se.set(F,le))}function Qe(F,J,se){let Ee=c.get(J).get(F);a[Ee]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,se),a[Ee]=se)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,ce={},g={},a={},u=new WeakMap,B=[],m=null,l=!1,Q=null,w=null,S=null,M=null,x=null,D=null,f=null,E=new Pe(0,0,0),L=0,U=!1,v=null,N=null,b=null,H=null,O=null,z.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:oe,disable:Se,bindFramebuffer:Oe,getBoundFramebuffer:Fe,drawBuffers:Ge,useProgram:At,setBlending:ge,setMaterial:Ue,setFlipSided:pe,setCullFace:Ke,setLineWidth:be,setPolygonOffset:qe,setScissorTest:tt,activeTexture:rt,bindTexture:R,unbindTexture:St,compressedTexImage2D:je,compressedTexImage3D:ht,texImage2D:_,texImage3D:Ae,pixelStorei:ue,getParameter:ee,updateUBOMapping:$,uniformBlockBinding:Qe,texStorage2D:I,texStorage3D:C,texSubImage2D:de,texSubImage3D:Mt,compressedTexSubImage2D:ze,compressedTexSubImage3D:_e,scissor:Be,viewport:Z,reset:xe}}function kB(n,e,t,i,A,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set,g,u=new WeakMap,B=new Set,m=new FinalizationRegistry(I=>B.delete(I)),l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function Q(I,C){return l?new OffscreenCanvas(I,C):Jn("canvas")}function w(I,C,_){let Ae=1,ee=_e(I);if((ee.width>_||ee.height>_)&&(Ae=_/Math.max(ee.width,ee.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(Ae*ee.width),Be=Math.floor(Ae*ee.height);g===void 0&&(g=Q(ue,Be));let Z=C?Q(ue,Be):g;return Z.width=ue,Z.height=Be,Z.getContext("2d").drawImage(I,0,0,ue,Be),ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+Be+")."),Z}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function S(I){return I.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(I,C,_,Ae,ee,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Be;Ae&&(Be=e.get("EXT_texture_norm16"),Be||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=C;if(C===n.RED&&(_===n.FLOAT&&(Z=n.R32F),_===n.HALF_FLOAT&&(Z=n.R16F),_===n.UNSIGNED_BYTE&&(Z=n.R8),_===n.UNSIGNED_SHORT&&Be&&(Z=Be.R16_EXT),_===n.SHORT&&Be&&(Z=Be.R16_SNORM_EXT)),C===n.RED_INTEGER&&(_===n.UNSIGNED_BYTE&&(Z=n.R8UI),_===n.UNSIGNED_SHORT&&(Z=n.R16UI),_===n.UNSIGNED_INT&&(Z=n.R32UI),_===n.BYTE&&(Z=n.R8I),_===n.SHORT&&(Z=n.R16I),_===n.INT&&(Z=n.R32I)),C===n.RG&&(_===n.FLOAT&&(Z=n.RG32F),_===n.HALF_FLOAT&&(Z=n.RG16F),_===n.UNSIGNED_BYTE&&(Z=n.RG8),_===n.UNSIGNED_SHORT&&Be&&(Z=Be.RG16_EXT),_===n.SHORT&&Be&&(Z=Be.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(_===n.UNSIGNED_BYTE&&(Z=n.RG8UI),_===n.UNSIGNED_SHORT&&(Z=n.RG16UI),_===n.UNSIGNED_INT&&(Z=n.RG32UI),_===n.BYTE&&(Z=n.RG8I),_===n.SHORT&&(Z=n.RG16I),_===n.INT&&(Z=n.RG32I)),C===n.RGB_INTEGER&&(_===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),_===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),_===n.UNSIGNED_INT&&(Z=n.RGB32UI),_===n.BYTE&&(Z=n.RGB8I),_===n.SHORT&&(Z=n.RGB16I),_===n.INT&&(Z=n.RGB32I)),C===n.RGBA_INTEGER&&(_===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),_===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),_===n.UNSIGNED_INT&&(Z=n.RGBA32UI),_===n.BYTE&&(Z=n.RGBA8I),_===n.SHORT&&(Z=n.RGBA16I),_===n.INT&&(Z=n.RGBA32I)),C===n.RGB&&(_===n.UNSIGNED_SHORT&&Be&&(Z=Be.RGB16_EXT),_===n.SHORT&&Be&&(Z=Be.RGB16_SNORM_EXT),_===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),_===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),C===n.RGBA){let $=ue?DA:nt.getTransfer(ee);_===n.FLOAT&&(Z=n.RGBA32F),_===n.HALF_FLOAT&&(Z=n.RGBA16F),_===n.UNSIGNED_BYTE&&(Z=$===at?n.SRGB8_ALPHA8:n.RGBA8),_===n.UNSIGNED_SHORT&&Be&&(Z=Be.RGBA16_EXT),_===n.SHORT&&Be&&(Z=Be.RGBA16_SNORM_EXT),_===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),_===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function f(I,C){let _;return I?C===null||C===Qi||C===Un?_=n.DEPTH24_STENCIL8:C===ni?_=n.DEPTH32F_STENCIL8:C===oA&&(_=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Qi||C===Un?_=n.DEPTH_COMPONENT24:C===ni?_=n.DEPTH_COMPONENT32F:C===oA&&(_=n.DEPTH_COMPONENT16),_}function E(I,C){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Et&&I.minFilter!==yt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function L(I){let C=new WeakRef(I);i.get(I).__ref=C,B.add(C),m.register(I,C,C)}function U(I){let C=i.get(I).__ref;C!==void 0&&(B.delete(C),m.unregister(C))}function v(I){b(I.target)}function N(I){H(I.target)}function b(I){I.removeEventListener("dispose",v),U(I),P(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function H(I){I.removeEventListener("dispose",N),U(I),V(I)}function O(){for(let I of B){let C=I.deref();C!==void 0&&(C.isRenderTarget===!0?H(C):b(C))}B.clear(),d.clear()}function P(I){let C=i.get(I);if(C.__webglInit===void 0)return;let _=I.source,Ae=u.get(_);if(Ae){let ee=Ae[C.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&Y(I),Object.keys(Ae).length===0&&u.delete(_)}i.remove(I)}function Y(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let _=I.source,Ae=u.get(_);delete Ae[C.__cacheKey],r.memory.textures--}function V(I){let C=i.get(I);C.__depthDisposeCallback&&C.__depthDisposeCallback();let _=I.depthTexture;if(_&&_.renderTarget===I&&b(_),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let ue=0;ue<C.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(C.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)n.deleteFramebuffer(C.__webglFramebuffer[ee]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ae=I.textures;for(let ee=0,ue=Ae.length;ee<ue;ee++){let Be=i.get(Ae[ee]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),r.memory.textures--),i.remove(Ae[ee])}i.remove(I)}let G=0;function q(){G=0}function ce(){return G}function k(I){G=I}function ie(){let I=G;return I>=A.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+A.maxTextures),G+=1,I}function z(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.mipmapsAutoUpdate),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function j(I,C){let _=i.get(I);if(I.isVideoTexture&&Mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&_.__version!==I.version){let Ae=I.image;if(Ae===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(_,I,C);return}}else I.isExternalTexture&&(_.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,_.__webglTexture,n.TEXTURE0+C)}function ne(I,C){let _=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&_.__version!==I.version){ge(_,I,C);return}else I.isExternalTexture&&(_.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,_.__webglTexture,n.TEXTURE0+C)}function he(I,C){let _=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&_.__version!==I.version){ge(_,I,C);return}t.bindTexture(n.TEXTURE_3D,_.__webglTexture,n.TEXTURE0+C)}function oe(I,C){let _=i.get(I);if(I.version>0&&_.__version!==I.version){Ue(_,I,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+C)}let Se={[tr]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[ir]:n.MIRRORED_REPEAT},Oe={[Et]:n.NEAREST,[vr]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[mh]:n.LINEAR_MIPMAP_NEAREST,[In]:n.LINEAR_MIPMAP_LINEAR},Fe={[Uh]:n.NEVER,[Ya]:n.ALWAYS,[xh]:n.LESS,[za]:n.LEQUAL,[Fh]:n.EQUAL,[Pa]:n.GEQUAL,[Lh]:n.GREATER,[vh]:n.NOTEQUAL};function Ge(I,C){let _=C.magFilter,Ae=C.minFilter;if(C.type===ni&&C.format!==Si&&C.format!==Li&&e.has("OES_texture_float_linear")===!1&&((_!==Et||Ae!==Et&&Ae!==vr)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_=Et,Ae=Ae!==Et&&Ae!==yt&&C.mipmaps.length>0?vr:Et),n.texParameteri(I,n.TEXTURE_WRAP_S,Se[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Se[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Se[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Oe[_]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Oe[Ae]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Fe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Et||C.minFilter!==xa&&C.minFilter!==In||C.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,A.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function At(I,C){let _=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",v),L(C));let Ae=C.source,ee=u.get(Ae);ee===void 0&&(ee={},u.set(Ae,ee));let ue=z(C);if(ue!==I.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,_=!0),ee[ue].usedTimes++;let Be=ee[I.__cacheKey];Be!==void 0&&(ee[I.__cacheKey].usedTimes--,Be.usedTimes===0&&Y(C)),I.__cacheKey=ue,I.__webglTexture=ee[ue].texture}return _}function te(I,C,_){return Math.floor(Math.floor(I/_)/C)}function fe(I,C,_,Ae){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,_,Ae,C.data);else{ue.sort((xe,F)=>xe.start-F.start);let Be=0;for(let xe=1;xe<ue.length;xe++){let F=ue[Be],J=ue[xe],se=F.start+F.count,le=te(J.start,C.width,4),Ee=te(F.start,C.width,4);J.start<=se+1&&le===Ee&&te(J.start+J.count-1,C.width,4)===le?F.count=Math.max(F.count,J.start+J.count-F.start):(++Be,ue[Be]=J)}ue.length=Be+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),Qe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let xe=0,F=ue.length;xe<F;xe++){let J=ue[xe],se=Math.floor(J.start/4),le=Math.ceil(J.count/4),Ee=se%C.width,Me=Math.floor(se/C.width),Ne=le,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Me,Ne,re,_,Ae,C.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,Qe)}}function ge(I,C,_){let Ae=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ae=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ae=n.TEXTURE_3D);let ee=At(I,C),ue=C.source;t.bindTexture(Ae,I.__webglTexture,n.TEXTURE0+_);let Be=i.get(ue);if(ue.version!==Be.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+_),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let re=nt.getPrimaries(nt.workingColorSpace),Ve=C.colorSpace===wi?null:nt.getPrimaries(C.colorSpace),Re=C.colorSpace===wi||re===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let $=w(C.image,!1,A.maxTextureSize);$=ze(C,$);let Qe=s.convert(C.format,C.colorSpace),xe=s.convert(C.type),F=D(C.internalFormat,Qe,xe,C.normalized,C.colorSpace,C.isVideoTexture);Ge(Ae,C);let J,se=C.mipmaps,le=C.isVideoTexture!==!0,Ee=Be.__version===void 0||ee===!0,Me=ue.dataReady,Ne=E(C,$);if(C.isDepthTexture)F=f(C.format===Li,C.type),Ee&&(le?t.texStorage2D(n.TEXTURE_2D,1,F,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,Qe,xe,null));else if(C.isDataTexture)if(se.length>0){le&&Ee&&t.texStorage2D(n.TEXTURE_2D,Ne,F,se[0].width,se[0].height);for(let re=0,Ve=se.length;re<Ve;re++)J=se[re],le?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,Qe,xe,J.data):t.texImage2D(n.TEXTURE_2D,re,F,J.width,J.height,0,Qe,xe,J.data);C.generateMipmaps=!1}else le?(Ee&&t.texStorage2D(n.TEXTURE_2D,Ne,F,$.width,$.height),Me&&fe(C,$,Qe,xe)):t.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,Qe,xe,$.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){le&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,F,se[0].width,se[0].height,$.depth);for(let re=0,Ve=se.length;re<Ve;re++)if(J=se[re],C.format!==Ci)if(Qe!==null)if(le){if(Me)if(C.layerUpdates.size>0){let Re=Ka(J.width,J.height,C.format,C.type);for(let me of C.layerUpdates){let Xe=J.data.subarray(me*Re/J.data.BYTES_PER_ELEMENT,(me+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,me,J.width,J.height,1,Qe,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,$.depth,Qe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,F,J.width,J.height,$.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,$.depth,Qe,xe,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,F,J.width,J.height,$.depth,0,Qe,xe,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{le&&Ee&&t.texStorage2D(n.TEXTURE_2D,Ne,F,se[0].width,se[0].height);for(let re=0,Ve=se.length;re<Ve;re++)J=se[re],C.format!==Ci?Qe!==null?le?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,Qe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,F,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,Qe,xe,J.data):t.texImage2D(n.TEXTURE_2D,re,F,J.width,J.height,0,Qe,xe,J.data)}else if(C.isDataArrayTexture)if(le){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,F,$.width,$.height,$.depth),Me)if(C.layerUpdates.size>0){let re=Ka($.width,$.height,C.format,C.type);for(let Ve of C.layerUpdates){let Re=$.data.subarray(Ve*re/$.data.BYTES_PER_ELEMENT,(Ve+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ve,$.width,$.height,1,Qe,xe,Re)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Qe,xe,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,$.width,$.height,$.depth,0,Qe,xe,$.data);else if(C.isData3DTexture)le?(Ee&&t.texStorage3D(n.TEXTURE_3D,Ne,F,$.width,$.height,$.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Qe,xe,$.data)):t.texImage3D(n.TEXTURE_3D,0,F,$.width,$.height,$.depth,0,Qe,xe,$.data);else if(C.isFramebufferTexture){if(Ee)if(le)t.texStorage2D(n.TEXTURE_2D,Ne,F,$.width,$.height);else{let re=$.width,Ve=$.height;for(let Re=0;Re<Ne;Re++)t.texImage2D(n.TEXTURE_2D,Re,F,re,Ve,0,Qe,xe,null),re>>=1,Ve>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==re){re.appendChild($),d.add(C),re.onpaint=Xe=>{let It=Xe.changedElements;for(let ai of d)It.includes(ai.image)&&(ai.needsUpdate=!0)},re.requestPaint();return}let Ve;try{Ve=re.getElementImageDefaultSize($)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;re.requestPaint();return}let Re=Math.ceil(Ve.width),me=Math.ceil(Ve.height);if(Re===0||me===0)return;(Ee||I.__width!==Re||I.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,me,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Re,I.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Re,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&Ee){let re=_e(se[0]);t.texStorage2D(n.TEXTURE_2D,Ne,F,re.width,re.height)}for(let re=0,Ve=se.length;re<Ve;re++)J=se[re],le?Me&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Qe,xe,J):t.texImage2D(n.TEXTURE_2D,re,F,Qe,xe,J);C.generateMipmaps=!1}else if(le){if(Ee){let re=_e($);t.texStorage2D(n.TEXTURE_2D,Ne,F,re.width,re.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Qe,xe,$)}else t.texImage2D(n.TEXTURE_2D,0,F,Qe,xe,$);S(C)&&C.mipmapsAutoUpdate===!0&&M(Ae),Be.__version=ue.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Ue(I,C,_){if(C.image.length!==6)return;let Ae=At(I,C),ee=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+_);let ue=i.get(ee);if(ee.version!==ue.__version||Ae===!0){t.activeTexture(n.TEXTURE0+_);let Be=nt.getPrimaries(nt.workingColorSpace),Z=C.colorSpace===wi?null:nt.getPrimaries(C.colorSpace),$=C.colorSpace===wi||Be===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Qe=C.isCompressedTexture||C.image[0].isCompressedTexture,xe=C.image[0]&&C.image[0].isDataTexture,F=[];for(let me=0;me<6;me++)!Qe&&!xe?F[me]=w(C.image[me],!0,A.maxCubemapSize):F[me]=xe?C.image[me].image:C.image[me],F[me]=ze(C,F[me]);let J=F[0],se=s.convert(C.format,C.colorSpace),le=s.convert(C.type),Ee=D(C.internalFormat,se,le,C.normalized,C.colorSpace),Me=C.isVideoTexture!==!0,Ne=ue.__version===void 0||Ae===!0,re=ee.dataReady,Ve=E(C,J);Ge(n.TEXTURE_CUBE_MAP,C);let Re;if(C.isDepthTexture){if(Ee=f(C.format===Li,C.type),Ne)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ee,J.width,J.height,0,se,le,null)}else if(Qe){Me&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,Ee,J.width,J.height);for(let me=0;me<6;me++){Re=F[me].mipmaps;for(let Xe=0;Xe<Re.length;Xe++){let It=Re[Xe];C.format!==Ci?se!==null?Me?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,It.width,It.height,se,It.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Ee,It.width,It.height,0,It.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,It.width,It.height,se,le,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Ee,It.width,It.height,0,se,le,It.data)}}}else{if(Re=C.mipmaps,Me&&Ne){Re.length>0&&Ve++;let me=_e(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,Ee,me.width,me.height)}for(let me=0;me<6;me++)if(xe){Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,F[me].width,F[me].height,se,le,F[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ee,F[me].width,F[me].height,0,se,le,F[me].data);for(let Xe=0;Xe<Re.length;Xe++){let ai=Re[Xe].image[me].image;Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,ai.width,ai.height,se,le,ai.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Ee,ai.width,ai.height,0,se,le,ai.data)}}else{Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,se,le,F[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ee,se,le,F[me]);for(let Xe=0;Xe<Re.length;Xe++){let It=Re[Xe];Me?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,se,le,It.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Ee,se,le,It.image[me])}}}S(C)&&C.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ue.__version=ee.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function pe(I,C,_,Ae,ee,ue){let Be=s.convert(_.format,_.colorSpace),Z=s.convert(_.type),$=D(_.internalFormat,Be,Z,_.normalized,_.colorSpace),Qe=i.get(C),xe=i.get(_);if(xe.__renderTarget=C,!Qe.__hasExternalTextures){let F=Math.max(1,C.width>>ue),J=Math.max(1,C.height>>ue);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,$,F,J,C.depth,0,Be,Z,null):t.texImage2D(ee,ue,$,F,J,0,Be,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,ee,xe.__webglTexture,0,ht(C)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ae,ee,xe.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(I,C,_){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let Ae=C.depthTexture,ee=Ae&&Ae.isDepthTexture?Ae.type:null,ue=f(C.stencilBuffer,ee),Be=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),ue,C.width,C.height):_?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),ue,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,I)}else{let Ae=C.textures;for(let ee=0;ee<Ae.length;ee++){let ue=Ae[ee],Be=s.convert(ue.format,ue.colorSpace),Z=s.convert(ue.type),$=D(ue.internalFormat,Be,Z,ue.normalized,ue.colorSpace);de(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),$,C.width,C.height):_?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(I,C,_){let Ae=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(C.depthTexture);ee.__renderTarget=C;let ue=Ae?C.depthTexture.image[0]:C.depthTexture.image;(!ee.__webglTexture||ue.width!==C.width||ue.height!==C.height)&&(ue.width=C.width,ue.height=C.height,C.depthTexture.needsUpdate=!0),Ae?oe(C.depthTexture,0):j(C.depthTexture,0);let Be=ee.__webglTexture,Z=ht(C),$=Ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+_:n.TEXTURE_2D,Qe=C.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Si)de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Qe,$,Be,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Qe,$,Be,0);else if(C.depthTexture.format===Li)de(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Qe,$,Be,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,Qe,$,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(I){let C=i.get(I),_=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let Ae=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ae){let ee=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ae.removeEventListener("dispose",ee)};Ae.addEventListener("dispose",ee),C.__depthDisposeCallback=ee}C.__boundDepthTexture=Ae}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(_)for(let Ae=0;Ae<6;Ae++)be(C.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?be(C.__webglFramebuffer[0],I,0):be(C.__webglFramebuffer,I,0);else if(_){C.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Ae]),C.__webglDepthbuffer[Ae]===void 0)C.__webglDepthbuffer[Ae]=n.createRenderbuffer(),Ke(C.__webglDepthbuffer[Ae],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer[Ae];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ke(C.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(I,C,_){let Ae=i.get(I);C!==void 0&&pe(Ae.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),_!==void 0&&qe(I)}function rt(I){let C=I.texture,_=i.get(I),Ae=i.get(C);I.addEventListener("dispose",N),L(I);let ee=I.textures,ue=I.isWebGLCubeRenderTarget===!0,Be=ee.length>1;if(Be||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture()),Ae.__version=C.version,r.memory.textures++),ue){_.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(C.mipmaps.length>0){_.__webglFramebuffer[Z]=[];for(let $=0;$<C.mipmaps.length;$++)_.__webglFramebuffer[Z][$]=n.createFramebuffer()}else _.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(C.mipmaps.length>0){_.__webglFramebuffer=[];for(let Z=0;Z<C.mipmaps.length;Z++)_.__webglFramebuffer[Z]=n.createFramebuffer()}else _.__webglFramebuffer=n.createFramebuffer();if(Be)for(let Z=0,$=ee.length;Z<$;Z++){let Qe=i.get(ee[Z]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&de(I)===!1){_.__webglMultisampledFramebuffer=n.createFramebuffer(),_.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let $=ee[Z];_.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,_.__webglColorRenderbuffer[Z]);let Qe=s.convert($.format,$.colorSpace),xe=s.convert($.type),F=D($.internalFormat,Qe,xe,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),J=ht(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,F,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,_.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(_.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(_.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,C);for(let Z=0;Z<6;Z++)if(C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)pe(_.__webglFramebuffer[Z][$],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else pe(_.__webglFramebuffer[Z],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(C)?M(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let Z=0,$=ee.length;Z<$;Z++){let Qe=ee[Z],xe=i.get(Qe),F=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,xe.__webglTexture),Ge(F,Qe),pe(_.__webglFramebuffer,I,Qe,n.COLOR_ATTACHMENT0+Z,F,0),S(Qe)&&M(F)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,Ae.__webglTexture),Ge(Z,C),C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)pe(_.__webglFramebuffer[$],I,C,n.COLOR_ATTACHMENT0,Z,$);else pe(_.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,Z,0);S(C)?M(Z):C.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&qe(I)}function R(I){let C=I.textures;for(let _=0,Ae=C.length;_<Ae;_++){let ee=C[_];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let ue=x(I),Be=i.get(ee).__webglTexture;t.bindTexture(ue,Be),M(ue),t.unbindTexture()}}}let St=[];function je(I){if(I.samples>0){if(de(I)===!1){let C=I.textures,_=I.width,Ae=I.height,ee=n.COLOR_BUFFER_BIT,ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(I),Z=C.length>1;if(Z)for(let Qe=0;Qe<C.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Qe=0;Qe<C.length;Qe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Qe]);let xe=i.get(C[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,_,Ae,0,0,_,Ae,ee,n.NEAREST),a===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+Qe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&St.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let Qe=0;Qe<C.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Qe]);let xe=i.get(C[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&a){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ht(I){return Math.min(A.maxSamples,I.samples)}function de(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(I){let C=r.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function ze(I,C){let _=I.colorSpace,Ae=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||_!==mA&&_!==wi&&(nt.getTransfer(_)===at?(Ae!==Ci||ee!==ii)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",_)),C}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=q,this.getTextureUnits=ce,this.setTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=ne,this.setTexture3D=he,this.setTextureCube=oe,this.rebindTextures=tt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=de,this.dispose=O}function HB(n,e){function t(i,A=wi){let s,r=nt.getTransfer(A);if(i===ii)return n.UNSIGNED_BYTE;if(i===Rr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===br)return n.UNSIGNED_SHORT_5_5_5_1;if(i===va)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ta)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fa)return n.BYTE;if(i===La)return n.SHORT;if(i===oA)return n.UNSIGNED_SHORT;if(i===Tr)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===Ra)return n.ALPHA;if(i===ba)return n.RGB;if(i===Ci)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===yr)return n.RED;if(i===zr)return n.RED_INTEGER;if(i===rn)return n.RG;if(i===Pr)return n.RG_INTEGER;if(i===Yr)return n.RGBA_INTEGER;if(i===es||i===ts||i===is||i===ns)if(r===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===es)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===es)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ts)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nr||i===kr||i===Hr||i===_r)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_r)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wr||i===Or||i===Gr||i===Kr||i===Vr||i===As||i===Xr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wr||i===Or)return r===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gr)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kr)return s.COMPRESSED_R11_EAC;if(i===Vr)return s.COMPRESSED_SIGNED_R11_EAC;if(i===As)return s.COMPRESSED_RG11_EAC;if(i===Xr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jr||i===Zr||i===qr||i===jr||i===$r||i===eo||i===to||i===io||i===no||i===Ao||i===so||i===ro||i===oo||i===ao)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jr)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zr)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qr)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jr)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$r)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ao)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===so)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ro)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ao)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===co||i===ho||i===lo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===co)return r===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===go||i===uo||i===ss||i===fo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===go)return s.COMPRESSED_RED_RGTC1_EXT;if(i===uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ss)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Un?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _B=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WB=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yA(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:_B,fragmentShader:WB,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new iA(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Ii{constructor(e,t){super();let i=this,A=null,s=1,r=null,o="local-floor",a=1,c=null,h=null,d=null,g=null,u=null,B=null,m=typeof XRWebGLBinding<"u",l=new ic,Q={},w=t.getContextAttributes(),S=null,M=null,x=[],D=[],f=new ae,E=null,L=null,U=new Xt;U.viewport=new Qt;let v=new Xt;v.viewport=new Qt;let N=[U,v],b=new Lr,H=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=x[z];return j===void 0&&(j=new jn,x[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=x[z];return j===void 0&&(j=new jn,x[z]=j),j.getGripSpace()},this.getHand=function(z){let j=x[z];return j===void 0&&(j=new jn,x[z]=j),j.getHandSpace()};function P(z){let j=D.indexOf(z.inputSource);if(j===-1)return;let ne=x[j];ne!==void 0&&(ne.update(z.inputSource,z.frame,c||r),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function Y(){A.removeEventListener("select",P),A.removeEventListener("selectstart",P),A.removeEventListener("selectend",P),A.removeEventListener("squeeze",P),A.removeEventListener("squeezestart",P),A.removeEventListener("squeezeend",P),A.removeEventListener("end",Y),A.removeEventListener("inputsourceschange",V);for(let z=0;z<x.length;z++){let j=D[z];j!==null&&(D[z]=null,x[z].disconnect(j))}H=null,O=null,l.reset();for(let z in Q)delete Q[z];if(e.setRenderTarget(S),u=null,g=null,d=null,A=null,M=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(f.width,f.height,!1),L!==null){let z=L.camera;z.fov=L.fov,z.zoom=L.zoom,z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(A,t)),d},this.getFrame=function(){return B},this.getSession=function(){return A},this.setSession=async function(z){if(A=z,A!==null){if(S=e.getRenderTarget(),A.addEventListener("select",P),A.addEventListener("selectstart",P),A.addEventListener("selectend",P),A.addEventListener("squeeze",P),A.addEventListener("squeezestart",P),A.addEventListener("squeezeend",P),A.addEventListener("end",Y),A.addEventListener("inputsourceschange",V),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(f),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,he=null,oe=null;w.depth&&(oe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=w.stencil?Li:Si,he=w.stencil?Un:Qi);let Se={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};d=this.getBinding(),g=d.createProjectionLayer(Se),A.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),M=new $t(g.textureWidth,g.textureHeight,{format:Ci,type:ii,depthTexture:new ki(g.textureWidth,g.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ne={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(A,t,ne),A.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new $t(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await A.requestReferenceSpace(o),ie.setContext(A),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(A!==null)return A.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function V(z){for(let j=0;j<z.removed.length;j++){let ne=z.removed[j],he=D.indexOf(ne);he>=0&&(D[he]=null,x[he].disconnect(ne))}for(let j=0;j<z.added.length;j++){let ne=z.added[j],he=D.indexOf(ne);if(he===-1){for(let Se=0;Se<x.length;Se++)if(Se>=D.length){D.push(ne),he=Se;break}else if(D[Se]===null){D[Se]=ne,he=Se;break}if(he===-1)break}let oe=x[he];oe&&oe.connect(ne)}}function G(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(A===null)return;let j=z.near,ne=z.far;l.texture!==null&&(l.depthNear>0&&(j=l.depthNear),l.depthFar>0&&(ne=l.depthFar)),b.near=v.near=U.near=j,b.far=v.far=U.far=ne,(H!==b.near||O!==b.far)&&(A.updateRenderState({depthNear:b.near,depthFar:b.far}),H=b.near,O=b.far),b.layers.mask=z.layers.mask|6,U.layers.mask=b.layers.mask&-5,v.layers.mask=b.layers.mask&-3;let he=z.parent,oe=b.cameras;G(b,he);for(let Se=0;Se<oe.length;Se++)G(oe[Se],he);b.projectionMatrix.copy(U.projectionMatrix),b.projectionMatrixInverse.copy(U.projectionMatrixInverse),L===null&&z.isPerspectiveCamera&&(L={camera:z,fov:z.fov,zoom:z.zoom}),q(z,b,he)};function q(z,j,ne){ne===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ar*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&u===null))return a},this.setFoveation=function(z){a=z,g!==null&&(g.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(b)},this.getCameraTexture=function(z){return Q[z]};let ce=null;function k(z,j){if(h=j.getViewerPose(c||r),B=j,h!==null){let ne=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let he=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let Fe=0;Fe<ne.length;Fe++){let Ge=ne[Fe],At=null;if(u!==null)At=u.getViewport(Ge);else{let fe=d.getViewSubImage(g,Ge);At=fe.viewport,Fe===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let te=N[Fe];te===void 0&&(te=new Xt,te.layers.enable(Fe),te.viewport=new Qt,N[Fe]=te),te.matrix.fromArray(Ge.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ge.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(At.x,At.y,At.width,At.height),Fe===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(te)}let oe=A.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&A.depthUsage=="gpu-optimized"&&m){d=i.getBinding();let Fe=d.getDepthInformation(ne[0]);Fe&&Fe.isValid&&Fe.texture&&l.init(Fe,A.renderState)}if(oe&&oe.includes("camera-access")&&m){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<ne.length;Fe++){let Ge=ne[Fe].camera;if(Ge){let At=Q[Ge];At||(At=new yA,Q[Ge]=At);let te=d.getCameraImage(Ge);At.sourceTexture=te}}}}for(let ne=0;ne<x.length;ne++){let he=D[ne],oe=x[ne];he!==null&&oe!==void 0&&oe.update(he,j,c||r)}ce&&ce(z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),B=null}let ie=new gl;ie.setAnimationLoop(k),this.setAnimationLoop=function(z){ce=z},this.dispose=function(){}}},OB=new gt,Ml=new We;Ml.set(-1,0,0,0,1,0,0,0,1);function GB(n,e){function t(l,Q){l.matrixAutoUpdate===!0&&l.updateMatrix(),Q.value.copy(l.matrix)}function i(l,Q){Q.color.getRGB(l.fogColor.value,Wa(n)),Q.isFog?(l.fogNear.value=Q.near,l.fogFar.value=Q.far):Q.isFogExp2&&(l.fogDensity.value=Q.density)}function A(l,Q,w,S,M){Q.isNodeMaterial?Q.uniformsNeedUpdate=!1:Q.isMeshBasicMaterial?s(l,Q):Q.isMeshLambertMaterial?(s(l,Q),Q.envMap&&(l.envMapIntensity.value=Q.envMapIntensity)):Q.isMeshToonMaterial?(s(l,Q),d(l,Q)):Q.isMeshPhongMaterial?(s(l,Q),h(l,Q),Q.envMap&&(l.envMapIntensity.value=Q.envMapIntensity)):Q.isMeshStandardMaterial?(s(l,Q),g(l,Q),Q.isMeshPhysicalMaterial&&u(l,Q,M)):Q.isMeshMatcapMaterial?(s(l,Q),B(l,Q)):Q.isMeshDepthMaterial?s(l,Q):Q.isMeshDistanceMaterial?(s(l,Q),m(l,Q)):Q.isMeshNormalMaterial?s(l,Q):Q.isLineBasicMaterial?(r(l,Q),Q.isLineDashedMaterial&&o(l,Q)):Q.isPointsMaterial?a(l,Q,w,S):Q.isSpriteMaterial?c(l,Q):Q.isShadowMaterial?(l.color.value.copy(Q.color),l.opacity.value=Q.opacity):Q.isShaderMaterial&&(Q.uniformsNeedUpdate=!1)}function s(l,Q){l.opacity.value=Q.opacity,Q.color&&l.diffuse.value.copy(Q.color),Q.emissive&&l.emissive.value.copy(Q.emissive).multiplyScalar(Q.emissiveIntensity),Q.map&&(l.map.value=Q.map,t(Q.map,l.mapTransform)),Q.alphaMap&&(l.alphaMap.value=Q.alphaMap,t(Q.alphaMap,l.alphaMapTransform)),Q.bumpMap&&(l.bumpMap.value=Q.bumpMap,t(Q.bumpMap,l.bumpMapTransform),l.bumpScale.value=Q.bumpScale,Q.side===Yt&&(l.bumpScale.value*=-1)),Q.normalMap&&(l.normalMap.value=Q.normalMap,t(Q.normalMap,l.normalMapTransform),l.normalScale.value.copy(Q.normalScale),Q.side===Yt&&l.normalScale.value.negate()),Q.displacementMap&&(l.displacementMap.value=Q.displacementMap,t(Q.displacementMap,l.displacementMapTransform),l.displacementScale.value=Q.displacementScale,l.displacementBias.value=Q.displacementBias),Q.emissiveMap&&(l.emissiveMap.value=Q.emissiveMap,t(Q.emissiveMap,l.emissiveMapTransform)),Q.specularMap&&(l.specularMap.value=Q.specularMap,t(Q.specularMap,l.specularMapTransform)),Q.alphaTest>0&&(l.alphaTest.value=Q.alphaTest);let w=e.get(Q),S=w.envMap,M=w.envMapRotation;S&&(l.envMap.value=S,l.envMapRotation.value.setFromMatrix4(OB.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(Ml),l.reflectivity.value=Q.reflectivity,l.ior.value=Q.ior,l.refractionRatio.value=Q.refractionRatio),Q.lightMap&&(l.lightMap.value=Q.lightMap,l.lightMapIntensity.value=Q.lightMapIntensity,t(Q.lightMap,l.lightMapTransform)),Q.aoMap&&(l.aoMap.value=Q.aoMap,l.aoMapIntensity.value=Q.aoMapIntensity,t(Q.aoMap,l.aoMapTransform))}function r(l,Q){l.diffuse.value.copy(Q.color),l.opacity.value=Q.opacity,Q.map&&(l.map.value=Q.map,t(Q.map,l.mapTransform))}function o(l,Q){l.dashSize.value=Q.dashSize,l.totalSize.value=Q.dashSize+Q.gapSize,l.scale.value=Q.scale}function a(l,Q,w,S){l.diffuse.value.copy(Q.color),l.opacity.value=Q.opacity,l.size.value=Q.size*w,l.scale.value=S*.5,Q.map&&(l.map.value=Q.map,t(Q.map,l.uvTransform)),Q.alphaMap&&(l.alphaMap.value=Q.alphaMap,t(Q.alphaMap,l.alphaMapTransform)),Q.alphaTest>0&&(l.alphaTest.value=Q.alphaTest)}function c(l,Q){l.diffuse.value.copy(Q.color),l.opacity.value=Q.opacity,l.rotation.value=Q.rotation,Q.map&&(l.map.value=Q.map,t(Q.map,l.mapTransform)),Q.alphaMap&&(l.alphaMap.value=Q.alphaMap,t(Q.alphaMap,l.alphaMapTransform)),Q.alphaTest>0&&(l.alphaTest.value=Q.alphaTest)}function h(l,Q){l.specular.value.copy(Q.specular),l.shininess.value=Math.max(Q.shininess,1e-4)}function d(l,Q){Q.gradientMap&&(l.gradientMap.value=Q.gradientMap)}function g(l,Q){l.metalness.value=Q.metalness,Q.metalnessMap&&(l.metalnessMap.value=Q.metalnessMap,t(Q.metalnessMap,l.metalnessMapTransform)),l.roughness.value=Q.roughness,Q.roughnessMap&&(l.roughnessMap.value=Q.roughnessMap,t(Q.roughnessMap,l.roughnessMapTransform)),Q.envMap&&(l.envMapIntensity.value=Q.envMapIntensity)}function u(l,Q,w){l.ior.value=Q.ior,Q.diffuseRoughness>0&&(l.diffuseRoughness.value=Q.diffuseRoughness,Q.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=Q.diffuseRoughnessMap,t(Q.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),Q.sheen>0&&(l.sheenColor.value.copy(Q.sheenColor).multiplyScalar(Q.sheen),l.sheenRoughness.value=Q.sheenRoughness,Q.sheenColorMap&&(l.sheenColorMap.value=Q.sheenColorMap,t(Q.sheenColorMap,l.sheenColorMapTransform)),Q.sheenRoughnessMap&&(l.sheenRoughnessMap.value=Q.sheenRoughnessMap,t(Q.sheenRoughnessMap,l.sheenRoughnessMapTransform))),Q.clearcoat>0&&(l.clearcoat.value=Q.clearcoat,l.clearcoatRoughness.value=Q.clearcoatRoughness,Q.clearcoatMap&&(l.clearcoatMap.value=Q.clearcoatMap,t(Q.clearcoatMap,l.clearcoatMapTransform)),Q.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=Q.clearcoatRoughnessMap,t(Q.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),Q.clearcoatNormalMap&&(l.clearcoatNormalMap.value=Q.clearcoatNormalMap,t(Q.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(Q.clearcoatNormalScale),Q.side===Yt&&l.clearcoatNormalScale.value.negate())),Q.dispersion>0&&(l.dispersion.value=Q.dispersion),Q.retroreflectivity>0&&(l.retroreflectivity.value=Q.retroreflectivity),Q.iridescence>0&&(l.iridescence.value=Q.iridescence,l.iridescenceIOR.value=Q.iridescenceIOR,l.iridescenceThicknessMinimum.value=Q.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=Q.iridescenceThicknessMaximum,Q.iridescenceMap&&(l.iridescenceMap.value=Q.iridescenceMap,t(Q.iridescenceMap,l.iridescenceMapTransform)),Q.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=Q.iridescenceThicknessMap,t(Q.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),Q.transmission>0&&(l.transmission.value=Q.transmission,l.transmissionSamplerMap.value=w.texture,l.transmissionSamplerSize.value.set(w.width,w.height),Q.transmissionMap&&(l.transmissionMap.value=Q.transmissionMap,t(Q.transmissionMap,l.transmissionMapTransform)),l.thickness.value=Q.thickness,Q.thicknessMap&&(l.thicknessMap.value=Q.thicknessMap,t(Q.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=Q.attenuationDistance,l.attenuationColor.value.copy(Q.attenuationColor)),Q.anisotropy>0&&(l.anisotropyVector.value.set(Q.anisotropy*Math.cos(Q.anisotropyRotation),Q.anisotropy*Math.sin(Q.anisotropyRotation)),Q.anisotropyMap&&(l.anisotropyMap.value=Q.anisotropyMap,t(Q.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=Q.specularIntensity,l.specularColor.value.copy(Q.specularColor),Q.specularColorMap&&(l.specularColorMap.value=Q.specularColorMap,t(Q.specularColorMap,l.specularColorMapTransform)),Q.specularIntensityMap&&(l.specularIntensityMap.value=Q.specularIntensityMap,t(Q.specularIntensityMap,l.specularIntensityMapTransform))}function B(l,Q){Q.matcap&&(l.matcap.value=Q.matcap)}function m(l,Q){let w=e.get(Q).light;l.referencePosition.value.setFromMatrixPosition(w.matrixWorld),l.nearDistance.value=w.shadow.camera.near,l.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:A}}function KB(n,e,t,i){let A={},s={};function r(w,S){let M=S.program;i.uniformBlockBinding(w,M,A[w.id])}function o(w,S){let M=A[w.id];M===void 0&&(B(w),M=a(w),A[w.id]=M,w.addEventListener("dispose",l));let x=S.program;i.updateUBOMapping(w,x);let D=e.render.frame;s[w.id]!==D&&(c(w),s[w.id]=D)}function a(w){let S=n.createBuffer(),M=w.__size,x=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,x),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(w){let S=A[w.id],M=w.uniforms,x=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let D=0,f=M.length;D<f;D++){let E=M[D];if(Array.isArray(E))for(let L=0,U=E.length;L<U;L++)h(E[L],D,L,x);else h(E,D,0,x)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,S,M,x){if(g(w,S,M,x)===!0){let D=w.__offset,f=w.value;if(Array.isArray(f)){let E=0;for(let L=0;L<f.length;L++){let U=f[L],v=m(U,!0);d(U,w.__data,E),E+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,D,w.__data)}}function d(w,S,M){typeof w=="number"||typeof w=="boolean"?S[M]=w:w.isMatrix3?(S[M]=w.elements[0],S[M+1]=w.elements[1],S[M+2]=w.elements[2],S[M+3]=0,S[M+4]=w.elements[3],S[M+5]=w.elements[4],S[M+6]=w.elements[5],S[M+7]=0,S[M+8]=w.elements[6],S[M+9]=w.elements[7],S[M+10]=w.elements[8],S[M+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-M),M):w.toArray(S,M)}function g(w,S,M,x){let D=w.value,f=S+"_"+M;if(Array.isArray(D)){x[f]===void 0&&(x[f]=[]);let E=x[f],L=!1;for(let U=0;U<D.length;U++)u(D[U],E,U)===!0&&(L=!0);return L}return u(D,x,f)}function u(w,S,M){if(S[M]===void 0)return typeof w=="number"||typeof w=="boolean"?S[M]=w:ArrayBuffer.isView(w)?S[M]=w.slice():S[M]=w.clone(),!0;{let x=S[M];if(typeof w=="number"||typeof w=="boolean"){if(x!==w)return S[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(x.equals(w)===!1)return x.copy(w),!0}}return!1}function B(w){let S=w.uniforms,M=0,x=16;for(let f=0,E=S.length;f<E;f++){let L=Array.isArray(S[f])?S[f]:[S[f]];for(let U=0,v=L.length;U<v;U++){let N=L[U],b=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(S[f])||Array.isArray(N.value),O=M;for(let Y=0,V=b.length;Y<V;Y++){let G=b[Y],q=m(G,H),ce=M%x,k=ce%q.boundary,ie=ce+k;M+=k,ie!==0&&x-ie<q.storage&&(M+=x-ie),Y===0&&(O=M),M+=q.storage}let P=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new P((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let D=M%x;return D>0&&(M+=x-D),w.__size=M,w.__cache={},this}function m(w,S){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function l(w){let S=w.target;S.removeEventListener("dispose",l),n.deleteBuffer(A[S.id]),delete A[S.id],delete s[S.id]}function Q(){for(let w in A)n.deleteBuffer(A[w]);A={},s={}}return{bind:r,update:o,dispose:Q}}var VB=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function XB(){return vi===null&&(vi=new TA(VB,16,16,rn,Bi),vi.name="DFG_LUT",vi.minFilter=yt,vi.magFilter=yt,vi.wrapS=mi,vi.wrapT=mi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Mo=class{constructor(e={}){let{canvas:t=Rh(),context:i=null,depth:A=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:g=!1,outputBufferType:u=ii}=e;this.isWebGLRenderer=!0;let B;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");B=i.getContextAttributes().alpha}else B=r;let m=u,l=new Set([Yr,Pr,zr]),Q=new Set([ii,Qi,oA,Un,Rr,br]),w=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,D=null,f=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,v=!1,N=null,b=null,H=null,O=null;this._outputColorSpace=Vt;let P=0,Y=0,V=null,G=-1,q=null,ce=new Qt,k=new Qt,ie=null,z=new Pe(0),j=0,ne=t.width,he=t.height,oe=1,Se=null,Oe=null,Fe=new Qt(0,0,ne,he),Ge=new Qt(0,0,ne,he),At=!1,te=new pn,fe=new cr,ge=!1,Ue=!1,pe=new gt,Ke=new y,be=new Qt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function rt(){return V===null?oe:1}let R=i;function St(p,T){return t.getContext(p,T)}let je,ht,de,Mt,ze,_e,I,C,_,Ae,ee,ue,Be,Z,$,Qe,xe,F,J,se,le,Ee,Me;try{let p={alpha:!0,depth:A,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",me,!1),R===null){let T="webgl2";if(R=St(T,p),R===null)throw St(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(p){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ye("WebGLRenderer: "+p.message),p}function Ne(){je=new sQ(R),je.init(),le=new HB(R,je),ht=new Xf(R,je,e,le),de=new NB(R,je),ht.reversedDepthBuffer&&g&&de.buffers.depth.setReversed(!0),b=R.createFramebuffer(),H=R.createFramebuffer(),O=R.createFramebuffer(),Mt=new aQ(R),ze=new SB,_e=new kB(R,je,de,ze,ht,le,Mt),I=new AQ(U),C=new rd(R),Ee=new Kf(R,C),_=new rQ(R,C,Mt,Ee),Ae=new hQ(R,_,C,Ee,Mt),F=new cQ(R,ht,_e),$=new Jf(ze),ee=new DB(U,I,je,ht,Ee,$),ue=new GB(U,ze),Be=new UB,Z=new RB(je),xe=new Gf(U,I,de,Ae,B,a),Qe=new YB(U,Ae,ht),Me=new KB(R,Mt,ht,de),J=new Vf(R,je,Mt),se=new oQ(R,je,Mt),Mt.programs=ee.programs,U.capabilities=ht,U.extensions=je,U.properties=ze,U.renderLists=Be,U.shadowMap=Qe,U.state=de,U.info=Mt}m!==ii&&(L=new gQ(m,t.width,t.height,o,A,s));let re=new nc(U,R);this.xr=re,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let p=je.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=je.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(p){p===void 0||p===oe||(oe=p,this.setSize(ne,he,!1))},this.getSize=function(p){return p.set(ne,he)},this.setSize=function(p,T,X=!0){if(re.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=p,he=T,t.width=Math.floor(p*oe),t.height=Math.floor(T*oe),X===!0&&(t.style.width=p+"px",t.style.height=T+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,p,T)},this.getDrawingBufferSize=function(p){return p.set(ne*oe,he*oe).floor()},this.setDrawingBufferSize=function(p,T,X){ne=p,he=T,oe=X,t.width=Math.floor(p*X),t.height=Math.floor(T*X),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,p,T)},this.setEffects=function(p){if(m===ii){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let T=0;T<p.length;T++)if(p[T].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(ce)},this.getViewport=function(p){return p.copy(Fe)},this.setViewport=function(p,T,X,W){p.isVector4?Fe.set(p.x,p.y,p.z,p.w):Fe.set(p,T,X,W),de.viewport(ce.copy(Fe).multiplyScalar(rt()).round())},this.getScissor=function(p){return p.copy(Ge)},this.setScissor=function(p,T,X,W){p.isVector4?Ge.set(p.x,p.y,p.z,p.w):Ge.set(p,T,X,W),de.scissor(k.copy(Ge).multiplyScalar(rt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(p){de.setScissorTest(At=p)},this.setOpaqueSort=function(p){Se=p},this.setTransparentSort=function(p){Oe=p},this.getClearColor=function(p){return p.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(p=!0,T=!0,X=!0){let W=0;if(p){let K=!1;if(V!==null){let Ce=V.texture.format;K=l.has(Ce)}if(K){let Ce=V.texture.type,Le=Q.has(Ce),we=xe.getClearColor(),Ie=xe.getClearAlpha(),ye=we.r,He=we.g,it=we.b;Le?(w[0]=ye,w[1]=He,w[2]=it,w[3]=Ie,R.clearBufferuiv(R.COLOR,0,w)):(S[0]=ye,S[1]=He,S[2]=it,S[3]=Ie,R.clearBufferiv(R.COLOR,0,S))}else W|=R.COLOR_BUFFER_BIT}T&&(W|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),N=p},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),xe.dispose(),Be.dispose(),Z.dispose(),_e.dispose(),ze.dispose(),I.dispose(),Ae.dispose(),_.dispose(),Ee.dispose(),Me.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",lc),re.removeEventListener("sessionend",gc),cn.stop()};function Ve(p){p.preventDefault(),ka("WebGLRenderer: Context Lost."),v=!0}function Re(){ka("WebGLRenderer: Context Restored."),v=!1;let p=Mt.autoReset,T=Qe.enabled,X=Qe.autoUpdate,W=Qe.needsUpdate,K=Qe.type;Ne(),Mt.autoReset=p,Qe.enabled=T,Qe.autoUpdate=X,Qe.needsUpdate=W,Qe.type=K}function me(p){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Xe(p){let T=p.target;T.removeEventListener("dispose",Xe),It(T)}function It(p){ai(p),ze.remove(p)}function ai(p){let T=ze.get(p).programs;T!==void 0&&(T.forEach(function(X){ee.releaseProgram(X)}),(p.isShaderMaterial||p.isNodeMaterial)&&ee.releaseShaderCache(p))}this.renderBufferDirect=function(p,T,X,W,K,Ce){T===null&&(T=qe);let Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,we=Hl(p,T,X,W,K);de.setMaterial(W,Le);let Ie=X.index,ye=1;if(W.wireframe===!0){if(Ie=_.getWireframeAttribute(X),Ie===void 0)return;ye=2}let He=X.drawRange,it=X.attributes.position,Te=He.start*ye,$e=(He.start+He.count)*ye;Ce!==null&&(Te=Math.max(Te,Ce.start*ye),$e=Math.min($e,(Ce.start+Ce.count)*ye)),Ie!==null?(Te=Math.max(Te,0),$e=Math.min($e,Ie.count)):it!=null&&(Te=Math.max(Te,0),$e=Math.min($e,it.count));let mt=$e-Te;if(mt<0||mt===1/0)return;Ee.setup(K,W,we,X,Ie);let dt,lt=J;if(Ie!==null&&(dt=C.get(Ie),lt=se,lt.setIndex(dt)),K.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*rt()),lt.setMode(R.LINES)):lt.setMode(R.TRIANGLES);else if(K.isLine){let kt=W.linewidth;kt===void 0&&(kt=1),de.setLineWidth(kt*rt()),K.isLineSegments?lt.setMode(R.LINES):K.isLineLoop?lt.setMode(R.LINE_LOOP):lt.setMode(R.LINE_STRIP)}else K.isPoints?lt.setMode(R.POINTS):K.isSprite&&lt.setMode(R.TRIANGLES);if(K.isBatchedMesh)if(je.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let kt=K._multiDrawStarts,ve=K._multiDrawCounts,Kt=K._multiDrawCount,ot=Ie?C.get(Ie).bytesPerElement:1,hn=ze.get(W).currentProgram.getUniforms();for(let Ht=0;Ht<Kt;Ht++)hn.setValue(R,"_gl_DrawID",Ht),lt.render(kt[Ht]/ot,ve[Ht])}else if(K.isInstancedMesh)lt.renderInstances(Te,mt,K.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ve=Math.min(X.instanceCount,kt);lt.renderInstances(Te,mt,ve)}else lt.render(Te,mt)};function hc(p,T,X,W){N!==null&&p.isNodeMaterial&&N.setObject(W,p),ge===!0&&$.setState(p,X,!1),p.transparent===!0&&p.side===oi&&p.forceSinglePass===!1?(p.side=Yt,p.needsUpdate=!0,gA(p,T,W),p.side=Wi,p.needsUpdate=!0,gA(p,T,W),p.side=oi):gA(p,T,W)}this.compile=function(p,T,X=null){X===null&&(X=p),N!==null&&N.renderStart(p,T,X),D=Z.get(X),D.init(T),E.push(D),X.traverseVisible(function(K){K.isLight&&K.layers.test(T.layers)&&(D.pushLight(K),K.castShadow&&D.pushShadow(K))}),p!==X&&p.traverseVisible(function(K){K.isLight&&K.layers.test(T.layers)&&(D.pushLight(K),K.castShadow&&D.pushShadow(K))}),D.setupLights(),N!==null&&N.updateLights(D.state.lightsArray),Ue=this.localClippingEnabled,ge=$.init(this.clippingPlanes,Ue),ge===!0&&$.setGlobalState(this.clippingPlanes,T),N!==null&&Qe.render(D.state.shadowsArray,X,T);let W=new Set;return p.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Le=0;Le<Ce.length;Le++){let we=Ce[Le];hc(we,X,T,K),W.add(we)}else hc(Ce,X,T,K),W.add(Ce)}),D=E.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(p,T,X=null){let W=this.compile(p,T,X);return new Promise(K=>{function Ce(){if(W.forEach(function(Le){let Ie=ze.get(Le).currentProgram;(Ie===void 0||Ie.isReady())&&W.delete(Le)}),W.size===0){K(p);return}setTimeout(Ce,10)}je.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Lo=null;function Nl(p){Lo&&Lo(p)}function lc(){cn.stop()}function gc(){cn.start()}let cn=new gl;cn.setAnimationLoop(Nl),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(p){Lo=p,re.setAnimationLoop(p),p===null?cn.stop():cn.start()},re.addEventListener("sessionstart",lc),re.addEventListener("sessionend",gc),this.render=function(p,T){if(T!==void 0&&T.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;N!==null&&N.renderStart(p,T);let X=re.enabled===!0&&re.isPresenting===!0,W=L!==null&&(V===null||X)&&L.begin(U,V);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(T),T=re.getCamera()),p.isScene===!0&&p.onBeforeRender(U,p,T,V),D=Z.get(p,E.length),D.init(T),D.state.textureUnits=_e.getTextureUnits(),E.push(D),pe.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?fe.setFromArrayCamera(T):te.setFromProjectionMatrix(pe,si,T.reversedDepth),Ue=this.localClippingEnabled,ge=$.init(this.clippingPlanes,Ue),x=Be.get(p,f.length),x.init(),f.push(x),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Le=U.xr.getDepthSensingMesh();Le!==null&&vo(Le,T,-1/0,U.sortObjects)}vo(p,T,0,U.sortObjects),x.finish(),N!==null&&N.updateLights(D.state.lightsArray),U.sortObjects===!0&&x.sort(Se,Oe),tt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,tt&&xe.addToRenderList(x,p),this.info.autoReset===!0&&this.info.reset(),ge===!0&&$.beginShadows();let K=D.state.shadowsArray;if(Qe.render(K,p,T),ge===!0&&$.endShadows(),(W&&L.hasRenderPass())===!1){let Le=x.opaque,we=x.transmissive;if(D.setupLights(),T.isArrayCamera){let Ie=T.cameras;if(we.length>0)for(let ye=0,He=Ie.length;ye<He;ye++){let it=Ie[ye];uc(Le,we,p,it)}tt&&xe.render(p);for(let ye=0,He=Ie.length;ye<He;ye++){let it=Ie[ye];dc(x,p,it,it.viewport)}}else we.length>0&&uc(Le,we,p,T),tt&&xe.render(p),dc(x,p,T)}V!==null&&Y===0&&(_e.updateMultisampleRenderTarget(V),_e.updateRenderTargetMipmap(V)),W&&L.end(U),p.isScene===!0&&p.onAfterRender(U,p,T),Ee.resetDefaultState(),G=-1,q=null,E.pop(),E.length>0?(D=E[E.length-1],_e.setTextureUnits(D.state.textureUnits),ge===!0&&$.setGlobalState(U.clippingPlanes,D.state.camera)):D=null,f.pop(),f.length>0?x=f[f.length-1]:x=null,N!==null&&N.renderEnd()};function vo(p,T,X,W){if(p.visible===!1)return;if(p.layers.test(T.layers)){if(p.isGroup)X=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(T);else if(p.isLight)D.pushLight(p),p.castShadow&&D.pushShadow(p);else if(p.isSprite){let Le=T.isArrayCamera?fe:te;if(!p.frustumCulled||p.intersectsFrustum(Le)){W&&be.setFromMatrixPosition(p.matrixWorld).applyMatrix4(pe);let we=Ae.update(p),Ie=p.material;Ie.visible&&x.push(p,we,Ie,X,be.z,null,T)}}else if(p.isMesh||p.isLine||p.isPoints){let Le=T.isArrayCamera?fe:te;if(!p.frustumCulled||p.intersectsFrustum(Le)){let we=Ae.update(p),Ie=p.material;if(W&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),be.copy(p.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),be.copy(we.boundingSphere.center)),be.applyMatrix4(p.matrixWorld).applyMatrix4(pe)),Array.isArray(Ie)){let ye=we.groups;for(let He=0,it=ye.length;He<it;He++){let Te=ye[He],$e=Ie[Te.materialIndex];$e&&$e.visible&&x.push(p,we,$e,X,be.z,Te,T)}}else Ie.visible&&x.push(p,we,Ie,X,be.z,null,T)}}}let Ce=p.children;for(let Le=0,we=Ce.length;Le<we;Le++)vo(Ce[Le],T,X,W)}function dc(p,T,X,W){let{opaque:K,transmissive:Ce,transparent:Le}=p;D.setupLightsView(X),ge===!0&&$.setGlobalState(U.clippingPlanes,X),W&&de.viewport(ce.copy(W)),K.length>0&&fs(K,T,X),Ce.length>0&&fs(Ce,T,X),Le.length>0&&fs(Le,T,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function uc(p,T,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[W.id]===void 0){let Te=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[W.id]=new $t(1,1,{generateMipmaps:!0,type:Te?Bi:ii,minFilter:In,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Ce=D.state.transmissionRenderTarget[W.id],Le=W.viewport||ce;Ce.setSize(Le.z*U.transmissionResolutionScale,Le.w*U.transmissionResolutionScale);let we=U.getRenderTarget(),Ie=U.getActiveCubeFace(),ye=U.getActiveMipmapLevel();U.setRenderTarget(Ce),U.getClearColor(z),j=U.getClearAlpha(),j<1&&U.setClearColor(16777215,.5),U.clear(),tt&&xe.render(X);let He=U.toneMapping;U.toneMapping=Fi;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),D.setupLightsView(W),ge===!0&&$.setGlobalState(U.clippingPlanes,W),fs(p,X,W),_e.updateMultisampleRenderTarget(Ce),_e.updateRenderTargetMipmap(Ce),je.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let $e=0,mt=T.length;$e<mt;$e++){let dt=T[$e],{object:lt,geometry:kt,material:ve,group:Kt}=dt;if(ve.side===oi&&lt.layers.test(W.layers)){let ot=ve.side;ve.side=Yt,ve.needsUpdate=!0,fc(lt,X,W,kt,ve,Kt),ve.side=ot,ve.needsUpdate=!0,Te=!0}}Te===!0&&(_e.updateMultisampleRenderTarget(Ce),_e.updateRenderTargetMipmap(Ce))}U.setRenderTarget(we,Ie,ye),U.setClearColor(z,j),it!==void 0&&(W.viewport=it),U.toneMapping=He}function fs(p,T,X){let W=T.isScene===!0?T.overrideMaterial:null;for(let K=0,Ce=p.length;K<Ce;K++){let Le=p[K],{object:we,geometry:Ie,group:ye}=Le,He=Le.material;He.allowOverride===!0&&W!==null&&(He=W),we.layers.test(X.layers)&&fc(we,T,X,Ie,He,ye)}}function fc(p,T,X,W,K,Ce){N!==null&&K.isNodeMaterial&&N.setObject(p,K),p.onBeforeRender(U,T,X,W,K,Ce),p.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),K.onBeforeRender(U,T,X,W,p,Ce),K.transparent===!0&&K.side===oi&&K.forceSinglePass===!1?(K.side=Yt,K.needsUpdate=!0,U.renderBufferDirect(X,T,W,K,p,Ce),K.side=Wi,K.needsUpdate=!0,U.renderBufferDirect(X,T,W,K,p,Ce),K.side=oi):U.renderBufferDirect(X,T,W,K,p,Ce),p.onAfterRender(U,T,X,W,K,Ce)}function Qc(p){let T=0;for(let X of p)X.texture!==null&&T++;return T}function gA(p,T,X){T.isScene!==!0&&(T=qe);let W=ze.get(p),K=D.state.lights,Ce=D.state.shadowsArray,Le=K.state.version,we=ee.getParameters(p,K.state,Ce,T,X,D.state.lightProbeGridArray),Ie=ee.getProgramCacheKey(we),ye=W.programs;W.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,W.fog=T.fog;let He=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;W.envMap=I.get(p.envMap||W.environment,He),W.envMapRotation=W.environment!==null&&p.envMap===null?T.environmentRotation:p.envMapRotation,ye===void 0&&(p.addEventListener("dispose",Xe),ye=new Map,W.programs=ye,W.programVariants=new Map);let it=ye.get(Ie);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Le)return Cc(p,we),it}else we.uniforms=ee.getUniforms(p),N!==null&&p.isNodeMaterial&&N.build(p,X,we),p.onBeforeCompile(we,U),it=ee.acquireProgram(we,Ie),ye.set(Ie,it),W.uniforms=we.uniforms;let Te=W.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(Te.clippingPlanes=$.uniform),Cc(p,we),W.needsLights=Wl(p),W.lightsStateVersion=Le,W.needsLights&&(Te.ambientLightColor.value=K.state.ambient,Te.sunLights.value=K.state.sun,Te.sunLightShadows.value=K.state.sunShadow,Te.directionalLights.value=K.state.directional,Te.directionalLightShadows.value=K.state.directionalShadow,Te.spotLights.value=K.state.spot,Te.spotLightShadows.value=K.state.spotShadow,Te.rectAreaLights.value=K.state.rectArea,Te.ltc_1.value=K.state.rectAreaLTC1,Te.ltc_2.value=K.state.rectAreaLTC2,Te.pointLights.value=K.state.point,Te.pointLightShadows.value=K.state.pointShadow,Te.hemisphereLights.value=K.state.hemi,Te.sunShadowMatrix.value=K.state.sunShadowMatrix,Te.sunShadowCascade.value=K.state.sunShadowCascade,Te.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Te.spotLightMatrix.value=K.state.spotLightMatrix,Te.spotLightMap.value=K.state.spotLightMap,Te.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=Qc(D.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function kl(p,T,X,W,K){let Ce=ze.get(p),Le=Ce.currentProgram.id+","+W+","+K,we=Ce.programVariants.get(Le);return we===void 0?(we=gA(p,T,X),Ce.programVariants.set(Le,we)):(Ce.currentProgram=we,Ce.uniformsList=null,Ce.outputColorSpace=W,Ce.toneMapping=K),we}function Bc(p){if(p.uniformsList===null){let T=p.currentProgram.getUniforms();p.uniformsList=cA.seqWithValue(T.seq,p.uniforms)}return p.uniformsList}function Cc(p,T){let X=ze.get(p);X.outputColorSpace=T.outputColorSpace,X.batching=T.batching,X.batchingColor=T.batchingColor,X.instancing=T.instancing,X.instancingColor=T.instancingColor,X.instancingMorph=T.instancingMorph,X.skinning=T.skinning,X.morphTargets=T.morphTargets,X.morphNormals=T.morphNormals,X.morphColors=T.morphColors,X.morphTargetsCount=T.morphTargetsCount,X.numClippingPlanes=T.numClippingPlanes,X.numIntersection=T.numClipIntersection,X.vertexAlphas=T.vertexAlphas,X.vertexTangents=T.vertexTangents,X.toneMapping=T.toneMapping}function Hl(p,T,X,W,K){T.isScene!==!0&&(T=qe),_e.resetTextureUnits();let Ce=T.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?T.environment:null,we=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:nt.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ye=I.get(W.envMap||Le,Ie),He=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,it=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,mt=!!X.morphAttributes.color,dt=Fi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(dt=U.toneMapping);let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=lt!==void 0?lt.length:0,ve=ze.get(W),Kt=D.state.lights;if(ge===!0&&(Ue===!0||p!==q)){let ut=p===q&&W.id===G;$.setState(W,p,ut)}let ot=!1,hn=!1;W.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Kt.state.version||K.isBatchedMesh&&ve.batching===!1||!K.isBatchedMesh&&ve.batching===!0||K.isBatchedMesh&&ve.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ve.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ve.instancing===!1||!K.isInstancedMesh&&ve.instancing===!0||K.isSkinnedMesh&&ve.skinning===!1||!K.isSkinnedMesh&&ve.skinning===!0||K.isInstancedMesh&&ve.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ve.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ve.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ve.instancingMorph===!1&&K.morphTexture!==null||ve.envMap!==ye||W.fog===!0&&ve.fog!==Ce||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==$.numPlanes||ve.numIntersection!==$.numIntersection)||ve.vertexAlphas!==He||ve.vertexTangents!==it||ve.morphTargets!==Te||ve.morphNormals!==$e||ve.morphColors!==mt||ve.morphTargetsCount!==kt||ve.numLightProbeGrids!==Qc(D.state.lightProbeGridArray)?ot=!0:(ve.outputColorSpace!==we||ve.toneMapping!==dt)&&(hn=!0):(ot=!0,ve.__version=W.version);let Ht=ve.currentProgram;(ot===!0||hn===!0)&&(Ht=hn===!0?kl(W,T,K,we,dt):gA(W,T,K),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Ht,ve));let Qs=!1,Vi=!1,ln=!1,st=Ht.getUniforms(),Tt=ve.uniforms;if(de.useProgram(Ht.program)&&(Qs=!0,Vi=!0,ln=!0),W.id!==G&&(G=W.id,Vi=!0),Qs||q!==p){de.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),st.setValue(R,"projectionMatrix",p.projectionMatrix),st.setValue(R,"viewMatrix",p.matrixWorldInverse);let Ft=st.map.cameraPosition;Ft!==void 0&&Ft.setValue(R,Ke.setFromMatrixPosition(p.matrixWorld)),ht.logarithmicDepthBuffer&&st.setValue(R,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&st.setValue(R,"isOrthographic",p.isOrthographicCamera===!0),q!==p&&(q=p,Vi=!0,ln=!0)}if(ve.needsLights&&(Kt.state.sunShadowMap.length>0&&st.setValue(R,"sunShadowMap",Kt.state.sunShadowMap,_e),Kt.state.directionalShadowMap.length>0&&st.setValue(R,"directionalShadowMap",Kt.state.directionalShadowMap,_e),Kt.state.spotShadowMap.length>0&&st.setValue(R,"spotShadowMap",Kt.state.spotShadowMap,_e),Kt.state.pointShadowMap.length>0&&st.setValue(R,"pointShadowMap",Kt.state.pointShadowMap,_e)),K.isSkinnedMesh){st.setOptional(R,K,"bindMatrix"),st.setOptional(R,K,"bindMatrixInverse");let ut=K.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),st.setValue(R,"boneTexture",ut.boneTexture,_e))}K.isBatchedMesh&&(st.setOptional(R,K,"batchingTexture"),st.setValue(R,"batchingTexture",K._matricesTexture,_e),st.setOptional(R,K,"batchingIdTexture"),st.setValue(R,"batchingIdTexture",K._indirectTexture,_e),st.setOptional(R,K,"batchingColorTexture"),K._colorsTexture!==null&&st.setValue(R,"batchingColorTexture",K._colorsTexture,_e));let ci=X.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&F.update(K,X,Ht),(Vi||ve.receiveShadow!==K.receiveShadow)&&(ve.receiveShadow=K.receiveShadow,st.setValue(R,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&T.environment!==null&&(Tt.envMapIntensity.value=T.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=XB()),Vi){if(st.setValue(R,"toneMappingExposure",U.toneMappingExposure),ve.needsLights&&_l(Tt,ln),Ce&&W.fog===!0&&ue.refreshFogUniforms(Tt,Ce),ue.refreshMaterialUniforms(Tt,W,oe,he,D.state.transmissionRenderTarget[p.id]),ve.needsLights&&ve.numLightProbeGrids>0){let ut=M,Ft=0;for(let pi of D.state.lightProbeGridArray)pi.texture!==null&&(ut.textures[Ft]=pi.texture,ut.min[Ft]=pi.boundingBox.min,ut.max[Ft]=pi.boundingBox.max,ut.resolution[Ft]=pi.resolution,ut.intensity[Ft]=pi.intensity,Ft++);for(let pi in ut)ut[pi].length=Ft;Tt.probesSH.value=ut.textures,Tt.probesMin.value=ut.min,Tt.probesMax.value=ut.max,Tt.probesResolution.value=ut.resolution,Tt.probesIntensity.value=ut.intensity}cA.upload(R,Bc(ve),Tt,_e)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cA.upload(R,Bc(ve),Tt,_e),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&st.setValue(R,"center",K.center),st.setValue(R,"modelViewMatrix",K.modelViewMatrix),st.setValue(R,"normalMatrix",K.normalMatrix),st.setValue(R,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let ut=W.uniformsGroups;for(let Ft=0,pi=ut.length;Ft<pi;Ft++){let pc=ut[Ft];Me.update(pc,Ht),Me.bind(pc,Ht)}}return Ht}function _l(p,T){p.ambientLightColor.needsUpdate=T,p.sunLights.needsUpdate=T,p.sunLightShadows.needsUpdate=T,p.directionalLights.needsUpdate=T,p.directionalLightShadows.needsUpdate=T,p.pointLights.needsUpdate=T,p.pointLightShadows.needsUpdate=T,p.spotLights.needsUpdate=T,p.spotLightShadows.needsUpdate=T,p.rectAreaLights.needsUpdate=T,p.hemisphereLights.needsUpdate=T}function Wl(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(p,T,X){let W=ze.get(p);W.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(p.texture).__webglTexture=T,ze.get(p.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,T){let X=ze.get(p);X.__webglFramebuffer=T,X.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(p,T=0,X=0){V=p,P=T,Y=X;let W=null,K=!1,Ce=!1;if(p){let we=ze.get(p);if(we.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(R.FRAMEBUFFER,we.__webglFramebuffer),ce.copy(p.viewport),k.copy(p.scissor),ie=p.scissorTest,de.viewport(ce),de.scissor(k),de.setScissorTest(ie),G=-1;return}else if(we.__webglFramebuffer===void 0)_e.setupRenderTarget(p);else if(we.__hasExternalTextures)_e.rebindTextures(p,ze.get(p.texture).__webglTexture,ze.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let He=p.depthTexture;if(we.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(p.width!==He.image.width||p.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(p)}}let Ie=p.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ce=!0);let ye=ze.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(ye[T])?W=ye[T][X]:W=ye[T],K=!0):p.samples>0&&_e.useMultisampledRTT(p)===!1?W=ze.get(p).__webglMultisampledFramebuffer:Array.isArray(ye)?W=ye[X]:W=ye,ce.copy(p.viewport),k.copy(p.scissor),ie=p.scissorTest}else ce.copy(Fe).multiplyScalar(oe).round(),k.copy(Ge).multiplyScalar(oe).round(),ie=At;if(X!==0&&(W=b),de.bindFramebuffer(R.FRAMEBUFFER,W)&&de.drawBuffers(p,W),de.viewport(ce),de.scissor(k),de.setScissorTest(ie),K){let we=ze.get(p.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+T,we.__webglTexture,X)}else if(Ce){let we=T;for(let Ie=0;Ie<p.textures.length;Ie++){let ye=ze.get(p.textures[Ie]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ie,ye.__webglTexture,X,we)}}else if(p!==null&&X!==0){let we=ze.get(p.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,we.__webglTexture,X)}G=-1};function wc(p){let T=ze.get(p);return(T.__readFormat!==p.format||T.__readType!==p.type)&&(T.__readFormat=p.format,T.__readType=p.type,T.__formatReadable=ht.textureFormatReadable(p.format),T.__typeReadable=ht.textureTypeReadable(p.type)),T}this.readRenderTargetPixels=function(p,T,X,W,K,Ce,Le,we=0){if(!(p&&p.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ze.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let ye=de.getBoundFramebuffer(R.READ_FRAMEBUFFER);de.bindFramebuffer(R.READ_FRAMEBUFFER,Ie);try{let He=p.textures[we],it=He.format,Te=He.type;p.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we);let $e=wc(He);if($e.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=p.width-W&&X>=0&&X<=p.height-K&&R.readPixels(T,X,W,K,le.convert(it),le.convert(Te),Ce)}finally{de.bindFramebuffer(R.READ_FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(p,T,X,W,K,Ce,Le,we=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ze.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(T>=0&&T<=p.width-W&&X>=0&&X<=p.height-K){let ye=de.getBoundFramebuffer(R.READ_FRAMEBUFFER);de.bindFramebuffer(R.READ_FRAMEBUFFER,Ie);let He=p.textures[we],it=He.format,Te=He.type;p.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we);let $e=wc(He);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.bufferData(R.PIXEL_PACK_BUFFER,Ce.byteLength,R.STREAM_READ),R.readPixels(T,X,W,K,le.convert(it),le.convert(Te),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(R.READ_FRAMEBUFFER,ye);let dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yh(R,dt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ce),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(mt),R.deleteSync(dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,T=null,X=0){let W=Math.pow(2,-X),K=Math.floor(p.image.width*W),Ce=Math.floor(p.image.height*W),Le=T!==null?T.x:0,we=T!==null?T.y:0;_e.setTexture2D(p,0),de.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Le,we,K,Ce),de.unbindTexture()},this.copyTextureToTexture=function(p,T,X=null,W=null,K=0,Ce=0){let Le,we,Ie,ye,He,it,Te,$e,mt,dt=p.isCompressedTexture?p.mipmaps[Ce]:p.image;if(X!==null)Le=X.max.x-X.min.x,we=X.max.y-X.min.y,Ie=X.isBox3?X.max.z-X.min.z:1,ye=X.min.x,He=X.min.y,it=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-K);Le=Math.floor(p.width*st),we=Math.floor(p.height*st),p.isDataArrayTexture?Ie=dt.depth:p.isData3DTexture?Ie=Math.floor(dt.depth*st):Ie=1,ye=0,He=0,it=0}W!==null?(Te=W.x,$e=W.y,mt=W.z):(Te=0,$e=0,mt=0);let lt=le.convert(T.format),kt=le.convert(T.type),ve;T.isData3DTexture?(_e.setTexture3D(T,0),ve=R.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(_e.setTexture2DArray(T,0),ve=R.TEXTURE_2D_ARRAY):(_e.setTexture2D(T,0),ve=R.TEXTURE_2D),de.activeTexture(R.TEXTURE0),de.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,T.flipY),de.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),de.pixelStorei(R.UNPACK_ALIGNMENT,T.unpackAlignment);let Kt=de.getParameter(R.UNPACK_ROW_LENGTH),ot=de.getParameter(R.UNPACK_IMAGE_HEIGHT),hn=de.getParameter(R.UNPACK_SKIP_PIXELS),Ht=de.getParameter(R.UNPACK_SKIP_ROWS),Qs=de.getParameter(R.UNPACK_SKIP_IMAGES);de.pixelStorei(R.UNPACK_ROW_LENGTH,dt.width),de.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dt.height),de.pixelStorei(R.UNPACK_SKIP_PIXELS,ye),de.pixelStorei(R.UNPACK_SKIP_ROWS,He),de.pixelStorei(R.UNPACK_SKIP_IMAGES,it);let Vi=p.isDataArrayTexture||p.isData3DTexture,ln=T.isDataArrayTexture||T.isData3DTexture;if(p.isDepthTexture){let st=ze.get(p),Tt=ze.get(T),ci=ze.get(st.__renderTarget),ut=ze.get(Tt.__renderTarget);de.bindFramebuffer(R.READ_FRAMEBUFFER,ci.__webglFramebuffer),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Ft=0;Ft<Ie;Ft++)Vi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(p).__webglTexture,K,it+Ft),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,Ce,mt+Ft)),R.blitFramebuffer(ye,He,ye+Le,He+we,Te,$e,Te+Le,$e+we,R.DEPTH_BUFFER_BIT,R.NEAREST);de.bindFramebuffer(R.READ_FRAMEBUFFER,null),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(K!==0||p.isRenderTargetTexture||ze.has(p)){let st=ze.get(p),Tt=ze.get(T);de.bindFramebuffer(R.READ_FRAMEBUFFER,H),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,O);for(let ci=0;ci<Ie;ci++)Vi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,st.__webglTexture,K,it+ci):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,st.__webglTexture,K),ln?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Tt.__webglTexture,Ce,mt+ci):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Tt.__webglTexture,Ce),K!==0?R.blitFramebuffer(ye,He,ye+Le,He+we,Te,$e,Te+Le,$e+we,R.COLOR_BUFFER_BIT,R.NEAREST):ln?R.copyTexSubImage3D(ve,Ce,Te,$e,mt+ci,ye,He,Le,we):R.copyTexSubImage2D(ve,Ce,Te,$e,ye,He,Le,we);de.bindFramebuffer(R.READ_FRAMEBUFFER,null),de.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ln?p.isDataTexture||p.isData3DTexture?R.texSubImage3D(ve,Ce,Te,$e,mt,Le,we,Ie,lt,kt,dt.data):T.isCompressedArrayTexture?R.compressedTexSubImage3D(ve,Ce,Te,$e,mt,dt.width,dt.height,Ie,lt,dt.data):R.texSubImage3D(ve,Ce,Te,$e,mt,Le,we,Ie,lt,kt,dt):p.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ce,Te,$e,Le,we,lt,kt,dt.data):p.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ce,Te,$e,dt.width,dt.height,lt,dt.data):R.texSubImage2D(R.TEXTURE_2D,Ce,Te,$e,Le,we,lt,kt,dt);de.pixelStorei(R.UNPACK_ROW_LENGTH,Kt),de.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ot),de.pixelStorei(R.UNPACK_SKIP_PIXELS,hn),de.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),de.pixelStorei(R.UNPACK_SKIP_IMAGES,Qs),Ce===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&R.generateMipmap(ve),de.unbindTexture()},this.initRenderTarget=function(p){ze.get(p).__webglFramebuffer===void 0&&_e.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?_e.setTextureCube(p,0):p.isData3DTexture?_e.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?_e.setTexture2DArray(p,0):_e.setTexture2D(p,0),de.unbindTexture()},this.resetState=function(){P=0,Y=0,V=null,de.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var on={sun:{value:new y(.4,.7,.5).normalize()},sunC:{value:new Pe(1.7,1.45,1.1)},sky:{value:new Pe(.42,.5,.62)},gr:{value:new Pe(.18,.2,.12)},snow:{value:0},shK:{value:.55},cut:{value:new ae},t:{value:0},fogC:{value:new Pe("#cfd8df")},fogD:{value:new ae(60,400)}};var an={W:124,H:74,S:5,enter:[64.8,74],exit:[103.99999999999999,0],way:[[64.8,72.6],[64.8,71.7],[64.8,70.6],[64.8,69.4],[64.8,68.2],[64.8,67],[64.8,65.8],[64.8,64.6],[64.8,63.4],[64.8,62.2],[64.7,61],[64.2,60.1],[63.2,59.7],[62,59.6],[60.8,59.6],[59.6,59.4],[58.4,59],[57.2,58.5],[56.3,57.7],[56.2,56.6],[56.9,55.4],[58,54.3],[58.9,53.2],[59.3,52],[59.5,50.8],[59.7,49.6],[59.9,48.4],[60.1,47.2],[60.3,46],[60.5,44.8],[60.6,43.6],[60.8,42.4],[60.8,41.2],[60.8,40],[60.8,38.8],[60.7,37.6],[60.6,36.4],[60.4,35.2],[60.2,34],[59.9,32.8],[59.7,31.6],[59.4,30.4],[59.2,29.2],[59.1,28],[59,26.8],[59,25.6],[59,24.4],[59.1,23.2],[59.3,22],[59.5,20.8],[59.7,19.6],[60,18.4],[60.6,17.4],[61.6,16.9],[62.8,17.3],[64,18.1],[65.2,19],[66.4,19.9],[67.6,20.9],[68.8,21.7],[70,22.5],[71.2,23.1],[72.4,23.8],[73.6,24.3],[74.8,24.8],[76,25.3],[77.2,25.7],[78.4,26.2],[79.6,26.7],[80.8,27.3],[82,27.8],[83.2,28.3],[84.4,28.8],[85.6,29.1],[86.7,28.9],[87.6,28],[88.4,26.8],[89.2,25.6],[90,24.4],[90.9,23.4],[91.9,23.1],[92.6,23.7],[93.1,24.7],[93.9,25.5],[95,25.8],[96.2,25.7],[97.2,25.4],[97.8,24.5],[98,23.4],[98.1,22.2],[98.5,21.2],[99.4,20.6],[100.6,20.4],[101.8,20.3],[102.8,19.9],[103.4,19],[103.6,17.8],[103.7,16.6],[104.1,15.6],[105,15],[106.2,14.8],[107.4,14.7],[108.5,14.4],[109.2,13.5],[109.4,12.4],[109.4,11.2],[109.2,10.1],[108.5,9.3],[107.4,9],[106.2,8.9],[105.1,8.6],[104.3,7.7],[104,6.6],[104,5.4],[104,4.2],[104,3],[104,1.9]]};var xt=an.W,Ct=an.H,EE=an.way.map(([n,e])=>[n-xt/2,e-Ct/2]);var ls=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));var Gi=(n,e,t)=>n+(e-n)*t,sc=n=>()=>(n=n*16807%2147483647)/2147483647,Bt={t:{value:0},mz:{value:null},sun:{value:new y(-.55,.42,.35).normalize()},sunC:{value:new Pe(2.2,1.7,1.05)},sky:{value:new Pe(.42,.52,.66)},fogC:{value:new Pe("#e9d3ae")},fogD:{value:new ae(70,420)},dry:{value:0},snow:{value:0},eat:{value:99},fp:{value:new y},fd:{value:new y(0,0,-1)},fI:{value:0},wind:{value:1}},hs=`uniform float t,dry,snow,eat,fI,wind;uniform sampler2D mz;uniform vec3 sun,sunC,sky,fogC,fp,fd;uniform vec2 fogD;
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float front(float z){return eat+(vn(vec2(z*.12,3.))-.5)*16.+(vn(vec2(z*.6,9.))-.5)*4.;}
float left(vec2 p){return 1.-smoothstep(-1.6,2.6,p.x-front(p.y));}
float corn(vec2 p){vec2 u=vec2(p.x/${xt.toFixed(1)}+.5,.5-p.y/${Ct.toFixed(1)});if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 0.;return (1.-texture2D(mz,u).r)*left(p);}
float shade(vec3 p){vec2 s=sun.xz/max(sun.y,.12);float k=0.;for(int i=1;i<=5;i++){float h=float(i)*.55;if(p.y+h>2.7)break;k=max(k,smoothstep(.45,.75,corn(p.xz+s*h)));}return 1.-k*.78;}
vec3 lamp(vec3 p,vec3 n){vec3 d=p-fp;float l=length(d);d/=l;float c=dot(d,fd);float a=smoothstep(.86,.975,c)*.9+smoothstep(.972,.992,c)*1.1;return vec3(1.,.90,.70)*fI*a*(.35+.65*max(dot(-d,n),0.))*22./(3.+l*l);}
vec3 fogit(vec3 c,float d){return mix(c,fogC,smoothstep(fogD.x,fogD.y,d));}
`,cs=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;async function Dl(){let n=new Image;n.src="img/maze.png",await n.decode();let e=document.createElement("canvas");e.width=n.naturalWidth,e.height=n.naturalHeight;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0);let i=t.getImageData(0,0,e.width,e.height).data,A=e.width,s=e.height,r=new zt(n);return r.colorSpace=wi,r.minFilter=r.magFilter=yt,r.generateMipmaps=!1,r.needsUpdate=!0,Bt.mz.value=r,(o,a)=>{let c=Math.floor((o/xt+.5)*A),h=Math.floor((a/Ct+.5)*s);return c<0||h<0||c>=A||h>=s?1:i[(h*A+c)*4]/255}}function ml(n){let e=[],t=[],i=[],A=(d,g)=>(e.push(...d),t.push(...g),e.length/3-1),s=sc(n?5:6),r=2.55;if(n){for(let d=0;d<=5;d++)for(let g=0;g<4;g++){let u=g/4*6.283,B=.017*(1-d*.12);A([Math.cos(u)*B,r*d/5,Math.sin(u)*B],[1,d/5,g/4])}for(let d=0;d<5;d++)for(let g=0;g<4;g++){let u=d*4+g,B=d*4+(g+1)%4;i.push(u,u+4,B,B,u+4,B+4)}}else{let d=A([-.02,0,0],[1,0,0]),g=A([.02,0,0],[1,0,1]),u=A([0,r,0],[1,1,.5]);i.push(d,g,u)}let o=n?11:6,a=n?6:2;for(let d=0;d<o;d++){let g=.35+(r-.55)*(d+s()*.4)/o,u=d*2.75+d%2*.4+s()*.5,B=(.62+.32*Math.sin(d/o*3.1))*(.9+s()*.25),m=n?.046:.085,l=Math.cos(u),Q=Math.sin(u),w=-1;for(let S=0;S<=a;S++){let M=S/a,x=M*B*.82,D=.42*B*Math.sin(M*2.35)-.3*B*M*M,f=m*Math.sin(Math.min(1,M*1.15+.12)*Math.PI*.93),E=n?.012:0,L=A([l*x-Q*f,g+D+E,Q*x+l*f],[0,M,0]);n&&A([l*x,g+D-E,Q*x],[0,M,.5]),A([l*x+Q*f,g+D+E,Q*x-l*f],[0,M,1]);let U=n?3:2;if(w>=0)for(let v=0;v<U-1;v++)i.push(w+v,L+v,w+v+1,w+v+1,L+v,L+v+1);w=L}}let c=n?6:2;for(let d=0;d<c;d++){let g=d/c*6.283+.3,u=d?.26:.34,B=d?.11:0,m=A([-.007,r-.03,0],[2,0,0]),l=A([.007,r-.03,0],[2,0,1]),Q=A([Math.cos(g)*B,r+u,Math.sin(g)*B],[2,1,.5]);i.push(m,l,Q)}if(n){for(let u=0;u<4;u++)for(let B=0;B<5;B++){let m=B/5*6.283,l=[.018,.038,.034,.006][u];A([.05+u*.022+Math.cos(m)*l,1.12+u*.085,Math.sin(m)*l],[3,u/3,B/5])}let g=e.length/3-20;for(let u=0;u<3;u++)for(let B=0;B<5;B++){let m=g+u*5+B,l=g+u*5+(B+1)%5;i.push(m,m+5,l,l,m+5,l+5)}}let h=new Rt;return h.setAttribute("position",new ct(e,3)),h.setAttribute("aK",new ct(t,3)),h.setIndex(i),h.computeVertexNormals(),h}function Sl(n,e){let t=new Pt({uniforms:Bt,side:oi,vertexShader:"attribute vec3 aK;attribute vec4 aI;varying vec3 vN,vW,vK;varying float vR,vD,vL;"+hs+"void main(){vec3 p=position;vR=aI.w;float s=.84+.30*fract(vR*7.3);float a=vR*6.283;mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));p.xz=r*p.xz;vec3 n=normal;n.xz=r*n.xz;float lf=left(aI.xy);vL=lf;p.y*=s;float cut=mix(.10+.14*fract(vR*3.1),1.,lf);p.y=mix(min(p.y,cut*1.2),p.y,step(.98,lf));p.xz*=mix(.35,1.,lf);float dr=dry;if(aK.x<.5){p.y-=dr*aK.y*aK.y*.42;p.xz*=1.-dr*.18*aK.y;}vec3 w=vec3(aI.x+p.x,p.y,aI.y+p.z);float g=sin(t*1.5+aI.x*.22+aI.y*.13)+.5*sin(t*2.7+aI.x*.5-aI.y*.3+vR*4.);float b=p.y*p.y*.016*wind;w.x+=g*b;w.z+=g*b*.5;if(aK.x<.5)w.y+=sin(t*4.+vR*30.+aK.y*3.)*.012*aK.y*wind;vW=w;vN=n;vK=aK;vec4 mv=viewMatrix*vec4(w,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vN,vW,vK;varying float vR,vD,vL;"+hs+`void main(){vec3 n=normalize(vN);vec3 V=normalize(cameraPosition-vW);if(dot(n,V)<0.)n=-n;float q=vn(vW.xz*.05)*.6+fract(vR*5.7)*.4;vec3 gr=mix(vec3(.050,.125,.022),vec3(.115,.210,.035),q),ye=mix(vec3(.42,.27,.085),vec3(.56,.39,.15),fract(vR*9.1));float d=clamp(dry*1.5-(1.-smoothstep(.2,2.4,vW.y))*-.25*step(.02,dry)-fract(vR*2.3)*.35+smoothstep(.6,1.,vK.y)*dry*.5,0.,1.);vec3 c=mix(gr,ye,d);if(vK.x>2.5)c=mix(vec3(.17,.24,.06),vec3(.55,.42,.2),dry);else if(vK.x>1.5)c=mix(vec3(.42,.30,.12),vec3(.40,.28,.14),dry);else if(vK.x>.5)c=mix(vec3(.11,.17,.04),vec3(.42,.30,.13),d);else c*=1.+.5*smoothstep(.12,.0,abs(vK.z-.5));
 float ao=mix(.20,1.,smoothstep(0.,2.3,vW.y));float sh=shade(vW);float df=max(dot(n,sun),0.),tr=pow(max(dot(-V,sun),0.),3.);vec3 L=sunC*sh*(df*.8+.18+tr*1.1*(vK.x<.5?1.:.2))+sky*(.55+.45*n.y)*ao;float sn=snow*smoothstep(.62,.98,abs(n.y)*.8+vn(vW.xz*9.+vW.y*4.)*.42);c=mix(c,vec3(.80,.84,.90),sn*.9);vec3 o=c*L*mix(.55,1.,ao)+c*lamp(vW,n)*1.6;gl_FragColor=vec4(fogit(o,vD),1.);`+cs+"}"}),i=new Jt,A=ml(!0),s=ml(!1),r=9,o=6,a=sc(41),c=Array.from({length:r*o},()=>[]),h=e?.62:.44,d=e?.95:.78;for(let u=-Ct/2+.6;u<Ct/2-.3;u+=d)for(let B=-xt/2+.5;B<xt/2-.3;B+=h){let m=B+(a()-.5)*.16,l=u+(a()-.5)*.14;if(n(m,l)>.42)continue;let Q=Math.min(r-1,Math.floor((m/xt+.5)*r)),w=Math.min(o-1,Math.floor((l/Ct+.5)*o));c[w*r+Q].push(m,l,0,a())}let g=c.map((u,B)=>{let m=new ji(new Float32Array(u),4),l=Q=>{let w=new JA;w.index=Q.index;for(let D of["position","normal","aK"])w.setAttribute(D,Q.attributes[D]);w.setAttribute("aI",m),w.instanceCount=u.length/4;let S=new Dt(w,t),M=(B%r+.5)/r*xt-xt/2,x=(Math.floor(B/r)+.5)/o*Ct-Ct/2;return w.boundingSphere=new xi(new y(M,1.4,x),10.5),S.userData.c=[M,x],i.add(S),S};return[l(A),l(s)]});return{G:i,count:c.reduce((u,B)=>u+B.length/4,0),lod(u,B=e?11:17){for(let[m,l]of g){let[Q,w]=m.userData.c,S=Math.hypot(u.position.x-Q,u.position.z-w,Math.max(0,u.position.y-3));m.visible=S<B,l.visible=!m.visible}}}}function Il(n){let e=new Jt,t=new Pt({uniforms:Bt,vertexShader:"varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 vW;varying float vD;"+hs+`void main(){vec2 p=vW.xz;float inF=step(abs(p.x),${(xt/2).toFixed(1)})*step(abs(p.y),${(Ct/2).toFixed(1)});float n=vn(p*.35)*.5+vn(p*2.3)*.3+vn(p*11.)*.2;vec3 gr=mix(vec3(.070,.105,.026),vec3(.150,.180,.052),n);gr=mix(gr,vec3(.22,.20,.09),dry*.55);
 float strip=step(${(Ct/2+8).toFixed(1)},p.y)*0.;vec3 far1=mix(vec3(.20,.24,.07),vec3(.36,.31,.13),step(.5,h1(floor(p/70.+.3))));gr=mix(gr,far1*(.8+.3*n),smoothstep(70.,130.,length(p)));
 float cr=corn(p);vec3 di=mix(vec3(.17,.115,.066),vec3(.27,.19,.115),vn(p*3.)*.6+vn(p*17.)*.4);float st=smoothstep(.86,.95,vn(p*vec2(9.,34.)));di=mix(di,vec3(.42,.32,.17),st*.7);
 float rowz=smoothstep(.30,.5,abs(fract(p.y/.78)-.5));vec3 fl=mix(di*.55,di,rowz);vec3 c=mix(gr,fl,inF);
 float edge=smoothstep(3.2,0.,max(abs(p.x)-${(xt/2).toFixed(1)},abs(p.y)-${(Ct/2).toFixed(1)}))*(1.-inF);c=mix(c,di*.9+vec3(.03,.05,.0),edge*.55);
 // lane from the road to the maze, and the yard
 float ln=smoothstep(3.4,2.6,abs(p.x-${(an.enter[0]-xt/2).toFixed(1)}-sin(p.y*.05)*0.)-max(0.,(p.y-52.)*.25))*step(${(Ct/2).toFixed(1)},p.y)*smoothstep(74.,60.,p.y);c=mix(c,vec3(.36,.32,.27)*(.8+.3*n),ln);float rd=smoothstep(4.2,3.6,abs(p.y-76.-sin(p.x*.012)*5.));c=mix(c,vec3(.20,.20,.21)*(.9+.2*n),rd);
 float sn=snow*smoothstep(.10,.42,n+snow*.5-ln*.12);float hoof=smoothstep(.62,.8,vn(p*2.1+5.))*inF*(1.-left(p));c=mix(c,vec3(.74,.79,.87)*(1.-hoof*.25),sn*.95);
 float sh=mix(1.,shade(vec3(p.x,0.02,p.y)),1.);float ao=1.-smoothstep(.3,.8,cr)*.8;vec3 L=sunC*max(sun.y,.0)*1.25*sh+sky*.95;vec3 o=c*L*ao+c*lamp(vW,vec3(0,1,0))*2.2;gl_FragColor=vec4(fogit(o,vD),1.);`+cs+"}"}),i=new Dt(new En(900,90).rotateX(-Math.PI/2),t);e.add(i);let A=new Pt({uniforms:Bt,vertexShader:`attribute vec3 color;varying vec3 vC,vN,vW;varying float vD;void main(){vC=color;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
#ifdef USE_INSTANCING
w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*normal);
#endif
#ifdef USE_INSTANCING_COLOR
vC*=instanceColor;
#endif
vW=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec3 vC,vN,vW;varying float vD;"+hs+"void main(){vec3 n=normalize(vN);vec3 c=vC;float sn=snow*smoothstep(.45,.8,n.y+vn(vW.xz*3.)*.25);c=mix(c,vec3(.78,.83,.90),sn);vec3 L=sunC*max(dot(n,sun),0.)+sky*(.7+.4*n.y);vec3 o=c*L+c*lamp(vW,n);gl_FragColor=vec4(fogit(o,vD),1.);"+cs+"}"}),s=(k,ie)=>{let z=new Pe(ie),j=k.attributes.position.count,ne=new Float32Array(j*3);for(let he=0;he<j;he++)ne.set([z.r,z.g,z.b],he*3);return k.setAttribute("color",new bt(ne,3)),k.deleteAttribute("uv"),k},r=[],o=(k,ie,z,j,ne,he,oe,Se=0)=>{let Oe=s(new Hi(k,ie,z).toNonIndexed(),oe);Oe.rotateY(Se),Oe.translate(j,ne,he),r.push(Oe)},a=(k,ie,z,j,ne,he,oe,Se=0,Oe=.6)=>{let Fe=new Mn([new ae(-k/2-Oe,0),new ae(0,z),new ae(k/2+Oe,0),new ae(k/2+Oe,-.22),new ae(0,z-.24),new ae(-k/2-Oe,-.22)]),Ge=s(new tA(Fe,{depth:ie+1.2,bevelEnabled:!1}),oe);Ge.translate(0,0,-ie/2-.6),Ge.rotateY(Se),Ge.translate(j,ne,he),r.push(Ge)},c=(k,ie,z,j,ne,he,oe,Se)=>{let Oe=new Mn([new ae(-k/2,0),new ae(0,ie),new ae(k/2,0)]),Fe=s(new tA(Oe,{depth:.1,bevelEnabled:!1}),he);Fe.translate(0,0,Se),Fe.rotateY(oe),Fe.translate(z,j,ne),r.push(Fe)},h="#8e2b22",d="#e9e6de",g=(k,ie,z,j,ne,he)=>{o(z,ne*.45,j,k,ne*.225,ie,d,he),o(z-.02,ne*.55,j-.02,k,ne*.725,ie,h,he),c(z,z*.34,k,ne,ie,h,he,j/2-.1),c(z,z*.34,k,ne,ie,h,he,-j/2),a(z,j,z*.36,k,ne+.05,ie,"#6d7378",he);for(let oe of[-.3,0,.3]){let Se=Math.cos(he),Oe=Math.sin(he),Fe=j*oe;o(.12,1.1,1.3,k+Se*(z/2)+Oe*Fe,ne*.3,ie-Oe*(z/2)+Se*Fe,"#2a2f33",he),o(.12,1.1,1.3,k-Se*(z/2)+Oe*Fe,ne*.3,ie+Oe*(z/2)+Se*Fe,"#2a2f33",he)}o(3.2,3.4,.14,k+Math.sin(he)*j/2,1.7,ie+Math.cos(he)*j/2,"#6f1f18",he)};g(44,56,11,24,6,Math.PI/2-.05),g(63,50,9,16,5,.02),o(9,3.2,7,22,1.6,52,d),a(7,9,2.6,22,3.2,52,"#4b5157",Math.PI/2),o(9.6,.16,2.4,22,2.7,47.6,"#4b5157");for(let k of[-4.4,-1.5,1.5,4.4])o(.16,2.7,.16,22+k,1.35,46.6,d);o(1.1,2.1,.1,22,1.05,48.46,"#7a2a20");for(let k of[-2.8,2.8])o(1.5,1.2,.1,22+k,1.7,48.46,"#33424c");let u=s(new _i(2.4,2.4,13,28).toNonIndexed(),"#b9bdc0");u.translate(53,6.5,63),r.push(u);let B=s(new en(2.42,24,10,0,7,0,1.6).toNonIndexed(),"#8c9297");B.translate(53,13,63),r.push(B);let m=xt/2+5;for(let k=-44;k<=40;k+=4)if(o(.16,1.7,.16,m,.85,k,"#7b6a55"),Math.abs(k+2)>5&&k<40)for(let ie of[.5,.95,1.4])o(.06,.08,4,m,ie,k+2,"#8d7b63");for(let k=m;k<m+90;k+=4)for(let ie of[-44,40]){o(.16,1.7,.16,k,.85,ie,"#7b6a55");for(let z of[.5,.95,1.4])o(4,.08,.06,k+2,z,ie,"#8d7b63")}let l=k=>{let ie=0;k.forEach(Se=>{ie+=Se.attributes.position.count});let z=new Float32Array(ie*3),j=new Float32Array(ie*3),ne=new Float32Array(ie*3),he=0;k.forEach(Se=>{Se.computeVertexNormals(),z.set(Se.attributes.position.array,he),j.set(Se.attributes.normal.array,he),ne.set(Se.attributes.color.array,he),he+=Se.attributes.position.count*3});let oe=new Rt;return oe.setAttribute("position",new bt(z,3)),oe.setAttribute("normal",new bt(j,3)),oe.setAttribute("color",new bt(ne,3)),oe};e.add(new Dt(l(r),A));let Q=new Jt;{let k=[],ie=(z,j,ne,he,oe,Se)=>{let Oe=s(new Hi(z,j,ne).toNonIndexed(),"#b9281f");Oe.translate(he,oe,Se),k.push(Oe)};for(let z of[.35,.68,1,1.32,1.64])ie(.07,.07,9.6,0,z,4.8);for(let z of[0,3.2,6.4,9.6])ie(.08,1.45,.08,0,1,z);Q.add(new Dt(l(k),A)),Q.position.set(m,0,-6.8)}e.add(Q);let w=sc(99),S=new GA(1,n?3:4),M=S.attributes.position;for(let k=0;k<M.count;k++){let ie=new y().fromBufferAttribute(M,k),z=1+.1*Math.sin(ie.x*6+ie.y*5)+.09*Math.sin(ie.z*8+ie.x*4)+.05*Math.sin(ie.y*15+ie.z*13);M.setXYZ(k,ie.x*z,ie.y*z,ie.z*z)}S.attributes.normal.array.set(S.attributes.position.array),s(S,"#ffffff");let x=[],D=[],f=(k,ie,z)=>{D.push([k,ie,z]);for(let ne=0;ne<5;ne++){let he=ne/5*6.283+w(),oe=ne===4?0:z*.52;x.push([k+Math.cos(he)*oe,z*(ne===4?1.75:1.05+w()*.4),ie+Math.sin(he)*oe,z*(.62+w()*.16)])}};for(let k=0;k<80;k++)f(-xt/2-14-w()*26,-52+w()*104,3.4+w()*2.6);for(let k=0;k<115;k++)f(-95+w()*260,-Ct/2-16-w()*26,3.4+w()*2.8);for(let k=0;k<130;k++){let ie=w()*6.283,z=210+w()*210;f(Math.cos(ie)*z,Math.sin(ie)*z,5+w()*5)}for(let k=0;k<9;k++)f(78+w()*26,66+w()*6,3+w()*1.6);let E=new Pt({uniforms:Bt,vertexShader:"varying vec3 vC,vN,vW,vP;varying float vD;void main(){vC=instanceColor;vP=position*3.+vec3(instanceMatrix[3].xz,1.);vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*normal);vW=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 vC,vN,vW,vP;varying float vD;"+hs+"void main(){float a=vn(vW.xy*2.6+vW.z*1.7)*.55+vn(vW.zy*6.3+vW.x*2.)*.45;vec3 n=normalize(vN);vec3 V=normalize(cameraPosition-vW);float e=dot(n,V);if(a<.30+(1.-smoothstep(.0,.55,e))*.42+dry*.30)discard;float b=vn(vW.xz*9.+vW.y*7.);vec3 nn=normalize(n+(vec3(a,b,fract(a*7.))-.5)*1.1);vec3 c=mix(vC,vec3(.115,.095,.085),dry)*(.55+.9*b);float sn=snow*smoothstep(.35,.8,n.y+(b-.5));c=mix(c,vec3(.75,.80,.88),sn);vec3 L=sunC*(max(dot(nn,sun),0.)*.95+.10)+sky*(.55+.45*nn.y);vec3 o=c*L*(.55+.45*smoothstep(-.7,.5,n.y))+c*lamp(vW,n);gl_FragColor=vec4(fogit(o,vD),1.);"+cs+"}"}),L=new $i(S,E,x.length),U=new ri,v=new Pe,N=["#3f5a24","#54702c","#7a7a26","#a5661f","#b57a22","#476227","#9c4a1c"],b=0;x.forEach((k,ie)=>{ie%5===0&&(b=Math.floor(w()*7)),U.position.set(k[0],k[1],k[2]),U.scale.set(k[3],k[3]*.92,k[3]),U.rotation.set(w()*6,w()*6,0),U.updateMatrix(),L.setMatrixAt(ie,U.matrix),L.setColorAt(ie,v.set(N[b]).multiplyScalar(.85+w()*.3))}),L.frustumCulled=!1,e.add(L),U.rotation.set(0,0,0);let H=s(new _i(.045,.09,1,6).translate(0,.5,0),"#4a3a2e"),O=new $i(H,A,D.length*6),P=0;D.forEach(([k,ie,z])=>{U.position.set(k,0,ie),U.rotation.set(0,0,0),U.scale.set(z,z*1.5,z),U.updateMatrix(),O.setMatrixAt(P++,U.matrix);for(let j=0;j<5;j++)U.position.set(k,z*(.7+j*.14),ie),U.rotation.set(0,j*2.4,0),U.rotateZ(-.55-j%3*.14),U.scale.set(z*.42,z*(1.05-j*.08),z*.42),U.updateMatrix(),O.setMatrixAt(P++,U.matrix)}),O.frustumCulled=!1,e.add(O);let Y=new en(.3,14,10),V=Y.attributes.position;for(let k=0;k<V.count;k++){let ie=V.getX(k),z=V.getZ(k),j=Math.atan2(z,ie),ne=1-.1*Math.pow(Math.abs(Math.cos(j*4)),6);V.setXYZ(k,ie*ne,V.getY(k)*.78,z*ne)}Y.computeVertexNormals(),s(Y,"#ffffff");let G=new $i(Y,A,170);for(let k=0;k<170;k++){let ie=k<26;U.position.set(ie?17+w()*10:-34+w()*42,.2,ie?45.6+w()*.9:46+w()*20),U.scale.setScalar(.8+w()*.9),U.rotation.set(w()*.4,w()*6,w()*.4),U.updateMatrix(),G.setMatrixAt(k,U.matrix),G.setColorAt(k,v.set(["#e0701a","#d9601a","#ee8a24"][k%3]))}G.frustumCulled=!1,e.add(G);let q={top:{value:new Pe("#5f8fc2")},mid:{value:new Pe("#f0cf9c")},st:{value:0},sun:Bt.sun,sunC:{value:new Pe(1,.8,.5)},moon:{value:0},t:Bt.t},ce=new Dt(new en(880,40,24),new Pt({uniforms:q,side:Yt,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 top,mid,sun,sunC;uniform float st,moon,t;float h(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(mid,top,pow(smoothstep(0.,.55,y),.62));float s=max(dot(n,sun),0.);c+=sunC*(pow(s,9.)*.28+pow(s,90.)*.5)*(1.-moon);vec3 q=n*210.;vec3 i=floor(q);float r=h(i);float k=step(.9865,r)*smoothstep(.42,.05,length(fract(q)-.5))*st*(.5+.5*h(i+3.));c+=vec3(.9,.95,1.)*k*smoothstep(.02,.2,y);vec3 m=normalize(vec3(.45,.42,-.8));float md=dot(n,m);c+=moon*(vec3(1.,.96,.86)*smoothstep(.99935,.9995,md)*(.8+.2*h(floor(n*90.)))+vec3(.35,.42,.55)*pow(max(md,0.),160.)*.5);gl_FragColor=vec4(c,1.);"+cs+"}"}));return e.add(ce),{G:e,sk:q,gate:Q,FX:m,pm:A}}function Ul(){on.sun.value.copy(Bt.sun.value),on.sunC.value.copy(Bt.sunC.value),on.sky.value.copy(Bt.sky.value),on.snow.value=Bt.snow.value,on.t.value=Bt.t.value,on.fogC.value.copy(Bt.fogC.value),on.fogD.value.copy(Bt.fogD.value)}var mE=document.documentElement,ZB=matchMedia("(prefers-reduced-motion:reduce)").matches,rc=[...document.querySelectorAll("h1,h2")];rc.forEach(n=>{n.dataset.t=n.textContent});if(!ZB&&"IntersectionObserver"in window){rc.forEach(e=>e.classList.add("mz"));let n=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(setTimeout(()=>t.target.classList.add("full"),260),n.unobserve(t.target))}),{threshold:.35});(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>rc.forEach(e=>n.observe(e)))}var Gt=(n,e=document)=>e.querySelector(n),vl=Gt(".walk"),Zt=Gt(".walk canvas"),us=document.documentElement,xE=Gt(".conceptbar"),Fo=matchMedia("(prefers-reduced-motion:reduce)").matches,{sin:Ki,cos:oc,abs:xo,min:Fn,max:xl,PI:Fl,hypot:So,atan2:FE}=Math,Ze=null,ac=!0,Ll=0,Ln=4,Io=0,gs=16,Uo=0,wt={start:Gt(".w0"),hud:Gt(".hud"),time:Gt(".wt"),coins:Gt(".wn"),map:Gt(".wm"),mc:Gt(".wm canvas"),night:Gt("[data-w=night]"),mapb:Gt("[data-w=map]"),quit:Gt("[data-w=quit]"),end:Gt(".w9"),say:Gt(".wsay")},qB=[[-52,-28.6],[-19.8,2],[24.6,18.6],[47,-12],[-30,29.4]];async function jB(){let n=innerWidth<900,e=await Dl(),t=new Mo({canvas:Zt,antialias:!0,powerPreference:"high-performance"}),i=Fn(devicePixelRatio||1,n?1.6:1.5);t.setPixelRatio(i),t.toneMapping=qA;let A=new xA,s=new Xt(64,1,.06,1500),r=Sl(e,n),o=Il(n);A.add(r.G,o.G),Bt.dry.value=.1;let a=await new VA().loadAsync("img/nickel.webp");a.colorSpace=Vt,a.anisotropy=4;let c=new _i(.3,.3,.045,40).rotateX(Fl/2),h=new wn({color:"#b98548"}),d=new wn({map:a}),g=new En(.3,40),u=qB.map(([P,Y])=>{let V=[1e9];for(let ie=-40;ie<=40;ie++)for(let z=-40;z<=40;z++){let j=P+ie*.2,ne=Y+z*.2;if(e(j,ne)>.95&&e(j+.4,ne)>.6&&e(j-.4,ne)>.6&&e(j,ne+.4)>.6&&e(j,ne-.4)>.6){let he=So(j-P,ne-Y);he<V[0]&&(V=[he,j,ne])}}let G=new Jt,q=new Dt(c,h),ce=new Dt(g,d),k=new Dt(g,d);return ce.position.z=.024,k.position.z=-.024,k.rotation.y=Fl,G.add(q,ce,k),G.position.set(V[1],1.25,V[2]),A.add(G),{G,x:V[1],z:V[2],got:!1,t:0}}),B=an.enter[0]-xt/2,m=an.exit[0]-xt/2,l={x:B,z:Ct/2+3.2,a:0,v:0,w:0,go:0,turn:0,on:!1,t:0,n:0,night:!1,nk:0,map:!1,done:!1,step:0,pit:0,trail:[]},Q=1,w=1,S=0,M=i,x=0,D=()=>{Q=Zt.clientWidth,w=Zt.clientHeight,t.setSize(Q,w,!1),s.aspect=Q/w,s.fov=Q<w?74:62,s.updateProjectionMatrix(),Ln=4};D(),addEventListener("resize",D),new ResizeObserver(D).observe(Zt);let f=(P,Y)=>{if(Y>Ct/2)return xo(P-B)<3.4&&Y<Ct/2+6;if(Y<-Ct/2)return xo(P-m)<3&&Y>-Ct/2-6;let V=.3;return e(P,Y)>.5&&e(P+V,Y)>.34&&e(P-V,Y)>.34&&e(P,Y+V)>.34&&e(P,Y-V)>.34},E=wt.mc.getContext("2d"),L=document.createElement("canvas");L.width=496,L.height=296;{let P=L.getContext("2d"),Y=P.createImageData(496,296);for(let V=0;V<296;V++)for(let G=0;G<496;G++){let q=e(G/4-xt/2+.1,V/4-Ct/2+.1),ce=(V*496+G)*4,k=Ki(G*12.9+V*78.2)*43758%1;Y.data.set([Gi(31,217,q)+k*9,Gi(90,168,q)+k*12,Gi(44,104,q)+k*6,255],ce)}P.putImageData(Y,0,0)}wt.mc.width=496,wt.mc.height=296;let U=()=>{E.drawImage(L,0,0),E.lineWidth=3,E.strokeStyle="#fff",E.setLineDash([5,5]),E.beginPath(),l.trail.forEach(([P,Y],V)=>E[V?"lineTo":"moveTo"]((P+xt/2)*4,(Y+Ct/2)*4)),E.stroke(),E.setLineDash([]),u.forEach(P=>{P.got&&(E.fillStyle="#ffc61a",E.beginPath(),E.arc((P.x+xt/2)*4,(P.z+Ct/2)*4,7,0,7),E.fill())}),E.save(),E.translate((l.x+xt/2)*4,(l.z+Ct/2)*4),E.rotate(-l.a),E.fillStyle="#c22a20",E.strokeStyle="#fff",E.beginPath(),E.moveTo(0,-15),E.lineTo(11,12),E.lineTo(0,6),E.lineTo(-11,12),E.closePath(),E.fill(),E.stroke(),E.restore()},v=P=>{let Y=(G,q)=>G.map((ce,k)=>Gi(ce,q[k],P)),V=Y([-.72,.3,.3],[.45,.42,-.8]);Bt.sun.value.set(...V).normalize(),Bt.sunC.value.setRGB(...Y([2.2,1.45,.8],[.11,.145,.22])),Bt.sky.value.setRGB(...Y([.38,.45,.58],[.032,.048,.085])),Bt.fogC.value.set("#e3b98a").lerp(new Pe("#0a1220"),P),Bt.fogD.value.set(Gi(60,14,P),Gi(360,120,P)),o.sk.top.value.set("#4d7fbd").lerp(new Pe("#050a16"),P),o.sk.mid.value.set("#f3c48c").lerp(new Pe("#101d33"),P),o.sk.st.value=P,o.sk.moon.value=P,o.sk.sunC.value.setRGB(1-P,.8*(1-P),.5*(1-P)),Bt.fI.value=P};v(0);let N=new y,b=new y,H=P=>Math.floor(P/60)+":"+String(Math.floor(P%60)).padStart(2,"0"),O=P=>{wt.say.textContent=P,wt.say.classList.add("on"),clearTimeout(O.t),O.t=setTimeout(()=>wt.say.classList.remove("on"),2600)};return{info:t.info,S:l,nk:u,free:f,cam:s,open:e,say:O,reset(){Object.assign(l,{x:B,z:Ct/2+3.2,a:0,v:0,go:0,turn:0,on:!0,t:0,nk:0,done:!1,pit:0,trail:[]}),u.forEach(P=>{P.got=!1,P.t=0,P.G.visible=!0,P.G.scale.setScalar(1)}),wt.coins.textContent="0 of 5",wt.time.textContent="0:00",Ln=4},ease(P=1){if(P<0){i=M,t.setPixelRatio(i),D();return}S++,S<=5&&(M=i,i=xl(.6,i*.84),t.setPixelRatio(i),D())},map:U,frame(P){if(x+=P,Bt.t.value=x,l.n+=((l.night?1:0)-l.n)*Fn(1,P*2.6),v(ls(l.n)),l.on){l.t+=P,l.w+=(l.turn-l.w)*Fn(1,P*8),l.a-=l.w*P*1.75,l.v+=(l.go-l.v)*Fn(1,P*7);let V=l.v*3*P,G=-Ki(l.a)*V,q=-oc(l.a)*V,ce=l.x,k=l.z;f(l.x+G,l.z)&&(l.x+=G),f(l.x,l.z+q)&&(l.z+=q);let ie=So(l.x-ce,l.z-k);if(l.step+=ie,ie<xo(V)*.4&&l.v>.3){if(l.bump=(l.bump||0)+P,l.bump>.5)for(let j of[1,-1]){let ne=l.a+j*.9;if(f(l.x-Ki(ne)*.5,l.z-oc(ne)*.5)){l.a+=j*P*1.6;break}}}else l.bump=0;let z=l.trail[l.trail.length-1];(!z||So(z[0]-l.x,z[1]-l.z)>1)&&(l.trail.push([l.x,l.z]),l.trail.length>900&&l.trail.shift()),wt.time.textContent=H(l.t),l.map&&U(),u.forEach(j=>{!j.got&&So(j.x-l.x,j.z-l.z)<1&&(j.got=!0,l.nk++,wt.coins.textContent=l.nk+" of 5",O(l.nk===5?"That\u2019s all five. Now get out.":"Wooden nickel. "+(5-l.nk)+" to go."))}),l.z<-Ct/2-.6&&!l.done&&(l.done=!0,l.on=!1,l.go=l.turn=0,wt.end.querySelector("b").textContent=H(l.t),wt.end.querySelector("i").textContent=l.nk===5?"with all five nickels":l.nk?"with "+l.nk+" of the 5 nickels":"and no nickels",Ze.over())}u.forEach((V,G)=>{V.G.rotation.y=x*1.6+G,V.got?(V.t+=P*2.4,V.G.position.y=1.25+V.t*.9,V.G.scale.setScalar(xl(.001,1-V.t)),V.t>1&&(V.G.visible=!1)):V.G.position.y=1.25+Ki(x*2+G)*.06}),h.color.set("#b98548").multiplyScalar(Gi(1,.5,l.n)),d.color.setScalar(Gi(1,.62,l.n));let Y=l.on||Fo?0:Ki(x*.3)*.1;s.position.set(l.x,1.62+(Fo?0:Ki(l.step*4.4)*.028*Fn(1,l.v+.001)),l.z),N.set(-Ki(l.a+Y),l.pit,-oc(l.a+Y)),b.copy(s.position).add(N),s.lookAt(b),s.updateMatrixWorld(),Bt.fd.value.copy(N).add(new y(Ki(x*1.1)*.03,-.03+Ki(x*.8)*.02,0)).normalize(),Bt.fp.value.set(.22,-.32,.1).applyQuaternion(s.quaternion).add(s.position),r.lod(s,n?10:16),Ul(),!window.__nr&&t.render(A,s)},over(){wt.end.hidden=!1,wt.hud.hidden=!0,wt.start.hidden=!0,us.classList.remove("walking"),wt.end.querySelector("button").focus({preventScroll:!0})}}}var Nt={},Tl=()=>{let n=Ze.S,e=Nt.ArrowUp||Nt.w||Nt.W,t=Nt.ArrowDown||Nt.s||Nt.S,i=Nt.ArrowLeft||Nt.a||Nt.A,A=Nt.ArrowRight||Nt.d||Nt.D;n.go=e?1:t?-.6:0,n.turn=A?1:i?-1:0};addEventListener("keydown",n=>{!Ze||!Ze.S.on||(/^(Arrow|[wasdWASD]$)/.test(n.key)?(Nt[n.key]=1,Tl(),n.preventDefault()):n.key==="Escape"?zl():(n.key==="m"||n.key==="M")&&cc())});addEventListener("keyup",n=>{Ze&&Nt[n.key]&&(Nt[n.key]=0,Tl())});addEventListener("blur",()=>{if(Ze){for(let n in Nt)Nt[n]=0;Ze.S.go=Ze.S.turn=0}});var vn=null,Rl=n=>{if(!vn||n.pointerId!==vn.id)return;let e=Zt.getBoundingClientRect(),t=n.pointerType==="touch",i=t?(n.clientX-vn.x)/90:(n.clientX-e.left-e.width/2)/(e.width*.3);Ze.S.turn=ls(xo(i)<.08?0:i,-1.25,1.25)};Zt.addEventListener("pointerdown",n=>{if(!(!Ze||!Ze.S.on)){vn={id:n.pointerId,x:n.clientX};try{Zt.setPointerCapture(n.pointerId)}catch{}Ze.S.go=1,Rl(n),n.preventDefault()}});Zt.addEventListener("pointermove",Rl);var bl=n=>{vn&&n.pointerId===vn.id&&(vn=null,Ze.S.go=Ze.S.turn=0)};Zt.addEventListener("pointerup",bl);Zt.addEventListener("pointercancel",bl);Zt.addEventListener("contextmenu",n=>n.preventDefault());var yl=()=>{Ze&&(Ze.reset(),wt.start.hidden=!0,wt.end.hidden=!0,wt.hud.hidden=!1,us.classList.add("walking"),vl.scrollIntoView({block:"start",behavior:Fo?"auto":"smooth"}),Zt.focus({preventScroll:!0}))},zl=()=>{Ze.S.on=!1,Ze.S.go=Ze.S.turn=0,wt.start.hidden=!1,wt.hud.hidden=!0,us.classList.remove("walking"),Ze.S.map&&cc(),Ln=4},cc=()=>{let n=!Ze.S.map;Ze.S.map=n,wt.map.hidden=!n,wt.mapb.setAttribute("aria-pressed",n),n&&Ze.map()};document.querySelectorAll("[data-w=start]").forEach(n=>n.addEventListener("click",yl));wt.quit.addEventListener("click",zl);wt.mapb.addEventListener("click",()=>{cc(),Zt.focus({preventScroll:!0})});document.querySelectorAll("[data-w=night]").forEach(n=>n.addEventListener("click",()=>{Ze.S.night=!Ze.S.night,document.querySelectorAll("[data-w=night]").forEach(e=>{e.setAttribute("aria-pressed",Ze.S.night),e.textContent=Ze.S.night?"Make it day":"Make it night"}),Ln=4,Ze.S.on&&Zt.focus({preventScroll:!0})}));var Pl=!1;try{Pl=!!document.createElement("canvas").getContext("webgl2")}catch{}var $B=async()=>{if(Pl)try{Ze=await jB(),Ze.frame(.016),us.classList.add("gl")}catch(n){Ze=null,console.warn(n)}Ze?requestAnimationFrame(Yl):us.classList.add("nogl")};new IntersectionObserver(n=>{ac=n[0].isIntersecting}).observe(vl);function Yl(n){let e=n-Ll;e<200&&!document.hidden&&ac&&!window.__hold&&(Io++,gs+=(e-gs)*.06,Io>130&&(Uo&&gs>Uo*.9?(Ze.ease(-1),Uo=0,Io=-1e9):gs>21&&(Uo=gs,Ze.ease(),Io=20)));let t=Fn(.05,e/1e3||.016);Ll=n,!window.__hold&&ac&&(!Fo||Ze.S.on||Ln>0)&&(Ze.frame(t),Ln>0&&(Ln-=t)),requestAnimationFrame(Yl)}window.__step=n=>Ze.frame(n);window.__api=()=>Ze;window.__info=()=>Ze&&Ze.info.render;window.__begin=yl;$B();var ds=Gt(".cost");if(ds){let n=ds.elements,e=Gt(".csum"),t=s=>s>=30?7:s>=25?7.5:s>=20?8:s>=15?8.5:9,i=s=>"$"+(s%1?s.toFixed(2):s),A=()=>{let s=B=>ls(parseInt(n[B].value,10)||0,0,500),r=s("a"),o=s("s"),a=s("l"),c=r+o,h=r*10+o*7,d=c>=10?c*t(c):1e9,g=Fn(h,d);if(!c){e.innerHTML="<b>$0</b><p>Add the people who are coming.</p>";return}let u;d<h?u=`Group price for ${c} people: ${i(t(c))} each. Call ahead to reserve, and pay together.`:u=c>=10?"Paying one by one is the better price for you, thanks to the seniors and veterans.":`${r?r+" at $10":""}${r&&o?", ":""}${o?o+" at $7":""}.`,a&&(u+=` That includes ${a} rented flashlight${a>1?"s":""}.`),e.innerHTML=`<b>${i(g+a)}</b><p>${u}</p>`};ds.addEventListener("input",A),ds.addEventListener("click",s=>{let r=s.target.closest("button[data-d]");if(!r)return;let o=n[r.dataset.k];o.value=ls((parseInt(o.value,10)||0)+ +r.dataset.d,0,500),A()}),ds.addEventListener("submit",s=>s.preventDefault()),A()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
