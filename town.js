(()=>{var gg=0,Kf=1,_g=2;var Ir=1,pu=2,Fo=3,$s=0,qn=1,mn=2,Lr=0,Oo=1,Rn=2,jf=3,Qf=4,pl=5;var Dr=100,xg=101,vg=102,yg=103,Mg=104,Sg=200,ml=201,bg=202,Eg=203,tp=204,Bo=205,wg=206,Tg=207,Ag=208,Rg=209,Cg=210,Pg=211,Ig=212,Lg=213,Dg=214,Ch=0,Ph=1,Ih=2,Mo=3,Lh=4,Dh=5,Nh=6,Uh=7,mu=0,Ng=1,Ug=2,Qi=0,ep=1,np=2,ip=3,sp=4,rp=5,op=6,gl=7;var ap=300,ws=301,Ks=302,_l=303,xl=304,Xi=1e3,Gi=1001,Fh=1002,yn=1003,gu=1004;var lp=1005;var Wn=1006,Fg=1007;var Nr=1008;var ai=1009,cp=1010,hp=1011,zo=1012,_u=1013,Ni=1014,xi=1015,Ui=1016,xu=1017,vu=1018,Ur=1020,up=35902,dp=35899,fp=1021,pp=1022,Fi=1023,qi=1026,ts=1027,yu=1028,Mu=1029,js=1030,Su=1031;var bu=1033,vl=33776,yl=33777,Ml=33778,Sl=33779,Eu=35840,wu=35841,Tu=35842,Au=35843,Ru=36196,Cu=37492,Pu=37496,Iu=37488,Lu=37489,bl=37490,Du=37491,Nu=37808,Uu=37809,Fu=37810,Ou=37811,Bu=37812,zu=37813,Hu=37814,ku=37815,Gu=37816,Vu=37817,Wu=37818,Xu=37819,qu=37820,Yu=37821,Zu=36492,Ju=36494,$u=36495,Ku=36283,ju=36284,El=36285,Qu=36286;var Na=2300,Oh=2301,Ah=2302,Bf=2303,zf=2400,Hf=2401,kf=2402;var Og=3200;var wl=0,Bg=1,Ts="",Ln="srgb",Ua="srgb-linear",Fa="linear",qe="srgb";var Rh=7680;var zg=519,Hg=512,kg=513,Gg=514,mp=515,Vg=516,Wg=517,gp=518,_p=519,xp=35044;var vp="300 es",Si=2e3,So=2001;function D_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var N_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(N_.Float16Array=Float16Array);function U_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xg(){let i=Oa("canvas");return i.style.display="block",i}var Cm={},bo=null;function Ba(...i){let t="THREE."+i.shift();bo?bo("log",t,...i):console.log(t,...i)}function qg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=qg(i);let t="THREE."+i.shift();if(bo)bo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=qg(i);let t="THREE."+i.shift();if(bo)bo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vi(...i){let t=i.join(" ");t in Cm||(Cm[t]=!0,ye(...i))}function Yg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zg={[Ch]:Ch,[Ih]:Nh,[Lh]:Lh,[Mo]:Dh,[Ph]:Ph,[Nh]:Ih,[Uh]:Uh,[Dh]:Mo},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cf=Math.PI/180,Bh=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function F_(i,t){return(i%t+t)%t}function hf(i,t,e){return(1-e)*i+e*t}function td(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ed(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $g(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wp=class wp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wp.prototype.isVector2=!0;var xt=wp,Zi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],h=n[s+1],f=n[s+2],g=n[s+3],m=r[o+0],d=r[o+1],M=r[o+2],A=r[o+3];if(g!==A||c!==m||h!==d||f!==M){let x=c*m+h*d+f*M+g*A;x<0&&(m=-m,d=-d,M=-M,A=-A,x=-x);let v=1-l;if(x<.9995){let S=Math.acos(x),L=Math.sin(S);v=Math.sin(v*S)/L,l=Math.sin(l*S)/L,c=c*v+m*l,h=h*v+d*l,f=f*v+M*l,g=g*v+A*l}else{c=c*v+m*l,h=h*v+d*l,f=f*v+M*l,g=g*v+A*l;let S=1/Math.sqrt(c*c+h*h+f*f+g*g);c*=S,h*=S,f*=S,g*=S}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],h=n[s+2],f=n[s+3],g=r[o],m=r[o+1],d=r[o+2],M=r[o+3];return t[e]=l*M+f*g+c*d-h*m,t[e+1]=c*M+f*m+h*g-l*d,t[e+2]=h*M+f*d+l*m-c*g,t[e+3]=f*M-l*g-c*m-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,h=l(n/2),f=l(s/2),g=l(r/2),m=c(n/2),d=c(s/2),M=c(r/2);switch(o){case"XYZ":this._x=m*f*g+h*d*M,this._y=h*d*g-m*f*M,this._z=h*f*M+m*d*g,this._w=h*f*g-m*d*M;break;case"YXZ":this._x=m*f*g+h*d*M,this._y=h*d*g-m*f*M,this._z=h*f*M-m*d*g,this._w=h*f*g+m*d*M;break;case"ZXY":this._x=m*f*g-h*d*M,this._y=h*d*g+m*f*M,this._z=h*f*M+m*d*g,this._w=h*f*g-m*d*M;break;case"ZYX":this._x=m*f*g-h*d*M,this._y=h*d*g+m*f*M,this._z=h*f*M-m*d*g,this._w=h*f*g+m*d*M;break;case"YZX":this._x=m*f*g+h*d*M,this._y=h*d*g+m*f*M,this._z=h*f*M-m*d*g,this._w=h*f*g-m*d*M;break;case"XZY":this._x=m*f*g-h*d*M,this._y=h*d*g-m*f*M,this._z=h*f*M+m*d*g,this._w=h*f*g+m*d*M;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],h=e[2],f=e[6],g=e[10],m=n+l+g;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>l&&n>g){let d=2*Math.sqrt(1+n-l-g);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(l>g){let d=2*Math.sqrt(1+l-n-g);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+g-n-l);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+o*l+s*h-r*c,this._y=s*f+o*c+r*l-n*h,this._z=r*f+o*h+n*c-s*l,this._w=o*f-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tp=class Tp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,h=2*(o*s-l*n),f=2*(l*e-r*s),g=2*(r*n-o*e);return this.x=e+c*h+o*g-l*f,this.y=n+c*f+l*h-r*g,this.z=s+c*g+r*f-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tp.prototype.isVector3=!0;var H=Tp,uf=new H,Pm=new Zi,Ap=class Ap{constructor(t,e,n,s,r,o,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,h)}set(t,e,n,s,r,o,l,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],h=n[1],f=n[4],g=n[7],m=n[2],d=n[5],M=n[8],A=s[0],x=s[3],v=s[6],S=s[1],L=s[4],E=s[7],P=s[2],I=s[5],_=s[8];return r[0]=o*A+l*S+c*P,r[3]=o*x+l*L+c*I,r[6]=o*v+l*E+c*_,r[1]=h*A+f*S+g*P,r[4]=h*x+f*L+g*I,r[7]=h*v+f*E+g*_,r[2]=m*A+d*S+M*P,r[5]=m*x+d*L+M*I,r[8]=m*v+d*E+M*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8];return e*o*f-e*l*h-n*r*f+n*l*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],g=f*o-l*h,m=l*c-f*r,d=h*r-o*c,M=e*g+n*m+s*d;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=g*A,t[1]=(s*h-f*n)*A,t[2]=(l*n-s*o)*A,t[3]=m*A,t[4]=(f*e-s*c)*A,t[5]=(s*r-l*e)*A,t[6]=d*A,t[7]=(n*c-h*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*l)+o+t,-s*h,s*c,-s*(-h*o+c*l)+l+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(df.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(df.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;var Me=Ap,df=new Me,Im=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O_(){let i={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ua]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var Be=O_();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eo,zh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{eo===void 0&&(eo=Oa("canvas")),eo.width=t.width,eo.height=t.height;let s=eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B_=0,Eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ff(s[o].image)):r.push(ff(s[o]))}else r=ff(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ff(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var z_=0,pf=new H,zn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Wn,o=Nr,l=Fi,c=ai,h=i.DEFAULT_ANISOTROPY,f=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Qs(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pf).x}get height(){return this.source.getSize(pf).y}get depth(){return this.source.getSize(pf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ap)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=ap;zn.DEFAULT_ANISOTROPY=1;var Rp=class Rp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],g=c[8],m=c[1],d=c[5],M=c[9],A=c[2],x=c[6],v=c[10];if(Math.abs(f-m)<.01&&Math.abs(g-A)<.01&&Math.abs(M-x)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+A)<.1&&Math.abs(M+x)<.1&&Math.abs(h+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(h+1)/2,E=(d+1)/2,P=(v+1)/2,I=(f+m)/4,_=(g+A)/4,R=(M+x)/4;return L>E&&L>P?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=_/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-M)*(x-M)+(g-A)*(g-A)+(m-f)*(m-f));return Math.abs(S)<.001&&(S=1),this.x=(x-M)/S,this.y=(g-A)/S,this.z=(m-f)/S,this.w=Math.acos((h+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rp.prototype.isVector4=!0;var hn=Rp,Hh=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Eo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Hh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kh=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fu=class fu{constructor(t,e,n,s,r,o,l,c,h,f,g,m,d,M,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,h,f,g,m,d,M,A,x)}set(t,e,n,s,r,o,l,c,h,f,g,m,d,M,A,x){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=l,v[13]=c,v[2]=h,v[6]=f,v[10]=g,v[14]=m,v[3]=d,v[7]=M,v[11]=A,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/no.setFromMatrixColumn(t,0).length(),r=1/no.setFromMatrixColumn(t,1).length(),o=1/no.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=o*f,d=o*g,M=l*f,A=l*g;e[0]=c*f,e[4]=-c*g,e[8]=h,e[1]=d+M*h,e[5]=m-A*h,e[9]=-l*c,e[2]=A-m*h,e[6]=M+d*h,e[10]=o*c}else if(t.order==="YXZ"){let m=c*f,d=c*g,M=h*f,A=h*g;e[0]=m+A*l,e[4]=M*l-d,e[8]=o*h,e[1]=o*g,e[5]=o*f,e[9]=-l,e[2]=d*l-M,e[6]=A+m*l,e[10]=o*c}else if(t.order==="ZXY"){let m=c*f,d=c*g,M=h*f,A=h*g;e[0]=m-A*l,e[4]=-o*g,e[8]=M+d*l,e[1]=d+M*l,e[5]=o*f,e[9]=A-m*l,e[2]=-o*h,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let m=o*f,d=o*g,M=l*f,A=l*g;e[0]=c*f,e[4]=M*h-d,e[8]=m*h+A,e[1]=c*g,e[5]=A*h+m,e[9]=d*h-M,e[2]=-h,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,d=o*h,M=l*c,A=l*h;e[0]=c*f,e[4]=A-m*g,e[8]=M*g+d,e[1]=g,e[5]=o*f,e[9]=-l*f,e[2]=-h*f,e[6]=d*g+M,e[10]=m-A*g}else if(t.order==="XZY"){let m=o*c,d=o*h,M=l*c,A=l*h;e[0]=c*f,e[4]=-g,e[8]=h*f,e[1]=m*g+A,e[5]=o*f,e[9]=d*g-M,e[2]=M*g-d,e[6]=l*f,e[10]=A*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H_,t,k_)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Hs.crossVectors(n,di),Hs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Hs.crossVectors(n,di)),Hs.normalize(),qc.crossVectors(di,Hs),s[0]=Hs.x,s[4]=qc.x,s[8]=di.x,s[1]=Hs.y,s[5]=qc.y,s[9]=di.y,s[2]=Hs.z,s[6]=qc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],h=n[12],f=n[1],g=n[5],m=n[9],d=n[13],M=n[2],A=n[6],x=n[10],v=n[14],S=n[3],L=n[7],E=n[11],P=n[15],I=s[0],_=s[4],R=s[8],k=s[12],F=s[1],Y=s[5],Z=s[9],V=s[13],$=s[2],j=s[6],ct=s[10],nt=s[14],ft=s[3],ot=s[7],gt=s[11],Ct=s[15];return r[0]=o*I+l*F+c*$+h*ft,r[4]=o*_+l*Y+c*j+h*ot,r[8]=o*R+l*Z+c*ct+h*gt,r[12]=o*k+l*V+c*nt+h*Ct,r[1]=f*I+g*F+m*$+d*ft,r[5]=f*_+g*Y+m*j+d*ot,r[9]=f*R+g*Z+m*ct+d*gt,r[13]=f*k+g*V+m*nt+d*Ct,r[2]=M*I+A*F+x*$+v*ft,r[6]=M*_+A*Y+x*j+v*ot,r[10]=M*R+A*Z+x*ct+v*gt,r[14]=M*k+A*V+x*nt+v*Ct,r[3]=S*I+L*F+E*$+P*ft,r[7]=S*_+L*Y+E*j+P*ot,r[11]=S*R+L*Z+E*ct+P*gt,r[15]=S*k+L*V+E*nt+P*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],h=t[13],f=t[2],g=t[6],m=t[10],d=t[14],M=t[3],A=t[7],x=t[11],v=t[15],S=c*d-h*m,L=l*d-h*g,E=l*m-c*g,P=o*d-h*f,I=o*m-c*f,_=o*g-l*f;return e*(A*S-x*L+v*E)-n*(M*S-x*P+v*I)+s*(M*L-A*P+v*_)-r*(M*E-A*I+x*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10];return e*(o*f-l*h)-n*(r*f-l*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],g=t[9],m=t[10],d=t[11],M=t[12],A=t[13],x=t[14],v=t[15],S=e*l-n*o,L=e*c-s*o,E=e*h-r*o,P=n*c-s*l,I=n*h-r*l,_=s*h-r*c,R=f*A-g*M,k=f*x-m*M,F=f*v-d*M,Y=g*x-m*A,Z=g*v-d*A,V=m*v-d*x,$=S*V-L*Z+E*Y+P*F-I*k+_*R;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/$;return t[0]=(l*V-c*Z+h*Y)*j,t[1]=(s*Z-n*V-r*Y)*j,t[2]=(A*_-x*I+v*P)*j,t[3]=(m*I-g*_-d*P)*j,t[4]=(c*F-o*V-h*k)*j,t[5]=(e*V-s*F+r*k)*j,t[6]=(x*E-M*_-v*L)*j,t[7]=(f*_-m*E+d*L)*j,t[8]=(o*Z-l*F+h*R)*j,t[9]=(n*F-e*Z-r*R)*j,t[10]=(M*I-A*E+v*S)*j,t[11]=(g*E-f*I-d*S)*j,t[12]=(l*k-o*Y-c*R)*j,t[13]=(e*Y-n*k+s*R)*j,t[14]=(A*L-M*P-x*S)*j,t[15]=(f*P-g*L+m*S)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,h=r*o,f=r*l;return this.set(h*o+n,h*l-s*c,h*c+s*l,0,h*l+s*c,f*l+n,f*c-s*o,0,h*c-s*l,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,h=r+r,f=o+o,g=l+l,m=r*h,d=r*f,M=r*g,A=o*f,x=o*g,v=l*g,S=c*h,L=c*f,E=c*g,P=n.x,I=n.y,_=n.z;return s[0]=(1-(A+v))*P,s[1]=(d+E)*P,s[2]=(M-L)*P,s[3]=0,s[4]=(d-E)*I,s[5]=(1-(m+v))*I,s[6]=(x+S)*I,s[7]=0,s[8]=(M+L)*_,s[9]=(x-S)*_,s[10]=(1-(m+A))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=no.set(s[0],s[1],s[2]).length(),l=no.set(s[4],s[5],s[6]).length(),c=no.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let h=1/o,f=1/l,g=1/c;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=g,Ci.elements[9]*=g,Ci.elements[10]*=g,e.setFromRotationMatrix(Ci),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=Si,c=!1){let h=this.elements,f=2*r/(e-t),g=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),M,A;if(c)M=r/(o-r),A=o*r/(o-r);else if(l===Si)M=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(l===So)M=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=g,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=A,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Si,c=!1){let h=this.elements,f=2/(e-t),g=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),M,A;if(c)M=1/(o-r),A=o/(o-r);else if(l===Si)M=-2/(o-r),A=-(o+r)/(o-r);else if(l===So)M=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=g,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=M,h[14]=A,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fu.prototype.isMatrix4=!0;var Xe=fu,no=new H,Ci=new Xe,H_=new H(0,0,0),k_=new H(1,1,1),Hs=new H,qc=new H,di=new H,Dm=new Xe,Nm=new Zi,Ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],h=s[5],f=s[9],g=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G_=0,Um=new H,io=new Zi,xs=new Xe,Yc=new H,Ma=new H,V_=new H,W_=new Zi,Fm=new H(1,0,0),Om=new H(0,1,0),Bm=new H(0,0,1),zm={type:"added"},X_={type:"removed"},so={type:"childadded",child:null},mf={type:"childremoved",child:null},gf=!0,_f=!0,pn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Ji,n=new Zi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Me}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=gf,this.matrixWorldAutoUpdate=_f,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yc.copy(t):Yc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Ma,Yc,this.up):xs.lookAt(Yc,Ma,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),io.setFromRotationMatrix(xs),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zm),so.child=t,this.dispatchEvent(so),so.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X_),mf.child=t,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zm),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,V_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,W_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let g=c[h];r(t.shapes,g)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),h=o(t.textures),f=o(t.images),g=o(t.shapes),m=o(t.skeletons),d=o(t.animations),M=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_f}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_f=t}};pn.DEFAULT_UP=new H(0,1,0);var we=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},q_={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let A of t.hand.values()){let x=e.getJointPose(A,n),v=this._getHandJoint(h,A);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let f=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],m=f.position.distanceTo(g.position),d=.02,M=.005;h.inputState.pinching&&m>d+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=d-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(q_)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function xf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=F_(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xf(o,r,t+1/3),this.g=xf(o,r,t),this.b=xf(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=Kg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Be.workingToColorSpace(jn.copy(this),t),Math.round(Ne(jn.r*255,0,255))*65536+Math.round(Ne(jn.g*255,0,255))*256+Math.round(Ne(jn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,h,f=(l+o)/2;if(l===o)c=0,h=0;else{let g=o-l;switch(h=f<=.5?g/(o+l):g/(2-o-l),o){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Ln){Be.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(vr),Pi.s===0&&(Pi.h=vr.h),vr.s===0&&(vr.h=Pi.h);let n=hf(Pi.h,vr.h,e),s=hf(Pi.s,vr.s,e),r=hf(Pi.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new ge;ge.NAMES=Kg;var ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ga=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new H,vs=new H,vf=new H,ys=new H,ro=new H,oo=new H,Hm=new H,yf=new H,Mf=new H,Sf=new H,bf=new hn,Ef=new hn,wf=new hn,To=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),vs.subVectors(n,e),vf.subVectors(t,e);let o=Ii.dot(Ii),l=Ii.dot(vs),c=Ii.dot(vf),h=vs.dot(vs),f=vs.dot(vf),g=o*h-l*l;if(g===0)return r.set(0,0,0),null;let m=1/g,d=(h*c-l*f)*m,M=(o*f-l*c)*m;return r.set(1-d-M,M,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(l,ys.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bf.setScalar(0),Ef.setScalar(0),wf.setScalar(0),bf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,n),wf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bf,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(wf,r.z),o}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),vs.subVectors(t,e),Ii.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ii.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ro.subVectors(s,n),oo.subVectors(r,n),yf.subVectors(t,n);let c=ro.dot(yf),h=oo.dot(yf);if(c<=0&&h<=0)return e.copy(n);Mf.subVectors(t,s);let f=ro.dot(Mf),g=oo.dot(Mf);if(f>=0&&g<=f)return e.copy(s);let m=c*g-f*h;if(m<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(ro,o);Sf.subVectors(t,r);let d=ro.dot(Sf),M=oo.dot(Sf);if(M>=0&&d<=M)return e.copy(r);let A=d*h-c*M;if(A<=0&&h>=0&&M<=0)return l=h/(h-M),e.copy(n).addScaledVector(oo,l);let x=f*M-d*g;if(x<=0&&g-f>=0&&d-M>=0)return Hm.subVectors(r,s),l=(g-f)/(g-f+(d-M)),e.copy(s).addScaledVector(Hm,l);let v=1/(x+A+m);return o=A*v,l=m*v,e.copy(n).addScaledVector(ro,o).addScaledVector(oo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zc.copy(n.boundingBox)),Zc.applyMatrix4(t.matrixWorld),this.union(Zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sa),Jc.subVectors(this.max,Sa),ao.subVectors(t.a,Sa),lo.subVectors(t.b,Sa),co.subVectors(t.c,Sa),!Tf(Y_,ao,lo,co,Jc)))return!1;ks.subVectors(lo,ao),Gs.subVectors(co,lo),yr.subVectors(ao,co);let e=[0,-ks.z,ks.y,0,-Gs.z,Gs.y,0,-yr.z,yr.y,ks.z,0,-ks.x,Gs.z,0,-Gs.x,yr.z,0,-yr.x,-ks.y,ks.x,0,-Gs.y,Gs.x,0,-yr.y,yr.x,0];return Tf(e,ao,lo,co,Jc)?($c.crossVectors(ks,Gs),e=[$c.x,$c.y,$c.z],Tf(e,ao,lo,co,Jc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new H,new H,new H,new H,new H,new H,new H,new H],Li=new H,Zc=new bi,ao=new H,lo=new H,co=new H,ks=new H,Gs=new H,yr=new H,Sa=new H,Jc=new H,$c=new H,Mr=new H,Y_=[1,0,0,0,1,0,0,0,1];function Tf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mr.fromArray(i,r);let l=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),c=t.dot(Mr),h=e.dot(Mr),f=n.dot(Mr);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}var Tn=new H,Kc=new xt,Z_=0,Bn=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xp,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?ed(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$g(t,this.array)}};var Va=class extends Bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends Bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends Bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},J_=new bi,ba=new H,Af=new H,$i=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):J_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Af.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Af)),this.expandByPoint(ba.copy(t.center).sub(Af))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$_=0,Mi=new Xe,Rf=new pn,ho=new H,fi=new bi,Ea=new bi,Hi=new H,jc=new H,Qc=new H,Ke=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D_(t)?Wa:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Rf.lookAt(t),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(jc.addVectors(this.boundingBox.min,fi.min),Qc.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(jc),this.boundingBox.expandByPoint(Qc)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Ea.setFromBufferAttribute(l),this.morphTargetsRelative?(jc.addVectors(fi.min,Ea.min),Qc.addVectors(fi.max,Ea.max),fi.expandByPoint(jc),fi.expandByPoint(Qc)):(fi.expandByPoint(Ea.min),fi.expandByPoint(Ea.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Hi.fromBufferAttribute(l,h),c&&(ho.fromBufferAttribute(t,h),Hi.add(ho)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],h=new Uint8Array(n.count);for(let k=0;k<n.count;k++)l[k]=new H,c[k]=new H;let f=new H,g=new H,m=new H,d=new xt,M=new xt,A=new xt,x=new H,v=new H;function S(k,F,Y){h[k]=h[F]=h[Y]=1,f.fromBufferAttribute(n,k),g.fromBufferAttribute(n,F),m.fromBufferAttribute(n,Y),d.fromBufferAttribute(r,k),M.fromBufferAttribute(r,F),A.fromBufferAttribute(r,Y),g.sub(f),m.sub(f),M.sub(d),A.sub(d);let Z=1/(M.x*A.y-A.x*M.y);isFinite(Z)&&(x.copy(g).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(Z),v.copy(m).multiplyScalar(M.x).addScaledVector(g,-A.x).multiplyScalar(Z),l[k].add(x),l[F].add(x),l[Y].add(x),c[k].add(v),c[F].add(v),c[Y].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let k=0,F=L.length;k<F;++k){let Y=L[k],Z=Y.start,V=Y.count;for(let $=Z,j=Math.min(t.count,Z+V);$<j;$+=3)S(t.getX($+0),t.getX($+1),t.getX($+2))}let E=new H,P=new H,I=new H,_=new H;function R(k){I.fromBufferAttribute(s,k),_.copy(I);let F=l[k];E.copy(F),E.sub(I.multiplyScalar(I.dot(F))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),P.crossVectors(_,F);let Z=P.dot(c[k])<0?-1:1;o.setXYZW(k,E.x,E.y,E.z,Z)}for(let k=0,F=n.count;k<F;++k)h[k]&&R(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,o=new H,l=new H,c=new H,h=new H,f=new H,g=new H;if(t)for(let m=0,d=t.count;m<d;m+=3){let M=t.getX(m+0),A=t.getX(m+1),x=t.getX(m+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,x),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,x),l.add(f),c.add(f),h.add(f),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(l,c){let h=l.array,f=l.itemSize,g=l.normalized,m=new h.constructor(c.length*f),d=0,M=0;for(let A=0,x=c.length;A<x;A++){l.isInterleavedBufferAttribute?d=c[A]*l.data.stride+l.offset:d=c[A]*f;for(let v=0;v<f;v++)m[M++]=h[d++]}return new Bn(m,f,g)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=t(c,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let f=0,g=h.length;f<g;f++){let m=h[f],d=t(m,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let g=0,m=h.length;g<m;g++){let d=h[g];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],g=r[h];for(let m=0,d=g.length;m<d;m++)f.push(g[m].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,f=o.length;h<f;h++){let g=o[h];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xp,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=km(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=km(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function km(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ii=new H,Xa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ed(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$g(t,this.data.array)}},Cf=new H,K_=new H,j_=new Me,Di=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cf.subVectors(n,e).cross(K_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||j_.getNormalMatrix(t),s=this.coplanarPoint(Cf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q_=0,Ei=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Oo,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tp,this.blendDst=Bo,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hn=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uo,wa=new H,fo=new H,po=new H,mo=new xt,Ta=new xt,jg=new Xe,th=new H,Aa=new H,eh=new H,Gm=new xt,Pf=new xt,Vm=new xt,Xn=class extends pn{constructor(t=new Hn){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gh(e,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Xa(n,3,0,!1)),uo.setAttribute("uv",new Xa(n,2,3,!1))}this.geometry=uo,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fo.setFromMatrixScale(this.matrixWorld),jg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fo.multiplyScalar(-po.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;nh(th.set(-.5,-.5,0),po,o,fo,s,r),nh(Aa.set(.5,-.5,0),po,o,fo,s,r),nh(eh.set(.5,.5,0),po,o,fo,s,r),Gm.set(0,0),Pf.set(1,0),Vm.set(1,1);let l=t.ray.intersectTriangle(th,Aa,eh,!1,wa);if(l===null&&(nh(Aa.set(-.5,.5,0),po,o,fo,s,r),Pf.set(0,1),l=t.ray.intersectTriangle(th,eh,Aa,!1,wa),l===null))return;let c=t.ray.origin.distanceTo(wa);c<t.near||c>t.far||e.push({distance:c,point:wa.clone(),uv:To.getInterpolation(wa,th,Aa,eh,Gm,Pf,Vm,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function nh(i,t,e,n,s,r){mo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*mo.x-s*mo.y,Ta.y=s*mo.x+r*mo.y):Ta.copy(mo),i.copy(t),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(jg)}var Ss=new H,If=new H,ih=new H,sh=new H,Ao=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){If.copy(t).add(e).multiplyScalar(.5),ih.copy(e).sub(t).normalize(),sh.copy(this.origin).sub(If);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ih),l=sh.dot(this.direction),c=-sh.dot(ih),h=sh.lengthSq(),f=Math.abs(1-o*o),g,m,d,M;if(f>0)if(g=o*c-l,m=o*l-c,M=r*f,g>=0)if(m>=-M)if(m<=M){let A=1/f;g*=A,m*=A,d=g*(g+o*m+2*l)+m*(o*g+m+2*c)+h}else m=r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*c)+h;else m=-r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*c)+h;else m<=-M?(g=Math.max(0,-(-o*r+l)),m=g>0?-r:Math.min(Math.max(-r,-c),r),d=-g*g+m*(m+2*c)+h):m<=M?(g=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+h):(g=Math.max(0,-(o*r+l)),m=g>0?r:Math.min(Math.max(-r,-c),r),d=-g*g+m*(m+2*c)+h);else m=o>0?-r:r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(If).addScaledVector(ih,m),d}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,h=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),f>=0?(r=(t.min.y-m.y)*f,o=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,o=(t.min.y-m.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(l=(t.min.z-m.z)*g,c=(t.max.z-m.z)*g):(l=(t.max.z-m.z)*g,c=(t.min.z-m.z)*g),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,g=t.x-o.x,m=t.y-o.y,d=t.z-o.z,M=e.x-o.x,A=e.y-o.y,x=e.z-o.z,v=n.x-o.x,S=n.y-o.y,L=n.z-o.z,E=Math.abs(c),P=Math.abs(h),I=Math.abs(f),_,R,k,F,Y,Z,V,$,j,ct,nt,ft;if(E>=P&&E>=I?(k=c,Z=g,j=M,ft=v,c>=0?(_=h,R=f,F=m,Y=d,V=A,$=x,ct=S,nt=L):(_=f,R=h,F=d,Y=m,V=x,$=A,ct=L,nt=S)):P>=I?(k=h,Z=m,j=A,ft=S,h>=0?(_=f,R=c,F=d,Y=g,V=x,$=M,ct=L,nt=v):(_=c,R=f,F=g,Y=d,V=M,$=x,ct=v,nt=L)):(k=f,Z=d,j=x,ft=L,f>=0?(_=c,R=h,F=g,Y=m,V=M,$=A,ct=v,nt=S):(_=h,R=c,F=m,Y=g,V=A,$=M,ct=S,nt=v)),k===0)return null;let ot=_/k,gt=R/k,Ct=1/k,Vt=F-ot*Z,pe=Y-gt*Z,ht=V-ot*j,At=$-gt*j,Yt=ct-ot*ft,re=nt-gt*ft,Ht=Yt*At-re*ht,le=Vt*re-pe*Yt,on=ht*pe-At*Vt;if(s){if(Ht<0||le<0||on<0)return null}else if((Ht<0||le<0||on<0)&&(Ht>0||le>0||on>0))return null;let de=Ht+le+on;if(de===0)return null;let Re=Ct*(Ht*Z+le*j+on*ft);return(de>0?Re<0:Re>0)?null:this.at(Re/de,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wm=new Xe,Sr=new Ao,rh=new $i,Xm=new H,oh=new H,ah=new H,lh=new H,qm=new H,Ym=new H,Zm=new H,ch=new xt,hh=new xt,uh=new xt,Lf=new hn,dh=new hn,Jm=new H,fh=new H,ue=class extends pn{constructor(t=new Ke,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){dh.setScalar(0);for(let h=0,f=o.length;h<f;h++){let g=c[h];g!==0&&(Lf.fromBufferAttribute(o[h],e),l?dh.addScaledVector(Lf,g):dh.addScaledVector(Lf.sub(n),g))}n.add(dh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(r),Sr.copy(t.ray).recast(t.near),!(rh.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(rh,Xm)===null||Sr.origin.distanceToSquared(Xm)>(t.far-t.near)**2))&&(Wm.copy(r).invert(),Sr.copy(t.ray).applyMatrix4(Wm),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let M=0,A=m.length;M<A;M++){let x=m[M],v=o[x.materialIndex],S=Math.max(x.start,d.start),L=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let E=S,P=L;E<P;E+=3){let I=l.getX(E),_=l.getX(E+1),R=l.getX(E+2);s=ph(this,v,t,n,h,f,g,I,_,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let M=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let x=M,v=A;x<v;x+=3){let S=l.getX(x),L=l.getX(x+1),E=l.getX(x+2);s=ph(this,o,t,n,h,f,g,S,L,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let M=0,A=m.length;M<A;M++){let x=m[M],v=o[x.materialIndex],S=Math.max(x.start,d.start),L=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let E=S,P=L;E<P;E+=3){let I=E,_=E+1,R=E+2;s=ph(this,v,t,n,h,f,g,I,_,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let M=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let x=M,v=A;x<v;x+=3){let S=x,L=x+1,E=x+2;s=ph(this,o,t,n,h,f,g,S,L,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function tx(i,t,e,n,s,r,o,l){let c;if(t.side===qn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===$s,l),c===null)return null;fh.copy(l),fh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fh);return h<e.near||h>e.far?null:{distance:h,point:fh.clone(),object:i}}function ph(i,t,e,n,s,r,o,l,c,h){i.getVertexAttribute("position",l,oh),i.getVertexAttribute("position",c,ah),i.getVertexAttribute("position",h,lh);let f=tx(i,t,e,n,oh,ah,lh,Jm);if(f){let g=new H;To.getBarycoord(Jm,oh,ah,lh,g),s&&(i.getVertexAttribute("uv",l,ch),i.getVertexAttribute("uv",c,hh),i.getVertexAttribute("uv",h,uh),f.uv=new xt().addScaledVector(ch,g.x).addScaledVector(hh,g.y).addScaledVector(uh,g.z)),r&&(i.getVertexAttribute("uv1",l,ch),i.getVertexAttribute("uv1",c,hh),i.getVertexAttribute("uv1",h,uh),f.uv1=new xt().addScaledVector(ch,g.x).addScaledVector(hh,g.y).addScaledVector(uh,g.z)),o&&(i.getVertexAttribute("normal",l,qm),i.getVertexAttribute("normal",c,Ym),i.getVertexAttribute("normal",h,Zm),f.normal=new H().addScaledVector(qm,g.x).addScaledVector(Ym,g.y).addScaledVector(Zm,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:c,c:h,normal:new H,materialIndex:0};To.getNormal(oh,ah,lh,m.normal),f.face=m,f.barycoord=g}return f}var Er=class extends zn{constructor(t=null,e=1,n=1,s,r,o,l,c,h=yn,f=yn,g,m){super(null,o,l,c,h,f,s,r,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends Bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},go=new Xe,$m=new Xe,mh=[],Km=new bi,ex=new Xe,Ra=new ue,Ca=new $i,wi=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),Km.copy(t.boundingBox).applyMatrix4(go),this.boundingBox.union(Km)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),Ca.copy(t.boundingSphere).applyMatrix4(go),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,go),$m.multiplyMatrices(n,go),Ra.matrixWorld=$m,Ra.raycast(t,mh);for(let o=0,l=mh.length;o<l;o++){let c=mh[o];c.instanceId=r,c.object=this,e.push(c)}mh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,yu,xi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new $i,nx=new xt(.5,.5),gh=new H,Ws=class{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],h=r[3],f=r[4],g=r[5],m=r[6],d=r[7],M=r[8],A=r[9],x=r[10],v=r[11],S=r[12],L=r[13],E=r[14],P=r[15];if(s[0].setComponents(h-o,d-f,v-M,P-S).normalize(),s[1].setComponents(h+o,d+f,v+M,P+S).normalize(),s[2].setComponents(h+l,d+g,v+A,P+L).normalize(),s[3].setComponents(h-l,d-g,v-A,P-L).normalize(),n)s[4].setComponents(c,m,x,E).normalize(),s[5].setComponents(h-c,d-m,v-x,P-E).normalize();else if(s[4].setComponents(h-c,d-m,v-x,P-E).normalize(),e===Si)s[5].setComponents(h+c,d+m,v+x,P+E).normalize();else if(e===So)s[5].setComponents(c,m,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=nx.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gh.x=s.normal.x>0?t.max.x:t.min.x,gh.y=s.normal.y>0?t.max.y:t.min.y,gh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jm=new Xe,Vh=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(jm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xs=class extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wh=new H,Xh=new H,Qm=new Xe,Pa=new Ao,_h=new $i,Df=new H,tg=new H,Tr=class extends pn{constructor(t=new Ke,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wh.fromBufferAttribute(e,s-1),Xh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wh.distanceTo(Xh);t.setAttribute("lineDistance",new Ee(n,1))}else ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_h.copy(n.boundingSphere),_h.applyMatrix4(s),_h.radius+=r,t.ray.intersectsSphere(_h)===!1)return;Qm.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(Qm);let l=r/s.getMaxScaleOnAxis(),c=l*l,h=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),M=Math.min(f.count,o.start+o.count);for(let A=d,x=M-1;A<x;A+=h){let v=f.getX(A),S=f.getX(A+1),L=xh(this,t,Pa,c,v,S,A);L&&e.push(L)}if(this.isLineLoop){let A=f.getX(M-1),x=f.getX(d),v=xh(this,t,Pa,c,A,x,M-1);v&&e.push(v)}}else{let d=Math.max(0,o.start),M=Math.min(m.count,o.start+o.count);for(let A=d,x=M-1;A<x;A+=h){let v=xh(this,t,Pa,c,A,A+1,A);v&&e.push(v)}if(this.isLineLoop){let A=xh(this,t,Pa,c,M-1,d,M-1);A&&e.push(A)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function xh(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Wh.fromBufferAttribute(l,s),Xh.fromBufferAttribute(l,r),e.distanceSqToSegment(Wh,Xh,Df,tg)>n)return;Df.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Df);if(!(h<t.near||h>t.far))return{distance:h,point:tg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ar=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eg=new Xe,Gf=new Ao,vh=new $i,yh=new H,Ro=class extends pn{constructor(t=new Ke,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vh.copy(n.boundingSphere),vh.applyMatrix4(s),vh.radius+=r,t.ray.intersectsSphere(vh)===!1)return;eg.copy(s).invert(),Gf.copy(t.ray).applyMatrix4(eg);let l=r/s.getMaxScaleOnAxis(),c=l*l,h=n.index,g=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let M=m,A=d;M<A;M++){let x=h.getX(M);yh.fromBufferAttribute(g,x),ng(yh,x,c,s,t,e,this)}}else{let m=Math.max(0,o.start),d=Math.min(g.count,o.start+o.count);for(let M=m,A=d;M<A;M++)yh.fromBufferAttribute(g,M),ng(yh,M,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ng(i,t,e,n,s,r,o){let l=Gf.distanceSqToPoint(i);if(l<e){let c=new H;Gf.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qa=class extends zn{constructor(t=[],e=ws,n,s,r,o,l,c,h,f){super(t,e,n,s,r,o,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mi=class extends zn{constructor(t,e,n,s,r,o,l,c,h){super(t,e,n,s,r,o,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends zn{constructor(t,e,n=Ni,s,r,o,l=yn,c=yn,h,f=qi,g=1){if(f!==qi&&f!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,r,o,l,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ya=class extends Es{constructor(t,e=Ni,n=ws,s,r,o=yn,l=yn,c,h=qi){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,l,c,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],f=[],g=[],m=0,d=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(g,2));function M(A,x,v,S,L,E,P,I,_,R,k){let F=E/_,Y=P/R,Z=E/2,V=P/2,$=I/2,j=_+1,ct=R+1,nt=0,ft=0,ot=new H;for(let gt=0;gt<ct;gt++){let Ct=gt*Y-V;for(let Vt=0;Vt<j;Vt++){let pe=Vt*F-Z;ot[A]=pe*S,ot[x]=Ct*L,ot[v]=$,h.push(ot.x,ot.y,ot.z),ot[A]=0,ot[x]=0,ot[v]=I>0?1:-1,f.push(ot.x,ot.y,ot.z),g.push(Vt/_),g.push(1-gt/R),nt+=1}}for(let gt=0;gt<R;gt++)for(let Ct=0;Ct<_;Ct++){let Vt=m+Ct+j*gt,pe=m+Ct+j*(gt+1),ht=m+(Ct+1)+j*(gt+1),At=m+(Ct+1)+j*gt;c.push(Vt,pe,At),c.push(pe,ht,At),ft+=6}l.addGroup(d,ft,k),d+=ft,m+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Co=class i extends Ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],c=[],h=new H,f=new xt;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let d=n+g/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),l.push(0,0,1),f.x=(o[m]/t+1)/2,f.y=(o[m+1]/t+1)/2,c.push(f.x,f.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],g=[],m=[],d=[],M=0,A=[],x=n/2,v=0;S(),o===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(d,2));function S(){let E=new H,P=new H,I=0,_=(e-t)/n;for(let R=0;R<=r;R++){let k=[],F=R/r,Y=F*(e-t)+t;for(let Z=0;Z<=s;Z++){let V=Z/s,$=V*c+l,j=Math.sin($),ct=Math.cos($);P.x=Y*j,P.y=-F*n+x,P.z=Y*ct,g.push(P.x,P.y,P.z),E.set(j,_,ct).normalize(),m.push(E.x,E.y,E.z),d.push(V,1-F),k.push(M++)}A.push(k)}for(let R=0;R<s;R++)for(let k=0;k<r;k++){let F=A[k][R],Y=A[k+1][R],Z=A[k+1][R+1],V=A[k][R+1];(t>0||k!==0)&&(f.push(F,Y,V),I+=3),(e>0||k!==r-1)&&(f.push(Y,Z,V),I+=3)}h.addGroup(v,I,0),v+=I}function L(E){let P=M,I=new xt,_=new H,R=0,k=E===!0?t:e,F=E===!0?1:-1;for(let Z=1;Z<=s;Z++)g.push(0,x*F,0),m.push(0,F,0),d.push(.5,.5),M++;let Y=M;for(let Z=0;Z<=s;Z++){let $=Z/s*c+l,j=Math.cos($),ct=Math.sin($);_.x=k*ct,_.y=x*F,_.z=k*j,g.push(_.x,_.y,_.z),m.push(0,F,0),I.x=j*.5+.5,I.y=ct*.5*F+.5,d.push(I.x,I.y),M++}for(let Z=0;Z<s;Z++){let V=P+Z,$=Y+Z;E===!0?f.push($,$+1,V):f.push($+1,$,V),R+=3}h.addGroup(v,R,E===!0?1:2),v+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class i extends ji{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qh=class i extends Ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),h(n),f(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(S){let L=new H,E=new H,P=new H;for(let I=0;I<e.length;I+=3)d(e[I+0],L),d(e[I+1],E),d(e[I+2],P),c(L,E,P,S)}function c(S,L,E,P){let I=P+1,_=[];for(let R=0;R<=I;R++){_[R]=[];let k=S.clone().lerp(E,R/I),F=L.clone().lerp(E,R/I),Y=I-R;for(let Z=0;Z<=Y;Z++)Z===0&&R===I?_[R][Z]=k:_[R][Z]=k.clone().lerp(F,Z/Y)}for(let R=0;R<I;R++)for(let k=0;k<2*(I-R)-1;k++){let F=Math.floor(k/2);k%2===0?(m(_[R][F+1]),m(_[R+1][F]),m(_[R][F])):(m(_[R][F+1]),m(_[R+1][F+1]),m(_[R+1][F]))}}function h(S){let L=new H;for(let E=0;E<r.length;E+=3)L.x=r[E+0],L.y=r[E+1],L.z=r[E+2],L.normalize().multiplyScalar(S),r[E+0]=L.x,r[E+1]=L.y,r[E+2]=L.z}function f(){let S=new H;for(let L=0;L<r.length;L+=3){S.x=r[L+0],S.y=r[L+1],S.z=r[L+2];let E=x(S)/2/Math.PI+.5,P=v(S)/Math.PI+.5;o.push(E,1-P)}M(),g()}function g(){for(let S=0;S<o.length;S+=6){let L=o[S+0],E=o[S+2],P=o[S+4],I=Math.max(L,E,P),_=Math.min(L,E,P);I>.9&&_<.1&&(L<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function m(S){r.push(S.x,S.y,S.z)}function d(S,L){let E=S*3;L.x=t[E+0],L.y=t[E+1],L.z=t[E+2]}function M(){let S=new H,L=new H,E=new H,P=new H,I=new xt,_=new xt,R=new xt;for(let k=0,F=0;k<r.length;k+=9,F+=6){S.set(r[k+0],r[k+1],r[k+2]),L.set(r[k+3],r[k+4],r[k+5]),E.set(r[k+6],r[k+7],r[k+8]),I.set(o[F+0],o[F+1]),_.set(o[F+2],o[F+3]),R.set(o[F+4],o[F+5]),P.copy(S).add(L).add(E).divideScalar(3);let Y=x(P);A(I,F+0,S,Y),A(_,F+2,L,Y),A(R,F+4,E,Y)}}function A(S,L,E,P){P<0&&S.x===1&&(o[L]=S.x-1),E.x===0&&E.z===0&&(o[L]=P/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(o-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),c=e||(o.isVector2?new xt:new H);return c.copy(l).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],l=new H,c=new Xe;for(let d=0;d<=t;d++){let M=d/t;s[d]=this.getTangentAt(M,new H)}r[0]=new H,o[0]=new H;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),m<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let M=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,M))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let M=1;M<=t;M++)r[M].applyMatrix4(c.makeRotationAxis(s[M],d*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=c-this.aX,d=h-this.aY;c=m*f-d*g+this.aX,h=m*g+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yh=class extends Io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yp(){let i=0,t=0,e=0,n=0;function s(r,o,l,c){i=r,t=l,e=-3*r+3*o-2*l-c,n=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,h){s(o,l,h*(l-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,h,f,g){let m=(o-r)/h-(l-r)/(h+f)+(l-o)/f,d=(l-o)/f-(c-o)/(f+g)+(c-l)/g;m*=f,d*=f,s(o,l,m,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var ig=new H,sg=new H,Nf=new yp,Uf=new yp,Ff=new yp,Zh=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,f;this.closed||l>0?h=s[(l-1)%r]:(sg.subVectors(s[0],s[1]).add(s[0]),h=sg);let g=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(ig.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ig),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,M=Math.pow(h.distanceToSquared(g),d),A=Math.pow(g.distanceToSquared(m),d),x=Math.pow(m.distanceToSquared(f),d);A<1e-4&&(A=1),M<1e-4&&(M=A),x<1e-4&&(x=A),Nf.initNonuniformCatmullRom(h.x,g.x,m.x,f.x,M,A,x),Uf.initNonuniformCatmullRom(h.y,g.y,m.y,f.y,M,A,x),Ff.initNonuniformCatmullRom(h.z,g.z,m.z,f.z,M,A,x)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(h.x,g.x,m.x,f.x,this.tension),Uf.initCatmullRom(h.y,g.y,m.y,f.y,this.tension),Ff.initCatmullRom(h.z,g.z,m.z,f.z,this.tension));return n.set(Nf.calc(c),Uf.calc(c),Ff.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rg(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*l+r*i+e}function ix(i,t){let e=1-i;return e*e*t}function sx(i,t){return 2*(1-i)*i*t}function rx(i,t){return i*i*t}function La(i,t,e,n){return ix(i,t)+sx(i,e)+rx(i,n)}function ox(i,t){let e=1-i;return e*e*e*t}function ax(i,t){let e=1-i;return 3*e*e*i*t}function lx(i,t){return 3*(1-i)*i*i*t}function cx(i,t){return i*i*i*t}function Da(i,t,e,n,s){return ox(i,t)+ax(i,e)+lx(i,n)+cx(i,s)}var Ja=class extends gi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Da(t,s.x,r.x,o.x,l.x),Da(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jh=class extends gi{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Da(t,s.x,r.x,o.x,l.x),Da(t,s.y,r.y,o.y,l.y),Da(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends gi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$h=class extends gi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends gi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(La(t,s.x,r.x,o.x),La(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kh=class extends gi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(La(t,s.x,r.x,o.x),La(t,s.y,r.y,o.y),La(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return n.set(rg(l,c.x,h.x,f.x,g.x),rg(l,c.y,h.y,f.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Vf=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Zh,CubicBezierCurve:Ja,CubicBezierCurve3:Jh,EllipseCurve:Io,LineCurve:$a,LineCurve3:$h,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:Kh,SplineCurve:ja}),jh=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],c=l.getLength(),h=c===0?0:1-o/c;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(l);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends jh{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $a(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ka(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Ja(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,o,l,c),this}absellipse(t,e,n,s,r,o,l,c){let h=new Io(t,e,n,s,r,o,l,c);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends qs{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qs().fromJSON(s))}return this}};function hx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qg(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,c,h;if(n&&(r=mx(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let f=l,g=c;for(let m=e;m<s;m+=e){let d=i[m],M=i[m+1];d<l&&(l=d),M<c&&(c=M),d>f&&(f=d),M>g&&(g=M)}h=Math.max(f-l,g-c),h=h!==0?32767/h:0}return Qa(r,o,e,l,c,h,0),o}function Qg(i,t,e,n,s){let r;if(s===Tx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=og(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=og(o/n|0,i[o],i[o+1],r);return r&&Lo(r,r.next)&&(el(r),r=r.next),r}function Rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||vn(e.prev,e,e.next)===0)){if(el(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yx(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?dx(i,n,s,r):ux(i)){t.push(c.i,i.i,h.i),el(i),i=h.next,l=h.next;continue}if(i=h,i===l){o?o===1?(i=fx(Rr(i),t),Qa(i,t,e,n,s,r,2)):o===2&&px(i,t,e,n,s,r):Qa(Rr(i),t,e,n,s,r,1);break}}}function ux(i){let t=i.prev,e=i,n=i.next;if(vn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,c=e.y,h=n.y,f=Math.min(s,r,o),g=Math.min(l,c,h),m=Math.max(s,r,o),d=Math.max(l,c,h),M=n.next;for(;M!==t;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=d&&Ia(s,l,r,c,o,h,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function dx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let l=s.x,c=r.x,h=o.x,f=s.y,g=r.y,m=o.y,d=Math.min(l,c,h),M=Math.min(f,g,m),A=Math.max(l,c,h),x=Math.max(f,g,m),v=Wf(d,M,t,e,n),S=Wf(A,x,t,e,n),L=i.prevZ,E=i.nextZ;for(;L&&L.z>=v&&E&&E.z<=S;){if(L.x>=d&&L.x<=A&&L.y>=M&&L.y<=x&&L!==s&&L!==o&&Ia(l,f,c,g,h,m,L.x,L.y)&&vn(L.prev,L,L.next)>=0||(L=L.prevZ,E.x>=d&&E.x<=A&&E.y>=M&&E.y<=x&&E!==s&&E!==o&&Ia(l,f,c,g,h,m,E.x,E.y)&&vn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;L&&L.z>=v;){if(L.x>=d&&L.x<=A&&L.y>=M&&L.y<=x&&L!==s&&L!==o&&Ia(l,f,c,g,h,m,L.x,L.y)&&vn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;E&&E.z<=S;){if(E.x>=d&&E.x<=A&&E.y>=M&&E.y<=x&&E!==s&&E!==o&&Ia(l,f,c,g,h,m,E.x,E.y)&&vn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function fx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Lo(n,s)&&e0(n,e,e.next,s)&&tl(n,s)&&tl(s,n)&&(t.push(n.i,e.i,s.i),el(e),el(e.next),e=i=s),e=e.next}while(e!==i);return Rr(e)}function px(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&bx(o,l)){let c=n0(o,l);o=Rr(o,o.next),c=Rr(c,c.next),Qa(o,t,e,n,s,r,0),Qa(c,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function mx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Qg(i,l,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Sx(h))}s.sort(gx);for(let r=0;r<s.length;r++)e=_x(s[r],e);return e}function gx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _x(i,t){let e=xx(i,t);if(!e)return t;let n=n0(e,i);return Rr(n,n.next),Rr(e,e.next)}function xx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Lo(i,e))return e;do{if(Lo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,h=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&t0(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);tl(e,i)&&(g<f||g===f&&(e.x>o.x||e.x===o.x&&vx(o,e)))&&(o=e,f=g)}e=e.next}while(e!==l);return o}function vx(i,t){return vn(i.prev,i,t.prev)<0&&vn(t.next,i,i.next)<0}function yx(i,t,e,n){let s=i;do s.z===0&&(s.z=Wf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let h=0;h<e&&(l++,o=o.nextZ,!!o);h++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function t0(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Ia(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&t0(i,t,e,n,s,r,o,l)}function bx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ex(i,t)&&(tl(i,t)&&tl(t,i)&&wx(i,t)&&(vn(i.prev,i,t.prev)||vn(i,t.prev,t))||Lo(i,t)&&vn(i.prev,i,i.next)>0&&vn(t.prev,t,t.next)>0)}function vn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lo(i,t){return i.x===t.x&&i.y===t.y}function e0(i,t,e,n){let s=Sh(vn(i,t,e)),r=Sh(vn(i,t,n)),o=Sh(vn(e,n,i)),l=Sh(vn(e,n,t));return!!(s!==r&&o!==l||s===0&&Mh(i,e,t)||r===0&&Mh(i,n,t)||o===0&&Mh(e,i,n)||l===0&&Mh(e,t,n))}function Mh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sh(i){return i>0?1:i<0?-1:0}function Ex(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&e0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function tl(i,t){return vn(i.prev,i,i.next)<0?vn(i,t,i.next)>=0&&vn(i,i.prev,t)>=0:vn(i,t,i.prev)<0||vn(i,i.next,t)<0}function wx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function n0(i,t){let e=Xf(i.i,i.x,i.y),n=Xf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function og(i,t,e,n){let s=Xf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function el(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qf=class{static triangulate(t,e,n=2){return hx(t,e,n)}},Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ag(t),lg(n,t);let o=t.length;e.forEach(ag);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,lg(n,e[c]);let l=qf.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function ag(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cr=class i extends Ke{constructor(t=new Ti([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let h=t[l];o(h)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(l){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:d-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Ax,L,E=!1,P,I,_,R;if(v){L=v.getSpacedPoints(f),E=!0,m=!1;let _t=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(f,_t),I=new H,_=new H,R=new H}m||(x=0,d=0,M=0,A=0);let k=l.extractPoints(h),F=k.shape,Y=k.holes;!Wi.isClockWise(F)&&(F=F.reverse());for(let _t=0,Dt=Y.length;_t<Dt;_t++){let pt=Y[_t];Wi.isClockWise(pt)&&(Y[_t]=pt.reverse())}function V(_t){let pt=10000000000000001e-36,qt=_t[0];for(let St=1;St<=_t.length;St++){let Se=St%_t.length,ee=_t[Se],oe=ee.x-qt.x,Le=ee.y-qt.y,Ce=oe*oe+Le*Le,W=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(qt.x),Math.abs(qt.y)),Fe=pt*W*W;if(Ce<=Fe){_t.splice(Se,1),St--;continue}qt=ee}}V(F),Y.forEach(V);let $=Y.length,j=F;for(let _t=0;_t<$;_t++){let Dt=Y[_t];F=F.concat(Dt)}function ct(_t,Dt,pt){return Dt||ve("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Dt,pt)}let nt=F.length;function ft(_t,Dt,pt){let qt,St,Se,ee=_t.x-Dt.x,oe=_t.y-Dt.y,Le=pt.x-_t.x,Ce=pt.y-_t.y,W=ee*ee+oe*oe,Fe=ee*Ce-oe*Le;if(Math.abs(Fe)>Number.EPSILON){let _e=Math.sqrt(W),kt=Math.sqrt(Le*Le+Ce*Ce),Et=Dt.x-oe/_e,nn=Dt.y+ee/_e,ce=pt.x-Ce/kt,Zt=pt.y+Le/kt,N=((ce-Et)*Ce-(Zt-nn)*Le)/(ee*Ce-oe*Le);qt=Et+ee*N-_t.x,St=nn+oe*N-_t.y;let w=qt*qt+St*St;if(w<=2)return new xt(qt,St);Se=Math.sqrt(w/2)}else{let _e=!1;ee>Number.EPSILON?Le>Number.EPSILON&&(_e=!0):ee<-Number.EPSILON?Le<-Number.EPSILON&&(_e=!0):Math.sign(oe)===Math.sign(Ce)&&(_e=!0),_e?(qt=-oe,St=ee,Se=Math.sqrt(W)):(qt=ee,St=oe,Se=Math.sqrt(W/2))}return new xt(qt/Se,St/Se)}let ot=[];for(let _t=0,Dt=j.length,pt=Dt-1,qt=_t+1;_t<Dt;_t++,pt++,qt++)pt===Dt&&(pt=0),qt===Dt&&(qt=0),ot[_t]=ft(j[_t],j[pt],j[qt]);let gt=[],Ct,Vt=ot.concat();for(let _t=0,Dt=$;_t<Dt;_t++){let pt=Y[_t];Ct=[];for(let qt=0,St=pt.length,Se=St-1,ee=qt+1;qt<St;qt++,Se++,ee++)Se===St&&(Se=0),ee===St&&(ee=0),Ct[qt]=ft(pt[qt],pt[Se],pt[ee]);gt.push(Ct),Vt=Vt.concat(Ct)}let pe;if(x===0)pe=Wi.triangulateShape(j,Y);else{let _t=[],Dt=[];for(let pt=0;pt<x;pt++){let qt=pt/x,St=d*Math.cos(qt*Math.PI/2),Se=M*Math.sin(qt*Math.PI/2)+A;for(let ee=0,oe=j.length;ee<oe;ee++){let Le=ct(j[ee],ot[ee],Se);le(Le.x,Le.y,-St),qt===0&&_t.push(Le)}for(let ee=0,oe=$;ee<oe;ee++){let Le=Y[ee];Ct=gt[ee];let Ce=[];for(let W=0,Fe=Le.length;W<Fe;W++){let _e=ct(Le[W],Ct[W],Se);le(_e.x,_e.y,-St),qt===0&&Ce.push(_e)}qt===0&&Dt.push(Ce)}}pe=Wi.triangulateShape(_t,Dt)}let ht=pe.length,At=M+A;for(let _t=0;_t<nt;_t++){let Dt=m?ct(F[_t],Vt[_t],At):F[_t];E?(_.copy(P.normals[0]).multiplyScalar(Dt.x),I.copy(P.binormals[0]).multiplyScalar(Dt.y),R.copy(L[0]).add(_).add(I),le(R.x,R.y,R.z)):le(Dt.x,Dt.y,0)}for(let _t=1;_t<=f;_t++)for(let Dt=0;Dt<nt;Dt++){let pt=m?ct(F[Dt],Vt[Dt],At):F[Dt];E?(_.copy(P.normals[_t]).multiplyScalar(pt.x),I.copy(P.binormals[_t]).multiplyScalar(pt.y),R.copy(L[_t]).add(_).add(I),le(R.x,R.y,R.z)):le(pt.x,pt.y,g/f*_t)}for(let _t=x-1;_t>=0;_t--){let Dt=_t/x,pt=d*Math.cos(Dt*Math.PI/2),qt=M*Math.sin(Dt*Math.PI/2)+A;for(let St=0,Se=j.length;St<Se;St++){let ee=ct(j[St],ot[St],qt);le(ee.x,ee.y,g+pt)}for(let St=0,Se=Y.length;St<Se;St++){let ee=Y[St];Ct=gt[St];for(let oe=0,Le=ee.length;oe<Le;oe++){let Ce=ct(ee[oe],Ct[oe],qt);E?le(Ce.x,Ce.y+L[f-1].y,L[f-1].x+pt):le(Ce.x,Ce.y,g+pt)}}}Yt(),re();function Yt(){let _t=s.length/3;if(m){let Dt=0,pt=nt*Dt;for(let qt=0;qt<ht;qt++){let St=pe[qt];on(St[2]+pt,St[1]+pt,St[0]+pt)}Dt=f+x*2,pt=nt*Dt;for(let qt=0;qt<ht;qt++){let St=pe[qt];on(St[0]+pt,St[1]+pt,St[2]+pt)}}else{for(let Dt=0;Dt<ht;Dt++){let pt=pe[Dt];on(pt[2],pt[1],pt[0])}for(let Dt=0;Dt<ht;Dt++){let pt=pe[Dt];on(pt[0]+nt*f,pt[1]+nt*f,pt[2]+nt*f)}}n.addGroup(_t,s.length/3-_t,0)}function re(){let _t=s.length/3,Dt=0;Ht(j,Dt),Dt+=j.length;for(let pt=0,qt=Y.length;pt<qt;pt++){let St=Y[pt];Ht(St,Dt),Dt+=St.length}n.addGroup(_t,s.length/3-_t,1)}function Ht(_t,Dt){let pt=_t.length;for(;--pt>=0;){let qt=pt,St=pt-1;St<0&&(St=_t.length-1);for(let Se=0,ee=f+x*2;Se<ee;Se++){let oe=nt*Se,Le=nt*(Se+1),Ce=Dt+qt+oe,W=Dt+St+oe,Fe=Dt+St+Le,_e=Dt+qt+Le;de(Ce,W,Fe,_e)}}}function le(_t,Dt,pt){c.push(_t),c.push(Dt),c.push(pt)}function on(_t,Dt,pt){Re(_t),Re(Dt),Re(pt);let qt=s.length/3,St=S.generateTopUV(n,s,qt-3,qt-2,qt-1);ze(St[0]),ze(St[1]),ze(St[2])}function de(_t,Dt,pt,qt){Re(_t),Re(Dt),Re(qt),Re(Dt),Re(pt),Re(qt);let St=s.length/3,Se=S.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);ze(Se[0]),ze(Se[1]),ze(Se[3]),ze(Se[1]),ze(Se[2]),ze(Se[3])}function Re(_t){s.push(c[_t*3+0]),s.push(c[_t*3+1]),s.push(c[_t*3+2])}function ze(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vf[s.type]().fromJSON(s)),new i(n,t.options)}},Ax={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[s*3],f=t[s*3+1];return[new xt(r,o),new xt(l,c),new xt(h,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],f=t[n*3+1],g=t[n*3+2],m=t[s*3],d=t[s*3+1],M=t[s*3+2],A=t[r*3],x=t[r*3+1],v=t[r*3+2];return Math.abs(l-f)<Math.abs(o-h)?[new xt(o,1-c),new xt(h,1-g),new xt(m,1-M),new xt(A,1-v)]:[new xt(l,1-c),new xt(f,1-g),new xt(d,1-M),new xt(x,1-v)]}};function Rx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nl=class i extends qh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Do=class i extends Ke{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],l=[],c=[],h=[],f=1/e,g=new H,m=new xt,d=new H,M=new H,A=new H,x=0,v=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,v=t[S+1].y-t[S].y,d.x=v*1,d.y=-x,d.z=v*0,A.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:A.normalize(),c.push(A.x,A.y,A.z);break;default:x=t[S+1].x-t[S].x,v=t[S+1].y-t[S].y,d.x=v*1,d.y=-x,d.z=v*0,M.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),c.push(d.x,d.y,d.z),A.copy(M)}for(let S=0;S<=e;S++){let L=n+S*f*s,E=Math.sin(L),P=Math.cos(L);for(let I=0;I<=t.length-1;I++){g.x=t[I].x*E,g.y=t[I].y,g.z=t[I].x*P,o.push(g.x,g.y,g.z),m.x=S/e,m.y=I/(t.length-1),l.push(m.x,m.y);let _=c[3*I+0]*E,R=c[3*I+1],k=c[3*I+0]*P;h.push(_,R,k)}}for(let S=0;S<e;S++)for(let L=0;L<t.length-1;L++){let E=L+S*t.length,P=E,I=E+t.length,_=E+t.length+1,R=E+1;r.push(P,I,R),r.push(_,R,I)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2)),this.setAttribute("normal",new Ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rn=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,f=c+1,g=t/l,m=e/c,d=[],M=[],A=[],x=[];for(let v=0;v<f;v++){let S=v*m-o;for(let L=0;L<h;L++){let E=L*g-r;M.push(E,-S,0),A.push(0,0,1),x.push(L/l),x.push(1-v/c)}}for(let v=0;v<c;v++)for(let S=0;S<l;S++){let L=S+h*v,E=S+h*(v+1),P=S+1+h*(v+1),I=S+1+h*v;d.push(L,E,I),d.push(E,P,I)}this.setIndex(d),this.setAttribute("position",new Ee(M,3)),this.setAttribute("normal",new Ee(A,3)),this.setAttribute("uv",new Ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pr=class i extends Ke{constructor(t=new Ti([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function h(f){let g=s.length/3,m=f.extractPoints(e),d=m.shape,M=m.holes;Wi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,v=M.length;x<v;x++){let S=M[x];Wi.isClockWise(S)===!0&&(M[x]=S.reverse())}let A=Wi.triangulateShape(d,M);for(let x=0,v=M.length;x<v;x++){let S=M[x];d=d.concat(S)}for(let x=0,v=d.length;x<v;x++){let S=d[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,v=A.length;x<v;x++){let S=A[x],L=S[0]+g,E=S[1]+g,P=S[2]+g;n.push(L,E,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Cx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var il=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+l,Math.PI),h=0,f=[],g=new H,m=new H,d=[],M=[],A=[],x=[];for(let v=0;v<=n;v++){let S=[],L=v/n,E=o+L*l,P=t*Math.cos(E),I=Math.sqrt(t*t-P*P),_=0;v===0&&o===0?_=.5/e:v===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let k=R/e,F=s+k*r;g.x=-I*Math.cos(F),g.y=P,g.z=I*Math.sin(F),M.push(g.x,g.y,g.z),m.copy(g).normalize(),A.push(m.x,m.y,m.z),x.push(k+_,1-L),S.push(h++)}f.push(S)}for(let v=0;v<n;v++)for(let S=0;S<e;S++){let L=f[v][S+1],E=f[v][S],P=f[v+1][S],I=f[v+1][S+1];(v!==0||o>0)&&d.push(L,E,I),(v!==n-1||c<Math.PI)&&d.push(E,P,I)}this.setIndex(d),this.setAttribute("position",new Ee(M,3)),this.setAttribute("normal",new Ee(A,3)),this.setAttribute("uv",new Ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sl=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],f=[],g=[],m=new H,d=new H,M=new H;for(let A=0;A<=n;A++){let x=o+A/n*l;for(let v=0;v<=s;v++){let S=v/s*r;d.x=(t+e*Math.cos(x))*Math.cos(S),d.y=(t+e*Math.cos(x))*Math.sin(S),d.z=e*Math.sin(x),h.push(d.x,d.y,d.z),m.x=t*Math.cos(S),m.y=t*Math.sin(S),M.subVectors(d,m).normalize(),f.push(M.x,M.y,M.z),g.push(v/s),g.push(A/n)}}for(let A=1;A<=n;A++)for(let x=1;x<=s;x++){let v=(s+1)*A+x-1,S=(s+1)*(A-1)+x-1,L=(s+1)*(A-1)+x,E=(s+1)*A+x;c.push(v,S,E),c.push(S,L,E)}this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cg(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cg(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=Fr(i[e]);for(let s in n)t[s]=n[s]}return t}function cg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Px(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var i0={clone:Fr,merge:Qn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=Px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new hn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qh=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rl=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ol=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=mu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tu=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eu=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _o(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nu=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Hf:r=t,l=2*e-n;break;case kf:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hf:o=t,c=2*n-e;break;case kf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,d=this._weightNext,M=(n-e)/(s-e),A=M*M,x=A*M,v=-m*x+2*m*A-m*M,S=(1+m)*x+(-1.5-2*m)*A+(-.5+m)*M+1,L=(-1-d)*x+(1.5+d)*A+.5*M,E=d*x-d*A;for(let P=0;P!==l;++P)r[P]=v*o[f+P]+S*o[h+P]+L*o[c+P]+E*o[g+P];return r}},iu=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=(n-e)/(s-e),g=1-f;for(let m=0;m!==l;++m)r[m]=o[h+m]*g+o[c+m]*f;return r}},su=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ru=class extends Ys{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this.inTangents,g=this.outTangents;if(!f||!g){let M=(n-e)/(s-e),A=1-M;for(let x=0;x!==l;++x)r[x]=o[h+x]*A+o[c+x]*M;return r}let m=l*2,d=t-1;for(let M=0;M!==l;++M){let A=o[h+M],x=o[c+M],v=d*m+M*2,S=g[v],L=g[v+1],E=t*m+M*2,P=f[E],I=f[E+1],_=Nx(n,e,S,P,s);r[M]=s0(_,A,L,I,x)}return r}};function s0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=s0(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Dx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bh(t.settings)&&(n.settings={inTangents:_o(t.settings.inTangents,Array),outTangents:_o(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ru(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Oh:e=this.InterpolantFactoryMethodLinear;break;case Ah:e=this.InterpolantFactoryMethodSmooth;break;case Bf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Oh;case this.InterpolantFactoryMethodSmooth:return Ah;case this.InterpolantFactoryMethodBezier:return Bf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bh(this.settings)&&(hg(this.settings.inTangents,t),hg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bh(this.settings)&&(ug(this.settings.inTangents,t),ug(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ve("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ve("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&U_(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){ve("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ah,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,h=t[l],f=t[l+1];if(h!==f&&(l!==1||h!==t[0]))if(s)c=!0;else{let g=l*n,m=g-n,d=g+n;for(let M=0;M!==n;++M){let A=e[g+M];if(A!==e[m+M]||A!==e[d+M]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let g=l*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[g+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ug(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Oh;var Zs=class extends _i{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Na;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};ou.prototype.ValueTypeName="color";var au=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};au.prototype.ValueTypeName="number";var lu=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),h=t*l;for(let f=h+l;h!==f;h+=4)Zi.slerpFlat(r,0,o,h-l,o,h,c);return r}},al=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends _i{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Na;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};cu.prototype.ValueTypeName="vector";var hu=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,g){return h.push(f,g),this},this.removeHandler=function(f){let g=h.indexOf(f);return g!==-1&&h.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=h.length;g<m;g+=2){let d=h[g],M=h[g+1];if(d.global&&(d.lastIndex=0),d.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},r0=new hu,uu=class{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ll=class extends No{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Of=new Xe,dg=new H,fg=new H,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dg.setFromMatrixPosition(t.matrixWorld),e.position.copy(dg),fg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Of,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Of)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eh=new H,wh=new Zi,ki=new H,hl=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eh,wh,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,wh,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eh,wh,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,wh,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new H,pg=new xt,mg=new xt,Vn=class extends hl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(cf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,pg,mg),e.subVectors(mg,pg)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yf=class extends cl{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},ul=class extends No{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},dl=class extends hl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zf=class extends cl{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fl=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Zf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xo=-90,vo=1,Uo=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(xo,vo,t,e);s.layers=this.layers,this.add(s);let r=new Vn(xo,vo,t,e);r.layers=this.layers,this.add(r);let o=new Vn(xo,vo,t,e);o.layers=this.layers,this.add(o);let l=new Vn(xo,vo,t,e);l.layers=this.layers,this.add(l);let c=new Vn(xo,vo,t,e);c.layers=this.layers,this.add(c);let h=new Vn(xo,vo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let h of e)this.remove(h);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,h,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,d),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},du=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sp="\\[\\]\\.:\\/",Ux=new RegExp("["+Sp+"]","g"),bp="[^"+Sp+"]",Fx="[^"+Sp.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",bp),Bx=/(WCOD+)?/.source.replace("WCOD",Fx),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bp),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bp),kx=new RegExp("^"+Ox+Bx+zx+Hx+"$"),Gx=["material","materials","bones","map"],Th=["__proto__","constructor","prototype"],Jf=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Th.includes(n)||Th.includes(e.objectIndex)||Th.includes(s)||Th.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Jf;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zS=new Float32Array(1);var Cp=class Cp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cp.prototype.isMatrix2=!0;var $f=Cp;function Ep(i,t,e,n){let s=Vx(n);switch(e){case fp:return i*t;case yu:return i*t/s.components*s.byteLength;case Mu:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case Su:return i*t*2/s.components*s.byteLength;case pp:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case bu:return i*t*4/s.components*s.byteLength;case vl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wu:case Au:return Math.max(i,16)*Math.max(t,8)/4;case Eu:case Tu:return Math.max(i,8)*Math.max(t,8)/2;case Ru:case Cu:case Iu:case Lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pu:case bl:case Du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zu:case Ju:case $u:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ku:case ju:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Qu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vx(i){switch(i){case ai:case cp:return{byteLength:1,components:1};case zo:case hp:case Ui:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case Ni:case _u:case xi:return{byteLength:4,components:1};case up:case dp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function A0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xx(i){let t=new WeakMap;function e(c,h){let f=c.array,g=c.usage,m=f.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,f,g),c.onUploadCallback();let M;if(f instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array!="undefined"&&f instanceof Float16Array)M=i.HALF_FLOAT;else if(f instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=i.SHORT;else if(f instanceof Uint32Array)M=i.UNSIGNED_INT;else if(f instanceof Int32Array)M=i.INT;else if(f instanceof Int8Array)M=i.BYTE;else if(f instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,f){let g=h.array,m=h.updateRanges;if(i.bindBuffer(f,c),m.length===0)i.bufferSubData(f,0,g);else{m.sort(s);let d=0;for(let M=1;M<m.length;M++){let A=m[d],x=m[M];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++d,m[d]=x)}m.length=d+1;for(let M=0,A=m.length;M<A;M++){let x=m[M];i.bufferSubData(f,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:r,remove:o,update:l}}var qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ov=`#ifdef USE_ANISOTROPY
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
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gv=`PhysicalMaterial material;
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
#endif`,Vv=`uniform sampler2D dfgLUT;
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
}`,Wv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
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
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Py=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform float backgroundBlurriness;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`uniform float scale;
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#define LAMBERT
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define MATCAP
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
}`,hM=`#define MATCAP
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
}`,uM=`#define NORMAL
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
}`,dM=`#define NORMAL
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
}`,fM=`#define PHONG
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
}`,pM=`#define PHONG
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
}`,mM=`#define STANDARD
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
}`,gM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,xM=`#define TOON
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
}`,vM=`uniform float size;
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
}`,yM=`uniform vec3 diffuse;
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
}`,MM=`#include <common>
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
}`,SM=`uniform vec3 color;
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
}`,bM=`uniform float rotation;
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
}`,EM=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:Zx,alphamap_pars_fragment:Jx,alphatest_fragment:$x,alphatest_pars_fragment:Kx,aomap_fragment:jx,aomap_pars_fragment:Qx,batching_pars_vertex:tv,batching_vertex:ev,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:_v,displacementmap_vertex:xv,emissivemap_fragment:vv,emissivemap_pars_fragment:yv,colorspace_fragment:Mv,colorspace_pars_fragment:Sv,envmap_fragment:bv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:wv,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Ov,envmap_vertex:Av,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Pv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Fv,lights_toon_fragment:Bv,lights_toon_pars_fragment:zv,lights_phong_fragment:Hv,lights_phong_pars_fragment:kv,lights_physical_fragment:Gv,lights_physical_pars_fragment:Vv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:qv,lightprobes_pars_fragment:Yv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:$v,logdepthbuf_vertex:Kv,map_fragment:jv,map_pars_fragment:Qv,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:xy,opaque_fragment:vy,packing:yy,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:by,dithering_pars_fragment:Ey,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Iy,skinning_pars_vertex:Ly,skinning_vertex:Dy,skinnormal_vertex:Ny,specularmap_fragment:Uy,specularmap_pars_fragment:Fy,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:zy,transmission_pars_fragment:Hy,uv_pars_fragment:ky,uv_pars_vertex:Gy,uv_vertex:Vy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:Yy,backgroundCube_frag:Zy,cube_vert:Jy,cube_frag:$y,depth_vert:Ky,depth_frag:jy,distance_vert:Qy,distance_frag:tM,equirect_vert:eM,equirect_frag:nM,linedashed_vert:iM,linedashed_frag:sM,meshbasic_vert:rM,meshbasic_frag:oM,meshlambert_vert:aM,meshlambert_frag:lM,meshmatcap_vert:cM,meshmatcap_frag:hM,meshnormal_vert:uM,meshnormal_frag:dM,meshphong_vert:fM,meshphong_frag:pM,meshphysical_vert:mM,meshphysical_frag:gM,meshtoon_vert:_M,meshtoon_frag:xM,points_vert:vM,points_frag:yM,shadow_vert:MM,shadow_frag:SM,sprite_vert:bM,sprite_frag:EM},Rl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Lr});r.uniforms.tEquirect.value=e;let o=new ue(s,r),l=e.minFilter;return e.minFilter===Nr&&(e.minFilter=Wn),new Uo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new ue(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ws||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rd(i,t,e){return new Rl(i,{minFilter:Nr,generateMipmaps:t,type:Ui,colorSpace:Ua,depthBuffer:e})}function ko(i,t,e){return new oi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:qn,blending:Lr,depthTest:!1,depthWrite:!1})}function o0(i){return ko(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(i){return ko(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wM=256,l0=256,TM=512,Lp=class{constructor(t){this._cubeMapGenerator=new sd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(td(6/r),16),wM),l=Math.min(2*o,l0),c=2/l,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rd(o,!1,!1),n.texture.minFilter=Wn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=AM());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/l),m.sourceSize.value=l,m.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ws||t.mapping===Ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(td(s),l0),TM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function AM(){return ko("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},ns={basic:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Qn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Qn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Qn([Xt.points,Xt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Qn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Qn([Xt.common,Xt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Qn([Xt.sprite,Xt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Qn([Xt.common,Xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Qn([Xt.lights,Xt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ns.physical={uniforms:Qn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var nd={r:0,b:0,g:0},RM=new Xe,R0=new Me;R0.set(-1,0,0,0,1,0,0,0,1);function CM(i,t,e,n,s,r){let o=new ge(0),l=s===!0?0:1,c,h,f=null,g=0,m=null,d=new WeakMap,M=null;function A(P){let I=P.isScene===!0?P.background:null;if(I&&I.isTexture){let _=I.mapping;(_===ws||_===Ks||_===_l||_===xl)&&P.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=x(P):I=t.get(I)}return I}function x(P){let I=P.background,_=d.get(P);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(P,_));let R=P.backgroundBlurriness;if(_.texture!==I||_.version!==I.pmremVersion||_.blurriness!==R){let k=I.image;if(!(k&&(I.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;M===null&&(M=new Lp(i)),_.renderTarget=M.fromTexture(I,R,_.renderTarget),_.texture!==I&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),I.addEventListener("dispose",_.onTextureDispose),_.texture=I),_.version=I.pmremVersion,_.blurriness=R}return _.renderTarget.texture}function v(P){let I=!1,_=A(P);_===null?L(o,l):_&&_.isColor&&(L(_,1),I=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(P,I){let _=A(I);_&&_.isCubeTexture?(h===void 0&&(h=new ue(new Ki(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Fr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(I.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(R0),h.material.toneMapped=Be.getTransfer(_.colorSpace)!==qe,(f!==_||g!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,g=_.version,m=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ue(new rn(2,2),new oi({name:"BackgroundMaterial",uniforms:Fr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=Be.getTransfer(_.colorSpace)!==qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||g!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,g=_.version,m=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function L(P,I){P.getRGB(nd,Mp(i)),e.buffers.color.setClear(nd.r,nd.g,nd.b,I,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return o},setClearColor:function(P,I=1){o.set(P),l=I,L(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,L(o,l)},render:v,addToRenderList:S,dispose:E}}function PM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function l(Y,Z,V,$,j){let ct=!1,nt=g(Y,$,V,Z);r!==nt&&(r=nt,h(r.object)),ct=d(Y,$,V,j),ct&&M(Y,$,V,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,E(Y,Z,V,$),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function h(Y){return i.bindVertexArray(Y)}function f(Y){return i.deleteVertexArray(Y)}function g(Y,Z,V,$){let j=$.wireframe===!0,ct=n[Z.id];ct===void 0&&(ct={},n[Z.id]=ct);let nt=Y.isInstancedMesh===!0?Y.id:0,ft=ct[nt];ft===void 0&&(ft={},ct[nt]=ft);let ot=ft[V.id];ot===void 0&&(ot={},ft[V.id]=ot);let gt=ot[j];return gt===void 0&&(gt=m(c()),ot[j]=gt),gt}function m(Y){let Z=[],V=[],$=[];for(let j=0;j<e;j++)Z[j]=0,V[j]=0,$[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:V,attributeDivisors:$,object:Y,attributes:{},index:null}}function d(Y,Z,V,$){let j=r.attributes,ct=Z.attributes,nt=0,ft=V.getAttributes();for(let ot in ft)if(ft[ot].location>=0){let Ct=j[ot],Vt=ct[ot];if(Vt===void 0&&(ot==="instanceMatrix"&&Y.instanceMatrix&&(Vt=Y.instanceMatrix),ot==="instanceColor"&&Y.instanceColor&&(Vt=Y.instanceColor)),Ct===void 0||Ct.attribute!==Vt||Vt&&Ct.data!==Vt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==$}function M(Y,Z,V,$){let j={},ct=Z.attributes,nt=0,ft=V.getAttributes();for(let ot in ft)if(ft[ot].location>=0){let Ct=ct[ot];Ct===void 0&&(ot==="instanceMatrix"&&Y.instanceMatrix&&(Ct=Y.instanceMatrix),ot==="instanceColor"&&Y.instanceColor&&(Ct=Y.instanceColor));let Vt={};Vt.attribute=Ct,Ct&&Ct.data&&(Vt.data=Ct.data),j[ot]=Vt,nt++}r.attributes=j,r.attributesNum=nt,r.index=$}function A(){let Y=r.newAttributes;for(let Z=0,V=Y.length;Z<V;Z++)Y[Z]=0}function x(Y){v(Y,0)}function v(Y,Z){let V=r.newAttributes,$=r.enabledAttributes,j=r.attributeDivisors;V[Y]=1,$[Y]===0&&(i.enableVertexAttribArray(Y),$[Y]=1),j[Y]!==Z&&(i.vertexAttribDivisor(Y,Z),j[Y]=Z)}function S(){let Y=r.newAttributes,Z=r.enabledAttributes;for(let V=0,$=Z.length;V<$;V++)Z[V]!==Y[V]&&(i.disableVertexAttribArray(V),Z[V]=0)}function L(Y,Z,V,$,j,ct,nt){nt===!0?i.vertexAttribIPointer(Y,Z,V,j,ct):i.vertexAttribPointer(Y,Z,V,$,j,ct)}function E(Y,Z,V,$){A();let j=$.attributes,ct=V.getAttributes(),nt=Z.defaultAttributeValues;for(let ft in ct){let ot=ct[ft];if(ot.location>=0){let gt=j[ft];if(gt===void 0&&(ft==="instanceMatrix"&&Y.instanceMatrix&&(gt=Y.instanceMatrix),ft==="instanceColor"&&Y.instanceColor&&(gt=Y.instanceColor)),gt!==void 0){let Ct=gt.normalized,Vt=gt.itemSize,pe=t.get(gt);if(pe===void 0)continue;let ht=pe.buffer,At=pe.type,Yt=pe.bytesPerElement,re=At===i.INT||At===i.UNSIGNED_INT||gt.gpuType===_u;if(gt.isInterleavedBufferAttribute){let Ht=gt.data,le=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,on=gt.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let de=0;de<ot.locationSize;de++)v(ot.location+de,Ht.meshPerAttribute);Y.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let de=0;de<ot.locationSize;de++)x(ot.location+de);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let de=0;de<ot.locationSize;de++)L(ot.location+de,Vt/ot.locationSize,At,Ct,le*Yt,(on+Vt/ot.locationSize*de)*Yt,re)}else{if(gt.isInstancedBufferAttribute){for(let Ht=0;Ht<ot.locationSize;Ht++)v(ot.location+Ht,gt.meshPerAttribute);Y.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ht=0;Ht<ot.locationSize;Ht++)x(ot.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ht=0;Ht<ot.locationSize;Ht++)L(ot.location+Ht,Vt/ot.locationSize,At,Ct,Vt*Yt,Vt/ot.locationSize*Ht*Yt,re)}}else if(nt!==void 0){let Ct=nt[ft];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(ot.location,Ct);break;case 3:i.vertexAttrib3fv(ot.location,Ct);break;case 4:i.vertexAttrib4fv(ot.location,Ct);break;default:i.vertexAttrib1fv(ot.location,Ct)}}}}S()}function P(){k();for(let Y in n){let Z=n[Y];for(let V in Z){let $=Z[V];for(let j in $){let ct=$[j];for(let nt in ct)f(ct[nt].object),delete ct[nt];delete $[j]}}delete n[Y]}}function I(Y){if(n[Y.id]===void 0)return;let Z=n[Y.id];for(let V in Z){let $=Z[V];for(let j in $){let ct=$[j];for(let nt in ct)f(ct[nt].object),delete ct[nt];delete $[j]}}delete n[Y.id]}function _(Y){for(let Z in n){let V=n[Z];for(let $ in V){let j=V[$];if(j[Y.id]===void 0)continue;let ct=j[Y.id];for(let nt in ct)f(ct[nt].object),delete ct[nt];delete j[Y.id]}}}function R(Y){for(let Z in n){let V=n[Z],$=Y.isInstancedMesh===!0?Y.id:0,j=V[$];if(j!==void 0){for(let ct in j){let nt=j[ct];for(let ft in nt)f(nt[ft].object),delete nt[ft];delete j[ct]}delete V[$],Object.keys(V).length===0&&delete n[Z]}}}function k(){F(),o=!0,r!==s&&(r=s,h(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:k,resetDefaultState:F,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:A,enableAttribute:x,disableUnusedAttributes:S}}function IM(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function l(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let d=0;d<f;d++)m+=h[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function LM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let R=_===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ai&&_!==xi&&!R&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(ye("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:E,maxSamples:P,samples:I}}function DM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Di,l=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let d=g.length!==0||m||n!==0||s;return s=m,n=g.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,d){let M=g.clippingPlanes,A=g.clipIntersection,x=g.clipShadows,v=i.get(g);if(!s||M===null||M.length===0||r&&!x)r?f(null):h();else{let S=r?0:n,L=S*4,E=v.clippingState||null;c.value=E,E=f(M,m,L,d);for(let P=0;P!==L;++P)E[P]=e[P];v.clippingState=E,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,m,d,M){let A=g!==null?g.length:0,x=null;if(A!==0){if(x=c.value,M!==!0||x===null){let v=d+A*4,S=m.matrixWorldInverse;l.getNormalMatrix(S),(x===null||x.length<v)&&(x=new Float32Array(v));for(let L=0,E=d;L!==A;++L,E+=4)o.copy(g[L]).applyMatrix4(S,l),o.normal.toArray(x,E),x[E+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,x}}var c0=256,NM=3,UM=20,C0=256,P0=16,FM=3,OM=new H,BM=new ge,od=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=OM}=r,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,m=c.autoClearColor,d=c.autoClearDepth,M=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(BM));let x=new Uo(n,s,f);return x.position.copy(l),x.update(c,t),c.autoClear=g,c.autoClearColor=m,c.autoClearDepth=d,c.autoClearStencil=M,t.background=A,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(c0,td(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===Ks?this._setSize(t.image.length===0?c0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rd(t,!1,!1),n=Math.log2(t)-NM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zM(),this._integrationMaterial=HM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/P0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-FM)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(C0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zM(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C0}u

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
	`)}function HM(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P0}},`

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
	`)}function kM(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UM}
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
	`)}function GM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?o(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===_l||d===xl)if(t.has(m)){let M=t.get(m).texture;return l(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let A=new Rl(M.height);return A.fromEquirectangularTexture(i,m),t.set(m,A),m.addEventListener("dispose",h),l(A.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,M=d===_l||d===xl,A=d===ws||d===Ks;if(M||A){let x=e.get(m),v=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return n===null&&(n=new od(i)),x=M?n.fromEquirectangular(m,x):n.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),x.texture;if(x!==void 0)return x.texture;{let S=m.image;return M&&S&&S.height>0||A&&S&&c(S)?(n===null&&(n=new od(i)),x=M?n.fromEquirectangular(m):n.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),m.addEventListener("dispose",f),x.texture):null}}}return m}function l(m,d){return d===_l?m.mapping=ws:d===xl&&(m.mapping=Ks),m}function c(m){let d=0,M=6;for(let A=0;A<M;A++)m[A]!==void 0&&d++;return d===M}function h(m){let d=m.target;d.removeEventListener("dispose",h);let M=t.get(d);M!==void 0&&(t.delete(d),M.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let M=e.get(d);M!==void 0&&(e.delete(d),M.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function VM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vi("WebGLRenderer: "+n+" extension not supported."),s}}}function WM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(M=>delete s[M]);function l(M){c(M.target)}function c(M){M.index!==null&&t.remove(M.index);for(let x in M.attributes)t.remove(M.attributes[x]);M.removeEventListener("dispose",l),delete s[M.id],o.unregister(M);let A=r.get(M);A&&(t.remove(A),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function h(M,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function f(M){let A=M.attributes;for(let x in A)t.update(A[x],i.ARRAY_BUFFER)}function g(M){let A=M.index,x=M.attributes.position,v=0;if(x===void 0)return;let S=A!==null?A.count:x.count-1,L=x.count>=65535?Wa:Va,E=new L(Math.ceil(S/3)*6,1),P=E.array;if(A!==null){let _=A.array;v=A.version;for(let R=0,k=0;R<S;R+=3){let F=_[R+0],Y=_[R+1],Z=_[R+2];P[k++]=F,P[k++]=Y,P[k++]=Y,P[k++]=Z,P[k++]=Z,P[k++]=F}}else{v=x.version;for(let _=0,R=0;_<S;_+=3){let k=_+0,F=_+1,Y=_+2;P[R++]=k,P[R++]=F,P[R++]=F,P[R++]=Y,P[R++]=Y,P[R++]=k}}E.version=v;let I=r.get(M);I&&t.remove(I),r.set(M,E)}function m(M){let A=r.get(M);if(A){let x=M.index;x!==null&&A.version<x.version&&g(M)}else g(M);return r.get(M)}function d(){for(let M in s){let A=s[M].deref();A!==void 0&&c(A)}}return{get:h,update:f,getWireframeAttribute:m,dispose:d}}function XM(i,t,e){let n;function s(g){n=g}let r,o;function l(g){r=g.type,o=g.bytesPerElement}function c(g,m){i.drawElements(n,m,r,g*o),e.update(m,n,1)}function h(g,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,g*o,d),e.update(m,n,d))}function f(g,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,d);let A=0;for(let x=0;x<d;x++)A+=m[x];e.update(A,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function qM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function YM(i,t,e){let n=new WeakMap,s=new hn;function r(o,l,c){let h=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==g){let k=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",k)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],L=0;d===!0&&(L=1),M===!0&&(L=2),A===!0&&(L=3);let E=l.attributes.position.count*L,P=1;E>t.maxTextureSize&&(P=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let I=new Float32Array(E*P*4*g),_=new za(I,E,P,g);_.type=xi,_.needsUpdate=!0;let R=L*4;for(let F=0;F<g;F++){let Y=x[F],Z=v[F],V=S[F],$=E*P*4*F;for(let j=0;j<Y.count;j++){let ct=j*R;d===!0&&(s.fromBufferAttribute(Y,j),I[$+ct+0]=s.x,I[$+ct+1]=s.y,I[$+ct+2]=s.z,I[$+ct+3]=0),M===!0&&(s.fromBufferAttribute(Z,j),I[$+ct+4]=s.x,I[$+ct+5]=s.y,I[$+ct+6]=s.z,I[$+ct+7]=0),A===!0&&(s.fromBufferAttribute(V,j),I[$+ct+8]=s.x,I[$+ct+9]=s.y,I[$+ct+10]=s.z,I[$+ct+11]=V.itemSize===4?s.w:1)}}m={count:g,texture:_,size:new xt(E,P)},n.set(l,m),l.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let A=0;A<h.length;A++)d+=h[A];let M=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function ZM(i,t,e,n,s){let r=new WeakMap;function o(h){let f=s.render.frame,g=h.geometry,m=t.get(h,g);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}var JM={[ep]:"LINEAR_TONE_MAPPING",[np]:"REINHARD_TONE_MAPPING",[ip]:"CINEON_TONE_MAPPING",[sp]:"ACES_FILMIC_TONE_MAPPING",[op]:"AGX_TONE_MAPPING",[gl]:"NEUTRAL_TONE_MAPPING",[rp]:"CUSTOM_TONE_MAPPING"};function $M(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new Ke;f.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let g=new Qh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ue(f,g),d=new dl(-1,1,1,-1,0,1),M=null,A=null,x=!1,v,S=null,L=[],E=!1,P=performance.now();this.setSize=function(I,_){o.setSize(I,_),l!==null&&l.setSize(I,_),c!==null&&c.setSize(I,_);for(let R=0;R<L.length;R++){let k=L[R];k.setSize&&k.setSize(I,_)}},this.setEffects=function(I){L=I,E=L.length>0&&L[0].isRenderPass===!0;let _=o.width,R=o.height;L.length>0&&l===null&&(l=new pi(_,R,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new pi(_,R,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&L.some(F=>F.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&h===null&&(h=new Es(_,R),r===!0&&(h.format=ts,h.type=Ur)),o.dispose(),o.depthTexture=k?h:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let F=0;F<L.length;F++){let Y=L[F];Y.setSize&&Y.setSize(_,R),k&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(h)}},this.begin=function(I,_){if(x||I.toneMapping===Qi&&L.length===0)return!1;if(S=_,_!==null){let R=_.width,k=_.height;(o.width!==R||o.height!==k)&&this.setSize(R,k)}return E===!1&&I.setRenderTarget(o),v=I.toneMapping,I.toneMapping=Qi,!0},this.hasRenderPass=function(){return E},this.end=function(I){I.toneMapping=v,x=!0;let _=performance.now(),R=(_-P)/1e3;P=_;let k=o,F=l;for(let Y=0;Y<L.length;Y++){let Z=L[Y];Z.enabled!==!1&&(Z.render(I,F,k,R),Z.needsSwap!==!1&&(k=F,F=F===l?c:l))}if(M!==I.outputColorSpace||A!==I.toneMapping){M=I.outputColorSpace,A=I.toneMapping,g.defines={},Be.getTransfer(M)===qe&&(g.defines.SRGB_TRANSFER="");let Y=JM[A];Y&&(g.defines[Y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=k.texture,I.setRenderTarget(S),I.render(m,d),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),g.dispose()}}var I0=new zn,L0=new Es(1,1),D0=new Ya(1),N0=new za,U0=new kh,F0=new qa,h0=[],u0=[],d0=new Float32Array(16),f0=new Float32Array(9),p0=new Float32Array(4);function Go(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=h0[s];if(r===void 0&&(r=new Float32Array(s),h0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ld(i,t){let e=u0[t];e===void 0&&(e=new Int32Array(t),u0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function KM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2fv(this.addr,t),Nn(e,t)}}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;i.uniform3fv(this.addr,t),Nn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4fv(this.addr,t),Nn(e,t)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;p0.set(n),i.uniformMatrix2fv(this.addr,!1,p0),Nn(e,n)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),Nn(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,n))return;d0.set(n),i.uniformMatrix4fv(this.addr,!1,d0),Nn(e,n)}}function s1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2iv(this.addr,t),Nn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3iv(this.addr,t),Nn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4iv(this.addr,t),Nn(e,t)}}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2uiv(this.addr,t),Nn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3uiv(this.addr,t),Nn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4uiv(this.addr,t),Nn(e,t)}}function cd(i){return i.version===0&&(i.compareFunction=_p,i.needsUpdate=!0),i}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cd(L0):r=I0,e.setTexture2D(t||r,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||U0,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cd(D0):r=F0,e.setTextureCube(t||r,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||N0,s)}function g1(i){switch(i){case 5126:return KM;case 35664:return jM;case 35665:return QM;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function _1(i,t){i.uniform1fv(this.addr,t)}function x1(i,t){let e=Go(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=Go(t,this.size,3);i.uniform3fv(this.addr,e)}function y1(i,t){let e=Go(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){let e=Go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S1(i,t){let e=Go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){let e=Go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E1(i,t){i.uniform1iv(this.addr,t)}function w1(i,t){i.uniform2iv(this.addr,t)}function T1(i,t){i.uniform3iv(this.addr,t)}function A1(i,t){i.uniform4iv(this.addr,t)}function R1(i,t){i.uniform1uiv(this.addr,t)}function C1(i,t){i.uniform2uiv(this.addr,t)}function P1(i,t){i.uniform3uiv(this.addr,t)}function I1(i,t){i.uniform4uiv(this.addr,t)}function L1(i,t,e){let n=this.cache,s=t.length,r=ld(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cd(L0):o=I0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function D1(i,t,e){let n=this.cache,s=t.length,r=ld(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||U0,r[o])}function N1(i,t,e){let n=this.cache,s=t.length,r=ld(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cd(D0):o=F0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function U1(i,t,e){let n=this.cache,s=t.length,r=ld(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||N0,r[o])}function F1(i){switch(i){case 5126:return _1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return E1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}var Dp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g1(e.type)}},Np=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F1(e.type)}},Up=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Pp=/(\w+)(\])?(\[|\.)?/g;function m0(i,t){i.seq.push(t),i.map[t.id]=t}function O1(i,t,e){let n=i.name,s=n.length;for(Pp.lastIndex=0;;){let r=Pp.exec(n),o=Pp.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===s){m0(e,h===void 0?new Dp(l,i,t):new Np(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Up(l),m0(e,g)),e=g}}}var Ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);O1(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function g0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B1=37297,z1=0;function H1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var _0=new Me;function k1(i){Be._getMatrix(_0,Be.workingColorSpace,i);let t=`mat3( ${_0.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function x0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H1(i.getShaderSource(t),l)}else return r}function G1(i,t){let e=k1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V1={[ep]:"Linear",[np]:"Reinhard",[ip]:"Cineon",[sp]:"ACESFilmic",[op]:"AgX",[gl]:"Neutral",[rp]:"Custom"};function W1(i,t){let e=V1[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var id=new H;function X1(){Be.getLuminanceCoefficients(id);let i=id.x.toFixed(4),t=id.y.toFixed(4),e=id.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function Y1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Al(i){return i!==""}function v0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(i){return i.replace(J1,$1)}function $1(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fp(e)}var K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(K1,j1)}function j1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function S0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q1={[Ir]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function tS(i){return Q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eS={[Ks]:"ENVMAP_MODE_REFRACTION"};function nS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iS={[mu]:"ENVMAP_BLENDING_MULTIPLY",[Ng]:"ENVMAP_BLENDING_MIX",[Ug]:"ENVMAP_BLENDING_ADD"};function sS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iS[i.combine]||"ENVMAP_BLENDING_NONE"}function rS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=tS(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=nS(e),g=sS(e),m=q1(e),d=Y1(r),M=s.createProgram(),A,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Al).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Al).join(`
`),x.length>0&&(x+=`
`)):(A=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),x=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Qi?W1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Al).join(`
`)),o=Fp(o),o=v0(o,e),o=y0(o,e),l=Fp(l),l=v0(l,e),l=y0(l,e),o=M0(o),l=M0(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",e.glslVersion===vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=v+A+o,L=v+x+l,E=g0(s,s.VERTEX_SHADER,S),P=g0(s,s.FRAGMENT_SHADER,L);s.attachShader(M,E),s.attachShader(M,P),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(F){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(M)||"",Z=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(P)||"",$=Y.trim(),j=Z.trim(),ct=V.trim(),nt=!0,ft=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,E,P);else{let ot=x0(s,E,"vertex"),gt=x0(s,P,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+$+`
`+ot+`
`+gt)}else $!==""?ye("WebGLProgram: Program Info Log:",$):(j===""||ct==="")&&(ft=!1);ft&&(F.diagnostics={runnable:nt,programLog:$,vertexShader:{log:j,prefix:A},fragmentShader:{log:ct,prefix:x}})}s.deleteShader(E),s.deleteShader(P),_=new Ho(s,M),R=Z1(s,M)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(M,B1)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=P,this}var oS=0,Op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bp(t),e.set(t,n)),n}},Bp=class{constructor(t){this.id=oS++,this.code=t,this.usedTimes=0}};function aS(i){return i===js||i===bl||i===El}function lS(i,t,e,n,s,r){let o=new Ha,l=new Op,c=new Set,h=[],f=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function M(_,R,k,F,Y,Z){let V=F.fog,$=Y.geometry,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,ct=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=t.get(_.envMap||j,ct),ft=m[_.type],ot=n.precision;_.precision!==null&&(ot=n.getMaxPrecision(_.precision),ot!==_.precision&&ye("WebGLProgram.getParameters:",_.precision,"not supported, using",ot,"instead."));let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=gt!==void 0?gt.length:0,Vt=0;$.morphAttributes.position!==void 0&&(Vt=1),$.morphAttributes.normal!==void 0&&(Vt=2),$.morphAttributes.color!==void 0&&(Vt=3);let pe,ht,At,Yt;if(ft){let zt=ns[ft];pe=zt.vertexShader,ht=zt.fragmentShader}else{pe=_.vertexShader,ht=_.fragmentShader;let zt=l.getVertexShaderStage(_),be=l.getFragmentShaderStage(_);l.update(_,zt,be),At=zt.id,Yt=be.id}let re=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),le=Y.isInstancedMesh===!0,on=Y.isBatchedMesh===!0,de=!!_.map,Re=!!_.matcap,ze=!!nt,_t=ze&&nt.isPMREMTexture===!0,Dt=!!_.aoMap,pt=!!_.lightMap,qt=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,Se=!!_.displacementMap,ee=!!_.emissiveMap,oe=!!_.metalnessMap,Le=!!_.roughnessMap,Ce=_.anisotropy>0,W=_.clearcoat>0,Fe=_.diffuseRoughness>0,_e=_.dispersion>0,kt=_.retroreflectivity>0,Et=_.iridescence>0,nn=_.sheen>0,ce=_.transmission>0,Zt=Ce&&!!_.anisotropyMap,N=W&&!!_.clearcoatMap,w=W&&!!_.clearcoatNormalMap,J=W&&!!_.clearcoatRoughnessMap,vt=Fe&&!!_.diffuseRoughnessMap,ut=Et&&!!_.iridescenceMap,Rt=Et&&!!_.iridescenceThicknessMap,Ut=nn&&!!_.sheenColorMap,at=nn&&!!_.sheenRoughnessMap,rt=!!_.specularMap,Nt=!!_.specularColorMap,Jt=!!_.specularIntensityMap,B=ce&&!!_.transmissionMap,lt=ce&&!!_.thicknessMap,yt=!!_.gradientMap,wt=!!_.alphaMap,Ft=_.alphaTest>0,Gt=!!_.alphaHash,fe=!!_.extensions,Mt=Qi;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Te=_t?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,te={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:pe,fragmentShader:ht,defines:_.defines,customVertexShaderID:At,customFragmentShaderID:Yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ot,batching:on,batchingColor:on&&Y._colorsTexture!==null,instancing:le,instancingColor:le&&Y.instanceColor!==null,instancingMorph:le&&Y.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:Re,envMap:ze,envMapMode:ze&&nt.mapping,envMapPMREM:_t,envMapMaxLod:_t?Te.length-1:null,envMapSize:_t?Te[0].width:null,aoMap:Dt,lightMap:pt,bumpMap:qt,normalMap:St,displacementMap:Se,emissiveMap:ee,normalMapObjectSpace:St&&_.normalMapType===Bg,normalMapTangentSpace:St&&_.normalMapType===wl,packedNormalMap:St&&_.normalMapType===wl&&aS(_.normalMap.format),metalnessMap:oe,roughnessMap:Le,anisotropy:Ce,anisotropyMap:Zt,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Fe,diffuseRoughnessMap:vt,dispersion:_e,retroreflection:kt,iridescence:Et,iridescenceMap:ut,iridescenceThicknessMap:Rt,sheen:nn,sheenColorMap:Ut,sheenRoughnessMap:at,specularMap:rt,specularColorMap:Nt,specularIntensityMap:Jt,transmission:ce,transmissionMap:B,thicknessMap:lt,gradientMap:yt,opaque:_.transparent===!1&&_.blending===Oo&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ft,alphaHash:Gt,combine:_.combine,mapUv:de&&d(_.map.channel),aoMapUv:Dt&&d(_.aoMap.channel),lightMapUv:pt&&d(_.lightMap.channel),bumpMapUv:qt&&d(_.bumpMap.channel),normalMapUv:St&&d(_.normalMap.channel),displacementMapUv:Se&&d(_.displacementMap.channel),emissiveMapUv:ee&&d(_.emissiveMap.channel),metalnessMapUv:oe&&d(_.metalnessMap.channel),roughnessMapUv:Le&&d(_.roughnessMap.channel),anisotropyMapUv:Zt&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:Nt&&d(_.specularColorMap.channel),specularIntensityMapUv:Jt&&d(_.specularIntensityMap.channel),transmissionMapUv:B&&d(_.transmissionMap.channel),thicknessMapUv:lt&&d(_.thicknessMap.channel),alphaMapUv:wt&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(St||Ce),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(de||wt),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ht,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Vt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&Be.getTransfer(_.map.colorSpace)===qe,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&Be.getTransfer(_.emissiveMap.colorSpace)===qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||on)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function A(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)R.push(k),R.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(x(R,_),v(R,_)),R.push(_.customProgramCacheKey),R.join()}function x(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function v(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let R=m[_.type],k;if(R){let F=ns[R];k=i0.clone(F.uniforms)}else k=_.uniforms;return k}function L(_,R){let k=f.get(R);return k!==void 0?++k.usedTimes:(k=new rS(i,R,_,s),h.push(k),f.set(R,k)),k}function E(_){if(--_.usedTimes===0){let R=h.indexOf(_);h[R]=h[h.length-1],h.pop(),f.delete(_.cacheKey),_.destroy()}}function P(_){l.remove(_)}function I(){l.dispose()}return{getParameters:M,getProgramCacheKey:A,getUniforms:S,acquireProgram:L,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:I}}function cS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function E0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,M,A,x,v){let S=i[t];return S===void 0?(S={id:m.id,object:m,geometry:d,material:M,materialVariant:o(m),groupOrder:A,renderOrder:m.renderOrder,z:x,group:v},i[t]=S):(S.id=m.id,S.object=m,S.geometry=d,S.material=M,S.materialVariant=o(m),S.groupOrder=A,S.renderOrder=m.renderOrder,S.z=x,S.group=v),t++,S}function c(m,d,M,A,x,v,S){S.reversedDepth===!0&&(x=-x);let L=l(m,d,M,A,x,v);M.transmission>0?n.push(L):M.transparent===!0?s.push(L):e.push(L)}function h(m,d,M,A,x,v){let S=l(m,d,M,A,x,v);M.transmission>0?n.unshift(S):M.transparent===!0?s.unshift(S):e.unshift(S)}function f(m,d){e.length>1&&e.sort(m||hS),n.length>1&&n.sort(d||b0),s.length>1&&s.sort(d||b0)}function g(){for(let m=t,d=i.length;m<d;m++){let M=i[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:g,sort:f}}function uS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new E0,i.set(n,[o])):s>=r.length?(o=new E0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ge};break;case"SpotLight":e={position:new H,direction:new H,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function fS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pS=0;function mS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gS(i){let t=new dS,e=fS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Xe,o=new Xe;function l(h){let f=0,g=0,m=0,d=0,M=0,A=0,x=0,v=0,S=0,L=0,E=0,P=0,I=0,_=0,R=0,k=0;h.sort(mS);for(let Y=0,Z=h.length;Y<Z;Y++){let V=h[Y],$=V.color,j=V.intensity,ct=V.distance,nt=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===js?nt=V.shadow.map.texture:nt=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)f+=$.r*j,g+=$.g*j,m+=$.b*j;else if(V.isSunLight){let ft=t.get(V);if(ft.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let ot=V.shadow,gt=e.get(V);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[M]=gt,n.sunShadowMap[M]=nt;let Ct=ot.getViewportCount();for(let Vt=0;Vt<Ct;Vt++)n.sunShadowMatrix[A+Vt]=ot.getMatrix(Vt),n.sunShadowCascade[A+Vt]=ot._cascadeData[Vt];A+=Ct,M++}n.sun[d]=ft,d++}else if(V.isDirectionalLight){let ft=t.get(V);if(ft.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let ot=V.shadow,gt=e.get(V);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,n.directionalShadow[x]=gt,n.directionalShadowMap[x]=nt,n.directionalShadowMatrix[x]=V.shadow.matrix,P++}n.directional[x]=ft,x++}else if(V.isSpotLight){let ft=t.get(V);ft.position.setFromMatrixPosition(V.matrixWorld),ft.color.copy($).multiplyScalar(j),ft.distance=ct,ft.coneCos=Math.cos(V.angle),ft.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ft.decay=V.decay,n.spot[S]=ft;let ot=V.shadow;if(V.map&&(n.spotLightMap[R]=V.map,R++,ot.updateMatrices(V),V.castShadow&&k++),n.spotLightMatrix[S]=ot.matrix,V.castShadow){let gt=e.get(V);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,n.spotShadow[S]=gt,n.spotShadowMap[S]=nt,_++}S++}else if(V.isRectAreaLight){let ft=t.get(V);ft.color.copy($).multiplyScalar(j),ft.halfWidth.set(V.width*.5,0,0),ft.halfHeight.set(0,V.height*.5,0),n.rectArea[L]=ft,L++}else if(V.isPointLight){let ft=t.get(V);if(ft.color.copy(V.color).multiplyScalar(V.intensity),ft.distance=V.distance,ft.decay=V.decay,V.castShadow){let ot=V.shadow,gt=e.get(V);gt.shadowIntensity=ot.intensity,gt.shadowBias=ot.bias,gt.shadowNormalBias=ot.normalBias,gt.shadowRadius=ot.radius,gt.shadowMapSize=ot.mapSize,gt.shadowCameraNear=ot.camera.near,gt.shadowCameraFar=ot.camera.far,n.pointShadow[v]=gt,n.pointShadowMap[v]=nt,n.pointShadowMatrix[v]=V.shadow.matrix,I++}n.point[v]=ft,v++}else if(V.isHemisphereLight){let ft=t.get(V);ft.skyColor.copy(V.color).multiplyScalar(j),ft.groundColor.copy(V.groundColor).multiplyScalar(j),n.hemi[E]=ft,E++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=m;let F=n.hash;(F.sunLength!==d||F.directionalLength!==x||F.pointLength!==v||F.spotLength!==S||F.rectAreaLength!==L||F.hemiLength!==E||F.numSunShadows!==M||F.numDirectionalShadows!==P||F.numPointShadows!==I||F.numSpotShadows!==_||F.numSpotMaps!==R)&&(n.sun.length=d,n.directional.length=x,n.spot.length=S,n.rectArea.length=L,n.point.length=v,n.hemi.length=E,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+R-k,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=k,F.sunLength=d,F.directionalLength=x,F.pointLength=v,F.spotLength=S,F.rectAreaLength=L,F.hemiLength=E,F.numSunShadows=M,F.numDirectionalShadows=P,F.numPointShadows=I,F.numSpotShadows=_,F.numSpotMaps=R,n.version=pS++)}function c(h,f){let g=0,m=0,d=0,M=0,A=0,x=0,v=f.matrixWorldInverse;for(let S=0,L=h.length;S<L;S++){let E=h[S];if(E.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(v),g++}else if(E.isDirectionalLight){let P=n.directional[m];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),m++}else if(E.isSpotLight){let P=n.spot[M];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),M++}else if(E.isRectAreaLight){let P=n.rectArea[A];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(E.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),A++}else if(E.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(v),d++}else if(E.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(v),x++}}}return{setup:l,setupView:c,state:n}}function w0(i){let t=new gS(i),e=[],n=[],s=[];function r(g){f.camera=g,e.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function h(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function _S(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new w0(i),t.set(s,[l])):r>=o.length?(l=new w0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vS=`uniform sampler2D shadow_pass;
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
}`,yS=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],MS=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],T0=new Xe,Tl=new H,Ip=new H;function SS(i,t,e){let n=new Ws,s=new xt,r=new xt,o=new hn,l=new tu,c=new eu,h={},f=e.maxTextureSize,g={[$s]:qn,[qn]:$s,[mn]:mn},m=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:xS,fragmentShader:vS}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let M=new Ke;M.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ue(M,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let v=this.type;this.render=function(I,_,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;this.type===pu&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let k=i.getRenderTarget(),F=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Lr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let V=v!==this.type;V&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(j=>j.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,j=I.length;$<j;$++){let ct=I[$],nt=ct.shadow;if(nt===void 0){ye("WebGLShadowMap:",ct,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let ft=nt.getFrameExtents();s.multiply(ft),r.copy(nt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ft.x),s.x=r.x*ft.x,nt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ft.y),s.y=r.y*ft.y,nt.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=ot,nt.map===null||V===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===Fo){if(ct.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new pi(s.x,s.y,{format:js,type:Ui,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),nt.map.texture.name=ct.name+".shadowMap",nt.map.depthTexture=new Es(s.x,s.y,xi),nt.map.depthTexture.name=ct.name+".shadowMapDepth",nt.map.depthTexture.format=qi,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=yn,nt.map.depthTexture.magFilter=yn}else ct.isPointLight?(nt.map=new Rl(s.x),nt.map.depthTexture=new Ya(s.x,Ni)):(nt.map=new pi(s.x,s.y),nt.map.depthTexture=new Es(s.x,s.y,Ni)),nt.map.depthTexture.name=ct.name+".shadowMap",nt.map.depthTexture.format=qi,this.type===Ir?(nt.map.depthTexture.compareFunction=ot?gp:mp,nt.map.depthTexture.minFilter=Wn,nt.map.depthTexture.magFilter=Wn):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=yn,nt.map.depthTexture.magFilter=yn);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==s.x||nt.map.height!==s.y)&&nt.map.setSize(s.x,s.y);let gt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();ct.isPointLight!==!0&&nt.updateMatrices(ct,R);let Ct=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:R.layers;for(let Vt=0;Vt<gt;Vt++){let pe=nt.getCamera(Vt);if(ct.isPointLight){let ht=nt.camera,At=nt.matrix,Yt=ct.distance||ht.far;Yt!==ht.far&&(ht.far=Yt,ht.updateProjectionMatrix()),Tl.setFromMatrixPosition(ct.matrixWorld),ht.position.copy(Tl),Ip.copy(ht.position),Ip.add(yS[Vt]),ht.up.copy(MS[Vt]),ht.lookAt(Ip),ht.updateMatrixWorld(),At.makeTranslation(-Tl.x,-Tl.y,-Tl.z),T0.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(T0,ht.coordinateSystem,ht.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(nt.map,Vt),i.clear();else{Vt===0&&(i.setRenderTarget(nt.map),i.clear());let ht=nt.getViewport(Vt);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),Z.viewport(o)}n=nt.getFrustum(Vt),E(_,R,pe,ct,Ct,this.type)}nt.isPointLightShadow!==!0&&this.type===Fo&&S(nt,R),nt.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(k,F,Y)};function S(I,_){let R=t.update(A);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new pi(s.x,s.y,{format:js,type:Ui}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),m.uniforms.shadow_pass.value=I.map.depthTexture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(_,null,R,m,A,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(_,null,R,d,A,null)}function L(I,_,R,k){let F=null,Y=R.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)F=Y;else if(F=R.isPointLight===!0?c:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Z=F.uuid,V=_.uuid,$=h[Z];$===void 0&&($={},h[Z]=$);let j=$[V];j===void 0&&(j=F.clone(),$[V]=j,_.addEventListener("dispose",P)),F=j}if(F.visible=_.visible,F.wireframe=_.wireframe,k===Fo?F.side=_.shadowSide!==null?_.shadowSide:_.side:F.side=_.shadowSide!==null?_.shadowSide:g[_.side],F.alphaMap=_.alphaMap,F.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,F.map=_.map,F.clipShadows=_.clipShadows,F.clippingPlanes=_.clippingPlanes,F.clipIntersection=_.clipIntersection,F.displacementMap=_.displacementMap,F.displacementScale=_.displacementScale,F.displacementBias=_.displacementBias,F.wireframeLinewidth=_.wireframeLinewidth,F.linewidth=_.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let Z=i.properties.get(F);Z.light=R}return F}function E(I,_,R,k,F,Y){if(I.visible===!1)return;if(I.layers.test(F)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Y===Fo)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,I.matrixWorld);let $=t.update(I),j=I.material;if(Array.isArray(j)){let ct=$.groups;for(let nt=0,ft=ct.length;nt<ft;nt++){let ot=ct[nt],gt=j[ot.materialIndex];if(gt&&gt.visible){let Ct=L(I,gt,k,Y);I.onBeforeShadow(i,I,_,R,$,Ct,ot),i.renderBufferDirect(R,null,$,Ct,I,ot),I.onAfterShadow(i,I,_,R,$,Ct,ot)}}}else if(j.visible){let ct=L(I,j,k,Y);I.onBeforeShadow(i,I,_,R,$,ct,null),i.renderBufferDirect(R,null,$,ct,I,null),I.onAfterShadow(i,I,_,R,$,ct,null)}}let V=I.children;for(let $=0,j=V.length;$<j;$++)E(V[$],_,R,k,F,Y)}function P(I){I.target.removeEventListener("dispose",P);for(let R in h){let k=h[R],F=I.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function bS(i,t){function e(){let B=!1,lt=new hn,yt=null,wt=new hn(0,0,0,0);return{setMask:function(Ft){yt!==Ft&&!B&&(i.colorMask(Ft,Ft,Ft,Ft),yt=Ft)},setLocked:function(Ft){B=Ft},setClear:function(Ft,Gt,fe,Mt,Te){Te===!0&&(Ft*=Mt,Gt*=Mt,fe*=Mt),lt.set(Ft,Gt,fe,Mt),wt.equals(lt)===!1&&(i.clearColor(Ft,Gt,fe,Mt),wt.copy(lt))},reset:function(){B=!1,yt=null,wt.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,yt=null,wt=null,Ft=null;return{setReversed:function(Gt){if(lt!==Gt){let fe=t.get("EXT_clip_control");Gt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),lt=Gt;let Mt=Ft;Ft=null,this.setClear(Mt)}},getReversed:function(){return lt},setTest:function(Gt){Gt?Ht(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Gt){yt!==Gt&&!B&&(i.depthMask(Gt),yt=Gt)},setFunc:function(Gt){if(lt&&(Gt=Zg[Gt]),wt!==Gt){switch(Gt){case Ch:i.depthFunc(i.NEVER);break;case Ph:i.depthFunc(i.ALWAYS);break;case Ih:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case Lh:i.depthFunc(i.EQUAL);break;case Dh:i.depthFunc(i.GEQUAL);break;case Nh:i.depthFunc(i.GREATER);break;case Uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Gt}},setLocked:function(Gt){B=Gt},setClear:function(Gt){Ft!==Gt&&(Ft=Gt,lt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){B=!1,yt=null,wt=null,Ft=null,lt=!1}}}function s(){let B=!1,lt=null,yt=null,wt=null,Ft=null,Gt=null,fe=null,Mt=null,Te=null;return{setTest:function(te){B||(te?Ht(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(te){lt!==te&&!B&&(i.stencilMask(te),lt=te)},setFunc:function(te,zt,be){(yt!==te||wt!==zt||Ft!==be)&&(i.stencilFunc(te,zt,be),yt=te,wt=zt,Ft=be)},setOp:function(te,zt,be){(Gt!==te||fe!==zt||Mt!==be)&&(i.stencilOp(te,zt,be),Gt=te,fe=zt,Mt=be)},setLocked:function(te){B=te},setClear:function(te){Te!==te&&(i.clearStencil(te),Te=te)},reset:function(){B=!1,lt=null,yt=null,wt=null,Ft=null,Gt=null,fe=null,Mt=null,Te=null}}}let r=new e,o=new n,l=new s,c={},h=new WeakMap,f={},g={},m={},d=new WeakMap,M=[],A=null,x=!1,v=null,S=null,L=null,E=null,P=null,I=null,_=null,R=new ge(0,0,0),k=0,F=!1,Y=null,Z=null,V=null,$=null,j=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,ft=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(ot)[1]),nt=ft>=1):ot.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),nt=ft>=2);let gt=null,Ct={},Vt=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ht=new hn().fromArray(Vt),At=new hn().fromArray(pe);function Yt(B,lt,yt,wt){let Ft=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(B,Gt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<yt;fe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(lt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Gt}let re={};re[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ht(i.DEPTH_TEST),o.setFunc(Mo),St(!1),Se(Kf),Ht(i.CULL_FACE),pt(Lr);function Ht(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function le(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function on(B,lt){return B===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===lt&&m[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),m[i.DRAW_FRAMEBUFFER]=lt,m[i.READ_FRAMEBUFFER]=lt,!0):m[B]===lt?!1:(i.bindFramebuffer(B,lt),m[B]=lt,!0)}function de(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),m[B]||null}function Re(B,lt){let yt=M,wt=!1;if(B){yt=d.get(lt),yt===void 0&&(yt=[],d.set(lt,yt));let Ft=B.textures;if(yt.length!==Ft.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,fe=Ft.length;Gt<fe;Gt++)yt[Gt]=i.COLOR_ATTACHMENT0+Gt;yt.length=Ft.length,wt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(yt)}function ze(B){return A!==B?(i.useProgram(B),A=B,!0):!1}let _t={[Dr]:i.FUNC_ADD,[xg]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};_t[yg]=i.MIN,_t[Mg]=i.MAX;let Dt={[Sg]:i.ZERO,[ml]:i.ONE,[bg]:i.SRC_COLOR,[tp]:i.SRC_ALPHA,[Cg]:i.SRC_ALPHA_SATURATE,[Ag]:i.DST_COLOR,[wg]:i.DST_ALPHA,[Eg]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Rg]:i.ONE_MINUS_DST_COLOR,[Tg]:i.ONE_MINUS_DST_ALPHA,[Pg]:i.CONSTANT_COLOR,[Ig]:i.ONE_MINUS_CONSTANT_COLOR,[Lg]:i.CONSTANT_ALPHA,[Dg]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(B,lt,yt,wt,Ft,Gt,fe,Mt,Te,te){if(B===Lr){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(Ht(i.BLEND),x=!0),B!==pl){if(B!==v||te!==F){if((S!==Dr||P!==Dr)&&(i.blendEquation(i.FUNC_ADD),S=Dr,P=Dr),te)switch(B){case Oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",B);break}else switch(B){case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jf:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",B);break}L=null,E=null,I=null,_=null,R.set(0,0,0),k=0,v=B,F=te}return}Ft=Ft||lt,Gt=Gt||yt,fe=fe||wt,(lt!==S||Ft!==P)&&(i.blendEquationSeparate(_t[lt],_t[Ft]),S=lt,P=Ft),(yt!==L||wt!==E||Gt!==I||fe!==_)&&(i.blendFuncSeparate(Dt[yt],Dt[wt],Dt[Gt],Dt[fe]),L=yt,E=wt,I=Gt,_=fe),(Mt.equals(R)===!1||Te!==k)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Te),R.copy(Mt),k=Te),v=B,F=!1}function qt(B,lt){B.side===mn?le(i.CULL_FACE):Ht(i.CULL_FACE);let yt=B.side===qn;lt&&(yt=!yt),St(yt),B.blending===Oo&&B.transparent===!1?pt(Lr):pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let wt=B.stencilWrite;l.setTest(wt),wt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(B){Y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),Y=B)}function Se(B){B!==gg?(Ht(i.CULL_FACE),B!==Z&&(B===Kf?i.cullFace(i.BACK):B===_g?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),Z=B}function ee(B){B!==V&&(nt&&i.lineWidth(B),V=B)}function oe(B,lt,yt){B?(Ht(i.POLYGON_OFFSET_FILL),($!==lt||j!==yt)&&($=lt,j=yt,o.getReversed()&&(lt=-lt,yt=-yt),i.polygonOffset(lt,yt))):le(i.POLYGON_OFFSET_FILL)}function Le(B){B?Ht(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Ce(B){B===void 0&&(B=i.TEXTURE0+ct-1),gt!==B&&(i.activeTexture(B),gt=B)}function W(B,lt,yt){yt===void 0&&(gt===null?yt=i.TEXTURE0+ct-1:yt=gt);let wt=Ct[yt];wt===void 0&&(wt={type:void 0,texture:void 0},Ct[yt]=wt),(wt.type!==B||wt.texture!==lt)&&(gt!==yt&&(i.activeTexture(yt),gt=yt),i.bindTexture(B,lt||re[B]),wt.type=B,wt.texture=lt)}function Fe(){let B=Ct[gt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function Et(){try{i.texSubImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function nn(){try{i.texSubImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function w(){try{i.texStorage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function J(){try{i.texImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function vt(){try{i.texImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function ut(B){return g[B]!==void 0?g[B]:i.getParameter(B)}function Rt(B,lt){g[B]!==lt&&(i.pixelStorei(B,lt),g[B]=lt)}function Ut(B){ht.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ht.copy(B))}function at(B){At.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),At.copy(B))}function rt(B,lt){let yt=h.get(lt);yt===void 0&&(yt=new WeakMap,h.set(lt,yt));let wt=yt.get(B);wt===void 0&&(wt=i.getUniformBlockIndex(lt,B.name),i.uniformBlockBinding(lt,wt,wt),yt.set(B,wt))}function Nt(B,lt,yt){let Ft=h.get(lt).get(B);c[Ft]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,yt),c[Ft]=yt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},gt=null,Ct={},m={},c={},d=new WeakMap,M=[],A=null,x=!1,v=null,S=null,L=null,E=null,P=null,I=null,_=null,R=new ge(0,0,0),k=0,F=!1,Y=null,Z=null,V=null,$=null,j=null,ht.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Ht,disable:le,bindFramebuffer:on,getBoundFramebuffer:de,drawBuffers:Re,useProgram:ze,setBlending:pt,setMaterial:qt,setFlipSided:St,setCullFace:Se,setLineWidth:ee,setPolygonOffset:oe,setScissorTest:Le,activeTexture:Ce,bindTexture:W,unbindTexture:Fe,compressedTexImage2D:_e,compressedTexImage3D:kt,texImage2D:J,texImage3D:vt,pixelStorei:Rt,getParameter:ut,updateUBOMapping:rt,uniformBlockBinding:Nt,texStorage2D:N,texStorage3D:w,texSubImage2D:Et,texSubImage3D:nn,compressedTexSubImage2D:ce,compressedTexSubImage3D:Zt,scissor:Ut,viewport:at,reset:Jt}}function ES(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,f=new WeakMap,g=new Set,m,d=new WeakMap,M=new Set,A=new FinalizationRegistry(N=>M.delete(N)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,w){return x?new OffscreenCanvas(N,w):Oa("canvas")}function S(N,w,J){let vt=1,ut=Zt(N);if((ut.width>J||ut.height>J)&&(vt=J/Math.max(ut.width,ut.height)),vt<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let Rt=Math.floor(vt*ut.width),Ut=Math.floor(vt*ut.height);m===void 0&&(m=v(Rt,Ut));let at=w?v(Rt,Ut):m;return at.width=Rt,at.height=Ut,at.getContext("2d").drawImage(N,0,0,Rt,Ut),ye("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Rt+"x"+Ut+")."),at}else return"data"in N&&ye("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function L(N){return N.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function E(N){i.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(N,w,J,vt,ut,Rt=!1){if(N!==null){if(i[N]!==void 0)return i[N];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ut;vt&&(Ut=t.get("EXT_texture_norm16"),Ut||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=w;if(w===i.RED&&(J===i.FLOAT&&(at=i.R32F),J===i.HALF_FLOAT&&(at=i.R16F),J===i.UNSIGNED_BYTE&&(at=i.R8),J===i.UNSIGNED_SHORT&&Ut&&(at=Ut.R16_EXT),J===i.SHORT&&Ut&&(at=Ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.R8UI),J===i.UNSIGNED_SHORT&&(at=i.R16UI),J===i.UNSIGNED_INT&&(at=i.R32UI),J===i.BYTE&&(at=i.R8I),J===i.SHORT&&(at=i.R16I),J===i.INT&&(at=i.R32I)),w===i.RG&&(J===i.FLOAT&&(at=i.RG32F),J===i.HALF_FLOAT&&(at=i.RG16F),J===i.UNSIGNED_BYTE&&(at=i.RG8),J===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RG16_EXT),J===i.SHORT&&Ut&&(at=Ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RG8UI),J===i.UNSIGNED_SHORT&&(at=i.RG16UI),J===i.UNSIGNED_INT&&(at=i.RG32UI),J===i.BYTE&&(at=i.RG8I),J===i.SHORT&&(at=i.RG16I),J===i.INT&&(at=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGB8UI),J===i.UNSIGNED_SHORT&&(at=i.RGB16UI),J===i.UNSIGNED_INT&&(at=i.RGB32UI),J===i.BYTE&&(at=i.RGB8I),J===i.SHORT&&(at=i.RGB16I),J===i.INT&&(at=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),J===i.UNSIGNED_INT&&(at=i.RGBA32UI),J===i.BYTE&&(at=i.RGBA8I),J===i.SHORT&&(at=i.RGBA16I),J===i.INT&&(at=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RGB16_EXT),J===i.SHORT&&Ut&&(at=Ut.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),w===i.RGBA){let rt=Rt?Fa:Be.getTransfer(ut);J===i.FLOAT&&(at=i.RGBA32F),J===i.HALF_FLOAT&&(at=i.RGBA16F),J===i.UNSIGNED_BYTE&&(at=rt===qe?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ut&&(at=Ut.RGBA16_EXT),J===i.SHORT&&Ut&&(at=Ut.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(N,w){let J;return N?w===null||w===Ni||w===Ur?J=i.DEPTH24_STENCIL8:w===xi?J=i.DEPTH32F_STENCIL8:w===zo&&(J=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===Ur?J=i.DEPTH_COMPONENT24:w===xi?J=i.DEPTH_COMPONENT32F:w===zo&&(J=i.DEPTH_COMPONENT16),J}function R(N,w){return L(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function k(N){let w=new WeakRef(N);n.get(N).__ref=w,M.add(w),A.register(N,w,w)}function F(N){let w=n.get(N).__ref;w!==void 0&&(M.delete(w),A.unregister(w))}function Y(N){V(N.target)}function Z(N){$(N.target)}function V(N){N.removeEventListener("dispose",Y),F(N),ct(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&g.delete(N)}function $(N){N.removeEventListener("dispose",Z),F(N),ft(N)}function j(){for(let N of M){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?$(w):V(w))}M.clear(),g.clear()}function ct(N){let w=n.get(N);if(w.__webglInit===void 0)return;let J=N.source,vt=d.get(J);if(vt){let ut=vt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&nt(N),Object.keys(vt).length===0&&d.delete(J)}n.remove(N)}function nt(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let J=N.source,vt=d.get(J);delete vt[w.__cacheKey],o.memory.textures--}function ft(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&V(J),N.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let Rt=0;Rt<w.__webglFramebuffer[ut].length;Rt++)i.deleteFramebuffer(w.__webglFramebuffer[ut][Rt]);else i.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let vt=N.textures;for(let ut=0,Rt=vt.length;ut<Rt;ut++){let Ut=n.get(vt[ut]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(vt[ut])}n.remove(N)}let ot=0;function gt(){ot=0}function Ct(){return ot}function Vt(N){ot=N}function pe(){let N=ot;return N>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,N}function ht(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function At(N,w){let J=n.get(N);if(N.isVideoTexture&&nn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let vt=N.image;if(vt===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(J,N,w);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function Yt(N,w){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){pt(J,N,w);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function re(N,w){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){pt(J,N,w);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function Ht(N,w){let J=n.get(N);if(N.version>0&&J.__version!==N.version){qt(J,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let le={[Xi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Fh]:i.MIRRORED_REPEAT},on={[yn]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[lp]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[Fg]:i.LINEAR_MIPMAP_NEAREST,[Nr]:i.LINEAR_MIPMAP_LINEAR},de={[Hg]:i.NEVER,[_p]:i.ALWAYS,[kg]:i.LESS,[mp]:i.LEQUAL,[Gg]:i.EQUAL,[gp]:i.GEQUAL,[Vg]:i.GREATER,[Wg]:i.NOTEQUAL};function Re(N,w){let J=w.magFilter,vt=w.minFilter;if(w.type===xi&&w.format!==qi&&w.format!==ts&&t.has("OES_texture_float_linear")===!1&&((J!==yn||vt!==yn&&vt!==gu)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=yn,vt=vt!==yn&&vt!==Wn&&w.mipmaps.length>0?gu:yn),i.texParameteri(N,i.TEXTURE_WRAP_S,le[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,le[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,le[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,on[J]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,on[vt]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,de[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===yn||w.minFilter!==lp&&w.minFilter!==Nr||w.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ze(N,w){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",Y),k(w));let vt=w.source,ut=d.get(vt);ut===void 0&&(ut={},d.set(vt,ut));let Rt=ht(w);if(Rt!==N.__cacheKey){ut[Rt]===void 0&&(ut[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ut[Rt].usedTimes++;let Ut=ut[N.__cacheKey];Ut!==void 0&&(ut[N.__cacheKey].usedTimes--,Ut.usedTimes===0&&nt(w)),N.__cacheKey=Rt,N.__webglTexture=ut[Rt].texture}return J}function _t(N,w,J){return Math.floor(Math.floor(N/J)/w)}function Dt(N,w,J,vt){let Rt=N.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,vt,w.data);else{Rt.sort((Jt,B)=>Jt.start-B.start);let Ut=0;for(let Jt=1;Jt<Rt.length;Jt++){let B=Rt[Ut],lt=Rt[Jt],yt=B.start+B.count,wt=_t(lt.start,w.width,4),Ft=_t(B.start,w.width,4);lt.start<=yt+1&&wt===Ft&&_t(lt.start+lt.count-1,w.width,4)===wt?B.count=Math.max(B.count,lt.start+lt.count-B.start):(++Ut,Rt[Ut]=lt)}Rt.length=Ut+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Jt=0,B=Rt.length;Jt<B;Jt++){let lt=Rt[Jt],yt=Math.floor(lt.start/4),wt=Math.ceil(lt.count/4),Ft=yt%w.width,Gt=Math.floor(yt/w.width),fe=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Gt,fe,Mt,J,vt,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function pt(N,w,J){let vt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(vt=i.TEXTURE_3D);let ut=ze(N,w),Rt=w.source;e.bindTexture(vt,N.__webglTexture,i.TEXTURE0+J);let Ut=n.get(Rt);if(Rt.version!==Ut.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let Mt=Be.getPrimaries(Be.workingColorSpace),Te=w.colorSpace===Ts?null:Be.getPrimaries(w.colorSpace),te=w.colorSpace===Ts||Mt===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=S(w.image,!1,s.maxTextureSize);rt=ce(w,rt);let Nt=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),B=I(w.internalFormat,Nt,Jt,w.normalized,w.colorSpace,w.isVideoTexture);Re(vt,w);let lt,yt=w.mipmaps,wt=w.isVideoTexture!==!0,Ft=Ut.__version===void 0||ut===!0,Gt=Rt.dataReady,fe=R(w,rt);if(w.isDepthTexture)B=_(w.format===ts,w.type),Ft&&(wt?e.texStorage2D(i.TEXTURE_2D,1,B,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,B,rt.width,rt.height,0,Nt,Jt,null));else if(w.isDataTexture)if(yt.length>0){wt&&Ft&&e.texStorage2D(i.TEXTURE_2D,fe,B,yt[0].width,yt[0].height);for(let Mt=0,Te=yt.length;Mt<Te;Mt++)lt=yt[Mt],wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Nt,Jt,lt.data):e.texImage2D(i.TEXTURE_2D,Mt,B,lt.width,lt.height,0,Nt,Jt,lt.data);w.generateMipmaps=!1}else wt?(Ft&&e.texStorage2D(i.TEXTURE_2D,fe,B,rt.width,rt.height),Gt&&Dt(w,rt,Nt,Jt)):e.texImage2D(i.TEXTURE_2D,0,B,rt.width,rt.height,0,Nt,Jt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){wt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,B,yt[0].width,yt[0].height,rt.depth);for(let Mt=0,Te=yt.length;Mt<Te;Mt++)if(lt=yt[Mt],w.format!==Fi)if(Nt!==null)if(wt){if(Gt)if(w.layerUpdates.size>0){let te=Ep(lt.width,lt.height,w.format,w.type);for(let zt of w.layerUpdates){let be=lt.data.subarray(zt*te/lt.data.BYTES_PER_ELEMENT,(zt+1)*te/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,zt,lt.width,lt.height,1,Nt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,rt.depth,Nt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,B,lt.width,lt.height,rt.depth,0,lt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,lt.width,lt.height,rt.depth,Nt,Jt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,B,lt.width,lt.height,rt.depth,0,Nt,Jt,lt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{wt&&Ft&&e.texStorage2D(i.TEXTURE_2D,fe,B,yt[0].width,yt[0].height);for(let Mt=0,Te=yt.length;Mt<Te;Mt++)lt=yt[Mt],w.format!==Fi?Nt!==null?wt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Nt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,B,lt.width,lt.height,0,lt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,lt.width,lt.height,Nt,Jt,lt.data):e.texImage2D(i.TEXTURE_2D,Mt,B,lt.width,lt.height,0,Nt,Jt,lt.data)}else if(w.isDataArrayTexture)if(wt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,B,rt.width,rt.height,rt.depth),Gt)if(w.layerUpdates.size>0){let Mt=Ep(rt.width,rt.height,w.format,w.type);for(let Te of w.layerUpdates){let te=rt.data.subarray(Te*Mt/rt.data.BYTES_PER_ELEMENT,(Te+1)*Mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,rt.width,rt.height,1,Nt,Jt,te)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Nt,Jt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,rt.width,rt.height,rt.depth,0,Nt,Jt,rt.data);else if(w.isData3DTexture)wt?(Ft&&e.texStorage3D(i.TEXTURE_3D,fe,B,rt.width,rt.height,rt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Nt,Jt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,B,rt.width,rt.height,rt.depth,0,Nt,Jt,rt.data);else if(w.isFramebufferTexture){if(Ft)if(wt)e.texStorage2D(i.TEXTURE_2D,fe,B,rt.width,rt.height);else{let Mt=rt.width,Te=rt.height;for(let te=0;te<fe;te++)e.texImage2D(i.TEXTURE_2D,te,B,Mt,Te,0,Nt,Jt,null),Mt>>=1,Te>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==Mt){Mt.appendChild(rt),g.add(w),Mt.onpaint=be=>{let un=be.changedElements;for(let kn of g)un.includes(kn.image)&&(kn.needsUpdate=!0)},Mt.requestPaint();return}let Te;try{Te=Mt.getElementImageDefaultSize(rt)}catch(be){if(be.name!=="InvalidStateError")throw be;Mt.requestPaint();return}let te=Math.ceil(Te.width),zt=Math.ceil(Te.height);if(te===0||zt===0)return;(Ft||N.__width!==te||N.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,te,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=te,N.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:te,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(wt&&Ft){let Mt=Zt(yt[0]);e.texStorage2D(i.TEXTURE_2D,fe,B,Mt.width,Mt.height)}for(let Mt=0,Te=yt.length;Mt<Te;Mt++)lt=yt[Mt],wt?Gt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Nt,Jt,lt):e.texImage2D(i.TEXTURE_2D,Mt,B,Nt,Jt,lt);w.generateMipmaps=!1}else if(wt){if(Ft){let Mt=Zt(rt);e.texStorage2D(i.TEXTURE_2D,fe,B,Mt.width,Mt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Jt,rt)}else e.texImage2D(i.TEXTURE_2D,0,B,Nt,Jt,rt);L(w)&&w.mipmapsAutoUpdate===!0&&E(vt),Ut.__version=Rt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function qt(N,w,J){if(w.image.length!==6)return;let vt=ze(N,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let Rt=n.get(ut);if(ut.version!==Rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+J);let Ut=Be.getPrimaries(Be.workingColorSpace),at=w.colorSpace===Ts?null:Be.getPrimaries(w.colorSpace),rt=w.colorSpace===Ts||Ut===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Nt=w.isCompressedTexture||w.image[0].isCompressedTexture,Jt=w.image[0]&&w.image[0].isDataTexture,B=[];for(let zt=0;zt<6;zt++)!Nt&&!Jt?B[zt]=S(w.image[zt],!0,s.maxCubemapSize):B[zt]=Jt?w.image[zt].image:w.image[zt],B[zt]=ce(w,B[zt]);let lt=B[0],yt=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),Ft=I(w.internalFormat,yt,wt,w.normalized,w.colorSpace),Gt=w.isVideoTexture!==!0,fe=Rt.__version===void 0||vt===!0,Mt=ut.dataReady,Te=R(w,lt);Re(i.TEXTURE_CUBE_MAP,w);let te;if(w.isDepthTexture){if(Ft=_(w.format===ts,w.type),fe)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,lt.width,lt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,lt.width,lt.height,0,yt,wt,null)}else if(Nt){Gt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ft,lt.width,lt.height);for(let zt=0;zt<6;zt++){te=B[zt].mipmaps;for(let be=0;be<te.length;be++){let un=te[be];w.format!==Fi?yt!==null?Gt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,un.width,un.height,yt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,Ft,un.width,un.height,0,un.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,un.width,un.height,yt,wt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,Ft,un.width,un.height,0,yt,wt,un.data)}}}else{if(te=w.mipmaps,Gt&&fe){te.length>0&&Te++;let zt=Zt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ft,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Jt){Gt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,B[zt].width,B[zt].height,yt,wt,B[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,B[zt].width,B[zt].height,0,yt,wt,B[zt].data);for(let be=0;be<te.length;be++){let kn=te[be].image[zt].image;Gt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,kn.width,kn.height,yt,wt,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,Ft,kn.width,kn.height,0,yt,wt,kn.data)}}else{Gt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,yt,wt,B[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,yt,wt,B[zt]);for(let be=0;be<te.length;be++){let un=te[be];Gt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,yt,wt,un.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,Ft,yt,wt,un.image[zt])}}}L(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Rt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function St(N,w,J,vt,ut,Rt){let Ut=r.convert(J.format,J.colorSpace),at=r.convert(J.type),rt=I(J.internalFormat,Ut,at,J.normalized,J.colorSpace),Nt=n.get(w),Jt=n.get(J);if(Jt.__renderTarget=w,!Nt.__hasExternalTextures){let B=Math.max(1,w.width>>Rt),lt=Math.max(1,w.height>>Rt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Rt,rt,B,lt,w.depth,0,Ut,at,null):e.texImage2D(ut,Rt,rt,B,lt,0,Ut,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Et(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ut,Jt.__webglTexture,0,kt(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ut,Jt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(N,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let vt=w.depthTexture,ut=vt&&vt.isDepthTexture?vt.type:null,Rt=_(w.stencilBuffer,ut),Ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(w),Rt,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(w),Rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,N)}else{let vt=w.textures;for(let ut=0;ut<vt.length;ut++){let Rt=vt[ut],Ut=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),rt=I(Rt.internalFormat,Ut,at,Rt.normalized,Rt.colorSpace);Et(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(w),rt,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(N,w,J){let vt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let Rt=vt?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||Rt.width!==w.width||Rt.height!==w.height)&&(Rt.width=w.width,Rt.height=w.height,w.depthTexture.needsUpdate=!0),vt?Ht(w.depthTexture,0):At(w.depthTexture,0);let Ut=ut.__webglTexture,at=kt(w),rt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Nt=w.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===qi)Et(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,rt,Ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,rt,Ut,0);else if(w.depthTexture.format===ts)Et(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,rt,Ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,rt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(N){let w=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let vt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),vt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,vt.removeEventListener("dispose",ut)};vt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=vt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let vt=0;vt<6;vt++)ee(w.__webglFramebuffer[vt],N,vt);else N.texture.mipmaps.length>0?ee(w.__webglFramebuffer[0],N,0):ee(w.__webglFramebuffer,N,0);else if(J){w.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[vt]),w.__webglDepthbuffer[vt]===void 0)w.__webglDepthbuffer[vt]=i.createRenderbuffer(),Se(w.__webglDepthbuffer[vt],N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=w.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Se(w.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(N,w,J){let vt=n.get(N);w!==void 0&&St(vt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&oe(N)}function Ce(N){let w=N.texture,J=n.get(N),vt=n.get(w);N.addEventListener("dispose",Z),k(N);let ut=N.textures,Rt=N.isWebGLCubeRenderTarget===!0,Ut=ut.length>1;if(Ut||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=w.version,o.memory.textures++),Rt){J.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps.length>0){J.__webglFramebuffer[at]=[];for(let rt=0;rt<w.mipmaps.length;rt++)J.__webglFramebuffer[at][rt]=i.createFramebuffer()}else J.__webglFramebuffer[at]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)J.__webglFramebuffer[at]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let at=0,rt=ut.length;at<rt;at++){let Nt=n.get(ut[at]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Et(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let rt=ut[at];J.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[at]);let Nt=r.convert(rt.format,rt.colorSpace),Jt=r.convert(rt.type),B=I(rt.internalFormat,Nt,Jt,rt.normalized,rt.colorSpace,N.isXRRenderTarget===!0),lt=kt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,J.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Re(i.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)St(J.__webglFramebuffer[at][rt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,rt);else St(J.__webglFramebuffer[at],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);L(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let at=0,rt=ut.length;at<rt;at++){let Nt=ut[at],Jt=n.get(Nt),B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Jt.__webglTexture),Re(B,Nt),St(J.__webglFramebuffer,N,Nt,i.COLOR_ATTACHMENT0+at,B,0),L(Nt)&&E(B)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,vt.__webglTexture),Re(at,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)St(J.__webglFramebuffer[rt],N,w,i.COLOR_ATTACHMENT0,at,rt);else St(J.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,at,0);L(w)?E(at):w.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&oe(N)}function W(N){let w=N.textures;for(let J=0,vt=w.length;J<vt;J++){let ut=w[J];if(L(ut)&&ut.mipmapsAutoUpdate===!0){let Rt=P(N),Ut=n.get(ut).__webglTexture;e.bindTexture(Rt,Ut),E(Rt),e.unbindTexture()}}}let Fe=[];function _e(N){if(N.samples>0){if(Et(N)===!1){let w=N.textures,J=N.width,vt=N.height,ut=i.COLOR_BUFFER_BIT,Rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(N),at=w.length>1;if(at)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);let Jt=n.get(w[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,J,vt,0,0,J,vt,ut,i.NEAREST),c===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Fe.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);let Jt=n.get(w[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function kt(N){return Math.min(s.maxSamples,N.samples)}function Et(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nn(N){let w=o.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function ce(N,w){let J=N.colorSpace,vt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Ua&&J!==Ts&&(Be.getTransfer(J)===qe?(vt!==Fi||ut!==ai)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",J)),w}function Zt(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=pe,this.resetTextureUnits=gt,this.getTextureUnits=Ct,this.setTextureUnits=Vt,this.setTexture2D=At,this.setTexture2DArray=Yt,this.setTexture3D=re,this.setTextureCube=Ht,this.rebindTextures=Le,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Et,this.dispose=j}function wS(i,t){function e(n,s=Ts){let r,o=Be.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===xu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===up)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cp)return i.BYTE;if(n===hp)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===fp)return i.ALPHA;if(n===pp)return i.RGB;if(n===Fi)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Su)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===vl||n===yl||n===Ml||n===Sl)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eu||n===wu||n===Tu||n===Au)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===bl||n===Du)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ru||n===Cu)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Iu)return r.COMPRESSED_R11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bl)return r.COMPRESSED_RG11_EAC;if(n===Du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===zu||n===Hu||n===ku||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ou)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ku)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zu||n===Ju||n===$u)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zu)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===ju||n===El||n===Qu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ku)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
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

}`,zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:TS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hp=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,h=null,f=null,g=null,m=null,d=null,M=null,A=typeof XRWebGLBinding!="undefined",x=new zp,v={},S=e.getContextAttributes(),L=null,E=null,P=[],I=[],_=new xt,R=null,k=null,F=new Vn;F.viewport=new hn;let Y=new Vn;Y.viewport=new hn;let Z=[F,Y],V=new du,$=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let At=P[ht];return At===void 0&&(At=new wo,P[ht]=At),At.getTargetRaySpace()},this.getControllerGrip=function(ht){let At=P[ht];return At===void 0&&(At=new wo,P[ht]=At),At.getGripSpace()},this.getHand=function(ht){let At=P[ht];return At===void 0&&(At=new wo,P[ht]=At),At.getHandSpace()};function ct(ht){let At=I.indexOf(ht.inputSource);if(At===-1)return;let Yt=P[At];Yt!==void 0&&(Yt.update(ht.inputSource,ht.frame,h||o),Yt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function nt(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ft);for(let ht=0;ht<P.length;ht++){let At=I[ht];At!==null&&(I[ht]=null,P[ht].disconnect(At))}$=null,j=null,x.reset();for(let ht in v)delete v[ht];if(t.setRenderTarget(L),d=null,m=null,g=null,s=null,E=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(_.width,_.height,!1),k!==null){let ht=k.camera;ht.fov=k.fov,ht.zoom=k.zoom,ht.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){l=ht,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ht){h=ht},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ft),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(_),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,re=null,Ht=null;S.depth&&(Ht=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=S.stencil?ts:qi,re=S.stencil?Ur:Ni);let le={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(le),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),E=new pi(m.textureWidth,m.textureHeight,{format:Fi,type:ai,depthTexture:new Es(m.textureWidth,m.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Yt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new pi(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(l),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ft(ht){for(let At=0;At<ht.removed.length;At++){let Yt=ht.removed[At],re=I.indexOf(Yt);re>=0&&(I[re]=null,P[re].disconnect(Yt))}for(let At=0;At<ht.added.length;At++){let Yt=ht.added[At],re=I.indexOf(Yt);if(re===-1){for(let le=0;le<P.length;le++)if(le>=I.length){I.push(Yt),re=le;break}else if(I[le]===null){I[le]=Yt,re=le;break}if(re===-1)break}let Ht=P[re];Ht&&Ht.connect(Yt)}}function ot(ht,At){At===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(At.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let At=ht.near,Yt=ht.far;x.texture!==null&&(x.depthNear>0&&(At=x.depthNear),x.depthFar>0&&(Yt=x.depthFar)),V.near=Y.near=F.near=At,V.far=Y.far=F.far=Yt,($!==V.near||j!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,j=V.far),V.layers.mask=ht.layers.mask|6,F.layers.mask=V.layers.mask&-5,Y.layers.mask=V.layers.mask&-3;let re=ht.parent,Ht=V.cameras;ot(V,re);for(let le=0;le<Ht.length;le++)ot(Ht[le],re);V.projectionMatrix.copy(F.projectionMatrix),V.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&ht.isPerspectiveCamera&&(k={camera:ht,fov:ht.fov,zoom:ht.zoom}),gt(ht,V,re)};function gt(ht,At,Yt){Yt===null?ht.matrix.copy(At.matrixWorld):(ht.matrix.copy(Yt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(At.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(At.projectionMatrix),ht.projectionMatrixInverse.copy(At.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Bh*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(ht){c=ht,m!==null&&(m.fixedFoveation=ht),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ht)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(ht){return v[ht]};let Ct=null;function Vt(ht,At){if(f=At.getViewerPose(h||o),M=At,f!==null){let Yt=f.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let re=!1;Yt.length!==V.cameras.length&&(V.cameras.length=0,re=!0);for(let de=0;de<Yt.length;de++){let Re=Yt[de],ze=null;if(d!==null)ze=d.getViewport(Re);else{let Dt=g.getViewSubImage(m,Re);ze=Dt.viewport,de===0&&(t.setRenderTargetTextures(E,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(E))}let _t=Z[de];_t===void 0&&(_t=new Vn,_t.layers.enable(de),_t.viewport=new hn,Z[de]=_t),_t.matrix.fromArray(Re.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Re.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ze.x,ze.y,ze.width,ze.height),de===0&&(V.matrix.copy(_t.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),re===!0&&V.cameras.push(_t)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){g=n.getBinding();let de=g.getDepthInformation(Yt[0]);de&&de.isValid&&de.texture&&x.init(de,s.renderState)}if(Ht&&Ht.includes("camera-access")&&A){t.state.unbindTexture(),g=n.getBinding();for(let de=0;de<Yt.length;de++){let Re=Yt[de].camera;if(Re){let ze=v[Re];ze||(ze=new Za,v[Re]=ze);let _t=g.getCameraImage(Re);ze.sourceTexture=_t}}}}for(let Yt=0;Yt<P.length;Yt++){let re=I[Yt],Ht=P[Yt];re!==null&&Ht!==void 0&&Ht.update(re,At,h||o)}Ct&&Ct(ht,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),M=null}let pe=new A0;pe.setAnimationLoop(Vt),this.setAnimationLoop=function(ht){Ct=ht},this.dispose=function(){}}},RS=new Xe,O0=new Me;O0.set(-1,0,0,0,1,0,0,0,1);function CS(i,t){function e(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,Mp(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,S,L,E){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),g(x,v)):v.isMeshPhongMaterial?(r(x,v),f(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),m(x,v),v.isMeshPhysicalMaterial&&d(x,v,E)):v.isMeshMatcapMaterial?(r(x,v),M(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),A(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(o(x,v),v.isLineDashedMaterial&&l(x,v)):v.isPointsMaterial?c(x,v,S,L):v.isSpriteMaterial?h(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,e(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===qn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,e(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===qn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,e(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,e(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let S=t.get(v),L=S.envMap,E=S.envMapRotation;L&&(x.envMap.value=L,x.envMapRotation.value.setFromMatrix4(RS.makeRotationFromEuler(E)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(O0),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,x.aoMapTransform))}function o(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform))}function l(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function c(x,v,S,L){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*S,x.scale.value=L*.5,v.map&&(x.map.value=v.map,e(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function f(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function g(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function m(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function d(x,v,S){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===qn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,v){v.matcap&&(x.matcap.value=v.matcap)}function A(x,v){let S=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function PS(i,t,e,n){let s={},r={};function o(S,L){let E=L.program;n.uniformBlockBinding(S,E,s[S.id])}function l(S,L){let E=s[S.id];E===void 0&&(M(S),E=c(S),s[S.id]=E,S.addEventListener("dispose",x));let P=L.program;n.updateUBOMapping(S,P);let I=t.render.frame;r[S.id]!==I&&(h(S),r[S.id]=I)}function c(S){let L=i.createBuffer(),E=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function h(S){let L=s[S.id],E=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,_=E.length;I<_;I++){let R=E[I];if(Array.isArray(R))for(let k=0,F=R.length;k<F;k++)f(R[k],I,k,P);else f(R,I,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,L,E,P){if(m(S,L,E,P)===!0){let I=S.__offset,_=S.value;if(Array.isArray(_)){let R=0;for(let k=0;k<_.length;k++){let F=_[k],Y=A(F,!0);g(F,S.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,S.__data)}}function g(S,L,E){typeof S=="number"||typeof S=="boolean"?L[E]=S:S.isMatrix3?(L[E]=S.elements[0],L[E+1]=S.elements[1],L[E+2]=S.elements[2],L[E+3]=0,L[E+4]=S.elements[3],L[E+5]=S.elements[4],L[E+6]=S.elements[5],L[E+7]=0,L[E+8]=S.elements[6],L[E+9]=S.elements[7],L[E+10]=S.elements[8],L[E+11]=0):ArrayBuffer.isView(S)?L.set(S.subarray(0,L.length-E),E):S.toArray(L,E)}function m(S,L,E,P){let I=S.value,_=L+"_"+E;if(Array.isArray(I)){P[_]===void 0&&(P[_]=[]);let R=P[_],k=!1;for(let F=0;F<I.length;F++)d(I[F],R,F)===!0&&(k=!0);return k}return d(I,P,_)}function d(S,L,E){if(L[E]===void 0)return typeof S=="number"||typeof S=="boolean"?L[E]=S:ArrayBuffer.isView(S)?L[E]=S.slice():L[E]=S.clone(),!0;{let P=L[E];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return L[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function M(S){let L=S.uniforms,E=0,P=16;for(let _=0,R=L.length;_<R;_++){let k=Array.isArray(L[_])?L[_]:[L[_]];for(let F=0,Y=k.length;F<Y;F++){let Z=k[F],V=Array.isArray(Z.value)?Z.value:[Z.value],$=Array.isArray(L[_])||Array.isArray(Z.value),j=E;for(let nt=0,ft=V.length;nt<ft;nt++){let ot=V[nt],gt=A(ot,$),Ct=E%P,Vt=Ct%gt.boundary,pe=Ct+Vt;E+=Vt,pe!==0&&P-pe<gt.storage&&(E+=P-pe),nt===0&&(j=E),E+=gt.storage}let ct=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ct((E-j)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=j}}let I=E%P;return I>0&&(E+=P-I),S.__size=E,S.__cache={},this}function A(S,L){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",S),L===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(S){let L=S.target;L.removeEventListener("dispose",x),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function v(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:l,dispose:v}}var IS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function LS(){return es===null&&(es=new Er(IS,16,16,js,Ui),es.name="DFG_LUT",es.minFilter=Wn,es.magFilter=Wn,es.wrapS=Gi,es.wrapT=Gi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var ad=class{constructor(t={}){let{canvas:e=Xg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:d=ai}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=o;let A=d,x=new Set([bu,Su,Mu]),v=new Set([ai,Ni,zo,Ur,xu,vu]),S=new Uint32Array(4),L=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,I=null,_=[],R=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,Y=!1,Z=null,V=null,$=null,j=null;this._outputColorSpace=Ln;let ct=0,nt=0,ft=null,ot=-1,gt=null,Ct=new hn,Vt=new hn,pe=null,ht=new ge(0),At=0,Yt=e.width,re=e.height,Ht=1,le=null,on=null,de=new hn(0,0,Yt,re),Re=new hn(0,0,Yt,re),ze=!1,_t=new Ws,Dt=new Vh,pt=!1,qt=!1,St=new Xe,Se=new H,ee=new hn,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ce(){return ft===null?Ht:1}let W=n;function Fe(T,X){return e.getContext(T,X)}let _e,kt,Et,nn,ce,Zt,N,w,J,vt,ut,Rt,Ut,at,rt,Nt,Jt,B,lt,yt,wt,Ft,Gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",zt,!1),W===null){let X="webgl2";if(W=Fe(X,T),W===null)throw Fe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(T){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ve("WebGLRenderer: "+T.message),T}function fe(){_e=new VM(W),_e.init(),wt=new wS(W,_e),kt=new LM(W,_e,t,wt),Et=new bS(W,_e),kt.reversedDepthBuffer&&m&&Et.buffers.depth.setReversed(!0),V=W.createFramebuffer(),$=W.createFramebuffer(),j=W.createFramebuffer(),nn=new qM(W),ce=new cS,Zt=new ES(W,_e,Et,ce,kt,wt,nn),N=new GM(F),w=new Xx(W),Ft=new PM(W,w),J=new WM(W,w,nn,Ft),vt=new ZM(W,J,w,Ft,nn),B=new YM(W,kt,Zt),rt=new DM(ce),ut=new lS(F,N,_e,kt,Ft,rt),Rt=new CS(F,ce),Ut=new uS,at=new _S(_e),Jt=new CM(F,N,Et,vt,M,c),Nt=new SS(F,vt,kt),Gt=new PS(W,nn,kt,Et),lt=new IM(W,_e,nn),yt=new XM(W,_e,nn),nn.programs=ut.programs,F.capabilities=kt,F.extensions=_e,F.properties=ce,F.renderLists=Ut,F.shadowMap=Nt,F.state=Et,F.info=nn}A!==ai&&(k=new $M(A,e.width,e.height,l,s,r));let Mt=new Hp(F,W);this.xr=Mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(T){T===void 0||T===Ht||(Ht=T,this.setSize(Yt,re,!1))},this.getSize=function(T){return T.set(Yt,re)},this.setSize=function(T,X,it=!0){if(Mt.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=T,re=X,e.width=Math.floor(T*Ht),e.height=Math.floor(X*Ht),it===!0&&(e.style.width=T+"px",e.style.height=X+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(Yt*Ht,re*Ht).floor()},this.setDrawingBufferSize=function(T,X,it){Yt=T,re=X,Ht=it,e.width=Math.floor(T*it),e.height=Math.floor(X*it),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(A===ai){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ct)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,X,it,tt){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,X,it,tt),Et.viewport(Ct.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,X,it,tt){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,X,it,tt),Et.scissor(Vt.copy(Re).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){Et.setScissorTest(ze=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){on=T},this.getClearColor=function(T){return T.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,it=!0){let tt=0;if(T){let et=!1;if(ft!==null){let Ot=ft.texture.format;et=x.has(Ot)}if(et){let Ot=ft.texture.type,Kt=v.has(Ot),Bt=Jt.getClearColor(),Wt=Jt.getClearAlpha(),ie=Bt.r,xe=Bt.g,Pe=Bt.b;Kt?(S[0]=ie,S[1]=xe,S[2]=Pe,S[3]=Wt,W.clearBufferuiv(W.COLOR,0,S)):(L[0]=ie,L[1]=xe,L[2]=Pe,L[3]=Wt,W.clearBufferiv(W.COLOR,0,L))}else tt|=W.COLOR_BUFFER_BIT}X&&(tt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(tt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&W.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),k!==null&&k.dispose(),Jt.dispose(),Ut.dispose(),at.dispose(),Zt.dispose(),ce.dispose(),N.dispose(),vt.dispose(),J.dispose(),Ft.dispose(),Gt.dispose(),ut.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",is),Mt.removeEventListener("sessionend",Vo),si.stop()};function Te(T){T.preventDefault(),Ba("WebGLRenderer: Context Lost."),Y=!0}function te(){Ba("WebGLRenderer: Context Restored."),Y=!1;let T=nn.autoReset,X=Nt.enabled,it=Nt.autoUpdate,tt=Nt.needsUpdate,et=Nt.type;fe(),nn.autoReset=T,Nt.enabled=X,Nt.autoUpdate=it,Nt.needsUpdate=tt,Nt.type=et}function zt(T){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let X=T.target;X.removeEventListener("dispose",be),un(X)}function un(T){kn(T),ce.remove(T)}function kn(T){let X=ce.get(T).programs;X!==void 0&&(X.forEach(function(it){ut.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,it,tt,et,Ot){X===null&&(X=oe);let Kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Bt=Ll(T,X,it,tt,et);Et.setMaterial(tt,Kt);let Wt=it.index,ie=1;if(tt.wireframe===!0){if(Wt=J.getWireframeAttribute(it),Wt===void 0)return;ie=2}let xe=it.drawRange,Pe=it.attributes.position,jt=xe.start*ie,he=(xe.start+xe.count)*ie;Ot!==null&&(jt=Math.max(jt,Ot.start*ie),he=Math.min(he,(Ot.start+Ot.count)*ie)),Wt!==null?(jt=Math.max(jt,0),he=Math.min(he,Wt.count)):Pe!=null&&(jt=Math.max(jt,0),he=Math.min(he,Pe.count));let sn=he-jt;if(sn<0||sn===1/0)return;Ft.setup(et,tt,Bt,it,Wt);let je,Ve=lt;if(Wt!==null&&(je=w.get(Wt),Ve=yt,Ve.setIndex(je)),et.isMesh)tt.wireframe===!0?(Et.setLineWidth(tt.wireframeLinewidth*Ce()),Ve.setMode(W.LINES)):Ve.setMode(W.TRIANGLES);else if(et.isLine){let Cn=tt.linewidth;Cn===void 0&&(Cn=1),Et.setLineWidth(Cn*Ce()),et.isLineSegments?Ve.setMode(W.LINES):et.isLineLoop?Ve.setMode(W.LINE_LOOP):Ve.setMode(W.LINE_STRIP)}else et.isPoints?Ve.setMode(W.POINTS):et.isSprite&&Ve.setMode(W.TRIANGLES);if(et.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ve.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Cn=et._multiDrawStarts,Qt=et._multiDrawCounts,bn=et._multiDrawCount,ke=Wt?w.get(Wt).bytesPerElement:1,Pn=ce.get(tt).currentProgram.getUniforms();for(let _n=0;_n<bn;_n++)Pn.setValue(W,"_gl_DrawID",_n),Ve.render(Cn[_n]/ke,Qt[_n])}else if(et.isInstancedMesh)Ve.renderInstances(jt,sn,et.count);else if(it.isInstancedBufferGeometry){let Cn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Qt=Math.min(it.instanceCount,Cn);Ve.renderInstances(jt,sn,Qt)}else Ve.render(jt,sn)};function Cl(T,X,it,tt){Z!==null&&T.isNodeMaterial&&Z.setObject(tt,T),pt===!0&&rt.setState(T,it,!1),T.transparent===!0&&T.side===mn&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,rs(T,X,tt),T.side=$s,T.needsUpdate=!0,rs(T,X,tt),T.side=mn):rs(T,X,tt)}this.compile=function(T,X,it=null){it===null&&(it=T),Z!==null&&Z.renderStart(T,X,it),I=at.get(it),I.init(X),R.push(I),it.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(I.pushLight(et),et.castShadow&&I.pushShadow(et))}),T!==it&&T.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(I.pushLight(et),et.castShadow&&I.pushShadow(et))}),I.setupLights(),Z!==null&&Z.updateLights(I.state.lightsArray),qt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,qt),pt===!0&&rt.setGlobalState(this.clippingPlanes,X),Z!==null&&Nt.render(I.state.shadowsArray,it,X);let tt=new Set;return T.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ot=et.material;if(Ot)if(Array.isArray(Ot))for(let Kt=0;Kt<Ot.length;Kt++){let Bt=Ot[Kt];Cl(Bt,it,X,et),tt.add(Bt)}else Cl(Ot,it,X,et),tt.add(Ot)}),I=R.pop(),Z!==null&&Z.renderEnd(),tt},this.compileAsync=function(T,X,it=null){let tt=this.compile(T,X,it);return new Promise(et=>{function Ot(){if(tt.forEach(function(Kt){let Wt=ce.get(Kt).currentProgram;(Wt===void 0||Wt.isReady())&&tt.delete(Kt)}),tt.size===0){et(T);return}setTimeout(Ot,10)}_e.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Or=null;function Br(T){Or&&Or(T)}function is(){si.stop()}function Vo(){si.start()}let si=new A0;si.setAnimationLoop(Br),typeof self!="undefined"&&si.setContext(self),this.setAnimationLoop=function(T){Or=T,Mt.setAnimationLoop(T),T===null?si.stop():si.start()},Mt.addEventListener("sessionstart",is),Mt.addEventListener("sessionend",Vo),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Z!==null&&Z.renderStart(T,X);let it=Mt.enabled===!0&&Mt.isPresenting===!0,tt=k!==null&&(ft===null||it)&&k.begin(F,ft);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),T.isScene===!0&&T.onBeforeRender(F,T,X,ft),I=at.get(T,R.length),I.init(X),I.state.textureUnits=Zt.getTextureUnits(),R.push(I),St.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Dt.setFromArrayCamera(X):_t.setFromProjectionMatrix(St,Si,X.reversedDepth),qt=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,qt),P=Ut.get(T,_.length),P.init(),_.push(P),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Kt=F.xr.getDepthSensingMesh();Kt!==null&&Pl(Kt,X,-1/0,F.sortObjects)}Pl(T,X,0,F.sortObjects),P.finish(),Z!==null&&Z.updateLights(I.state.lightsArray),F.sortObjects===!0&&P.sort(le,on),Le=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Le&&Jt.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&rt.beginShadows();let et=I.state.shadowsArray;if(Nt.render(et,T,X),pt===!0&&rt.endShadows(),(tt&&k.hasRenderPass())===!1){let Kt=P.opaque,Bt=P.transmissive;if(I.setupLights(),X.isArrayCamera){let Wt=X.cameras;if(Bt.length>0)for(let ie=0,xe=Wt.length;ie<xe;ie++){let Pe=Wt[ie];ss(Kt,Bt,T,Pe)}Le&&Jt.render(T);for(let ie=0,xe=Wt.length;ie<xe;ie++){let Pe=Wt[ie];Il(P,T,Pe,Pe.viewport)}}else Bt.length>0&&ss(Kt,Bt,T,X),Le&&Jt.render(T),Il(P,T,X)}ft!==null&&nt===0&&(Zt.updateMultisampleRenderTarget(ft),Zt.updateRenderTargetMipmap(ft)),tt&&k.end(F),T.isScene===!0&&T.onAfterRender(F,T,X),Ft.resetDefaultState(),ot=-1,gt=null,R.pop(),R.length>0?(I=R[R.length-1],Zt.setTextureUnits(I.state.textureUnits),pt===!0&&rt.setGlobalState(F.clippingPlanes,I.state.camera)):I=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,Z!==null&&Z.renderEnd()};function Pl(T,X,it,tt){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)I.pushLight(T),T.castShadow&&I.pushShadow(T);else if(T.isSprite){let Kt=X.isArrayCamera?Dt:_t;if(!T.frustumCulled||T.intersectsFrustum(Kt)){tt&&ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let Bt=vt.update(T),Wt=T.material;Wt.visible&&P.push(T,Bt,Wt,it,ee.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Kt=X.isArrayCamera?Dt:_t;if(!T.frustumCulled||T.intersectsFrustum(Kt)){let Bt=vt.update(T),Wt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ee.copy(T.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ee.copy(Bt.boundingSphere.center)),ee.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Wt)){let ie=Bt.groups;for(let xe=0,Pe=ie.length;xe<Pe;xe++){let jt=ie[xe],he=Wt[jt.materialIndex];he&&he.visible&&P.push(T,Bt,he,it,ee.z,jt,X)}}else Wt.visible&&P.push(T,Bt,Wt,it,ee.z,null,X)}}}let Ot=T.children;for(let Kt=0,Bt=Ot.length;Kt<Bt;Kt++)Pl(Ot[Kt],X,it,tt)}function Il(T,X,it,tt){let{opaque:et,transmissive:Ot,transparent:Kt}=T;I.setupLightsView(it),pt===!0&&rt.setGlobalState(F.clippingPlanes,it),tt&&Et.viewport(Ct.copy(tt)),et.length>0&&tr(et,X,it),Ot.length>0&&tr(Ot,X,it),Kt.length>0&&tr(Kt,X,it),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ss(T,X,it,tt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[tt.id]===void 0){let jt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[tt.id]=new pi(1,1,{generateMipmaps:!0,type:jt?Ui:ai,minFilter:Nr,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let Ot=I.state.transmissionRenderTarget[tt.id],Kt=tt.viewport||Ct;Ot.setSize(Kt.z*F.transmissionResolutionScale,Kt.w*F.transmissionResolutionScale);let Bt=F.getRenderTarget(),Wt=F.getActiveCubeFace(),ie=F.getActiveMipmapLevel();F.setRenderTarget(Ot),F.getClearColor(ht),At=F.getClearAlpha(),At<1&&F.setClearColor(16777215,.5),F.clear(),Le&&Jt.render(it);let xe=F.toneMapping;F.toneMapping=Qi;let Pe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),I.setupLightsView(tt),pt===!0&&rt.setGlobalState(F.clippingPlanes,tt),tr(T,it,tt),Zt.updateMultisampleRenderTarget(Ot),Zt.updateRenderTargetMipmap(Ot),_e.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let he=0,sn=X.length;he<sn;he++){let je=X[he],{object:Ve,geometry:Cn,material:Qt,group:bn}=je;if(Qt.side===mn&&Ve.layers.test(tt.layers)){let ke=Qt.side;Qt.side=qn,Qt.needsUpdate=!0,hd(Ve,it,tt,Cn,Qt,bn),Qt.side=ke,Qt.needsUpdate=!0,jt=!0}}jt===!0&&(Zt.updateMultisampleRenderTarget(Ot),Zt.updateRenderTargetMipmap(Ot))}F.setRenderTarget(Bt,Wt,ie),F.setClearColor(ht,At),Pe!==void 0&&(tt.viewport=Pe),F.toneMapping=xe}function tr(T,X,it){let tt=X.isScene===!0?X.overrideMaterial:null;for(let et=0,Ot=T.length;et<Ot;et++){let Kt=T[et],{object:Bt,geometry:Wt,group:ie}=Kt,xe=Kt.material;xe.allowOverride===!0&&tt!==null&&(xe=tt),Bt.layers.test(it.layers)&&hd(Bt,X,it,Wt,xe,ie)}}function hd(T,X,it,tt,et,Ot){Z!==null&&et.isNodeMaterial&&Z.setObject(T,et),T.onBeforeRender(F,X,it,tt,et,Ot),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),et.onBeforeRender(F,X,it,tt,T,Ot),et.transparent===!0&&et.side===mn&&et.forceSinglePass===!1?(et.side=qn,et.needsUpdate=!0,F.renderBufferDirect(it,X,tt,et,T,Ot),et.side=$s,et.needsUpdate=!0,F.renderBufferDirect(it,X,tt,et,T,Ot),et.side=mn):F.renderBufferDirect(it,X,tt,et,T,Ot),T.onAfterRender(F,X,it,tt,et,Ot)}function ud(T){let X=0;for(let it of T)it.texture!==null&&X++;return X}function rs(T,X,it){X.isScene!==!0&&(X=oe);let tt=ce.get(T),et=I.state.lights,Ot=I.state.shadowsArray,Kt=et.state.version,Bt=ut.getParameters(T,et.state,Ot,X,it,I.state.lightProbeGridArray),Wt=ut.getProgramCacheKey(Bt),ie=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,tt.fog=X.fog;let xe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=N.get(T.envMap||tt.environment,xe),tt.envMapRotation=tt.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,ie===void 0&&(T.addEventListener("dispose",be),ie=new Map,tt.programs=ie,tt.programVariants=new Map);let Pe=ie.get(Wt);if(Pe!==void 0){if(tt.currentProgram===Pe&&tt.lightsStateVersion===Kt)return er(T,Bt),Pe}else Bt.uniforms=ut.getUniforms(T),Z!==null&&T.isNodeMaterial&&Z.build(T,it,Bt),T.onBeforeCompile(Bt,F),Pe=ut.acquireProgram(Bt,Wt),ie.set(Wt,Pe),tt.uniforms=Bt.uniforms;let jt=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=rt.uniform),er(T,Bt),tt.needsLights=Nl(T),tt.lightsStateVersion=Kt,tt.needsLights&&(jt.ambientLightColor.value=et.state.ambient,jt.sunLights.value=et.state.sun,jt.sunLightShadows.value=et.state.sunShadow,jt.directionalLights.value=et.state.directional,jt.directionalLightShadows.value=et.state.directionalShadow,jt.spotLights.value=et.state.spot,jt.spotLightShadows.value=et.state.spotShadow,jt.rectAreaLights.value=et.state.rectArea,jt.ltc_1.value=et.state.rectAreaLTC1,jt.ltc_2.value=et.state.rectAreaLTC2,jt.pointLights.value=et.state.point,jt.pointLightShadows.value=et.state.pointShadow,jt.hemisphereLights.value=et.state.hemi,jt.sunShadowMatrix.value=et.state.sunShadowMatrix,jt.sunShadowCascade.value=et.state.sunShadowCascade,jt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,jt.spotLightMatrix.value=et.state.spotLightMatrix,jt.spotLightMap.value=et.state.spotLightMap,jt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=ud(I.state.lightProbeGridArray),tt.currentProgram=Pe,tt.uniformsList=null,Pe}function Wo(T,X,it,tt,et){let Ot=ce.get(T),Kt=Ot.currentProgram.id+","+tt+","+et,Bt=Ot.programVariants.get(Kt);return Bt===void 0?(Bt=rs(T,X,it),Ot.programVariants.set(Kt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=tt,Ot.toneMapping=et),Bt}function As(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Ho.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function er(T,X){let it=ce.get(T);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function Ll(T,X,it,tt,et){X.isScene!==!0&&(X=oe),Zt.resetTextureUnits();let Ot=X.fog,Kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?X.environment:null,Bt=ft===null?F.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Be.workingColorSpace,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ie=N.get(tt.envMap||Kt,Wt),xe=tt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Pe=!!it.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!it.morphAttributes.position,he=!!it.morphAttributes.normal,sn=!!it.morphAttributes.color,je=Qi;tt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(je=F.toneMapping);let Ve=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Cn=Ve!==void 0?Ve.length:0,Qt=ce.get(tt),bn=I.state.lights;if(pt===!0&&(qt===!0||T!==gt)){let Ze=T===gt&&tt.id===ot;rt.setState(tt,T,Ze)}let ke=!1,Pn=!1;tt.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==bn.state.version||et.isBatchedMesh&&Qt.batching===!1||!et.isBatchedMesh&&Qt.batching===!0||et.isBatchedMesh&&Qt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Qt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Qt.instancing===!1||!et.isInstancedMesh&&Qt.instancing===!0||et.isSkinnedMesh&&Qt.skinning===!1||!et.isSkinnedMesh&&Qt.skinning===!0||et.isInstancedMesh&&Qt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Qt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Qt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Qt.instancingMorph===!1&&et.morphTexture!==null||Qt.envMap!==ie||tt.fog===!0&&Qt.fog!==Ot||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==rt.numPlanes||Qt.numIntersection!==rt.numIntersection)||Qt.vertexAlphas!==xe||Qt.vertexTangents!==Pe||Qt.morphTargets!==jt||Qt.morphNormals!==he||Qt.morphColors!==sn||Qt.morphTargetsCount!==Cn||Qt.numLightProbeGrids!==ud(I.state.lightProbeGridArray)?ke=!0:(Qt.outputColorSpace!==Bt||Qt.toneMapping!==je)&&(Pn=!0):(ke=!0,Qt.__version=tt.version);let _n=Qt.currentProgram;(ke===!0||Pn===!0)&&(_n=Pn===!0?Wo(tt,X,et,Bt,je):rs(tt,X,et),Z&&tt.isNodeMaterial&&Z.onUpdateProgram(tt,_n,Qt));let nr=!1,Ai=!1,Oi=!1,Oe=_n.getUniforms(),En=Qt.uniforms;if(Et.useProgram(_n.program)&&(nr=!0,Ai=!0,Oi=!0),tt.id!==ot&&(ot=tt.id,Ai=!0),nr||gt!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Oe.setValue(W,"projectionMatrix",T.projectionMatrix),Oe.setValue(W,"viewMatrix",T.matrixWorldInverse);let Mn=Oe.map.cameraPosition;Mn!==void 0&&Mn.setValue(W,Se.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&Oe.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Oe.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),gt!==T&&(gt=T,Ai=!0,Oi=!0)}if(Qt.needsLights&&(bn.state.sunShadowMap.length>0&&Oe.setValue(W,"sunShadowMap",bn.state.sunShadowMap,Zt),bn.state.directionalShadowMap.length>0&&Oe.setValue(W,"directionalShadowMap",bn.state.directionalShadowMap,Zt),bn.state.spotShadowMap.length>0&&Oe.setValue(W,"spotShadowMap",bn.state.spotShadowMap,Zt),bn.state.pointShadowMap.length>0&&Oe.setValue(W,"pointShadowMap",bn.state.pointShadowMap,Zt)),et.isSkinnedMesh){Oe.setOptional(W,et,"bindMatrix"),Oe.setOptional(W,et,"bindMatrixInverse");let Ze=et.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Oe.setValue(W,"boneTexture",Ze.boneTexture,Zt))}et.isBatchedMesh&&(Oe.setOptional(W,et,"batchingTexture"),Oe.setValue(W,"batchingTexture",et._matricesTexture,Zt),Oe.setOptional(W,et,"batchingIdTexture"),Oe.setValue(W,"batchingIdTexture",et._indirectTexture,Zt),Oe.setOptional(W,et,"batchingColorTexture"),et._colorsTexture!==null&&Oe.setValue(W,"batchingColorTexture",et._colorsTexture,Zt));let Ye=it.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&B.update(et,it,_n),(Ai||Qt.receiveShadow!==et.receiveShadow)&&(Qt.receiveShadow=et.receiveShadow,Oe.setValue(W,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&X.environment!==null&&(En.envMapIntensity.value=X.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=LS()),Ai){if(Oe.setValue(W,"toneMappingExposure",F.toneMappingExposure),Qt.needsLights&&Dl(En,Oi),Ot&&tt.fog===!0&&Rt.refreshFogUniforms(En,Ot),Rt.refreshMaterialUniforms(En,tt,Ht,re,I.state.transmissionRenderTarget[T.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ze=E,Mn=0;for(let We of I.state.lightProbeGridArray)We.texture!==null&&(Ze.textures[Mn]=We.texture,Ze.min[Mn]=We.boundingBox.min,Ze.max[Mn]=We.boundingBox.max,Ze.resolution[Mn]=We.resolution,Ze.intensity[Mn]=We.intensity,Mn++);for(let We in Ze)Ze[We].length=Mn;En.probesSH.value=Ze.textures,En.probesMin.value=Ze.min,En.probesMax.value=Ze.max,En.probesResolution.value=Ze.resolution,En.probesIntensity.value=Ze.intensity}Ho.upload(W,As(Qt),En,Zt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ho.upload(W,As(Qt),En,Zt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Oe.setValue(W,"center",et.center),Oe.setValue(W,"modelViewMatrix",et.modelViewMatrix),Oe.setValue(W,"normalMatrix",et.normalMatrix),Oe.setValue(W,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Ze=tt.uniformsGroups;for(let Mn=0,We=Ze.length;Mn<We;Mn++){let os=Ze[Mn];Gt.update(os,_n),Gt.bind(os,_n)}}return _n}function Dl(T,X){T.ambientLightColor.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Nl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ct},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(T,X,it){let tt=ce.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ce.get(T.texture).__webglTexture=X,ce.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:it,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let it=ce.get(T);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,it=0){ft=T,ct=X,nt=it;let tt=null,et=!1,Ot=!1;if(T){let Bt=ce.get(T);if(Bt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(W.FRAMEBUFFER,Bt.__webglFramebuffer),Ct.copy(T.viewport),Vt.copy(T.scissor),pe=T.scissorTest,Et.viewport(Ct),Et.scissor(Vt),Et.setScissorTest(pe),ot=-1;return}else if(Bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(Bt.__hasExternalTextures)Zt.rebindTextures(T,ce.get(T.texture).__webglTexture,ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let xe=T.depthTexture;if(Bt.__boundDepthTexture!==xe){if(xe!==null&&ce.has(xe)&&(T.width!==xe.image.width||T.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let ie=ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ie[X])?tt=ie[X][it]:tt=ie[X],et=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?tt=ce.get(T).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[it]:tt=ie,Ct.copy(T.viewport),Vt.copy(T.scissor),pe=T.scissorTest}else Ct.copy(de).multiplyScalar(Ht).round(),Vt.copy(Re).multiplyScalar(Ht).round(),pe=ze;if(it!==0&&(tt=V),Et.bindFramebuffer(W.FRAMEBUFFER,tt)&&Et.drawBuffers(T,tt),Et.viewport(Ct),Et.scissor(Vt),Et.setScissorTest(pe),et){let Bt=ce.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Bt.__webglTexture,it)}else if(Ot){let Bt=X;for(let Wt=0;Wt<T.textures.length;Wt++){let ie=ce.get(T.textures[Wt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,it,Bt)}}else if(T!==null&&it!==0){let Bt=ce.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,it)}ot=-1};function Xo(T){let X=ce.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=kt.textureFormatReadable(T.format),X.__typeReadable=kt.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,it,tt,et,Ot,Kt,Bt=0){if(!(T&&T.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Wt=Wt[Kt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let ie=Et.getBoundFramebuffer(W.READ_FRAMEBUFFER);Et.bindFramebuffer(W.READ_FRAMEBUFFER,Wt);try{let xe=T.textures[Bt],Pe=xe.format,jt=xe.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Bt);let he=Xo(xe);if(he.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-tt&&it>=0&&it<=T.height-et&&W.readPixels(X,it,tt,et,wt.convert(Pe),wt.convert(jt),Ot)}finally{Et.bindFramebuffer(W.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(T,X,it,tt,et,Ot,Kt,Bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Wt=Wt[Kt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(X>=0&&X<=T.width-tt&&it>=0&&it<=T.height-et){let ie=Et.getBoundFramebuffer(W.READ_FRAMEBUFFER);Et.bindFramebuffer(W.READ_FRAMEBUFFER,Wt);let xe=T.textures[Bt],Pe=xe.format,jt=xe.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Bt);let he=Xo(xe);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,sn),W.bufferData(W.PIXEL_PACK_BUFFER,Ot.byteLength,W.STREAM_READ),W.readPixels(X,it,tt,et,wt.convert(Pe),wt.convert(jt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(W.READ_FRAMEBUFFER,ie);let je=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Yg(W,je,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,sn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ot),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(sn),W.deleteSync(je),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,it=0){let tt=Math.pow(2,-it),et=Math.floor(T.image.width*tt),Ot=Math.floor(T.image.height*tt),Kt=X!==null?X.x:0,Bt=X!==null?X.y:0;Zt.setTexture2D(T,0),Et.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,it,0,0,Kt,Bt,et,Ot),Et.unbindTexture()},this.copyTextureToTexture=function(T,X,it=null,tt=null,et=0,Ot=0){let Kt,Bt,Wt,ie,xe,Pe,jt,he,sn,je=T.isCompressedTexture?T.mipmaps[Ot]:T.image;if(it!==null)Kt=it.max.x-it.min.x,Bt=it.max.y-it.min.y,Wt=it.isBox3?it.max.z-it.min.z:1,ie=it.min.x,xe=it.min.y,Pe=it.isBox3?it.min.z:0;else{let Oe=Math.pow(2,-et);Kt=Math.floor(T.width*Oe),Bt=Math.floor(T.height*Oe),T.isDataArrayTexture?Wt=je.depth:T.isData3DTexture?Wt=Math.floor(je.depth*Oe):Wt=1,ie=0,xe=0,Pe=0}tt!==null?(jt=tt.x,he=tt.y,sn=tt.z):(jt=0,he=0,sn=0);let Ve=wt.convert(X.format),Cn=wt.convert(X.type),Qt;X.isData3DTexture?(Zt.setTexture3D(X,0),Qt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Zt.setTexture2DArray(X,0),Qt=W.TEXTURE_2D_ARRAY):(Zt.setTexture2D(X,0),Qt=W.TEXTURE_2D),Et.activeTexture(W.TEXTURE0),Et.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Et.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Et.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let bn=Et.getParameter(W.UNPACK_ROW_LENGTH),ke=Et.getParameter(W.UNPACK_IMAGE_HEIGHT),Pn=Et.getParameter(W.UNPACK_SKIP_PIXELS),_n=Et.getParameter(W.UNPACK_SKIP_ROWS),nr=Et.getParameter(W.UNPACK_SKIP_IMAGES);Et.pixelStorei(W.UNPACK_ROW_LENGTH,je.width),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,je.height),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,ie),Et.pixelStorei(W.UNPACK_SKIP_ROWS,xe),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,Pe);let Ai=T.isDataArrayTexture||T.isData3DTexture,Oi=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let Oe=ce.get(T),En=ce.get(X),Ye=ce.get(Oe.__renderTarget),Ze=ce.get(En.__renderTarget);Et.bindFramebuffer(W.READ_FRAMEBUFFER,Ye.__webglFramebuffer),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Mn=0;Mn<Wt;Mn++)Ai&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(T).__webglTexture,et,Pe+Mn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(X).__webglTexture,Ot,sn+Mn)),W.blitFramebuffer(ie,xe,ie+Kt,xe+Bt,jt,he,jt+Kt,he+Bt,W.DEPTH_BUFFER_BIT,W.NEAREST);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(et!==0||T.isRenderTargetTexture||ce.has(T)){let Oe=ce.get(T),En=ce.get(X);Et.bindFramebuffer(W.READ_FRAMEBUFFER,$),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,j);for(let Ye=0;Ye<Wt;Ye++)Ai?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.__webglTexture,et,Pe+Ye):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,et),Oi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,En.__webglTexture,Ot,sn+Ye):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,En.__webglTexture,Ot),et!==0?W.blitFramebuffer(ie,xe,ie+Kt,xe+Bt,jt,he,jt+Kt,he+Bt,W.COLOR_BUFFER_BIT,W.NEAREST):Oi?W.copyTexSubImage3D(Qt,Ot,jt,he,sn+Ye,ie,xe,Kt,Bt):W.copyTexSubImage2D(Qt,Ot,jt,he,ie,xe,Kt,Bt);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Oi?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Qt,Ot,jt,he,sn,Kt,Bt,Wt,Ve,Cn,je.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Qt,Ot,jt,he,sn,je.width,je.height,Wt,Ve,je.data):W.texSubImage3D(Qt,Ot,jt,he,sn,Kt,Bt,Wt,Ve,Cn,je):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ot,jt,he,Kt,Bt,Ve,Cn,je.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ot,jt,he,je.width,je.height,Ve,je.data):W.texSubImage2D(W.TEXTURE_2D,Ot,jt,he,Kt,Bt,Ve,Cn,je);Et.pixelStorei(W.UNPACK_ROW_LENGTH,bn),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ke),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,Pn),Et.pixelStorei(W.UNPACK_SKIP_ROWS,_n),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,nr),Ot===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Qt),Et.unbindTexture()},this.initRenderTarget=function(T){ce.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){ct=0,nt=0,ft=null,Et.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};window.__pack.then(i=>Promise.all([...Object.values(i).map(t=>(t.el=new Image,t.el.src=t.src,t.el.decode().then(()=>{t.src=0})))]).then(()=>{let{PI:t,sin:e,cos:n,min:s,max:r,abs:o}=Math,l=(a,u=0,p=1)=>s(p,r(u,a)),c=(a,u,p)=>a+(u-a)*p,h=(a,u,p)=>l((a-u)/(p-u)),f=a=>a*a*(3-2*a),g=a=>{if(a<=0)return 0;if(a>=1)return 1;let u=1.5;return 1+(u+1)*(a-1)**3+u*(a-1)**2},m=7,d=()=>(m=m*16807%2147483647,m/2147483647),M=window.__B.INFO,A=window.__B.who,x=A||"to you, my friend",v=(()=>{let a=new URLSearchParams(location.search).get("hq");return a?a==="0":/Android|iPhone|iPad|Mobile|HarmonyOS/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&s(screen.width,screen.height)<900})(),S=v?class extends ol{constructor(a={}){let{roughness:u,metalness:p,bumpMap:y,bumpScale:b,...C}=a;super(C)}}:rl;{let a=pn.prototype.updateMatrixWorld;pn.prototype.updateMatrixWorld=function(u){(this.visible||u===!0&&!this.parent)&&a.call(this,u)}}let L=new ad({antialias:!0,powerPreference:"high-performance"});L.setPixelRatio(s(v?1.5:2,devicePixelRatio||1)),L.shadowMap.enabled=!0,L.shadowMap.type=v?Ir:pu,L.toneMapping=gl,document.getElementById("gl").appendChild(L.domElement);let E=new Ga,P=new Vn(60,1,.1,260);function I(){let a=document.createElement("canvas");a.width=a.height=512;let u=a.getContext("2d"),p=u.createImageData(512,512);for(let b=0;b<p.data.length;b+=4){let C=226+d()*24;p.data[b]=p.data[b+1]=p.data[b+2]=C,p.data[b+3]=255}u.putImageData(p,0,0),u.lineWidth=.8;for(let b=0;b<900;b++){let C=d()*512,D=d()*512,U=d()*7,G=6+d()*20;u.strokeStyle=d()>.5?"rgba(255,255,255,.55)":"rgba(120,120,120,.16)",u.beginPath(),u.moveTo(C,D),u.quadraticCurveTo(C+n(U)*G*.5+3,D+e(U)*G*.5,C+n(U)*G,D+e(U)*G),u.stroke()}let y=new mi(a);return y.wrapS=y.wrapT=Xi,y.repeat.set(.32,.32),y.anisotropy=4,y}let _=I(),R={},k=(a,u={})=>{let p=a+JSON.stringify(u);return R[p]||(R[p]=new S({color:a,map:_,bumpMap:_,bumpScale:1.6,roughness:.95,...u}))},F=a=>"#"+new ge(a).lerp(new ge("#fffaf0"),.42).getHexString(),Y=a=>[k(a),k(F(a))],Z=a=>{let u=new Ti;return a.forEach(([p,y],b)=>b?u.lineTo(p,y):u.moveTo(p,y)),u.closePath(),u};function V(a,u,p=.07){let y=new ue(new Cr(a,{depth:p,bevelEnabled:!1,curveSegments:20}),Y(u));return y.castShadow=y.receiveShadow=!0,y}function $(a,u,p,y){let b=new ue(new Ki(a,u,p),k(y));return b.castShadow=b.receiveShadow=!0,b}let j=(a,u,p=0,y=0)=>new Ti().absellipse(p,y,a,u,0,t*2),ct=(a,u,p)=>Z(Array.from({length:a*2},(y,b)=>{let C=t/2+b*t/a,D=b%2?p:u;return[n(C)*D,e(C)*D]}));function nt(){let a=document.createElement("canvas");a.width=a.height=64;let u=a.getContext("2d"),p=u.createRadialGradient(32,32,0,32,32,32);return p.addColorStop(0,"#fff"),p.addColorStop(.3,"#fffffff5"),p.addColorStop(.46,"#ffffff66"),p.addColorStop(.7,"#ffffff1c"),p.addColorStop(1,"#ffffff00"),u.fillStyle=p,u.fillRect(0,0,64,64),new mi(a)}let ft=nt(),ot=[],gt=[];function Ct(a){a.updateMatrix();let u=new we;u.add(a),u.updateMatrixWorld(!0);let p=new Map,y=[],b=new H,C=new Me;u.traverse(U=>{if(!U.isMesh){(U.isSprite||U.isLine)&&y.push(U);return}let G=U.geometry.index?U.geometry.toNonIndexed():U.geometry,z=G.attributes.position,q=G.attributes.normal,O=G.attributes.uv,K=Array.isArray(U.material)?U.material:[U.material],dt=Array.isArray(U.material)?G.groups:[{start:0,count:z.count,materialIndex:0}],mt=U.matrixWorld.determinant()<0;C.getNormalMatrix(U.matrixWorld);for(let Tt of dt){let Pt=K[Tt.materialIndex],ne=Pt.uuid+U.castShadow;p.has(ne)||p.set(ne,{mt:Pt,cs:U.castShadow,rs:U.receiveShadow,p:[],n:[],u:[]});let me=p.get(ne);for(let Ae=Tt.start;Ae<Tt.start+Tt.count;Ae+=3)for(let Ue of mt?[Ae,Ae+2,Ae+1]:[Ae,Ae+1,Ae+2])b.fromBufferAttribute(z,Ue).applyMatrix4(U.matrixWorld),me.p.push(b.x,b.y,b.z),b.fromBufferAttribute(q,Ue).applyMatrix3(C).normalize(),me.n.push(b.x,b.y,b.z),me.u.push(O?O.getX(Ue):0,O?O.getY(Ue):0)}});let D=new we;for(let U of p.values()){let G=new Ke;G.setAttribute("position",new Ee(U.p,3)),G.setAttribute("normal",new Ee(U.n,3)),G.setAttribute("uv",new Ee(U.u,2));let z=new ue(G,U.mt);z.castShadow=U.cs,z.receiveShadow=U.rs,D.add(z)}for(let U of y)U.matrixWorld.decompose(U.position,U.quaternion,U.scale),D.add(U);return D}function Vt(a,u,p,y,b,C="rise",D=0,U=1){a=Ct(a);let G=new we;G.position.set(u,p,y),G.rotation.y=D;let z=new we;return z.add(a),G.add(z),E.add(G),ot.push({g:G,h:z,at:b,kind:C,dur:U,y:p}),G}let pe=0,ht=null,At=(()=>{let a=document.createElement("canvas");a.width=a.height=256;let u=a.getContext("2d"),p=u.createRadialGradient(128,128,0,128,128,128);return p.addColorStop(0,"#ffffff66"),p.addColorStop(.38,"#ffffff55"),p.addColorStop(.55,"#ffffff22"),p.addColorStop(1,"#ffffff00"),u.fillStyle=p,u.fillRect(0,0,256,256),new mi(a)})(),Yt=[new S({color:"#edc878",map:_,emissive:"#ffc766",emissiveIntensity:0,roughness:.8}),k("#fff0cc")],re=(a,u,p,y)=>{let b=new qs;return b.moveTo(a,u),b.lineTo(a,u+y),b.lineTo(a+p,u+y),b.lineTo(a+p,u),b.closePath(),b},Ht=(a,u,p,y)=>{let b=new qs;return b.moveTo(a,u),b.lineTo(a,u+y-p/2),b.absarc(a+p/2,u+y-p/2,p/2,t,0,!0),b.lineTo(a+p,u),b.closePath(),b};function le(){let a=new An({color:"#2a2f3d"});return gt.push({m:a,at:pe+.75}),a}function on({w:a=1.5,h:u=1.15,r:p=.8,d:y=1.4,wall:b="#a8443c",roof:C="#5c3a38",tower:D,chimney:U=!0,door:G="#5a3426",floors:z=1}){let q=new we,O=le(),K=.06,dt="#f7f1e4",mt=()=>Z([[-a/2,0],[a/2,0],[a/2,u],[0,u+p],[-a/2,u]]),Tt=mt(),Pt=a*.2,ne=u*(z>1?.2:.32),me=z>1?[u*.2,u*.62]:[u*.42],Ae=me.flatMap(tn=>[[-a*.36,tn],[a*.16,tn]]);z>1&&Ae.push([-Pt/2,u*.62]),Ae.forEach(([tn,Q])=>Tt.holes.push(re(tn,Q,Pt,ne))),Tt.holes.push(Ht(-a*.09,u+p*.12,a*.18,p*.42));let Ue=V(Tt,b,K);Ue.position.z=y/2-K,q.add(Ue);let Qe=V(mt(),b,K);Qe.position.z=-y/2,q.add(Qe),Ae.forEach(([tn,Q])=>{for(let[st,It,se,Lt]of[[Pt+.08,.045,Pt/2,0],[Pt+.08,.04,Pt/2,ne],[.03,ne,Pt/2,ne/2],[Pt,.03,Pt/2,ne/2]]){let ae=$(st,It,.035,dt);ae.position.set(tn+se,Q+Lt,y/2+.01),q.add(ae)}});let xn=V((()=>{let tn=new Ti;return tn.moveTo(-a*.1,0),tn.lineTo(-a*.1,s(u,1.2)*.4),tn.absarc(0,u*.4,a*.1,t,0,!0),tn.lineTo(a*.1,0),tn})(),G,.04);xn.position.z=y/2,q.add(xn);let Zn=V(j(.07,.07),"#3f7562",.03);Zn.position.set(0,s(u,1.2)*.38,y/2+.04),q.add(Zn);for(let tn of[-1,1]){let Q=Z([[-y/2,0],[y/2,0],[y/2,u],[-y/2,u]]);for(let It of me)for(let se of[-y*.32,y*.1])Q.holes.push(re(se,It,y*.22,ne));let st=V(Q,b,K);st.rotation.y=t/2,st.position.x=tn>0?a/2-K:-a/2,q.add(st);for(let It of me)for(let se of[-y*.21,y*.21]){let Lt=$(.03,ne,.03,dt);Lt.position.set(tn*a/2,It+ne/2,se),q.add(Lt)}}let Fn=new ue(new Cr(Z([[-a/2+.13,.02],[a/2-.13,.02],[a/2-.13,u-.02],[0,u+p-.18],[-a/2+.13,u-.02]]),{depth:y-.28,bevelEnabled:!1}),O);Fn.position.z=-y/2+.14,q.add(Fn);let hi=Math.atan2(p,a/2),On=Math.hypot(a/2,p)+.2;for(let tn of[-1,1]){let Q=new we;Q.position.set(0,u+p+.03,0),Q.rotation.z=-tn*hi;let st=$(On,.06,y+.3,C);st.position.x=tn*On/2,Q.add(st);let It=new Ti,se=7,Lt=y+.34;It.moveTo(0,-Lt/2),It.lineTo(On*.72,-Lt/2);for(let De=0;De<se;De++){let Je=-Lt/2+Lt*De/se,an=Je+Lt/se;It.quadraticCurveTo(On*(.88+.1*(De%2)),(Je+an)/2,On*.72,an)}It.lineTo(0,Lt/2),It.closePath();let ae=V(It,"#f7f9fc",.05);ae.rotation.x=-t/2,ae.position.y=.03,tn<0&&(ae.scale.x=-1),Q.add(ae),q.add(Q)}if(ht=[a*.26,u+p*.72+.4,-y*.18],U){let tn=$(.2,.6,.2,"#7d4a40");tn.position.set(a*.26,u+p*.72,-y*.18),q.add(tn);let Q=$(.27,.07,.27,"#f7f9fc");Q.position.set(a*.26,u+p*.72+.32,-y*.18),q.add(Q)}if(D){let st=new we;st.position.z=y/2+.82/2-.1;let It=()=>{let an=Z([[-.41,0],[.41,0],[.41,2.5],[-.41,2.5]]);return an.holes.push(Ht(-.13,2.5-.78,.26,.55)),an.holes.push(Ht(-.1,2.5-1.6,.2,.42)),an};for(let an=0;an<4;an++){let Jn=new we;Jn.rotation.y=an*t/2;let ui=V(It(),b,.05);ui.position.z=.82/2-.05,Jn.add(ui),st.add(Jn)}let se=new ue(new Ki(.82-.22,2.5-.1,.82-.22),O);se.position.y=2.5/2,st.add(se);let Lt=new ue(new Po(.76,1.35,4,1).toNonIndexed(),k(C,{flatShading:!0}));Lt.geometry.computeVertexNormals(),Lt.rotation.y=t/4,Lt.position.y=2.5+.68,Lt.castShadow=!0,st.add(Lt);let ae=new ue(new Po(.4,.72,4,1),k("#f7f9fc",{flatShading:!0}));ae.rotation.y=t/4,ae.position.y=2.5+1.04,st.add(ae);let De=V(ct(5,.17,.075),"#edc878",.04);De.material=Yt,De.position.y=2.5+1.52,st.add(De);let Je=xn.clone();Je.position.z=.82/2,st.add(Je),q.add(st)}return q}function de(a,u,p,y,b=0){let C=[];for(let z=0;z<p*2;z++){let q=Pt=>{let ne=Pt*t/p,me=Pt%2?a*.76:a,Ae=Pt%2?.07*u:0;return[n(ne)*me,Ae,e(ne)*me]},O=Pt=>{let ne=Pt*t/p,me=b*(Pt%2?.76:1);return[n(ne)*me,u,e(ne)*me]},K=q(z),dt=q(z+1),mt=O(z),Tt=O(z+1);C.push(...K,...mt,...dt),b&&C.push(...dt,...mt,...Tt)}let D=new Ke;D.setAttribute("position",new Ee(C,3));let U=[];for(let z=0;z<C.length;z+=3)U.push(C[z]+C[z+2],C[z+1]);D.setAttribute("uv",new Ee(U,2)),D.computeVertexNormals();let G=new ue(D,k(y,{side:mn,flatShading:!0}));return G.castShadow=G.receiveShadow=!0,G}function Re(a,u,p,y,b=11,C=1.05,D=.035*a/3){let U=new we,G=new ue(new ji(u*.13,u*.16,a*.2,8),k("#6d4a38"));G.position.y=a*.08,G.castShadow=!0,U.add(G);for(let z=0;z<p;z++){let q=z/p,O=u*(1-q*.78),K=a*(.13+.72*q),dt=a*(.44-.12*q),mt=de(O*C,dt*.97,b,"#f4f8fb");mt.position.y=K-D,U.add(mt);let Tt=de(O,dt,b,y[z%y.length]);Tt.position.y=K+.02,Tt.rotation.y=0,U.add(Tt)}return U}let ze=[["#2c5a4d","#356a59"],["#3f7562","#4b8570"],["#244a47","#2d5a54"]];function _t(){let a=new we;[[.36,.33,"#f8fafc"],[.26,.82,"#f8fafc"],[.19,1.2,"#f8fafc"]].forEach(([p,y,b],C)=>{let D=V(j(p,p),b,.09);D.position.set(0,y,-C*.02),a.add(D)});let u=(p,y,b,C,D)=>{let U=V(p,y,.04);U.position.set(b,C,D),a.add(U)};return u(Z([[-.2,0],[.2,0],[.2,.05],[.12,.05],[.12,.25],[-.12,.25],[-.12,.05],[-.2,.05]]),"#2f3542",0,1.34,.02),u(Z([[-.21,0],[.21,0],[.21,.09],[.13,.09],[.15,-.25],[.04,-.25],[.04,0],[-.21,0]]),"#b5433d",0,.98,.09),u(Z([[0,.03],[.19,-.01],[0,-.04]]),"#dd8a3c",0,1.2,.07),[[-.06,1.27],[.06,1.27],[0,.84],[0,.7]].forEach(([p,y])=>u(j(.022,.022),"#2f3542",p,y,.085)),a}function Dt(){let a=new we,u="#9a6a45",p=(b,C=u)=>{let D=V(Z(b),C,.07);a.add(D)};a.add(V(j(.4,.2,0,.72),u,.07)),[[-.33,.05],[-.2,-.02],[.2,.02],[.31,-.05]].forEach(([b,C])=>p([[b-.05,.7],[b+.05,.7],[b+C+.025,0],[b+C-.025,0]])),p([[.2,.7],[.37,.84],[.55,1.2],[.42,1.24]]),a.add(V(j(.16,.085,.56,1.22),u,.07)),p([[.42,1.26],[.3,1.36],[.46,1.31]]),p([[-.36,.78],[-.5,.9],[-.38,.87]],"#f4ead8");let y="#6d4a38";for(let b of[0,.13])p([[.44+b,1.28],[.47+b,1.28],[.4+b*1.4,1.72],[.37+b*1.4,1.72]],y),p([[.43+b*1.2,1.46],[.44+b*1.2,1.5],[.6+b*1.2,1.62],[.59+b*1.2,1.65]],y);return a}let pt=i,qt={},St=a=>{if(qt[a])return qt[a];let u=new zn(pt[a].el);return u.colorSpace=Ln,u.anisotropy=8,u.needsUpdate=!0,qt[a]=u},Se=(a,u=1)=>{let p=new zn(pt[a].el);return p.wrapS=p.wrapT=Xi,p.repeat.set(u,u),p.anisotropy=8,p.needsUpdate=!0,p},ee=(a,u,p)=>{if(!pt[a])return null;let y=St(a).clone();return y.wrapS=y.wrapT=Xi,y.repeat.set(u,p),y.needsUpdate=!0,y},oe=(a,u)=>(a%u+u)%u,Le=[],Ce=a=>(Le.push(a),a),W=0,Fe=0,_e={k:0,on:!1,x:0,y:0},kt=-66,Et=8.6,nn=3.1,ce=-47.5,Zt=a=>{let u=f(h(-a,2,14))*f(h(a,-60,-44));return 2.1*e(a*.125)*u},N=(a,u)=>{let p=o(a-Zt(u));return f(h(p,3.2,11))*f(h(Math.hypot(a,u-kt),21,31))*(.75+.55*e(a*.33+u*.21)+.35*e(u*.4-a*.17))},w=a=>c(a,f(a),.8),J=-10.4,vt=a=>c(8,ce,w(h(a,1.3,14))),ut=a=>a<1.4?6:r(kt+4.6,vt(a)-c(2,17,f(h(a,1.4,4.2)))),Rt=a=>{let u=1.4,p=14;for(let y=0;y<26;y++){let b=(u+p)/2;ut(b)>a?u=b:p=b}return u},Ut="#4a679c";E.fog=new ka(Ut,16,125);let at=new ue(new il(200,32,24),new oi({side:qn,depthWrite:!1,fog:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float T;void main(){float h=max(p.y,0.);vec3 a=vec3(.29,.405,.612),b=vec3(.118,.196,.392),c=vec3(.035,.063,.165);vec3 k=mix(a,b,smoothstep(0.,.22,h));k=mix(k,c,smoothstep(.18,.75,h));float d=distance(p,normalize(vec3(0.,.12,-1.)));k+=vec3(.13,.12,.10)*exp(-d*d*10.);{float x=p.x*2.4;for(int i=0;i<2;i++){float f=float(i),m=.36+f*.17+.07*sin(x*2.1+T*.13+f*2.)+.03*sin(x*5.3-T*.21),e=(h-m)*(h>m?5.5:22.),w=exp(-e*e)*(.62+.38*sin(x*19.+T*.5+3.*sin(x*4.+T*.17+f)))*(.65+.35*sin(T*.31+x*1.7+f));k+=mix(vec3(.10,.42,.36),vec3(.30,.20,.52),clamp((h-m)*5.+f*.35,0.,1.))*w*.42;}}gl_FragColor=vec4(k,1.);}"}));E.add(at);{let a=[],u=[];for(let b=0;b<620;b++){let C=d()*t*2,D=.12+d()*1.2,U=.25+d()*.75;a.push(e(C)*n(D)*170,e(D)*170,n(C)*n(D)*170),u.push(U,U*.96,U*.86)}let p=new Ke;p.setAttribute("position",new Ee(a,3)),p.setAttribute("color",new Ee(u,3));let y=new Ro(p,new Ar({map:ft,size:4.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rn,fog:!1}));y.frustumCulled=!1,at.add(y)}let rt=new we;rt.position.set(13,22,-134),rt.scale.setScalar(1.3),E.add(rt);{let a=y=>new An({color:y,map:_,fog:!1}),u=(y,b,C,D=0,U=0)=>{let G=new ue(new Pr(j(y,y,D,U),40),a(b));G.position.z=C,rt.add(G)};u(7.4,"#fff3d2",0),[[-2.6,2.3,1.35],[2.7,2.9,.8],[2.3,-1.7,1.6],[-3.4,-2.2,.85],[-.4,-3.9,.95],[.3,.6,.55]].forEach(([y,b,C])=>{u(C,"#e8d3a4",.05,y,b),u(C*.86,"#f1dfb6",.1,y+C*.1,b-C*.08)});let p=new Xn(new Hn({map:At,color:"#ffd9a0",blending:Rn,transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));p.scale.setScalar(44),p.position.z=-7,rt.add(p)}let Nt=()=>{let a=new Ti;return a.moveTo(-1.2,0),a.bezierCurveTo(-1.5,.5,-.85,.6,-.75,.42),a.bezierCurveTo(-.6,1,.15,.95,.2,.55),a.bezierCurveTo(.5,.85,.95,.6,.85,.35),a.bezierCurveTo(1.3,.45,1.4,.05,1.15,0),a.closePath(),a},Jt=[[-9.5,13,-104,5,"#8ea6cf"],[17,11.5,-106,4.4,"#7f99c6"],[-22,20,-108,6,"#6f8aba"],[21,19,-108,6.5,"#6f8aba"],[-6,23.5,-110,3,"#7b95c4"]].map(([a,u,p,y,b])=>{let C=new ue(new Cr(Nt(),{depth:.12,bevelEnabled:!1}),[new An({color:b,map:_,fog:!1}),new An({color:"#c3d1ea",fog:!1})]);return C.position.set(a,u,p),C.userData.x=a,C.scale.setScalar(y),E.add(C),C}),B=new we;function lt(a,u,p,y,b,C){let D=new we;for(let[U,G,z]of u){let q=(Pt,ne,me)=>{let Ae=new ue(new Pr(Z(Pt)),k(ne));Ae.position.z=me,D.add(Ae)},O=d()*.001*z+G*.002;q([[U-z,-3],[U,G],[U+z*.12,G*.55],[U-z*.08,G*.2],[U+z*.1,-3]],y,O),q([[U,G],[U+z,-3],[U+z*.1,-3],[U-z*.08,G*.2],[U+z*.12,G*.55]],b,O);let K=.36,dt=U-z*K*(G/(G+3)),mt=G-G*K,Tt=U+z*K*(G/(G+3));q([[U,G+.05],[U+z*.12*K*2.1,G*(1-.45*K*2.1)],[U+z*.02,mt-G*.05],[U-z*.12,mt+G*.06],[U-z*.2,mt-G*.07],[dt,mt]],"#f4f7fc",O+.06),q([[U,G+.05],[Tt,mt],[U+z*.22,mt-G*.08],[U+z*.13,mt+G*.03],[U+z*.02,mt-G*.05],[U+z*.12*K*2.1,G*(1-.45*K*2.1)]],"#b9cae6",O+.06)}D.position.set(0,p,a),B.add(D)}lt(-101,[[-46,17,17],[-30,14,14],[-17,15.5,12],[17,16.5,13],[31,14,14],[46,18,17]],0,"#5f7db0","#48659a"),lt(-94,[[-38,9,13],[-24,10.5,12],[-10.5,8,9],[9.5,7.6,9],[23,11,12],[37,9.5,13]],0,"#7b98c6","#5f7eb2");for(let[a,u,p,y,b]of[[-92,3.6,1.1,.16,"#8fa9d3"],[-89,2.3,.8,.23,"#b3c6e4"]]){let C=[[-62,-3]];for(let U=-62;U<=62;U+=1.5)C.push([U,u+p*e(U*y+a)+p*.4*e(U*y*2.3)]);C.push([62,-3]);let D=new ue(new Pr(Z(C)),k(b));D.position.z=a,B.add(D)}B.children.forEach(a=>a.position.z-=kt);{let a=Ct(B);for(let[u,p]of[[0,1.3],[t/2,1.32],[-t/2,1.34],[t,3.3]]){let y=a.clone();y.rotation.y=u,y.scale.setScalar(p),y.position.z=kt,E.add(y)}}{let a=new rn(260,260,150,150);a.rotateX(-t/2),a.translate(0,0,-44);let u=a.attributes.position,p=a.attributes.uv;for(let b=0;b<u.count;b++)u.setY(b,N(u.getX(b),u.getZ(b))),p.setXY(b,u.getX(b)*.6,u.getZ(b)*.6);a.computeVertexNormals();let y=new ue(a,new S({color:"#d2dcf0",normalMap:Se("tex_snow_n",.55),normalScale:new xt(.9,.9),roughness:1}));y.receiveShadow=!0,E.add(y)}function yt(){let a=document.createElement("canvas");a.width=512,a.height=1024;let u=a.getContext("2d");u.fillStyle="#8d7a63",u.fillRect(0,0,512,1024);let p=16,y=1024/p;for(let C=0;C<p;C++){let D=(C%2?-34:0)-d()*10;for(;D<512;){let U=62+d()*38,G=Math.round(d()*34),z=d();u.fillStyle=z>.8?`rgb(${222+G*.6},${196+G*.6},${158+G*.6})`:`rgb(${196+G},${172+G},${138+G})`,u.beginPath(),u.roundRect(D+3,C*y+3,U-6,y-6,13),u.fill(),u.strokeStyle="rgba(255,246,224,.5)",u.lineWidth=2.5,u.beginPath(),u.moveTo(D+14,C*y+6),u.lineTo(D+U-16,C*y+6),u.stroke(),D+=U}}let b=new mi(a);return b.wrapS=b.wrapT=Xi,b.colorSpace=Ln,b.anisotropy=8,b}let wt=1.02,Ft=9,Gt=kt+3.5,fe=300;function Mt(a,u,p,y,b){let C=[],D=[],U=[];for(let q=0;q<=fe;q++){let O=c(Ft,Gt,q/fe),K=Zt(O),dt=.05*e(O*3.1)+.04*e(O*7.3);if(C.push(K+a-(a<0?1:-1)*dt*(b?0:1),p,O,K+u+(u>0?1:-1)*dt*(b?0:1),p,O),D.push(0,-O/4,1,-O/4),q<fe){let mt=q*2;U.push(mt,mt+1,mt+2,mt+1,mt+3,mt+2)}}let G=new Ke;G.setAttribute("position",new Ee(C,3)),G.setAttribute("uv",new Ee(D,2)),G.setIndex(U),G.computeVertexNormals();let z=new ue(G,y);return z.receiveShadow=!0,z.frustumCulled=!1,E.add(z),z}let Te=pt.tex_cobble?(()=>{let a=St("tex_cobble").clone();return a.wrapS=a.wrapT=Xi,a.repeat.set(1,1.9),a.needsUpdate=!0,a})():null,te=[Mt(-wt-.2,wt+.2,.015,k("#fdfdff")),Mt(-wt,wt,.03,new S(Te?{map:Te,roughness:.75}:{map:yt(),bumpMap:_,bumpScale:1.5,roughness:.9}),!0)];{let a=yt();a.repeat.set(.12,.06);let u=new ue(new Co(5,48),new S({map:a,roughness:.9}));u.geometry.rotateX(-t/2),u.receiveShadow=!0;let p=new ue(new Co(5.3,48),k("#fdfdff"));p.geometry.rotateX(-t/2),p.position.y=-.012;let y=new we;y.add(u,p),y.position.set(0,.045,kt),E.add(y),y.scale.setScalar(.001),te.plaza=y}let zt=(a,u,p,y,b,C=1,D=0)=>{let U=Rt(u)+.1+D;pe=U;let G=typeof p=="function"?p():p;G.scale.multiplyScalar(C);let z=Zt(u)+a;return Vt(G,z,N(z,u)-.02,u,U,y,b,1.05)},be=[],un=[],kn=[],Cl=(a,u)=>{a.userData.y=a.position.y,be.push([a,u,be.length*1.3])},Or=[];function Br(a,u,p,y,b="#ffa148"){let C=new ue(new rn(p*2,p*2),new An({map:At,color:b,transparent:!0,opacity:0,depthWrite:!1,blending:Rn,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2}));C.rotation.x=-t/2,C.position.set(a,N(a,u)+.07,u),E.add(C),Or.push({m:C,at:y})}function is(a,u){return a.onBeforeCompile=p=>{Object.assign(p.uniforms,{uRev:u.rev,uLit:u.lit}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMg;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 mgP=vec4(transformed,1.);
#ifdef USE_INSTANCING
mgP=instanceMatrix*mgP;
#endif
vMg=(modelMatrix*mgP).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMg;uniform float uRev,uLit;`).replace("#include <map_fragment>",`#include <map_fragment>
    float mEdge=uRev-(vMg.y+.13*sin(vMg.x*7.+vMg.z*5.)+.07*sin(vMg.x*17.-vMg.z*13.));if(mEdge<0.)discard;
    float mWin=${a.map&&a.userData.win?"smoothstep(.62,.92,diffuseColor.r)*(1.-smoothstep(.38,.6,diffuseColor.b/max(diffuseColor.r,.01)))":"0."};vec3 mCol=diffuseColor.rgb;diffuseColor.rgb*=mix(1.,.22+.5*uLit,mWin);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=mCol*mWin*uLit*vec3(1.05,.86,.6)+vec3(1.,.66,.24)*2.6*(1.-smoothstep(0.,.26,mEdge))+vec3(1.,.55,.16)*.5*(1.-smoothstep(0.,1.,mEdge));`)},a.customProgramCacheKey=()=>"mg"+(a.map&&a.userData.win?1:0),a}let Vo=[],si=[],Pl={house_mustard:"#8d6526",house_red:"#cdbfa6",house_slate:"#5d7892",cabin:"#8b6240",church:"#8d6048",bakery:"#215c62",shop1:"#6d2733",shop2:"#8ab39d",shop3:"#2a3d66",shop4:"#dccda6"},Il={house_mustard:{eave:.37,L:.08,R:.92,type:"gable",H:4.7},house_red:{eave:.4,L:.07,R:.93,type:"side",H:3.7},house_slate:{eave:.47,L:.12,R:.88,type:"side",H:3.3},cabin:{eave:.47,L:.07,R:.93,type:"side",H:2.6},church:{eave:.66,L:.04,R:.96,type:"side",H:4.9,top:.5},bakery:{eave:.32,L:.12,R:.88,type:"side",H:3.2},shop1:{type:"gable",H:4.7},shop2:{type:"gable",H:4.5},shop3:{type:"gable",H:4.9},shop4:{type:"gable",H:4.6}},ss=["shop1","house_red","shop3","bakery","shop2","house_mustard","shop4","house_slate","church","cabin"].filter(a=>pt[a]);function tr(a){var b,C,D,U,G,z;let u=pt[a],p=Il[a],y=(C=(b=p.eave)!=null?b:u.eave)!=null?C:.35;return{...p,eave:y,L:(U=(D=p.L)!=null?D:u.bodyL)!=null?U:.08,R:(z=(G=p.R)!=null?G:u.bodyR)!=null?z:.92,w:p.H*u.w/u.h}}let hd=ee("tex_wall",.5,.5),ud=ee("tex_roof",.55,.55),rs=(a,u,p,y,b=.75)=>{let C={rev:{value:-99},lit:{value:0},t:a,y0:u,h:p,dur:y,la:a+b};return si.push(C),C};function Wo(a,u,p,y=1,b){let C=b!=null?b:r(1.7,Rt(p+8.5)+.1),D=N(u,p)-.03,U=tr(a),G=rs(C,D,U.H*y+.3,1.25,.95),z=new rn(U.w,U.H);z.translate(0,U.H/2,0);let q=new S({map:St(a),alphaTest:.5,roughness:1,color:"#eef0f8",emissive:"#fff",emissiveMap:St(a),emissiveIntensity:.1,side:mn});q.userData.win=!0,is(q,G);let O=new ue(z,q);O.castShadow=O.receiveShadow=!0,O.scale.setScalar(y),G.c=[u,p,U.w*y*.8],Vo.push({U:G,X:u,z:p,y:D,h:U.H*y});let K=Ce(Vt(O,u,D,p,C,"magic",0,1.25)),dt=Math.hypot(u,kt-p);return Br(b?u*(1-1.6/dt):u-Math.sign(u-Zt(p))*.5,b?p+(kt-p)*1.6/dt:p+1.1,2.3,C+1),a!=="church"&&kn.length<26&&kn.push([u+U.w*y*.27,D+U.H*y*.97,p,C]),K}for(let a of[-1,1]){let u=a<0?-1.8:-3.1,p=a<0?0:4;for(;u>-44;){let y=ss[p++%ss.length],b=tr(y);Wo(y,Zt(u)+a*(1.3+b.w/2+d()*.25),u),u-=2.3+d()*.4}}[[-7.6,-7.5],[7.8,-12],[-8,-20],[8,-25.5],[-8,-33],[8.2,-38.5]].forEach(([a,u],p)=>Wo(ss[(p*3+1)%ss.length],Zt(u)+a,u,1.15));for(let a=0;a<27;a++){let u=.33+(t*2-.66)*a/26,p=24+a%2*.9;Wo(ss[(a*3+2)%ss.length],e(u)*p,kt+n(u)*p,1.24+.1*(a%3),c(6.8,10.2,(1-n(u))/2))}let As=["pine_a","pine_b"].filter(a=>pt[a]);function er(a,u){let p=u*pt[a].w/pt[a].h,y=new rn(p,u);return y.translate(0,u/2,0),y}let Ll=a=>(a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec4 fO=vec4(0.,0.,0.,1.);
 #ifdef USE_INSTANCING
 fO=instanceMatrix*fO;
 #endif
 vec2 fD=normalize(cameraPosition.xz-(modelMatrix*fO).xz);objectNormal.xz=vec2(objectNormal.x*fD.y+objectNormal.z*fD.x,objectNormal.z*fD.y-objectNormal.x*fD.x);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=vec2(transformed.x*fD.y+transformed.z*fD.x,transformed.z*fD.y-transformed.x*fD.x);`)},a.customProgramCacheKey=()=>"face",a),Dl=As.map(a=>new S({map:St(a),alphaTest:.45,side:mn,roughness:1,color:"#c6d0e6"}));function Nl(a,u){let p=a%As.length,y=new ue(er(As[p],u),Dl[p]);return y.castShadow=!0,y}for(let a=0,u=-1;u>-46;u-=1.75,a++){let p=a%2?1:-1,y=p*(a%3===0?1.66:7+d()*1.2),b=a%3===0?.6+d()*.3:1.9+d()*1.3;o(u)>43&&o(y)<3||Ce(zt(y,u,()=>Nl(a,b*1.12),"rise",a,1,.1))}function Xo(a,u,p,y,b,C){let D=Zt(p)+u,U=N(D,p)-.03,G=C!=null?C:Rt(p)+.35,z=pt[a],q=y*z.w/z.h,O=rs(G,U,y+.2,.9,.9),K=new rn(q,y);if(K.translate(0,y/2,0),b){let mt=K.attributes.uv;for(let Tt=0;Tt<mt.count;Tt++)mt.setX(Tt,1-mt.getX(Tt))}let dt=new ue(K,is(new S({map:St(a),alphaTest:.5,roughness:1,side:mn,color:"#e6e9f4"}),O));return dt.castShadow=!0,O.c=[D,p,q*.8],Ce(Vt(dt,D,U,p,G,"magic",0,1))}for(let[a,u,p,y,b]of[["snowman",1.5,-10.8,1.25,0],["deer",-1.55,-26,1.35,1],["deer",-1.75,-22.2,.9,1],["snowman",1.5,-35.8,1.15,0],["deer",2.6,-60.2,1.7,0],["deer",-1.9,-59.7,1.1,1],["snowman",-3.4,-60.9,1.6,0],["deer",4.6,-71.2,1.7,1],["snowman",-4.4,-71.6,1.7,0],["deer",-6.1,-67,1.2,0],["snowman",6.3,-65,1.2,0]])Cl(Xo(a,u,p,y,b),a);for(let a=1;a<8;a++){let u=a*t/4,p=7.7+a%3*.4;Ce(zt(e(u)*p,kt+n(u)*p,()=>Nl(a,.8+a%4*.16),"rise",0,1,.2))}function T(a=6){let u=a*.25,p=[];for(let C=0;C<a;C++){let D=C*.25;p.push([D,.22],[D+.03,.22],[D+.03,.42],[D+.085,.5],[D+.14,.42],[D+.14,.22])}p.push([u,.22],[u,.14],[0,.14]);let y=new we,b=V(Z(p),"#f6f1e6",.05);b.position.x=-u/2;for(let C=0;C<a;C++){let D=$(.11,.18,.05,"#f6f1e6");D.position.set(-u/2+C*.25+.085,.07,.025),y.add(D)}return y.add(b),y}[-5,-11.6,-17.4,-23,-29.6,-36,-42].forEach((a,u)=>zt((u%2?-1:1)*1.62,a,()=>T(7),"rise",t/2,1,.1));let X=[new S({color:"#edc878",map:_,emissive:"#ffc766",emissiveIntensity:.45}),k("#fff0cc")],it=[new S({color:"#e8effb",map:_,emissive:"#a9c4f5",emissiveIntensity:.28}),k("#ffffff")],tt=new Xs({color:"#c9d6f0",transparent:!0,opacity:.28}),et=[];function Ot(a){let u=new we;for(let p=0;p<3;p++){let y=V(Z([[-a,-a*.05],[a,-a*.05],[a,a*.05],[-a,a*.05]]),"#fff",.04);y.rotation.z=p*t/3,u.add(y)}for(let p=0;p<6;p++)for(let y of[-1,1])for(let b of[.5,.76]){let C=new we,D=V(Z([[0,-a*.04],[a*.3*(1.25-b),-a*.04],[a*.3*(1.25-b),a*.04],[0,a*.04]]),"#fff",.04);D.position.x=a*b,D.rotation.z=y*t/3,C.add(D),C.rotation.z=p*t/3,u.add(C)}return u.traverse(p=>{p.isMesh&&(p.material=it,p.castShadow=!1)}),u}for(let a=0,u=-4;u>-45;u-=4.6,a++){let p=new we,y=.2+d()*.24,b=a%2?Ot(y*1.25):(()=>{let U=V(ct(5,y,y*.45),"#edc878",.05);return U.material=X,U.castShadow=!1,U})();p.add(b),p.add(new Tr(new Ke().setFromPoints([new H(0,y,.02),new H(0,9,.02)]),tt));let C=Zt(u)+(d()-.5)*5.4,D=Vt(p,C,4.9+d()*3,u,Rt(u)+.35,"pop",0,.9);et.push([D,d()*7])}[[.42,2.75,.95],[-.5,2.9,.8],[1.75,2.8,.9],[-1.8,2.8,.95],[t,2.8,1]].forEach(([a,u,p],y)=>un.push(Xo("gifts",e(a)*u,kt+n(a)*u,p,y%2,16+y*.15)));let Kt=[],Bt=new S({map:St("lamp"),alphaTest:.4,side:mn,roughness:.8});function Wt(){let a=new we,u=2.75;{let b=new ue(er("lamp",u),Bt);b.castShadow=!0,a.add(b)}let p=new An({color:"#39404f"}),y=new Xn(new Hn({map:At,color:"#ffb050",blending:Rn,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return y.scale.setScalar(3),y.position.y=u*.8,a.add(y),Kt.push({m:p,s:y,at:pe+.7}),a}let ie=[-1.8,-8,-14.6,-22.2,-28.7,-35.2,-41.5];ie.forEach((a,u)=>{for(let p of[-1,1])Ce(zt(p*1.5,a,Wt,"rise",0,1,p>0?.12:0)),Br(Zt(a)+p*1.5,a,1.9,Rt(a)+.85)});for(let a=0;a<8;a++){let u=(a+.5)*t/4,p=e(u)*9,y=kt+n(u)*9;pe=12.6+a%4*.15,Ce(Vt(Wt(),p,0,y,pe,"rise",0,1)),Br(p,y,2,pe+.8)}let xe=[],Pe=[],jt=[];ie.forEach((a,u)=>{if(u>6)return;let p=Zt(a),y=15,b=["#ffd27a","#ff8d6b","#fff0c4","#8fd0b8","#ffb75a"],C=G=>{let z=G/(y-1);return new H(p+c(-3.1,3.1,z),4.35-1.05*4*z*(1-z),a-.6)},D=new Tr(new Ke().setFromPoints(Array.from({length:y},(G,z)=>C(z))),new Xs({color:"#1a2440",transparent:!0,opacity:0}));E.add(D);for(let G of[-1,1])zt(G*3.1,a-.6,()=>{let z=new we,q=$(.06,4.4,.06,"#2c3448");return q.position.y=2.2,z.add(q),z},"rise",0);let U=Pe.length/3;for(let G=0;G<y;G++){let z=C(G);Pe.push(z.x,z.y-.07,z.z);let q=new ge(b[G%5]);jt.push(q.r,q.g,q.b)}xe.push({line:D,o:U,n:y,at:Rt(a)+1})});function he(a,u,p,y=!0){let b=new Ke;b.setAttribute("position",new Bn(a,3)),b.setAttribute("color",new Bn(u,3));let C=new Ro(b,new Ar({map:ft,size:p,vertexColors:!0,blending:Rn,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return C.frustumCulled=!1,E.add(C),C}let sn=new Float32Array(jt.length),je=he(new Float32Array(Pe),sn,.42);{let u=new pn,p=As.map((y,b)=>{let C=new wi(er(y,3.7),Ll(Dl[b].clone()),300);return C.frustumCulled=!1,C.count=0,E.add(C),C});for(let y=0;y<300;y++){let b,C;if(y<120)C=c(5,-42,d()),b=Zt(C)+(d()>.5?1:-1)*(10.5+d()*15);else{let U=.3+d()*(t*2-.6),G=27.5+d()*8;b=e(U)*G,C=kt+n(U)*G}u.position.set(b,N(b,C)-.1,C),u.scale.setScalar(.85+d()*.9),u.updateMatrix();let D=p[y%As.length];D.setMatrixAt(D.count++,u.matrix)}}let Ve=13.4;E.updateMatrixWorld();let Cn=new we;{let a=rs(Ve,0,Et+.6,2,2.4),u=new pn,p=O=>.05+nn*1.02*r(0,1-O/(Et*1.04))**.95,y=["branch_a","branch_b"],b=y.map(O=>[]),C=new ge;a.c=[0,kt,2.4];let D=new ue(new Do(Array.from({length:14},(O,K)=>{let dt=.75+K/13*(Et-1.1);return new xt(p(dt)*.66*(K%2?1:.86),dt)}).concat(new xt(0,Et-.2)),28),is(new S({color:"#16301f",map:_,roughness:1,side:mn}),a)),U=new ue(new ji(.26,.36,1.3,12),is(new S({color:"#5a3d28",map:_,roughness:1}),a));U.position.y=.6;let G=Cn;G.position.set(0,.03,kt),G.add(D,U),E.add(G),U.castShadow=D.castShadow=!0;let z=17;for(let O=0;O<z;O++){let K=c(1.62,Et*1.045,(O/(z-1))**.94),dt=c(1.7,.5,(O/(z-1))**.9),mt=p(r(.6,K-dt*.62)),Tt=r(4,Math.round(t*2*mt/(dt*.52)));for(let Pt=0;Pt<Tt;Pt++){let ne=(Pt+O%2*.5)/Tt*t*2+(d()-.5)*.22,me=dt*(.9+d()*.24),Ae=d()>.5?1:0;b[Ae].push([ne,K+(d()-.5)*.12,mt*.56,me,.62+d()*.16,(d()-.5)*.22,.8+d()*.28])}}y.forEach((O,K)=>{let dt=pt[O],mt=1.12*dt.w/dt.h*1,Tt=new rn(mt,1.12,4,4);Tt.translate(0,-.56,0);{let ne=Tt.attributes.position;for(let me=0;me<ne.count;me++){let Ae=ne.getX(me),Ue=ne.getY(me);ne.setZ(me,-Ae*Ae*.34+.12*e(-Ue*2.4))}Tt.computeVertexNormals()}let Pt=new wi(Tt,is(new S({map:St(O),alphaTest:.42,side:mn,roughness:1}),a),b[K].length);Pt.frustumCulled=!1,Pt.castShadow=!0,Pt.receiveShadow=!0,b[K].forEach(([ne,me,Ae,Ue,Qe,xn,Zn],Fn)=>{u.position.set(e(ne)*Ae,me,n(ne)*Ae),u.rotation.set(-Qe,ne,xn,"YXZ"),u.scale.set(Ue,Ue,Ue),u.updateMatrix(),Pt.setMatrixAt(Fn,u.matrix),Pt.setColorAt(Fn,C.setRGB(Zn*.86,Zn*.94,Zn*.98))}),G.add(Pt)});let q=[["bauble_red",.46],["bauble_gold",.44],["bow",.47]].map(([O,K])=>[O,K,[]]);for(let O=0;O<78;O++){let K=(O+.5)/78,dt=c(.95,Et*.93,K**1.15),mt=O*2.39996;q[O%3][2].push([e(mt)*(p(dt)+.1),dt,n(mt)*(p(dt)+.1),c(1.12,.62,K)])}for(let[O,K,dt]of q){let mt=pt[O],Tt=new rn(K*mt.w/mt.h,K),Pt=new S({map:St(O),alphaTest:.45,roughness:.9,side:mn,color:"#f2ece4",emissive:"#fff",emissiveMap:St(O),emissiveIntensity:.12});Ll(Pt);let ne=Pt.onBeforeCompile;is(Pt,a);let me=Pt.onBeforeCompile;Pt.onBeforeCompile=Ue=>{ne(Ue),me(Ue)},Pt.customProgramCacheKey=()=>"orn";let Ae=new wi(Tt,Pt,dt.length);Ae.frustumCulled=!1,dt.forEach(([Ue,Qe,xn,Zn],Fn)=>{u.position.set(Ue,Qe,xn),u.rotation.set(0,0,0),u.scale.setScalar(Zn),u.updateMatrix(),Ae.setMatrixAt(Fn,u.matrix)}),G.add(Ae)}}let Qt=(()=>{let a=new we;for(let u=0;u<1;u++){let p=V(ct(5,.72,.3),"#edc878",.1);p.position.z=-.05;let y=new we;p.material=Yt,y.add(p),y.rotation.y=u*t/2,a.add(y)}return a})();Vt(Qt,0,Et*1.04+.25,kt,Ve+1.5,"pop");let bn=new Xn(new Hn({map:At,color:"#ffcf7a",blending:Rn,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));bn.position.set(0,Et*1.04+.25,kt+.4),bn.scale.setScalar(7),E.add(bn),Br(0,kt+2.4,7,15.6);let ke=new ll("#9db3e6","#2f3c66",1.2);E.add(ke);let Pn=new fl("#c9d9ff",1.5);Pn.castShadow=!0,Pn.shadow.mapSize.set(v?1024:2048,v?1024:2048),Object.assign(Pn.shadow.camera,{left:-15,right:15,top:18,bottom:-14,near:1,far:60}),Pn.shadow.bias=-8e-4,Pn.shadow.normalBias=.03,Pn.shadow.radius=3,E.add(Pn,Pn.target);let _n=(a,u)=>{let p=new ul(a,0,u,1.5);return(!v||a!=="#ffb95c"||u!==14)&&E.add(p),p},nr=_n("#ffc060",9),Ai=_n("#ffb95c",12),Oi=_n("#ffb95c",14),Oe=_n("#ffdcb0",26),En=_n("#ffd08a",14),Ye=4.55,Ze=.44,Mn=.155,We=new we;E.add(We);let os=[];for(let a=0;a<33;a++)for(let u=-13;u<=13;u++)os.push([u*Ze+(a%2?Ze/2:0),a*Mn-.35,d(),d()-.5,d()-.5]);let Ul={g:{value:0},h:{value:new xt(0,1.72)}},kp=(()=>{let a=new Ki(Ze,Mn,.16),u=a.attributes.uv,p=new Float32Array(os.length*2);for(let D=0;D<u.count;D++)(D<16||D>19)&&u.setXY(D,.22+u.getX(D)*.5,.3+u.getY(D)*.4);os.forEach((D,U)=>{let G=Math.floor(d()*16),z=Math.floor(d()*5);p[U*2]=(z*170+G%2*85)/1020,p[U*2+1]=1-(G+1)/16}),a.setAttribute("aC",new wr(p,2));let y=new S({map:St("tex_brick"),normalMap:Se("tex_brick_n"),normalScale:new xt(1.5,1.5),roughness:1,metalness:0});y.onBeforeCompile=D=>{Object.assign(D.uniforms,{uG:Ul.g,uH:Ul.h}),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aC;varying vec3 vB;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=aC+uv*vec2(.166667,.0625);vNormalMapUv=vMapUv;vB=(instanceMatrix*vec4(position,1.)).xyz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;uniform float uG;uniform vec2 uH;`).replace("#include <map_fragment>",`#include <map_fragment>
     float bL=dot(diffuseColor.rgb,vec3(.33)),bM=smoothstep(.2,.34,bL);diffuseColor.rgb*=.78+.3*sin(vB.x*1.3+sin(vB.y*2.1)*1.4)*sin(vB.y*.9+1.);
     float fr=smoothstep(.95,-.1,vB.y+.16*sin(vB.x*5.3)+.1*sin(vB.x*13.)-bM*.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.78,.9),fr*(.35+.6*bM));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float bK=smoothstep(uG,uG-.8,distance(vB.xy,uH));totalEmissiveRadiance+=vec3(1.,.56,.16)*bM*bK*2.6+vec3(1.,.4,.08)*bK*.05;`)};let b=new wi(a,y,os.length);b.frustumCulled=!1;let C=new ge;return os.forEach((D,U)=>{let G=.82+D[2]*.36;C.setRGB(G,G*(.97+D[3]*.05),G*(.96+D[4]*.08)),b.setColorAt(U,C)}),We.add(b),b})(),ri=[0,1.72],qo=new ue(new rn(13,6),new oi({transparent:!0,uniforms:{o:{value:0},g:{value:0},h:{value:new xt(0,1.72)}},vertexShader:"varying vec2 v;void main(){v=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float o,g;uniform vec2 h;void main(){float d=distance(v,h);if(d<o)discard;float k=smoothstep(g,g-.9,d);gl_FragColor=vec4(mix(vec3(.07,.035,.04),vec3(1.,.72,.3)*1.25,k),1.);}"}));qo.position.set(0,2.2,Ye-.07),We.add(qo);let dd=(()=>{let a=document.createElement("canvas");a.width=1024,a.height=420;let u=a.getContext("2d");u.fillStyle="#15233f",u.beginPath(),u.roundRect(14,14,996,392,60),u.fill(),u.strokeStyle="#e3bd72",u.lineWidth=12,u.beginPath(),u.roundRect(34,34,956,352,46),u.stroke(),u.lineWidth=3,u.beginPath(),u.roundRect(54,54,916,312,34),u.stroke(),u.fillStyle="#f0d49a",u.textAlign="center",u.textBaseline="middle",u.font='136px "Cinz",Georgia,serif',u.fillText("Snowfall",512,166),u.font='70px "Cinz",Georgia,serif',u.fillText("Platform 25",512,300);for(let b of[176,848])B0(u,b,298,26),u.fill();let p=new mi(a);p.colorSpace=Ln,p.anisotropy=8;let y=new ue(new rn(1.36,.56),new S({map:p,transparent:!0,roughness:.5,emissive:"#fff",emissiveMap:p,emissiveIntensity:.28}));return y.position.set(0,3.02,Ye+.13),We.add(y),y})();function B0(a,u,p,y){a.beginPath();for(let b=0;b<10;b++){let C=-t/2+b*t/5,D=b%2?y*.45:y;a.lineTo(u+n(C)*D,p+e(C)*D)}a.closePath()}let z0=[-1,1].map(a=>{let u=new Xn(new Hn({map:At,color:"#ffa848",blending:Rn,depthWrite:!1,transparent:!0,fog:!1}));u.position.set(a*1.28,2.95,Ye+.5),u.scale.setScalar(2.1),We.add(u);let p=new ue(er("lamp",3.05),new S({map:St("lamp"),alphaTest:.4,roughness:1,emissive:"#fff",emissiveMap:St("lamp"),emissiveIntensity:.35}));return p.position.set(a*1.28,.38,Ye+.42),We.add(p),[u,p,a]});if(pt.owl_body&&pt.trolley){let a=pt.owl_body,u=.36,p=new ue(new rn(u*a.w/a.h,u),new S({map:St("owl_body"),alphaTest:.4,roughness:1}));p.position.set(-.44,1.12,Ye+.49),We.add(p),We.userData.owl=p}if(pt.trolley){let a=pt.trolley,u=1.15,p=new ue(new rn(u*a.w/a.h,u),new S({map:St("trolley"),alphaTest:.4,roughness:1}));p.position.set(-.3,.42,Ye+.5),We.add(p),We.userData.trolley=p}let H0=Array.from({length:14},(a,u)=>{let p=new Xn(new Hn({map:At,color:"#c9d3ea",transparent:!0,depthWrite:!1,opacity:0,fog:!1}));return p.scale.set(2.6,1.5,1),We.add(p),[p,d()*7,d()]}),Gp=_n("#ffc48a",8);Gp.position.set(-.25,3.35,Ye+.95);let Yn=new pn;function k0(a){We.visible=a<1.1,Gp.intensity=We.visible?4.6*(1-h(a,-.4,.9)):0;{let b=f(h(a,-1.3,.7));ke.intensity=c(.62,1.2,b),Pn.intensity=c(.35,1.4,b)}if(!We.visible)return;let u=a<-1.5?0:5.2*f(h(a,-1.5,.75)),p=a<-2.5?0:.5*h(a,-2.5,-1.6)+6*f(h(a,-1.6,.5));qo.material.uniforms.o.value=u,qo.material.uniforms.g.value=p,qo.material.uniforms.h.value.set(ri[0],ri[1]),Ul.g.value=p,Ul.h.value.set(ri[0],ri[1]),os.forEach((b,C)=>{let D=b[0]-ri[0],U=b[1]-ri[1],G=Math.hypot(D,U),z=f(l((u-G*.93-b[2]*.25+.12)/1.15)),q=Math.atan2(U,D),O=a<-1.5&&a>-2.6&&G<.62?.05*r(0,e((a+2.6)*t/.366))*(1-G/.62):0;Yn.position.set(b[0]+n(q)*z*(.75+b[2]*.8),b[1]+e(q)*z*(.75+b[2]*.8),Ye-O+b[3]*.016+z*(.35+b[3]*.9)),Yn.rotation.set(z*(2.2+b[3]*3),z*(1.6+b[4]*4),z*b[3]*3),Yn.scale.setScalar(r(.001,1-z*z)),Yn.updateMatrix(),kp.setMatrixAt(C,Yn.matrix)}),kp.instanceMatrix.needsUpdate=!0;let y=f(h(a,-1,-.35));if(dd.position.y=3.02+y*1.6,dd.rotation.z=.015*e(a*2)+y*.5,dd.scale.setScalar(r(.001,1-y)),z0.forEach(([b,C,D])=>{b.visible=C.visible=y<.99,C.position.x=D*(1.28+y*2.4),b.position.x=C.position.x,b.material.opacity=(1-y)*(.8+.06*e(a*7+D))}),We.userData.trolley){let b=We.userData.trolley;b.position.x=-.3-h(a,-1.3,.2)*2.6}H0.forEach(([b,C,D],U)=>{let G=oe(a*.16+D,1);b.position.set(-2.4+4.8*oe(C*.31+G*.35,1),.05+G*.8,Ye+.45+D*.8),b.material.opacity=.2*e(G*t)*(1-h(a,-.6,.6))})}let ir=110,G0=Array.from({length:ir},(a,u)=>{let p=u>=78,y=p?kt+1-d()*7:c(-1,-54,u/78)+d(),b=d()>.5?1:-1;return{...p?(()=>{let C=d()*t*2,D=6.2+d()*5.5;return{x:e(C)*D,y:3+d()*4.8,z:kt+n(C)*D}})():{x:Zt(y)+(d()-.5)*5,y:3.5+d()*3.4,z:y},t:p?15.4+d()*1.8:Rt(y)+.1+d()*.5,p:d()*7,s:.75+d()*.6}}),zr=new wi((()=>{let a=new Do([[0,-.2],[.018,-.2],[.021,-.05],[.02,.1],[.023,.16],[.021,.2],[.014,.185],[0,.18]].map(y=>new xt(...y)),10),u=a.attributes.position,p=new Float32Array(u.count*3);for(let y=0;y<u.count;y++){let b=(u.getY(y)+.2)/.4;p.set([.5+.6*b*b,.4+.52*b*b,.33+.34*b*b],y*3)}return a.setAttribute("color",new Bn(p,3)),a})(),new S({vertexColors:!0,color:"#fff0d4",emissive:"#ff9c40",emissiveIntensity:.16,roughness:.7,fog:!1}),ir),Fl=new Float32Array(ir*3),Ol=new Float32Array(ir*3),Vp=he(Fl,Ol,1.5),Bl=new Float32Array(ir*3),zl=new Float32Array(ir*3),fd=he(Bl,zl,.27);zr.frustumCulled=!1,E.add(zr),Vp.material.map=At;let Hl=320,Rs=new Float32Array(Hl*3),kl=new Float32Array(Hl*3),V0=Array.from({length:Hl},()=>[d()*13,d()*8,d()*19,d()*7,.1+d()*.35]),pd=he(Rs,kl,.12),Yo=16,Gl=new Float32Array(si.length*Yo*3),sr=new Float32Array(si.length*Yo*3),md=he(Gl,sr,.2),Vl=Array.from({length:si.length*Yo},()=>[d()-.5,d(),d()-.5,d()]),NS=[];function gd(a,u,p,y,b,C="#ffffff"){let D=pt[a];if(!D)return null;let U=u*D.h/D.w,G=new ue(new rn(u,U),new An({map:St(a),transparent:!0,alphaTest:.02,depthWrite:!1,fog:!1,color:C}));return G.position.set(p,y+U/2,b),E.add(G),G}let Zo=Ce(gd("castle",27,-9.5,3.4,-101.4,"#8792b8"));if(Zo){let a=new Xn(new Hn({map:At,color:"#ffbe6a",blending:Rn,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));a.scale.set(38,26,1),a.position.set(-9.5,11,-101.9),E.add(a),Zo.userData.g=a}let _d=7.6,US=[-26.5,0,26.5].map(a=>gd("viaduct",26.6,a,_d-26.6*(pt.viaduct?pt.viaduct.h/pt.viaduct.w:0)+.25,-95.2,"#6f7fae")),Wl=gd("train",19,0,_d-.55,-94.9,"#dfe3f2"),Xl=26,ql=new Float32Array(Xl*3),Yl=new Float32Array(Xl*3),xd=he(ql,Yl,3.4);xd.material.map=At;let Wp=(()=>{let a=document.createElement("canvas");a.width=192,a.height=128;let u=a.getContext("2d");u.fillStyle="#f6ead0",u.fillRect(0,0,192,128),u.strokeStyle="#c7ac7c",u.lineWidth=4,u.strokeRect(3,3,186,122),u.beginPath(),u.moveTo(4,5),u.lineTo(96,72),u.lineTo(188,5),u.stroke(),u.fillStyle="#a62c33",u.beginPath(),u.arc(96,72,15,0,7),u.fill();let p=new mi(a);return p.colorSpace=Ln,p})(),vd=15,Zl=new wi(new rn(.62,.41),new S({map:Wp,side:mn,emissive:"#fff",emissiveMap:Wp,emissiveIntensity:.22}),vd),W0=Array.from({length:vd},()=>[d()*7,d(),d()]);Zl.frustumCulled=!1,E.add(Zl);let Jo=a=>(a.material.blending=pl,a.material.blendSrc=ml,a.material.blendDst=Bo,a.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace(/}\s*$/,"gl_FragColor.rgb*=gl_FragColor.a*1.25;gl_FragColor.a=min(1.,max(gl_FragColor.r,gl_FragColor.b)*.92);}")},a.material.customProgramCacheKey=()=>"goldy",a),X0=(()=>{let a=document.createElement("canvas");a.width=a.height=64;let u=a.getContext("2d");return u.filter="blur(1.6px)",u.fillStyle="#fff",u.beginPath(),u.moveTo(32,3),u.bezierCurveTo(36,20,45,30,43,43),u.bezierCurveTo(41,55,23,55,21,43),u.bezierCurveTo(19,30,28,20,32,3),u.fill(),new mi(a)})();fd.material.map=X0,fd.material.size=.36;let $o=46,rr=new Float32Array($o*6),Jl=new Float32Array($o*6),yd=(()=>{let a=new Ke,u=[];for(let y=0;y<$o-1;y++){let b=y*2;u.push(b,b+1,b+2,b+1,b+3,b+2)}a.setAttribute("position",new Bn(rr,3)),a.setAttribute("color",new Bn(Jl,3)),a.setIndex(u);let p=Jo(new ue(a,new An({vertexColors:!0,blending:Rn,transparent:!0,depthWrite:!1,side:mn,fog:!1,toneMapped:!1})));return p.frustumCulled=!1,p.renderOrder=6,E.add(p),p})(),Ko=(()=>{let a=document.createElement("canvas");a.width=a.height=256;let u=a.getContext("2d");u.globalCompositeOperation="lighter";let p=u.createRadialGradient(128,128,0,128,128,126);p.addColorStop(0,"#fff"),p.addColorStop(.06,"#fffbe9"),p.addColorStop(.16,"#ffd27a66"),p.addColorStop(.45,"#ff9a3a1c"),p.addColorStop(1,"#ff800000"),u.fillStyle=p,u.fillRect(0,0,256,256),u.translate(128,128);for(let C=0;C<8;C++){let D=C%2?64:124,U=C%2?2.4:3.6;u.rotate(t/4);let G=u.createLinearGradient(0,0,D,0);G.addColorStop(0,"#fff6dc"),G.addColorStop(.3,"#ffd98a88"),G.addColorStop(1,"#ffb04000"),u.fillStyle=G,u.beginPath(),u.moveTo(0,-U),u.lineTo(D,0),u.lineTo(0,U),u.fill()}let y=new mi(a);y.colorSpace=Ln;let b=new Xn(new Hn({map:y,blending:Rn,transparent:!0,depthWrite:!1,color:"#ffdc9a",fog:!1,toneMapped:!1}));return b.renderOrder=7,E.add(b),b})(),jo=[];if(pt.deer){let a=document.createElement("canvas"),u=72,p=112;a.width=u,a.height=p;let y=a.getContext("2d",{willReadFrequently:!0});y.drawImage(pt.deer.el,0,0,u,p);let b=y.getImageData(0,0,u,p).data,C=(D,U)=>D<0||U<0||D>=u||U>=p?0:b[(U*u+D)*4+3];for(let D=0;D<p;D++)for(let U=0;U<u;U++)if(C(U,D)>128){let G=C(U-1,D)<128||C(U+1,D)<128||C(U,D-1)<128||C(U,D+1)<128;(G||d()<.16)&&jo.push([(.5-U/u)*1.7,(1-D/p)*2.6,G?1:.55,d()*7])}}let $l=new Float32Array(jo.length*3),Kl=new Float32Array(jo.length*3),jl=Jo(he($l,Kl,.135)),Md=new H,Xp=new H,or=new H;function q0(a){if(a>8.8&&a<12.6){let b=(a-8.8)/3.8,C=vt(a)-c(12,8.5,b);return[Zt(C)+c(-4.6,4.8,b),.05+.95*o(e(b*t*3)),C,0,e(b*t)**.5,.22*n(b*t*3)*(e(b*t*3)>0?1:-1)]}let u=a-ti-4;if(u<0)return null;let p=oe(u,26)/7;if(p>1)return null;let y=qp+c(-1.1,1.1,p);return[e(y)*7.4,.05+1*o(e(p*t*5)),kt+n(y)*7.4,y,e(p*t)**.5,.2*n(p*t*5)*(e(p*t*5)>0?1:-1)]}let qp=0,Cs=new Map;function Y0(a){let u=h(a,J+.3,J+1.4)*(1-h(a,as-.3,as+.5)),p=a<0?.03:a<14?c(.03,.09,h(a,1.4,3.2)):a<Un?.13:.085*gn.s,y=a>Un?.011:.013;for(let q=0;q<$o;q++){let O=ta(a-q*y),K=ta(a-(q+1)*y),dt=1-q/($o-1),mt=q*6;Md.set(O[0]-K[0],O[1]-K[1],O[2]-K[2]),Xp.set(...O).sub(P.position),or.crossVectors(Md,Xp).normalize().multiplyScalar(p*dt**1.4),rr[mt]=O[0]+or.x,rr[mt+1]=O[1]+or.y,rr[mt+2]=O[2]+or.z,rr[mt+3]=O[0]-or.x,rr[mt+4]=O[1]-or.y,rr[mt+5]=O[2]-or.z;let Tt=u*dt*dt*1.5/(1+(Md.length()/(a>Un?.42*gn.s:.6))**4);for(let Pt of[0,3])Jl[mt+Pt]=Tt,Jl[mt+Pt+1]=Tt*(.4+.5*dt**5),Jl[mt+Pt+2]=Tt*(.06+.7*dt**9)}yd.geometry.attributes.position.needsUpdate=yd.geometry.attributes.color.needsUpdate=!0;let b=ta(a);Ko.position.set(...b);let C=a<0?.62:a<14?c(.6,1.35,h(a,1.3,3.2)):a<Un?2.7:2.1;Ko.scale.setScalar(C*(1+.1*e(a*23)+.06*e(a*37))),Ko.material.rotation=a*.7,Ko.material.opacity=u;let D=q0(a);if(!D)qp=Fe,jl.visible=!1;else{jl.visible=!0;let[q,O,K,dt,mt,Tt]=D,Pt=n(dt),ne=e(dt),me=n(Tt),Ae=e(Tt);for(let Ue=0;Ue<jo.length;Ue++){let Qe=jo[Ue],xn=Ue*3,Zn=Qe[0]*me-(Qe[1]-1)*Ae,Fn=Qe[0]*Ae+(Qe[1]-1)*me+1,hi=.025*e(a*6+Qe[3]*3);$l[xn]=q+(Zn+hi)*Pt,$l[xn+1]=O+Fn+hi,$l[xn+2]=K-(Zn+hi)*ne;let On=mt*Qe[2]*(.65+.35*e(a*9+Qe[3]*5));Kl[xn]=On*1.5,Kl[xn+1]=On*1.12,Kl[xn+2]=On*.55}jl.geometry.attributes.position.needsUpdate=jl.geometry.attributes.color.needsUpdate=!0}let U=P.position.x,G=P.position.z;for(let q of Le)q&&(q.rotation.y=Math.atan2(U-q.position.x,G-q.position.z));rt.rotation.y=Math.atan2(U-rt.position.x,G-rt.position.z);let z=gn.z-kt;if(li.m.position.set(e(Fe)*z,gn.y,kt+n(Fe)*z),li.m.rotation.y=Fe,Jp(Ed,Fe),Qt.rotation.y=Fe,Cn.visible=a>Ve-.05,a>15)for(let[q]of et)q.visible=!1;for(let[q,O]of Cs){let K=(a-O)/1.1,dt=q.children[0];dt.position.y=K<1&&K>0?o(e(K*t*2))*(1-K)*.75:0,K>=1&&Cs.delete(q)}if(We.visible&&We.userData.owl){let q=We.userData.owl,O=h(a,-2.2,-.7);q.position.set(-.44-O*.7,1.12+O*O*3,Ye+.49+O*.6),q.rotation.z=.05*e(a*1.6)+O*.4}}function Z0(a){var G;Y0(a),k0(a);let u=P.position.z,p=P.position.x;for(let z=0;z<si.length;z++){let q=si[z],O=h(a,q.t,q.t+q.dur);q.rev.value=O>=1?999:O<=0?-99:q.y0+O*q.h;let K=h(a,q.la,q.la+.45);q.lit.value=K*(K<1&&e(a*60)>.3?.5:1)*(.94+.06*e(a*3+z))*((G=q.k)!=null?G:1);for(let dt=0;dt<Yo;dt++){let mt=z*Yo+dt,Tt=mt*3,Pt=a-q.t-Vl[mt][3]*q.dur;if(Pt<0||Pt>1.1||!q.c){sr[Tt]=sr[Tt+1]=sr[Tt+2]=0;continue}let ne=(1-Pt/1.1)*(.6+.4*e(a*23+dt));Gl[Tt]=q.c[0]+Vl[mt][0]*q.c[2]*(1+Pt*.5),Gl[Tt+1]=q.y0+Vl[mt][3]*q.h+Pt*.7,Gl[Tt+2]=q.c[1]+Vl[mt][2]*q.c[2]*(1+Pt*.5),sr[Tt]=ne,sr[Tt+1]=ne*.72,sr[Tt+2]=ne*.3}}md.geometry.attributes.position.needsUpdate=md.geometry.attributes.color.needsUpdate=!0;for(let z=0;z<ir;z++){let q=G0[z],O=g(h(a,q.t,q.t+.8)),K=z*3,dt=q.y+.16*e(a*.8+q.p)-(1-O)*.9,mt=f(h(a<15?u-q.z:Math.hypot(u-q.z,p-q.x),3.2,6)),Tt=O*mt*(z<78?1-f(h(a,15.8,17.4)):1-f(h(q.x*e(W)+(q.z-kt)*n(W),0,3)));Yn.position.set(q.x+.07*e(a*.5+q.p*2),dt,q.z),Yn.rotation.set(0,0,.04*e(a*.7+q.p)),Yn.scale.setScalar(r(.001,Tt*q.s)),Yn.updateMatrix(),zr.setMatrixAt(z,Yn.matrix);let Pt=Tt*h(a,q.t+.45,q.t+.7)*(.82+.12*e(a*9+q.p*5)+.06*e(a*23+q.p));Fl[K]=Bl[K]=Yn.position.x,Fl[K+1]=Bl[K+1]=dt+.3*q.s,Fl[K+2]=Bl[K+2]=q.z,Ol[K]=Pt*.62,Ol[K+1]=Pt*.33,Ol[K+2]=Pt*.07,zl[K]=Pt,zl[K+1]=Pt*.7,zl[K+2]=Pt*.26}zr.instanceMatrix.needsUpdate=!0;for(let z of[Vp,fd])z.geometry.attributes.position.needsUpdate=z.geometry.attributes.color.needsUpdate=!0;let y=h(a,J+1,J+2.4);for(let z=0;z<Hl;z++){let q=V0[z],O=z*3,K=p-9.8*e(W),dt=u-9.8*n(W);Rs[O]=K-6.5+oe(q[0]+.6*e(a*.4+q[3])-K,13),Rs[O+1]=oe(q[1]+a*q[4],8),Rs[O+2]=dt-9.5+oe(q[2]-dt,19);let mt=l((Math.hypot(u-Rs[O+2],p-Rs[O])-1.2)/1.5)*(a<0?l((Rs[O+2]-Ye)*2):1),Tt=y*mt*r(0,e(a*1.3+q[3]*4))**1.5*e(Rs[O+1]/8*t);kl[O]=Tt,kl[O+1]=Tt*.76,kl[O+2]=Tt*.34}if(pd.geometry.attributes.position.needsUpdate=pd.geometry.attributes.color.needsUpdate=!0,Zo){let z=f(h(a,.2,3.5));Zo.material.color.setRGB(.2+.36*z,.24+.36*z,.42+.36*z),Zo.userData.g.material.opacity=.34*z*(.93+.07*e(a*1.1))}let b=24,C=oe(a-2.5,b)/15,D=c(34,-40,C),U=a>2.5&&C<1;Wl&&(Wl.visible=U,Wl.position.x=D);for(let z=0;z<Xl;z++){let q=oe(z/Xl+a*.35,1),O=z*3,K=U&&Wl?(1-q)*.07:0;ql[O]=D-7.6+q*11,ql[O+1]=_d+3.4+q*3.2+.3*e(z*3),ql[O+2]=-94.7,Yl[O]=K*.8,Yl[O+1]=K*.85,Yl[O+2]=K}xd.geometry.attributes.position.needsUpdate=xd.geometry.attributes.color.needsUpdate=!0;for(let z=0;z<vd;z++){let q=W0[z],O=q[0]+a*(.22+.1*q[1]),K=5+3*q[1]+.6*e(a*.4+q[0]),dt=(1-f(h((n(O)*e(W)+e(O)*n(W))*K,1.5,4)))*g(h(a,16.6+q[2]*2.6,17.6+q[2]*2.6));Yn.position.set(n(O)*K,1.8+q[2]*7+.5*e(a*.7+q[0]*3),kt+e(O)*K*.8),Yn.rotation.set(.35*e(a*3+q[0]),-O+t/2+.3*e(a*1.3),.35*e(a*2.1+q[0]*2)),Yn.scale.setScalar(r(.001,dt)),Yn.updateMatrix(),Zl.setMatrixAt(z,Yn.matrix)}Zl.instanceMatrix.needsUpdate=!0}let Ql=1100,gn={y:12.75,z:kt+4.2,s:1},tc={},li=null;function J0(a){let u=a?1024:1600,p=a?850:570,y=a?10:15.6,b='"MagicEn","Magic","ZCOOL KuaiLe",cursive',C=()=>{let Q=document.createElement("canvas");return Q.width=u,Q.height=p,[Q,Q.getContext("2d",{willReadFrequently:!0})]},D=(a?[["Merry",175,270,880,-.05],["Christmas",455,270,950,-.05],[x,735,150,A?520:690,0]]:[["Merry Christmas",200,280,1480,-.028],[x,465,150,820,0]]).map(([Q,st,It,se,Lt])=>({t:Q,y:st,s:It,mw:se,rot:Lt})),[U,G]=C(),[z,q]=C(),O=0,K=D.reduce((Q,st)=>Q+[...st.t].length+1,0);for(let Q of D){let st=Q.s;do G.font=`${st}px ${b}`,st-=3;while(G.measureText(Q.t).width>Q.mw);let It=G.measureText(Q.t);Q.w=It.width,Q.a=O,Q.n=[...Q.t].length+1,O+=Q.n;let se=(It.actualBoundingBoxAscent-It.actualBoundingBoxDescent)/2;for(let[Lt,ae]of[[G,[0]],[q,[44,16]]])for(let De of ae)Lt.save(),Lt.font=G.font,Lt.textAlign="center",Lt.fillStyle="#fff",Lt.shadowColor="#fff",Lt.shadowBlur=De,Lt.translate(u/2,Q.y),Lt.rotate(Q.rot),Lt.lineWidth=Q.s*.022,Lt.lineJoin="round",Lt.strokeStyle="#fff",Lt.strokeText(Q.t,0,se),Lt.fillText(Q.t,0,se),Lt.restore()}let dt=D[D.length-1],mt=dt.w/2+34,Tt=s(a?210:330,u/2-40-mt);for(let[Q,st]of[[G,0],[q,26]]){Q.save(),Q.shadowColor="#fff",Q.shadowBlur=st,Q.strokeStyle=Q.fillStyle="#fff",Q.lineWidth=7,Q.lineCap="round";let It=dt.y;if(Tt>70)for(let Lt of[-1,1]){let ae=De=>u/2+Lt*(mt+Tt*De);Q.beginPath(),Q.moveTo(ae(0),It),Q.bezierCurveTo(ae(.3),It-40,ae(.55),It+36,ae(.8),It-4),Q.bezierCurveTo(ae(1),It-32,ae(1),It+30,ae(.86),It+13),Q.stroke();for(let[De,Je,an]of[[.36,-32,6],[.62,32,6]])Q.beginPath(),Q.arc(ae(De),It+Je,an,0,7),Q.fill()}let se=(Lt,ae,De)=>{Q.beginPath();for(let Je=0;Je<8;Je++){let an=-t/2+Je*t/4,Jn=Je%2?De*.26:De;Q.lineTo(Lt+n(an)*Jn,ae+e(an)*Jn)}Q.fill()};(a?[[96,120,30],[930,96,34],[905,250,18],[60,300,18]]:[[44,120,30],[1552,90,34],[1500,350,20],[110,360,22]]).forEach(Lt=>se(...Lt)),Q.restore()}let Pt=G.getImageData(0,0,u,p).data,ne=q.getImageData(0,0,u,p).data,me=new Uint8Array(u*p*4),Ae=[],Ue=new Float32Array(u*p),Qe=(Q,st)=>st<0||st>=p||Q<0||Q>=u?0:Pt[(st*u+Q)*4+3],xn=(D[D.length-2].y+dt.y*2)/3;for(let Q=4;Q<u-4;Q++)for(let st=1;st<p;st++)if(!(st>xn&&o(Q-u/2)>dt.w/2+8)&&Qe(Q,st)>128&&Qe(Q,st-1)<=128&&Qe(Q,st+10)>128&&Qe(Q,st-14)<=128){if((Qe(Q-4,st+5)>128)+(Qe(Q+4,st+5)>128)<2)continue;let se=9+3*e(Q*.23)+2.5*e(Q*.61);for(let Lt=-6;Lt<se;Lt++){let ae=st+Lt;ae>=0&&(Ue[ae*u+Q]=1)}}{let Q=new Float32Array(Ue.length);for(let st=0;st<2;st++){for(let It=2;It<p-2;It++)for(let se=2;se<u-2;se++){let Lt=0;for(let ae=-2;ae<=2;ae++)Lt+=Ue[It*u+se+ae]+Ue[(It+ae)*u+se];Q[It*u+se]=Lt/10}Ue.set(Q)}}let Zn=(()=>{let Q=a?.42:.38,st=Math.round(u*Q),It=Math.round(p*Q),se=document.createElement("canvas");se.width=st,se.height=It;let Lt=se.getContext("2d",{willReadFrequently:!0}),ae=[],De=()=>{let Ge=Lt.getImageData(0,0,st,It).data,He=new Uint8Array(st*It),en=st,wn=0,Gn=It,Sn=0;for(let $e=2;$e<It-2;$e++)for(let ln=2;ln<st-2;ln++)Ge[($e*st+ln)*4+3]>110&&(He[$e*st+ln]=1,ln<en&&(en=ln),ln>wn&&(wn=ln),$e<Gn&&(Gn=$e),$e>Sn&&(Sn=$e));if(wn<en)return;let $n=[-st,-st+1,1,st+1,st,st-1,-1,-st-1];for(let $e=!0,ln=0;$e&&ln<60;ln++){$e=!1;for(let yi of[0,1]){let to=[];for(let xr=Gn;xr<=Sn;xr++)for(let va=en;va<=wn;va++){let zs=xr*st+va;if(!He[zs])continue;let cn=$n.map(_s=>He[zs+_s]),gs=0,ya=0;for(let _s=0;_s<8;_s++)gs+=cn[_s],!cn[_s]&&cn[(_s+1)%8]&&ya++;gs<2||gs>6||ya!==1||(yi?cn[0]&&cn[2]&&cn[6]||cn[0]&&cn[4]&&cn[6]:cn[0]&&cn[2]&&cn[4]||cn[2]&&cn[4]&&cn[6])||to.push(zs)}if(to.length){$e=!0;for(let xr of to)He[xr]=0}}}let vi=new Set;for(let $e=Gn;$e<=Sn;$e++)for(let ln=en;ln<=wn;ln++)He[$e*st+ln]&&vi.add($e*st+ln);let zi=$e=>$n.reduce((ln,yi)=>ln+(vi.has($e+yi)?1:0),0),Bs=-1,Tm=1e9;for(let $e of vi){let ln=$e%st*1+($e/st|0)*.55+(zi($e)===1?0:24);ln<Tm&&(Tm=ln,Bs=$e)}let Wc=0,Xc=-1,xa=[],Am=()=>{(xa.length>4||!ae.length&&xa.length)&&ae.push(xa),xa=[]};for(;Bs>=0;){vi.delete(Bs);let $e=Bs%st,ln=Bs/st|0;xa.push([$e,ln]);let yi=-1,to=-9;for(let zs of $n){let cn=Bs+zs;if(!vi.has(cn))continue;let gs=cn%st-$e,ya=(cn/st|0)-ln,_s=Math.hypot(gs,ya),Rm=(gs*Wc+ya*Xc)/_s;Rm>to&&(to=Rm,yi=cn)}if(yi<0){Am();let zs=1e9;for(let cn of vi){if(zi(cn)===0)continue;let gs=Math.hypot(cn%st-$e,(cn/st|0)-ln)+(zi(cn)===1?0:5);gs<zs&&(zs=gs,yi=cn)}if(yi<0)break;Wc=Xc=0,Bs=yi;continue}let xr=yi%st-$e,va=(yi/st|0)-ln;Wc=Wc*.75+xr*.25,Xc=Xc*.75+va*.25,Bs=yi}Am()};for(let Ge of D){G.font=G.font.replace(/^[\d.]+px/,"10px");let He=Ge.s;do G.font=`${He}px ${b}`,He-=3;while(G.measureText(Ge.t).width>Ge.mw);let en=G.font,wn=G.measureText(Ge.t),Gn=(wn.actualBoundingBoxAscent-wn.actualBoundingBoxDescent)/2,Sn=[...Ge.t];Sn.forEach(($n,vi)=>{if($n===" ")return;let zi=-wn.width/2+G.measureText(Sn.slice(0,vi+1).join("")).width-G.measureText($n).width;Lt.clearRect(0,0,st,It),Lt.save(),Lt.scale(Q,Q),Lt.translate(u/2,Ge.y),Lt.rotate(Ge.rot),Lt.font=en,Lt.fillStyle="#fff",Lt.lineWidth=Ge.s*.022,Lt.lineJoin="round",Lt.strokeStyle="#fff",Lt.strokeText($n,zi,Gn),Lt.fillText($n,zi,Gn),Lt.restore(),De()})}Lt.clearRect(0,0,st,It),Lt.drawImage(U,0,0,st,It);{let Ge=D[D.length-1];Lt.save(),Lt.scale(Q,Q),Lt.globalCompositeOperation="destination-out";for(let He of D)Lt.save(),Lt.translate(u/2,He.y),Lt.rotate(He.rot),Lt.fillRect(-He.w/2-8,-He.s*.62,He.w+16,He.s*1.24),Lt.restore();Lt.restore()}De();let Je=[],an=0,Jn=null;for(let Ge of ae){let He=Ge.map((en,wn)=>{let Gn=0,Sn=0,$n=0;for(let vi=-3;vi<=3;vi++){let zi=Ge[wn+vi];zi&&(Gn+=zi[0],Sn+=zi[1],$n++)}return[Gn/$n,Sn/$n]});if(Jn){let en=Math.hypot(He[0][0]-Jn[0],He[0][1]-Jn[1]),wn=r(2,Math.round(en/3)),Gn=s(16,en*.22);for(let Sn=1;Sn<wn;Sn++){let $n=Sn/wn;an+=en*.42/wn,Je.push([c(Jn[0],He[0][0],$n),c(Jn[1],He[0][1],$n)-e($n*t)*Gn,an,0])}}for(let en of He)an+=1,Je.push([en[0],en[1],an,1]);Jn=He[He.length-1]}let ui=new Float32Array(st*It).fill(-1),_r=new Float32Array(st*It),Fs=[];ae.length&&Je.forEach(Ge=>{if(!Ge[3])return;let He=Math.round(Ge[1])*st+Math.round(Ge[0]);ui[He]<0&&(ui[He]=Ge[2]/an,Fs.push(He))});for(let Ge=1;Fs.length&&Ge<90;Ge++){let He=[];for(let en of Fs){let wn=en%st;for(let Gn of Ge%3?[1,-1,st,-st]:[1,-1,st,-st,st+1,st-1,-st+1,-st-1]){let Sn=en+Gn;Sn<0||Sn>=ui.length||o(Sn%st-wn)>1||ui[Sn]>=0||(ui[Sn]=ui[en],_r[Sn]=Ge,He.push(Sn))}}Fs=He}let Qr=[],Os=0;for(let Ge=0;Ge<Ql;Ge++){let He=Ge/(Ql-1)*an;for(;Os<Je.length-2&&Je[Os+1][2]<He;)Os++;let en=Je[Os],wn=Je[s(Je.length-1,Os+1)],Gn=l((He-en[2])/r(.001,wn[2]-en[2]));Qr.push([c(en[0],wn[0],Gn)/Q,c(en[1],wn[1],Gn)/Q])}return{bins:Qr,strokes:ae.length,at:(Ge,He)=>{let en=s(It-1,Math.floor(He*Q))*st+s(st-1,Math.floor(Ge*Q));return ui[en]<0?1:(ui[en]+s(_r[en]*.0055,.1))/1.1}}})(),Fn=0;for(let Q=0;Q<p;Q++){for(;Fn<D.length-1&&Q>(D[Fn].y+D[Fn+1].y)/2;)Fn++;let st=D[Fn];for(let It=0;It<u;It++){let se=(Q*u+It)*4,Lt=Zn.at(It,Q),ae=((p-1-Q)*u+It)*4;me[ae]=Pt[se+3],me[ae+1]=l(Lt)*255+.5,me[ae+2]=ne[se+3],me[ae+3]=l((Ue[Q*u+It]-.3)*3.2)*255,Pt[se+3]>150&&It%5===0&&Q%5===0&&Ae.push([Lt,(It/u-.5)*y,(.5-Q/p)*y*p/u])}}Ae.sort((Q,st)=>Q[0]-st[0]);let hi=new Er(me,u,p);hi.minFilter=hi.magFilter=Wn,hi.needsUpdate=!0;let On=new ue(new rn(y,y*p/u,40,20),new oi({transparent:!0,depthWrite:!1,blending:pl,blendSrc:ml,blendDst:Bo,uniforms:{t:{value:hi},p:{value:0},T:{value:0}},vertexShader:"varying vec2 v;uniform float T;void main(){v=uv;vec3 q=position;q.z+=.14*sin(q.x*.7+T*1.1);q.y+=.07*sin(q.x*.9-T*1.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float p,T;float n(vec2 q){return sin(q.x*31.+T*2.)*sin(q.y*27.-T*1.6)*.5+.5;}
   void main(){vec4 s=texture2D(t,v);float P=p*1.1,a=max(P-s.g,0.),vis=smoothstep(s.g,s.g+.012,P),hot=exp(-a*42.),em=exp(-a*8.)*(.82+.18*sin(T*31.+v.x*80.+v.y*50.));
   vec3 gold=mix(vec3(1.,.70,.26),vec3(1.,.92,.64),smoothstep(.2,.8,v.y*.5+n(v*1.3)*.5));vec3 c=mix(gold,vec3(1.,.50,.12),em*.6);c=mix(c,vec3(1.25,1.18,1.),hot);float cool=smoothstep(.1,.26,a);c=mix(c,vec3(.95,.975,1.),s.a*cool);float core=max(s.r*vis,s.a*vis*cool),gl=s.b*vis*(.40+.1*n(v)+em*.6+hot*1.3);
   float sh=exp(-pow((v.x+v.y*.35-fract(T/5.5)*2.2+.35)*8.,2.))*step(1.,p);c+=vec3(.5,.42,.25)*sh*s.r;gl+=sh*s.b*.35;
   gl_FragColor=vec4(c*core+vec3(1.,.54,.14)*gl*(1.-core),core*.95);}`}));On.position.set(0,gn.y,gn.z),On.renderOrder=5,E.add(On);let tn=Zn.bins.map(([Q,st])=>[(Q/u-.5)*y,(.5-st/p)*y*p/u]);return{m:On,pts:Ae,bins:tn,w:y,h:y*p/u}}let ci=new Vn,Sd=()=>({ty:cs?7.9:7.7,dz:cs?0:.6});function $0(){li=tc[cs]||(tc[cs]=J0(cs));for(let z in tc)tc[z].m.visible=!1;let a=Sd();ci.fov=P.fov,ci.aspect=P.aspect,ci.near=.1,ci.far=260,ci.updateProjectionMatrix(),ci.position.set(Zt(ce)*.92,2.5,ce+a.dz),ci.lookAt(0,a.ty,kt),ci.updateMatrixWorld();let u=(z,q)=>{let O=new H(z,q,.5).unproject(ci).sub(ci.position);return O.multiplyScalar((gn.z-ci.position.z)/O.z).add(ci.position)},p=new H(0,Et*1.04+1.05,kt).project(ci).y,y=p+.03,b=cs?1-2*r(58,innerHeight*.05)/innerHeight:.95,C=u(0,y).y,D=u(0,b).y,U=(y+b)/2,G=u(.95,U).x-u(-.95,U).x;gn.s=s((D-C)/li.h,G/li.w),gn.y=C+(D-C)*(cs?.52:.5),li.m.position.set(0,gn.y,gn.z),li.m.scale.setScalar(gn.s)}let Un=21.5,as=28.6,bd=a=>{let u=l(a*1.21)*(Ql-1),p=Math.floor(u),y=li.bins[p],b=li.bins[s(Ql-1,p+1)];return[c(y[0],b[0],u-p)*gn.s,gn.y+c(y[1],b[1],u-p)*gn.s,gn.z+.15]},ec=a=>{let u=t/2+a*t*2*5,p=.5+a*Et*.98,y=nn*(1-a*.93)+.3;return[n(u)*y,p,kt+e(u)*y]},Qo=(a,u,p,y=0)=>[c(a[0],u[0],p),c(a[1],u[1],p)+e(p*t)*y,c(a[2],u[2],p)];function ta(a){let u=ut(a),p=[Zt(u)+.45*e(a*2.3)*h(a,1.6,3),.95+.3*e(a*3.1)+c(.55,0,h(a,1.4,3)),u];if(a<0){let D=a<-2.6?Qo([.5*n(a*1.9),1.95+.35*e(a*2.6),Ye+.75],[ri[0],ri[1]+.12,Ye+.6],f(h(a,-3.3,-2.6))):[ri[0]+.13*e((a+2.6)*8.6),ri[1]+.12*n((a+2.6)*8.6),Ye+.3+.3*o(n((a+2.6)*t/.366))],U=f(h(a,-1.5,0));return Qo(D,[0,1.5,4],U)}if(a<1.4)return[.5*e(a*2.6)*(1-a/1.4)+0,1.5+.3*e(a*3.1),4+a*1.43];if(a<14)return p;let y=ec(0);if(a<14.9)return Qo(p,y,f(h(a,14,14.9)));if(a<17.1)return ec(f(h(a,14.9,17.1)));let b=gn.s,C=[1.9*b*e(a*1.5),gn.y+.75*b*e(a*3),gn.z+.15];return _e.k>0&&(C[0]=c(C[0],_e.x,_e.k),C[1]=c(C[1],_e.y,_e.k)),a<18?Qo(ec(1),C,f(h(a,17.1,18)),.7):a<Un?Qo(C,bd(0),f(h(a,Un-.6,Un)),.3):bd((a-Un)/(as-Un))}let nc=150,ic=new Float32Array(nc*3),sc=new Float32Array(nc*3),K0=Array.from({length:nc},()=>[d(),d()-.5,d()-.5,d()-.5,d()*7]),rc=he(ic,sc,.15),j0=a=>{let u=new Xn(new Hn({map:At,color:"#ffd58a",blending:Rn,transparent:!0,depthWrite:!1,fog:!1}));return u.scale.setScalar(a),E.add(u),u},oc=j0(1.7),Hr=new Xn(new Hn({map:ft,color:"#fffbe8",blending:Rn,transparent:!0,depthWrite:!1,fog:!1}));Hr.scale.setScalar(.5),E.add(Hr);let ea=340,Yp=new Float32Array(ea*3),ac=new Float32Array(ea*3),Q0=["#ffd27a","#ffb75a","#fff0c4","#ff8f6b","#a5dcc4"].map(a=>new ge(a)),lc=[];for(let a=0;a<ea;a++){let u=a/ea,p=ec(u),y=.93;Yp.set([p[0]*y,p[1],kt+(p[2]-kt)*y],a*3),lc.push([u,Q0[a%5],d()*7])}let t_=he(Yp,ac,.4),cc=460,hc=new Float32Array(cc*3),ar=new Float32Array(cc*3),e_=Array.from({length:cc},()=>[d(),d()-.5,d(),d()-.5,.9+d()*1.3]),Ed=he(hc,ar,.2),wd=v?230:420,na=new wi(new rn(.11,.11),new An({map:At,depthWrite:!1,color:"#f6f9ff",side:mn,transparent:!0,opacity:.9,fog:!1}),wd),n_=Array.from({length:wd},()=>[d()*18,d()*13,d()*22,.45+d()*.6,d()*7,.55+d()*.95]),kr=new pn;na.frustumCulled=!1,E.add(na);let uc=(a,u=.3)=>(a.traverse(p=>{p.isMesh&&(p.material=p.material.clone(),p.material.fog=!1,p.castShadow=p.receiveShadow=!1,p.material.emissive&&p.material.emissive.copy(p.material.color).multiplyScalar(u))}),a),FS=(a,u,p,y=0)=>(a.position.set(u,p,y),a),ls=new we;E.add(ls);let Td=[];{let a=new we,u=(p,y,b=0)=>{let C=V(p,y,.08);C.position.z=b,a.add(C)};u(Z([[-.1,.04],[1.5,.04],[1.74,.26],[1.68,.32],[1.45,.12],[-.1,.12]]),"#e6bd68");for(let p of[.25,1.1])u(Z([[p,.1],[p+.07,.1],[p+.07,.34],[p,.34]]),"#e6bd68");u(j(.36,.44,.16,1.1),"#b98a4e",-.1),u(j(.31,.37,.68,.98),"#cf4a42",-.03),u(j(.18,.19,.76,1.27),"#ffffff",.05),u(j(.125,.11,.79,1.4),"#f1c9a6",.08),u(Z([[.56,1.47],[.98,1.47],[.9,1.6],[.5,1.86],[.6,1.62]]),"#cf4a42",.06),u(Z([[.54,1.43],[1,1.43],[1,1.51],[.54,1.51]]),"#ffffff",.12),u(j(.075,.075,.49,1.87),"#ffffff",.12),u(Z([[-.05,.34],[.02,1],[.2,1.06],[.32,.66],[1.12,.6],[1.36,.92],[1.56,.96],[1.46,.55],[1.24,.3],[.1,.28]]),"#b5333a",.12),u(Z([[.34,.62],[1.12,.56],[1.13,.63],[.33,.7]]),"#e6bd68",.2),ls.add(uc(Ct(a),.42))}for(let a=0;a<4;a++){let u=uc(Ct(Dt()),.42),p=new we;p.add(u),p.position.set(2.7+a*1.18,.1,a%2*.4),ls.add(p),Td.push(p)}ls.add(new Tr(new Ke().setFromPoints([[1.5,.8],[2.7,1],[3.9,1.02],[5.1,1.02],[6.3,1.05]].map(a=>new H(a[0],a[1],.2))),new Xs({color:"#e6bd68",fog:!1})));{let a=new Xn(new Hn({map:ft,color:"#ff5a48",blending:Rn,transparent:!0,depthWrite:!1,fog:!1}));a.scale.setScalar(.75),a.position.set(.72,1.2,.2),Td[3].add(a)}ls.scale.setScalar(1.6);let dc=32,Ad=0,ia=0,Rd=Vo,fc=a=>{if(a<6)return-1;if(a<12)return(a-6)/6;let u=a-dc;if(u<0)return-1;let p=u%17/8.5;return p<1?p:-1},Cd=a=>[c(-36,32,a),17.3+3.1*e(a*t)+.35*e(a*24),-98],pc=130,mc=new Float32Array(pc*3),lr=new Float32Array(pc*3),i_=Array.from({length:pc},()=>[d(),d()-.5,d(),d()*7]),Pd=he(mc,lr,.85),In=new we,sa=[];E.add(In);{let a=new we,u=(p,y,b)=>{let C=V(p,y,.04);C.position.z=b,a.add(C)};u(j(.3,.42),"#f3ece0",0),u(j(.2,.28,0,-.08),"#ddd0ba",.04),u(j(.27,.22,0,.36),"#f3ece0",.05),u(Z([[-.25,.46],[-.2,.68],[-.08,.54]]),"#f3ece0",.05),u(Z([[.25,.46],[.2,.68],[.08,.54]]),"#f3ece0",.05);for(let p of[-1,1])u(j(.1,.1,p*.11,.38),"#ffffff",.09),u(j(.055,.055,p*.11,.38),"#2b2f40",.12);u(Z([[-.04,.31],[.04,.31],[0,.22]]),"#e0a03f",.13),u(Z([[-.27,-.86],[.27,-.86],[.27,-.5],[-.27,-.5]]),"#fbf3e0",.08),u(Z([[-.27,-.5],[.27,-.5],[0,-.7]]),"#e6d8ba",.12),u(j(.055,.055,0,-.69),"#b5333a",.16),In.add(uc(Ct(a),.35));for(let p of[-1,1]){let y=new Ti;y.moveTo(0,.16),y.bezierCurveTo(p*.4,.46,p*.95,.36,p*1.15,.08),y.lineTo(p*.98,.03),y.lineTo(p*.96,-.12),y.lineTo(p*.76,-.1),y.lineTo(p*.7,-.24),y.lineTo(p*.5,-.17),y.lineTo(p*.4,-.29),y.lineTo(0,-.14),y.closePath();let b=V(y,"#e4d7c1",.04),C=new we;C.add(uc(Ct(b),.35)),C.position.set(p*.2,.1,0),In.add(C),sa.push([C,p])}}let s_=a=>a>8.6&&a<12.2?[(a-8.6)/3.6,0]:null;In.traverse(a=>{a.isMesh&&(a.material=new An({color:a.material.color.clone().multiplyScalar(.92),map:_,fog:!1}))});let gc=(()=>{let a=document.createElement("canvas");a.width=256,a.height=16;let u=a.getContext("2d"),p=u.createLinearGradient(0,0,256,0);p.addColorStop(0,"#ffffff00"),p.addColorStop(.85,"#ffffffaa"),p.addColorStop(1,"#fff"),u.fillStyle=p,u.beginPath(),u.moveTo(0,8),u.lineTo(246,3),u.arc(248,8,5,-t/2,t/2),u.closePath(),u.fill();let y=new Xn(new Hn({map:new mi(a),color:"#fff3d6",blending:Rn,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));return y.scale.set(26,.95,1),at.add(y),y})(),cr=5,_c=new wi(new rn(.62,.62),new An({map:At,color:"#c4d2ec",transparent:!0,opacity:.5,depthWrite:!1}),(kn.length+1)*cr);_c.frustumCulled=!1,E.add(_c);let Ps=4.4,ra=[],Gr=new we;Gr.position.set(0,.06,kt),E.add(Gr);{let a=new we;for(let C of[Ps-.13,Ps+.13]){let D=new ue(new sl(C,.022,5,96),k("#4a4f63"));D.rotation.x=t/2,D.position.y=.05,a.add(D)}for(let C=0;C<64;C++){let D=$(.42,.03,.09,"#7a5640"),U=C/64*t*2;D.position.set(n(U)*Ps,.02,e(U)*Ps),D.rotation.y=-U,a.add(D)}Gr.add(Ct(a));let u=(C,D)=>{for(let U of D)for(let G of[-.17,.17]){let z=new ue(new ji(.085,.085,.05,12),k("#2f3542"));z.rotation.x=t/2,z.position.set(U,.09,G),z.castShadow=!0,C.add(z)}},p=(C,D,U,G,z,q,O)=>{let K=$(D,U,G,z);K.position.set(q,O,0),C.add(K)};[()=>{let C=new we;p(C,.85,.08,.34,"#2f3542",0,.16);let D=new ue(new ji(.15,.15,.5,14),k("#b5333a"));D.rotation.z=t/2,D.position.set(.15,.35,0),D.castShadow=!0,C.add(D),p(C,.3,.46,.34,"#b5333a",-.24,.42),p(C,.38,.05,.42,"#f7f9fc",-.24,.67),p(C,.17,.14,.35,"#ffd98a",-.24,.5);let U=new ue(new ji(.075,.05,.2,10),k("#e6bd68"));return U.position.set(.28,.58,0),C.add(U),u(C,[-.26,.02,.28]),C},...["#4d8683","#dba24f","#6d7fa8"].map((C,D)=>()=>{let U=new we;return p(U,.62,.08,.32,"#2f3542",0,.16),p(U,.6,.22,.34,C,0,.3),[["#c0453f","#f0d08a"],["#3f7562","#f6f1e6"],["#e8d8b8","#b5333a"]][D].forEach((G,z)=>p(U,.2,.2,.2,G,-.14+z*.27,.47)),u(U,[-.18,.18]),U})].forEach(C=>{let D=new we;D.add(Ct(C())),Gr.add(D),ra.push(D)});let b=new Xn(new Hn({map:At,color:"#ffd58a",blending:Rn,transparent:!0,depthWrite:!1,fog:!1}));b.scale.setScalar(.9),b.position.set(.5,.36,0),ra[0].add(b)}let xc=90,vc=new Float32Array(xc*3),yc=new Float32Array(xc*3),r_=Array.from({length:xc},()=>[d()*t*2,2.6+d()*4.6,.3+d()*8.2,d()*7,.05+d()*.12]),Zp=he(vc,yc,.26),Is=9,oa=46,Mc=new Float32Array(Is*oa*3),hr=new Float32Array(Is*oa*3),o_=Array.from({length:Is*oa},()=>{let a=d()*t*2,u=d()*2-1,p=Math.sqrt(1-u*u);return[n(a)*p,u,e(a)*p,.35+d()*.65]}),Id=he(Mc,hr,.13),ur=[],Sc=0,aa=-9;function bc(a,u){let p=new H(a/innerWidth*2-1,1-u/innerHeight*2,.5).unproject(P).sub(P.position).normalize(),y=7;p.y<-.02&&(y=s(y,(P.position.y-.25)/-p.y)),$t<-1&&(y=s(y,(P.position.z-Ye-.22)/-p.z)),ur[Sc++%Is]={t:$t,p:P.position.clone().addScaledVector(p,y)},aa=$t}let Vr=new pn,dr=0,Jp=(a,u)=>{a.rotation.y=u,a.position.set(-e(u)*kt,0,kt-n(u)*kt)};function a_(a){at.material.uniforms.T.value=a;let u=fc(a);if(ls.visible=u>=0,u<0&&(dr=Fe),Jp(Pd,dr),u>=0){let O=Cd(u),K=Cd(u+.01),dt=O[2]-kt;ls.position.set(O[0]*n(dr)+dt*e(dr),O[1],kt-O[0]*e(dr)+dt*n(dr)),ls.rotation.y=dr,ls.rotation.z=Math.atan2(K[1]-O[1],K[0]-O[0])*.7,Td.forEach((mt,Tt)=>{mt.position.y=.1+.13*e(a*9+Tt*1.5),mt.rotation.z=.12*e(a*9+Tt*1.5+1)})}for(let O=0;O<pc;O++){let K=i_[O],dt=O*3,mt=oe(a*.5+K[0],1)*2.6,Tt=fc(a-mt);if(Tt<0||a-mt<6){lr[dt]=lr[dt+1]=lr[dt+2]=0;continue}let Pt=Cd(Tt),ne=(1-mt/2.6)**1.6*(.5+.5*e(a*13+K[3]));mc[dt]=Pt[0]+K[2]*1.6,mc[dt+1]=Pt[1]+.5+K[1]*(.6+mt)-mt*mt*.35,mc[dt+2]=-98.2,lr[dt]=ne,lr[dt+1]=ne*.8,lr[dt+2]=ne*.45}Pd.geometry.attributes.position.needsUpdate=Pd.geometry.attributes.color.needsUpdate=!0;let p=s_(a);if(In.visible=!!p,p){let[O,K]=p,dt=P.position.z;K?In.position.set(c(8.5,-6.5,O),6.4-3.1*e(O*t)+O*1.6,c(kt-3,kt+11,O)):In.position.set(Zt(dt-9)+c(-5,4.5,O),4.3-1.1*e(O*t)+O*1.2,dt-c(17,8,O));let mt=e(a*8.5);for(let[Tt,Pt]of sa)Tt.rotation.z=Pt*(.1+.62*mt);In.position.y-=mt*.1,In.rotation.z=(K?.16:-.16)*n(O*t),In.scale.setScalar(K?1.15:.85)}let y=6.3,b=Math.floor(a/y),C=O=>oe(e((b+1)*O)*4375.5,1),D=(a-b*y-C(12.9)*3.5)/.95;if(D>0&&D<1){let O=-.42-C(3.7)*.25,K=c(-62,34,C(78.2)),dt=c(74,102,C(37.7));gc.position.set(K+n(O)*D*62,dt+e(O)*D*62,-128),gc.material.rotation=O,gc.material.opacity=e(D*t)*.95}else gc.material.opacity=0;Vr.quaternion.copy(P.quaternion);let U=(O,K,dt,mt,Tt,Pt,ne)=>{let me=oe(a*.24+ne,1);Vr.position.set(K+me*me*.55+.08*e(a+ne*9),dt+me*1.55*Pt,mt),Vr.scale.setScalar(Tt*Pt*f(h(Vr.position.distanceTo(P.position),7,13))*(.45+me*1.7)*s(1,me*7)*f(l((1-me)*2.2))),Vr.updateMatrix(),_c.setMatrixAt(O,Vr.matrix)};kn.forEach((O,K)=>{let dt=h(a,O[3]+1.1,O[3]+2)*(a>15.5||O[2]<P.position.z+1?1:0)*(O[2]>-56.5?1-Ld:1);for(let mt=0;mt<cr;mt++)U(K*cr+mt,O[0],O[1],O[2],dt,1,mt/cr+K*.37)});let G=g(h(a,16.4,17.3));Gr.visible=G>0,Gr.scale.setScalar(r(.001,G));let z=t*.95-(a-16.4)*.42-Ad;ra.forEach((O,K)=>{let dt=z+(K?.055:0)+K*.198;O.position.set(n(dt)*Ps,.05+.012*o(e(a*9+K)),e(dt)*Ps),O.rotation.y=-dt+t/2});{let O=z-.06;for(let K=0;K<cr;K++)U(kn.length*cr+K,n(O)*Ps,.85,kt+e(O)*Ps,G,.8,K/cr)}_c.instanceMatrix.needsUpdate=!0;let q=f(h(a,15.5,18));for(let O=0;O<xc;O++){let K=r_[O],dt=O*3,mt=K[0]+a*K[4];vc[dt]=n(mt)*K[1]+.4*e(a*.7+K[3]),vc[dt+1]=K[2]+.45*e(a*.5+K[3]*2),vc[dt+2]=kt+e(mt)*K[1];let Tt=q*r(0,e(a*1.4+K[3]*3))**2*.85;yc[dt]=Tt,yc[dt+1]=Tt*.8,yc[dt+2]=Tt*.36}Zp.geometry.attributes.position.needsUpdate=Zp.geometry.attributes.color.needsUpdate=!0;for(let[O,K,dt]of be)if(K==="snowman")O.rotation.z=.075*e(a*1.7+dt),O.position.y=O.userData.y+.05*o(e(a*1.7+dt));else{let mt=r(0,e(a*.9+dt*2.3))**6;O.rotation.z=-.13*mt}un.forEach((O,K)=>{let dt=oe(a-18-K*1.35,6.8)/.62,mt=a>18&&dt<1?e(dt*t):0;O.position.y=.05+mt*.34,O.rotation.z=mt*.13*(K%2?1:-1)}),Jt.forEach((O,K)=>{O.position.x=O.userData.x+2.2*e(a*.09+K*1.7)});for(let O=0;O<Is*oa;O++){let K=ur[O/oa|0],dt=o_[O],mt=O*3,Tt=K?a-K.t:9;if(Tt<0||Tt>1.5){hr[mt]=hr[mt+1]=hr[mt+2]=0;continue}let Pt=(1-Math.exp(-Tt*3.2))*1.05*dt[3],ne=(1-Tt/1.5)**1.5*(.6+.4*e(a*21+O));Mc[mt]=K.p.x+dt[0]*Pt*(K.s||1),Mc[mt+1]=K.p.y+dt[1]*Pt*(K.s||1)-Tt*Tt*.32,Mc[mt+2]=K.p.z+dt[2]*Pt,hr[mt]=ne,hr[mt+1]=ne*.78,hr[mt+2]=ne*.4}Id.geometry.attributes.position.needsUpdate=Id.geometry.attributes.color.needsUpdate=!0}if([rc,Id,pd,md].forEach(Jo),pt.owl_body&&pt.owl_wing){In.clear(),sa.length=0;let a=D=>new An({map:St(D),alphaTest:.4,side:mn,color:"#cfd6ea",fog:!1}),u=pt.owl_body,p=pt.owl_wing,y=1.15,b=1.15,C=new ue(new rn(y*u.w/u.h,y),a("owl_body"));C.position.z=.05,In.add(C);for(let D of[-1,1]){let U=new rn(b,b*p.h/p.w);U.translate(b*.46,0,0),D<0&&U.scale(-1,1,1);let G=new we;G.add(new ue(U,a("owl_wing"))),G.position.set(D*.16,.16,0),In.add(G),sa.push([G,D])}}if(pt.train){let u=.74*pt.train.w/pt.train.h,p=[[0,.292],[.292,.531],[.531,.764],[.764,1]],y=new S({map:St("train"),alphaTest:.45,side:mn,roughness:1,emissive:"#fff",emissiveMap:St("train"),emissiveIntensity:.25});ra.forEach((b,C)=>{b.clear();let[D,U]=p[C],G=new rn((U-D)*u,.74,8,1),z=G.attributes.uv,q=G.attributes.position;for(let K=0;K<z.count;K++)z.setX(K,c(U,D,z.getX(K))),q.setZ(K,q.getX(K)**2/8.8*-0);G.translate(0,.74/2+.03,0);let O=new ue(G,y);O.castShadow=!0,b.add(O)})}let ti=29,$p=new ge,Ld=0,Wr=0,Ls=0,Ds=1,fr=0,Xr=0,cs=1;function qr(a){let u=vt(a),p=ut(a),y=Math.floor(l((Ft-p)/(Ft-Gt))*fe)*6*(a<1.35?0:1);te[0].geometry.setDrawRange(0,y),te[1].geometry.setDrawRange(0,y),te.plaza.scale.setScalar(r(.001,g(h(a,12.4,13.6))));for(let Q of ot){let st=g(h(a,Q.at,Q.at+Q.dur))*(Q.g.position.z>-56.5?1-Ld:1);if(Q.g.visible=st>.001&&(a>15.5||Q.g.position.z<u+4),!!Q.g.visible)if(Q.kind==="hinge")Q.h.rotation.x=-(1-st)*t/2;else if(Q.kind==="pop")Q.h.scale.setScalar(r(.001,st));else if(Q.kind==="magic")Q.h.scale.y=r(.001,Q.g.position.z>-56.5?1-Ld:1);else{let It=.55+.45*s(1,st);Q.h.scale.set(It,r(.001,st),It)}}for(let Q of gt){let st=h(a,Q.at,Q.at+.3);Q.m.color.set("#27304a").lerp($p.set("#ffc872"),st*(st<1&&e(a*70)>.2?.55:1))}for(let Q of Kt){let st=h(a,Q.at,Q.at+.35);Q.m.color.set("#39404f").lerp($p.set("#ffe6b0"),st),Q.s.material.opacity=st*.62}for(let Q of Or)Q.m.material.opacity=f(h(a,Q.at,Q.at+.7))*.6;for(let Q of xe){Q.line.material.opacity=h(a,Q.at-.3,Q.at)*.9;for(let st=0;st<Q.n;st++){let It=h(a,Q.at+st*.03,Q.at+st*.03+.15)*(.75+.25*e(a*2.4+st*1.9)),se=(Q.o+st)*3;sn[se]=jt[se]*It,sn[se+1]=jt[se+1]*It,sn[se+2]=jt[se+2]*It}}je.geometry.attributes.color.needsUpdate=!0;for(let[Q,st]of et)Q.rotation.y=e(a*.8+st)*.6;let b=ta(a),C=h(a,J+.3,J+1.4)*(1-h(a,as+.1,as+.9)),D=1+.18*e(a*11);oc.position.set(...b),Hr.position.set(...b),oc.material.opacity=C*.95,Hr.material.opacity=C;let U=a>14?1.15:a<0?.2:c(.42,1,f(h(a,1.3,3.2)));oc.scale.setScalar(1.7*D*U),Hr.scale.setScalar(.5*D*U),rc.material.size=.15*(a>14?1.8:1);for(let Q=0;Q<nc;Q++){let st=K0[Q],It=oe(a*.9+st[0]*1.2,1.2),se=ta(a-It),Lt=1-It/1.2,ae=Q*3;ic[ae]=se[0]+st[1]*(.12+It*1.5),ic[ae+1]=se[1]+st[2]*(.12+It*1.1)-It*It*.4,ic[ae+2]=se[2]+st[3]*(.12+It*1.5);let De=Lt*Lt*C*(.42+.38*e(a*17+st[4]))*(a<0?.5:c(.35,1,h(a,1.3,2.4)));sc[ae]=De,sc[ae+1]=De*.55,sc[ae+2]=De*.13}rc.geometry.attributes.position.needsUpdate=rc.geometry.attributes.color.needsUpdate=!0;let G=f(h(a,14.9,17.1));for(let Q=0;Q<ea;Q++){let[st,It,se]=lc[Q],Lt=a-aa,ae=r(0,e(st*22-a*2.1))**3,De=l((G-st)*30)*(.42+.2*e(a*2.6+se)+.6*ae+(Lt>0&&Lt<2?1.2*Math.exp(-(((st-Lt/1.6)*9)**2)):0)),Je=Q*3;ac[Je]=It.r*De,ac[Je+1]=It.g*De,ac[Je+2]=It.b*De}t_.geometry.attributes.color.needsUpdate=!0;let z=h(a,17,17.5);Yt[0].emissiveIntensity=.15+z*.85,bn.material.opacity=z*(.7+.08*e(a*2)),bn.scale.setScalar(7+.7*e(a*1.5)+5*(1-f(h(a,17,18.2)))*z);let q=l((a-Un)/(as-Un));li.m.material.uniforms.p.value=q,li.m.material.uniforms.T.value=a,li.m.visible=a>Un;for(let Q=0;Q<cc;Q++){let st=e_[Q],It=Q*3,se=st[4],Lt=Un+st[0]*(as-Un),ae=se+1.6,De=a-Lt,Je=st[0];if(De>se&&a>as){let Os=a-as+st[2]*ae*3,Ge=Math.floor(Os/(ae*3));De=Os-Ge*ae*3,Je=oe(st[0]*7.3+Ge*.381,1)}if(De<0||De>se||a<Un){ar[It]=ar[It+1]=ar[It+2]=0;continue}let an=li.pts,Jn=an[s(an.length-1,Math.floor(Je*an.length))],ui=1-De/se,_r=a-Lt<=se,Fs=_r?bd(Je):[Jn[1]*gn.s,gn.y+Jn[2]*gn.s,gn.z+.2];hc[It]=Fs[0]+st[1]*De*(_r?1.5:.9),hc[It+1]=Fs[1]-De*De*(_r?1.15:.55)+(st[2]-.3)*De*(_r?1.6:.5),hc[It+2]=Fs[2]+.05+st[3]*De;let Qr=ui*(.6+.4*e(a*19+Q));ar[It]=Qr,ar[It+1]=Qr*.72,ar[It+2]=Qr*.32}Ed.geometry.attributes.position.needsUpdate=Ed.geometry.attributes.color.needsUpdate=!0,nr.position.set(b[0],b[1]+.25,b[2]+.3),nr.intensity=C*(a>14?14:a<0?.9:c(2.2,6,h(a,1.3,3))),Ai.position.set(Zt(u-6),2.3,u-6),Ai.intensity=9*f(h(a,3,5))*(1-.4*h(a,13,15)),Oi.position.set(Zt(u-13),2.6,u-13),Oi.intensity=10*f(h(a,3.6,6)),Oe.position.set(8.5*e(Fe)-3*n(Fe),5.2,kt+8.5*n(Fe)+3*e(Fe)),Oe.intensity=46*f(h(a,15,17)),En.position.set(3.6*e(Fe),10.8,kt+3.6*n(Fe)),En.intensity=16*z+14*q;let O=f(h(a,12.4,15.4)),K=u-9,dt=.035*e(a*4.2)*h(a,1.6,3)*(1-O),mt=c(Zt(K),0,O),Tt=c(c(2.35,2.95,h(a,1,4)),Sd().ty,O),Pt=c(K,kt,O),ne=Zt(u)*.92,me=c(1.75,2.5,O)+dt,Ae=u+Sd().dz*O,Ue=h(a,ti+1,ti+9)*e((a-ti-1)*.16)*.3*Dd,Qe=Fe=(Wr+Ue)*O,xn=ne-mt,Zn=me-Tt,Fn=Ae-Pt,hi=Math.hypot(xn,Fn)*Ds,On=Math.atan2(xn,Fn)+Qe;P.position.set(mt+e(On)*hi,r(.6,Tt+Zn*Ds+Ls*16),Pt+n(On)*hi),P.lookAt(mt,Tt-Ls*5,Pt),W=On,at.position.copy(P.position);let tn=Math.round((u-9)*2)/2;Pn.target.position.set(0,0,tn),Pn.position.set(-11,20,tn+13);for(let Q=0;Q<wd;Q++){let st=n_[Q],It=P.position.x-9*e(W),se=P.position.z-9*n(W);kr.position.set(It-9+oe(st[0]+e(a*.5+st[4])*.5-It,18),oe(st[1]-a*st[3],13)-.2,se-11+oe(st[2]-se,22)),kr.quaternion.copy(P.quaternion);let Lt=kr.position.distanceTo(P.position);kr.scale.setScalar(st[5]*l((Lt-.8)/1.6)),kr.updateMatrix(),na.setMatrixAt(Q,kr.matrix)}na.instanceMatrix.needsUpdate=!0,Jt.forEach((Q,st)=>{Q.position.x+=0,Q.rotation.z=.01*e(a*.4+st)}),a_(a),Z0(a),document.body.classList.toggle("done",a>ti)}function Kp(){let a=innerWidth,u=innerHeight;L.setSize(a,u),P.aspect=a/u,cs=a<u?1:0,P.fov=cs?l(2*Math.atan(.275/P.aspect)*180/t,52,74):54,P.updateProjectionMatrix(),$0()}addEventListener("resize",Kp),Kp();let ei=new Map,la=L.domElement,ca=0,Yr=null,jp=()=>{Ls=l(Ls,-.08,.5)},hs=!1,Ec=0,Dd=1,wc=document.createElement("div");wc.id="hint",document.body.appendChild(wc);let Qp="",l_=()=>hs&&($t<-2.65||$t>17.6&&$t<Un-.62)?$t<0?s(14,1+(-2.6-$t)*9):8:(hs&&(hs=!1),1),Nd=()=>$t>17.6&&$t<Un-.62,c_=()=>$t<-2.7&&dn>Ns-.6,Zr=(a,u)=>new H(a/innerWidth*2-1,1-u/innerHeight*2,.5).unproject(P).sub(P.position).normalize(),Jr=170,Tc=new Float32Array(Jr*3),Ac=new Float32Array(Jr*3),Rc=Jo(he(Tc,Ac,.075)),Ud=Array.from({length:Jr},()=>({a:9,l:1,p:new H,v:new H,b:0}));Rc.material.depthTest=!1,Rc.renderOrder=8;let tm=0,Cc=null;function Pc(a,u,p=2){let y=$t<-1?2.6:4.2;for(let b=0;b<p;b++){let C=Ud[tm++%Jr];C.a=0,C.l=.5+Math.random()*.8,C.p.copy(P.position).addScaledVector(Zr(a+(Math.random()-.5)*7,u+(Math.random()-.5)*7),y),C.v.set(Math.random()-.5,Math.random()*.3-.25,Math.random()-.5).multiplyScalar(.42),C.b=.6+Math.random()*.4}}function h_(a){for(let p=0;p<Jr;p++){let y=Ud[p],b=p*3;y.a+=a,y.v.y-=a*.5,y.p.addScaledVector(y.v,a);let C=l(1-y.a/y.l),D=C*C*y.b;Tc[b]=y.p.x,Tc[b+1]=y.p.y,Tc[b+2]=y.p.z,Ac[b]=D,Ac[b+1]=D*(.45+.4*C),Ac[b+2]=D*(.1+.5*C**4)}Rc.geometry.attributes.position.needsUpdate=Rc.geometry.attributes.color.needsUpdate=!0,_e.k=c(_e.k,_e.on&&Nd()?1:0,s(1,a*9)),Dd=c(Dd,ei.size?0:1,s(1,a*(ei.size?5:.4)));let u=dn<Ns-.3?"":$t<-2.9&&!hs?"Knock on the wall":$t>18.1&&$t<Un-.8&&!hs?"Your finger is a wand. Wave it!":$t>ti+3?mr:"";u!==Qp&&(Qp=u,u&&(wc.textContent=u),wc.style.opacity=u?1:0)}function OS(a,u){let p=new H,y=null,b=64;for(let D of[...un,...be.map(U=>U[0])]){if(p.copy(D.position),p.y+=.7,p.project(P),p.z>1)continue;let U=Math.hypot((p.x+1)/2*innerWidth-a,(1-p.y)/2*innerHeight-u);U<b&&(b=U,y=D)}if(!y)return!1;Cs.set(y,$t);let C=y.position.clone();for(let D=0;D<3;D++)ur[Sc++%Is]={t:$t+D*.16,p:new H(C.x+(Math.random()-.5)*.6,.8+D*.75,C.z),s:.8+D*.45};return aa=$t,!0}la.addEventListener("pointerdown",a=>{if(ei.set(a.pointerId,[a.clientX,a.clientY]),la.setPointerCapture(a.pointerId),ca=0,Ec=0,fr=Xr=0,Yr=[a.clientX,a.clientY],om(),clearTimeout(Uc),$t>ti&&ei.size===1&&a.clientY<innerHeight*.62){let u=a.clientX,p=a.clientY;Uc=setTimeout(()=>{ei.size===1&&(Nc=!0,Bi=null,dm(u,p),Ri(1568,0,.18,.6))},330)}}),la.addEventListener("pointermove",a=>{let u=a.clientX,p=a.clientY;if(dn<Ns)return;(!Cc||Math.hypot(u-Cc[0],p-Cc[1])>5)&&((ei.size||a.pointerType==="mouse")&&Pc(u,p,ei.size?3:1),Cc=[u,p]);let y=ei.get(a.pointerId);if(!y)return;let b=u-y[0],C=p-y[1];if(Ec+=Math.hypot(b,C),ei.set(a.pointerId,[u,p]),Nd()){let D=Zr(u,p),U=(gn.z-P.position.z)/D.z;_e.on=!0,_e.x=P.position.x+D.x*U,_e.y=P.position.y+D.y*U,Ec>420&&(hs=!0);return}if(!($t<ti)){if(Nc){dm(u,p);return}if(ei.size===1)Math.hypot(u-Yr[0],p-Yr[1])>9&&clearTimeout(Uc),fr=-b*.0062,Xr=C*.002,Wr+=fr,Ls+=Xr,jp();else if(ei.size===2){let[D,U]=[...ei.values()],G=Math.hypot(D[0]-U[0],D[1]-U[1]);ca&&(Ds=l(Ds*ca/G,.55,1.08)),ca=G}}});for(let a of["pointerup","pointercancel"])la.addEventListener(a,u=>{if(ei.delete(u.pointerId),clearTimeout(Uc),ca=0,_e.on=!1,a!=="pointerup"||dn<Ns-.6)return;let p=u.clientX,y=u.clientY,b=Yr&&Math.hypot(p-Yr[0],y-Yr[1])<9;if(c_()){let C=Zr(p,y),D=(Ye+.1-P.position.z)/C.z;ri[0]=l(P.position.x+C.x*D,-.8,.8),ri[1]=l(P.position.y+C.y*D,.95,2.55),Pc(p,y,16),hs=!0;for(let U of[0,.17,.34])setTimeout(()=>Us(260,90,.13,1.5,"lowpass"),U*1e3);return}if(Nd()&&(Ec>40||b)){hs=!0,Pc(p,y,14);return}if(Nc){Nc=!1,Bi=null;return}if(b){if($t>ti&&y_(p,y))return;if(bc(p,y),$t>ti&&y<innerHeight*.55){let C=ur[(Sc-1)%Is];C.s=2.1}}});la.addEventListener("wheel",a=>{$t>ti&&(Ds=l(Ds*(1+a.deltaY*8e-4),.55,1.08))},{passive:!0});let $t=J,Fd=0,ha=!1,em=[],Od=0,Ic=0,BS=[1.5,1.2,1],{TKW:nm,TKH:im,HOLE:Lc,NIGHT:u_}=window.__B;function Bd(a,u,p,y,b=0,C=.47){a.beginPath();for(let D=0;D<10;D++){let U=-Math.PI/2+b+D*Math.PI/5,G=D%2?y*C:y;a[D?"lineTo":"moveTo"](u+Math.cos(U)*G,p+Math.sin(U)*G)}a.closePath()}let us=document.getElementById("ticket"),d_=us.getContext("2d"),Ns=3.3,dn=0,sm=null;function rm(){let a=s(v?1.5:2,devicePixelRatio||1),u=innerWidth,p=innerHeight;if((us.width!==Math.round(u*a)||us.height!==Math.round(p*a))&&(us.width=Math.round(u*a),us.height=Math.round(p*a)),dn>=Ns){us.style.display="none";return}us.style.display="block";let y=d_,b=h(dn,1,1.16),C=h(dn,1.75,Ns),D=Math.exp(4.6*C*C*(1.6-.6*C)),U=s(u/nm,p/im),G=dn>1&&dn<1.5?Math.exp(-(dn-1)*9)*e((dn-1)*46):0,z=U*D*(1+.012*e(s(dn,1)*t)-.03*G),q=f(C),O=c(u/2+(Lc[0]-nm/2)*U,u*.5,q),K=c(p/2+(Lc[1]-im/2)*U,p*.6,q),dt=G*.012;if(y.setTransform(a,0,0,a,0,0),y.globalCompositeOperation="source-over",y.fillStyle=u_,y.fillRect(0,0,u,p),y.save(),y.translate(O,K),y.rotate(dt),y.scale(z,z),y.imageSmoothingQuality="high",y.drawImage(sm,-Lc[0],-Lc[1]),b>0){let mt=74*g(b),Tt=s(1,(dn-1.05)*2)*(1-.85*f(h(C,.3,.72)));if(y.globalCompositeOperation="lighter",Tt>0){for(let me=0;me<14;me++){let Ae=me*t/7+dn*.25+me%3*.12,Ue=(330+150*e(me*2.3+dn*3))*Tt,Qe=.05+.03*(me%2),xn=y.createRadialGradient(0,0,mt*.4,0,0,Ue);xn.addColorStop(0,"rgba(255,214,130,.5)"),xn.addColorStop(1,"rgba(255,190,90,0)"),y.fillStyle=xn,y.beginPath(),y.moveTo(0,0),y.lineTo(n(Ae-Qe)*Ue,e(Ae-Qe)*Ue),y.lineTo(n(Ae+Qe)*Ue,e(Ae+Qe)*Ue),y.fill()}let ne=y.createRadialGradient(0,0,mt*.3,0,0,260);ne.addColorStop(0,`rgba(255,226,160,${.75*Tt})`),ne.addColorStop(1,"rgba(255,190,90,0)"),y.fillStyle=ne,y.fillRect(-260,-260,520,520)}y.globalCompositeOperation="destination-out",Bd(y,0,0,mt,0,.56),y.fillStyle="#000",y.fill(),y.globalCompositeOperation="source-over",y.lineJoin="round",y.lineWidth=5,y.strokeStyle="#fff3cf",Bd(y,0,0,mt+2,0,.56),y.stroke();let Pt=dn-1.05;Pt>0&&Pt<1.3&&(y.save(),y.translate(90*Pt,-150*Pt+900*Pt*Pt),y.rotate(Pt*5),y.scale(1,n(Pt*7)),y.globalAlpha=1-h(Pt,.8,1.3),Bd(y,0,0,72,0,.56),y.fillStyle="#4a639c",y.fill(),y.lineWidth=5,y.strokeStyle="#f3e6c9",y.stroke(),y.restore())}y.restore()}sm=window.__B.tk,document.getElementById("again").onclick=()=>{$t=J,dn=0,hs=!1,ri[0]=0,ri[1]=1.72,Cs.clear(),ur.length=0,aa=-9,b_(),Wr=Ls=fr=Xr=0,Ds=1};let ua=null,om=()=>{try{ua=ua||new(window.AudioContext||window.webkitAudioContext),ua.state==="suspended"&&ua.resume()}catch{}return ua},ds=null;function Dc(){let a=om();if(!a)return null;if(!ds){ds=a.createGain(),ds.gain.value=.5,ds.connect(a.destination);let u=a.createDelay(1),p=a.createGain(),y=a.createGain();u.delayTime.value=.23,p.gain.value=.32,y.gain.value=.3,ds.connect(u),u.connect(p),p.connect(u),u.connect(y),y.connect(a.destination)}return a}function Ri(a,u=0,p=.5,y=1.5){let b=Dc();if(!b)return;let C=b.currentTime+u;for(let[D,U,G]of[[1,1,1],[2,.42,.6],[4.07,.2,.32],[6.8,.07,.14]]){let z=b.createOscillator(),q=b.createGain();z.frequency.value=a*D,q.gain.setValueAtTime(0,C),q.gain.linearRampToValueAtTime(p*U*.4,C+.006),q.gain.exponentialRampToValueAtTime(4e-4,C+y*G),z.connect(q),q.connect(ds),z.start(C),z.stop(C+y*G+.05)}}function Us(a,u,p,y,b="bandpass"){let C=Dc();if(!C)return;let D=C.createBufferSource(),U=C.createBuffer(1,C.sampleRate*p|0,C.sampleRate),G=U.getChannelData(0);for(let O=0;O<G.length;O++)G[O]=(Math.random()*2-1)*(1-O/G.length)**2;D.buffer=U;let z=C.createBiquadFilter(),q=C.createGain();z.type=b,z.frequency.setValueAtTime(a,C.currentTime),z.frequency.exponentialRampToValueAtTime(u,C.currentTime+p),q.gain.value=y,D.connect(z),z.connect(q),q.connect(ds),D.start()}function f_(){let a=Dc();if(a){for(let[u,p]of[[0,.28],[.38,.75]])for(let y of[466,587,740]){let b=a.createOscillator(),C=a.createGain(),D=a.currentTime+u;b.type="triangle",b.frequency.setValueAtTime(y*.96,D),b.frequency.linearRampToValueAtTime(y,D+.07),C.gain.setValueAtTime(0,D),C.gain.linearRampToValueAtTime(.09,D+.05),C.gain.setValueAtTime(.09,D+p-.1),C.gain.linearRampToValueAtTime(0,D+p),b.connect(C),C.connect(ds),b.start(D),b.stop(D+p+.02)}Us(5e3,2500,1,.05)}}let p_={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99,g:392},zd="E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4".split(" ").map(a=>[p_[a[0]],+a.slice(1)]),Hd=0,kd=["owl","tree","gift","snowman","deer","house","train","moon"],pr=new Set,m_=0,Gd=0,Vd=-99,Nc=!1,Uc=0,$r=0,da=0,mr="",g_={owl:"Tap to snowball the owl!",tree:"Snowballs make the tree sing",gift:"Hit a present and see",snowman:"The snowman throws back",deer:"The deer love a snowball",house:"Is anyone home?",train:"Give the little train a push",moon:"Can you reach the moon?"},am=document.createElement("style");am.textContent=`#won{z-index:3;position:fixed;left:0;right:0;bottom:max(16px,env(safe-area-inset-bottom));display:flex;gap:11px;justify-content:center;opacity:0;transition:opacity 1s;pointer-events:none}.done #won{opacity:1}#won i{width:17px;height:17px;background:#f3e6c955;clip-path:polygon(50% 0,61% 36%,98% 36%,68% 58%,79% 94%,50% 72%,21% 94%,32% 58%,2% 36%,39% 36%);transition:background .5s,transform .7s cubic-bezier(.2,2.2,.4,1)}#won i.y{background:#ffd36b;transform:scale(1.3)}
#note{position:fixed;left:50%;top:75%;width:min(80vw,340px);padding:20px 22px 18px;transform:translate(-50%,-30%) rotate(-3deg) scale(.2);opacity:0;pointer-events:none;text-align:center;font:clamp(25px,6.8vw,33px)/1.18 'MagicEn',cursive;color:#5e1a1c;background:radial-gradient(circle at 30% 20%,#fbf0d2,#ecd6a4);box-shadow:0 14px 40px #0009,inset 0 0 34px #a8763c66;border-radius:3px 5px 4px 6px;transition:transform .55s cubic-bezier(.2,1.5,.4,1),opacity .35s}#note.s{opacity:1;transform:translate(-50%,-50%) rotate(-2deg) scale(1)}
.ball{position:fixed;width:200px;height:200px;margin:-100px;pointer-events:none;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff,#dfe9fb 60%,#b9cbea);animation:fly .42s cubic-bezier(.5,0,1,.6) both}@keyframes fly{from{transform:translate(var(--x),var(--y)) scale(.05)}to{transform:none}}
.splat{position:fixed;width:340px;height:340px;margin:-170px;pointer-events:none;animation:drip 3.6s ease-in both}@keyframes drip{0%{transform:scale(.7);opacity:1}6%{transform:scale(1.06)}55%{transform:translateY(10px) scale(1);opacity:.95}100%{transform:translateY(120px) scale(1,1.12);opacity:0}}
#hint{text-shadow:0 0 10px #081027,0 0 22px #081027,0 1px 3px #000,0 0 14px #ffb34788!important;bottom:max(8.5vh,64px)!important}`,document.head.appendChild(am);let fa=document.createElement("div");fa.id="won",fa.innerHTML=kd.map(()=>"<i></i>").join("");let pa=document.createElement("div");pa.id="note",document.body.append(fa,pa);let Wd=["A warm mug, and nowhere to be.","May your socks always match.","One small miracle, already on its way.","Good news is coming by owl.","You are somebody\u2019s favourite person.","Snow outside, laughter inside.","Next year will be kind to you.","This one is full of hugs.","Keep a little magic for February."],__=Math.random()*Wd.length|0,lm=0;function Xd(a,u=3600){pa.textContent=a,pa.classList.add("s"),clearTimeout(lm),lm=setTimeout(()=>pa.classList.remove("s"),u)}function x_(a,u){let p="";for(let b=0;b<30;b++){let C=Math.random()*7,D=b<9?Math.random()*38:40+Math.random()*105,U=b<9?34+Math.random()*26:3+Math.random()*15*(1-D/190);p+=`<circle cx="${170+n(C)*D}" cy="${170+e(C)*D}" r="${U}"/>`}let y=document.createElement("div");y.className="splat",y.style.cssText=`left:${a}px;top:${u}px`,y.innerHTML=`<svg viewBox="0 0 340 340"><g fill="#c3d3ee" transform="translate(4 7)">${p}</g><g fill="#fbfdff">${p}</g></svg>`,document.body.appendChild(y),setTimeout(()=>y.remove(),3700)}let cm=[null,["#ff5b4d","#fff3d0","#5fd07a"],["#9fd4ff","#ffffff","#7aa8ff"],["#ff9ecb","#ffd36b","#b99cff"],["#ff6b5e","#ffb84d","#fff07a","#74e08c","#6fc3ff","#c69bff"]],qd=0,v_=lc.map(a=>a[1].clone()),fs=a=>{let u=a.clone().project(P);return[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight,u.z]},ni=(a,u,p)=>new H(a,u,p);function gr(a,u=14,p=1.2){for(let y=0;y<u;y++){let b=Ud[tm++%Jr];b.a=0,b.l=.7+Math.random()*.9,b.p.copy(a),b.v.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).multiplyScalar(p),b.b=.7+Math.random()*.3}}function Yd(){let a=[];for(let u of un)a.push(["gift",u,ni(u.position.x,u.position.y+.45,u.position.z),.62]);for(let[u,p]of be)(p==="snowman"||p==="deer")&&a.push([p,u,ni(u.position.x,u.position.y+.75,u.position.z),.85]);ra.forEach(u=>a.push(["train",u,ni(u.position.x,.45,kt+u.position.z),.6]));for(let u of Rd)a.push(["house",u,ni(u.X,u.y+u.h*.42,u.z),u.h*.4]);return a.push(["moon",rt,rt.position.clone(),9.6]),a}function hm(a,u){let p=ni(0,1,0),y=fs(ni(0,.3,kt)),b=fs(ni(0,Et*1.04,kt)),C=fs(ni(nn*n(Fe),.8,kt-nn*e(Fe))),D=P.position.distanceTo(ni(0,2,kt)),U=l((y[1]-u)/(y[1]-b[1])),G=u<y[1]&&u>b[1]-14&&o(a-y[0])<o(C[0]-y[0])*(1.02-U)+9,z=Yd().map(q=>{let O=fs(q[2]);if(O[2]>1)return null;let K=fs(q[2].clone().addScaledVector(p,q[3])),dt=r(24,o(K[1]-O[1])*1.12),mt=P.position.distanceTo(q[2]),Tt=Math.hypot(O[0]-a,O[1]-u)/dt;return Tt<1&&!(G&&mt>D-1.2)?[Tt+(q[0]==="house"?.55:q[0]==="moon"?.9:0),q]:null}).filter(Boolean).sort((q,O)=>q[0]-O[0]);return z.length?z[0][1]:G?["tree",null,ni(0,2,kt),1]:null}function um(a){if(m_=$t,$r=$t+7,mr="",!pr.has(a)&&(pr.add(a),fa.children[pr.size-1].classList.add("y"),pr.size===kd.length)){Vd=$t+2.2;let u=2.4;for(let[p,y]of zd)Ri(p,u,.42,1.6),Ri(p/2,u,.14,1.2),u+=y*.27}}function y_(a,u){return T_(a,u),!0}function M_(a,u,p){var D;let[y,b,C]=a;if(y==="tree"){let[U]=zd[Hd++%zd.length];Ri(U);let G=(q=>q)(Zr(u,p)),z=(kt+1.6-P.position.z)/(G.z||-1);if(gr(P.position.clone().addScaledVector(G,l(o(z),4,26)),12,1.5),aa=$t,Hd%7===0){qd=(qd+1)%cm.length;let q=cm[qd];lc.forEach((O,K)=>{O[1]=q?new ge(q[K%q.length]):v_[K].clone()})}}else if(y==="gift")Cs.set(b,$t),gr(C,26,2),[784,988,1175,1568].forEach((U,G)=>Ri(U,G*.07,.3)),Xd(Wd[__++%Wd.length]);else if(y==="snowman"){Cs.set(b,$t),Us(900,300,.25,.25);let U=innerWidth*(.3+Math.random()*.4),G=innerHeight*(.3+Math.random()*.3),z=document.createElement("div");z.className="ball",z.style.cssText=`left:${U}px;top:${G}px;--x:${u-U}px;--y:${p-G}px`,document.body.appendChild(z),setTimeout(()=>{z.remove(),x_(U,G),Us(1400,180,.35,.9,"lowpass")},420)}else if(y==="deer"){Cs.set(b,$t),gr(C,12,1.4);for(let U=0;U<6;U++)Ri(2093+U%2*260,U*.09,.12,.35)}else if(y==="house"){let U=((D=b.to)!=null?D:1)>.5;b.to=U?.04:1.25,Ri(659,0,.35),Ri(523,.3,.35),U&&setTimeout(()=>{b.to<.5&&(b.to=1)},5200),gr(C,6,1)}else if(y==="train")ia=5.2,f_(),gr(C,14,1.6);else if(y==="moon"){fc($t)<0&&(dc=$t);for(let U=0;U<10;U++)Ri(1760+U%3*220,U*.13,.1,.4);Ri(262,0,.5,2.4)}um(y)}let ma=1400,ga=new Float32Array(ma*3),_a=new Float32Array(ma*3),Zd=new Float32Array(ma).fill(-99),Jd=Jo(he(ga,_a,.2));Jd.renderOrder=7;let $d=0,Bi=null;function dm(a,u){let p=Bi?l(Math.round(Math.hypot(a-Bi[0],u-Bi[1])/2.2),1,30):1;for(let y=1;y<=p;y++){let b=Bi?c(Bi[0],a,y/p):a,C=Bi?c(Bi[1],u,y/p):u,D=Zr(b,C).multiplyScalar(9).add(P.position),U=$d++%ma;ga[U*3]=D.x,ga[U*3+1]=D.y,ga[U*3+2]=D.z,Zd[U]=$t}Bi=[a,u],Pc(a,u,2)}function S_(a){var p,y;for(let b of Rd){let C=(p=b.to)!=null?p:1;b.U.k=c((y=b.U.k)!=null?y:1,C,s(1,a*7))}if(ia=c(ia,0,s(1,a*.42)),Ad+=ia*a*.5,$d){for(let b=0;b<ma;b++){let C=$t-Zd[b],D=b*3,U=C<0?0:l((9-C)/2.4)*(.8+.2*e($t*9+b));C>6.6&&(ga[D+1]+=a*.18*e(b)),_a[D]=U,_a[D+1]=U*.8,_a[D+2]=U*(.42+.5*Math.exp(-C*2))}Jd.geometry.attributes.position.needsUpdate=Jd.geometry.attributes.color.needsUpdate=!0}if($t<ti)return;let u=$t-Vd;if(u>0&&u<15&&u>Gd){Gd=u+.2+Math.random()*.32;let b=innerWidth*(.1+Math.random()*.8),C=innerHeight*(.05+Math.random()*.4);for(let D of[1.5,.8])bc(b,C),ur[(Sc-1)%Is].s=D*(.8+Math.random()*.4);Math.random()<.5&&Us(220,70,.3,.35,"lowpass")}if(u>0&&u-a<=0&&(fc($t)<0&&(dc=$t),Gd=0,mr="",$r=$t+13,Xd("You found every wonder. Now make a wish.",8e3)),$t>ti+3&&$t>$r){let b=kd.filter(C=>!pr.has(C));if(mr)mr="",$r=$t+(b.length?4:60);else{let C=b.length&&da%4!==3?b[da%b.length]:null;if(mr=C?g_[C]:da%2?"Hold the sky, then write with light":"Drag to look around",da++,$r=$t+5.5,C&&C!=="tree"&&C!=="moon"){let D=Yd().filter(U=>U[0]===C).map(U=>[P.position.distanceTo(U[2]),U]).sort((U,G)=>U[0]-G[0])[0];D&&gr(D[1][2],22,1.3)}}}}function b_(){C_(),pr.clear(),[...fa.children].forEach(a=>a.classList.remove("y")),Vd=-99,dc=32,Ad=0,ia=0,Hd=0,mr="",$r=0,da=0,$d=0,Zd.fill(-99),_a.fill(0);for(let a of Rd)a.to=1}if(i.moon){rt.clear();let a=new ue(new rn(15,15),new An({map:St("moon"),transparent:!0,depthWrite:!1,fog:!1,color:"#fff8ec"}));rt.add(a);for(let[u,p,y]of[[-7,46,.5],[-6.5,27,.35]]){let b=new Xn(new Hn({map:At,color:"#ffdcaa",blending:Rn,transparent:!0,depthWrite:!1,opacity:y,fog:!1}));b.scale.setScalar(p),b.position.z=u,b.renderOrder=-2,rt.add(b)}a.renderOrder=-1,Jt.forEach((u,p)=>{let y="cloud"+p%2,b=i[y],C=p%2?2.7:3.7;u.geometry=new rn(C*(p===3?-1:1),C*b.h/b.w).translate(0,C*b.h/b.w*.4,0),u.material=new An({map:St(y),transparent:!0,depthWrite:!1,fog:!1,side:mn,color:["#a9b8e2","#b4c0e6","#8494c8","#8c9bcf","#98a8da"][p]})})}let Kd=Array.from({length:7},()=>{let a=new ue(new nl(.17,2),new An({map:_,color:"#f4f8ff",fog:!1}));return a.visible=!1,a.renderOrder=9,E.add(a),{m:a,t:9,d:1,a:new H,b:new H,up:0,cb:null}}),E_=0,Kr=260,Fc=new Float32Array(Kr*3),Oc=new Float32Array(Kr*3),jd=Array.from({length:Kr},()=>({a:9,l:1,p:new H,v:new H})),Qd=he(Fc,Oc,.2);Qd.renderOrder=9;let fm=0;function tf(a,u=26,p=2.2){for(let y=0;y<u;y++){let b=jd[fm++%Kr];b.a=0,b.l=.45+Math.random()*.6,b.p.copy(a),b.v.set(Math.random()-.5,Math.random()-.25,Math.random()-.5).normalize().multiplyScalar(p*(.25+Math.random()*.75))}}let bt={x:0,y:1.1,vx:0,vy:0,on:0,cool:0,roll:0,spin:0,tired:0,miss:0,down:0,react:null,say:0,last:0,got:0},ps=document.createElement("div");ps.id="bub",document.body.appendChild(ps);{let a=document.createElement("style");a.textContent="#bub{position:fixed;left:0;top:0;padding:7px 17px 9px;font:27px/1.1 'MagicEn',cursive;color:#4d1a1c;background:#fbf0d2;border-radius:20px 20px 20px 5px;box-shadow:0 4px 16px #0007;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}",document.head.appendChild(a)}let pm=["Too slow!","Hoo-hoo!","I saw that coming.","Nice try!","Over here!","Not today!","Read you like a book."],mm=["Phew\u2026","Wait, wait!","My poor wings\u2026"];function Bc(a,u=1300){ps.textContent=a,ps.style.opacity=1,bt.say=u/1e3}function ef(a=2,u=400,p=.22){let y=Dc();if(y)for(let b=0;b<a;b++){let C=y.currentTime+b*(a>2?.13:.26),D=y.createOscillator(),U=y.createGain();D.frequency.setValueAtTime(u*(a>2?1.35:1),C),D.frequency.exponentialRampToValueAtTime(u*.82,C+.18),U.gain.setValueAtTime(0,C),U.gain.linearRampToValueAtTime(p,C+.03),U.gain.exponentialRampToValueAtTime(.001,C+(a>2?.11:.22)),D.connect(U),U.connect(ds),D.start(C),D.stop(C+.25)}}let nf=ni(1,0,0),zc=ni(0,1,0),sf=ni(0,0,-1),rf=()=>r(6.5,P.position.distanceTo(ni(0,2.6,kt))-4.6),gm=()=>{let a=Math.tan(P.fov*t/360)*rf();return[a*P.aspect*.74,a]},of=(a,u,p=new H)=>p.copy(P.position).addScaledVector(sf,rf()).addScaledVector(nf,a).addScaledVector(zc,u),w_=(a,u)=>{let p=Math.tan(P.fov*t/360)*rf();return[(a/innerWidth*2-1)*p*P.aspect,(1-u/innerHeight*2)*p]};function T_(a,u){let p=Kd[E_++%Kd.length],[y,b]=w_(a,u),C=bt.on>.6&&!bt.down&&Math.hypot(y-bt.x-bt.vx*.25,b-bt.y-bt.vy*.25)<1.75,D=C?null:hm(a,u);if(p.a.copy(P.position).addScaledVector(sf,1.1).addScaledVector(zc,-.75).addScaledVector(nf,(a/innerWidth-.5)*.7+.18),C)of(y,b,p.b);else if(D&&D[0]!=="tree")p.b.copy(D[2]);else{let G=Zr(a,u),z=D?P.position.distanceTo(ni(0,2,kt))-1.6:G.y<-.03?s(20,(P.position.y-.1)/-G.y):15;p.b.copy(P.position).addScaledVector(G,z)}let U=P.position.distanceTo(p.b);if(p.d=U>40?.62:C?.5:l(.24+U*.02,.3,.5),p.t=0,p.up=s(1.1,U*.07),p.m.visible=!0,Us(700,1500,.16,.14),C){p.cb=()=>{let O=Math.hypot(y-bt.x,b-bt.y);!bt.down&&O<.66?A_(p.b):(tf(p.b,14,1.6),bt.miss++,O<1.9&&(bt.miss===4||bt.say<=0&&Math.random()<.75)&&(bt.miss===4&&!bt.got?Bc("One at a time? Too easy!",1900):bt.tired>.62?Bc(mm[bt.miss%mm.length]):(Bc(pm[(bt.miss*3+1)%pm.length]),Math.random()<.5&&ef(3))))};let[G,z]=gm();if(bt.cool<=0||Math.random()<.42*(1-bt.tired)){let O=bt.x-y,K=bt.y-b,dt=Math.hypot(O,K)||1;dt<.12?(O=bt.x>0?-1:1,K=.5):(O/=dt,K/=dt),o(bt.x+O*1.7)>G&&(O=-Math.sign(bt.x)*1);let mt=bt.y+K*1.2;(mt>z*.42||mt<-z*.42)&&(K=-K);let Tt=Math.hypot(O,K)||1;bt.react={w:.05+.1*bt.tired,x:O/Tt,y:K/Tt}}}else p.cb=()=>{tf(p.b,U>40?10:24,U>40?6:2.2),Us(900,200,.13,.4,"lowpass"),D?M_(D,a,u):bc(a,u)}}function A_(a){tf(a,46,3),bt.down=$t,bt.spin=0,bt.got++,Us(1400,180,.3,.9,"lowpass"),ef(1,620,.25),[784,988,1175,1568].forEach((p,y)=>Ri(p,.18+y*.08,.32)),gr(a,30,2.4),Bc(bt.got>1?"Again?!":"Oof! You got me!",1700);let u=["You hit the unhittable owl! It drops a letter: may you be hard to hit by trouble, and easy to find by joy.",'A letter falls: "Fine. You win. Hot chocolate is on me."','Another letter: "I let you have that one."'];setTimeout(()=>{bt.say=0,ps.style.opacity=0,Xd(u[s(2,bt.got-1)],6500)},1500),bt.tired=0,bt.miss=0,um("owl")}function R_(a){let u=$t>ti+.8;bt.on=c(bt.on,u?1:0,s(1,a*1.6)),P.updateMatrixWorld(),nf.setFromMatrixColumn(P.matrixWorld,0),zc.setFromMatrixColumn(P.matrixWorld,1),sf.setFromMatrixColumn(P.matrixWorld,2).negate();for(let z of Kd){if(!z.m.visible)continue;z.t+=a/z.d;let q=s(1,z.t);if(z.m.position.lerpVectors(z.a,z.b,q).addScaledVector(zc,e(q*t)*z.up),z.m.rotation.set(q*9,q*7,0),z.m.scale.setScalar(P.position.distanceTo(z.b)>40?1+q*6:1),q>=1){z.m.visible=!1;let O=z.cb;z.cb=null,O&&O()}else if(q>.12&&Math.random()<.6){let O=jd[fm++%Kr];O.a=.2,O.l=.6,O.p.copy(z.m.position),O.v.set(0,-.3,0)}}for(let z=0;z<Kr;z++){let q=jd[z],O=z*3;q.a+=a,q.v.y-=a*2.6,q.p.addScaledVector(q.v,a);let K=l(1-q.a/q.l);Fc[O]=q.p.x,Fc[O+1]=q.p.y,Fc[O+2]=q.p.z,Oc[O]=K*.85,Oc[O+1]=K*.92,Oc[O+2]=K}if(Qd.geometry.attributes.position.needsUpdate=Qd.geometry.attributes.color.needsUpdate=!0,!u){ps.style.opacity=0;return}let[p,y]=gm();if(bt.cool-=a,bt.tired=l(bt.tired-a*.035),bt.react&&(bt.react.w-=a)<=0){let z=7.4-2.2*bt.tired;bt.vx+=bt.react.x*z,bt.vy+=bt.react.y*z*.8,bt.roll+=bt.react.x*-1.5,bt.cool=.72+.35*bt.tired,bt.tired=l(bt.tired+.13),bt.react=null}bt.vx+=fr*(ei.size?26:12);let b=e($t*.55)*p*.42+e($t*1.3)*.25,C=-y*.06+.22*e($t*1.9)+.35*e($t*.37);if(bt.down){let z=$t-bt.down;bt.spin+=a*13*r(0,1-z*.55),bt.vy-=a*5.5*(z<1?1:-1.6),bt.vx*=.98,z>2.1&&(bt.down=0,bt.spin=0,ef(2))}else bt.vx+=(b-bt.x)*a*3.4,bt.vy+=(C-bt.y)*a*4.4;bt.vx*=Math.exp(-a*2.7),bt.vy*=Math.exp(-a*2.7),bt.x=l(bt.x+bt.vx*a,-p*1.02,p*1.02),bt.y=l(bt.y+bt.vy*a,-y*.5,y*.5),bt.roll=c(bt.roll,l(-bt.vx*.16,-.7,.7),s(1,a*7));let D=1-f(bt.on);In.visible=!0,of(bt.x+D*p*2.6,bt.y+D*2.5,In.position),In.quaternion.copy(P.quaternion),In.rotateZ(bt.roll+(bt.down?bt.spin:0)),In.scale.setScalar(1.28);let U=bt.down?3:9+s(12,Math.hypot(bt.vx,bt.vy)*2.4),G=e(bt.ph=(bt.ph||0)+a*U);for(let[z,q]of sa)z.rotation.set(0,0,q*(bt.down?.9+.2*G:.12+.6*G));if(bt.say>0){bt.say-=a;let z=fs(of(bt.x+.25,bt.y+.85));ps.style.transform=`translate(${l(z[0],8,innerWidth-ps.offsetWidth-8)}px,${z[1]-34}px)`,bt.say<=0&&(ps.style.opacity=0)}}function C_(){Object.assign(bt,{x:0,y:1.1,vx:0,vy:0,on:0,cool:0,tired:0,miss:0,down:0,react:null,got:0,spin:0})}E.traverse(a=>{a.userData.v0=a.visible});let _m=[],xm=[],vm=new bi;{let a=[];E.traverse(u=>{a.push([u,u.visible]),u.visible=!0}),E.updateMatrixWorld(!0),E.traverse(u=>{if(!(u.isMesh||u.isSprite||u.isPoints||u.isLine))return;let p=u.material;!Array.isArray(p)&&p.transparent&&!p.isShaderMaterial&&!u.isPoints&&_m.push(u);for(let y=u;y;y=y.parent)if(y===We||y===at)return;u.isPoints||u.isInstancedMesh&&u.frustumCulled===!1&&u.position.z===0&&!u.parent||xm.push(u)}),a.forEach(([u,p])=>{u.visible=p})}let ym=new Set(xm.filter(a=>a===na||a===Ko||a===yd||a===oc||a===Hr||a.renderOrder===9||typeof zr!="undefined"&&a===zr?!1:a.isInstancedMesh?a.geometry.type==="PlaneGeometry":(vm.setFromObject(a),vm.max.z<Ye-.3||a.isSprite&&a.parent!==E))),Mm=null;function P_(){let a=$t<-2.62;if(a!==Mm){Mm=a;for(let u of ym)u.layers.mask=a?0:1}for(let u of _m)u.layers.mask=a&&ym.has(u)||u.material.opacity<.006?0:1}let Sm=0,af=0,Hc=0,bm=!1;function jr(a){P_();let u=L.shadowMap;v&&(u.autoUpdate=!1,u.needsUpdate=a||Sm%($t>ti?4:2)===0),Sm++,L.render(E,P)}let lf=L.getContext(),I_=new Uint8Array(4),Em=()=>lf.readPixels(0,0,1,1,lf.RGBA,lf.UNSIGNED_BYTE,I_),kc=()=>new Promise(a=>{let u=0,p=()=>{u||(u=1,a())};requestAnimationFrame(p),setTimeout(p,120)}),Gc=v?[1.5,1.25,1,.8]:[2,1.5,1.2,1],ms=0,Vc=a=>{ms=a,L.setPixelRatio(s(devicePixelRatio||1,Gc[a]))};async function L_(){let a=window.__B.progress,u=performance.now(),p=new Set;a(.78),E.traverse(U=>{for(let G of[].concat(U.material||[]))for(let z of["map","normalMap","bumpMap","emissiveMap","alphaMap"])G[z]&&p.add(G[z])});let y=0;for(let U of p)L.initTexture(U),++y%3===0&&(await kc(),a(.78+.08*y/p.size));try{await Promise.race([L.compileAsync(E,P),new Promise(U=>setTimeout(U,6e3))])}catch{}a(.9);let b=[J+.5,-1.6,2,3,4,5,6,9,14,15.4,17.4,22.5,28];for(let U=0;U<b.length;U++)$t=b[U],qr($t),jr(!0),Em(),await kc(),a(.9+.08*(U+1)/b.length);let C=()=>{let U=[];for(let G=0;G<5;G++){$t=9+G*.016,qr($t);let z=performance.now();jr(G%2===0),Em(),U.push(performance.now()-z)}return U.slice(1).sort((G,z)=>G-z)[2]},D=C();for(;D>13&&ms<Gc.length-1;){Vc(ms+1),C();let U=C();if(await kc(),U>D*.88){Vc(ms-1);break}D=U}window.__perf={warm:performance.now()-u|0,cost:+D.toFixed(1),pr:Gc[ms],lite:v},Cs.clear(),ur.length=0,$t=J,qr($t),jr(!0),a(1)}function wm(a){let u=(a-Fd)/1e3,p=s(.05,u);if(Fd=a,!ha){if(em.push(u),u<.4&&dn>Ns&&(Ic++,af+=u,u>.0265&&Od++,Ic>=40)){let y=af/Ic;Hc?(y>Hc*.92&&ms&&(Vc(ms-1),bm=!0),Hc=0):Od>20&&!bm&&ms<Gc.length-1&&(Hc=y,Vc(ms+1)),Ic=Od=af=0}dn<Ns+.1&&(dn+=p,rm()),dn>1&&($t+=p*l_(p)),h_(p),S_(p),ei.size||(Wr+=fr,Ls+=Xr,jp(),fr*=.92,Xr*=.93),dn>.9&&(qr($t),R_(p),jr())}requestAnimationFrame(wm)}L_().then(async()=>{for(;performance.now()-window.__B.t0<1200;)await kc();window.__B.started=!0,document.body.classList.add("go"),requestAnimationFrame(a=>{Fd=a,wm(a)}),window.__town={fps:em,burst:bc,T:()=>$t,yaw:()=>Wr,ticket(a){ha=!0,dn=a,$t=J+r(0,a-1),qr($t),jr(!0),rm()},seek(a,u=0,p=0,y=1){return ha=!0,dn=99,us.style.display="none",$t=a,Wr=u,Ls=p,Ds=y,qr(a),jr(!0),L.info.render},perf:window.__perf,go(a){$t=a,dn=99,us.style.display="none",ha=!1},found:pr,O:bt,scr:fs,owlAt:()=>fs(In.position),tg:()=>Yd().map(a=>[a[0],...fs(a[2]).map(Math.round)]),hit:(a,u)=>(hm(a,u)||[])[0],play(){ha=!1}}})}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
