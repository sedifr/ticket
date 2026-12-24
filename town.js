(()=>{var im=0,Xd=1,sm=2;var _r=1,Ih=2,va=3,zs=0,kn=1,mn=2,xr=0,ya=1,wn=2,qd=3,Yd=4,ko=5;var vr=100,rm=101,am=102,om=103,lm=104,cm=200,Go=201,hm=202,um=203,Zd=204,Ma=205,dm=206,fm=207,pm=208,mm=209,gm=210,_m=211,xm=212,vm=213,ym=214,Yc=0,Zc=1,Jc=2,sa=3,$c=4,Kc=5,Qc=6,jc=7,Lh=0,Mm=1,Sm=2,Zi=0,Jd=1,$d=2,Kd=3,Qd=4,jd=5,tf=6,Vo=7;var ef=300,gs=301,Hs=302,Wo=303,Xo=304,Hi=1e3,Oi=1001,th=1002,xn=1003,Dh=1004;var nf=1005;var Bn=1006,bm=1007;var yr=1008;var ei=1009,sf=1010,rf=1011,Sa=1012,Nh=1013,Pi=1014,fi=1015,Ii=1016,Uh=1017,Fh=1018,Mr=1020,af=35902,of=35899,lf=1021,cf=1022,Li=1023,ki=1026,Ji=1027,Oh=1028,Bh=1029,ks=1030,zh=1031;var Hh=1033,qo=33776,Yo=33777,Zo=33778,Jo=33779,kh=35840,Gh=35841,Vh=35842,Wh=35843,Xh=36196,qh=37492,Yh=37496,Zh=37488,Jh=37489,$o=37490,$h=37491,Kh=37808,Qh=37809,jh=37810,tu=37811,eu=37812,nu=37813,iu=37814,su=37815,ru=37816,au=37817,ou=37818,lu=37819,cu=37820,hu=37821,uu=36492,du=36494,fu=36495,pu=36283,mu=36284,Ko=36285,gu=36286;var oo=2300,eh=2301,Xc=2302,Ld=2303,Dd=2400,Nd=2401,Ud=2402;var Em=3200;var Qo=0,wm=1,_s="",En="srgb",lo="srgb-linear",co="linear",Ye="srgb";var qc=7680;var Tm=519,Am=512,Rm=513,Cm=514,hf=515,Pm=516,Im=517,uf=518,df=519,ff=35044;var pf="300 es",vi=2e3,ra=2001;function r0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var a0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(a0.Float16Array=Float16Array);function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lm(){let i=ho("canvas");return i.style.display="block",i}var gp={},aa=null;function uo(...i){let t="THREE."+i.shift();aa?aa("log",t,...i):console.log(t,...i)}function Dm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=Dm(i);let t="THREE."+i.shift();if(aa)aa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Dm(i);let t="THREE."+i.shift();if(aa)aa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bi(...i){let t=i.join(" ");t in gp||(gp[t]=!0,_e(...i))}function Nm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Um={[Yc]:Yc,[Jc]:Qc,[$c]:$c,[sa]:Kc,[Zc]:Zc,[Qc]:Jc,[jc]:jc,[Kc]:sa},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var id=Math.PI/180,nh=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function l0(i,t){return(i%t+t)%t}function sd(i,t,e){return(1-e)*i+e*t}function _u(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fm(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Om(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yf=class yf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yf.prototype.isVector2=!0;var Mt=yf,Vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],m=n[s+3],p=r[a+0],d=r[a+1],y=r[a+2],E=r[a+3];if(m!==E||c!==p||h!==d||f!==y){let g=c*p+h*d+f*y+m*E;g<0&&(p=-p,d=-d,y=-y,E=-E,g=-g);let _=1-o;if(g<.9995){let T=Math.acos(g),L=Math.sin(T);_=Math.sin(_*T)/L,o=Math.sin(o*T)/L,c=c*_+p*o,h=h*_+d*o,f=f*_+y*o,m=m*_+E*o}else{c=c*_+p*o,h=h*_+d*o,f=f*_+y*o,m=m*_+E*o;let T=1/Math.sqrt(c*c+h*h+f*f+m*m);c*=T,h*=T,f*=T,m*=T}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],m=r[a],p=r[a+1],d=r[a+2],y=r[a+3];return t[e]=o*y+f*m+c*d-h*p,t[e+1]=c*y+f*p+h*m-o*d,t[e+2]=h*y+f*d+o*p-c*m,t[e+3]=f*y-o*m-c*p-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),m=o(r/2),p=c(n/2),d=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=p*f*m+h*d*y,this._y=h*d*m-p*f*y,this._z=h*f*y+p*d*m,this._w=h*f*m-p*d*y;break;case"YXZ":this._x=p*f*m+h*d*y,this._y=h*d*m-p*f*y,this._z=h*f*y-p*d*m,this._w=h*f*m+p*d*y;break;case"ZXY":this._x=p*f*m-h*d*y,this._y=h*d*m+p*f*y,this._z=h*f*y+p*d*m,this._w=h*f*m-p*d*y;break;case"ZYX":this._x=p*f*m-h*d*y,this._y=h*d*m+p*f*y,this._z=h*f*y-p*d*m,this._w=h*f*m+p*d*y;break;case"YZX":this._x=p*f*m+h*d*y,this._y=h*d*m+p*f*y,this._z=h*f*y-p*d*m,this._w=h*f*m-p*d*y;break;case"XZY":this._x=p*f*m-h*d*y,this._y=h*d*m-p*f*y,this._z=h*f*y+p*d*m,this._w=h*f*m+p*d*y;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],m=e[10],p=n+o+m;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>m){let d=2*Math.sqrt(1+n-o-m);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>m){let d=2*Math.sqrt(1+o-n-m);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+m-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*h+a*m-o*f,this.y=n+c*f+o*h-r*m,this.z=s+c*m+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rd.copy(this).projectOnVector(t),this.sub(rd)}reflect(t){return this.sub(rd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;var k=Mf,rd=new k,_p=new Vi,Sf=class Sf{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],m=n[7],p=n[2],d=n[5],y=n[8],E=s[0],g=s[3],_=s[6],T=s[1],L=s[4],w=s[7],I=s[2],R=s[5],v=s[8];return r[0]=a*E+o*T+c*I,r[3]=a*g+o*L+c*R,r[6]=a*_+o*w+c*v,r[1]=h*E+f*T+m*I,r[4]=h*g+f*L+m*R,r[7]=h*_+f*w+m*v,r[2]=p*E+d*T+y*I,r[5]=p*g+d*L+y*R,r[8]=p*_+d*w+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],m=f*a-o*h,p=o*c-f*r,d=h*r-a*c,y=e*m+n*p+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/y;return t[0]=m*E,t[1]=(s*h-f*n)*E,t[2]=(o*n-s*a)*E,t[3]=p*E,t[4]=(f*e-s*c)*E,t[5]=(s*r-o*e)*E,t[6]=d*E,t[7]=(n*c-h*e)*E,t[8]=(a*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ad.makeScale(t,e)),this}rotate(t){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ad.makeRotation(-t)),this}translate(t,e){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ad.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sf.prototype.isMatrix3=!0;var xe=Sf,ad=new xe,xp=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:t,whitePoint:n,transfer:co,toXYZ:xp,fromXYZ:vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:xp,fromXYZ:vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var ze=c0();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,ih=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zr===void 0&&(zr=ho("canvas")),zr.width=t.width,zr.height=t.height;let s=zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(od(s[a].image)):r.push(od(s[a]))}else r=od(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function od(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ih.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var u0=0,ld=new k,Dn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Bn,a=yr,o=Li,c=ei,h=i.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Gs(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ld).x}get height(){return this.source.getSize(ld).y}get depth(){return this.source.getSize(ld).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case th:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case th:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=ef;Dn.DEFAULT_ANISOTROPY=1;var bf=class bf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],m=c[8],p=c[1],d=c[5],y=c[9],E=c[2],g=c[6],_=c[10];if(Math.abs(f-p)<.01&&Math.abs(m-E)<.01&&Math.abs(y-g)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+E)<.1&&Math.abs(y+g)<.1&&Math.abs(h+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(h+1)/2,w=(d+1)/2,I=(_+1)/2,R=(f+p)/4,v=(m+E)/4,A=(y+g)/4;return L>w&&L>I?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=R/n,r=v/n):w>I?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=R/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=v/r,s=A/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-y)*(g-y)+(m-E)*(m-E)+(p-f)*(p-f));return Math.abs(T)<.001&&(T=1),this.x=(g-y)/T,this.y=(m-E)/T,this.z=(p-f)/T,this.w=Math.acos((h+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bf.prototype.isVector4=!0;var an=bf,sh=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends sh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rh=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ph=class Ph{constructor(t,e,n,s,r,a,o,c,h,f,m,p,d,y,E,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,m,p,d,y,E,g)}set(t,e,n,s,r,a,o,c,h,f,m,p,d,y,E,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=h,_[6]=f,_[10]=m,_[14]=p,_[3]=d,_[7]=y,_[11]=E,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ph().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),a=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=a*f,d=a*m,y=o*f,E=o*m;e[0]=c*f,e[4]=-c*m,e[8]=h,e[1]=d+y*h,e[5]=p-E*h,e[9]=-o*c,e[2]=E-p*h,e[6]=y+d*h,e[10]=a*c}else if(t.order==="YXZ"){let p=c*f,d=c*m,y=h*f,E=h*m;e[0]=p+E*o,e[4]=y*o-d,e[8]=a*h,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=d*o-y,e[6]=E+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*f,d=c*m,y=h*f,E=h*m;e[0]=p-E*o,e[4]=-a*m,e[8]=y+d*o,e[1]=d+y*o,e[5]=a*f,e[9]=E-p*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*f,d=a*m,y=o*f,E=o*m;e[0]=c*f,e[4]=y*h-d,e[8]=p*h+E,e[1]=c*m,e[5]=E*h+p,e[9]=d*h-y,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,d=a*h,y=o*c,E=o*h;e[0]=c*f,e[4]=E-p*m,e[8]=y*m+d,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*m+y,e[10]=p-E*m}else if(t.order==="XZY"){let p=a*c,d=a*h,y=o*c,E=o*h;e[0]=c*f,e[4]=-m,e[8]=h*f,e[1]=p*m+E,e[5]=a*f,e[9]=d*m-y,e[2]=y*m-d,e[6]=o*f,e[10]=E*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,f0)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Cs.crossVectors(n,oi),Cs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Cs.crossVectors(n,oi)),Cs.normalize(),hc.crossVectors(oi,Cs),s[0]=Cs.x,s[4]=hc.x,s[8]=oi.x,s[1]=Cs.y,s[5]=hc.y,s[9]=oi.y,s[2]=Cs.z,s[6]=hc.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],m=n[5],p=n[9],d=n[13],y=n[2],E=n[6],g=n[10],_=n[14],T=n[3],L=n[7],w=n[11],I=n[15],R=s[0],v=s[4],A=s[8],G=s[12],U=s[1],q=s[5],Y=s[9],z=s[13],J=s[2],$=s[6],lt=s[10],tt=s[14],ft=s[3],it=s[7],mt=s[11],At=s[15];return r[0]=a*R+o*U+c*J+h*ft,r[4]=a*v+o*q+c*$+h*it,r[8]=a*A+o*Y+c*lt+h*mt,r[12]=a*G+o*z+c*tt+h*At,r[1]=f*R+m*U+p*J+d*ft,r[5]=f*v+m*q+p*$+d*it,r[9]=f*A+m*Y+p*lt+d*mt,r[13]=f*G+m*z+p*tt+d*At,r[2]=y*R+E*U+g*J+_*ft,r[6]=y*v+E*q+g*$+_*it,r[10]=y*A+E*Y+g*lt+_*mt,r[14]=y*G+E*z+g*tt+_*At,r[3]=T*R+L*U+w*J+I*ft,r[7]=T*v+L*q+w*$+I*it,r[11]=T*A+L*Y+w*lt+I*mt,r[15]=T*G+L*z+w*tt+I*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],m=t[6],p=t[10],d=t[14],y=t[3],E=t[7],g=t[11],_=t[15],T=c*d-h*p,L=o*d-h*m,w=o*p-c*m,I=a*d-h*f,R=a*p-c*f,v=a*m-o*f;return e*(E*T-g*L+_*w)-n*(y*T-g*I+_*R)+s*(y*L-E*I+_*v)-r*(y*w-E*R+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-n*(r*f-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],m=t[9],p=t[10],d=t[11],y=t[12],E=t[13],g=t[14],_=t[15],T=e*o-n*a,L=e*c-s*a,w=e*h-r*a,I=n*c-s*o,R=n*h-r*o,v=s*h-r*c,A=f*E-m*y,G=f*g-p*y,U=f*_-d*y,q=m*g-p*E,Y=m*_-d*E,z=p*_-d*g,J=T*z-L*Y+w*q+I*U-R*G+v*A;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/J;return t[0]=(o*z-c*Y+h*q)*$,t[1]=(s*Y-n*z-r*q)*$,t[2]=(E*v-g*R+_*I)*$,t[3]=(p*R-m*v-d*I)*$,t[4]=(c*U-a*z-h*G)*$,t[5]=(e*z-s*U+r*G)*$,t[6]=(g*w-y*v-_*L)*$,t[7]=(f*v-p*w+d*L)*$,t[8]=(a*Y-o*U+h*A)*$,t[9]=(n*U-e*Y-r*A)*$,t[10]=(y*R-E*w+_*T)*$,t[11]=(m*w-f*R-d*T)*$,t[12]=(o*G-a*q-c*A)*$,t[13]=(e*q-n*G+s*A)*$,t[14]=(E*L-y*I-g*T)*$,t[15]=(f*I-m*L+p*T)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,m=o+o,p=r*h,d=r*f,y=r*m,E=a*f,g=a*m,_=o*m,T=c*h,L=c*f,w=c*m,I=n.x,R=n.y,v=n.z;return s[0]=(1-(E+_))*I,s[1]=(d+w)*I,s[2]=(y-L)*I,s[3]=0,s[4]=(d-w)*R,s[5]=(1-(p+_))*R,s[6]=(g+T)*R,s[7]=0,s[8]=(y+L)*v,s[9]=(g-T)*v,s[10]=(1-(p+E))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hr.set(s[0],s[1],s[2]).length(),o=Hr.set(s[4],s[5],s[6]).length(),c=Hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let h=1/a,f=1/o,m=1/c;return wi.elements[0]*=h,wi.elements[1]*=h,wi.elements[2]*=h,wi.elements[4]*=f,wi.elements[5]*=f,wi.elements[6]*=f,wi.elements[8]*=m,wi.elements[9]*=m,wi.elements[10]*=m,e.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=vi,c=!1){let h=this.elements,f=2*r/(e-t),m=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),y,E;if(c)y=r/(a-r),E=a*r/(a-r);else if(o===vi)y=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===ra)y=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=m,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vi,c=!1){let h=this.elements,f=2/(e-t),m=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),y,E;if(c)y=1/(a-r),E=a/(a-r);else if(o===vi)y=-2/(a-r),E=-(a+r)/(a-r);else if(o===ra)y=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=m,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ph.prototype.isMatrix4=!0;var We=Ph,Hr=new k,wi=new We,d0=new k(0,0,0),f0=new k(1,1,1),Cs=new k,hc=new k,oi=new k,yp=new We,Mp=new Vi,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],m=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p0=0,Sp=new k,kr=new Vi,cs=new We,uc=new k,Za=new k,m0=new k,g0=new Vi,bp=new k(1,0,0),Ep=new k(0,1,0),wp=new k(0,0,1),Tp={type:"added"},_0={type:"removed"},Gr={type:"childadded",child:null},cd={type:"childremoved",child:null},hd=!0,ud=!0,cn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Wi,n=new Vi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=hd,this.matrixWorldAutoUpdate=ud,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(wp,t)}translateOnAxis(t,e){return Sp.copy(t).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Za,uc,this.up):cs.lookAt(uc,Za,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(cs),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tp),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),cd.child=t,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tp),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let m=c[h];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),m=a(t.shapes),p=a(t.skeletons),d=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ud=t}};cn.DEFAULT_UP=new k(0,1,0);var Me=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let E of t.hand.values()){let g=e.getJointPose(E,n),_=this._getHandJoint(h,E);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],p=f.position.distanceTo(m.position),d=.02,y=.005;h.inputState.pinching&&p>d+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=d-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},rr={h:0,s:0,l:0};function dd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=l0(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dd(a,r,t+1/3),this.g=dd(a,r,t),this.b=dd(a,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=Bm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return ze.workingToColorSpace(Yn.copy(this),t),Math.round(Ue(Yn.r*255,0,255))*65536+Math.round(Ue(Yn.g*255,0,255))*256+Math.round(Ue(Yn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let m=a-o;switch(h=f<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=En){ze.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(rr),Ti.s===0&&(Ti.h=rr.h),rr.s===0&&(rr.h=Ti.h);let n=sd(Ti.h,rr.h,e),s=sd(Ti.s,rr.s,e),r=sd(Ti.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ge;ge.NAMES=Bm;var mo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new k,hs=new k,fd=new k,us=new k,Vr=new k,Wr=new k,Ap=new k,pd=new k,md=new k,gd=new k,_d=new an,xd=new an,vd=new an,ca=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),hs.subVectors(n,e),fd.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(hs),c=Ai.dot(fd),h=hs.dot(hs),f=hs.dot(fd),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,d=(h*c-o*f)*p,y=(a*f-o*c)*p;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(a,us.y),c.addScaledVector(o,us.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return _d.setScalar(0),xd.setScalar(0),vd.setScalar(0),_d.fromBufferAttribute(t,e),xd.fromBufferAttribute(t,n),vd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_d,r.x),a.addScaledVector(xd,r.y),a.addScaledVector(vd,r.z),a}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),hs.subVectors(t,e),Ai.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ai.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,n),Wr.subVectors(r,n),pd.subVectors(t,n);let c=Vr.dot(pd),h=Wr.dot(pd);if(c<=0&&h<=0)return e.copy(n);md.subVectors(t,s);let f=Vr.dot(md),m=Wr.dot(md);if(f>=0&&m<=f)return e.copy(s);let p=c*m-f*h;if(p<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Vr,a);gd.subVectors(t,r);let d=Vr.dot(gd),y=Wr.dot(gd);if(y>=0&&d<=y)return e.copy(r);let E=d*h-c*y;if(E<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(Wr,o);let g=f*y-d*m;if(g<=0&&m-f>=0&&d-y>=0)return Ap.subVectors(r,s),o=(m-f)/(m-f+(d-y)),e.copy(s).addScaledVector(Ap,o);let _=1/(g+E+p);return a=E*_,o=p*_,e.copy(n).addScaledVector(Vr,a).addScaledVector(Wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ja),fc.subVectors(this.max,Ja),Xr.subVectors(t.a,Ja),qr.subVectors(t.b,Ja),Yr.subVectors(t.c,Ja),!yd(v0,Xr,qr,Yr,fc)))return!1;Ps.subVectors(qr,Xr),Is.subVectors(Yr,qr),ar.subVectors(Xr,Yr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-ar.z,ar.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,ar.z,0,-ar.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-ar.y,ar.x,0];return yd(e,Xr,qr,Yr,fc)?(pc.crossVectors(Ps,Is),e=[pc.x,pc.y,pc.z],yd(e,Xr,qr,Yr,fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new k,new k,new k,new k,new k,new k,new k,new k],Ri=new k,dc=new yi,Xr=new k,qr=new k,Yr=new k,Ps=new k,Is=new k,ar=new k,Ja=new k,fc=new k,pc=new k,or=new k,v0=[1,0,0,0,1,0,0,0,1];function yd(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=t.dot(or),h=e.dot(or),f=n.dot(or);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Mn=new k,mc=new Mt,y0=0,Ln=class extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Om(t,this.array)}};var _o=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xo=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},M0=new yi,$a=new k,Md=new k,Xi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Md.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(Md)),this.expandByPoint($a.copy(t.center).sub(Md))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S0=0,xi=new We,Sd=new cn,Zr=new k,li=new yi,Ka=new yi,Ui=new k,gc=new k,_c=new k,tn=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r0(t)?xo:_o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return Sd.lookAt(t),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,li.min),_c.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(gc.addVectors(li.min,Ka.min),_c.addVectors(li.max,Ka.max),li.expandByPoint(gc),li.expandByPoint(_c)):(li.expandByPoint(Ka.min),li.expandByPoint(Ka.max))}li.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Ui.fromBufferAttribute(o,h),c&&(Zr.fromBufferAttribute(t,h),Ui.add(Zr)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new k,c[G]=new k;let f=new k,m=new k,p=new k,d=new Mt,y=new Mt,E=new Mt,g=new k,_=new k;function T(G,U,q){h[G]=h[U]=h[q]=1,f.fromBufferAttribute(n,G),m.fromBufferAttribute(n,U),p.fromBufferAttribute(n,q),d.fromBufferAttribute(r,G),y.fromBufferAttribute(r,U),E.fromBufferAttribute(r,q),m.sub(f),p.sub(f),y.sub(d),E.sub(d);let Y=1/(y.x*E.y-E.x*y.y);isFinite(Y)&&(g.copy(m).multiplyScalar(E.y).addScaledVector(p,-y.y).multiplyScalar(Y),_.copy(p).multiplyScalar(y.x).addScaledVector(m,-E.x).multiplyScalar(Y),o[G].add(g),o[U].add(g),o[q].add(g),c[G].add(_),c[U].add(_),c[q].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let G=0,U=L.length;G<U;++G){let q=L[G],Y=q.start,z=q.count;for(let J=Y,$=Math.min(t.count,Y+z);J<$;J+=3)T(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let w=new k,I=new k,R=new k,v=new k;function A(G){R.fromBufferAttribute(s,G),v.copy(R);let U=o[G];w.copy(U),w.sub(R.multiplyScalar(R.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),I.crossVectors(v,U);let Y=I.dot(c[G])<0?-1:1;a.setXYZW(G,w.x,w.y,w.z,Y)}for(let G=0,U=n.count;G<U;++G)h[G]&&A(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,h=new k,f=new k,m=new k;if(t)for(let p=0,d=t.count;p<d;p+=3){let y=t.getX(p+0),E=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,E),a.fromBufferAttribute(e,g),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,g),o.add(f),c.add(f),h.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,m=o.normalized,p=new h.constructor(c.length*f),d=0,y=0;for(let E=0,g=c.length;E<g;E++){o.isInterleavedBufferAttribute?d=c[E]*o.data.stride+o.offset:d=c[E]*f;for(let _=0;_<f;_++)p[y++]=h[d++]}return new Ln(p,f,m)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,m=h.length;f<m;f++){let p=h[f],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let m=0,p=h.length;m<p;m++){let d=h[m];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],m=r[h];for(let p=0,d=m.length;p<d;p++)f.push(m[p].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kn=new k,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?xu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Om(t,this.data.array)}},bd=new k,b0=new k,E0=new xe,Ci=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bd.subVectors(n,e).cross(b0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E0.getNormalMatrix(t),s=this.coplanarPoint(bd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},w0=0,Mi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=ya,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Ma,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qc,this.stencilZFail=qc,this.stencilZPass=qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zn=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,Qa=new k,$r=new k,Kr=new k,Qr=new Mt,ja=new Mt,zm=new We,xc=new k,to=new k,vc=new k,Cp=new Mt,Ed=new Mt,Pp=new Mt,Zn=class extends cn{constructor(t=new zn){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ah(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new vo(n,3,0,!1)),Jr.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new Mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),zm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;yc(xc.set(-.5,-.5,0),Kr,a,$r,s,r),yc(to.set(.5,-.5,0),Kr,a,$r,s,r),yc(vc.set(.5,.5,0),Kr,a,$r,s,r),Cp.set(0,0),Ed.set(1,0),Pp.set(1,1);let o=t.ray.intersectTriangle(xc,to,vc,!1,Qa);if(o===null&&(yc(to.set(-.5,.5,0),Kr,a,$r,s,r),Ed.set(0,1),o=t.ray.intersectTriangle(xc,vc,to,!1,Qa),o===null))return;let c=t.ray.origin.distanceTo(Qa);c<t.near||c>t.far||e.push({distance:c,point:Qa.clone(),uv:ca.getInterpolation(Qa,xc,to,vc,Cp,Ed,Pp,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yc(i,t,e,n,s,r){Qr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ja.x=r*Qr.x-s*Qr.y,ja.y=s*Qr.x+r*Qr.y):ja.copy(Qr),i.copy(t),i.x+=ja.x,i.y+=ja.y,i.applyMatrix4(zm)}var fs=new k,wd=new k,Mc=new k,Sc=new k,ha=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wd.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),Sc.copy(this.origin).sub(wd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mc),o=Sc.dot(this.direction),c=-Sc.dot(Mc),h=Sc.lengthSq(),f=Math.abs(1-a*a),m,p,d,y;if(f>0)if(m=a*c-o,p=a*o-c,y=r*f,m>=0)if(p>=-y)if(p<=y){let E=1/f;m*=E,p*=E,d=m*(m+a*p+2*o)+p*(a*m+p+2*c)+h}else p=r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*c)+h;else p=-r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*c)+h;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-c),r),d=-m*m+p*(p+2*c)+h):p<=y?(m=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+h):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-c),r),d=-m*m+p*(p+2*c)+h);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wd).addScaledVector(Mc,p),d}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),f>=0?(r=(t.min.y-p.y)*f,a=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,a=(t.min.y-p.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-p.z)*m,c=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,c=(t.min.z-p.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,m=t.x-a.x,p=t.y-a.y,d=t.z-a.z,y=e.x-a.x,E=e.y-a.y,g=e.z-a.z,_=n.x-a.x,T=n.y-a.y,L=n.z-a.z,w=Math.abs(c),I=Math.abs(h),R=Math.abs(f),v,A,G,U,q,Y,z,J,$,lt,tt,ft;if(w>=I&&w>=R?(G=c,Y=m,$=y,ft=_,c>=0?(v=h,A=f,U=p,q=d,z=E,J=g,lt=T,tt=L):(v=f,A=h,U=d,q=p,z=g,J=E,lt=L,tt=T)):I>=R?(G=h,Y=p,$=E,ft=T,h>=0?(v=f,A=c,U=d,q=m,z=g,J=y,lt=L,tt=_):(v=c,A=f,U=m,q=d,z=y,J=g,lt=_,tt=L)):(G=f,Y=d,$=g,ft=L,f>=0?(v=c,A=h,U=m,q=p,z=y,J=E,lt=_,tt=T):(v=h,A=c,U=p,q=m,z=E,J=y,lt=T,tt=_)),G===0)return null;let it=v/G,mt=A/G,At=1/G,kt=U-it*Y,ue=q-mt*Y,ct=z-it*$,Tt=J-mt*$,Yt=lt-it*ft,ne=tt-mt*ft,Bt=Yt*Tt-ne*ct,re=kt*ne-ue*Yt,en=ct*ue-Tt*kt;if(s){if(Bt<0||re<0||en<0)return null}else if((Bt<0||re<0||en<0)&&(Bt>0||re>0||en>0))return null;let oe=Bt+re+en;if(oe===0)return null;let Re=At*(Bt*Y+re*$+en*ft);return(oe>0?Re<0:Re>0)?null:this.at(Re/oe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ip=new We,lr=new ha,bc=new Xi,Lp=new k,Ec=new k,wc=new k,Tc=new k,Dp=new k,Np=new k,Up=new k,Ac=new Mt,Rc=new Mt,Cc=new Mt,Td=new an,Pc=new an,Fp=new k,Ic=new k,he=class extends cn{constructor(t=new tn,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Pc.setScalar(0);for(let h=0,f=a.length;h<f;h++){let m=c[h];m!==0&&(Td.fromBufferAttribute(a[h],e),o?Pc.addScaledVector(Td,m):Pc.addScaledVector(Td.sub(n),m))}n.add(Pc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(bc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(bc,Lp)===null||lr.origin.distanceToSquared(Lp)>(t.far-t.near)**2))&&(Ip.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,E=p.length;y<E;y++){let g=p[y],_=a[g.materialIndex],T=Math.max(g.start,d.start),L=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let w=T,I=L;w<I;w+=3){let R=o.getX(w),v=o.getX(w+1),A=o.getX(w+2);s=Lc(this,_,t,n,h,f,m,R,v,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),E=Math.min(o.count,d.start+d.count);for(let g=y,_=E;g<_;g+=3){let T=o.getX(g),L=o.getX(g+1),w=o.getX(g+2);s=Lc(this,a,t,n,h,f,m,T,L,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,E=p.length;y<E;y++){let g=p[y],_=a[g.materialIndex],T=Math.max(g.start,d.start),L=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let w=T,I=L;w<I;w+=3){let R=w,v=w+1,A=w+2;s=Lc(this,_,t,n,h,f,m,R,v,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),E=Math.min(c.count,d.start+d.count);for(let g=y,_=E;g<_;g+=3){let T=g,L=g+1,w=g+2;s=Lc(this,a,t,n,h,f,m,T,L,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function T0(i,t,e,n,s,r,a,o){let c;if(t.side===kn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===zs,o),c===null)return null;Ic.copy(o),Ic.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ic);return h<e.near||h>e.far?null:{distance:h,point:Ic.clone(),object:i}}function Lc(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Ec),i.getVertexAttribute("position",c,wc),i.getVertexAttribute("position",h,Tc);let f=T0(i,t,e,n,Ec,wc,Tc,Fp);if(f){let m=new k;ca.getBarycoord(Fp,Ec,wc,Tc,m),s&&(i.getVertexAttribute("uv",o,Ac),i.getVertexAttribute("uv",c,Rc),i.getVertexAttribute("uv",h,Cc),f.uv=new Mt().addScaledVector(Ac,m.x).addScaledVector(Rc,m.y).addScaledVector(Cc,m.z)),r&&(i.getVertexAttribute("uv1",o,Ac),i.getVertexAttribute("uv1",c,Rc),i.getVertexAttribute("uv1",h,Cc),f.uv1=new Mt().addScaledVector(Ac,m.x).addScaledVector(Rc,m.y).addScaledVector(Cc,m.z)),a&&(i.getVertexAttribute("normal",o,Dp),i.getVertexAttribute("normal",c,Np),i.getVertexAttribute("normal",h,Up),f.normal=new k().addScaledVector(Dp,m.x).addScaledVector(Np,m.y).addScaledVector(Up,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new k,materialIndex:0};ca.getNormal(Ec,wc,Tc,p.normal),f.face=p,f.barycoord=m}return f}var hr=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=xn,f=xn,m,p){super(null,a,o,c,h,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new We,Op=new We,Dc=[],Bp=new yi,A0=new We,eo=new he,no=new Xi,Si=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,A0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Bp.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),no.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Op.multiplyMatrices(n,jr),eo.matrixWorld=Op,eo.raycast(t,Dc);for(let a=0,o=Dc.length;a<o;a++){let c=Dc[a];c.instanceId=r,c.object=this,e.push(c)}Dc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Oh,fi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cr=new Xi,R0=new Mt(.5,.5),Nc=new k,Ds=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],m=r[5],p=r[6],d=r[7],y=r[8],E=r[9],g=r[10],_=r[11],T=r[12],L=r[13],w=r[14],I=r[15];if(s[0].setComponents(h-a,d-f,_-y,I-T).normalize(),s[1].setComponents(h+a,d+f,_+y,I+T).normalize(),s[2].setComponents(h+o,d+m,_+E,I+L).normalize(),s[3].setComponents(h-o,d-m,_-E,I-L).normalize(),n)s[4].setComponents(c,p,g,w).normalize(),s[5].setComponents(h-c,d-p,_-g,I-w).normalize();else if(s[4].setComponents(h-c,d-p,_-g,I-w).normalize(),e===vi)s[5].setComponents(h+c,d+p,_+g,I+w).normalize();else if(e===ra)s[5].setComponents(c,p,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=R0.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zp=new We,oh=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(zp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lh=new k,ch=new k,Hp=new We,io=new ha,Uc=new Xi,Ad=new k,kp=new k,dr=class extends cn{constructor(t=new tn,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)lh.fromBufferAttribute(e,s-1),ch.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=lh.distanceTo(ch);t.setAttribute("lineDistance",new Te(n,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,t.ray.intersectsSphere(Uc)===!1)return;Hp.copy(s).invert(),io.copy(t.ray).applyMatrix4(Hp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=this.isLineSegments?2:1,f=n.index,p=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let E=d,g=y-1;E<g;E+=h){let _=f.getX(E),T=f.getX(E+1),L=Fc(this,t,io,c,_,T,E);L&&e.push(L)}if(this.isLineLoop){let E=f.getX(y-1),g=f.getX(d),_=Fc(this,t,io,c,E,g,y-1);_&&e.push(_)}}else{let d=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let E=d,g=y-1;E<g;E+=h){let _=Fc(this,t,io,c,E,E+1,E);_&&e.push(_)}if(this.isLineLoop){let E=Fc(this,t,io,c,y-1,d,y-1);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(lh.fromBufferAttribute(o,s),ch.fromBufferAttribute(o,r),e.distanceSqToSegment(lh,ch,Ad,kp)>n)return;Ad.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ad);if(!(h<t.near||h>t.far))return{distance:h,point:kp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fr=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gp=new We,Fd=new ha,Oc=new Xi,Bc=new k,ua=class extends cn{constructor(t=new tn,e=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,t.ray.intersectsSphere(Oc)===!1)return;Gp.copy(s).invert(),Fd.copy(t.ray).applyMatrix4(Gp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,m=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let y=p,E=d;y<E;y++){let g=h.getX(y);Bc.fromBufferAttribute(m,g),Vp(Bc,g,c,s,t,e,this)}}else{let p=Math.max(0,a.start),d=Math.min(m.count,a.start+a.count);for(let y=p,E=d;y<E;y++)Bc.fromBufferAttribute(m,y),Vp(Bc,y,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vp(i,t,e,n,s,r,a){let o=Fd.distanceSqToPoint(i);if(o<e){let c=new k;Fd.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var yo=class extends Dn{constructor(t=[],e=gs,n,s,r,a,o,c,h,f){super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hi=class extends Dn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends Dn{constructor(t,e,n=Pi,s,r,a,o=xn,c=xn,h,f=ki,m=1){if(f!==ki&&f!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends ms{constructor(t,e=Pi,n=gs,s,r,a=xn,o=xn,c,h=ki){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],m=[],p=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(m,2));function y(E,g,_,T,L,w,I,R,v,A,G){let U=w/v,q=I/A,Y=w/2,z=I/2,J=R/2,$=v+1,lt=A+1,tt=0,ft=0,it=new k;for(let mt=0;mt<lt;mt++){let At=mt*q-z;for(let kt=0;kt<$;kt++){let ue=kt*U-Y;it[E]=ue*T,it[g]=At*L,it[_]=J,h.push(it.x,it.y,it.z),it[E]=0,it[g]=0,it[_]=R>0?1:-1,f.push(it.x,it.y,it.z),m.push(kt/v),m.push(1-mt/A),tt+=1}}for(let mt=0;mt<A;mt++)for(let At=0;At<v;At++){let kt=p+At+$*mt,ue=p+At+$*(mt+1),ct=p+(At+1)+$*(mt+1),Tt=p+(At+1)+$*mt;c.push(kt,ue,Tt),c.push(ue,ct,Tt),ft+=6}o.addGroup(d,ft,G),d+=ft,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var da=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new k,f=new Mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let d=n+m/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[p]/t+1)/2,f.y=(a[p+1]/t+1)/2,c.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],d=[],y=0,E=[],g=n/2,_=0;T(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(p,3)),this.setAttribute("uv",new Te(d,2));function T(){let w=new k,I=new k,R=0,v=(e-t)/n;for(let A=0;A<=r;A++){let G=[],U=A/r,q=U*(e-t)+t;for(let Y=0;Y<=s;Y++){let z=Y/s,J=z*c+o,$=Math.sin(J),lt=Math.cos(J);I.x=q*$,I.y=-U*n+g,I.z=q*lt,m.push(I.x,I.y,I.z),w.set($,v,lt).normalize(),p.push(w.x,w.y,w.z),d.push(z,1-U),G.push(y++)}E.push(G)}for(let A=0;A<s;A++)for(let G=0;G<r;G++){let U=E[G][A],q=E[G+1][A],Y=E[G+1][A+1],z=E[G][A+1];(t>0||G!==0)&&(f.push(U,q,z),R+=3),(e>0||G!==r-1)&&(f.push(q,Y,z),R+=3)}h.addGroup(_,R,0),_+=R}function L(w){let I=y,R=new Mt,v=new k,A=0,G=w===!0?t:e,U=w===!0?1:-1;for(let Y=1;Y<=s;Y++)m.push(0,g*U,0),p.push(0,U,0),d.push(.5,.5),y++;let q=y;for(let Y=0;Y<=s;Y++){let J=Y/s*c+o,$=Math.cos(J),lt=Math.sin(J);v.x=G*lt,v.y=g*U,v.z=G*$,m.push(v.x,v.y,v.z),p.push(0,U,0),R.x=$*.5+.5,R.y=lt*.5*U+.5,d.push(R.x,R.y),y++}for(let Y=0;Y<s;Y++){let z=I+Y,J=q+Y;w===!0?f.push(J,J+1,z):f.push(J+1,J,z),A+=3}h.addGroup(_,A,w===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class i extends Yi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],p=n[s+1]-f,d=(a-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,c=new We;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new k)}r[0]=new k,a[0]=new k;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=c-this.aX,d=h-this.aY;c=p*f-d*m+this.aX,h=p*m+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hh=class extends pa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,m){let p=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+m)+(c-o)/m;p*=f,d*=f,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wp=new k,Xp=new k,Rd=new mf,Cd=new mf,Pd=new mf,uh=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Xp.subVectors(s[0],s[1]).add(s[0]),h=Xp);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Wp.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Wp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(m),d),E=Math.pow(m.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(f),d);E<1e-4&&(E=1),y<1e-4&&(y=E),g<1e-4&&(g=E),Rd.initNonuniformCatmullRom(h.x,m.x,p.x,f.x,y,E,g),Cd.initNonuniformCatmullRom(h.y,m.y,p.y,f.y,y,E,g),Pd.initNonuniformCatmullRom(h.z,m.z,p.z,f.z,y,E,g)}else this.curveType==="catmullrom"&&(Rd.initCatmullRom(h.x,m.x,p.x,f.x,this.tension),Cd.initCatmullRom(h.y,m.y,p.y,f.y,this.tension),Pd.initCatmullRom(h.z,m.z,p.z,f.z,this.tension));return n.set(Rd.calc(c),Cd.calc(c),Pd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function C0(i,t){let e=1-i;return e*e*t}function P0(i,t){return 2*(1-i)*i*t}function I0(i,t){return i*i*t}function ro(i,t,e,n){return C0(i,t)+P0(i,e)+I0(i,n)}function L0(i,t){let e=1-i;return e*e*e*t}function D0(i,t){let e=1-i;return 3*e*e*i*t}function N0(i,t){return 3*(1-i)*i*i*t}function U0(i,t){return i*i*i*t}function ao(i,t,e,n,s){return L0(i,t)+D0(i,e)+N0(i,n)+U0(i,s)}var bo=class extends ui{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(t,s.x,r.x,a.x,o.x),ao(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends ui{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(t,s.x,r.x,a.x,o.x),ao(t,s.y,r.y,a.y,o.y),ao(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends ui{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends ui{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends ui{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends ui{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y),ro(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(qp(o,c.x,h.x,f.x,m.x),qp(o,c.y,h.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Od=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:uh,CubicBezierCurve:bo,CubicBezierCurve3:dh,EllipseCurve:pa,LineCurve:Eo,LineCurve3:fh,QuadraticBezierCurve:wo,QuadraticBezierCurve3:ph,SplineCurve:To}),mh=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Od[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Od[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends mh{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Eo(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new bo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new To(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new pa(t,e,n,s,r,a,o,c);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends Us{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Us().fromJSON(s))}return this}};function F0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=k0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let f=o,m=c;for(let p=e;p<s;p+=e){let d=i[p],y=i[p+1];d<o&&(o=d),y<c&&(c=y),d>f&&(f=d),y>m&&(m=y)}h=Math.max(f-o,m-c),h=h!==0?32767/h:0}return Ao(r,a,e,o,c,h,0),a}function Hm(i,t,e,n,s){let r;if(s===Q0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yp(a/n|0,i[a],i[a+1],r);return r&&ma(r,r.next)&&(Co(r),r=r.next),r}function pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||_n(e.prev,e,e.next)===0)){if(Co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ao(i,t,e,n,s,r,a){if(!i)return;!a&&r&&q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?B0(i,n,s,r):O0(i)){t.push(c.i,i.i,h.i),Co(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=z0(pr(i),t),Ao(i,t,e,n,s,r,2)):a===2&&H0(i,t,e,n,s,r):Ao(pr(i),t,e,n,s,r,1);break}}}function O0(i){let t=i.prev,e=i,n=i.next;if(_n(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,f=Math.min(s,r,a),m=Math.min(o,c,h),p=Math.max(s,r,a),d=Math.max(o,c,h),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=p&&y.y>=m&&y.y<=d&&so(s,o,r,c,a,h,y.x,y.y)&&_n(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function B0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_n(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,f=s.y,m=r.y,p=a.y,d=Math.min(o,c,h),y=Math.min(f,m,p),E=Math.max(o,c,h),g=Math.max(f,m,p),_=Bd(d,y,t,e,n),T=Bd(E,g,t,e,n),L=i.prevZ,w=i.nextZ;for(;L&&L.z>=_&&w&&w.z<=T;){if(L.x>=d&&L.x<=E&&L.y>=y&&L.y<=g&&L!==s&&L!==a&&so(o,f,c,m,h,p,L.x,L.y)&&_n(L.prev,L,L.next)>=0||(L=L.prevZ,w.x>=d&&w.x<=E&&w.y>=y&&w.y<=g&&w!==s&&w!==a&&so(o,f,c,m,h,p,w.x,w.y)&&_n(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;L&&L.z>=_;){if(L.x>=d&&L.x<=E&&L.y>=y&&L.y<=g&&L!==s&&L!==a&&so(o,f,c,m,h,p,L.x,L.y)&&_n(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;w&&w.z<=T;){if(w.x>=d&&w.x<=E&&w.y>=y&&w.y<=g&&w!==s&&w!==a&&so(o,f,c,m,h,p,w.x,w.y)&&_n(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ma(n,s)&&Gm(n,e,e.next,s)&&Ro(n,s)&&Ro(s,n)&&(t.push(n.i,e.i,s.i),Co(e),Co(e.next),e=i=s),e=e.next}while(e!==i);return pr(e)}function H0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J0(a,o)){let c=Vm(a,o);a=pr(a,a.next),c=pr(c,c.next),Ao(a,t,e,n,s,r,0),Ao(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function k0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Hm(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Z0(h))}s.sort(G0);for(let r=0;r<s.length;r++)e=V0(s[r],e);return e}function G0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function V0(i,t){let e=W0(i,t);if(!e)return t;let n=Vm(e,i);return pr(n,n.next),pr(e,e.next)}function W0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ma(i,e))return e;do{if(ma(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&km(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Ro(e,i)&&(m<f||m===f&&(e.x>a.x||e.x===a.x&&X0(a,e)))&&(a=e,f=m)}e=e.next}while(e!==o);return a}function X0(i,t){return _n(i.prev,i,t.prev)<0&&_n(t.next,i,i.next)<0}function q0(i,t,e,n){let s=i;do s.z===0&&(s.z=Bd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Z0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function km(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function so(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&km(i,t,e,n,s,r,a,o)}function J0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$0(i,t)&&(Ro(i,t)&&Ro(t,i)&&K0(i,t)&&(_n(i.prev,i,t.prev)||_n(i,t.prev,t))||ma(i,t)&&_n(i.prev,i,i.next)>0&&_n(t.prev,t,t.next)>0)}function _n(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function Gm(i,t,e,n){let s=Hc(_n(i,t,e)),r=Hc(_n(i,t,n)),a=Hc(_n(e,n,i)),o=Hc(_n(e,n,t));return!!(s!==r&&a!==o||s===0&&zc(i,e,t)||r===0&&zc(i,n,t)||a===0&&zc(e,i,n)||o===0&&zc(e,t,n))}function zc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hc(i){return i>0?1:i<0?-1:0}function $0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ro(i,t){return _n(i.prev,i,i.next)<0?_n(i,t,i.next)>=0&&_n(i,i.prev,t)>=0:_n(i,t,i.prev)<0||_n(i,i.next,t)<0}function K0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vm(i,t){let e=zd(i.i,i.x,i.y),n=zd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yp(i,t,e,n){let s=zd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hd=class{static triangulate(t,e,n=2){return F0(t,e,n)}},zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zp(t),Jp(n,t);let a=t.length;e.forEach(Zp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Jp(n,e[c]);let o=Hd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mr=class i extends tn{constructor(t=new bi([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:j0,L,w=!1,I,R,v,A;if(_){L=_.getSpacedPoints(f),w=!0,p=!1;let gt=_.isCatmullRomCurve3?_.closed:!1;I=_.computeFrenetFrames(f,gt),R=new k,v=new k,A=new k}p||(g=0,d=0,y=0,E=0);let G=o.extractPoints(h),U=G.shape,q=G.holes;!zi.isClockWise(U)&&(U=U.reverse());for(let gt=0,Pt=q.length;gt<Pt;gt++){let pt=q[gt];zi.isClockWise(pt)&&(q[gt]=pt.reverse())}function z(gt){let pt=10000000000000001e-36,qt=gt[0];for(let St=1;St<=gt.length;St++){let ve=St%gt.length,jt=gt[ve],ie=jt.x-qt.x,Le=jt.y-qt.y,Ce=ie*ie+Le*Le,H=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(qt.x),Math.abs(qt.y)),ke=pt*H*H;if(Ce<=ke){gt.splice(ve,1),St--;continue}qt=jt}}z(U),q.forEach(z);let J=q.length,$=U;for(let gt=0;gt<J;gt++){let Pt=q[gt];U=U.concat(Pt)}function lt(gt,Pt,pt){return Pt||me("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Pt,pt)}let tt=U.length;function ft(gt,Pt,pt){let qt,St,ve,jt=gt.x-Pt.x,ie=gt.y-Pt.y,Le=pt.x-gt.x,Ce=pt.y-gt.y,H=jt*jt+ie*ie,ke=jt*Ce-ie*Le;if(Math.abs(ke)>Number.EPSILON){let pe=Math.sqrt(H),Xt=Math.sqrt(Le*Le+Ce*Ce),bt=Pt.x-ie/pe,on=Pt.y+jt/pe,ae=pt.x-Ce/Xt,Jt=pt.y+Le/Xt,P=((ae-bt)*Ce-(Jt-on)*Le)/(jt*Ce-ie*Le);qt=bt+jt*P-gt.x,St=on+ie*P-gt.y;let S=qt*qt+St*St;if(S<=2)return new Mt(qt,St);ve=Math.sqrt(S/2)}else{let pe=!1;jt>Number.EPSILON?Le>Number.EPSILON&&(pe=!0):jt<-Number.EPSILON?Le<-Number.EPSILON&&(pe=!0):Math.sign(ie)===Math.sign(Ce)&&(pe=!0),pe?(qt=-ie,St=jt,ve=Math.sqrt(H)):(qt=jt,St=ie,ve=Math.sqrt(H/2))}return new Mt(qt/ve,St/ve)}let it=[];for(let gt=0,Pt=$.length,pt=Pt-1,qt=gt+1;gt<Pt;gt++,pt++,qt++)pt===Pt&&(pt=0),qt===Pt&&(qt=0),it[gt]=ft($[gt],$[pt],$[qt]);let mt=[],At,kt=it.concat();for(let gt=0,Pt=J;gt<Pt;gt++){let pt=q[gt];At=[];for(let qt=0,St=pt.length,ve=St-1,jt=qt+1;qt<St;qt++,ve++,jt++)ve===St&&(ve=0),jt===St&&(jt=0),At[qt]=ft(pt[qt],pt[ve],pt[jt]);mt.push(At),kt=kt.concat(At)}let ue;if(g===0)ue=zi.triangulateShape($,q);else{let gt=[],Pt=[];for(let pt=0;pt<g;pt++){let qt=pt/g,St=d*Math.cos(qt*Math.PI/2),ve=y*Math.sin(qt*Math.PI/2)+E;for(let jt=0,ie=$.length;jt<ie;jt++){let Le=lt($[jt],it[jt],ve);re(Le.x,Le.y,-St),qt===0&&gt.push(Le)}for(let jt=0,ie=J;jt<ie;jt++){let Le=q[jt];At=mt[jt];let Ce=[];for(let H=0,ke=Le.length;H<ke;H++){let pe=lt(Le[H],At[H],ve);re(pe.x,pe.y,-St),qt===0&&Ce.push(pe)}qt===0&&Pt.push(Ce)}}ue=zi.triangulateShape(gt,Pt)}let ct=ue.length,Tt=y+E;for(let gt=0;gt<tt;gt++){let Pt=p?lt(U[gt],kt[gt],Tt):U[gt];w?(v.copy(I.normals[0]).multiplyScalar(Pt.x),R.copy(I.binormals[0]).multiplyScalar(Pt.y),A.copy(L[0]).add(v).add(R),re(A.x,A.y,A.z)):re(Pt.x,Pt.y,0)}for(let gt=1;gt<=f;gt++)for(let Pt=0;Pt<tt;Pt++){let pt=p?lt(U[Pt],kt[Pt],Tt):U[Pt];w?(v.copy(I.normals[gt]).multiplyScalar(pt.x),R.copy(I.binormals[gt]).multiplyScalar(pt.y),A.copy(L[gt]).add(v).add(R),re(A.x,A.y,A.z)):re(pt.x,pt.y,m/f*gt)}for(let gt=g-1;gt>=0;gt--){let Pt=gt/g,pt=d*Math.cos(Pt*Math.PI/2),qt=y*Math.sin(Pt*Math.PI/2)+E;for(let St=0,ve=$.length;St<ve;St++){let jt=lt($[St],it[St],qt);re(jt.x,jt.y,m+pt)}for(let St=0,ve=q.length;St<ve;St++){let jt=q[St];At=mt[St];for(let ie=0,Le=jt.length;ie<Le;ie++){let Ce=lt(jt[ie],At[ie],qt);w?re(Ce.x,Ce.y+L[f-1].y,L[f-1].x+pt):re(Ce.x,Ce.y,m+pt)}}}Yt(),ne();function Yt(){let gt=s.length/3;if(p){let Pt=0,pt=tt*Pt;for(let qt=0;qt<ct;qt++){let St=ue[qt];en(St[2]+pt,St[1]+pt,St[0]+pt)}Pt=f+g*2,pt=tt*Pt;for(let qt=0;qt<ct;qt++){let St=ue[qt];en(St[0]+pt,St[1]+pt,St[2]+pt)}}else{for(let Pt=0;Pt<ct;Pt++){let pt=ue[Pt];en(pt[2],pt[1],pt[0])}for(let Pt=0;Pt<ct;Pt++){let pt=ue[Pt];en(pt[0]+tt*f,pt[1]+tt*f,pt[2]+tt*f)}}n.addGroup(gt,s.length/3-gt,0)}function ne(){let gt=s.length/3,Pt=0;Bt($,Pt),Pt+=$.length;for(let pt=0,qt=q.length;pt<qt;pt++){let St=q[pt];Bt(St,Pt),Pt+=St.length}n.addGroup(gt,s.length/3-gt,1)}function Bt(gt,Pt){let pt=gt.length;for(;--pt>=0;){let qt=pt,St=pt-1;St<0&&(St=gt.length-1);for(let ve=0,jt=f+g*2;ve<jt;ve++){let ie=tt*ve,Le=tt*(ve+1),Ce=Pt+qt+ie,H=Pt+St+ie,ke=Pt+St+Le,pe=Pt+qt+Le;oe(Ce,H,ke,pe)}}}function re(gt,Pt,pt){c.push(gt),c.push(Pt),c.push(pt)}function en(gt,Pt,pt){Re(gt),Re(Pt),Re(pt);let qt=s.length/3,St=T.generateTopUV(n,s,qt-3,qt-2,qt-1);He(St[0]),He(St[1]),He(St[2])}function oe(gt,Pt,pt,qt){Re(gt),Re(Pt),Re(qt),Re(Pt),Re(pt),Re(qt);let St=s.length/3,ve=T.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);He(ve[0]),He(ve[1]),He(ve[3]),He(ve[1]),He(ve[2]),He(ve[3])}function Re(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function He(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Od[s.type]().fromJSON(s)),new i(n,t.options)}},j0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],f=t[s*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(h,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],f=t[n*3+1],m=t[n*3+2],p=t[s*3],d=t[s*3+1],y=t[s*3+2],E=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new Mt(a,1-c),new Mt(h,1-m),new Mt(p,1-y),new Mt(E,1-_)]:[new Mt(o,1-c),new Mt(f,1-m),new Mt(d,1-y),new Mt(g,1-_)]}};function t_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ga=class i extends tn{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],f=1/e,m=new k,p=new Mt,d=new k,y=new k,E=new k,g=0,_=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:g=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,d.x=_*1,d.y=-g,d.z=_*0,E.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:E.normalize(),c.push(E.x,E.y,E.z);break;default:g=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,d.x=_*1,d.y=-g,d.z=_*0,y.copy(d),d.x+=E.x,d.y+=E.y,d.z+=E.z,d.normalize(),c.push(d.x,d.y,d.z),E.copy(y)}for(let T=0;T<=e;T++){let L=n+T*f*s,w=Math.sin(L),I=Math.cos(L);for(let R=0;R<=t.length-1;R++){m.x=t[R].x*w,m.y=t[R].y,m.z=t[R].x*I,a.push(m.x,m.y,m.z),p.x=T/e,p.y=R/(t.length-1),o.push(p.x,p.y);let v=c[3*R+0]*w,A=c[3*R+1],G=c[3*R+0]*I;h.push(v,A,G)}}for(let T=0;T<e;T++)for(let L=0;L<t.length-1;L++){let w=L+T*t.length,I=w,R=w+t.length,v=w+t.length+1,A=w+1;r.push(I,R,A),r.push(v,A,R)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,m=t/o,p=e/c,d=[],y=[],E=[],g=[];for(let _=0;_<f;_++){let T=_*p-a;for(let L=0;L<h;L++){let w=L*m-r;y.push(w,-T,0),E.push(0,0,1),g.push(L/o),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let T=0;T<o;T++){let L=T+h*_,w=T+h*(_+1),I=T+1+h*(_+1),R=T+1+h*_;d.push(L,w,R),d.push(w,I,R)}this.setIndex(d),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(E,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gr=class i extends tn{constructor(t=new bi([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function h(f){let m=s.length/3,p=f.extractPoints(e),d=p.shape,y=p.holes;zi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,_=y.length;g<_;g++){let T=y[g];zi.isClockWise(T)===!0&&(y[g]=T.reverse())}let E=zi.triangulateShape(d,y);for(let g=0,_=y.length;g<_;g++){let T=y[g];d=d.concat(T)}for(let g=0,_=d.length;g<_;g++){let T=d[g];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let g=0,_=E.length;g<_;g++){let T=E[g],L=T[0]+m,w=T[1]+m,I=T[2]+m;n.push(L,w,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return e_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function e_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Po=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],m=new k,p=new k,d=[],y=[],E=[],g=[];for(let _=0;_<=n;_++){let T=[],L=_/n,w=a+L*o,I=t*Math.cos(w),R=Math.sqrt(t*t-I*I),v=0;_===0&&a===0?v=.5/e:_===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let G=A/e,U=s+G*r;m.x=-R*Math.cos(U),m.y=I,m.z=R*Math.sin(U),y.push(m.x,m.y,m.z),p.copy(m).normalize(),E.push(p.x,p.y,p.z),g.push(G+v,1-L),T.push(h++)}f.push(T)}for(let _=0;_<n;_++)for(let T=0;T<e;T++){let L=f[_][T+1],w=f[_][T],I=f[_+1][T],R=f[_+1][T+1];(_!==0||a>0)&&d.push(L,w,R),(_!==n-1||c<Math.PI)&&d.push(w,I,R)}this.setIndex(d),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(E,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Io=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],f=[],m=[],p=new k,d=new k,y=new k;for(let E=0;E<=n;E++){let g=a+E/n*o;for(let _=0;_<=s;_++){let T=_/s*r;d.x=(t+e*Math.cos(g))*Math.cos(T),d.y=(t+e*Math.cos(g))*Math.sin(T),d.z=e*Math.sin(g),h.push(d.x,d.y,d.z),p.x=t*Math.cos(T),p.y=t*Math.sin(T),y.subVectors(d,p).normalize(),f.push(y.x,y.y,y.z),m.push(_/s),m.push(E/n)}}for(let E=1;E<=n;E++)for(let g=1;g<=s;g++){let _=(s+1)*E+g-1,T=(s+1)*(E-1)+g-1,L=(s+1)*(E-1)+g,w=(s+1)*E+g;c.push(_,T,w),c.push(T,L,w)}this.setIndex(c),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($p(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($p(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function $p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var Wm={clone:Sr,merge:Jn},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=s_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=n_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gh=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lo=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Do=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_h=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xh=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:r=t,o=2*e-n;break;case Ud:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nd:a=t,c=2*n-e;break;case Ud:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),E=y*y,g=E*y,_=-p*g+2*p*E-p*y,T=(1+p)*g+(-1.5-2*p)*E+(-.5+p)*y+1,L=(-1-d)*g+(1.5+d)*E+.5*y,w=d*g-d*E;for(let I=0;I!==o;++I)r[I]=_*a[f+I]+T*a[h+I]+L*a[c+I]+w*a[m+I];return r}},yh=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),m=1-f;for(let p=0;p!==o;++p)r[p]=a[h+p]*m+a[c+p]*f;return r}},Mh=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sh=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let y=(n-e)/(s-e),E=1-y;for(let g=0;g!==o;++g)r[g]=a[h+g]*E+a[c+g]*y;return r}let p=o*2,d=t-1;for(let y=0;y!==o;++y){let E=a[h+y],g=a[c+y],_=d*p+y*2,T=m[_],L=m[_+1],w=t*p+y*2,I=f[w],R=f[w+1],v=a_(n,e,T,I,s);r[y]=Xm(v,E,L,R,g)}return r}};function Xm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function r_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function a_(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Xm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=r_(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kc(t.settings)&&(n.settings={inTangents:ta(t.settings.inTangents,Array),outTangents:ta(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case eh:e=this.InterpolantFactoryMethodLinear;break;case Xc:e=this.InterpolantFactoryMethodSmooth;break;case Ld:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return Xc;case this.InterpolantFactoryMethodBezier:return Ld}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kc(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kc(this.settings)&&(Qp(this.settings.inTangents,t),Qp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){me("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){me("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&o0(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){me("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let m=o*n,p=m-n,d=m+n;for(let y=0;y!==n;++y){let E=e[m+y];if(E!==e[p+y]||E!==e[d+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[m+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=eh;var Os=class extends di{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=oo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};bh.prototype.ValueTypeName="color";var Eh=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Eh.prototype.ValueTypeName="number";var wh=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)Vi.slerpFlat(r,0,a,h-o,a,h,c);return r}},No=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wh(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends di{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=oo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Th.prototype.ValueTypeName="vector";var Ah=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=h.length;m<p;m+=2){let d=h[m],y=h[m+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qm=new Ah,Rh=class{constructor(t){this.manager=t!==void 0?t:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Uo=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Id=new We,jp=new k,tm=new k,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),tm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Id,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Id)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gc=new k,Vc=new Vi,Fi=new k,Oo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gc,Vc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gc,Vc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new k,em=new Mt,nm=new Mt,On=class extends Oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(id*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nh*2*Math.atan(Math.tan(id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,em,nm),e.subVectors(nm,em)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(id*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kd=class extends Fo{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Bo=class extends _a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zo=class extends Oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gd=class extends Fo{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Gd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=-90,na=1,xa=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ea,na,t,e);s.layers=this.layers,this.add(s);let r=new On(ea,na,t,e);r.layers=this.layers,this.add(r);let a=new On(ea,na,t,e);a.layers=this.layers,this.add(a);let o=new On(ea,na,t,e);o.layers=this.layers,this.add(o);let c=new On(ea,na,t,e);c.layers=this.layers,this.add(c);let h=new On(ea,na,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,p,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ch=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _f="\\[\\]\\.:\\/",o_=new RegExp("["+_f+"]","g"),xf="[^"+_f+"]",l_="[^"+_f.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",xf),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],Wc=["__proto__","constructor","prototype"],Vd=class{constructor(t,e,n){let s=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(t){let e=f_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wc.includes(n)||Wc.includes(e.objectIndex)||Wc.includes(s)||Wc.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;me("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Vd;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var Ef=class Ef{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ef.prototype.isMatrix2=!0;var Wd=Ef;function vf(i,t,e,n){let s=m_(n);switch(e){case lf:return i*t;case Oh:return i*t/s.components*s.byteLength;case Bh:return i*t/s.components*s.byteLength;case ks:return i*t*2/s.components*s.byteLength;case zh:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Li:return i*t*4/s.components*s.byteLength;case Hh:return i*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gh:case Wh:return Math.max(i,16)*Math.max(t,8)/4;case kh:case Vh:return Math.max(i,8)*Math.max(t,8)/2;case Xh:case qh:case Zh:case Jh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yh:case $o:case $h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uu:case du:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pu:case mu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case gu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m_(i){switch(i){case ei:case sf:return{byteLength:1,components:1};case Sa:case rf:case Ii:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case Pi:case Nh:case fi:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pg(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function __(i){let t=new WeakMap;function e(c,h){let f=c.array,m=c.usage,p=f.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,f,m),c.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,h,f){let m=h.array,p=h.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,m);else{p.sort(s);let d=0;for(let y=1;y<p.length;y++){let E=p[d],g=p[y];g.start<=E.start+E.count+1?E.count=Math.max(E.count,g.start+g.count-E.start):(++d,p[d]=g)}p.length=d+1;for(let y=0,E=p.length;y<E;y++){let g=p[y];i.bufferSubData(f,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:r,remove:a,update:o}}var x_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E_=`#ifdef USE_AOMAP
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
#endif`,w_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T_=`#ifdef USE_BATCHING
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
#endif`,A_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k_=`#define PI 3.141592653589793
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
} // validated`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cx=`#ifdef USE_ANISOTROPY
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`uniform sampler2D dfgLUT;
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
}`,gx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:x_,alphahash_pars_fragment:v_,alphamap_fragment:y_,alphamap_pars_fragment:M_,alphatest_fragment:S_,alphatest_pars_fragment:b_,aomap_fragment:E_,aomap_pars_fragment:w_,batching_pars_vertex:T_,batching_vertex:A_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:P_,iridescence_fragment:I_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:F_,color_fragment:O_,color_pars_fragment:B_,color_pars_vertex:z_,color_vertex:H_,common:k_,defaultnormal_vertex:G_,displacementmap_pars_vertex:V_,displacementmap_vertex:W_,emissivemap_fragment:X_,emissivemap_pars_fragment:q_,colorspace_fragment:Y_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:$_,envmap_pars_fragment:K_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:cx,envmap_vertex:j_,fog_vertex:tx,fog_pars_vertex:ex,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ax,lights_lambert_pars_fragment:ox,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:ux,lights_phong_fragment:dx,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:_x,lights_fragment_end:xx,lightprobes_pars_fragment:vx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:bx,map_fragment:Ex,map_pars_fragment:wx,map_particle_fragment:Tx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Px,morphcolor_vertex:Ix,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Fx,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:zx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:Zx,dithering_fragment:Jx,dithering_pars_fragment:$x,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:hv,transmission_fragment:uv,transmission_pars_fragment:dv,uv_pars_fragment:fv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:_v,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:yv,cube_vert:Mv,cube_frag:Sv,depth_vert:bv,depth_frag:Ev,distance_vert:wv,distance_frag:Tv,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Fv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:kv,meshphysical_frag:Gv,meshtoon_vert:Vv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:Jv,sprite_frag:$v},el=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:xr});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===yr&&(e.minFilter=Bn),new xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Mu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xa(1,10,null),this._boxMesh=new he(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gs||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Su(i,t,e){return new el(i,{minFilter:yr,generateMipmaps:t,type:Ii,colorSpace:lo,depthBuffer:e})}function Ea(i,t,e){return new ti({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:kn,blending:xr,depthTest:!1,depthWrite:!1})}function Ym(i){return Ea(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zm(i){return Ea(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kv=256,Jm=256,Qv=512,Af=class{constructor(t){this._cubeMapGenerator=new Mu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_u(6/r),16),Kv),o=Math.min(2*a,Jm),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Su(a,!1,!1),n.texture.minFilter=Bn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jv());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gs||t.mapping===Hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_u(s),Jm),Qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Su(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jv(){return Ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ki={basic:{uniforms:Jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Jn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Jn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Jn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Jn([Wt.points,Wt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Jn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Jn([Wt.common,Wt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Jn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Jn([Wt.sprite,Wt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Jn([Wt.common,Wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Jn([Wt.lights,Wt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ki.physical={uniforms:Jn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var vu={r:0,b:0,g:0},ty=new We,mg=new xe;mg.set(-1,0,0,0,1,0,0,0,1);function ey(i,t,e,n,s,r){let a=new ge(0),o=s===!0?0:1,c,h,f=null,m=0,p=null,d=new WeakMap,y=null;function E(I){let R=I.isScene===!0?I.background:null;if(R&&R.isTexture){let v=R.mapping;(v===gs||v===Hs||v===Wo||v===Xo)&&I.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=g(I):R=t.get(R)}return R}function g(I){let R=I.background,v=d.get(I);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(I,v));let A=I.backgroundBlurriness;if(v.texture!==R||v.version!==R.pmremVersion||v.blurriness!==A){let G=R.image;if(!(G&&(R.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;y===null&&(y=new Af(i)),v.renderTarget=y.fromTexture(R,A,v.renderTarget),v.texture!==R&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),R.addEventListener("dispose",v.onTextureDispose),v.texture=R),v.version=R.pmremVersion,v.blurriness=A}return v.renderTarget.texture}function _(I){let R=!1,v=E(I);v===null?L(a,o):v&&v.isColor&&(L(v,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(I,R){let v=E(R);v&&v.isCubeTexture?(h===void 0&&(h=new he(new qi(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Sr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(mg),h.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ye,(f!==v||m!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,m=v.version,p=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new he(new hn(2,2),new ti({name:"BackgroundMaterial",uniforms:Sr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||m!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,m=v.version,p=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function L(I,R){I.getRGB(vu,gf(i)),e.buffers.color.setClear(vu.r,vu.g,vu.b,R,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(I,R=1){a.set(I),o=R,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,L(a,o)},render:_,addToRenderList:T,dispose:w}}function ny(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(q,Y,z,J,$){let lt=!1,tt=m(q,J,z,Y);r!==tt&&(r=tt,h(r.object)),lt=d(q,J,z,$),lt&&y(q,J,z,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,w(q,Y,z,J),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function h(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function m(q,Y,z,J){let $=J.wireframe===!0,lt=n[Y.id];lt===void 0&&(lt={},n[Y.id]=lt);let tt=q.isInstancedMesh===!0?q.id:0,ft=lt[tt];ft===void 0&&(ft={},lt[tt]=ft);let it=ft[z.id];it===void 0&&(it={},ft[z.id]=it);let mt=it[$];return mt===void 0&&(mt=p(c()),it[$]=mt),mt}function p(q){let Y=[],z=[],J=[];for(let $=0;$<e;$++)Y[$]=0,z[$]=0,J[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:z,attributeDivisors:J,object:q,attributes:{},index:null}}function d(q,Y,z,J){let $=r.attributes,lt=Y.attributes,tt=0,ft=z.getAttributes();for(let it in ft)if(ft[it].location>=0){let At=$[it],kt=lt[it];if(kt===void 0&&(it==="instanceMatrix"&&q.instanceMatrix&&(kt=q.instanceMatrix),it==="instanceColor"&&q.instanceColor&&(kt=q.instanceColor)),At===void 0||At.attribute!==kt||kt&&At.data!==kt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==J}function y(q,Y,z,J){let $={},lt=Y.attributes,tt=0,ft=z.getAttributes();for(let it in ft)if(ft[it].location>=0){let At=lt[it];At===void 0&&(it==="instanceMatrix"&&q.instanceMatrix&&(At=q.instanceMatrix),it==="instanceColor"&&q.instanceColor&&(At=q.instanceColor));let kt={};kt.attribute=At,At&&At.data&&(kt.data=At.data),$[it]=kt,tt++}r.attributes=$,r.attributesNum=tt,r.index=J}function E(){let q=r.newAttributes;for(let Y=0,z=q.length;Y<z;Y++)q[Y]=0}function g(q){_(q,0)}function _(q,Y){let z=r.newAttributes,J=r.enabledAttributes,$=r.attributeDivisors;z[q]=1,J[q]===0&&(i.enableVertexAttribArray(q),J[q]=1),$[q]!==Y&&(i.vertexAttribDivisor(q,Y),$[q]=Y)}function T(){let q=r.newAttributes,Y=r.enabledAttributes;for(let z=0,J=Y.length;z<J;z++)Y[z]!==q[z]&&(i.disableVertexAttribArray(z),Y[z]=0)}function L(q,Y,z,J,$,lt,tt){tt===!0?i.vertexAttribIPointer(q,Y,z,$,lt):i.vertexAttribPointer(q,Y,z,J,$,lt)}function w(q,Y,z,J){E();let $=J.attributes,lt=z.getAttributes(),tt=Y.defaultAttributeValues;for(let ft in lt){let it=lt[ft];if(it.location>=0){let mt=$[ft];if(mt===void 0&&(ft==="instanceMatrix"&&q.instanceMatrix&&(mt=q.instanceMatrix),ft==="instanceColor"&&q.instanceColor&&(mt=q.instanceColor)),mt!==void 0){let At=mt.normalized,kt=mt.itemSize,ue=t.get(mt);if(ue===void 0)continue;let ct=ue.buffer,Tt=ue.type,Yt=ue.bytesPerElement,ne=Tt===i.INT||Tt===i.UNSIGNED_INT||mt.gpuType===Nh;if(mt.isInterleavedBufferAttribute){let Bt=mt.data,re=Bt.isInterleavedBuffer===!0?Bt.stride:Bt.itemSize,en=mt.offset;if(Bt.isInstancedInterleavedBuffer||Bt.isInstancedBufferAttribute){for(let oe=0;oe<it.locationSize;oe++)_(it.location+oe,Bt.meshPerAttribute);q.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let oe=0;oe<it.locationSize;oe++)g(it.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let oe=0;oe<it.locationSize;oe++)L(it.location+oe,kt/it.locationSize,Tt,At,re*Yt,(en+kt/it.locationSize*oe)*Yt,ne)}else{if(mt.isInstancedBufferAttribute){for(let Bt=0;Bt<it.locationSize;Bt++)_(it.location+Bt,mt.meshPerAttribute);q.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<it.locationSize;Bt++)g(it.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Bt=0;Bt<it.locationSize;Bt++)L(it.location+Bt,kt/it.locationSize,Tt,At,kt*Yt,kt/it.locationSize*Bt*Yt,ne)}}else if(tt!==void 0){let At=tt[ft];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(it.location,At);break;case 3:i.vertexAttrib3fv(it.location,At);break;case 4:i.vertexAttrib4fv(it.location,At);break;default:i.vertexAttrib1fv(it.location,At)}}}}T()}function I(){G();for(let q in n){let Y=n[q];for(let z in Y){let J=Y[z];for(let $ in J){let lt=J[$];for(let tt in lt)f(lt[tt].object),delete lt[tt];delete J[$]}}delete n[q]}}function R(q){if(n[q.id]===void 0)return;let Y=n[q.id];for(let z in Y){let J=Y[z];for(let $ in J){let lt=J[$];for(let tt in lt)f(lt[tt].object),delete lt[tt];delete J[$]}}delete n[q.id]}function v(q){for(let Y in n){let z=n[Y];for(let J in z){let $=z[J];if($[q.id]===void 0)continue;let lt=$[q.id];for(let tt in lt)f(lt[tt].object),delete lt[tt];delete $[q.id]}}}function A(q){for(let Y in n){let z=n[Y],J=q.isInstancedMesh===!0?q.id:0,$=z[J];if($!==void 0){for(let lt in $){let tt=$[lt];for(let ft in tt)f(tt[ft].object),delete tt[ft];delete $[lt]}delete z[J],Object.keys(z).length===0&&delete n[Y]}}}function G(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:E,enableAttribute:g,disableUnusedAttributes:T}}function iy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let d=0;d<f;d++)p+=h[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Li&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==fi&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(_e("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:y,maxTextureSize:E,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:T,maxVaryings:L,maxFragmentUniforms:w,maxSamples:I,samples:R}}function ry(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ci,o=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let d=m.length!==0||p||n!==0||s;return s=p,n=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,d){let y=m.clippingPlanes,E=m.clipIntersection,g=m.clipShadows,_=i.get(m);if(!s||y===null||y.length===0||r&&!g)r?f(null):h();else{let T=r?0:n,L=T*4,w=_.clippingState||null;c.value=w,w=f(y,p,L,d);for(let I=0;I!==L;++I)w[I]=e[I];_.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,d,y){let E=m!==null?m.length:0,g=null;if(E!==0){if(g=c.value,y!==!0||g===null){let _=d+E*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<_)&&(g=new Float32Array(_));for(let L=0,w=d;L!==E;++L,w+=4)a.copy(m[L]).applyMatrix4(T,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}var $m=256,ay=3,oy=20,gg=256,_g=16,ly=3,cy=new k,hy=new ge,bu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cy}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,p=c.autoClearColor,d=c.autoClearDepth,y=c.autoClearStencil,E=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(t.background=c.getClearColor(hy));let g=new xa(n,s,f);return g.position.copy(o),g.update(c,t),c.autoClear=m,c.autoClearColor=p,c.autoClearDepth=d,c.autoClearStencil=y,t.background=E,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($m,_u(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Hs?this._setSize(t.image.length===0?$m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Su(t,!1,!1),n=Math.log2(t)-ay;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Su(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=dy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_g);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ly)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(gg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uy(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gg}u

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
	`)}function dy(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_g}},`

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
	`)}function fy(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oy}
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
	`)}function py(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Wo||d===Xo)if(t.has(p)){let y=t.get(p).texture;return o(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let E=new el(y.height);return E.fromEquirectangularTexture(i,p),t.set(p,E),p.addEventListener("dispose",h),o(E.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,y=d===Wo||d===Xo,E=d===gs||d===Hs;if(y||E){let g=e.get(p),_=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new bu(i)),g=y?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let T=p.image;return y&&T&&T.height>0||E&&T&&c(T)?(n===null&&(n=new bu(i)),g=y?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",f),g.texture):null}}}return p}function o(p,d){return d===Wo?p.mapping=gs:d===Xo&&(p.mapping=Hs),p}function c(p){let d=0,y=6;for(let E=0;E<y;E++)p[E]!==void 0&&d++;return d===y}function h(p){let d=p.target;d.removeEventListener("dispose",h);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(p){let d=p.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function my(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let g in y.attributes)t.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let E=r.get(y);E&&(t.remove(E),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),e.memory.geometries++),E}function f(y){let E=y.attributes;for(let g in E)t.update(E[g],i.ARRAY_BUFFER)}function m(y){let E=y.index,g=y.attributes.position,_=0;if(g===void 0)return;let T=E!==null?E.count:g.count-1,L=g.count>=65535?xo:_o,w=new L(Math.ceil(T/3)*6,1),I=w.array;if(E!==null){let v=E.array;_=E.version;for(let A=0,G=0;A<T;A+=3){let U=v[A+0],q=v[A+1],Y=v[A+2];I[G++]=U,I[G++]=q,I[G++]=q,I[G++]=Y,I[G++]=Y,I[G++]=U}}else{_=g.version;for(let v=0,A=0;v<T;v+=3){let G=v+0,U=v+1,q=v+2;I[A++]=G,I[A++]=U,I[A++]=U,I[A++]=q,I[A++]=q,I[A++]=G}}w.version=_;let R=r.get(y);R&&t.remove(R),r.set(y,w)}function p(y){let E=r.get(y);if(E){let g=y.index;g!==null&&E.version<g.version&&m(y)}else m(y);return r.get(y)}function d(){for(let y in s){let E=s[y].deref();E!==void 0&&c(E)}}return{get:h,update:f,getWireframeAttribute:p,dispose:d}}function _y(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*a),e.update(p,n,1)}function h(m,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,m*a,d),e.update(p,n,d))}function f(m,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,d);let E=0;for(let g=0;g<d;g++)E+=p[g];e.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function xy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vy(i,t,e){let n=new WeakMap,s=new an;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,p=n.get(o);if(p===void 0||p.count!==m){let G=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],L=0;d===!0&&(L=1),y===!0&&(L=2),E===!0&&(L=3);let w=o.attributes.position.count*L,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let R=new Float32Array(w*I*4*m),v=new fo(R,w,I,m);v.type=fi,v.needsUpdate=!0;let A=L*4;for(let U=0;U<m;U++){let q=g[U],Y=_[U],z=T[U],J=w*I*4*U;for(let $=0;$<q.count;$++){let lt=$*A;d===!0&&(s.fromBufferAttribute(q,$),R[J+lt+0]=s.x,R[J+lt+1]=s.y,R[J+lt+2]=s.z,R[J+lt+3]=0),y===!0&&(s.fromBufferAttribute(Y,$),R[J+lt+4]=s.x,R[J+lt+5]=s.y,R[J+lt+6]=s.z,R[J+lt+7]=0),E===!0&&(s.fromBufferAttribute(z,$),R[J+lt+8]=s.x,R[J+lt+9]=s.y,R[J+lt+10]=s.z,R[J+lt+11]=z.itemSize===4?s.w:1)}}p={count:m,texture:v,size:new Mt(w,I)},n.set(o,p),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let E=0;E<h.length;E++)d+=h[E];let y=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function yy(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,m=h.geometry,p=t.get(h,m);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return p}function o(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var My={[Jd]:"LINEAR_TONE_MAPPING",[$d]:"REINHARD_TONE_MAPPING",[Kd]:"CINEON_TONE_MAPPING",[Qd]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function Sy(i,t,e,n,s,r){let a=new ci(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new tn;f.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Te([0,2,0,0,2,0],2));let m=new gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(f,m),d=new zo(-1,1,1,-1,0,1),y=null,E=null,g=!1,_,T=null,L=[],w=!1,I=performance.now();this.setSize=function(R,v){a.setSize(R,v),o!==null&&o.setSize(R,v),c!==null&&c.setSize(R,v);for(let A=0;A<L.length;A++){let G=L[A];G.setSize&&G.setSize(R,v)}},this.setEffects=function(R){L=R,w=L.length>0&&L[0].isRenderPass===!0;let v=a.width,A=a.height;L.length>0&&o===null&&(o=new ci(v,A,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new ci(v,A,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&L.some(U=>U.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&h===null&&(h=new ms(v,A),r===!0&&(h.format=Ji,h.type=Mr)),a.dispose(),a.depthTexture=G?h:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let U=0;U<L.length;U++){let q=L[U];q.setSize&&q.setSize(v,A),G&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(h)}},this.begin=function(R,v){if(g||R.toneMapping===Zi&&L.length===0)return!1;if(T=v,v!==null){let A=v.width,G=v.height;(a.width!==A||a.height!==G)&&this.setSize(A,G)}return w===!1&&R.setRenderTarget(a),_=R.toneMapping,R.toneMapping=Zi,!0},this.hasRenderPass=function(){return w},this.end=function(R){R.toneMapping=_,g=!0;let v=performance.now(),A=(v-I)/1e3;I=v;let G=a,U=o;for(let q=0;q<L.length;q++){let Y=L[q];Y.enabled!==!1&&(Y.render(R,U,G,A),Y.needsSwap!==!1&&(G=U,U=U===o?c:o))}if(y!==R.outputColorSpace||E!==R.toneMapping){y=R.outputColorSpace,E=R.toneMapping,m.defines={},ze.getTransfer(y)===Ye&&(m.defines.SRGB_TRANSFER="");let q=My[E];q&&(m.defines[q]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=G.texture,R.setRenderTarget(T),R.render(p,d),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),m.dispose()}}var xg=new Dn,vg=new ms(1,1),yg=new Mo(1),Mg=new fo,Sg=new rh,bg=new yo,Km=[],Qm=[],jm=new Float32Array(16),tg=new Float32Array(9),eg=new Float32Array(4);function wa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Km[s];if(r===void 0&&(r=new Float32Array(s),Km[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wu(i,t){let e=Qm[t];e===void 0&&(e=new Int32Array(t),Qm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function Ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;eg.set(n),i.uniformMatrix2fv(this.addr,!1,eg),An(e,n)}}function Ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;tg.set(n),i.uniformMatrix3fv(this.addr,!1,tg),An(e,n)}}function Cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;jm.set(n),i.uniformMatrix4fv(this.addr,!1,jm),An(e,n)}}function Py(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function Tu(i){return i.version===0&&(i.compareFunction=df,i.needsUpdate=!0),i}function By(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tu(vg):r=xg,e.setTexture2D(t||r,s)}function zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sg,s)}function Hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tu(yg):r=bg,e.setTextureCube(t||r,s)}function ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mg,s)}function Gy(i){switch(i){case 5126:return by;case 35664:return Ey;case 35665:return wy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return ky}}function Vy(i,t){i.uniform1fv(this.addr,t)}function Wy(i,t){let e=wa(t,this.size,2);i.uniform2fv(this.addr,e)}function Xy(i,t){let e=wa(t,this.size,3);i.uniform3fv(this.addr,e)}function qy(i,t){let e=wa(t,this.size,4);i.uniform4fv(this.addr,e)}function Yy(i,t){let e=wa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zy(i,t){let e=wa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jy(i,t){let e=wa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $y(i,t){i.uniform1iv(this.addr,t)}function Ky(i,t){i.uniform2iv(this.addr,t)}function Qy(i,t){i.uniform3iv(this.addr,t)}function jy(i,t){i.uniform4iv(this.addr,t)}function tM(i,t){i.uniform1uiv(this.addr,t)}function eM(i,t){i.uniform2uiv(this.addr,t)}function nM(i,t){i.uniform3uiv(this.addr,t)}function iM(i,t){i.uniform4uiv(this.addr,t)}function sM(i,t,e){let n=this.cache,s=t.length,r=wu(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tu(vg):a=xg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rM(i,t,e){let n=this.cache,s=t.length,r=wu(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sg,r[a])}function aM(i,t,e){let n=this.cache,s=t.length,r=wu(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tu(yg):a=bg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function oM(i,t,e){let n=this.cache,s=t.length,r=wu(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mg,r[a])}function lM(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return $y;case 35667:case 35671:return Ky;case 35668:case 35672:return Qy;case 35669:case 35673:return jy;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}var Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gy(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lM(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function ng(i,t){i.seq.push(t),i.map[t.id]=t}function cM(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),a=wf.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){ng(e,h===void 0?new Rf(o,i,t):new Cf(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Pf(o),ng(e,m)),e=m}}}var ba=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);cM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ig(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hM=37297,uM=0;function dM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sg=new xe;function fM(i){ze._getMatrix(sg,ze.workingColorSpace,i);let t=`mat3( ${sg.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dM(i.getShaderSource(t),o)}else return r}function pM(i,t){let e=fM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mM={[Jd]:"Linear",[$d]:"Reinhard",[Kd]:"Cineon",[Qd]:"ACESFilmic",[tf]:"AgX",[Vo]:"Neutral",[jd]:"Custom"};function gM(i,t){let e=mM[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yu=new k;function _M(){ze.getLuminanceCoefficients(yu);let i=yu.x.toFixed(4),t=yu.y.toFixed(4),e=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function vM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function tl(i){return i!==""}function ag(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function og(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(MM,SM)}function SM(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}var bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(i){return i.replace(bM,EM)}function EM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cg(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wM={[_r]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function TM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AM={[Hs]:"ENVMAP_MODE_REFRACTION"};function RM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":AM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CM={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function PM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CM[i.combine]||"ENVMAP_BLENDING_NONE"}function IM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=TM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=RM(e),m=PM(e),p=xM(e),d=vM(r),y=s.createProgram(),E,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tl).join(`
`),E.length>0&&(E+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tl).join(`
`),g.length>0&&(g+=`
`)):(E=[cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),g=[cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Zi?gM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,pM("linearToOutputTexel",e.outputColorSpace),_M(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tl).join(`
`)),a=If(a),a=ag(a,e),a=og(a,e),o=If(o),o=ag(o,e),o=og(o,e),a=lg(a),o=lg(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,E=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,g=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=_+E+a,L=_+g+o,w=ig(s,s.VERTEX_SHADER,T),I=ig(s,s.FRAGMENT_SHADER,L);s.attachShader(y,w),s.attachShader(y,I),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(U){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(y)||"",Y=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(I)||"",J=q.trim(),$=Y.trim(),lt=z.trim(),tt=!0,ft=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,I);else{let it=rg(s,w,"vertex"),mt=rg(s,I,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+it+`
`+mt)}else J!==""?_e("WebGLProgram: Program Info Log:",J):($===""||lt==="")&&(ft=!1);ft&&(U.diagnostics={runnable:tt,programLog:J,vertexShader:{log:$,prefix:E},fragmentShader:{log:lt,prefix:g}})}s.deleteShader(w),s.deleteShader(I),v=new ba(s,y),A=yM(s,y)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(y,hM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uM++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=I,this}var LM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=LM++,this.code=t,this.usedTimes=0}};function DM(i){return i===ks||i===$o||i===Ko}function NM(i,t,e,n,s,r){let a=new po,o=new Lf,c=new Set,h=[],f=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,A,G,U,q,Y){let z=U.fog,J=q.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,lt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,tt=t.get(v.envMap||$,lt),ft=p[v.type],it=n.precision;v.precision!==null&&(it=n.getMaxPrecision(v.precision),it!==v.precision&&_e("WebGLProgram.getParameters:",v.precision,"not supported, using",it,"instead."));let mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=mt!==void 0?mt.length:0,kt=0;J.morphAttributes.position!==void 0&&(kt=1),J.morphAttributes.normal!==void 0&&(kt=2),J.morphAttributes.color!==void 0&&(kt=3);let ue,ct,Tt,Yt;if(ft){let Ot=Ki[ft];ue=Ot.vertexShader,ct=Ot.fragmentShader}else{ue=v.vertexShader,ct=v.fragmentShader;let Ot=o.getVertexShaderStage(v),ye=o.getFragmentShaderStage(v);o.update(v,Ot,ye),Tt=Ot.id,Yt=ye.id}let ne=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),re=q.isInstancedMesh===!0,en=q.isBatchedMesh===!0,oe=!!v.map,Re=!!v.matcap,He=!!tt,gt=He&&tt.isPMREMTexture===!0,Pt=!!v.aoMap,pt=!!v.lightMap,qt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,ve=!!v.displacementMap,jt=!!v.emissiveMap,ie=!!v.metalnessMap,Le=!!v.roughnessMap,Ce=v.anisotropy>0,H=v.clearcoat>0,ke=v.diffuseRoughness>0,pe=v.dispersion>0,Xt=v.retroreflectivity>0,bt=v.iridescence>0,on=v.sheen>0,ae=v.transmission>0,Jt=Ce&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,Z=H&&!!v.clearcoatRoughnessMap,xt=ke&&!!v.diffuseRoughnessMap,ut=bt&&!!v.iridescenceMap,wt=bt&&!!v.iridescenceThicknessMap,Ut=on&&!!v.sheenColorMap,at=on&&!!v.sheenRoughnessMap,rt=!!v.specularMap,It=!!v.specularColorMap,$t=!!v.specularIntensityMap,F=ae&&!!v.transmissionMap,ot=ae&&!!v.thicknessMap,vt=!!v.gradientMap,Et=!!v.alphaMap,Ft=v.alphaTest>0,Ht=!!v.alphaHash,le=!!v.extensions,yt=Zi;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Se=gt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Qt={shaderID:ft,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:ct,defines:v.defines,customVertexShaderID:Tt,customFragmentShaderID:Yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:it,batching:en,batchingColor:en&&q._colorsTexture!==null,instancing:re,instancingColor:re&&q.instanceColor!==null,instancingMorph:re&&q.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Re,envMap:He,envMapMode:He&&tt.mapping,envMapPMREM:gt,envMapMaxLod:gt?Se.length-1:null,envMapSize:gt?Se[0].width:null,aoMap:Pt,lightMap:pt,bumpMap:qt,normalMap:St,displacementMap:ve,emissiveMap:jt,normalMapObjectSpace:St&&v.normalMapType===wm,normalMapTangentSpace:St&&v.normalMapType===Qo,packedNormalMap:St&&v.normalMapType===Qo&&DM(v.normalMap.format),metalnessMap:ie,roughnessMap:Le,anisotropy:Ce,anisotropyMap:Jt,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:ke,diffuseRoughnessMap:xt,dispersion:pe,retroreflection:Xt,iridescence:bt,iridescenceMap:ut,iridescenceThicknessMap:wt,sheen:on,sheenColorMap:Ut,sheenRoughnessMap:at,specularMap:rt,specularColorMap:It,specularIntensityMap:$t,transmission:ae,transmissionMap:F,thicknessMap:ot,gradientMap:vt,opaque:v.transparent===!1&&v.blending===ya&&v.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ft,alphaHash:Ht,combine:v.combine,mapUv:oe&&d(v.map.channel),aoMapUv:Pt&&d(v.aoMap.channel),lightMapUv:pt&&d(v.lightMap.channel),bumpMapUv:qt&&d(v.bumpMap.channel),normalMapUv:St&&d(v.normalMap.channel),displacementMapUv:ve&&d(v.displacementMap.channel),emissiveMapUv:jt&&d(v.emissiveMap.channel),metalnessMapUv:ie&&d(v.metalnessMap.channel),roughnessMapUv:Le&&d(v.roughnessMap.channel),anisotropyMapUv:Jt&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(v.sheenRoughnessMap.channel),specularMapUv:rt&&d(v.specularMap.channel),specularColorMapUv:It&&d(v.specularColorMap.channel),specularIntensityMapUv:$t&&d(v.specularIntensityMap.channel),transmissionMapUv:F&&d(v.transmissionMap.channel),thicknessMapUv:ot&&d(v.thicknessMap.channel),alphaMapUv:Et&&d(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(St||Ce),vertexNormals:!!J.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!J.attributes.uv&&(oe||Et),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||J.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Bt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:kt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&ze.getTransfer(v.map.colorSpace)===Ye,decodeVideoTextureEmissive:jt&&v.emissiveMap.isVideoTexture===!0&&ze.getTransfer(v.emissiveMap.colorSpace)===Ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||en)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function E(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let G in v.defines)A.push(G),A.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(g(A,v),_(A,v)),A.push(v.customProgramCacheKey),A.join()}function g(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function _(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function T(v){let A=p[v.type],G;if(A){let U=Ki[A];G=Wm.clone(U.uniforms)}else G=v.uniforms;return G}function L(v,A){let G=f.get(A);return G!==void 0?++G.usedTimes:(G=new IM(i,A,v,s),h.push(G),f.set(A,G)),G}function w(v){if(--v.usedTimes===0){let A=h.indexOf(v);h[A]=h[h.length-1],h.pop(),f.delete(v.cacheKey),v.destroy()}}function I(v){o.remove(v)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:E,getUniforms:T,acquireProgram:L,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:R}}function UM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function FM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ug(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,y,E,g,_){let T=i[t];return T===void 0?(T={id:p.id,object:p,geometry:d,material:y,materialVariant:a(p),groupOrder:E,renderOrder:p.renderOrder,z:g,group:_},i[t]=T):(T.id=p.id,T.object=p,T.geometry=d,T.material=y,T.materialVariant=a(p),T.groupOrder=E,T.renderOrder=p.renderOrder,T.z=g,T.group=_),t++,T}function c(p,d,y,E,g,_,T){T.reversedDepth===!0&&(g=-g);let L=o(p,d,y,E,g,_);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):e.push(L)}function h(p,d,y,E,g,_){let T=o(p,d,y,E,g,_);y.transmission>0?n.unshift(T):y.transparent===!0?s.unshift(T):e.unshift(T)}function f(p,d){e.length>1&&e.sort(p||FM),n.length>1&&n.sort(d||hg),s.length>1&&s.sort(d||hg)}function m(){for(let p=t,d=i.length;p<d;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:m,sort:f}}function OM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ug,i.set(n,[a])):s>=r.length?(a=new ug,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function BM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ge};break;case"SpotLight":e={position:new k,direction:new k,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function zM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var HM=0;function kM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function GM(i){let t=new BM,e=zM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new We,a=new We;function o(h){let f=0,m=0,p=0,d=0,y=0,E=0,g=0,_=0,T=0,L=0,w=0,I=0,R=0,v=0,A=0,G=0;h.sort(kM);for(let q=0,Y=h.length;q<Y;q++){let z=h[q],J=z.color,$=z.intensity,lt=z.distance,tt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ks?tt=z.shadow.map.texture:tt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=J.r*$,m+=J.g*$,p+=J.b*$;else if(z.isSunLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,mt=e.get(z);mt.shadowIntensity=it.intensity,mt.shadowBias=it.bias,mt.shadowNormalBias=it.normalBias,mt.shadowRadius=it.radius,mt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[y]=mt,n.sunShadowMap[y]=tt;let At=it.getViewportCount();for(let kt=0;kt<At;kt++)n.sunShadowMatrix[E+kt]=it.getMatrix(kt),n.sunShadowCascade[E+kt]=it._cascadeData[kt];E+=At,y++}n.sun[d]=ft,d++}else if(z.isDirectionalLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,mt=e.get(z);mt.shadowIntensity=it.intensity,mt.shadowBias=it.bias,mt.shadowNormalBias=it.normalBias,mt.shadowRadius=it.radius,mt.shadowMapSize=it.mapSize,n.directionalShadow[g]=mt,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=z.shadow.matrix,I++}n.directional[g]=ft,g++}else if(z.isSpotLight){let ft=t.get(z);ft.position.setFromMatrixPosition(z.matrixWorld),ft.color.copy(J).multiplyScalar($),ft.distance=lt,ft.coneCos=Math.cos(z.angle),ft.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ft.decay=z.decay,n.spot[T]=ft;let it=z.shadow;if(z.map&&(n.spotLightMap[A]=z.map,A++,it.updateMatrices(z),z.castShadow&&G++),n.spotLightMatrix[T]=it.matrix,z.castShadow){let mt=e.get(z);mt.shadowIntensity=it.intensity,mt.shadowBias=it.bias,mt.shadowNormalBias=it.normalBias,mt.shadowRadius=it.radius,mt.shadowMapSize=it.mapSize,n.spotShadow[T]=mt,n.spotShadowMap[T]=tt,v++}T++}else if(z.isRectAreaLight){let ft=t.get(z);ft.color.copy(J).multiplyScalar($),ft.halfWidth.set(z.width*.5,0,0),ft.halfHeight.set(0,z.height*.5,0),n.rectArea[L]=ft,L++}else if(z.isPointLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),ft.distance=z.distance,ft.decay=z.decay,z.castShadow){let it=z.shadow,mt=e.get(z);mt.shadowIntensity=it.intensity,mt.shadowBias=it.bias,mt.shadowNormalBias=it.normalBias,mt.shadowRadius=it.radius,mt.shadowMapSize=it.mapSize,mt.shadowCameraNear=it.camera.near,mt.shadowCameraFar=it.camera.far,n.pointShadow[_]=mt,n.pointShadowMap[_]=tt,n.pointShadowMatrix[_]=z.shadow.matrix,R++}n.point[_]=ft,_++}else if(z.isHemisphereLight){let ft=t.get(z);ft.skyColor.copy(z.color).multiplyScalar($),ft.groundColor.copy(z.groundColor).multiplyScalar($),n.hemi[w]=ft,w++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=p;let U=n.hash;(U.sunLength!==d||U.directionalLength!==g||U.pointLength!==_||U.spotLength!==T||U.rectAreaLength!==L||U.hemiLength!==w||U.numSunShadows!==y||U.numDirectionalShadows!==I||U.numPointShadows!==R||U.numSpotShadows!==v||U.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=T,n.rectArea.length=L,n.point.length=_,n.hemi.length=w,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-G,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=G,U.sunLength=d,U.directionalLength=g,U.pointLength=_,U.spotLength=T,U.rectAreaLength=L,U.hemiLength=w,U.numSunShadows=y,U.numDirectionalShadows=I,U.numPointShadows=R,U.numSpotShadows=v,U.numSpotMaps=A,n.version=HM++)}function c(h,f){let m=0,p=0,d=0,y=0,E=0,g=0,_=f.matrixWorldInverse;for(let T=0,L=h.length;T<L;T++){let w=h[T];if(w.isSunLight){let I=n.sun[m];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(_),m++}else if(w.isDirectionalLight){let I=n.directional[p];I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),p++}else if(w.isSpotLight){let I=n.spot[y];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(_),I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),y++}else if(w.isRectAreaLight){let I=n.rectArea[E];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(_),a.identity(),r.copy(w.matrixWorld),r.premultiply(_),a.extractRotation(r),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),E++}else if(w.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(_),d++}else if(w.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(_),g++}}}return{setup:o,setupView:c,state:n}}function dg(i){let t=new GM(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function h(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function VM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dg(i),t.set(s,[o])):r>=a.length?(o=new dg(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XM=`uniform sampler2D shadow_pass;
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
}`,qM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],YM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],fg=new We,jo=new k,Tf=new k;function ZM(i,t,e){let n=new Ds,s=new Mt,r=new Mt,a=new an,o=new _h,c=new xh,h={},f=e.maxTextureSize,m={[zs]:kn,[kn]:zs,[mn]:mn},p=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:WM,fragmentShader:XM}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let y=new tn;y.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new he(y,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let _=this.type;this.render=function(R,v,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Ih&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let G=i.getRenderTarget(),U=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(xr),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=_!==this.type;z&&v.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach($=>$.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,$=R.length;J<$;J++){let lt=R[J],tt=lt.shadow;if(tt===void 0){_e("WebGLShadowMap:",lt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ft=tt.getFrameExtents();s.multiply(ft),r.copy(tt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ft.x),s.x=r.x*ft.x,tt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ft.y),s.y=r.y*ft.y,tt.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=it,tt.map===null||z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===va){if(lt.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new ci(s.x,s.y,{format:ks,type:Ii,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),tt.map.texture.name=lt.name+".shadowMap",tt.map.depthTexture=new ms(s.x,s.y,fi),tt.map.depthTexture.name=lt.name+".shadowMapDepth",tt.map.depthTexture.format=ki,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=xn,tt.map.depthTexture.magFilter=xn}else lt.isPointLight?(tt.map=new el(s.x),tt.map.depthTexture=new Mo(s.x,Pi)):(tt.map=new ci(s.x,s.y),tt.map.depthTexture=new ms(s.x,s.y,Pi)),tt.map.depthTexture.name=lt.name+".shadowMap",tt.map.depthTexture.format=ki,this.type===_r?(tt.map.depthTexture.compareFunction=it?uf:hf,tt.map.depthTexture.minFilter=Bn,tt.map.depthTexture.magFilter=Bn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=xn,tt.map.depthTexture.magFilter=xn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let mt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();lt.isPointLight!==!0&&tt.updateMatrices(lt,A);let At=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:A.layers;for(let kt=0;kt<mt;kt++){let ue=tt.getCamera(kt);if(lt.isPointLight){let ct=tt.camera,Tt=tt.matrix,Yt=lt.distance||ct.far;Yt!==ct.far&&(ct.far=Yt,ct.updateProjectionMatrix()),jo.setFromMatrixPosition(lt.matrixWorld),ct.position.copy(jo),Tf.copy(ct.position),Tf.add(qM[kt]),ct.up.copy(YM[kt]),ct.lookAt(Tf),ct.updateMatrixWorld(),Tt.makeTranslation(-jo.x,-jo.y,-jo.z),fg.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(fg,ct.coordinateSystem,ct.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,kt),i.clear();else{kt===0&&(i.setRenderTarget(tt.map),i.clear());let ct=tt.getViewport(kt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),Y.viewport(a)}n=tt.getFrustum(kt),w(v,A,ue,lt,At,this.type)}tt.isPointLightShadow!==!0&&this.type===va&&T(tt,A),tt.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(G,U,q)};function T(R,v){let A=t.update(E);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new ci(s.x,s.y,{format:ks,type:Ii}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,A,p,E,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,A,d,E,null)}function L(R,v,A,G){let U=null,q=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(q!==void 0)U=q;else if(U=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Y=U.uuid,z=v.uuid,J=h[Y];J===void 0&&(J={},h[Y]=J);let $=J[z];$===void 0&&($=U.clone(),J[z]=$,v.addEventListener("dispose",I)),U=$}if(U.visible=v.visible,U.wireframe=v.wireframe,G===va?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:m[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Y=i.properties.get(U);Y.light=A}return U}function w(R,v,A,G,U,q){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&q===va)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let J=t.update(R),$=R.material;if(Array.isArray($)){let lt=J.groups;for(let tt=0,ft=lt.length;tt<ft;tt++){let it=lt[tt],mt=$[it.materialIndex];if(mt&&mt.visible){let At=L(R,mt,G,q);R.onBeforeShadow(i,R,v,A,J,At,it),i.renderBufferDirect(A,null,J,At,R,it),R.onAfterShadow(i,R,v,A,J,At,it)}}}else if($.visible){let lt=L(R,$,G,q);R.onBeforeShadow(i,R,v,A,J,lt,null),i.renderBufferDirect(A,null,J,lt,R,null),R.onAfterShadow(i,R,v,A,J,lt,null)}}let z=R.children;for(let J=0,$=z.length;J<$;J++)w(z[J],v,A,G,U,q)}function I(R){R.target.removeEventListener("dispose",I);for(let A in h){let G=h[A],U=R.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function JM(i,t){function e(){let F=!1,ot=new an,vt=null,Et=new an(0,0,0,0);return{setMask:function(Ft){vt!==Ft&&!F&&(i.colorMask(Ft,Ft,Ft,Ft),vt=Ft)},setLocked:function(Ft){F=Ft},setClear:function(Ft,Ht,le,yt,Se){Se===!0&&(Ft*=yt,Ht*=yt,le*=yt),ot.set(Ft,Ht,le,yt),Et.equals(ot)===!1&&(i.clearColor(Ft,Ht,le,yt),Et.copy(ot))},reset:function(){F=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,vt=null,Et=null,Ft=null;return{setReversed:function(Ht){if(ot!==Ht){let le=t.get("EXT_clip_control");Ht?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ot=Ht;let yt=Ft;Ft=null,this.setClear(yt)}},getReversed:function(){return ot},setTest:function(Ht){Ht?Bt(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Ht){vt!==Ht&&!F&&(i.depthMask(Ht),vt=Ht)},setFunc:function(Ht){if(ot&&(Ht=Um[Ht]),Et!==Ht){switch(Ht){case Yc:i.depthFunc(i.NEVER);break;case Zc:i.depthFunc(i.ALWAYS);break;case Jc:i.depthFunc(i.LESS);break;case sa:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case Kc:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ht}},setLocked:function(Ht){F=Ht},setClear:function(Ht){Ft!==Ht&&(Ft=Ht,ot&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){F=!1,vt=null,Et=null,Ft=null,ot=!1}}}function s(){let F=!1,ot=null,vt=null,Et=null,Ft=null,Ht=null,le=null,yt=null,Se=null;return{setTest:function(Qt){F||(Qt?Bt(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Qt){ot!==Qt&&!F&&(i.stencilMask(Qt),ot=Qt)},setFunc:function(Qt,Ot,ye){(vt!==Qt||Et!==Ot||Ft!==ye)&&(i.stencilFunc(Qt,Ot,ye),vt=Qt,Et=Ot,Ft=ye)},setOp:function(Qt,Ot,ye){(Ht!==Qt||le!==Ot||yt!==ye)&&(i.stencilOp(Qt,Ot,ye),Ht=Qt,le=Ot,yt=ye)},setLocked:function(Qt){F=Qt},setClear:function(Qt){Se!==Qt&&(i.clearStencil(Qt),Se=Qt)},reset:function(){F=!1,ot=null,vt=null,Et=null,Ft=null,Ht=null,le=null,yt=null,Se=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,f={},m={},p={},d=new WeakMap,y=[],E=null,g=!1,_=null,T=null,L=null,w=null,I=null,R=null,v=null,A=new ge(0,0,0),G=0,U=!1,q=null,Y=null,z=null,J=null,$=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ft=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(it)[1]),tt=ft>=1):it.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),tt=ft>=2);let mt=null,At={},kt=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ct=new an().fromArray(kt),Tt=new an().fromArray(ue);function Yt(F,ot,vt,Et){let Ft=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(F,Ht),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<vt;le++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(ot+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Ht}let ne={};ne[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Bt(i.DEPTH_TEST),a.setFunc(sa),St(!1),ve(Xd),Bt(i.CULL_FACE),pt(xr);function Bt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function re(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function en(F,ot){return F===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ot&&p[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),p[i.DRAW_FRAMEBUFFER]=ot,p[i.READ_FRAMEBUFFER]=ot,!0):p[F]===ot?!1:(i.bindFramebuffer(F,ot),p[F]=ot,!0)}function oe(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),p[F]||null}function Re(F,ot){let vt=y,Et=!1;if(F){vt=d.get(ot),vt===void 0&&(vt=[],d.set(ot,vt));let Ft=F.textures;if(vt.length!==Ft.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,le=Ft.length;Ht<le;Ht++)vt[Ht]=i.COLOR_ATTACHMENT0+Ht;vt.length=Ft.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function He(F){return E!==F?(i.useProgram(F),E=F,!0):!1}let gt={[vr]:i.FUNC_ADD,[rm]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};gt[om]=i.MIN,gt[lm]=i.MAX;let Pt={[cm]:i.ZERO,[Go]:i.ONE,[hm]:i.SRC_COLOR,[Zd]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[dm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[_m]:i.CONSTANT_COLOR,[xm]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(F,ot,vt,Et,Ft,Ht,le,yt,Se,Qt){if(F===xr){g===!0&&(re(i.BLEND),g=!1);return}if(g===!1&&(Bt(i.BLEND),g=!0),F!==ko){if(F!==_||Qt!==U){if((T!==vr||I!==vr)&&(i.blendEquation(i.FUNC_ADD),T=vr,I=vr),Qt)switch(F){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",F);break}else switch(F){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qd:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",F);break}L=null,w=null,R=null,v=null,A.set(0,0,0),G=0,_=F,U=Qt}return}Ft=Ft||ot,Ht=Ht||vt,le=le||Et,(ot!==T||Ft!==I)&&(i.blendEquationSeparate(gt[ot],gt[Ft]),T=ot,I=Ft),(vt!==L||Et!==w||Ht!==R||le!==v)&&(i.blendFuncSeparate(Pt[vt],Pt[Et],Pt[Ht],Pt[le]),L=vt,w=Et,R=Ht,v=le),(yt.equals(A)===!1||Se!==G)&&(i.blendColor(yt.r,yt.g,yt.b,Se),A.copy(yt),G=Se),_=F,U=!1}function qt(F,ot){F.side===mn?re(i.CULL_FACE):Bt(i.CULL_FACE);let vt=F.side===kn;ot&&(vt=!vt),St(vt),F.blending===ya&&F.transparent===!1?pt(xr):pt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Et=F.stencilWrite;o.setTest(Et),Et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Bt(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(F){q!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),q=F)}function ve(F){F!==im?(Bt(i.CULL_FACE),F!==Y&&(F===Xd?i.cullFace(i.BACK):F===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),Y=F}function jt(F){F!==z&&(tt&&i.lineWidth(F),z=F)}function ie(F,ot,vt){F?(Bt(i.POLYGON_OFFSET_FILL),(J!==ot||$!==vt)&&(J=ot,$=vt,a.getReversed()&&(ot=-ot,vt=-vt),i.polygonOffset(ot,vt))):re(i.POLYGON_OFFSET_FILL)}function Le(F){F?Bt(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ce(F){F===void 0&&(F=i.TEXTURE0+lt-1),mt!==F&&(i.activeTexture(F),mt=F)}function H(F,ot,vt){vt===void 0&&(mt===null?vt=i.TEXTURE0+lt-1:vt=mt);let Et=At[vt];Et===void 0&&(Et={type:void 0,texture:void 0},At[vt]=Et),(Et.type!==F||Et.texture!==ot)&&(mt!==vt&&(i.activeTexture(vt),mt=vt),i.bindTexture(F,ot||ne[F]),Et.type=F,Et.texture=ot)}function ke(){let F=At[mt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(F){me("WebGLState:",F)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(F){me("WebGLState:",F)}}function bt(){try{i.texSubImage2D(...arguments)}catch(F){me("WebGLState:",F)}}function on(){try{i.texSubImage3D(...arguments)}catch(F){me("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(F){me("WebGLState:",F)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){me("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){me("WebGLState:",F)}}function S(){try{i.texStorage3D(...arguments)}catch(F){me("WebGLState:",F)}}function Z(){try{i.texImage2D(...arguments)}catch(F){me("WebGLState:",F)}}function xt(){try{i.texImage3D(...arguments)}catch(F){me("WebGLState:",F)}}function ut(F){return m[F]!==void 0?m[F]:i.getParameter(F)}function wt(F,ot){m[F]!==ot&&(i.pixelStorei(F,ot),m[F]=ot)}function Ut(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function at(F){Tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Tt.copy(F))}function rt(F,ot){let vt=h.get(ot);vt===void 0&&(vt=new WeakMap,h.set(ot,vt));let Et=vt.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(ot,F.name),i.uniformBlockBinding(ot,Et,Et),vt.set(F,Et))}function It(F,ot,vt){let Ft=h.get(ot).get(F);c[Ft]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,vt),c[Ft]=vt)}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},mt=null,At={},p={},c={},d=new WeakMap,y=[],E=null,g=!1,_=null,T=null,L=null,w=null,I=null,R=null,v=null,A=new ge(0,0,0),G=0,U=!1,q=null,Y=null,z=null,J=null,$=null,ct.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Bt,disable:re,bindFramebuffer:en,getBoundFramebuffer:oe,drawBuffers:Re,useProgram:He,setBlending:pt,setMaterial:qt,setFlipSided:St,setCullFace:ve,setLineWidth:jt,setPolygonOffset:ie,setScissorTest:Le,activeTexture:Ce,bindTexture:H,unbindTexture:ke,compressedTexImage2D:pe,compressedTexImage3D:Xt,texImage2D:Z,texImage3D:xt,pixelStorei:wt,getParameter:ut,updateUBOMapping:rt,uniformBlockBinding:It,texStorage2D:P,texStorage3D:S,texSubImage2D:bt,texSubImage3D:on,compressedTexSubImage2D:ae,compressedTexSubImage3D:Jt,scissor:Ut,viewport:at,reset:$t}}function $M(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,f=new WeakMap,m=new Set,p,d=new WeakMap,y=new Set,E=new FinalizationRegistry(P=>y.delete(P)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,S){return g?new OffscreenCanvas(P,S):ho("canvas")}function T(P,S,Z){let xt=1,ut=Jt(P);if((ut.width>Z||ut.height>Z)&&(xt=Z/Math.max(ut.width,ut.height)),xt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let wt=Math.floor(xt*ut.width),Ut=Math.floor(xt*ut.height);p===void 0&&(p=_(wt,Ut));let at=S?_(wt,Ut):p;return at.width=wt,at.height=Ut,at.getContext("2d").drawImage(P,0,0,wt,Ut),_e("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+wt+"x"+Ut+")."),at}else return"data"in P&&_e("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function L(P){return P.type===fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,S,Z,xt,ut,wt=!1){if(P!==null){if(i[P]!==void 0)return i[P];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;xt&&(Ut=t.get("EXT_texture_norm16"),Ut||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&Ut&&(at=Ut.R16_EXT),Z===i.SHORT&&Ut&&(at=Ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RG16_EXT),Z===i.SHORT&&Ut&&(at=Ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RGB16_EXT),Z===i.SHORT&&Ut&&(at=Ut.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let rt=wt?co:ze.getTransfer(ut);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=rt===Ye?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RGBA16_EXT),Z===i.SHORT&&Ut&&(at=Ut.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(P,S){let Z;return P?S===null||S===Pi||S===Mr?Z=i.DEPTH24_STENCIL8:S===fi?Z=i.DEPTH32F_STENCIL8:S===Sa&&(Z=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===Mr?Z=i.DEPTH_COMPONENT24:S===fi?Z=i.DEPTH_COMPONENT32F:S===Sa&&(Z=i.DEPTH_COMPONENT16),Z}function A(P,S){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==Bn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function G(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),E.register(P,S,S)}function U(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),E.unregister(S))}function q(P){z(P.target)}function Y(P){J(P.target)}function z(P){P.removeEventListener("dispose",q),U(P),lt(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&m.delete(P)}function J(P){P.removeEventListener("dispose",Y),U(P),ft(P)}function $(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?J(S):z(S))}y.clear(),m.clear()}function lt(P){let S=n.get(P);if(S.__webglInit===void 0)return;let Z=P.source,xt=d.get(Z);if(xt){let ut=xt[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&tt(P),Object.keys(xt).length===0&&d.delete(Z)}n.remove(P)}function tt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let Z=P.source,xt=d.get(Z);delete xt[S.__cacheKey],a.memory.textures--}function ft(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&z(Z),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(S.__webglFramebuffer[ut]))for(let wt=0;wt<S.__webglFramebuffer[ut].length;wt++)i.deleteFramebuffer(S.__webglFramebuffer[ut][wt]);else i.deleteFramebuffer(S.__webglFramebuffer[ut]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ut])}else{if(Array.isArray(S.__webglFramebuffer))for(let ut=0;ut<S.__webglFramebuffer.length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[ut]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ut=0;ut<S.__webglColorRenderbuffer.length;ut++)S.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ut]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let xt=P.textures;for(let ut=0,wt=xt.length;ut<wt;ut++){let Ut=n.get(xt[ut]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(xt[ut])}n.remove(P)}let it=0;function mt(){it=0}function At(){return it}function kt(P){it=P}function ue(){let P=it;return P>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,P}function ct(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Tt(P,S){let Z=n.get(P);if(P.isVideoTexture&&on(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let xt=P.image;if(xt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Z,P,S);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function Yt(P,S){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pt(Z,P,S);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function ne(P,S){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pt(Z,P,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function Bt(P,S){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){qt(Z,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let re={[Hi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[th]:i.MIRRORED_REPEAT},en={[xn]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[nf]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[bm]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},oe={[Am]:i.NEVER,[df]:i.ALWAYS,[Rm]:i.LESS,[hf]:i.LEQUAL,[Cm]:i.EQUAL,[uf]:i.GEQUAL,[Pm]:i.GREATER,[Im]:i.NOTEQUAL};function Re(P,S){let Z=S.magFilter,xt=S.minFilter;if(S.type===fi&&S.format!==ki&&S.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((Z!==xn||xt!==xn&&xt!==Dh)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=xn,xt=xt!==xn&&xt!==Bn&&S.mipmaps.length>0?Dh:xn),i.texParameteri(P,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,re[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,en[Z]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,en[xt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,oe[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==nf&&S.minFilter!==yr||S.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function He(P,S){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",q),G(S));let xt=S.source,ut=d.get(xt);ut===void 0&&(ut={},d.set(xt,ut));let wt=ct(S);if(wt!==P.__cacheKey){ut[wt]===void 0&&(ut[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ut[wt].usedTimes++;let Ut=ut[P.__cacheKey];Ut!==void 0&&(ut[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&tt(S)),P.__cacheKey=wt,P.__webglTexture=ut[wt].texture}return Z}function gt(P,S,Z){return Math.floor(Math.floor(P/Z)/S)}function Pt(P,S,Z,xt){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,xt,S.data);else{wt.sort(($t,F)=>$t.start-F.start);let Ut=0;for(let $t=1;$t<wt.length;$t++){let F=wt[Ut],ot=wt[$t],vt=F.start+F.count,Et=gt(ot.start,S.width,4),Ft=gt(F.start,S.width,4);ot.start<=vt+1&&Et===Ft&&gt(ot.start+ot.count-1,S.width,4)===Et?F.count=Math.max(F.count,ot.start+ot.count-F.start):(++Ut,wt[Ut]=ot)}wt.length=Ut+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let $t=0,F=wt.length;$t<F;$t++){let ot=wt[$t],vt=Math.floor(ot.start/4),Et=Math.ceil(ot.count/4),Ft=vt%S.width,Ht=Math.floor(vt/S.width),le=Et,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Ht,le,yt,Z,xt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function pt(P,S,Z){let xt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(xt=i.TEXTURE_3D);let ut=He(P,S),wt=S.source;e.bindTexture(xt,P.__webglTexture,i.TEXTURE0+Z);let Ut=n.get(wt);if(wt.version!==Ut.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let yt=ze.getPrimaries(ze.workingColorSpace),Se=S.colorSpace===_s?null:ze.getPrimaries(S.colorSpace),Qt=S.colorSpace===_s||yt===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=T(S.image,!1,s.maxTextureSize);rt=ae(S,rt);let It=r.convert(S.format,S.colorSpace),$t=r.convert(S.type),F=R(S.internalFormat,It,$t,S.normalized,S.colorSpace,S.isVideoTexture);Re(xt,S);let ot,vt=S.mipmaps,Et=S.isVideoTexture!==!0,Ft=Ut.__version===void 0||ut===!0,Ht=wt.dataReady,le=A(S,rt);if(S.isDepthTexture)F=v(S.format===Ji,S.type),Ft&&(Et?e.texStorage2D(i.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,F,rt.width,rt.height,0,It,$t,null));else if(S.isDataTexture)if(vt.length>0){Et&&Ft&&e.texStorage2D(i.TEXTURE_2D,le,F,vt[0].width,vt[0].height);for(let yt=0,Se=vt.length;yt<Se;yt++)ot=vt[yt],Et?Ht&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ot.width,ot.height,It,$t,ot.data):e.texImage2D(i.TEXTURE_2D,yt,F,ot.width,ot.height,0,It,$t,ot.data);S.generateMipmaps=!1}else Et?(Ft&&e.texStorage2D(i.TEXTURE_2D,le,F,rt.width,rt.height),Ht&&Pt(S,rt,It,$t)):e.texImage2D(i.TEXTURE_2D,0,F,rt.width,rt.height,0,It,$t,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Et&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,vt[0].width,vt[0].height,rt.depth);for(let yt=0,Se=vt.length;yt<Se;yt++)if(ot=vt[yt],S.format!==Li)if(It!==null)if(Et){if(Ht)if(S.layerUpdates.size>0){let Qt=vf(ot.width,ot.height,S.format,S.type);for(let Ot of S.layerUpdates){let ye=ot.data.subarray(Ot*Qt/ot.data.BYTES_PER_ELEMENT,(Ot+1)*Qt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Ot,ot.width,ot.height,1,It,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ot.width,ot.height,rt.depth,It,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,F,ot.width,ot.height,rt.depth,0,ot.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ot.width,ot.height,rt.depth,It,$t,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,F,ot.width,ot.height,rt.depth,0,It,$t,ot.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Et&&Ft&&e.texStorage2D(i.TEXTURE_2D,le,F,vt[0].width,vt[0].height);for(let yt=0,Se=vt.length;yt<Se;yt++)ot=vt[yt],S.format!==Li?It!==null?Et?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,ot.width,ot.height,It,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,F,ot.width,ot.height,0,ot.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ht&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ot.width,ot.height,It,$t,ot.data):e.texImage2D(i.TEXTURE_2D,yt,F,ot.width,ot.height,0,It,$t,ot.data)}else if(S.isDataArrayTexture)if(Et){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,rt.width,rt.height,rt.depth),Ht)if(S.layerUpdates.size>0){let yt=vf(rt.width,rt.height,S.format,S.type);for(let Se of S.layerUpdates){let Qt=rt.data.subarray(Se*yt/rt.data.BYTES_PER_ELEMENT,(Se+1)*yt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,rt.width,rt.height,1,It,$t,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,It,$t,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,It,$t,rt.data);else if(S.isData3DTexture)Et?(Ft&&e.texStorage3D(i.TEXTURE_3D,le,F,rt.width,rt.height,rt.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,It,$t,rt.data)):e.texImage3D(i.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,It,$t,rt.data);else if(S.isFramebufferTexture){if(Ft)if(Et)e.texStorage2D(i.TEXTURE_2D,le,F,rt.width,rt.height);else{let yt=rt.width,Se=rt.height;for(let Qt=0;Qt<le;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,F,yt,Se,0,It,$t,null),yt>>=1,Se>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==yt){yt.appendChild(rt),m.add(S),yt.onpaint=ye=>{let un=ye.changedElements;for(let Nn of m)un.includes(Nn.image)&&(Nn.needsUpdate=!0)},yt.requestPaint();return}let Se;try{Se=yt.getElementImageDefaultSize(rt)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;yt.requestPaint();return}let Qt=Math.ceil(Se.width),Ot=Math.ceil(Se.height);if(Qt===0||Ot===0)return;(Ft||P.__width!==Qt||P.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Qt,P.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Qt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Ft){let yt=Jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,le,F,yt.width,yt.height)}for(let yt=0,Se=vt.length;yt<Se;yt++)ot=vt[yt],Et?Ht&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,It,$t,ot):e.texImage2D(i.TEXTURE_2D,yt,F,It,$t,ot);S.generateMipmaps=!1}else if(Et){if(Ft){let yt=Jt(rt);e.texStorage2D(i.TEXTURE_2D,le,F,yt.width,yt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,$t,rt)}else e.texImage2D(i.TEXTURE_2D,0,F,It,$t,rt);L(S)&&S.mipmapsAutoUpdate===!0&&w(xt),Ut.__version=wt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function qt(P,S,Z){if(S.image.length!==6)return;let xt=He(P,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let wt=n.get(ut);if(ut.version!==wt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Z);let Ut=ze.getPrimaries(ze.workingColorSpace),at=S.colorSpace===_s?null:ze.getPrimaries(S.colorSpace),rt=S.colorSpace===_s||Ut===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,$t=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!It&&!$t?F[Ot]=T(S.image[Ot],!0,s.maxCubemapSize):F[Ot]=$t?S.image[Ot].image:S.image[Ot],F[Ot]=ae(S,F[Ot]);let ot=F[0],vt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Ft=R(S.internalFormat,vt,Et,S.normalized,S.colorSpace),Ht=S.isVideoTexture!==!0,le=wt.__version===void 0||xt===!0,yt=ut.dataReady,Se=A(S,ot);Re(i.TEXTURE_CUBE_MAP,S);let Qt;if(S.isDepthTexture){if(Ft=v(S.format===Ji,S.type),le)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,ot.width,ot.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,ot.width,ot.height,0,vt,Et,null)}else if(It){Ht&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ft,ot.width,ot.height);for(let Ot=0;Ot<6;Ot++){Qt=F[Ot].mipmaps;for(let ye=0;ye<Qt.length;ye++){let un=Qt[ye];S.format!==Li?vt!==null?Ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,0,0,un.width,un.height,vt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,Ft,un.width,un.height,0,un.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,0,0,un.width,un.height,vt,Et,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,Ft,un.width,un.height,0,vt,Et,un.data)}}}else{if(Qt=S.mipmaps,Ht&&le){Qt.length>0&&Se++;let Ot=Jt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ft,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if($t){Ht?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,vt,Et,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,F[Ot].width,F[Ot].height,0,vt,Et,F[Ot].data);for(let ye=0;ye<Qt.length;ye++){let Nn=Qt[ye].image[Ot].image;Ht?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,0,0,Nn.width,Nn.height,vt,Et,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,Ft,Nn.width,Nn.height,0,vt,Et,Nn.data)}}else{Ht?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,vt,Et,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ft,vt,Et,F[Ot]);for(let ye=0;ye<Qt.length;ye++){let un=Qt[ye];Ht?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,0,0,vt,Et,un.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,Ft,vt,Et,un.image[Ot])}}}L(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),wt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function St(P,S,Z,xt,ut,wt){let Ut=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),rt=R(Z.internalFormat,Ut,at,Z.normalized,Z.colorSpace),It=n.get(S),$t=n.get(Z);if($t.__renderTarget=S,!It.__hasExternalTextures){let F=Math.max(1,S.width>>wt),ot=Math.max(1,S.height>>wt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,wt,rt,F,ot,S.depth,0,Ut,at,null):e.texImage2D(ut,wt,rt,F,ot,0,Ut,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ut,$t.__webglTexture,0,Xt(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ut,$t.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let xt=S.depthTexture,ut=xt&&xt.isDepthTexture?xt.type:null,wt=v(S.stencilBuffer,ut),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(S),wt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(S),wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let xt=S.textures;for(let ut=0;ut<xt.length;ut++){let wt=xt[ut],Ut=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),rt=R(wt.internalFormat,Ut,at,wt.normalized,wt.colorSpace);bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(S),rt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(P,S,Z){let xt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(S.depthTexture);ut.__renderTarget=S;let wt=xt?S.depthTexture.image[0]:S.depthTexture.image;(!ut.__webglTexture||wt.width!==S.width||wt.height!==S.height)&&(wt.width=S.width,wt.height=S.height,S.depthTexture.needsUpdate=!0),xt?Bt(S.depthTexture,0):Tt(S.depthTexture,0);let Ut=ut.__webglTexture,at=Xt(S),rt=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,It=S.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,rt,Ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,It,rt,Ut,0);else if(S.depthTexture.format===Ji)bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,rt,Ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,It,rt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(P){let S=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),xt){let ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,xt.removeEventListener("dispose",ut)};xt.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=xt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let xt=0;xt<6;xt++)jt(S.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?jt(S.__webglFramebuffer[0],P,0):jt(S.__webglFramebuffer,P,0);else if(Z){S.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[xt]),S.__webglDepthbuffer[xt]===void 0)S.__webglDepthbuffer[xt]=i.createRenderbuffer(),ve(S.__webglDepthbuffer[xt],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ve(S.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,S,Z){let xt=n.get(P);S!==void 0&&St(xt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ie(P)}function Ce(P){let S=P.texture,Z=n.get(P),xt=n.get(S);P.addEventListener("dispose",Y),G(P);let ut=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Ut=ut.length>1;if(Ut||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=S.version,a.memory.textures++),wt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let rt=0;rt<S.mipmaps.length;rt++)Z.__webglFramebuffer[at][rt]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let at=0,rt=ut.length;at<rt;at++){let It=n.get(ut[at]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&bt(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let rt=ut[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let It=r.convert(rt.format,rt.colorSpace),$t=r.convert(rt.type),F=R(rt.internalFormat,It,$t,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),ot=Xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),Re(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)St(Z.__webglFramebuffer[at][rt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,rt);else St(Z.__webglFramebuffer[at],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);L(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let at=0,rt=ut.length;at<rt;at++){let It=ut[at],$t=n.get(It),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,$t.__webglTexture),Re(F,It),St(Z.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+at,F,0),L(It)&&w(F)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,xt.__webglTexture),Re(at,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)St(Z.__webglFramebuffer[rt],P,S,i.COLOR_ATTACHMENT0,at,rt);else St(Z.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,at,0);L(S)?w(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ie(P)}function H(P){let S=P.textures;for(let Z=0,xt=S.length;Z<xt;Z++){let ut=S[Z];if(L(ut)&&ut.mipmapsAutoUpdate===!0){let wt=I(P),Ut=n.get(ut).__webglTexture;e.bindTexture(wt,Ut),w(wt),e.unbindTexture()}}}let ke=[];function pe(P){if(P.samples>0){if(bt(P)===!1){let S=P.textures,Z=P.width,xt=P.height,ut=i.COLOR_BUFFER_BIT,wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),at=S.length>1;if(at)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<S.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let $t=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,Z,xt,0,0,Z,xt,ut,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let $t=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Xt(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function on(P){let S=a.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function ae(P,S){let Z=P.colorSpace,xt=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==lo&&Z!==_s&&(ze.getTransfer(Z)===Ye?(xt!==Li||ut!==ei)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",Z)),S}function Jt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=ue,this.resetTextureUnits=mt,this.getTextureUnits=At,this.setTextureUnits=kt,this.setTexture2D=Tt,this.setTexture2DArray=Yt,this.setTexture3D=ne,this.setTextureCube=Bt,this.rebindTextures=Le,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=St,this.useMultisampledRTT=bt,this.dispose=$}function KM(i,t){function e(n,s=_s){let r,a=ze.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===Sa)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Li)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===Bh)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===zh)return i.RG_INTEGER;if(n===Hh)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Jo)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kh||n===Gh||n===Vh||n===Wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xh||n===qh||n===Yh||n===Zh||n===Jh||n===$o||n===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xh||n===qh)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zh)return r.COMPRESSED_R11_EAC;if(n===Jh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===$h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kh||n===Qh||n===jh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===hu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===iu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===su)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===au)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hu)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uu||n===du||n===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uu)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===mu||n===Ko||n===gu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jM=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:QM,fragmentShader:jM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,m=null,p=null,d=null,y=null,E=typeof XRWebGLBinding!="undefined",g=new Nf,_={},T=e.getContextAttributes(),L=null,w=null,I=[],R=[],v=new Mt,A=null,G=null,U=new On;U.viewport=new an;let q=new On;q.viewport=new an;let Y=[U,q],z=new Ch,J=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Tt=I[ct];return Tt===void 0&&(Tt=new la,I[ct]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Tt=I[ct];return Tt===void 0&&(Tt=new la,I[ct]=Tt),Tt.getGripSpace()},this.getHand=function(ct){let Tt=I[ct];return Tt===void 0&&(Tt=new la,I[ct]=Tt),Tt.getHandSpace()};function lt(ct){let Tt=R.indexOf(ct.inputSource);if(Tt===-1)return;let Yt=I[Tt];Yt!==void 0&&(Yt.update(ct.inputSource,ct.frame,h||a),Yt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function tt(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ft);for(let ct=0;ct<I.length;ct++){let Tt=R[ct];Tt!==null&&(R[ct]=null,I[ct].disconnect(Tt))}J=null,$=null,g.reset();for(let ct in _)delete _[ct];if(t.setRenderTarget(L),d=null,p=null,m=null,s=null,w=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),G!==null){let ct=G.camera;ct.fov=G.fov,ct.zoom=G.zoom,ct.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ft),T.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,ne=null,Bt=null;T.depth&&(Bt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=T.stencil?Ji:ki,ne=T.stencil?Mr:Pi);let re={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(re),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new ci(p.textureWidth,p.textureHeight,{format:Li,type:ei,depthTexture:new ms(p.textureWidth,p.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Yt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ci(d.framebufferWidth,d.framebufferHeight,{format:Li,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ft(ct){for(let Tt=0;Tt<ct.removed.length;Tt++){let Yt=ct.removed[Tt],ne=R.indexOf(Yt);ne>=0&&(R[ne]=null,I[ne].disconnect(Yt))}for(let Tt=0;Tt<ct.added.length;Tt++){let Yt=ct.added[Tt],ne=R.indexOf(Yt);if(ne===-1){for(let re=0;re<I.length;re++)if(re>=R.length){R.push(Yt),ne=re;break}else if(R[re]===null){R[re]=Yt,ne=re;break}if(ne===-1)break}let Bt=I[ne];Bt&&Bt.connect(Yt)}}function it(ct,Tt){Tt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Tt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Tt=ct.near,Yt=ct.far;g.texture!==null&&(g.depthNear>0&&(Tt=g.depthNear),g.depthFar>0&&(Yt=g.depthFar)),z.near=q.near=U.near=Tt,z.far=q.far=U.far=Yt,(J!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),J=z.near,$=z.far),z.layers.mask=ct.layers.mask|6,U.layers.mask=z.layers.mask&-5,q.layers.mask=z.layers.mask&-3;let ne=ct.parent,Bt=z.cameras;it(z,ne);for(let re=0;re<Bt.length;re++)it(Bt[re],ne);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&ct.isPerspectiveCamera&&(G={camera:ct,fov:ct.fov,zoom:ct.zoom}),mt(ct,z,ne)};function mt(ct,Tt,Yt){Yt===null?ct.matrix.copy(Tt.matrixWorld):(ct.matrix.copy(Yt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Tt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Tt.projectionMatrix),ct.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=nh*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(ct){c=ct,p!==null&&(p.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(ct){return _[ct]};let At=null;function kt(ct,Tt){if(f=Tt.getViewerPose(h||a),y=Tt,f!==null){let Yt=f.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ne=!1;Yt.length!==z.cameras.length&&(z.cameras.length=0,ne=!0);for(let oe=0;oe<Yt.length;oe++){let Re=Yt[oe],He=null;if(d!==null)He=d.getViewport(Re);else{let Pt=m.getViewSubImage(p,Re);He=Pt.viewport,oe===0&&(t.setRenderTargetTextures(w,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(w))}let gt=Y[oe];gt===void 0&&(gt=new On,gt.layers.enable(oe),gt.viewport=new an,Y[oe]=gt),gt.matrix.fromArray(Re.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Re.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(He.x,He.y,He.width,He.height),oe===0&&(z.matrix.copy(gt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ne===!0&&z.cameras.push(gt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let oe=m.getDepthInformation(Yt[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,s.renderState)}if(Bt&&Bt.includes("camera-access")&&E){t.state.unbindTexture(),m=n.getBinding();for(let oe=0;oe<Yt.length;oe++){let Re=Yt[oe].camera;if(Re){let He=_[Re];He||(He=new So,_[Re]=He);let gt=m.getCameraImage(Re);He.sourceTexture=gt}}}}for(let Yt=0;Yt<I.length;Yt++){let ne=R[Yt],Bt=I[Yt];ne!==null&&Bt!==void 0&&Bt.update(ne,Tt,h||a)}At&&At(ct,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),y=null}let ue=new pg;ue.setAnimationLoop(kt),this.setAnimationLoop=function(ct){At=ct},this.dispose=function(){}}},tS=new We,Eg=new xe;Eg.set(-1,0,0,0,1,0,0,0,1);function eS(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,gf(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,T,L,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),m(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),p(g,_),_.isMeshPhysicalMaterial&&d(g,_,w)):_.isMeshMatcapMaterial?(r(g,_),y(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),E(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?c(g,_,T,L):_.isSpriteMaterial?h(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===kn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===kn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let T=t.get(_),L=T.envMap,w=T.envMapRotation;L&&(g.envMap.value=L,g.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Eg),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,T,L){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*T,g.scale.value=L*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function m(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function p(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,T){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===kn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,_){_.matcap&&(g.matcap.value=_.matcap)}function E(g,_){let T=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nS(i,t,e,n){let s={},r={};function a(T,L){let w=L.program;n.uniformBlockBinding(T,w,s[T.id])}function o(T,L){let w=s[T.id];w===void 0&&(y(T),w=c(T),s[T.id]=w,T.addEventListener("dispose",g));let I=L.program;n.updateUBOMapping(T,I);let R=t.render.frame;r[T.id]!==R&&(h(T),r[T.id]=R)}function c(T){let L=i.createBuffer(),w=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,w,I),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function h(T){let L=s[T.id],w=T.uniforms,I=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let R=0,v=w.length;R<v;R++){let A=w[R];if(Array.isArray(A))for(let G=0,U=A.length;G<U;G++)f(A[G],R,G,I);else f(A,R,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,L,w,I){if(p(T,L,w,I)===!0){let R=T.__offset,v=T.value;if(Array.isArray(v)){let A=0;for(let G=0;G<v.length;G++){let U=v[G],q=E(U,!0);m(U,T.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}function m(T,L,w){typeof T=="number"||typeof T=="boolean"?L[w]=T:T.isMatrix3?(L[w]=T.elements[0],L[w+1]=T.elements[1],L[w+2]=T.elements[2],L[w+3]=0,L[w+4]=T.elements[3],L[w+5]=T.elements[4],L[w+6]=T.elements[5],L[w+7]=0,L[w+8]=T.elements[6],L[w+9]=T.elements[7],L[w+10]=T.elements[8],L[w+11]=0):ArrayBuffer.isView(T)?L.set(T.subarray(0,L.length-w),w):T.toArray(L,w)}function p(T,L,w,I){let R=T.value,v=L+"_"+w;if(Array.isArray(R)){I[v]===void 0&&(I[v]=[]);let A=I[v],G=!1;for(let U=0;U<R.length;U++)d(R[U],A,U)===!0&&(G=!0);return G}return d(R,I,v)}function d(T,L,w){if(L[w]===void 0)return typeof T=="number"||typeof T=="boolean"?L[w]=T:ArrayBuffer.isView(T)?L[w]=T.slice():L[w]=T.clone(),!0;{let I=L[w];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(I.equals(T)===!1)return I.copy(T),!0}}return!1}function y(T){let L=T.uniforms,w=0,I=16;for(let v=0,A=L.length;v<A;v++){let G=Array.isArray(L[v])?L[v]:[L[v]];for(let U=0,q=G.length;U<q;U++){let Y=G[U],z=Array.isArray(Y.value)?Y.value:[Y.value],J=Array.isArray(L[v])||Array.isArray(Y.value),$=w;for(let tt=0,ft=z.length;tt<ft;tt++){let it=z[tt],mt=E(it,J),At=w%I,kt=At%mt.boundary,ue=At+kt;w+=kt,ue!==0&&I-ue<mt.storage&&(w+=I-ue),tt===0&&($=w),w+=mt.storage}let lt=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new lt((w-$)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=$}}let R=w%I;return R>0&&(w+=I-R),T.__size=w,T.__cache={},this}function E(T,L){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",T),L===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(T){let L=T.target;L.removeEventListener("dispose",g),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:_}}var iS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function sS(){return $i===null&&($i=new hr(iS,16,16,ks,Ii),$i.name="DFG_LUT",$i.minFilter=Bn,$i.magFilter=Bn,$i.wrapS=Oi,$i.wrapT=Oi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Eu=class{constructor(t={}){let{canvas:e=Lm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let E=d,g=new Set([Hh,zh,Bh]),_=new Set([ei,Pi,Sa,Mr,Uh,Fh]),T=new Uint32Array(4),L=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,R=null,v=[],A=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,q=!1,Y=null,z=null,J=null,$=null;this._outputColorSpace=En;let lt=0,tt=0,ft=null,it=-1,mt=null,At=new an,kt=new an,ue=null,ct=new ge(0),Tt=0,Yt=e.width,ne=e.height,Bt=1,re=null,en=null,oe=new an(0,0,Yt,ne),Re=new an(0,0,Yt,ne),He=!1,gt=new Ds,Pt=new oh,pt=!1,qt=!1,St=new We,ve=new k,jt=new an,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ce(){return ft===null?Bt:1}let H=n;function ke(b,V){return e.getContext(b,V)}let pe,Xt,bt,on,ae,Jt,P,S,Z,xt,ut,wt,Ut,at,rt,It,$t,F,ot,vt,Et,Ft,Ht;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),H===null){let V="webgl2";if(H=ke(V,b),H===null)throw ke(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(b){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),me("WebGLRenderer: "+b.message),b}function le(){pe=new my(H),pe.init(),Et=new KM(H,pe),Xt=new sy(H,pe,t,Et),bt=new JM(H,pe),Xt.reversedDepthBuffer&&p&&bt.buffers.depth.setReversed(!0),z=H.createFramebuffer(),J=H.createFramebuffer(),$=H.createFramebuffer(),on=new xy(H),ae=new UM,Jt=new $M(H,pe,bt,ae,Xt,Et,on),P=new py(U),S=new __(H),Ft=new ny(H,S),Z=new gy(H,S,on,Ft),xt=new yy(H,Z,S,Ft,on),F=new vy(H,Xt,Jt),rt=new ry(ae),ut=new NM(U,P,pe,Xt,Ft,rt),wt=new eS(U,ae),Ut=new OM,at=new VM(pe),$t=new ey(U,P,bt,xt,y,c),It=new ZM(U,xt,Xt),Ht=new nS(H,on,Xt,bt),ot=new iy(H,pe,on),vt=new _y(H,pe,on),on.programs=ut.programs,U.capabilities=Xt,U.extensions=pe,U.properties=ae,U.renderLists=Ut,U.shadowMap=It,U.state=bt,U.info=on}E!==ei&&(G=new Sy(E,e.width,e.height,o,s,r));let yt=new Uf(U,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Bt},this.setPixelRatio=function(b){b===void 0||b===Bt||(Bt=b,this.setSize(Yt,ne,!1))},this.getSize=function(b){return b.set(Yt,ne)},this.setSize=function(b,V,et=!0){if(yt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=b,ne=V,e.width=Math.floor(b*Bt),e.height=Math.floor(V*Bt),et===!0&&(e.style.width=b+"px",e.style.height=V+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Yt*Bt,ne*Bt).floor()},this.setDrawingBufferSize=function(b,V,et){Yt=b,ne=V,Bt=et,e.width=Math.floor(b*et),e.height=Math.floor(V*et),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(E===ei){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(At)},this.getViewport=function(b){return b.copy(oe)},this.setViewport=function(b,V,et,Q){b.isVector4?oe.set(b.x,b.y,b.z,b.w):oe.set(b,V,et,Q),bt.viewport(At.copy(oe).multiplyScalar(Ce()).round())},this.getScissor=function(b){return b.copy(Re)},this.setScissor=function(b,V,et,Q){b.isVector4?Re.set(b.x,b.y,b.z,b.w):Re.set(b,V,et,Q),bt.scissor(kt.copy(Re).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){bt.setScissorTest(He=b)},this.setOpaqueSort=function(b){re=b},this.setTransparentSort=function(b){en=b},this.getClearColor=function(b){return b.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,et=!0){let Q=0;if(b){let j=!1;if(ft!==null){let Lt=ft.texture.format;j=g.has(Lt)}if(j){let Lt=ft.texture.type,Kt=_.has(Lt),Dt=$t.getClearColor(),Gt=$t.getClearAlpha(),te=Dt.r,de=Dt.g,Ae=Dt.b;Kt?(T[0]=te,T[1]=de,T[2]=Ae,T[3]=Gt,H.clearBufferuiv(H.COLOR,0,T)):(L[0]=te,L[1]=de,L[2]=Ae,L[3]=Gt,H.clearBufferiv(H.COLOR,0,L))}else Q|=H.COLOR_BUFFER_BIT}V&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Y=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),G!==null&&G.dispose(),$t.dispose(),Ut.dispose(),at.dispose(),Jt.dispose(),ae.dispose(),P.dispose(),xt.dispose(),Z.dispose(),Ft.dispose(),Ht.dispose(),ut.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Qi),yt.removeEventListener("sessionend",ji),xs.stop()};function Se(b){b.preventDefault(),uo("WebGLRenderer: Context Lost."),q=!0}function Qt(){uo("WebGLRenderer: Context Restored."),q=!1;let b=on.autoReset,V=It.enabled,et=It.autoUpdate,Q=It.needsUpdate,j=It.type;le(),on.autoReset=b,It.enabled=V,It.autoUpdate=et,It.needsUpdate=Q,It.type=j}function Ot(b){me("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){let V=b.target;V.removeEventListener("dispose",ye),un(V)}function un(b){Nn(b),ae.remove(b)}function Nn(b){let V=ae.get(b).programs;V!==void 0&&(V.forEach(function(et){ut.releaseProgram(et)}),(b.isShaderMaterial||b.isNodeMaterial)&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,et,Q,j,Lt){V===null&&(V=ie);let Kt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Dt=il(b,V,et,Q,j);bt.setMaterial(Q,Kt);let Gt=et.index,te=1;if(Q.wireframe===!0){if(Gt=Z.getWireframeAttribute(et),Gt===void 0)return;te=2}let de=et.drawRange,Ae=et.attributes.position,Vt=de.start*te,be=(de.start+de.count)*te;Lt!==null&&(Vt=Math.max(Vt,Lt.start*te),be=Math.min(be,(Lt.start+Lt.count)*te)),Gt!==null?(Vt=Math.max(Vt,0),be=Math.min(be,Gt.count)):Ae!=null&&(Vt=Math.max(Vt,0),be=Math.min(be,Ae.count));let dn=be-Vt;if(dn<0||dn===1/0)return;Ft.setup(j,Q,Dt,et,Gt);let Xe,qe=ot;if(Gt!==null&&(Xe=S.get(Gt),qe=vt,qe.setIndex(Xe)),j.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*Ce()),qe.setMode(H.LINES)):qe.setMode(H.TRIANGLES);else if(j.isLine){let Sn=Q.linewidth;Sn===void 0&&(Sn=1),bt.setLineWidth(Sn*Ce()),j.isLineSegments?qe.setMode(H.LINES):j.isLineLoop?qe.setMode(H.LINE_LOOP):qe.setMode(H.LINE_STRIP)}else j.isPoints?qe.setMode(H.POINTS):j.isSprite&&qe.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))qe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Sn=j._multiDrawStarts,Zt=j._multiDrawCounts,Rn=j._multiDrawCount,Ee=Gt?S.get(Gt).bytesPerElement:1,Qn=ae.get(Q).currentProgram.getUniforms();for(let bn=0;bn<Rn;bn++)Qn.setValue(H,"_gl_DrawID",bn),qe.render(Sn[bn]/Ee,Zt[bn])}else if(j.isInstancedMesh)qe.renderInstances(Vt,dn,j.count);else if(et.isInstancedBufferGeometry){let Sn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Zt=Math.min(et.instanceCount,Sn);qe.renderInstances(Vt,dn,Zt)}else qe.render(Vt,dn)};function nl(b,V,et,Q){Y!==null&&b.isNodeMaterial&&Y.setObject(Q,b),pt===!0&&rt.setState(b,et,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,es(b,V,Q),b.side=zs,b.needsUpdate=!0,es(b,V,Q),b.side=mn):es(b,V,Q)}this.compile=function(b,V,et=null){et===null&&(et=b),Y!==null&&Y.renderStart(b,V,et),R=at.get(et),R.init(V),A.push(R),et.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),b!==et&&b.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),qt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,qt),pt===!0&&rt.setGlobalState(this.clippingPlanes,V),Y!==null&&It.render(R.state.shadowsArray,et,V);let Q=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Lt=j.material;if(Lt)if(Array.isArray(Lt))for(let Kt=0;Kt<Lt.length;Kt++){let Dt=Lt[Kt];nl(Dt,et,V,j),Q.add(Dt)}else nl(Lt,et,V,j),Q.add(Lt)}),R=A.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(b,V,et=null){let Q=this.compile(b,V,et);return new Promise(j=>{function Lt(){if(Q.forEach(function(Kt){let Gt=ae.get(Kt).currentProgram;(Gt===void 0||Gt.isReady())&&Q.delete(Kt)}),Q.size===0){j(b);return}setTimeout(Lt,10)}pe.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let br=null;function Er(b){br&&br(b)}function Qi(){xs.stop()}function ji(){xs.start()}let xs=new pg;xs.setAnimationLoop(Er),typeof self!="undefined"&&xs.setContext(self),this.setAnimationLoop=function(b){br=b,yt.setAnimationLoop(b),b===null?xs.stop():xs.start()},yt.addEventListener("sessionstart",Qi),yt.addEventListener("sessionend",ji),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Y!==null&&Y.renderStart(b,V);let et=yt.enabled===!0&&yt.isPresenting===!0,Q=G!==null&&(ft===null||et)&&G.begin(U,ft);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(V),V=yt.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,V,ft),R=at.get(b,A.length),R.init(V),R.state.textureUnits=Jt.getTextureUnits(),A.push(R),St.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Pt.setFromArrayCamera(V):gt.setFromProjectionMatrix(St,vi,V.reversedDepth),qt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,qt),I=Ut.get(b,v.length),I.init(),v.push(I),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Kt=U.xr.getDepthSensingMesh();Kt!==null&&Ta(Kt,V,-1/0,U.sortObjects)}Ta(b,V,0,U.sortObjects),I.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),U.sortObjects===!0&&I.sort(re,en),Le=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Le&&$t.addToRenderList(I,b),this.info.autoReset===!0&&this.info.reset(),pt===!0&&rt.beginShadows();let j=R.state.shadowsArray;if(It.render(j,b,V),pt===!0&&rt.endShadows(),(Q&&G.hasRenderPass())===!1){let Kt=I.opaque,Dt=I.transmissive;if(R.setupLights(),V.isArrayCamera){let Gt=V.cameras;if(Dt.length>0)for(let te=0,de=Gt.length;te<de;te++){let Ae=Gt[te];Aa(Kt,Dt,b,Ae)}Le&&$t.render(b);for(let te=0,de=Gt.length;te<de;te++){let Ae=Gt[te];ts(I,b,Ae,Ae.viewport)}}else Dt.length>0&&Aa(Kt,Dt,b,V),Le&&$t.render(b),ts(I,b,V)}ft!==null&&tt===0&&(Jt.updateMultisampleRenderTarget(ft),Jt.updateRenderTargetMipmap(ft)),Q&&G.end(U),b.isScene===!0&&b.onAfterRender(U,b,V),Ft.resetDefaultState(),it=-1,mt=null,A.pop(),A.length>0?(R=A[A.length-1],Jt.setTextureUnits(R.state.textureUnits),pt===!0&&rt.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?I=v[v.length-1]:I=null,Y!==null&&Y.renderEnd()};function Ta(b,V,et,Q){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)et=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)R.pushLight(b),b.castShadow&&R.pushShadow(b);else if(b.isSprite){let Kt=V.isArrayCamera?Pt:gt;if(!b.frustumCulled||b.intersectsFrustum(Kt)){Q&&jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);let Dt=xt.update(b),Gt=b.material;Gt.visible&&I.push(b,Dt,Gt,et,jt.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){let Kt=V.isArrayCamera?Pt:gt;if(!b.frustumCulled||b.intersectsFrustum(Kt)){let Dt=xt.update(b),Gt=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),jt.copy(b.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),jt.copy(Dt.boundingSphere.center)),jt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(Gt)){let te=Dt.groups;for(let de=0,Ae=te.length;de<Ae;de++){let Vt=te[de],be=Gt[Vt.materialIndex];be&&be.visible&&I.push(b,Dt,be,et,jt.z,Vt,V)}}else Gt.visible&&I.push(b,Dt,Gt,et,jt.z,null,V)}}}let Lt=b.children;for(let Kt=0,Dt=Lt.length;Kt<Dt;Kt++)Ta(Lt[Kt],V,et,Q)}function ts(b,V,et,Q){let{opaque:j,transmissive:Lt,transparent:Kt}=b;R.setupLightsView(et),pt===!0&&rt.setGlobalState(U.clippingPlanes,et),Q&&bt.viewport(At.copy(Q)),j.length>0&&Ra(j,V,et),Lt.length>0&&Ra(Lt,V,et),Kt.length>0&&Ra(Kt,V,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Aa(b,V,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){let Vt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new ci(1,1,{generateMipmaps:!0,type:Vt?Ii:ei,minFilter:yr,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Lt=R.state.transmissionRenderTarget[Q.id],Kt=Q.viewport||At;Lt.setSize(Kt.z*U.transmissionResolutionScale,Kt.w*U.transmissionResolutionScale);let Dt=U.getRenderTarget(),Gt=U.getActiveCubeFace(),te=U.getActiveMipmapLevel();U.setRenderTarget(Lt),U.getClearColor(ct),Tt=U.getClearAlpha(),Tt<1&&U.setClearColor(16777215,.5),U.clear(),Le&&$t.render(et);let de=U.toneMapping;U.toneMapping=Zi;let Ae=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),pt===!0&&rt.setGlobalState(U.clippingPlanes,Q),Ra(b,et,Q),Jt.updateMultisampleRenderTarget(Lt),Jt.updateRenderTargetMipmap(Lt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let be=0,dn=V.length;be<dn;be++){let Xe=V[be],{object:qe,geometry:Sn,material:Zt,group:Rn}=Xe;if(Zt.side===mn&&qe.layers.test(Q.layers)){let Ee=Zt.side;Zt.side=kn,Zt.needsUpdate=!0,Au(qe,et,Q,Sn,Zt,Rn),Zt.side=Ee,Zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Jt.updateMultisampleRenderTarget(Lt),Jt.updateRenderTargetMipmap(Lt))}U.setRenderTarget(Dt,Gt,te),U.setClearColor(ct,Tt),Ae!==void 0&&(Q.viewport=Ae),U.toneMapping=de}function Ra(b,V,et){let Q=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Lt=b.length;j<Lt;j++){let Kt=b[j],{object:Dt,geometry:Gt,group:te}=Kt,de=Kt.material;de.allowOverride===!0&&Q!==null&&(de=Q),Dt.layers.test(et.layers)&&Au(Dt,V,et,Gt,de,te)}}function Au(b,V,et,Q,j,Lt){Y!==null&&j.isNodeMaterial&&Y.setObject(b,j),b.onBeforeRender(U,V,et,Q,j,Lt),b.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(U,V,et,Q,b,Lt),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=kn,j.needsUpdate=!0,U.renderBufferDirect(et,V,Q,j,b,Lt),j.side=zs,j.needsUpdate=!0,U.renderBufferDirect(et,V,Q,j,b,Lt),j.side=mn):U.renderBufferDirect(et,V,Q,j,b,Lt),b.onAfterRender(U,V,et,Q,j,Lt)}function wr(b){let V=0;for(let et of b)et.texture!==null&&V++;return V}function es(b,V,et){V.isScene!==!0&&(V=ie);let Q=ae.get(b),j=R.state.lights,Lt=R.state.shadowsArray,Kt=j.state.version,Dt=ut.getParameters(b,j.state,Lt,V,et,R.state.lightProbeGridArray),Gt=ut.getProgramCacheKey(Dt),te=Q.programs;Q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let de=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Q.envMap=P.get(b.envMap||Q.environment,de),Q.envMapRotation=Q.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,te===void 0&&(b.addEventListener("dispose",ye),te=new Map,Q.programs=te,Q.programVariants=new Map);let Ae=te.get(Gt);if(Ae!==void 0){if(Q.currentProgram===Ae&&Q.lightsStateVersion===Kt)return Ca(b,Dt),Ae}else Dt.uniforms=ut.getUniforms(b),Y!==null&&b.isNodeMaterial&&Y.build(b,et,Dt),b.onBeforeCompile(Dt,U),Ae=ut.acquireProgram(Dt,Gt),te.set(Gt,Ae),Q.uniforms=Dt.uniforms;let Vt=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=rt.uniform),Ca(b,Dt),Q.needsLights=rl(b),Q.lightsStateVersion=Kt,Q.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.sunLights.value=j.state.sun,Vt.sunLightShadows.value=j.state.sunShadow,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.sunShadowMatrix.value=j.state.sunShadowMatrix,Vt.sunShadowCascade.value=j.state.sunShadowCascade,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=wr(R.state.lightProbeGridArray),Q.currentProgram=Ae,Q.uniformsList=null,Ae}function Vs(b,V,et,Q,j){let Lt=ae.get(b),Kt=Lt.currentProgram.id+","+Q+","+j,Dt=Lt.programVariants.get(Kt);return Dt===void 0?(Dt=es(b,V,et),Lt.programVariants.set(Kt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=j),Dt}function Ws(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=ba.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Ca(b,V){let et=ae.get(b);et.outputColorSpace=V.outputColorSpace,et.batching=V.batching,et.batchingColor=V.batchingColor,et.instancing=V.instancing,et.instancingColor=V.instancingColor,et.instancingMorph=V.instancingMorph,et.skinning=V.skinning,et.morphTargets=V.morphTargets,et.morphNormals=V.morphNormals,et.morphColors=V.morphColors,et.morphTargetsCount=V.morphTargetsCount,et.numClippingPlanes=V.numClippingPlanes,et.numIntersection=V.numClipIntersection,et.vertexAlphas=V.vertexAlphas,et.vertexTangents=V.vertexTangents,et.toneMapping=V.toneMapping}function il(b,V,et,Q,j){V.isScene!==!0&&(V=ie),Jt.resetTextureUnits();let Lt=V.fog,Kt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Dt=ft===null?U.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ze.workingColorSpace,Gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,te=P.get(Q.envMap||Kt,Gt),de=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Ae=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!et.morphAttributes.position,be=!!et.morphAttributes.normal,dn=!!et.morphAttributes.color,Xe=Zi;Q.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Xe=U.toneMapping);let qe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Sn=qe!==void 0?qe.length:0,Zt=ae.get(Q),Rn=R.state.lights;if(pt===!0&&(qt===!0||b!==mt)){let $e=b===mt&&Q.id===it;rt.setState(Q,b,$e)}let Ee=!1,Qn=!1;Q.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Rn.state.version||j.isBatchedMesh&&Zt.batching===!1||!j.isBatchedMesh&&Zt.batching===!0||j.isBatchedMesh&&Zt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Zt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Zt.instancing===!1||!j.isInstancedMesh&&Zt.instancing===!0||j.isSkinnedMesh&&Zt.skinning===!1||!j.isSkinnedMesh&&Zt.skinning===!0||j.isInstancedMesh&&Zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Zt.instancingMorph===!1&&j.morphTexture!==null||Zt.envMap!==te||Q.fog===!0&&Zt.fog!==Lt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==rt.numPlanes||Zt.numIntersection!==rt.numIntersection)||Zt.vertexAlphas!==de||Zt.vertexTangents!==Ae||Zt.morphTargets!==Vt||Zt.morphNormals!==be||Zt.morphColors!==dn||Zt.morphTargetsCount!==Sn||Zt.numLightProbeGrids!==wr(R.state.lightProbeGridArray)?Ee=!0:(Zt.outputColorSpace!==Dt||Zt.toneMapping!==Xe)&&(Qn=!0):(Ee=!0,Zt.__version=Q.version);let bn=Zt.currentProgram;(Ee===!0||Qn===!0)&&(bn=Qn===!0?Vs(Q,V,j,Dt,Xe):es(Q,V,j),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,bn,Zt));let Xs=!1,Ei=!1,Di=!1,Oe=bn.getUniforms(),Be=Zt.uniforms;if(bt.useProgram(bn.program)&&(Xs=!0,Ei=!0,Di=!0),Q.id!==it&&(it=Q.id,Ei=!0),Xs||mt!==b){bt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Oe.setValue(H,"projectionMatrix",b.projectionMatrix),Oe.setValue(H,"viewMatrix",b.matrixWorldInverse);let Pe=Oe.map.cameraPosition;Pe!==void 0&&Pe.setValue(H,ve.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&Oe.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Oe.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),mt!==b&&(mt=b,Ei=!0,Di=!0)}if(Zt.needsLights&&(Rn.state.sunShadowMap.length>0&&Oe.setValue(H,"sunShadowMap",Rn.state.sunShadowMap,Jt),Rn.state.directionalShadowMap.length>0&&Oe.setValue(H,"directionalShadowMap",Rn.state.directionalShadowMap,Jt),Rn.state.spotShadowMap.length>0&&Oe.setValue(H,"spotShadowMap",Rn.state.spotShadowMap,Jt),Rn.state.pointShadowMap.length>0&&Oe.setValue(H,"pointShadowMap",Rn.state.pointShadowMap,Jt)),j.isSkinnedMesh){Oe.setOptional(H,j,"bindMatrix"),Oe.setOptional(H,j,"bindMatrixInverse");let $e=j.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Oe.setValue(H,"boneTexture",$e.boneTexture,Jt))}j.isBatchedMesh&&(Oe.setOptional(H,j,"batchingTexture"),Oe.setValue(H,"batchingTexture",j._matricesTexture,Jt),Oe.setOptional(H,j,"batchingIdTexture"),Oe.setValue(H,"batchingIdTexture",j._indirectTexture,Jt),Oe.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Oe.setValue(H,"batchingColorTexture",j._colorsTexture,Jt));let $n=et.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&F.update(j,et,bn),(Ei||Zt.receiveShadow!==j.receiveShadow)&&(Zt.receiveShadow=j.receiveShadow,Oe.setValue(H,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Be.envMapIntensity.value=V.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=sS()),Ei){if(Oe.setValue(H,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&sl(Be,Di),Lt&&Q.fog===!0&&wt.refreshFogUniforms(Be,Lt),wt.refreshMaterialUniforms(Be,Q,Bt,ne,R.state.transmissionRenderTarget[b.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let $e=w,Pe=0;for(let Un of R.state.lightProbeGridArray)Un.texture!==null&&($e.textures[Pe]=Un.texture,$e.min[Pe]=Un.boundingBox.min,$e.max[Pe]=Un.boundingBox.max,$e.resolution[Pe]=Un.resolution,$e.intensity[Pe]=Un.intensity,Pe++);for(let Un in $e)$e[Un].length=Pe;Be.probesSH.value=$e.textures,Be.probesMin.value=$e.min,Be.probesMax.value=$e.max,Be.probesResolution.value=$e.resolution,Be.probesIntensity.value=$e.intensity}ba.upload(H,Ws(Zt),Be,Jt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ba.upload(H,Ws(Zt),Be,Jt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Oe.setValue(H,"center",j.center),Oe.setValue(H,"modelViewMatrix",j.modelViewMatrix),Oe.setValue(H,"normalMatrix",j.normalMatrix),Oe.setValue(H,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){let $e=Q.uniformsGroups;for(let Pe=0,Un=$e.length;Pe<Un;Pe++){let qs=$e[Pe];Ht.update(qs,bn),Ht.bind(qs,bn)}}return bn}function sl(b,V){b.ambientLightColor.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function rl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(b,V,et){let Q=ae.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ae.get(b.texture).__webglTexture=V,ae.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let et=ae.get(b);et.__webglFramebuffer=V,et.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,et=0){ft=b,lt=V,tt=et;let Q=null,j=!1,Lt=!1;if(b){let Dt=ae.get(b);if(Dt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(H.FRAMEBUFFER,Dt.__webglFramebuffer),At.copy(b.viewport),kt.copy(b.scissor),ue=b.scissorTest,bt.viewport(At),bt.scissor(kt),bt.setScissorTest(ue),it=-1;return}else if(Dt.__webglFramebuffer===void 0)Jt.setupRenderTarget(b);else if(Dt.__hasExternalTextures)Jt.rebindTextures(b,ae.get(b.texture).__webglTexture,ae.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let de=b.depthTexture;if(Dt.__boundDepthTexture!==de){if(de!==null&&ae.has(de)&&(b.width!==de.image.width||b.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(b)}}let Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Lt=!0);let te=ae.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(te[V])?Q=te[V][et]:Q=te[V],j=!0):b.samples>0&&Jt.useMultisampledRTT(b)===!1?Q=ae.get(b).__webglMultisampledFramebuffer:Array.isArray(te)?Q=te[et]:Q=te,At.copy(b.viewport),kt.copy(b.scissor),ue=b.scissorTest}else At.copy(oe).multiplyScalar(Bt).round(),kt.copy(Re).multiplyScalar(Bt).round(),ue=He;if(et!==0&&(Q=z),bt.bindFramebuffer(H.FRAMEBUFFER,Q)&&bt.drawBuffers(b,Q),bt.viewport(At),bt.scissor(kt),bt.setScissorTest(ue),j){let Dt=ae.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,et)}else if(Lt){let Dt=V;for(let Gt=0;Gt<b.textures.length;Gt++){let te=ae.get(b.textures[Gt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Gt,te.__webglTexture,et,Dt)}}else if(b!==null&&et!==0){let Dt=ae.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,et)}it=-1};function al(b){let V=ae.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Xt.textureFormatReadable(b.format),V.__typeReadable=Xt.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,et,Q,j,Lt,Kt,Dt=0){if(!(b&&b.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Kt!==void 0&&(Gt=Gt[Kt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){let te=bt.getBoundFramebuffer(H.READ_FRAMEBUFFER);bt.bindFramebuffer(H.READ_FRAMEBUFFER,Gt);try{let de=b.textures[Dt],Ae=de.format,Vt=de.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let be=al(de);if(be.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Q&&et>=0&&et<=b.height-j&&H.readPixels(V,et,Q,j,Et.convert(Ae),Et.convert(Vt),Lt)}finally{bt.bindFramebuffer(H.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(b,V,et,Q,j,Lt,Kt,Dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Kt!==void 0&&(Gt=Gt[Kt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(V>=0&&V<=b.width-Q&&et>=0&&et<=b.height-j){let te=bt.getBoundFramebuffer(H.READ_FRAMEBUFFER);bt.bindFramebuffer(H.READ_FRAMEBUFFER,Gt);let de=b.textures[Dt],Ae=de.format,Vt=de.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let be=al(de);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dn),H.bufferData(H.PIXEL_PACK_BUFFER,Lt.byteLength,H.STREAM_READ),H.readPixels(V,et,Q,j,Et.convert(Ae),Et.convert(Vt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(H.READ_FRAMEBUFFER,te);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Nm(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Lt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dn),H.deleteSync(Xe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,et=0){let Q=Math.pow(2,-et),j=Math.floor(b.image.width*Q),Lt=Math.floor(b.image.height*Q),Kt=V!==null?V.x:0,Dt=V!==null?V.y:0;Jt.setTexture2D(b,0),bt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Kt,Dt,j,Lt),bt.unbindTexture()},this.copyTextureToTexture=function(b,V,et=null,Q=null,j=0,Lt=0){let Kt,Dt,Gt,te,de,Ae,Vt,be,dn,Xe=b.isCompressedTexture?b.mipmaps[Lt]:b.image;if(et!==null)Kt=et.max.x-et.min.x,Dt=et.max.y-et.min.y,Gt=et.isBox3?et.max.z-et.min.z:1,te=et.min.x,de=et.min.y,Ae=et.isBox3?et.min.z:0;else{let Oe=Math.pow(2,-j);Kt=Math.floor(b.width*Oe),Dt=Math.floor(b.height*Oe),b.isDataArrayTexture?Gt=Xe.depth:b.isData3DTexture?Gt=Math.floor(Xe.depth*Oe):Gt=1,te=0,de=0,Ae=0}Q!==null?(Vt=Q.x,be=Q.y,dn=Q.z):(Vt=0,be=0,dn=0);let qe=Et.convert(V.format),Sn=Et.convert(V.type),Zt;V.isData3DTexture?(Jt.setTexture3D(V,0),Zt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Jt.setTexture2DArray(V,0),Zt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(V,0),Zt=H.TEXTURE_2D),bt.activeTexture(H.TEXTURE0),bt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),bt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),bt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Rn=bt.getParameter(H.UNPACK_ROW_LENGTH),Ee=bt.getParameter(H.UNPACK_IMAGE_HEIGHT),Qn=bt.getParameter(H.UNPACK_SKIP_PIXELS),bn=bt.getParameter(H.UNPACK_SKIP_ROWS),Xs=bt.getParameter(H.UNPACK_SKIP_IMAGES);bt.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),bt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),bt.pixelStorei(H.UNPACK_SKIP_PIXELS,te),bt.pixelStorei(H.UNPACK_SKIP_ROWS,de),bt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ae);let Ei=b.isDataArrayTexture||b.isData3DTexture,Di=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let Oe=ae.get(b),Be=ae.get(V),$n=ae.get(Oe.__renderTarget),$e=ae.get(Be.__renderTarget);bt.bindFramebuffer(H.READ_FRAMEBUFFER,$n.__webglFramebuffer),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Pe=0;Pe<Gt;Pe++)Ei&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ae.get(b).__webglTexture,j,Ae+Pe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ae.get(V).__webglTexture,Lt,dn+Pe)),H.blitFramebuffer(te,de,te+Kt,de+Dt,Vt,be,Vt+Kt,be+Dt,H.DEPTH_BUFFER_BIT,H.NEAREST);bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||ae.has(b)){let Oe=ae.get(b),Be=ae.get(V);bt.bindFramebuffer(H.READ_FRAMEBUFFER,J),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let $n=0;$n<Gt;$n++)Ei?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,j,Ae+$n):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Oe.__webglTexture,j),Di?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.__webglTexture,Lt,dn+$n):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,Lt),j!==0?H.blitFramebuffer(te,de,te+Kt,de+Dt,Vt,be,Vt+Kt,be+Dt,H.COLOR_BUFFER_BIT,H.NEAREST):Di?H.copyTexSubImage3D(Zt,Lt,Vt,be,dn+$n,te,de,Kt,Dt):H.copyTexSubImage2D(Zt,Lt,Vt,be,te,de,Kt,Dt);bt.bindFramebuffer(H.READ_FRAMEBUFFER,null),bt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Di?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Zt,Lt,Vt,be,dn,Kt,Dt,Gt,qe,Sn,Xe.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Zt,Lt,Vt,be,dn,Xe.width,Xe.height,Gt,qe,Xe.data):H.texSubImage3D(Zt,Lt,Vt,be,dn,Kt,Dt,Gt,qe,Sn,Xe):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Lt,Vt,be,Kt,Dt,qe,Sn,Xe.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Lt,Vt,be,Xe.width,Xe.height,qe,Xe.data):H.texSubImage2D(H.TEXTURE_2D,Lt,Vt,be,Kt,Dt,qe,Sn,Xe);bt.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),bt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),bt.pixelStorei(H.UNPACK_SKIP_PIXELS,Qn),bt.pixelStorei(H.UNPACK_SKIP_ROWS,bn),bt.pixelStorei(H.UNPACK_SKIP_IMAGES,Xs),Lt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Zt),bt.unbindTexture()},this.initRenderTarget=function(b){ae.get(b).__webglFramebuffer===void 0&&Jt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Jt.setTextureCube(b,0):b.isData3DTexture?Jt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Jt.setTexture2DArray(b,0):Jt.setTexture2D(b,0),bt.unbindTexture()},this.resetState=function(){lt=0,tt=0,ft=null,bt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};window.__pack.then(i=>Promise.all([...Object.values(i).map(t=>(t.el=new Image,t.el.src=t.src,t.el.decode().then(()=>{t.src=0})))]).then(()=>{let{PI:t,sin:e,cos:n,min:s,max:r,abs:a}=Math,o=(l,u=0,x=1)=>s(x,r(u,l)),c=(l,u,x)=>l+(u-l)*x,h=(l,u,x)=>o((l-u)/(x-u)),f=l=>l*l*(3-2*l),m=l=>{if(l<=0)return 0;if(l>=1)return 1;let u=1.5;return 1+(u+1)*(l-1)**3+u*(l-1)**2},p=7,d=()=>(p=p*16807%2147483647,p/2147483647),y=window.__B.INFO,E=window.__B.who,g=E||"to you, my friend",_=(()=>{let l=new URLSearchParams(location.search).get("hq");return l?l==="0":/Android|iPhone|iPad|Mobile|HarmonyOS/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&s(screen.width,screen.height)<900})(),T=_?class extends Do{constructor(l={}){let{roughness:u,metalness:x,bumpMap:M,bumpScale:C,...D}=l;super(D)}}:Lo;{let l=cn.prototype.updateMatrixWorld;cn.prototype.updateMatrixWorld=function(u){(this.visible||u===!0&&!this.parent)&&l.call(this,u)}}let L=new Eu({antialias:!0,powerPreference:"high-performance"});L.setPixelRatio(s(_?1.5:2,devicePixelRatio||1)),L.shadowMap.enabled=!0,L.shadowMap.type=_?_r:Ih,L.toneMapping=Vo,document.getElementById("gl").appendChild(L.domElement);let w=new go,I=new On(60,1,.1,260);function R(){let l=document.createElement("canvas");l.width=l.height=512;let u=l.getContext("2d"),x=u.createImageData(512,512);for(let C=0;C<x.data.length;C+=4){let D=226+d()*24;x.data[C]=x.data[C+1]=x.data[C+2]=D,x.data[C+3]=255}u.putImageData(x,0,0),u.lineWidth=.8;for(let C=0;C<900;C++){let D=d()*512,N=d()*512,O=d()*7,B=6+d()*20;u.strokeStyle=d()>.5?"rgba(255,255,255,.55)":"rgba(120,120,120,.16)",u.beginPath(),u.moveTo(D,N),u.quadraticCurveTo(D+n(O)*B*.5+3,N+e(O)*B*.5,D+n(O)*B,N+e(O)*B),u.stroke()}let M=new hi(l);return M.wrapS=M.wrapT=Hi,M.repeat.set(.32,.32),M.anisotropy=4,M}let v=R(),A={},G=(l,u={})=>{let x=l+JSON.stringify(u);return A[x]||(A[x]=new T({color:l,map:v,bumpMap:v,bumpScale:1.6,roughness:.95,...u}))},U=l=>"#"+new ge(l).lerp(new ge("#fffaf0"),.42).getHexString(),q=l=>[G(l),G(U(l))],Y=l=>{let u=new bi;return l.forEach(([x,M],C)=>C?u.lineTo(x,M):u.moveTo(x,M)),u.closePath(),u};function z(l,u,x=.07){let M=new he(new mr(l,{depth:x,bevelEnabled:!1,curveSegments:20}),q(u));return M.castShadow=M.receiveShadow=!0,M}function J(l,u,x,M){let C=new he(new qi(l,u,x),G(M));return C.castShadow=C.receiveShadow=!0,C}let $=(l,u,x=0,M=0)=>new bi().absellipse(x,M,l,u,0,t*2),lt=(l,u,x)=>Y(Array.from({length:l*2},(M,C)=>{let D=t/2+C*t/l,N=C%2?x:u;return[n(D)*N,e(D)*N]}));function tt(){let l=document.createElement("canvas");l.width=l.height=64;let u=l.getContext("2d"),x=u.createRadialGradient(32,32,0,32,32,32);return x.addColorStop(0,"#fff"),x.addColorStop(.3,"#fffffff5"),x.addColorStop(.46,"#ffffff66"),x.addColorStop(.7,"#ffffff1c"),x.addColorStop(1,"#ffffff00"),u.fillStyle=x,u.fillRect(0,0,64,64),new hi(l)}let ft=tt(),it=[],mt=[];function At(l){l.updateMatrix();let u=new Me;u.add(l),u.updateMatrixWorld(!0);let x=new Map,M=[],C=new k,D=new xe;u.traverse(O=>{if(!O.isMesh){(O.isSprite||O.isLine)&&M.push(O);return}let B=O.geometry.index?O.geometry.toNonIndexed():O.geometry,W=B.attributes.position,ht=B.attributes.normal,X=B.attributes.uv,st=Array.isArray(O.material)?O.material:[O.material],_t=Array.isArray(O.material)?B.groups:[{start:0,count:W.count,materialIndex:0}],dt=O.matrixWorld.determinant()<0;D.getNormalMatrix(O.matrixWorld);for(let Nt of _t){let zt=st[Nt.materialIndex],ce=zt.uuid+O.castShadow;x.has(ce)||x.set(ce,{mt:zt,cs:O.castShadow,rs:O.receiveShadow,p:[],n:[],u:[]});let fe=x.get(ce);for(let we=Nt.start;we<Nt.start+Nt.count;we+=3)for(let Fe of dt?[we,we+2,we+1]:[we,we+1,we+2])C.fromBufferAttribute(W,Fe).applyMatrix4(O.matrixWorld),fe.p.push(C.x,C.y,C.z),C.fromBufferAttribute(ht,Fe).applyMatrix3(D).normalize(),fe.n.push(C.x,C.y,C.z),fe.u.push(X?X.getX(Fe):0,X?X.getY(Fe):0)}});let N=new Me;for(let O of x.values()){let B=new tn;B.setAttribute("position",new Te(O.p,3)),B.setAttribute("normal",new Te(O.n,3)),B.setAttribute("uv",new Te(O.u,2));let W=new he(B,O.mt);W.castShadow=O.cs,W.receiveShadow=O.rs,N.add(W)}for(let O of M)O.matrixWorld.decompose(O.position,O.quaternion,O.scale),N.add(O);return N}function kt(l,u,x,M,C,D="rise",N=0,O=1){l=At(l);let B=new Me;B.position.set(u,x,M),B.rotation.y=N;let W=new Me;return W.add(l),B.add(W),w.add(B),it.push({g:B,h:W,at:C,kind:D,dur:O,y:x}),B}let ue=0,ct=null,Tt=(()=>{let l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d"),x=u.createRadialGradient(128,128,0,128,128,128);return x.addColorStop(0,"#ffffff66"),x.addColorStop(.38,"#ffffff55"),x.addColorStop(.55,"#ffffff22"),x.addColorStop(1,"#ffffff00"),u.fillStyle=x,u.fillRect(0,0,256,256),new hi(l)})(),Yt=[new T({color:"#edc878",map:v,emissive:"#ffc766",emissiveIntensity:0,roughness:.8}),G("#fff0cc")],ne=(l,u,x,M)=>{let C=new Us;return C.moveTo(l,u),C.lineTo(l,u+M),C.lineTo(l+x,u+M),C.lineTo(l+x,u),C.closePath(),C},Bt=(l,u,x,M)=>{let C=new Us;return C.moveTo(l,u),C.lineTo(l,u+M-x/2),C.absarc(l+x/2,u+M-x/2,x/2,t,0,!0),C.lineTo(l+x,u),C.closePath(),C};function re(){let l=new Hn({color:"#2a2f3d"});return mt.push({m:l,at:ue+.75}),l}function en({w:l=1.5,h:u=1.15,r:x=.8,d:M=1.4,wall:C="#a8443c",roof:D="#5c3a38",tower:N,chimney:O=!0,door:B="#5a3426",floors:W=1}){let ht=new Me,X=re(),st=.06,_t="#f7f1e4",dt=()=>Y([[-l/2,0],[l/2,0],[l/2,u],[0,u+x],[-l/2,u]]),Nt=dt(),zt=l*.2,ce=u*(W>1?.2:.32),fe=W>1?[u*.2,u*.62]:[u*.42],we=fe.flatMap(Qe=>[[-l*.36,Qe],[l*.16,Qe]]);W>1&&we.push([-zt/2,u*.62]),we.forEach(([Qe,K])=>Nt.holes.push(ne(Qe,K,zt,ce))),Nt.holes.push(Bt(-l*.09,u+x*.12,l*.18,x*.42));let Fe=z(Nt,C,st);Fe.position.z=M/2-st,ht.add(Fe);let Ke=z(dt(),C,st);Ke.position.z=-M/2,ht.add(Ke),we.forEach(([Qe,K])=>{for(let[nt,Rt,ee,Ct]of[[zt+.08,.045,zt/2,0],[zt+.08,.04,zt/2,ce],[.03,ce,zt/2,ce/2],[zt,.03,zt/2,ce/2]]){let se=J(nt,Rt,.035,_t);se.position.set(Qe+ee,K+Ct,M/2+.01),ht.add(se)}});let gn=z((()=>{let Qe=new bi;return Qe.moveTo(-l*.1,0),Qe.lineTo(-l*.1,s(u,1.2)*.4),Qe.absarc(0,u*.4,l*.1,t,0,!0),Qe.lineTo(l*.1,0),Qe})(),B,.04);gn.position.z=M/2,ht.add(gn);let Vn=z($(.07,.07),"#3f7562",.03);Vn.position.set(0,s(u,1.2)*.38,M/2+.04),ht.add(Vn);for(let Qe of[-1,1]){let K=Y([[-M/2,0],[M/2,0],[M/2,u],[-M/2,u]]);for(let Rt of fe)for(let ee of[-M*.32,M*.1])K.holes.push(ne(ee,Rt,M*.22,ce));let nt=z(K,C,st);nt.rotation.y=t/2,nt.position.x=Qe>0?l/2-st:-l/2,ht.add(nt);for(let Rt of fe)for(let ee of[-M*.21,M*.21]){let Ct=J(.03,ce,.03,_t);Ct.position.set(Qe*l/2,Rt+ce/2,ee),ht.add(Ct)}}let Pn=new he(new mr(Y([[-l/2+.13,.02],[l/2-.13,.02],[l/2-.13,u-.02],[0,u+x-.18],[-l/2+.13,u-.02]]),{depth:M-.28,bevelEnabled:!1}),X);Pn.position.z=-M/2+.14,ht.add(Pn);let ri=Math.atan2(x,l/2),In=Math.hypot(l/2,x)+.2;for(let Qe of[-1,1]){let K=new Me;K.position.set(0,u+x+.03,0),K.rotation.z=-Qe*ri;let nt=J(In,.06,M+.3,D);nt.position.x=Qe*In/2,K.add(nt);let Rt=new bi,ee=7,Ct=M+.34;Rt.moveTo(0,-Ct/2),Rt.lineTo(In*.72,-Ct/2);for(let Ne=0;Ne<ee;Ne++){let Ze=-Ct/2+Ct*Ne/ee,nn=Ze+Ct/ee;Rt.quadraticCurveTo(In*(.88+.1*(Ne%2)),(Ze+nn)/2,In*.72,nn)}Rt.lineTo(0,Ct/2),Rt.closePath();let se=z(Rt,"#f7f9fc",.05);se.rotation.x=-t/2,se.position.y=.03,Qe<0&&(se.scale.x=-1),K.add(se),ht.add(K)}if(ct=[l*.26,u+x*.72+.4,-M*.18],O){let Qe=J(.2,.6,.2,"#7d4a40");Qe.position.set(l*.26,u+x*.72,-M*.18),ht.add(Qe);let K=J(.27,.07,.27,"#f7f9fc");K.position.set(l*.26,u+x*.72+.32,-M*.18),ht.add(K)}if(N){let nt=new Me;nt.position.z=M/2+.82/2-.1;let Rt=()=>{let nn=Y([[-.41,0],[.41,0],[.41,2.5],[-.41,2.5]]);return nn.holes.push(Bt(-.13,2.5-.78,.26,.55)),nn.holes.push(Bt(-.1,2.5-1.6,.2,.42)),nn};for(let nn=0;nn<4;nn++){let Wn=new Me;Wn.rotation.y=nn*t/2;let ai=z(Rt(),C,.05);ai.position.z=.82/2-.05,Wn.add(ai),nt.add(Wn)}let ee=new he(new qi(.82-.22,2.5-.1,.82-.22),X);ee.position.y=2.5/2,nt.add(ee);let Ct=new he(new fa(.76,1.35,4,1).toNonIndexed(),G(D,{flatShading:!0}));Ct.geometry.computeVertexNormals(),Ct.rotation.y=t/4,Ct.position.y=2.5+.68,Ct.castShadow=!0,nt.add(Ct);let se=new he(new fa(.4,.72,4,1),G("#f7f9fc",{flatShading:!0}));se.rotation.y=t/4,se.position.y=2.5+1.04,nt.add(se);let Ne=z(lt(5,.17,.075),"#edc878",.04);Ne.material=Yt,Ne.position.y=2.5+1.52,nt.add(Ne);let Ze=gn.clone();Ze.position.z=.82/2,nt.add(Ze),ht.add(nt)}return ht}function oe(l,u,x,M,C=0){let D=[];for(let W=0;W<x*2;W++){let ht=zt=>{let ce=zt*t/x,fe=zt%2?l*.76:l,we=zt%2?.07*u:0;return[n(ce)*fe,we,e(ce)*fe]},X=zt=>{let ce=zt*t/x,fe=C*(zt%2?.76:1);return[n(ce)*fe,u,e(ce)*fe]},st=ht(W),_t=ht(W+1),dt=X(W),Nt=X(W+1);D.push(...st,...dt,..._t),C&&D.push(..._t,...dt,...Nt)}let N=new tn;N.setAttribute("position",new Te(D,3));let O=[];for(let W=0;W<D.length;W+=3)O.push(D[W]+D[W+2],D[W+1]);N.setAttribute("uv",new Te(O,2)),N.computeVertexNormals();let B=new he(N,G(M,{side:mn,flatShading:!0}));return B.castShadow=B.receiveShadow=!0,B}function Re(l,u,x,M,C=11,D=1.05,N=.035*l/3){let O=new Me,B=new he(new Yi(u*.13,u*.16,l*.2,8),G("#6d4a38"));B.position.y=l*.08,B.castShadow=!0,O.add(B);for(let W=0;W<x;W++){let ht=W/x,X=u*(1-ht*.78),st=l*(.13+.72*ht),_t=l*(.44-.12*ht),dt=oe(X*D,_t*.97,C,"#f4f8fb");dt.position.y=st-N,O.add(dt);let Nt=oe(X,_t,C,M[W%M.length]);Nt.position.y=st+.02,Nt.rotation.y=0,O.add(Nt)}return O}let He=[["#2c5a4d","#356a59"],["#3f7562","#4b8570"],["#244a47","#2d5a54"]];function gt(){let l=new Me;[[.36,.33,"#f8fafc"],[.26,.82,"#f8fafc"],[.19,1.2,"#f8fafc"]].forEach(([x,M,C],D)=>{let N=z($(x,x),C,.09);N.position.set(0,M,-D*.02),l.add(N)});let u=(x,M,C,D,N)=>{let O=z(x,M,.04);O.position.set(C,D,N),l.add(O)};return u(Y([[-.2,0],[.2,0],[.2,.05],[.12,.05],[.12,.25],[-.12,.25],[-.12,.05],[-.2,.05]]),"#2f3542",0,1.34,.02),u(Y([[-.21,0],[.21,0],[.21,.09],[.13,.09],[.15,-.25],[.04,-.25],[.04,0],[-.21,0]]),"#b5433d",0,.98,.09),u(Y([[0,.03],[.19,-.01],[0,-.04]]),"#dd8a3c",0,1.2,.07),[[-.06,1.27],[.06,1.27],[0,.84],[0,.7]].forEach(([x,M])=>u($(.022,.022),"#2f3542",x,M,.085)),l}function Pt(){let l=new Me,u="#9a6a45",x=(C,D=u)=>{let N=z(Y(C),D,.07);l.add(N)};l.add(z($(.4,.2,0,.72),u,.07)),[[-.33,.05],[-.2,-.02],[.2,.02],[.31,-.05]].forEach(([C,D])=>x([[C-.05,.7],[C+.05,.7],[C+D+.025,0],[C+D-.025,0]])),x([[.2,.7],[.37,.84],[.55,1.2],[.42,1.24]]),l.add(z($(.16,.085,.56,1.22),u,.07)),x([[.42,1.26],[.3,1.36],[.46,1.31]]),x([[-.36,.78],[-.5,.9],[-.38,.87]],"#f4ead8");let M="#6d4a38";for(let C of[0,.13])x([[.44+C,1.28],[.47+C,1.28],[.4+C*1.4,1.72],[.37+C*1.4,1.72]],M),x([[.43+C*1.2,1.46],[.44+C*1.2,1.5],[.6+C*1.2,1.62],[.59+C*1.2,1.65]],M);return l}let pt=i,qt={},St=l=>{if(qt[l])return qt[l];let u=new Dn(pt[l].el);return u.colorSpace=En,u.anisotropy=8,u.needsUpdate=!0,qt[l]=u},ve=(l,u=1)=>{let x=new Dn(pt[l].el);return x.wrapS=x.wrapT=Hi,x.repeat.set(u,u),x.anisotropy=8,x.needsUpdate=!0,x},jt=(l,u,x)=>{if(!pt[l])return null;let M=St(l).clone();return M.wrapS=M.wrapT=Hi,M.repeat.set(u,x),M.needsUpdate=!0,M},ie=(l,u)=>(l%u+u)%u,Le=[],Ce=l=>(Le.push(l),l),H=0,ke=0,pe={k:0,on:!1,x:0,y:0},Xt=-66,bt=8.6,on=3.1,ae=-47.5,Jt=l=>{let u=f(h(-l,2,14))*f(h(l,-60,-44));return 2.1*e(l*.125)*u},P=(l,u)=>{let x=a(l-Jt(u));return f(h(x,3.2,11))*f(h(Math.hypot(l,u-Xt),21,31))*(.75+.55*e(l*.33+u*.21)+.35*e(u*.4-l*.17))},S=l=>c(l,f(l),.8),Z=-10.4,xt=l=>c(8,ae,S(h(l,1.3,14))),ut=l=>l<1.4?6:r(Xt+4.6,xt(l)-c(2,17,f(h(l,1.4,4.2)))),wt=l=>{let u=1.4,x=14;for(let M=0;M<26;M++){let C=(u+x)/2;ut(C)>l?u=C:x=C}return u},Ut="#4a679c";w.fog=new mo(Ut,16,125);let at=new he(new Po(200,32,24),new ti({side:kn,depthWrite:!1,fog:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float T;void main(){float h=max(p.y,0.);vec3 a=vec3(.29,.405,.612),b=vec3(.118,.196,.392),c=vec3(.035,.063,.165);vec3 k=mix(a,b,smoothstep(0.,.22,h));k=mix(k,c,smoothstep(.18,.75,h));float d=distance(p,normalize(vec3(0.,.12,-1.)));k+=vec3(.13,.12,.10)*exp(-d*d*10.);{float x=p.x*2.4;for(int i=0;i<2;i++){float f=float(i),m=.36+f*.17+.07*sin(x*2.1+T*.13+f*2.)+.03*sin(x*5.3-T*.21),e=(h-m)*(h>m?5.5:22.),w=exp(-e*e)*(.62+.38*sin(x*19.+T*.5+3.*sin(x*4.+T*.17+f)))*(.65+.35*sin(T*.31+x*1.7+f));k+=mix(vec3(.10,.42,.36),vec3(.30,.20,.52),clamp((h-m)*5.+f*.35,0.,1.))*w*.42;}}gl_FragColor=vec4(k,1.);}"}));w.add(at);{let l=[],u=[];for(let C=0;C<620;C++){let D=d()*t*2,N=.12+d()*1.2,O=.25+d()*.75;l.push(e(D)*n(N)*170,e(N)*170,n(D)*n(N)*170),u.push(O,O*.96,O*.86)}let x=new tn;x.setAttribute("position",new Te(l,3)),x.setAttribute("color",new Te(u,3));let M=new ua(x,new fr({map:ft,size:4.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1,blending:wn,fog:!1}));M.frustumCulled=!1,at.add(M)}let rt=new Me;rt.position.set(13,22,-134),rt.scale.setScalar(1.3),w.add(rt);{let l=M=>new Hn({color:M,map:v,fog:!1}),u=(M,C,D,N=0,O=0)=>{let B=new he(new gr($(M,M,N,O),40),l(C));B.position.z=D,rt.add(B)};u(7.4,"#fff3d2",0),[[-2.6,2.3,1.35],[2.7,2.9,.8],[2.3,-1.7,1.6],[-3.4,-2.2,.85],[-.4,-3.9,.95],[.3,.6,.55]].forEach(([M,C,D])=>{u(D,"#e8d3a4",.05,M,C),u(D*.86,"#f1dfb6",.1,M+D*.1,C-D*.08)});let x=new Zn(new zn({map:Tt,color:"#ffd9a0",blending:wn,transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));x.scale.setScalar(44),x.position.z=-7,rt.add(x)}let It=()=>{let l=new bi;return l.moveTo(-1.2,0),l.bezierCurveTo(-1.5,.5,-.85,.6,-.75,.42),l.bezierCurveTo(-.6,1,.15,.95,.2,.55),l.bezierCurveTo(.5,.85,.95,.6,.85,.35),l.bezierCurveTo(1.3,.45,1.4,.05,1.15,0),l.closePath(),l},$t=[[-9.5,13,-104,5,"#8ea6cf"],[17,11.5,-106,4.4,"#7f99c6"],[-22,20,-108,6,"#6f8aba"],[21,19,-108,6.5,"#6f8aba"],[-6,23.5,-110,3,"#7b95c4"]].map(([l,u,x,M,C])=>{let D=new he(new mr(It(),{depth:.12,bevelEnabled:!1}),[new Hn({color:C,map:v,fog:!1}),new Hn({color:"#c3d1ea",fog:!1})]);return D.position.set(l,u,x),D.userData.x=l,D.scale.setScalar(M),w.add(D),D}),F=new Me;function ot(l,u,x,M,C,D){let N=new Me;for(let[O,B,W]of u){let ht=(zt,ce,fe)=>{let we=new he(new gr(Y(zt)),G(ce));we.position.z=fe,N.add(we)},X=d()*.001*W+B*.002;ht([[O-W,-3],[O,B],[O+W*.12,B*.55],[O-W*.08,B*.2],[O+W*.1,-3]],M,X),ht([[O,B],[O+W,-3],[O+W*.1,-3],[O-W*.08,B*.2],[O+W*.12,B*.55]],C,X);let st=.36,_t=O-W*st*(B/(B+3)),dt=B-B*st,Nt=O+W*st*(B/(B+3));ht([[O,B+.05],[O+W*.12*st*2.1,B*(1-.45*st*2.1)],[O+W*.02,dt-B*.05],[O-W*.12,dt+B*.06],[O-W*.2,dt-B*.07],[_t,dt]],"#f4f7fc",X+.06),ht([[O,B+.05],[Nt,dt],[O+W*.22,dt-B*.08],[O+W*.13,dt+B*.03],[O+W*.02,dt-B*.05],[O+W*.12*st*2.1,B*(1-.45*st*2.1)]],"#b9cae6",X+.06)}N.position.set(0,x,l),F.add(N)}ot(-101,[[-46,17,17],[-30,14,14],[-17,15.5,12],[17,16.5,13],[31,14,14],[46,18,17]],0,"#5f7db0","#48659a"),ot(-94,[[-38,9,13],[-24,10.5,12],[-10.5,8,9],[9.5,7.6,9],[23,11,12],[37,9.5,13]],0,"#7b98c6","#5f7eb2");for(let[l,u,x,M,C]of[[-92,3.6,1.1,.16,"#8fa9d3"],[-89,2.3,.8,.23,"#b3c6e4"]]){let D=[[-62,-3]];for(let O=-62;O<=62;O+=1.5)D.push([O,u+x*e(O*M+l)+x*.4*e(O*M*2.3)]);D.push([62,-3]);let N=new he(new gr(Y(D)),G(C));N.position.z=l,F.add(N)}F.children.forEach(l=>l.position.z-=Xt);{let l=At(F);for(let[u,x]of[[0,1.3],[t/2,1.32],[-t/2,1.34],[t,3.3]]){let M=l.clone();M.rotation.y=u,M.scale.setScalar(x),M.position.z=Xt,w.add(M)}}{let l=new hn(260,260,150,150);l.rotateX(-t/2),l.translate(0,0,-44);let u=l.attributes.position,x=l.attributes.uv;for(let C=0;C<u.count;C++)u.setY(C,P(u.getX(C),u.getZ(C))),x.setXY(C,u.getX(C)*.6,u.getZ(C)*.6);l.computeVertexNormals();let M=new he(l,new T({color:"#d2dcf0",normalMap:ve("tex_snow_n",.55),normalScale:new Mt(.9,.9),roughness:1}));M.receiveShadow=!0,w.add(M)}function vt(){let l=document.createElement("canvas");l.width=512,l.height=1024;let u=l.getContext("2d");u.fillStyle="#8d7a63",u.fillRect(0,0,512,1024);let x=16,M=1024/x;for(let D=0;D<x;D++){let N=(D%2?-34:0)-d()*10;for(;N<512;){let O=62+d()*38,B=Math.round(d()*34),W=d();u.fillStyle=W>.8?`rgb(${222+B*.6},${196+B*.6},${158+B*.6})`:`rgb(${196+B},${172+B},${138+B})`,u.beginPath(),u.roundRect(N+3,D*M+3,O-6,M-6,13),u.fill(),u.strokeStyle="rgba(255,246,224,.5)",u.lineWidth=2.5,u.beginPath(),u.moveTo(N+14,D*M+6),u.lineTo(N+O-16,D*M+6),u.stroke(),N+=O}}let C=new hi(l);return C.wrapS=C.wrapT=Hi,C.colorSpace=En,C.anisotropy=8,C}let Et=1.02,Ft=9,Ht=Xt+3.5,le=300;function yt(l,u,x,M,C){let D=[],N=[],O=[];for(let ht=0;ht<=le;ht++){let X=c(Ft,Ht,ht/le),st=Jt(X),_t=.05*e(X*3.1)+.04*e(X*7.3);if(D.push(st+l-(l<0?1:-1)*_t*(C?0:1),x,X,st+u+(u>0?1:-1)*_t*(C?0:1),x,X),N.push(0,-X/4,1,-X/4),ht<le){let dt=ht*2;O.push(dt,dt+1,dt+2,dt+1,dt+3,dt+2)}}let B=new tn;B.setAttribute("position",new Te(D,3)),B.setAttribute("uv",new Te(N,2)),B.setIndex(O),B.computeVertexNormals();let W=new he(B,M);return W.receiveShadow=!0,W.frustumCulled=!1,w.add(W),W}let Se=pt.tex_cobble?(()=>{let l=St("tex_cobble").clone();return l.wrapS=l.wrapT=Hi,l.repeat.set(1,1.9),l.needsUpdate=!0,l})():null,Qt=[yt(-Et-.2,Et+.2,.015,G("#fdfdff")),yt(-Et,Et,.03,new T(Se?{map:Se,roughness:.75}:{map:vt(),bumpMap:v,bumpScale:1.5,roughness:.9}),!0)];{let l=vt();l.repeat.set(.12,.06);let u=new he(new da(5,48),new T({map:l,roughness:.9}));u.geometry.rotateX(-t/2),u.receiveShadow=!0;let x=new he(new da(5.3,48),G("#fdfdff"));x.geometry.rotateX(-t/2),x.position.y=-.012;let M=new Me;M.add(u,x),M.position.set(0,.045,Xt),w.add(M),M.scale.setScalar(.001),Qt.plaza=M}let Ot=(l,u,x,M,C,D=1,N=0)=>{let O=wt(u)+.1+N;ue=O;let B=typeof x=="function"?x():x;B.scale.multiplyScalar(D);let W=Jt(u)+l;return kt(B,W,P(W,u)-.02,u,O,M,C,1.05)},ye=[],un=[],Nn=[],nl=(l,u)=>{l.userData.y=l.position.y,ye.push([l,u,ye.length*1.3])},br=[];function Er(l,u,x,M,C="#ffa148"){let D=new he(new hn(x*2,x*2),new Hn({map:Tt,color:C,transparent:!0,opacity:0,depthWrite:!1,blending:wn,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2}));D.rotation.x=-t/2,D.position.set(l,P(l,u)+.07,u),w.add(D),br.push({m:D,at:M})}function Qi(l,u){return l.onBeforeCompile=x=>{Object.assign(x.uniforms,{uRev:u.rev,uLit:u.lit}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMg;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mgP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mgP=instanceMatrix*mgP;
#endif
vMg=(modelMatrix*mgP).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMg;uniform float uRev,uLit;`).replace("#include <map_fragment>",`#include <map_fragment>
    float mEdge=uRev-(vMg.y+.13*sin(vMg.x*7.+vMg.z*5.)+.07*sin(vMg.x*17.-vMg.z*13.));if(mEdge<0.)discard;
    float mWin=${l.map&&l.userData.win?"smoothstep(.62,.92,diffuseColor.r)*(1.-smoothstep(.38,.6,diffuseColor.b/max(diffuseColor.r,.01)))":"0."};vec3 mCol=diffuseColor.rgb;diffuseColor.rgb*=mix(1.,.22+.5*uLit,mWin);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=mCol*mWin*uLit*vec3(1.05,.86,.6)+vec3(1.,.66,.24)*2.6*(1.-smoothstep(0.,.26,mEdge))+vec3(1.,.55,.16)*.5*(1.-smoothstep(0.,1.,mEdge));`)},l.customProgramCacheKey=()=>"mg"+(l.map&&l.userData.win?1:0),l}let ji=[],xs={house_mustard:"#8d6526",house_red:"#cdbfa6",house_slate:"#5d7892",cabin:"#8b6240",church:"#8d6048",bakery:"#215c62",shop1:"#6d2733",shop2:"#8ab39d",shop3:"#2a3d66",shop4:"#dccda6"},Ta={house_mustard:{eave:.37,L:.08,R:.92,type:"gable",H:4.7},house_red:{eave:.4,L:.07,R:.93,type:"side",H:3.7},house_slate:{eave:.47,L:.12,R:.88,type:"side",H:3.3},cabin:{eave:.47,L:.07,R:.93,type:"side",H:2.6},church:{eave:.66,L:.04,R:.96,type:"side",H:4.9,top:.5},bakery:{eave:.32,L:.12,R:.88,type:"side",H:3.2},shop1:{type:"gable",H:4.7},shop2:{type:"gable",H:4.5},shop3:{type:"gable",H:4.9},shop4:{type:"gable",H:4.6}},ts=["shop1","house_red","shop3","bakery","shop2","house_mustard","shop4","house_slate","church","cabin"].filter(l=>pt[l]);function Aa(l){var C,D,N,O,B,W;let u=pt[l],x=Ta[l],M=(D=(C=x.eave)!=null?C:u.eave)!=null?D:.35;return{...x,eave:M,L:(O=(N=x.L)!=null?N:u.bodyL)!=null?O:.08,R:(W=(B=x.R)!=null?B:u.bodyR)!=null?W:.92,w:x.H*u.w/u.h}}let Ra=jt("tex_wall",.5,.5),Au=jt("tex_roof",.55,.55),wr=(l,u,x,M,C=.75)=>{let D={rev:{value:-99},lit:{value:0},t:l,y0:u,h:x,dur:M,la:l+C};return ji.push(D),D};function es(l,u,x,M=1,C){let D=C!=null?C:r(1.7,wt(x+8.5)+.1),N=P(u,x)-.03,O=Aa(l),B=wr(D,N,O.H*M+.3,1.25,.95),W=new hn(O.w,O.H);W.translate(0,O.H/2,0);let ht=new T({map:St(l),alphaTest:.5,roughness:1,color:"#eef0f8",emissive:"#fff",emissiveMap:St(l),emissiveIntensity:.1,side:mn});ht.userData.win=!0,Qi(ht,B);let X=new he(W,ht);X.castShadow=X.receiveShadow=!0,X.scale.setScalar(M),B.c=[u,x,O.w*M*.8];let st=Ce(kt(X,u,N,x,D,"magic",0,1.25)),_t=Math.hypot(u,Xt-x);return Er(C?u*(1-1.6/_t):u-Math.sign(u-Jt(x))*.5,C?x+(Xt-x)*1.6/_t:x+1.1,2.3,D+1),l!=="church"&&Nn.length<26&&Nn.push([u+O.w*M*.27,N+O.H*M*.97,x,D]),st}for(let l of[-1,1]){let u=l<0?-1.8:-3.1,x=l<0?0:4;for(;u>-44;){let M=ts[x++%ts.length],C=Aa(M);es(M,Jt(u)+l*(1.3+C.w/2+d()*.25),u),u-=2.3+d()*.4}}[[-7.6,-7.5],[7.8,-12],[-8,-20],[8,-25.5],[-8,-33],[8.2,-38.5]].forEach(([l,u],x)=>es(ts[(x*3+1)%ts.length],Jt(u)+l,u,1.15));for(let l=0;l<27;l++){let u=.33+(t*2-.66)*l/26,x=24+l%2*.9;es(ts[(l*3+2)%ts.length],e(u)*x,Xt+n(u)*x,1.24+.1*(l%3),c(6.8,10.2,(1-n(u))/2))}let Vs=["pine_a","pine_b"].filter(l=>pt[l]);function Ws(l,u){let x=u*pt[l].w/pt[l].h,M=new hn(x,u);return M.translate(0,u/2,0),M}let Ca=l=>(l.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec4 fO=vec4(0.,0.,0.,1.);
 #ifdef USE_INSTANCING
 fO=instanceMatrix*fO;
 #endif
 vec2 fD=normalize(cameraPosition.xz-(modelMatrix*fO).xz);objectNormal.xz=vec2(objectNormal.x*fD.y+objectNormal.z*fD.x,objectNormal.z*fD.y-objectNormal.x*fD.x);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=vec2(transformed.x*fD.y+transformed.z*fD.x,transformed.z*fD.y-transformed.x*fD.x);`)},l.customProgramCacheKey=()=>"face",l),il=Vs.map(l=>new T({map:St(l),alphaTest:.45,side:mn,roughness:1,color:"#c6d0e6"}));function sl(l,u){let x=l%Vs.length,M=new he(Ws(Vs[x],u),il[x]);return M.castShadow=!0,M}for(let l=0,u=-1;u>-46;u-=1.75,l++){let x=l%2?1:-1,M=x*(l%3===0?1.66:7+d()*1.2),C=l%3===0?.6+d()*.3:1.9+d()*1.3;a(u)>43&&a(M)<3||Ce(Ot(M,u,()=>sl(l,C*1.12),"rise",l,1,.1))}function rl(l,u,x,M,C,D){let N=Jt(x)+u,O=P(N,x)-.03,B=D!=null?D:wt(x)+.35,W=pt[l],ht=M*W.w/W.h,X=wr(B,O,M+.2,.9,.9),st=new hn(ht,M);if(st.translate(0,M/2,0),C){let dt=st.attributes.uv;for(let Nt=0;Nt<dt.count;Nt++)dt.setX(Nt,1-dt.getX(Nt))}let _t=new he(st,Qi(new T({map:St(l),alphaTest:.5,roughness:1,side:mn,color:"#e6e9f4"}),X));return _t.castShadow=!0,X.c=[N,x,ht*.8],Ce(kt(_t,N,O,x,B,"magic",0,1))}for(let[l,u,x,M,C]of[["snowman",1.5,-10.8,1.25,0],["deer",-1.55,-26,1.35,1],["deer",-1.75,-22.2,.9,1],["snowman",1.5,-35.8,1.15,0],["deer",2.6,-60.2,1.7,0],["deer",-1.9,-59.7,1.1,1],["snowman",-3.4,-60.9,1.6,0],["deer",4.6,-71.2,1.7,1],["snowman",-4.4,-71.6,1.7,0],["deer",-6.1,-67,1.2,0],["snowman",6.3,-65,1.2,0]])nl(rl(l,u,x,M,C),l);for(let l=1;l<8;l++){let u=l*t/4,x=7.7+l%3*.4;Ce(Ot(e(u)*x,Xt+n(u)*x,()=>sl(l,.8+l%4*.16),"rise",0,1,.2))}function al(l=6){let u=l*.25,x=[];for(let D=0;D<l;D++){let N=D*.25;x.push([N,.22],[N+.03,.22],[N+.03,.42],[N+.085,.5],[N+.14,.42],[N+.14,.22])}x.push([u,.22],[u,.14],[0,.14]);let M=new Me,C=z(Y(x),"#f6f1e6",.05);C.position.x=-u/2;for(let D=0;D<l;D++){let N=J(.11,.18,.05,"#f6f1e6");N.position.set(-u/2+D*.25+.085,.07,.025),M.add(N)}return M.add(C),M}[-5,-11.6,-17.4,-23,-29.6,-36,-42].forEach((l,u)=>Ot((u%2?-1:1)*1.62,l,()=>al(7),"rise",t/2,1,.1));let b=[new T({color:"#edc878",map:v,emissive:"#ffc766",emissiveIntensity:.45}),G("#fff0cc")],V=[new T({color:"#e8effb",map:v,emissive:"#a9c4f5",emissiveIntensity:.28}),G("#ffffff")],et=new Ns({color:"#c9d6f0",transparent:!0,opacity:.28}),Q=[];function j(l){let u=new Me;for(let x=0;x<3;x++){let M=z(Y([[-l,-l*.05],[l,-l*.05],[l,l*.05],[-l,l*.05]]),"#fff",.04);M.rotation.z=x*t/3,u.add(M)}for(let x=0;x<6;x++)for(let M of[-1,1])for(let C of[.5,.76]){let D=new Me,N=z(Y([[0,-l*.04],[l*.3*(1.25-C),-l*.04],[l*.3*(1.25-C),l*.04],[0,l*.04]]),"#fff",.04);N.position.x=l*C,N.rotation.z=M*t/3,D.add(N),D.rotation.z=x*t/3,u.add(D)}return u.traverse(x=>{x.isMesh&&(x.material=V,x.castShadow=!1)}),u}for(let l=0,u=-4;u>-45;u-=4.6,l++){let x=new Me,M=.2+d()*.24,C=l%2?j(M*1.25):(()=>{let O=z(lt(5,M,M*.45),"#edc878",.05);return O.material=b,O.castShadow=!1,O})();x.add(C),x.add(new dr(new tn().setFromPoints([new k(0,M,.02),new k(0,9,.02)]),et));let D=Jt(u)+(d()-.5)*5.4,N=kt(x,D,4.9+d()*3,u,wt(u)+.35,"pop",0,.9);Q.push([N,d()*7])}[[.42,2.75,.95],[-.5,2.9,.8],[1.75,2.8,.9],[-1.8,2.8,.95],[t,2.8,1]].forEach(([l,u,x],M)=>un.push(rl("gifts",e(l)*u,Xt+n(l)*u,x,M%2,16+M*.15)));let Lt=[],Kt=new T({map:St("lamp"),alphaTest:.4,side:mn,roughness:.8});function Dt(){let l=new Me,u=2.75;{let C=new he(Ws("lamp",u),Kt);C.castShadow=!0,l.add(C)}let x=new Hn({color:"#39404f"}),M=new Zn(new zn({map:Tt,color:"#ffb050",blending:wn,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return M.scale.setScalar(3),M.position.y=u*.8,l.add(M),Lt.push({m:x,s:M,at:ue+.7}),l}let Gt=[-1.8,-8,-14.6,-22.2,-28.7,-35.2,-41.5];Gt.forEach((l,u)=>{for(let x of[-1,1])Ce(Ot(x*1.5,l,Dt,"rise",0,1,x>0?.12:0)),Er(Jt(l)+x*1.5,l,1.9,wt(l)+.85)});for(let l=0;l<8;l++){let u=(l+.5)*t/4,x=e(u)*9,M=Xt+n(u)*9;ue=12.6+l%4*.15,Ce(kt(Dt(),x,0,M,ue,"rise",0,1)),Er(x,M,2,ue+.8)}let te=[],de=[],Ae=[];Gt.forEach((l,u)=>{if(u>6)return;let x=Jt(l),M=15,C=["#ffd27a","#ff8d6b","#fff0c4","#8fd0b8","#ffb75a"],D=B=>{let W=B/(M-1);return new k(x+c(-3.1,3.1,W),4.35-1.05*4*W*(1-W),l-.6)},N=new dr(new tn().setFromPoints(Array.from({length:M},(B,W)=>D(W))),new Ns({color:"#1a2440",transparent:!0,opacity:0}));w.add(N);for(let B of[-1,1])Ot(B*3.1,l-.6,()=>{let W=new Me,ht=J(.06,4.4,.06,"#2c3448");return ht.position.y=2.2,W.add(ht),W},"rise",0);let O=de.length/3;for(let B=0;B<M;B++){let W=D(B);de.push(W.x,W.y-.07,W.z);let ht=new ge(C[B%5]);Ae.push(ht.r,ht.g,ht.b)}te.push({line:N,o:O,n:M,at:wt(l)+1})});function Vt(l,u,x,M=!0){let C=new tn;C.setAttribute("position",new Ln(l,3)),C.setAttribute("color",new Ln(u,3));let D=new ua(C,new fr({map:ft,size:x,vertexColors:!0,blending:wn,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return D.frustumCulled=!1,w.add(D),D}let be=new Float32Array(Ae.length),dn=Vt(new Float32Array(de),be,.42);{let u=new cn,x=Vs.map((M,C)=>{let D=new Si(Ws(M,3.7),Ca(il[C].clone()),300);return D.frustumCulled=!1,D.count=0,w.add(D),D});for(let M=0;M<300;M++){let C,D;if(M<120)D=c(5,-42,d()),C=Jt(D)+(d()>.5?1:-1)*(10.5+d()*15);else{let O=.3+d()*(t*2-.6),B=27.5+d()*8;C=e(O)*B,D=Xt+n(O)*B}u.position.set(C,P(C,D)-.1,D),u.scale.setScalar(.85+d()*.9),u.updateMatrix();let N=x[M%Vs.length];N.setMatrixAt(N.count++,u.matrix)}}let Xe=13.4;w.updateMatrixWorld();let qe=new Me;{let l=wr(Xe,0,bt+.6,2,2.4),u=new cn,x=X=>.05+on*1.02*r(0,1-X/(bt*1.04))**.95,M=["branch_a","branch_b"],C=M.map(X=>[]),D=new ge;l.c=[0,Xt,2.4];let N=new he(new ga(Array.from({length:14},(X,st)=>{let _t=.75+st/13*(bt-1.1);return new Mt(x(_t)*.66*(st%2?1:.86),_t)}).concat(new Mt(0,bt-.2)),28),Qi(new T({color:"#16301f",map:v,roughness:1,side:mn}),l)),O=new he(new Yi(.26,.36,1.3,12),Qi(new T({color:"#5a3d28",map:v,roughness:1}),l));O.position.y=.6;let B=qe;B.position.set(0,.03,Xt),B.add(N,O),w.add(B),O.castShadow=N.castShadow=!0;let W=17;for(let X=0;X<W;X++){let st=c(1.62,bt*1.045,(X/(W-1))**.94),_t=c(1.7,.5,(X/(W-1))**.9),dt=x(r(.6,st-_t*.62)),Nt=r(4,Math.round(t*2*dt/(_t*.52)));for(let zt=0;zt<Nt;zt++){let ce=(zt+X%2*.5)/Nt*t*2+(d()-.5)*.22,fe=_t*(.9+d()*.24),we=d()>.5?1:0;C[we].push([ce,st+(d()-.5)*.12,dt*.56,fe,.62+d()*.16,(d()-.5)*.22,.8+d()*.28])}}M.forEach((X,st)=>{let _t=pt[X],dt=1.12*_t.w/_t.h*1,Nt=new hn(dt,1.12,4,4);Nt.translate(0,-.56,0);{let ce=Nt.attributes.position;for(let fe=0;fe<ce.count;fe++){let we=ce.getX(fe),Fe=ce.getY(fe);ce.setZ(fe,-we*we*.34+.12*e(-Fe*2.4))}Nt.computeVertexNormals()}let zt=new Si(Nt,Qi(new T({map:St(X),alphaTest:.42,side:mn,roughness:1}),l),C[st].length);zt.frustumCulled=!1,zt.castShadow=!0,zt.receiveShadow=!0,C[st].forEach(([ce,fe,we,Fe,Ke,gn,Vn],Pn)=>{u.position.set(e(ce)*we,fe,n(ce)*we),u.rotation.set(-Ke,ce,gn,"YXZ"),u.scale.set(Fe,Fe,Fe),u.updateMatrix(),zt.setMatrixAt(Pn,u.matrix),zt.setColorAt(Pn,D.setRGB(Vn*.86,Vn*.94,Vn*.98))}),B.add(zt)});let ht=[["bauble_red",.46],["bauble_gold",.44],["bow",.47]].map(([X,st])=>[X,st,[]]);for(let X=0;X<78;X++){let st=(X+.5)/78,_t=c(.95,bt*.93,st**1.15),dt=X*2.39996;ht[X%3][2].push([e(dt)*(x(_t)+.1),_t,n(dt)*(x(_t)+.1),c(1.12,.62,st)])}for(let[X,st,_t]of ht){let dt=pt[X],Nt=new hn(st*dt.w/dt.h,st),zt=new T({map:St(X),alphaTest:.45,roughness:.9,side:mn,color:"#f2ece4",emissive:"#fff",emissiveMap:St(X),emissiveIntensity:.12});Ca(zt);let ce=zt.onBeforeCompile;Qi(zt,l);let fe=zt.onBeforeCompile;zt.onBeforeCompile=Fe=>{ce(Fe),fe(Fe)},zt.customProgramCacheKey=()=>"orn";let we=new Si(Nt,zt,_t.length);we.frustumCulled=!1,_t.forEach(([Fe,Ke,gn,Vn],Pn)=>{u.position.set(Fe,Ke,gn),u.rotation.set(0,0,0),u.scale.setScalar(Vn),u.updateMatrix(),we.setMatrixAt(Pn,u.matrix)}),B.add(we)}}let Sn=(()=>{let l=new Me;for(let u=0;u<1;u++){let x=z(lt(5,.72,.3),"#edc878",.1);x.position.z=-.05;let M=new Me;x.material=Yt,M.add(x),M.rotation.y=u*t/2,l.add(M)}return l})();kt(Sn,0,bt*1.04+.25,Xt,Xe+1.5,"pop");let Zt=new Zn(new zn({map:Tt,color:"#ffcf7a",blending:wn,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));Zt.position.set(0,bt*1.04+.25,Xt+.4),Zt.scale.setScalar(7),w.add(Zt),Er(0,Xt+2.4,7,15.6);let Rn=new Uo("#9db3e6","#2f3c66",1.2);w.add(Rn);let Ee=new Ho("#c9d9ff",1.5);Ee.castShadow=!0,Ee.shadow.mapSize.set(_?1024:2048,_?1024:2048),Object.assign(Ee.shadow.camera,{left:-15,right:15,top:18,bottom:-14,near:1,far:60}),Ee.shadow.bias=-8e-4,Ee.shadow.normalBias=.03,Ee.shadow.radius=3,w.add(Ee,Ee.target);let Qn=(l,u)=>{let x=new Bo(l,0,u,1.5);return(!_||l!=="#ffb95c"||u!==14)&&w.add(x),x},bn=Qn("#ffc060",9),Xs=Qn("#ffb95c",12),Ei=Qn("#ffb95c",14),Di=Qn("#ffdcb0",26),Oe=Qn("#ffd08a",14),Be=4.55,$n=.44,$e=.155,Pe=new Me;w.add(Pe);let Un=[];for(let l=0;l<33;l++)for(let u=-13;u<=13;u++)Un.push([u*$n+(l%2?$n/2:0),l*$e-.35,d(),d()-.5,d()-.5]);let qs={g:{value:0},h:{value:new Mt(0,1.72)}},Ff=(()=>{let l=new qi($n,$e,.16),u=l.attributes.uv,x=new Float32Array(Un.length*2);for(let N=0;N<u.count;N++)(N<16||N>19)&&u.setXY(N,.22+u.getX(N)*.5,.3+u.getY(N)*.4);Un.forEach((N,O)=>{let B=Math.floor(d()*16),W=Math.floor(d()*5);x[O*2]=(W*170+B%2*85)/1020,x[O*2+1]=1-(B+1)/16}),l.setAttribute("aC",new ur(x,2));let M=new T({map:St("tex_brick"),normalMap:ve("tex_brick_n"),normalScale:new Mt(1.5,1.5),roughness:1,metalness:0});M.onBeforeCompile=N=>{Object.assign(N.uniforms,{uG:qs.g,uH:qs.h}),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aC;varying vec3 vB;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=aC+uv*vec2(.166667,.0625);vNormalMapUv=vMapUv;vB=(instanceMatrix*vec4(position,1.)).xyz;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;uniform float uG;uniform vec2 uH;`).replace("#include <map_fragment>",`#include <map_fragment>
     float bL=dot(diffuseColor.rgb,vec3(.33)),bM=smoothstep(.2,.34,bL);diffuseColor.rgb*=.78+.3*sin(vB.x*1.3+sin(vB.y*2.1)*1.4)*sin(vB.y*.9+1.);
     float fr=smoothstep(.95,-.1,vB.y+.16*sin(vB.x*5.3)+.1*sin(vB.x*13.)-bM*.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.78,.9),fr*(.35+.6*bM));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float bK=smoothstep(uG,uG-.8,distance(vB.xy,uH));totalEmissiveRadiance+=vec3(1.,.56,.16)*bM*bK*2.6+vec3(1.,.4,.08)*bK*.05;`)};let C=new Si(l,M,Un.length);C.frustumCulled=!1;let D=new ge;return Un.forEach((N,O)=>{let B=.82+N[2]*.36;D.setRGB(B,B*(.97+N[3]*.05),B*(.96+N[4]*.08)),C.setColorAt(O,D)}),Pe.add(C),C})(),jn=[0,1.72],Pa=new he(new hn(13,6),new ti({transparent:!0,uniforms:{o:{value:0},g:{value:0},h:{value:new Mt(0,1.72)}},vertexShader:"varying vec2 v;void main(){v=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float o,g;uniform vec2 h;void main(){float d=distance(v,h);if(d<o)discard;float k=smoothstep(g,g-.9,d);gl_FragColor=vec4(mix(vec3(.07,.035,.04),vec3(1.,.72,.3)*1.25,k),1.);}"}));Pa.position.set(0,2.2,Be-.07),Pe.add(Pa);let Ru=(()=>{let l=document.createElement("canvas");l.width=1024,l.height=420;let u=l.getContext("2d");u.fillStyle="#15233f",u.beginPath(),u.roundRect(14,14,996,392,60),u.fill(),u.strokeStyle="#e3bd72",u.lineWidth=12,u.beginPath(),u.roundRect(34,34,956,352,46),u.stroke(),u.lineWidth=3,u.beginPath(),u.roundRect(54,54,916,312,34),u.stroke(),u.fillStyle="#f0d49a",u.textAlign="center",u.textBaseline="middle",u.font='136px "Cinz",Georgia,serif',u.fillText("Snowfall",512,166),u.font='70px "Cinz",Georgia,serif',u.fillText("Platform 25",512,300);for(let C of[176,848])wg(u,C,298,26),u.fill();let x=new hi(l);x.colorSpace=En,x.anisotropy=8;let M=new he(new hn(1.36,.56),new T({map:x,transparent:!0,roughness:.5,emissive:"#fff",emissiveMap:x,emissiveIntensity:.28}));return M.position.set(0,3.02,Be+.13),Pe.add(M),M})();function wg(l,u,x,M){l.beginPath();for(let C=0;C<10;C++){let D=-t/2+C*t/5,N=C%2?M*.45:M;l.lineTo(u+n(D)*N,x+e(D)*N)}l.closePath()}let Tg=[-1,1].map(l=>{let u=new Zn(new zn({map:Tt,color:"#ffa848",blending:wn,depthWrite:!1,transparent:!0,fog:!1}));u.position.set(l*1.28,2.95,Be+.5),u.scale.setScalar(2.1),Pe.add(u);let x=new he(Ws("lamp",3.05),new T({map:St("lamp"),alphaTest:.4,roughness:1,emissive:"#fff",emissiveMap:St("lamp"),emissiveIntensity:.35}));return x.position.set(l*1.28,.38,Be+.42),Pe.add(x),[u,x,l]});if(pt.owl_body&&pt.trolley){let l=pt.owl_body,u=.36,x=new he(new hn(u*l.w/l.h,u),new T({map:St("owl_body"),alphaTest:.4,roughness:1}));x.position.set(-.44,1.12,Be+.49),Pe.add(x),Pe.userData.owl=x}if(pt.trolley){let l=pt.trolley,u=1.15,x=new he(new hn(u*l.w/l.h,u),new T({map:St("trolley"),alphaTest:.4,roughness:1}));x.position.set(-.3,.42,Be+.5),Pe.add(x),Pe.userData.trolley=x}let Ag=Array.from({length:14},(l,u)=>{let x=new Zn(new zn({map:Tt,color:"#c9d3ea",transparent:!0,depthWrite:!1,opacity:0,fog:!1}));return x.scale.set(2.6,1.5,1),Pe.add(x),[x,d()*7,d()]}),Of=Qn("#ffc48a",8);Of.position.set(-.25,3.35,Be+.95);let Gn=new cn;function Rg(l){Pe.visible=l<1.1,Of.intensity=Pe.visible?4.6*(1-h(l,-.4,.9)):0;{let C=f(h(l,-1.3,.7));Rn.intensity=c(.62,1.2,C),Ee.intensity=c(.35,1.4,C)}if(!Pe.visible)return;let u=l<-1.5?0:5.2*f(h(l,-1.5,.75)),x=l<-2.5?0:.5*h(l,-2.5,-1.6)+6*f(h(l,-1.6,.5));Pa.material.uniforms.o.value=u,Pa.material.uniforms.g.value=x,Pa.material.uniforms.h.value.set(jn[0],jn[1]),qs.g.value=x,qs.h.value.set(jn[0],jn[1]),Un.forEach((C,D)=>{let N=C[0]-jn[0],O=C[1]-jn[1],B=Math.hypot(N,O),W=f(o((u-B*.93-C[2]*.25+.12)/1.15)),ht=Math.atan2(O,N),X=l<-1.5&&l>-2.6&&B<.62?.05*r(0,e((l+2.6)*t/.366))*(1-B/.62):0;Gn.position.set(C[0]+n(ht)*W*(.75+C[2]*.8),C[1]+e(ht)*W*(.75+C[2]*.8),Be-X+C[3]*.016+W*(.35+C[3]*.9)),Gn.rotation.set(W*(2.2+C[3]*3),W*(1.6+C[4]*4),W*C[3]*3),Gn.scale.setScalar(r(.001,1-W*W)),Gn.updateMatrix(),Ff.setMatrixAt(D,Gn.matrix)}),Ff.instanceMatrix.needsUpdate=!0;let M=f(h(l,-1,-.35));if(Ru.position.y=3.02+M*1.6,Ru.rotation.z=.015*e(l*2)+M*.5,Ru.scale.setScalar(r(.001,1-M)),Tg.forEach(([C,D,N])=>{C.visible=D.visible=M<.99,D.position.x=N*(1.28+M*2.4),C.position.x=D.position.x,C.material.opacity=(1-M)*(.8+.06*e(l*7+N))}),Pe.userData.trolley){let C=Pe.userData.trolley;C.position.x=-.3-h(l,-1.3,.2)*2.6}Ag.forEach(([C,D,N],O)=>{let B=ie(l*.16+N,1);C.position.set(-2.4+4.8*ie(D*.31+B*.35,1),.05+B*.8,Be+.45+N*.8),C.material.opacity=.2*e(B*t)*(1-h(l,-.6,.6))})}let Ys=110,Cg=Array.from({length:Ys},(l,u)=>{let x=u>=78,M=x?Xt+1-d()*7:c(-1,-54,u/78)+d(),C=d()>.5?1:-1;return{...x?(()=>{let D=d()*t*2,N=6.2+d()*5.5;return{x:e(D)*N,y:3+d()*4.8,z:Xt+n(D)*N}})():{x:Jt(M)+(d()-.5)*5,y:3.5+d()*3.4,z:M},t:x?15.4+d()*1.8:wt(M)+.1+d()*.5,p:d()*7,s:.75+d()*.6}}),Tr=new Si((()=>{let l=new ga([[0,-.2],[.018,-.2],[.021,-.05],[.02,.1],[.023,.16],[.021,.2],[.014,.185],[0,.18]].map(M=>new Mt(...M)),10),u=l.attributes.position,x=new Float32Array(u.count*3);for(let M=0;M<u.count;M++){let C=(u.getY(M)+.2)/.4;x.set([.5+.6*C*C,.4+.52*C*C,.33+.34*C*C],M*3)}return l.setAttribute("color",new Ln(x,3)),l})(),new T({vertexColors:!0,color:"#fff0d4",emissive:"#ff9c40",emissiveIntensity:.16,roughness:.7,fog:!1}),Ys),ol=new Float32Array(Ys*3),ll=new Float32Array(Ys*3),Bf=Vt(ol,ll,1.5),cl=new Float32Array(Ys*3),hl=new Float32Array(Ys*3),Cu=Vt(cl,hl,.27);Tr.frustumCulled=!1,w.add(Tr),Bf.material.map=Tt;let ul=320,vs=new Float32Array(ul*3),dl=new Float32Array(ul*3),Pg=Array.from({length:ul},()=>[d()*13,d()*8,d()*19,d()*7,.1+d()*.35]),Pu=Vt(vs,dl,.12),Ia=16,fl=new Float32Array(ji.length*Ia*3),Zs=new Float32Array(ji.length*Ia*3),Iu=Vt(fl,Zs,.2),pl=Array.from({length:ji.length*Ia},()=>[d()-.5,d(),d()-.5,d()]),aS=[];function Lu(l,u,x,M,C,D="#ffffff"){let N=pt[l];if(!N)return null;let O=u*N.h/N.w,B=new he(new hn(u,O),new Hn({map:St(l),transparent:!0,alphaTest:.02,depthWrite:!1,fog:!1,color:D}));return B.position.set(x,M+O/2,C),w.add(B),B}let La=Ce(Lu("castle",27,-9.5,3.4,-101.4,"#8792b8"));if(La){let l=new Zn(new zn({map:Tt,color:"#ffbe6a",blending:wn,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));l.scale.set(38,26,1),l.position.set(-9.5,11,-101.9),w.add(l),La.userData.g=l}let Du=7.6,oS=[-26.5,0,26.5].map(l=>Lu("viaduct",26.6,l,Du-26.6*(pt.viaduct?pt.viaduct.h/pt.viaduct.w:0)+.25,-95.2,"#6f7fae")),ml=Lu("train",19,0,Du-.55,-94.9,"#dfe3f2"),gl=26,_l=new Float32Array(gl*3),xl=new Float32Array(gl*3),Nu=Vt(_l,xl,3.4);Nu.material.map=Tt;let zf=(()=>{let l=document.createElement("canvas");l.width=192,l.height=128;let u=l.getContext("2d");u.fillStyle="#f6ead0",u.fillRect(0,0,192,128),u.strokeStyle="#c7ac7c",u.lineWidth=4,u.strokeRect(3,3,186,122),u.beginPath(),u.moveTo(4,5),u.lineTo(96,72),u.lineTo(188,5),u.stroke(),u.fillStyle="#a62c33",u.beginPath(),u.arc(96,72,15,0,7),u.fill();let x=new hi(l);return x.colorSpace=En,x})(),Uu=15,vl=new Si(new hn(.62,.41),new T({map:zf,side:mn,emissive:"#fff",emissiveMap:zf,emissiveIntensity:.22}),Uu),Ig=Array.from({length:Uu},()=>[d()*7,d(),d()]);vl.frustumCulled=!1,w.add(vl);let yl=l=>(l.material.blending=ko,l.material.blendSrc=Go,l.material.blendDst=Ma,l.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace(/}\s*$/,"gl_FragColor.rgb*=gl_FragColor.a*1.25;gl_FragColor.a=min(1.,max(gl_FragColor.r,gl_FragColor.b)*.92);}")},l.material.customProgramCacheKey=()=>"goldy",l),Lg=(()=>{let l=document.createElement("canvas");l.width=l.height=64;let u=l.getContext("2d");return u.filter="blur(1.6px)",u.fillStyle="#fff",u.beginPath(),u.moveTo(32,3),u.bezierCurveTo(36,20,45,30,43,43),u.bezierCurveTo(41,55,23,55,21,43),u.bezierCurveTo(19,30,28,20,32,3),u.fill(),new hi(l)})();Cu.material.map=Lg,Cu.material.size=.36;let Da=46,Js=new Float32Array(Da*6),Ml=new Float32Array(Da*6),Fu=(()=>{let l=new tn,u=[];for(let M=0;M<Da-1;M++){let C=M*2;u.push(C,C+1,C+2,C+1,C+3,C+2)}l.setAttribute("position",new Ln(Js,3)),l.setAttribute("color",new Ln(Ml,3)),l.setIndex(u);let x=yl(new he(l,new Hn({vertexColors:!0,blending:wn,transparent:!0,depthWrite:!1,side:mn,fog:!1,toneMapped:!1})));return x.frustumCulled=!1,x.renderOrder=6,w.add(x),x})(),Na=(()=>{let l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d");u.globalCompositeOperation="lighter";let x=u.createRadialGradient(128,128,0,128,128,126);x.addColorStop(0,"#fff"),x.addColorStop(.06,"#fffbe9"),x.addColorStop(.16,"#ffd27a66"),x.addColorStop(.45,"#ff9a3a1c"),x.addColorStop(1,"#ff800000"),u.fillStyle=x,u.fillRect(0,0,256,256),u.translate(128,128);for(let D=0;D<8;D++){let N=D%2?64:124,O=D%2?2.4:3.6;u.rotate(t/4);let B=u.createLinearGradient(0,0,N,0);B.addColorStop(0,"#fff6dc"),B.addColorStop(.3,"#ffd98a88"),B.addColorStop(1,"#ffb04000"),u.fillStyle=B,u.beginPath(),u.moveTo(0,-O),u.lineTo(N,0),u.lineTo(0,O),u.fill()}let M=new hi(l);M.colorSpace=En;let C=new Zn(new zn({map:M,blending:wn,transparent:!0,depthWrite:!1,color:"#ffdc9a",fog:!1,toneMapped:!1}));return C.renderOrder=7,w.add(C),C})(),Ua=[];if(pt.deer){let l=document.createElement("canvas"),u=72,x=112;l.width=u,l.height=x;let M=l.getContext("2d",{willReadFrequently:!0});M.drawImage(pt.deer.el,0,0,u,x);let C=M.getImageData(0,0,u,x).data,D=(N,O)=>N<0||O<0||N>=u||O>=x?0:C[(O*u+N)*4+3];for(let N=0;N<x;N++)for(let O=0;O<u;O++)if(D(O,N)>128){let B=D(O-1,N)<128||D(O+1,N)<128||D(O,N-1)<128||D(O,N+1)<128;(B||d()<.16)&&Ua.push([(.5-O/u)*1.7,(1-N/x)*2.6,B?1:.55,d()*7])}}let Sl=new Float32Array(Ua.length*3),bl=new Float32Array(Ua.length*3),El=yl(Vt(Sl,bl,.135)),Ou=new k,Hf=new k,$s=new k;function Dg(l){if(l>8.8&&l<12.6){let C=(l-8.8)/3.8,D=xt(l)-c(12,8.5,C);return[Jt(D)+c(-4.6,4.8,C),.05+.95*a(e(C*t*3)),D,0,e(C*t)**.5,.22*n(C*t*3)*(e(C*t*3)>0?1:-1)]}let u=l-pi-4;if(u<0)return null;let x=ie(u,26)/7;if(x>1)return null;let M=kf+c(-1.1,1.1,x);return[e(M)*7.4,.05+1*a(e(x*t*5)),Xt+n(M)*7.4,M,e(x*t)**.5,.2*n(x*t*5)*(e(x*t*5)>0?1:-1)]}let kf=0,Fa=new Map;function Ng(l){let u=h(l,Z+.3,Z+1.4)*(1-h(l,ns-.3,ns+.5)),x=l<0?.03:l<14?c(.03,.09,h(l,1.4,3.2)):l<Cn?.13:.085*fn.s,M=l>Cn?.011:.013;for(let ht=0;ht<Da;ht++){let X=Ba(l-ht*M),st=Ba(l-(ht+1)*M),_t=1-ht/(Da-1),dt=ht*6;Ou.set(X[0]-st[0],X[1]-st[1],X[2]-st[2]),Hf.set(...X).sub(I.position),$s.crossVectors(Ou,Hf).normalize().multiplyScalar(x*_t**1.4),Js[dt]=X[0]+$s.x,Js[dt+1]=X[1]+$s.y,Js[dt+2]=X[2]+$s.z,Js[dt+3]=X[0]-$s.x,Js[dt+4]=X[1]-$s.y,Js[dt+5]=X[2]-$s.z;let Nt=u*_t*_t*1.5/(1+(Ou.length()/(l>Cn?.42*fn.s:.6))**4);for(let zt of[0,3])Ml[dt+zt]=Nt,Ml[dt+zt+1]=Nt*(.4+.5*_t**5),Ml[dt+zt+2]=Nt*(.06+.7*_t**9)}Fu.geometry.attributes.position.needsUpdate=Fu.geometry.attributes.color.needsUpdate=!0;let C=Ba(l);Na.position.set(...C);let D=l<0?.62:l<14?c(.6,1.35,h(l,1.3,3.2)):l<Cn?2.7:2.1;Na.scale.setScalar(D*(1+.1*e(l*23)+.06*e(l*37))),Na.material.rotation=l*.7,Na.material.opacity=u;let N=Dg(l);if(!N)kf=ke,El.visible=!1;else{El.visible=!0;let[ht,X,st,_t,dt,Nt]=N,zt=n(_t),ce=e(_t),fe=n(Nt),we=e(Nt);for(let Fe=0;Fe<Ua.length;Fe++){let Ke=Ua[Fe],gn=Fe*3,Vn=Ke[0]*fe-(Ke[1]-1)*we,Pn=Ke[0]*we+(Ke[1]-1)*fe+1,ri=.025*e(l*6+Ke[3]*3);Sl[gn]=ht+(Vn+ri)*zt,Sl[gn+1]=X+Pn+ri,Sl[gn+2]=st-(Vn+ri)*ce;let In=dt*Ke[2]*(.65+.35*e(l*9+Ke[3]*5));bl[gn]=In*1.5,bl[gn+1]=In*1.12,bl[gn+2]=In*.55}El.geometry.attributes.position.needsUpdate=El.geometry.attributes.color.needsUpdate=!0}let O=I.position.x,B=I.position.z;for(let ht of Le)ht&&(ht.rotation.y=Math.atan2(O-ht.position.x,B-ht.position.z));rt.rotation.y=Math.atan2(O-rt.position.x,B-rt.position.z);let W=fn.z-Xt;if(ni.m.position.set(e(ke)*W,fn.y,Xt+n(ke)*W),ni.m.rotation.y=ke,Yf(Hu,ke),Sn.rotation.y=ke,qe.visible=l>Xe-.05,l>15)for(let[ht]of Q)ht.visible=!1;for(let[ht,X]of Fa){let st=(l-X)/1.1,_t=ht.children[0];_t.position.y=st<1&&st>0?a(e(st*t*2))*(1-st)*.75:0,st>=1&&Fa.delete(ht)}if(Pe.visible&&Pe.userData.owl){let ht=Pe.userData.owl,X=h(l,-2.2,-.7);ht.position.set(-.44-X*.7,1.12+X*X*3,Be+.49+X*.6),ht.rotation.z=.05*e(l*1.6)+X*.4}}function Ug(l){Ng(l),Rg(l);let u=I.position.z,x=I.position.x;for(let B=0;B<ji.length;B++){let W=ji[B],ht=h(l,W.t,W.t+W.dur);W.rev.value=ht>=1?999:ht<=0?-99:W.y0+ht*W.h;let X=h(l,W.la,W.la+.45);W.lit.value=X*(X<1&&e(l*60)>.3?.5:1)*(.94+.06*e(l*3+B));for(let st=0;st<Ia;st++){let _t=B*Ia+st,dt=_t*3,Nt=l-W.t-pl[_t][3]*W.dur;if(Nt<0||Nt>1.1||!W.c){Zs[dt]=Zs[dt+1]=Zs[dt+2]=0;continue}let zt=(1-Nt/1.1)*(.6+.4*e(l*23+st));fl[dt]=W.c[0]+pl[_t][0]*W.c[2]*(1+Nt*.5),fl[dt+1]=W.y0+pl[_t][3]*W.h+Nt*.7,fl[dt+2]=W.c[1]+pl[_t][2]*W.c[2]*(1+Nt*.5),Zs[dt]=zt,Zs[dt+1]=zt*.72,Zs[dt+2]=zt*.3}}Iu.geometry.attributes.position.needsUpdate=Iu.geometry.attributes.color.needsUpdate=!0;for(let B=0;B<Ys;B++){let W=Cg[B],ht=m(h(l,W.t,W.t+.8)),X=B*3,st=W.y+.16*e(l*.8+W.p)-(1-ht)*.9,_t=f(h(l<15?u-W.z:Math.hypot(u-W.z,x-W.x),3.2,6)),dt=ht*_t*(B<78?1-f(h(l,15.8,17.4)):1-f(h(W.x*e(H)+(W.z-Xt)*n(H),0,3)));Gn.position.set(W.x+.07*e(l*.5+W.p*2),st,W.z),Gn.rotation.set(0,0,.04*e(l*.7+W.p)),Gn.scale.setScalar(r(.001,dt*W.s)),Gn.updateMatrix(),Tr.setMatrixAt(B,Gn.matrix);let Nt=dt*h(l,W.t+.45,W.t+.7)*(.82+.12*e(l*9+W.p*5)+.06*e(l*23+W.p));ol[X]=cl[X]=Gn.position.x,ol[X+1]=cl[X+1]=st+.3*W.s,ol[X+2]=cl[X+2]=W.z,ll[X]=Nt*.62,ll[X+1]=Nt*.33,ll[X+2]=Nt*.07,hl[X]=Nt,hl[X+1]=Nt*.7,hl[X+2]=Nt*.26}Tr.instanceMatrix.needsUpdate=!0;for(let B of[Bf,Cu])B.geometry.attributes.position.needsUpdate=B.geometry.attributes.color.needsUpdate=!0;let M=h(l,Z+1,Z+2.4);for(let B=0;B<ul;B++){let W=Pg[B],ht=B*3,X=x-9.8*e(H),st=u-9.8*n(H);vs[ht]=X-6.5+ie(W[0]+.6*e(l*.4+W[3])-X,13),vs[ht+1]=ie(W[1]+l*W[4],8),vs[ht+2]=st-9.5+ie(W[2]-st,19);let _t=o((Math.hypot(u-vs[ht+2],x-vs[ht])-1.2)/1.5)*(l<0?o((vs[ht+2]-Be)*2):1),dt=M*_t*r(0,e(l*1.3+W[3]*4))**1.5*e(vs[ht+1]/8*t);dl[ht]=dt,dl[ht+1]=dt*.76,dl[ht+2]=dt*.34}if(Pu.geometry.attributes.position.needsUpdate=Pu.geometry.attributes.color.needsUpdate=!0,La){let B=f(h(l,.2,3.5));La.material.color.setRGB(.2+.36*B,.24+.36*B,.42+.36*B),La.userData.g.material.opacity=.34*B*(.93+.07*e(l*1.1))}let C=24,D=ie(l-2.5,C)/15,N=c(34,-40,D),O=l>2.5&&D<1;ml&&(ml.visible=O,ml.position.x=N);for(let B=0;B<gl;B++){let W=ie(B/gl+l*.35,1),ht=B*3,X=O&&ml?(1-W)*.17:0;_l[ht]=N-7.6+W*11,_l[ht+1]=Du+3.4+W*3.2+.3*e(B*3),_l[ht+2]=-94.7,xl[ht]=X*.8,xl[ht+1]=X*.85,xl[ht+2]=X}Nu.geometry.attributes.position.needsUpdate=Nu.geometry.attributes.color.needsUpdate=!0;for(let B=0;B<Uu;B++){let W=Ig[B],ht=W[0]+l*(.22+.1*W[1]),X=5+3*W[1]+.6*e(l*.4+W[0]),st=(1-f(h((n(ht)*e(H)+e(ht)*n(H))*X,1.5,4)))*m(h(l,16.6+W[2]*2.6,17.6+W[2]*2.6));Gn.position.set(n(ht)*X,1.8+W[2]*7+.5*e(l*.7+W[0]*3),Xt+e(ht)*X*.8),Gn.rotation.set(.35*e(l*3+W[0]),-ht+t/2+.3*e(l*1.3),.35*e(l*2.1+W[0]*2)),Gn.scale.setScalar(r(.001,st)),Gn.updateMatrix(),vl.setMatrixAt(B,Gn.matrix)}vl.instanceMatrix.needsUpdate=!0}let wl=1100,fn={y:12.75,z:Xt+4.2,s:1},Tl={},ni=null;function Fg(l){let u=l?1024:1600,x=l?850:570,M=l?10:15.6,C='"MagicEn","Magic","ZCOOL KuaiLe",cursive',D=()=>{let K=document.createElement("canvas");return K.width=u,K.height=x,[K,K.getContext("2d",{willReadFrequently:!0})]},N=(l?[["Merry",175,270,880,-.05],["Christmas",455,270,950,-.05],[g,735,150,E?520:690,0]]:[["Merry Christmas",200,280,1480,-.028],[g,465,150,820,0]]).map(([K,nt,Rt,ee,Ct])=>({t:K,y:nt,s:Rt,mw:ee,rot:Ct})),[O,B]=D(),[W,ht]=D(),X=0,st=N.reduce((K,nt)=>K+[...nt.t].length+1,0);for(let K of N){let nt=K.s;do B.font=`${nt}px ${C}`,nt-=3;while(B.measureText(K.t).width>K.mw);let Rt=B.measureText(K.t);K.w=Rt.width,K.a=X,K.n=[...K.t].length+1,X+=K.n;let ee=(Rt.actualBoundingBoxAscent-Rt.actualBoundingBoxDescent)/2;for(let[Ct,se]of[[B,[0]],[ht,[44,16]]])for(let Ne of se)Ct.save(),Ct.font=B.font,Ct.textAlign="center",Ct.fillStyle="#fff",Ct.shadowColor="#fff",Ct.shadowBlur=Ne,Ct.translate(u/2,K.y),Ct.rotate(K.rot),Ct.lineWidth=K.s*.022,Ct.lineJoin="round",Ct.strokeStyle="#fff",Ct.strokeText(K.t,0,ee),Ct.fillText(K.t,0,ee),Ct.restore()}let _t=N[N.length-1],dt=_t.w/2+34,Nt=s(l?210:330,u/2-40-dt);for(let[K,nt]of[[B,0],[ht,26]]){K.save(),K.shadowColor="#fff",K.shadowBlur=nt,K.strokeStyle=K.fillStyle="#fff",K.lineWidth=7,K.lineCap="round";let Rt=_t.y;if(Nt>70)for(let Ct of[-1,1]){let se=Ne=>u/2+Ct*(dt+Nt*Ne);K.beginPath(),K.moveTo(se(0),Rt),K.bezierCurveTo(se(.3),Rt-40,se(.55),Rt+36,se(.8),Rt-4),K.bezierCurveTo(se(1),Rt-32,se(1),Rt+30,se(.86),Rt+13),K.stroke();for(let[Ne,Ze,nn]of[[.36,-32,6],[.62,32,6]])K.beginPath(),K.arc(se(Ne),Rt+Ze,nn,0,7),K.fill()}let ee=(Ct,se,Ne)=>{K.beginPath();for(let Ze=0;Ze<8;Ze++){let nn=-t/2+Ze*t/4,Wn=Ze%2?Ne*.26:Ne;K.lineTo(Ct+n(nn)*Wn,se+e(nn)*Wn)}K.fill()};(l?[[96,120,30],[930,96,34],[905,250,18],[60,300,18]]:[[44,120,30],[1552,90,34],[1500,350,20],[110,360,22]]).forEach(Ct=>ee(...Ct)),K.restore()}let zt=B.getImageData(0,0,u,x).data,ce=ht.getImageData(0,0,u,x).data,fe=new Uint8Array(u*x*4),we=[],Fe=new Float32Array(u*x),Ke=(K,nt)=>nt<0||nt>=x||K<0||K>=u?0:zt[(nt*u+K)*4+3],gn=(N[N.length-2].y+_t.y*2)/3;for(let K=4;K<u-4;K++)for(let nt=1;nt<x;nt++)if(!(nt>gn&&a(K-u/2)>_t.w/2+8)&&Ke(K,nt)>128&&Ke(K,nt-1)<=128&&Ke(K,nt+10)>128&&Ke(K,nt-14)<=128){if((Ke(K-4,nt+5)>128)+(Ke(K+4,nt+5)>128)<2)continue;let ee=9+3*e(K*.23)+2.5*e(K*.61);for(let Ct=-6;Ct<ee;Ct++){let se=nt+Ct;se>=0&&(Fe[se*u+K]=1)}}{let K=new Float32Array(Fe.length);for(let nt=0;nt<2;nt++){for(let Rt=2;Rt<x-2;Rt++)for(let ee=2;ee<u-2;ee++){let Ct=0;for(let se=-2;se<=2;se++)Ct+=Fe[Rt*u+ee+se]+Fe[(Rt+se)*u+ee];K[Rt*u+ee]=Ct/10}Fe.set(K)}}let Vn=(()=>{let K=l?.42:.38,nt=Math.round(u*K),Rt=Math.round(x*K),ee=document.createElement("canvas");ee.width=nt,ee.height=Rt;let Ct=ee.getContext("2d",{willReadFrequently:!0}),se=[],Ne=()=>{let Ve=Ct.getImageData(0,0,nt,Rt).data,Ge=new Uint8Array(nt*Rt),je=nt,yn=0,Fn=Rt,vn=0;for(let Je=2;Je<Rt-2;Je++)for(let sn=2;sn<nt-2;sn++)Ve[(Je*nt+sn)*4+3]>110&&(Ge[Je*nt+sn]=1,sn<je&&(je=sn),sn>yn&&(yn=sn),Je<Fn&&(Fn=Je),Je>vn&&(vn=Je));if(yn<je)return;let Xn=[-nt,-nt+1,1,nt+1,nt,nt-1,-1,-nt-1];for(let Je=!0,sn=0;Je&&sn<60;sn++){Je=!1;for(let _i of[0,1]){let Br=[];for(let sr=Fn;sr<=vn;sr++)for(let qa=je;qa<=yn;qa++){let Rs=sr*nt+qa;if(!Ge[Rs])continue;let rn=Xn.map(ls=>Ge[Rs+ls]),os=0,Ya=0;for(let ls=0;ls<8;ls++)os+=rn[ls],!rn[ls]&&rn[(ls+1)%8]&&Ya++;os<2||os>6||Ya!==1||(_i?rn[0]&&rn[2]&&rn[6]||rn[0]&&rn[4]&&rn[6]:rn[0]&&rn[2]&&rn[4]||rn[2]&&rn[4]&&rn[6])||Br.push(Rs)}if(Br.length){Je=!0;for(let sr of Br)Ge[sr]=0}}}let gi=new Set;for(let Je=Fn;Je<=vn;Je++)for(let sn=je;sn<=yn;sn++)Ge[Je*nt+sn]&&gi.add(Je*nt+sn);let Ni=Je=>Xn.reduce((sn,_i)=>sn+(gi.has(Je+_i)?1:0),0),As=-1,fp=1e9;for(let Je of gi){let sn=Je%nt*1+(Je/nt|0)*.55+(Ni(Je)===1?0:24);sn<fp&&(fp=sn,As=Je)}let lc=0,cc=-1,Xa=[],pp=()=>{(Xa.length>4||!se.length&&Xa.length)&&se.push(Xa),Xa=[]};for(;As>=0;){gi.delete(As);let Je=As%nt,sn=As/nt|0;Xa.push([Je,sn]);let _i=-1,Br=-9;for(let Rs of Xn){let rn=As+Rs;if(!gi.has(rn))continue;let os=rn%nt-Je,Ya=(rn/nt|0)-sn,ls=Math.hypot(os,Ya),mp=(os*lc+Ya*cc)/ls;mp>Br&&(Br=mp,_i=rn)}if(_i<0){pp();let Rs=1e9;for(let rn of gi){if(Ni(rn)===0)continue;let os=Math.hypot(rn%nt-Je,(rn/nt|0)-sn)+(Ni(rn)===1?0:5);os<Rs&&(Rs=os,_i=rn)}if(_i<0)break;lc=cc=0,As=_i;continue}let sr=_i%nt-Je,qa=(_i/nt|0)-sn;lc=lc*.75+sr*.25,cc=cc*.75+qa*.25,As=_i}pp()};for(let Ve of N){B.font=B.font.replace(/^[\d.]+px/,"10px");let Ge=Ve.s;do B.font=`${Ge}px ${C}`,Ge-=3;while(B.measureText(Ve.t).width>Ve.mw);let je=B.font,yn=B.measureText(Ve.t),Fn=(yn.actualBoundingBoxAscent-yn.actualBoundingBoxDescent)/2,vn=[...Ve.t];vn.forEach((Xn,gi)=>{if(Xn===" ")return;let Ni=-yn.width/2+B.measureText(vn.slice(0,gi+1).join("")).width-B.measureText(Xn).width;Ct.clearRect(0,0,nt,Rt),Ct.save(),Ct.scale(K,K),Ct.translate(u/2,Ve.y),Ct.rotate(Ve.rot),Ct.font=je,Ct.fillStyle="#fff",Ct.lineWidth=Ve.s*.022,Ct.lineJoin="round",Ct.strokeStyle="#fff",Ct.strokeText(Xn,Ni,Fn),Ct.fillText(Xn,Ni,Fn),Ct.restore(),Ne()})}Ct.clearRect(0,0,nt,Rt),Ct.drawImage(O,0,0,nt,Rt);{let Ve=N[N.length-1];Ct.save(),Ct.scale(K,K),Ct.globalCompositeOperation="destination-out";for(let Ge of N)Ct.save(),Ct.translate(u/2,Ge.y),Ct.rotate(Ge.rot),Ct.fillRect(-Ge.w/2-8,-Ge.s*.62,Ge.w+16,Ge.s*1.24),Ct.restore();Ct.restore()}Ne();let Ze=[],nn=0,Wn=null;for(let Ve of se){let Ge=Ve.map((je,yn)=>{let Fn=0,vn=0,Xn=0;for(let gi=-3;gi<=3;gi++){let Ni=Ve[yn+gi];Ni&&(Fn+=Ni[0],vn+=Ni[1],Xn++)}return[Fn/Xn,vn/Xn]});if(Wn){let je=Math.hypot(Ge[0][0]-Wn[0],Ge[0][1]-Wn[1]),yn=r(2,Math.round(je/3)),Fn=s(16,je*.22);for(let vn=1;vn<yn;vn++){let Xn=vn/yn;nn+=je*.42/yn,Ze.push([c(Wn[0],Ge[0][0],Xn),c(Wn[1],Ge[0][1],Xn)-e(Xn*t)*Fn,nn,0])}}for(let je of Ge)nn+=1,Ze.push([je[0],je[1],nn,1]);Wn=Ge[Ge.length-1]}let ai=new Float32Array(nt*Rt).fill(-1),ir=new Float32Array(nt*Rt),ws=[];se.length&&Ze.forEach(Ve=>{if(!Ve[3])return;let Ge=Math.round(Ve[1])*nt+Math.round(Ve[0]);ai[Ge]<0&&(ai[Ge]=Ve[2]/nn,ws.push(Ge))});for(let Ve=1;ws.length&&Ve<90;Ve++){let Ge=[];for(let je of ws){let yn=je%nt;for(let Fn of Ve%3?[1,-1,nt,-nt]:[1,-1,nt,-nt,nt+1,nt-1,-nt+1,-nt-1]){let vn=je+Fn;vn<0||vn>=ai.length||a(vn%nt-yn)>1||ai[vn]>=0||(ai[vn]=ai[je],ir[vn]=Ve,Ge.push(vn))}}ws=Ge}let Or=[],Ts=0;for(let Ve=0;Ve<wl;Ve++){let Ge=Ve/(wl-1)*nn;for(;Ts<Ze.length-2&&Ze[Ts+1][2]<Ge;)Ts++;let je=Ze[Ts],yn=Ze[s(Ze.length-1,Ts+1)],Fn=o((Ge-je[2])/r(.001,yn[2]-je[2]));Or.push([c(je[0],yn[0],Fn)/K,c(je[1],yn[1],Fn)/K])}return{bins:Or,strokes:se.length,at:(Ve,Ge)=>{let je=s(Rt-1,Math.floor(Ge*K))*nt+s(nt-1,Math.floor(Ve*K));return ai[je]<0?1:(ai[je]+s(ir[je]*.0055,.1))/1.1}}})(),Pn=0;for(let K=0;K<x;K++){for(;Pn<N.length-1&&K>(N[Pn].y+N[Pn+1].y)/2;)Pn++;let nt=N[Pn];for(let Rt=0;Rt<u;Rt++){let ee=(K*u+Rt)*4,Ct=Vn.at(Rt,K),se=((x-1-K)*u+Rt)*4;fe[se]=zt[ee+3],fe[se+1]=o(Ct)*255+.5,fe[se+2]=ce[ee+3],fe[se+3]=o((Fe[K*u+Rt]-.3)*3.2)*255,zt[ee+3]>150&&Rt%5===0&&K%5===0&&we.push([Ct,(Rt/u-.5)*M,(.5-K/x)*M*x/u])}}we.sort((K,nt)=>K[0]-nt[0]);let ri=new hr(fe,u,x);ri.minFilter=ri.magFilter=Bn,ri.needsUpdate=!0;let In=new he(new hn(M,M*x/u,40,20),new ti({transparent:!0,depthWrite:!1,blending:ko,blendSrc:Go,blendDst:Ma,uniforms:{t:{value:ri},p:{value:0},T:{value:0}},vertexShader:"varying vec2 v;uniform float T;void main(){v=uv;vec3 q=position;q.z+=.14*sin(q.x*.7+T*1.1);q.y+=.07*sin(q.x*.9-T*1.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float p,T;float n(vec2 q){return sin(q.x*31.+T*2.)*sin(q.y*27.-T*1.6)*.5+.5;}
   void main(){vec4 s=texture2D(t,v);float P=p*1.1,a=max(P-s.g,0.),vis=smoothstep(s.g,s.g+.012,P),hot=exp(-a*42.),em=exp(-a*8.)*(.82+.18*sin(T*31.+v.x*80.+v.y*50.));
   vec3 gold=mix(vec3(1.,.70,.26),vec3(1.,.92,.64),smoothstep(.2,.8,v.y*.5+n(v*1.3)*.5));vec3 c=mix(gold,vec3(1.,.50,.12),em*.6);c=mix(c,vec3(1.25,1.18,1.),hot);float cool=smoothstep(.1,.26,a);c=mix(c,vec3(.95,.975,1.),s.a*cool);float core=max(s.r*vis,s.a*vis*cool),gl=s.b*vis*(.40+.1*n(v)+em*.6+hot*1.3);
   float sh=exp(-pow((v.x+v.y*.35-fract(T/5.5)*2.2+.35)*8.,2.))*step(1.,p);c+=vec3(.5,.42,.25)*sh*s.r;gl+=sh*s.b*.35;
   gl_FragColor=vec4(c*core+vec3(1.,.54,.14)*gl*(1.-core),core*.95);}`}));In.position.set(0,fn.y,fn.z),In.renderOrder=5,w.add(In);let Qe=Vn.bins.map(([K,nt])=>[(K/u-.5)*M,(.5-nt/x)*M*x/u]);return{m:In,pts:we,bins:Qe,w:M,h:M*x/u}}let ii=new On,Bu=()=>({ty:ss?7.9:7.7,dz:ss?0:.6});function Og(){ni=Tl[ss]||(Tl[ss]=Fg(ss));for(let W in Tl)Tl[W].m.visible=!1;let l=Bu();ii.fov=I.fov,ii.aspect=I.aspect,ii.near=.1,ii.far=260,ii.updateProjectionMatrix(),ii.position.set(Jt(ae)*.92,2.5,ae+l.dz),ii.lookAt(0,l.ty,Xt),ii.updateMatrixWorld();let u=(W,ht)=>{let X=new k(W,ht,.5).unproject(ii).sub(ii.position);return X.multiplyScalar((fn.z-ii.position.z)/X.z).add(ii.position)},x=new k(0,bt*1.04+1.05,Xt).project(ii).y,M=x+.03,C=ss?1-2*r(58,innerHeight*.05)/innerHeight:.95,D=u(0,M).y,N=u(0,C).y,O=(M+C)/2,B=u(.95,O).x-u(-.95,O).x;fn.s=s((N-D)/ni.h,B/ni.w),fn.y=D+(N-D)*(ss?.52:.5),ni.m.position.set(0,fn.y,fn.z),ni.m.scale.setScalar(fn.s)}let Cn=21.5,ns=28.6,zu=l=>{let u=o(l*1.21)*(wl-1),x=Math.floor(u),M=ni.bins[x],C=ni.bins[s(wl-1,x+1)];return[c(M[0],C[0],u-x)*fn.s,fn.y+c(M[1],C[1],u-x)*fn.s,fn.z+.15]},Al=l=>{let u=t/2+l*t*2*5,x=.5+l*bt*.98,M=on*(1-l*.93)+.3;return[n(u)*M,x,Xt+e(u)*M]},Oa=(l,u,x,M=0)=>[c(l[0],u[0],x),c(l[1],u[1],x)+e(x*t)*M,c(l[2],u[2],x)];function Ba(l){let u=ut(l),x=[Jt(u)+.45*e(l*2.3)*h(l,1.6,3),.95+.3*e(l*3.1)+c(.55,0,h(l,1.4,3)),u];if(l<0){let N=l<-2.6?Oa([.5*n(l*1.9),1.95+.35*e(l*2.6),Be+.75],[jn[0],jn[1]+.12,Be+.6],f(h(l,-3.3,-2.6))):[jn[0]+.13*e((l+2.6)*8.6),jn[1]+.12*n((l+2.6)*8.6),Be+.3+.3*a(n((l+2.6)*t/.366))],O=f(h(l,-1.5,0));return Oa(N,[0,1.5,4],O)}if(l<1.4)return[.5*e(l*2.6)*(1-l/1.4)+0,1.5+.3*e(l*3.1),4+l*1.43];if(l<14)return x;let M=Al(0);if(l<14.9)return Oa(x,M,f(h(l,14,14.9)));if(l<17.1)return Al(f(h(l,14.9,17.1)));let C=fn.s,D=[1.9*C*e(l*1.5),fn.y+.75*C*e(l*3),fn.z+.15];return pe.k>0&&(D[0]=c(D[0],pe.x,pe.k),D[1]=c(D[1],pe.y,pe.k)),l<18?Oa(Al(1),D,f(h(l,17.1,18)),.7):l<Cn?Oa(D,zu(0),f(h(l,Cn-.6,Cn)),.3):zu((l-Cn)/(ns-Cn))}let Rl=150,Cl=new Float32Array(Rl*3),Pl=new Float32Array(Rl*3),Bg=Array.from({length:Rl},()=>[d(),d()-.5,d()-.5,d()-.5,d()*7]),Il=Vt(Cl,Pl,.15),zg=l=>{let u=new Zn(new zn({map:Tt,color:"#ffd58a",blending:wn,transparent:!0,depthWrite:!1,fog:!1}));return u.scale.setScalar(l),w.add(u),u},Ll=zg(1.7),Ar=new Zn(new zn({map:ft,color:"#fffbe8",blending:wn,transparent:!0,depthWrite:!1,fog:!1}));Ar.scale.setScalar(.5),w.add(Ar);let za=340,Gf=new Float32Array(za*3),Dl=new Float32Array(za*3),Hg=["#ffd27a","#ffb75a","#fff0c4","#ff8f6b","#a5dcc4"].map(l=>new ge(l)),Vf=[];for(let l=0;l<za;l++){let u=l/za,x=Al(u),M=.93;Gf.set([x[0]*M,x[1],Xt+(x[2]-Xt)*M],l*3),Vf.push([u,Hg[l%5],d()*7])}let kg=Vt(Gf,Dl,.4),Nl=460,Ul=new Float32Array(Nl*3),Ks=new Float32Array(Nl*3),Gg=Array.from({length:Nl},()=>[d(),d()-.5,d(),d()-.5,.9+d()*1.3]),Hu=Vt(Ul,Ks,.2),ku=_?230:420,Ha=new Si(new hn(.11,.11),new Hn({map:Tt,depthWrite:!1,color:"#f6f9ff",side:mn,transparent:!0,opacity:.9,fog:!1}),ku),Vg=Array.from({length:ku},()=>[d()*18,d()*13,d()*22,.45+d()*.6,d()*7,.55+d()*.95]),Rr=new cn;Ha.frustumCulled=!1,w.add(Ha);let Fl=(l,u=.3)=>(l.traverse(x=>{x.isMesh&&(x.material=x.material.clone(),x.material.fog=!1,x.castShadow=x.receiveShadow=!1,x.material.emissive&&x.material.emissive.copy(x.material.color).multiplyScalar(u))}),l),lS=(l,u,x,M=0)=>(l.position.set(u,x,M),l),is=new Me;w.add(is);let Gu=[];{let l=new Me,u=(x,M,C=0)=>{let D=z(x,M,.08);D.position.z=C,l.add(D)};u(Y([[-.1,.04],[1.5,.04],[1.74,.26],[1.68,.32],[1.45,.12],[-.1,.12]]),"#e6bd68");for(let x of[.25,1.1])u(Y([[x,.1],[x+.07,.1],[x+.07,.34],[x,.34]]),"#e6bd68");u($(.36,.44,.16,1.1),"#b98a4e",-.1),u($(.31,.37,.68,.98),"#cf4a42",-.03),u($(.18,.19,.76,1.27),"#ffffff",.05),u($(.125,.11,.79,1.4),"#f1c9a6",.08),u(Y([[.56,1.47],[.98,1.47],[.9,1.6],[.5,1.86],[.6,1.62]]),"#cf4a42",.06),u(Y([[.54,1.43],[1,1.43],[1,1.51],[.54,1.51]]),"#ffffff",.12),u($(.075,.075,.49,1.87),"#ffffff",.12),u(Y([[-.05,.34],[.02,1],[.2,1.06],[.32,.66],[1.12,.6],[1.36,.92],[1.56,.96],[1.46,.55],[1.24,.3],[.1,.28]]),"#b5333a",.12),u(Y([[.34,.62],[1.12,.56],[1.13,.63],[.33,.7]]),"#e6bd68",.2),is.add(Fl(At(l),.42))}for(let l=0;l<4;l++){let u=Fl(At(Pt()),.42),x=new Me;x.add(u),x.position.set(2.7+l*1.18,.1,l%2*.4),is.add(x),Gu.push(x)}is.add(new dr(new tn().setFromPoints([[1.5,.8],[2.7,1],[3.9,1.02],[5.1,1.02],[6.3,1.05]].map(l=>new k(l[0],l[1],.2))),new Ns({color:"#e6bd68",fog:!1})));{let l=new Zn(new zn({map:ft,color:"#ff5a48",blending:wn,transparent:!0,depthWrite:!1,fog:!1}));l.scale.setScalar(.75),l.position.set(.72,1.2,.2),Gu[3].add(l)}is.scale.setScalar(1.6);let Wf=l=>{if(l<6)return-1;if(l<12)return(l-6)/6;let u=l-32;if(u<0)return-1;let x=u%17/8.5;return x<1?x:-1},Vu=l=>[c(-36,32,l),17.3+3.1*e(l*t)+.35*e(l*24),-98],Ol=130,Bl=new Float32Array(Ol*3),Qs=new Float32Array(Ol*3),Wg=Array.from({length:Ol},()=>[d(),d()-.5,d(),d()*7]),Wu=Vt(Bl,Qs,.85),si=new Me,zl=[];w.add(si);{let l=new Me,u=(x,M,C)=>{let D=z(x,M,.04);D.position.z=C,l.add(D)};u($(.3,.42),"#f3ece0",0),u($(.2,.28,0,-.08),"#ddd0ba",.04),u($(.27,.22,0,.36),"#f3ece0",.05),u(Y([[-.25,.46],[-.2,.68],[-.08,.54]]),"#f3ece0",.05),u(Y([[.25,.46],[.2,.68],[.08,.54]]),"#f3ece0",.05);for(let x of[-1,1])u($(.1,.1,x*.11,.38),"#ffffff",.09),u($(.055,.055,x*.11,.38),"#2b2f40",.12);u(Y([[-.04,.31],[.04,.31],[0,.22]]),"#e0a03f",.13),u(Y([[-.27,-.86],[.27,-.86],[.27,-.5],[-.27,-.5]]),"#fbf3e0",.08),u(Y([[-.27,-.5],[.27,-.5],[0,-.7]]),"#e6d8ba",.12),u($(.055,.055,0,-.69),"#b5333a",.16),si.add(Fl(At(l),.35));for(let x of[-1,1]){let M=new bi;M.moveTo(0,.16),M.bezierCurveTo(x*.4,.46,x*.95,.36,x*1.15,.08),M.lineTo(x*.98,.03),M.lineTo(x*.96,-.12),M.lineTo(x*.76,-.1),M.lineTo(x*.7,-.24),M.lineTo(x*.5,-.17),M.lineTo(x*.4,-.29),M.lineTo(0,-.14),M.closePath();let C=z(M,"#e4d7c1",.04),D=new Me;D.add(Fl(At(C),.35)),D.position.set(x*.2,.1,0),si.add(D),zl.push([D,x])}}let Xg=l=>{if(l>8.6&&l<12.2)return[(l-8.6)/3.6,0];let u=l-38;if(u<0)return null;let x=u%19/7;return x<1?[x,1]:null};si.traverse(l=>{l.isMesh&&(l.material=new Hn({color:l.material.color.clone().multiplyScalar(.92),map:v,fog:!1}))});let Hl=(()=>{let l=document.createElement("canvas");l.width=256,l.height=16;let u=l.getContext("2d"),x=u.createLinearGradient(0,0,256,0);x.addColorStop(0,"#ffffff00"),x.addColorStop(.85,"#ffffffaa"),x.addColorStop(1,"#fff"),u.fillStyle=x,u.beginPath(),u.moveTo(0,8),u.lineTo(246,3),u.arc(248,8,5,-t/2,t/2),u.closePath(),u.fill();let M=new Zn(new zn({map:new hi(l),color:"#fff3d6",blending:wn,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));return M.scale.set(26,.95,1),at.add(M),M})(),js=5,kl=new Si(new hn(.62,.62),new Hn({map:Tt,color:"#c4d2ec",transparent:!0,opacity:.5,depthWrite:!1}),(Nn.length+1)*js);kl.frustumCulled=!1,w.add(kl);let ys=4.4,Gl=[],Cr=new Me;Cr.position.set(0,.06,Xt),w.add(Cr);{let l=new Me;for(let D of[ys-.13,ys+.13]){let N=new he(new Io(D,.022,5,96),G("#4a4f63"));N.rotation.x=t/2,N.position.y=.05,l.add(N)}for(let D=0;D<64;D++){let N=J(.42,.03,.09,"#7a5640"),O=D/64*t*2;N.position.set(n(O)*ys,.02,e(O)*ys),N.rotation.y=-O,l.add(N)}Cr.add(At(l));let u=(D,N)=>{for(let O of N)for(let B of[-.17,.17]){let W=new he(new Yi(.085,.085,.05,12),G("#2f3542"));W.rotation.x=t/2,W.position.set(O,.09,B),W.castShadow=!0,D.add(W)}},x=(D,N,O,B,W,ht,X)=>{let st=J(N,O,B,W);st.position.set(ht,X,0),D.add(st)};[()=>{let D=new Me;x(D,.85,.08,.34,"#2f3542",0,.16);let N=new he(new Yi(.15,.15,.5,14),G("#b5333a"));N.rotation.z=t/2,N.position.set(.15,.35,0),N.castShadow=!0,D.add(N),x(D,.3,.46,.34,"#b5333a",-.24,.42),x(D,.38,.05,.42,"#f7f9fc",-.24,.67),x(D,.17,.14,.35,"#ffd98a",-.24,.5);let O=new he(new Yi(.075,.05,.2,10),G("#e6bd68"));return O.position.set(.28,.58,0),D.add(O),u(D,[-.26,.02,.28]),D},...["#4d8683","#dba24f","#6d7fa8"].map((D,N)=>()=>{let O=new Me;return x(O,.62,.08,.32,"#2f3542",0,.16),x(O,.6,.22,.34,D,0,.3),[["#c0453f","#f0d08a"],["#3f7562","#f6f1e6"],["#e8d8b8","#b5333a"]][N].forEach((B,W)=>x(O,.2,.2,.2,B,-.14+W*.27,.47)),u(O,[-.18,.18]),O})].forEach(D=>{let N=new Me;N.add(At(D())),Cr.add(N),Gl.push(N)});let C=new Zn(new zn({map:Tt,color:"#ffd58a",blending:wn,transparent:!0,depthWrite:!1,fog:!1}));C.scale.setScalar(.9),C.position.set(.5,.36,0),Gl[0].add(C)}let Vl=90,Wl=new Float32Array(Vl*3),Xl=new Float32Array(Vl*3),qg=Array.from({length:Vl},()=>[d()*t*2,2.6+d()*4.6,.3+d()*8.2,d()*7,.05+d()*.12]),Xf=Vt(Wl,Xl,.26),tr=9,ka=46,ql=new Float32Array(tr*ka*3),er=new Float32Array(tr*ka*3),Yg=Array.from({length:tr*ka},()=>{let l=d()*t*2,u=d()*2-1,x=Math.sqrt(1-u*u);return[n(l)*x,u,e(l)*x,.35+d()*.65]}),Xu=Vt(ql,er,.13),Pr=[],qu=0,Yl=-9;function qf(l,u){let x=new k(l/innerWidth*2-1,1-u/innerHeight*2,.5).unproject(I).sub(I.position).normalize(),M=7;x.y<-.02&&(M=s(M,(I.position.y-.25)/-x.y)),De<-1&&(M=s(M,(I.position.z-Be-.22)/-x.z)),Pr[qu++%tr]={t:De,p:I.position.clone().addScaledVector(x,M)},Yl=De}let Ir=new cn,nr=0,Yf=(l,u)=>{l.rotation.y=u,l.position.set(-e(u)*Xt,0,Xt-n(u)*Xt)};function Zg(l){at.material.uniforms.T.value=l;let u=Wf(l);if(is.visible=u>=0,u<0&&(nr=ke),Yf(Wu,nr),u>=0){let X=Vu(u),st=Vu(u+.01),_t=X[2]-Xt;is.position.set(X[0]*n(nr)+_t*e(nr),X[1],Xt-X[0]*e(nr)+_t*n(nr)),is.rotation.y=nr,is.rotation.z=Math.atan2(st[1]-X[1],st[0]-X[0])*.7,Gu.forEach((dt,Nt)=>{dt.position.y=.1+.13*e(l*9+Nt*1.5),dt.rotation.z=.12*e(l*9+Nt*1.5+1)})}for(let X=0;X<Ol;X++){let st=Wg[X],_t=X*3,dt=ie(l*.5+st[0],1)*2.6,Nt=Wf(l-dt);if(Nt<0||l-dt<6){Qs[_t]=Qs[_t+1]=Qs[_t+2]=0;continue}let zt=Vu(Nt),ce=(1-dt/2.6)**1.6*(.5+.5*e(l*13+st[3]));Bl[_t]=zt[0]+st[2]*1.6,Bl[_t+1]=zt[1]+.5+st[1]*(.6+dt)-dt*dt*.35,Bl[_t+2]=-98.2,Qs[_t]=ce,Qs[_t+1]=ce*.8,Qs[_t+2]=ce*.45}Wu.geometry.attributes.position.needsUpdate=Wu.geometry.attributes.color.needsUpdate=!0;let x=Xg(l);if(si.visible=!!x,x){let[X,st]=x,_t=I.position.z;st?si.position.set(c(8.5,-6.5,X),6.4-3.1*e(X*t)+X*1.6,c(Xt-3,Xt+11,X)):si.position.set(Jt(_t-9)+c(-5,4.5,X),4.3-1.1*e(X*t)+X*1.2,_t-c(17,8,X));let dt=e(l*8.5);for(let[Nt,zt]of zl)Nt.rotation.z=zt*(.1+.62*dt);si.position.y-=dt*.1,si.rotation.z=(st?.16:-.16)*n(X*t),si.scale.setScalar(st?1.15:.85)}let M=6.3,C=Math.floor(l/M),D=X=>ie(e((C+1)*X)*4375.5,1),N=(l-C*M-D(12.9)*3.5)/.95;if(N>0&&N<1){let X=-.42-D(3.7)*.25,st=c(-62,34,D(78.2)),_t=c(74,102,D(37.7));Hl.position.set(st+n(X)*N*62,_t+e(X)*N*62,-128),Hl.material.rotation=X,Hl.material.opacity=e(N*t)*.95}else Hl.material.opacity=0;Ir.quaternion.copy(I.quaternion);let O=(X,st,_t,dt,Nt,zt,ce)=>{let fe=ie(l*.24+ce,1);Ir.position.set(st+fe*fe*.55+.08*e(l+ce*9),_t+fe*1.55*zt,dt),Ir.scale.setScalar(Nt*zt*f(h(Ir.position.distanceTo(I.position),7,13))*(.45+fe*1.7)*s(1,fe*7)*f(o((1-fe)*2.2))),Ir.updateMatrix(),kl.setMatrixAt(X,Ir.matrix)};Nn.forEach((X,st)=>{let _t=h(l,X[3]+1.1,X[3]+2)*(l>15.5||X[2]<I.position.z+1?1:0)*(X[2]>-56.5?1-Yu:1);for(let dt=0;dt<js;dt++)O(st*js+dt,X[0],X[1],X[2],_t,1,dt/js+st*.37)});let B=m(h(l,16.4,17.3));Cr.visible=B>0,Cr.scale.setScalar(r(.001,B));let W=t*.95-(l-16.4)*.42;Gl.forEach((X,st)=>{let _t=W+(st?.055:0)+st*.198;X.position.set(n(_t)*ys,.05+.012*a(e(l*9+st)),e(_t)*ys),X.rotation.y=-_t+t/2});{let X=W-.06;for(let st=0;st<js;st++)O(Nn.length*js+st,n(X)*ys,.85,Xt+e(X)*ys,B,.8,st/js)}kl.instanceMatrix.needsUpdate=!0;let ht=f(h(l,15.5,18));for(let X=0;X<Vl;X++){let st=qg[X],_t=X*3,dt=st[0]+l*st[4];Wl[_t]=n(dt)*st[1]+.4*e(l*.7+st[3]),Wl[_t+1]=st[2]+.45*e(l*.5+st[3]*2),Wl[_t+2]=Xt+e(dt)*st[1];let Nt=ht*r(0,e(l*1.4+st[3]*3))**2*.85;Xl[_t]=Nt,Xl[_t+1]=Nt*.8,Xl[_t+2]=Nt*.36}Xf.geometry.attributes.position.needsUpdate=Xf.geometry.attributes.color.needsUpdate=!0;for(let[X,st,_t]of ye)if(st==="snowman")X.rotation.z=.075*e(l*1.7+_t),X.position.y=X.userData.y+.05*a(e(l*1.7+_t));else{let dt=r(0,e(l*.9+_t*2.3))**6;X.rotation.z=-.13*dt}un.forEach((X,st)=>{let _t=ie(l-18-st*1.35,6.8)/.62,dt=l>18&&_t<1?e(_t*t):0;X.position.y=.05+dt*.34,X.rotation.z=dt*.13*(st%2?1:-1)}),$t.forEach((X,st)=>{X.position.x=X.userData.x+2.2*e(l*.09+st*1.7)});for(let X=0;X<tr*ka;X++){let st=Pr[X/ka|0],_t=Yg[X],dt=X*3,Nt=st?l-st.t:9;if(Nt<0||Nt>1.5){er[dt]=er[dt+1]=er[dt+2]=0;continue}let zt=(1-Math.exp(-Nt*3.2))*1.05*_t[3],ce=(1-Nt/1.5)**1.5*(.6+.4*e(l*21+X));ql[dt]=st.p.x+_t[0]*zt*(st.s||1),ql[dt+1]=st.p.y+_t[1]*zt*(st.s||1)-Nt*Nt*.32,ql[dt+2]=st.p.z+_t[2]*zt,er[dt]=ce,er[dt+1]=ce*.78,er[dt+2]=ce*.4}Xu.geometry.attributes.position.needsUpdate=Xu.geometry.attributes.color.needsUpdate=!0}if([Il,Xu,Pu,Iu].forEach(yl),pt.owl_body&&pt.owl_wing){si.clear(),zl.length=0;let l=N=>new Hn({map:St(N),alphaTest:.4,side:mn,color:"#cfd6ea",fog:!1}),u=pt.owl_body,x=pt.owl_wing,M=1.15,C=1.15,D=new he(new hn(M*u.w/u.h,M),l("owl_body"));D.position.z=.05,si.add(D);for(let N of[-1,1]){let O=new hn(C,C*x.h/x.w);O.translate(C*.46,0,0),N<0&&O.scale(-1,1,1);let B=new Me;B.add(new he(O,l("owl_wing"))),B.position.set(N*.16,.16,0),si.add(B),zl.push([B,N])}}if(pt.train){let u=.74*pt.train.w/pt.train.h,x=[[0,.292],[.292,.531],[.531,.764],[.764,1]],M=new T({map:St("train"),alphaTest:.45,side:mn,roughness:1,emissive:"#fff",emissiveMap:St("train"),emissiveIntensity:.25});Gl.forEach((C,D)=>{C.clear();let[N,O]=x[D],B=new hn((O-N)*u,.74,8,1),W=B.attributes.uv,ht=B.attributes.position;for(let st=0;st<W.count;st++)W.setX(st,c(O,N,W.getX(st))),ht.setZ(st,ht.getX(st)**2/8.8*-0);B.translate(0,.74/2+.03,0);let X=new he(B,M);X.castShadow=!0,C.add(X)})}let pi=29,Zf=new ge,Yu=0,Lr=0,Ms=0,Ss=1,Dr=0,Nr=0,ss=1;function Ur(l){let u=xt(l),x=ut(l),M=Math.floor(o((Ft-x)/(Ft-Ht))*le)*6*(l<1.35?0:1);Qt[0].geometry.setDrawRange(0,M),Qt[1].geometry.setDrawRange(0,M),Qt.plaza.scale.setScalar(r(.001,m(h(l,12.4,13.6))));for(let K of it){let nt=m(h(l,K.at,K.at+K.dur))*(K.g.position.z>-56.5?1-Yu:1);if(K.g.visible=nt>.001&&(l>15.5||K.g.position.z<u+4),!!K.g.visible)if(K.kind==="hinge")K.h.rotation.x=-(1-nt)*t/2;else if(K.kind==="pop")K.h.scale.setScalar(r(.001,nt));else if(K.kind==="magic")K.h.scale.y=r(.001,K.g.position.z>-56.5?1-Yu:1);else{let Rt=.55+.45*s(1,nt);K.h.scale.set(Rt,r(.001,nt),Rt)}}for(let K of mt){let nt=h(l,K.at,K.at+.3);K.m.color.set("#27304a").lerp(Zf.set("#ffc872"),nt*(nt<1&&e(l*70)>.2?.55:1))}for(let K of Lt){let nt=h(l,K.at,K.at+.35);K.m.color.set("#39404f").lerp(Zf.set("#ffe6b0"),nt),K.s.material.opacity=nt*.62}for(let K of br)K.m.material.opacity=f(h(l,K.at,K.at+.7))*.6;for(let K of te){K.line.material.opacity=h(l,K.at-.3,K.at)*.9;for(let nt=0;nt<K.n;nt++){let Rt=h(l,K.at+nt*.03,K.at+nt*.03+.15)*(.75+.25*e(l*2.4+nt*1.9)),ee=(K.o+nt)*3;be[ee]=Ae[ee]*Rt,be[ee+1]=Ae[ee+1]*Rt,be[ee+2]=Ae[ee+2]*Rt}}dn.geometry.attributes.color.needsUpdate=!0;for(let[K,nt]of Q)K.rotation.y=e(l*.8+nt)*.6;let C=Ba(l),D=h(l,Z+.3,Z+1.4)*(1-h(l,ns+.1,ns+.9)),N=1+.18*e(l*11);Ll.position.set(...C),Ar.position.set(...C),Ll.material.opacity=D*.95,Ar.material.opacity=D;let O=l>14?1.15:l<0?.2:c(.42,1,f(h(l,1.3,3.2)));Ll.scale.setScalar(1.7*N*O),Ar.scale.setScalar(.5*N*O),Il.material.size=.15*(l>14?1.8:1);for(let K=0;K<Rl;K++){let nt=Bg[K],Rt=ie(l*.9+nt[0]*1.2,1.2),ee=Ba(l-Rt),Ct=1-Rt/1.2,se=K*3;Cl[se]=ee[0]+nt[1]*(.12+Rt*1.5),Cl[se+1]=ee[1]+nt[2]*(.12+Rt*1.1)-Rt*Rt*.4,Cl[se+2]=ee[2]+nt[3]*(.12+Rt*1.5);let Ne=Ct*Ct*D*(.42+.38*e(l*17+nt[4]))*(l<0?.5:c(.35,1,h(l,1.3,2.4)));Pl[se]=Ne,Pl[se+1]=Ne*.55,Pl[se+2]=Ne*.13}Il.geometry.attributes.position.needsUpdate=Il.geometry.attributes.color.needsUpdate=!0;let B=f(h(l,14.9,17.1));for(let K=0;K<za;K++){let[nt,Rt,ee]=Vf[K],Ct=l-Yl,se=r(0,e(nt*22-l*2.1))**3,Ne=o((B-nt)*30)*(.42+.2*e(l*2.6+ee)+.6*se+(Ct>0&&Ct<2?1.2*Math.exp(-(((nt-Ct/1.6)*9)**2)):0)),Ze=K*3;Dl[Ze]=Rt.r*Ne,Dl[Ze+1]=Rt.g*Ne,Dl[Ze+2]=Rt.b*Ne}kg.geometry.attributes.color.needsUpdate=!0;let W=h(l,17,17.5);Yt[0].emissiveIntensity=.15+W*.85,Zt.material.opacity=W*(.7+.08*e(l*2)),Zt.scale.setScalar(7+.7*e(l*1.5)+5*(1-f(h(l,17,18.2)))*W);let ht=o((l-Cn)/(ns-Cn));ni.m.material.uniforms.p.value=ht,ni.m.material.uniforms.T.value=l,ni.m.visible=l>Cn;for(let K=0;K<Nl;K++){let nt=Gg[K],Rt=K*3,ee=nt[4],Ct=Cn+nt[0]*(ns-Cn),se=ee+1.6,Ne=l-Ct,Ze=nt[0];if(Ne>ee&&l>ns){let Ts=l-ns+nt[2]*se*3,Ve=Math.floor(Ts/(se*3));Ne=Ts-Ve*se*3,Ze=ie(nt[0]*7.3+Ve*.381,1)}if(Ne<0||Ne>ee||l<Cn){Ks[Rt]=Ks[Rt+1]=Ks[Rt+2]=0;continue}let nn=ni.pts,Wn=nn[s(nn.length-1,Math.floor(Ze*nn.length))],ai=1-Ne/ee,ir=l-Ct<=ee,ws=ir?zu(Ze):[Wn[1]*fn.s,fn.y+Wn[2]*fn.s,fn.z+.2];Ul[Rt]=ws[0]+nt[1]*Ne*(ir?1.5:.9),Ul[Rt+1]=ws[1]-Ne*Ne*(ir?1.15:.55)+(nt[2]-.3)*Ne*(ir?1.6:.5),Ul[Rt+2]=ws[2]+.05+nt[3]*Ne;let Or=ai*(.6+.4*e(l*19+K));Ks[Rt]=Or,Ks[Rt+1]=Or*.72,Ks[Rt+2]=Or*.32}Hu.geometry.attributes.position.needsUpdate=Hu.geometry.attributes.color.needsUpdate=!0,bn.position.set(C[0],C[1]+.25,C[2]+.3),bn.intensity=D*(l>14?14:l<0?.9:c(2.2,6,h(l,1.3,3))),Xs.position.set(Jt(u-6),2.3,u-6),Xs.intensity=9*f(h(l,3,5))*(1-.4*h(l,13,15)),Ei.position.set(Jt(u-13),2.6,u-13),Ei.intensity=10*f(h(l,3.6,6)),Di.position.set(8.5*e(ke)-3*n(ke),5.2,Xt+8.5*n(ke)+3*e(ke)),Di.intensity=46*f(h(l,15,17)),Oe.position.set(3.6*e(ke),10.8,Xt+3.6*n(ke)),Oe.intensity=16*W+14*ht;let X=f(h(l,12.4,15.4)),st=u-9,_t=.035*e(l*4.2)*h(l,1.6,3)*(1-X),dt=c(Jt(st),0,X),Nt=c(c(2.35,2.95,h(l,1,4)),Bu().ty,X),zt=c(st,Xt,X),ce=Jt(u)*.92,fe=c(1.75,2.5,X)+_t,we=u+Bu().dz*X,Fe=h(l,pi+1,pi+9)*e((l-pi-1)*.16)*.3*Zu,Ke=ke=(Lr+Fe)*X,gn=ce-dt,Vn=fe-Nt,Pn=we-zt,ri=Math.hypot(gn,Pn)*Ss,In=Math.atan2(gn,Pn)+Ke;I.position.set(dt+e(In)*ri,r(.6,Nt+Vn*Ss+Ms*16),zt+n(In)*ri),I.lookAt(dt,Nt-Ms*5,zt),H=In,at.position.copy(I.position);let Qe=Math.round((u-9)*2)/2;Ee.target.position.set(0,0,Qe),Ee.position.set(-11,20,Qe+13);for(let K=0;K<ku;K++){let nt=Vg[K],Rt=I.position.x-9*e(H),ee=I.position.z-9*n(H);Rr.position.set(Rt-9+ie(nt[0]+e(l*.5+nt[4])*.5-Rt,18),ie(nt[1]-l*nt[3],13)-.2,ee-11+ie(nt[2]-ee,22)),Rr.quaternion.copy(I.quaternion);let Ct=Rr.position.distanceTo(I.position);Rr.scale.setScalar(nt[5]*o((Ct-.8)/1.6)),Rr.updateMatrix(),Ha.setMatrixAt(K,Rr.matrix)}Ha.instanceMatrix.needsUpdate=!0,$t.forEach((K,nt)=>{K.position.x+=0,K.rotation.z=.01*e(l*.4+nt)}),Zg(l),Ug(l),document.body.classList.toggle("done",l>pi)}function Jf(){let l=innerWidth,u=innerHeight;L.setSize(l,u),I.aspect=l/u,ss=l<u?1:0,I.fov=ss?o(2*Math.atan(.275/I.aspect)*180/t,52,74):54,I.updateProjectionMatrix(),Og()}addEventListener("resize",Jf),Jf();let mi=new Map,Ga=L.domElement,Va=0,Zl=null,$f=()=>{Ms=o(Ms,-.08,.5)},rs=!1,Jl=0,Zu=1,$l=document.createElement("div");$l.id="hint",document.body.appendChild($l);let Kf="",Jg=()=>rs&&(De<-2.65||De>17.6&&De<Cn-.62)?De<0?s(14,1+(-2.6-De)*9):8:(rs&&(rs=!1),1),Ju=()=>De>17.6&&De<Cn-.62,$g=()=>De<-2.7&&pn>Es-.6,$u=(l,u)=>new k(l/innerWidth*2-1,1-u/innerHeight*2,.5).unproject(I).sub(I.position).normalize(),Wa=170,Kl=new Float32Array(Wa*3),Ql=new Float32Array(Wa*3),jl=yl(Vt(Kl,Ql,.075)),Qf=Array.from({length:Wa},()=>({a:9,l:1,p:new k,v:new k,b:0}));jl.material.depthTest=!1,jl.renderOrder=8;let Kg=0,tc=null;function Ku(l,u,x=2){let M=De<-1?2.6:4.2;for(let C=0;C<x;C++){let D=Qf[Kg++%Wa];D.a=0,D.l=.5+Math.random()*.8,D.p.copy(I.position).addScaledVector($u(l+(Math.random()-.5)*7,u+(Math.random()-.5)*7),M),D.v.set(Math.random()-.5,Math.random()*.3-.25,Math.random()-.5).multiplyScalar(.42),D.b=.6+Math.random()*.4}}function Qg(l){for(let x=0;x<Wa;x++){let M=Qf[x],C=x*3;M.a+=l,M.v.y-=l*.5,M.p.addScaledVector(M.v,l);let D=o(1-M.a/M.l),N=D*D*M.b;Kl[C]=M.p.x,Kl[C+1]=M.p.y,Kl[C+2]=M.p.z,Ql[C]=N,Ql[C+1]=N*(.45+.4*D),Ql[C+2]=N*(.1+.5*D**4)}jl.geometry.attributes.position.needsUpdate=jl.geometry.attributes.color.needsUpdate=!0,pe.k=c(pe.k,pe.on&&Ju()?1:0,s(1,l*9)),Zu=c(Zu,mi.size?0:1,s(1,l*(mi.size?5:.4)));let u=pn<Es-.3?"":De<-2.9&&!rs?"Knock on the wall":De>18.1&&De<Cn-.8&&!rs?"Your finger is a wand. Wave it!":De>pi+2.5&&De<pi+8?"Drag to look around":"";u!==Kf&&(Kf=u,u&&($l.textContent=u),$l.style.opacity=u?1:0)}function jg(l,u){let x=new k,M=null,C=64;for(let N of[...un,...ye.map(O=>O[0])]){if(x.copy(N.position),x.y+=.7,x.project(I),x.z>1)continue;let O=Math.hypot((x.x+1)/2*innerWidth-l,(1-x.y)/2*innerHeight-u);O<C&&(C=O,M=N)}if(!M)return!1;Fa.set(M,De);let D=M.position.clone();for(let N=0;N<3;N++)Pr[qu++%tr]={t:De+N*.16,p:new k(D.x+(Math.random()-.5)*.6,.8+N*.75,D.z),s:.8+N*.45};return Yl=De,!0}Ga.addEventListener("pointerdown",l=>{mi.set(l.pointerId,[l.clientX,l.clientY]),Ga.setPointerCapture(l.pointerId),Va=0,Jl=0,Dr=Nr=0,Zl=[l.clientX,l.clientY]}),Ga.addEventListener("pointermove",l=>{let u=l.clientX,x=l.clientY;if(pn<Es)return;(!tc||Math.hypot(u-tc[0],x-tc[1])>5)&&((mi.size||l.pointerType==="mouse")&&Ku(u,x,mi.size?3:1),tc=[u,x]);let M=mi.get(l.pointerId);if(!M)return;let C=u-M[0],D=x-M[1];if(Jl+=Math.hypot(C,D),mi.set(l.pointerId,[u,x]),Ju()){let N=$u(u,x),O=(fn.z-I.position.z)/N.z;pe.on=!0,pe.x=I.position.x+N.x*O,pe.y=I.position.y+N.y*O,Jl>420&&(rs=!0);return}if(!(De<pi)){if(mi.size===1)Dr=-C*.0062,Nr=D*.002,Lr+=Dr,Ms+=Nr,$f();else if(mi.size===2){let[N,O]=[...mi.values()],B=Math.hypot(N[0]-O[0],N[1]-O[1]);Va&&(Ss=o(Ss*Va/B,.55,1.08)),Va=B}}});for(let l of["pointerup","pointercancel"])Ga.addEventListener(l,u=>{if(mi.delete(u.pointerId),Va=0,pe.on=!1,l!=="pointerup"||pn<Es-.6)return;let x=u.clientX,M=u.clientY,C=Zl&&Math.hypot(x-Zl[0],M-Zl[1])<9;if($g()){let D=$u(x,M),N=(Be+.1-I.position.z)/D.z;jn[0]=o(I.position.x+D.x*N,-.8,.8),jn[1]=o(I.position.y+D.y*N,.95,2.55),Ku(x,M,16),rs=!0;return}if(Ju()&&(Jl>40||C)){rs=!0,Ku(x,M,14);return}if(C){if(De>pi&&jg(x,M))return;if(qf(x,M),De>pi&&M<innerHeight*.55){let D=Pr[(qu-1)%tr];D.s=2.1}}});Ga.addEventListener("wheel",l=>{De>pi&&(Ss=o(Ss*(1+l.deltaY*8e-4),.55,1.08))},{passive:!0});let De=Z,Qu=0,ec=!1,jf=[],ju=0,nc=0,cS=[1.5,1.2,1],{TKW:tp,TKH:ep,HOLE:ic,NIGHT:t0}=window.__B;function td(l,u,x,M,C=0,D=.47){l.beginPath();for(let N=0;N<10;N++){let O=-Math.PI/2+C+N*Math.PI/5,B=N%2?M*D:M;l[N?"lineTo":"moveTo"](u+Math.cos(O)*B,x+Math.sin(O)*B)}l.closePath()}let bs=document.getElementById("ticket"),e0=bs.getContext("2d"),Es=3.3,pn=0,np=null;function ip(){let l=s(_?1.5:2,devicePixelRatio||1),u=innerWidth,x=innerHeight;if((bs.width!==Math.round(u*l)||bs.height!==Math.round(x*l))&&(bs.width=Math.round(u*l),bs.height=Math.round(x*l)),pn>=Es){bs.style.display="none";return}bs.style.display="block";let M=e0,C=h(pn,1,1.16),D=h(pn,1.75,Es),N=Math.exp(4.6*D*D*(1.6-.6*D)),O=s(u/tp,x/ep),B=pn>1&&pn<1.5?Math.exp(-(pn-1)*9)*e((pn-1)*46):0,W=O*N*(1+.012*e(s(pn,1)*t)-.03*B),ht=f(D),X=c(u/2+(ic[0]-tp/2)*O,u*.5,ht),st=c(x/2+(ic[1]-ep/2)*O,x*.6,ht),_t=B*.012;if(M.setTransform(l,0,0,l,0,0),M.globalCompositeOperation="source-over",M.fillStyle=t0,M.fillRect(0,0,u,x),M.save(),M.translate(X,st),M.rotate(_t),M.scale(W,W),M.imageSmoothingQuality="high",M.drawImage(np,-ic[0],-ic[1]),C>0){let dt=74*m(C),Nt=s(1,(pn-1.05)*2)*(1-.85*f(h(D,.3,.72)));if(M.globalCompositeOperation="lighter",Nt>0){for(let fe=0;fe<14;fe++){let we=fe*t/7+pn*.25+fe%3*.12,Fe=(330+150*e(fe*2.3+pn*3))*Nt,Ke=.05+.03*(fe%2),gn=M.createRadialGradient(0,0,dt*.4,0,0,Fe);gn.addColorStop(0,"rgba(255,214,130,.5)"),gn.addColorStop(1,"rgba(255,190,90,0)"),M.fillStyle=gn,M.beginPath(),M.moveTo(0,0),M.lineTo(n(we-Ke)*Fe,e(we-Ke)*Fe),M.lineTo(n(we+Ke)*Fe,e(we+Ke)*Fe),M.fill()}let ce=M.createRadialGradient(0,0,dt*.3,0,0,260);ce.addColorStop(0,`rgba(255,226,160,${.75*Nt})`),ce.addColorStop(1,"rgba(255,190,90,0)"),M.fillStyle=ce,M.fillRect(-260,-260,520,520)}M.globalCompositeOperation="destination-out",td(M,0,0,dt,0,.56),M.fillStyle="#000",M.fill(),M.globalCompositeOperation="source-over",M.lineJoin="round",M.lineWidth=5,M.strokeStyle="#fff3cf",td(M,0,0,dt+2,0,.56),M.stroke();let zt=pn-1.05;zt>0&&zt<1.3&&(M.save(),M.translate(90*zt,-150*zt+900*zt*zt),M.rotate(zt*5),M.scale(1,n(zt*7)),M.globalAlpha=1-h(zt,.8,1.3),td(M,0,0,72,0,.56),M.fillStyle="#4a639c",M.fill(),M.lineWidth=5,M.strokeStyle="#f3e6c9",M.stroke(),M.restore())}M.restore()}np=window.__B.tk,document.getElementById("again").onclick=()=>{De=Z,pn=0,rs=!1,jn[0]=0,jn[1]=1.72,Fa.clear(),Pr.length=0,Yl=-9,Lr=Ms=Dr=Nr=0,Ss=1},w.traverse(l=>{l.userData.v0=l.visible});let sp=[],rp=[],ap=new yi;{let l=[];w.traverse(u=>{l.push([u,u.visible]),u.visible=!0}),w.updateMatrixWorld(!0),w.traverse(u=>{if(!(u.isMesh||u.isSprite||u.isPoints||u.isLine))return;let x=u.material;!Array.isArray(x)&&x.transparent&&!x.isShaderMaterial&&!u.isPoints&&sp.push(u);for(let M=u;M;M=M.parent)if(M===Pe||M===at)return;u.isPoints||u.isInstancedMesh&&u.frustumCulled===!1&&u.position.z===0&&!u.parent||rp.push(u)}),l.forEach(([u,x])=>{u.visible=x})}let op=new Set(rp.filter(l=>l===Ha||l===Na||l===Fu||l===Ll||l===Ar||typeof Tr!="undefined"&&l===Tr?!1:l.isInstancedMesh?l.geometry.type==="PlaneGeometry":(ap.setFromObject(l),ap.max.z<Be-.3||l.isSprite&&l.parent!==w))),lp=null;function n0(){let l=De<-2.62;if(l!==lp){lp=l;for(let u of op)u.layers.mask=l?0:1}for(let u of sp)u.layers.mask=l&&op.has(u)||u.material.opacity<.006?0:1}let cp=0,ed=0,sc=0,hp=!1;function Fr(l){n0();let u=L.shadowMap;_&&(u.autoUpdate=!1,u.needsUpdate=l||cp%(De>pi?4:2)===0),cp++,L.render(w,I)}let nd=L.getContext(),i0=new Uint8Array(4),up=()=>nd.readPixels(0,0,1,1,nd.RGBA,nd.UNSIGNED_BYTE,i0),rc=()=>new Promise(l=>{let u=0,x=()=>{u||(u=1,l())};requestAnimationFrame(x),setTimeout(x,120)}),ac=_?[1.5,1.25,1,.8]:[2,1.5,1.2,1],as=0,oc=l=>{as=l,L.setPixelRatio(s(devicePixelRatio||1,ac[l]))};async function s0(){let l=window.__B.progress,u=performance.now(),x=new Set;l(.78),w.traverse(O=>{for(let B of[].concat(O.material||[]))for(let W of["map","normalMap","bumpMap","emissiveMap","alphaMap"])B[W]&&x.add(B[W])});let M=0;for(let O of x)L.initTexture(O),++M%3===0&&(await rc(),l(.78+.08*M/x.size));try{await Promise.race([L.compileAsync(w,I),new Promise(O=>setTimeout(O,6e3))])}catch{}l(.9);let C=[Z+.5,-1.6,2,3,4,5,6,9,14,15.4,17.4,22.5,28];for(let O=0;O<C.length;O++)De=C[O],Ur(De),Fr(!0),up(),await rc(),l(.9+.08*(O+1)/C.length);let D=()=>{let O=[];for(let B=0;B<5;B++){De=9+B*.016,Ur(De);let W=performance.now();Fr(B%2===0),up(),O.push(performance.now()-W)}return O.slice(1).sort((B,W)=>B-W)[2]},N=D();for(;N>13&&as<ac.length-1;){oc(as+1),D();let O=D();if(await rc(),O>N*.88){oc(as-1);break}N=O}window.__perf={warm:performance.now()-u|0,cost:+N.toFixed(1),pr:ac[as],lite:_},Fa.clear(),Pr.length=0,De=Z,Ur(De),Fr(!0),l(1)}function dp(l){let u=(l-Qu)/1e3,x=s(.05,u);if(Qu=l,!ec){if(jf.push(u),u<.4&&pn>Es&&(nc++,ed+=u,u>.0265&&ju++,nc>=40)){let M=ed/nc;sc?(M>sc*.92&&as&&(oc(as-1),hp=!0),sc=0):ju>20&&!hp&&as<ac.length-1&&(sc=M,oc(as+1)),nc=ju=ed=0}pn<Es+.1&&(pn+=x,ip()),pn>1&&(De+=x*Jg(x)),Qg(x),mi.size||(Lr+=Dr,Ms+=Nr,$f(),Dr*=.92,Nr*=.93),pn>.9&&(Ur(De),Fr())}requestAnimationFrame(dp)}s0().then(async()=>{for(;performance.now()-window.__B.t0<1200;)await rc();window.__B.started=!0,document.body.classList.add("go"),requestAnimationFrame(l=>{Qu=l,dp(l)}),window.__town={fps:jf,burst:qf,T:()=>De,yaw:()=>Lr,ticket(l){ec=!0,pn=l,De=Z+r(0,l-1),Ur(De),Fr(!0),ip()},seek(l,u=0,x=0,M=1){return ec=!0,pn=99,bs.style.display="none",De=l,Lr=u,Ms=x,Ss=M,Ur(l),Fr(!0),L.info.render},perf:window.__perf,play(){ec=!1}}})}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
