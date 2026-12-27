"use strict";(()=>{var Qh=0,tc=1,jh=2;var Yi=1,tu=2,Ls=3,Li=0,We=1,Ne=2,$i=0,Ns=1,ec=2,nc=3,ic=4,eu=5;var Ji=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,sc=204,rc=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Ta=0,Aa=1,Ra=2,_s=3,Ca=4,Ia=5,Pa=6,Da=7,oo=0,yu=1,vu=2,jn=0,ac=1,oc=2,lc=3,cc=4,hc=5,uc=6,Rr=7;var dc=300,xi=301,Ni=302,Cr=303,Ir=304,Xi=1e3,qn=1001,La=1002,ve=1003,lo=1004;var fc=1005;var nn=1006,Mu=1007;var Zi=1008;var rn=1009,pc=1010,mc=1011,Us=1012,co=1013,Bn=1014,sn=1015,On=1016,ho=1017,uo=1018,Ki=1020,gc=35902,xc=35899,_c=1021,yc=1022,kn=1023,$n=1026,ti=1027,fo=1028,po=1029,Ui=1030,mo=1031;var go=1033,Pr=33776,Dr=33777,Lr=33778,Nr=33779,xo=35840,_o=35841,yo=35842,vo=35843,Mo=36196,bo=37492,So=37496,Eo=37488,wo=37489,Ur=37490,To=37491,Ao=37808,Ro=37809,Co=37810,Io=37811,Po=37812,Do=37813,Lo=37814,No=37815,Uo=37816,Fo=37817,Bo=37818,Oo=37819,ko=37820,zo=37821,Ho=36492,Go=36494,Vo=36495,Wo=36283,Xo=36284,Fr=36285,qo=36286;var nr=2300,Na=2301,Sa=2302,Xl=2303,ql=2400,Yl=2401,$l=2402;var bu=3200;var Br=0,Su=1,_i="",Ce="srgb",ir="srgb-linear",sr="linear",ie="srgb";var Ea=7680;var Eu=519,wu=512,Tu=513,Au=514,vc=515,Ru=516,Cu=517,Mc=518,bc=519,Iu=35044;var Sc="300 es",vn=2e3,ys=2001;function rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(af.Float16Array=Float16Array);function of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=vs("canvas");return i.style.display="block",i}var xh={},Ms=null;function Ec(...i){let t="THREE."+i.shift();Ms?Ms("log",t,...i):console.log(t,...i)}function Du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Du(i);let t="THREE."+i.shift();if(Ms)Ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pt(...i){i=Du(i);let t="THREE."+i.shift();if(Ms)Ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in xh||(xh[t]=!0,Dt(...i))}function Lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nu={[Ta]:Ta,[Ra]:Pa,[Ca]:Ca,[_s]:Ia,[Aa]:Aa,[Pa]:Ra,[Da]:Da,[Ia]:_s},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,Qs=Math.PI/180,bs=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function wc(i,t){return(i%t+t)%t}function lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cf(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function hf(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function uf(i,t=1){return t-Math.abs(wc(i,t*2)-t)}function df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mf(i,t){return i+Math.random()*(t-i)}function gf(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(_h=i);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _f(i){return i*Qs}function yf(i){return i*bs}function vf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Or(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kr={DEG2RAD:Qs,RAD2DEG:bs,generateUUID:Fs,clamp:Xt,euclideanModulo:wc,mapLinear:lf,inverseLerp:cf,lerp:js,damp:hf,pingpong:uf,smoothstep:df,smootherstep:ff,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:xf,degToRad:_f,radToDeg:yf,isPowerOfTwo:vf,ceilPowerOfTwo:Mf,floorPowerOfTwo:Or,setQuaternionFromProperEuler:bf,normalize:Fu,denormalize:Uu},Dc=class Dc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dc.prototype.isVector2=!0;var Mt=Dc,Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var L=Lc,vl=new L,yh=new Mn,Nc=class Nc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],M=s[1],A=s[4],E=s[7],R=s[2],S=s[5],x=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*g+o*A+l*S,r[6]=a*m+o*E+l*x,r[1]=c*_+h*M+u*R,r[4]=c*g+h*A+u*S,r[7]=c*m+h*E+u*x,r[2]=d*_+f*M+p*R,r[5]=d*g+f*A+p*S,r[8]=d*m+f*E+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var zt=Nc,Ml=new zt,vh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:vh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:vh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var Kt=Sf();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=vs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ef=0,Ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var wf=0,Sl=new L,Ke=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=nn,a=Zi,o=kn,l=rn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Fs(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=dc;Ke.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,E=(f+1)/2,R=(m+1)/2,S=(h+d)/4,x=(u+_)/4,b=(p+g)/4;return A>E&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=x/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var he=Uc,Fa=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),bi.crossVectors(n,hn),bi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),bi.crossVectors(n,hn)),bi.normalize(),Kr.crossVectors(hn,bi),s[0]=bi.x,s[4]=Kr.x,s[8]=hn.x,s[1]=bi.y,s[5]=Kr.y,s[9]=hn.y,s[2]=bi.z,s[6]=Kr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],A=n[7],E=n[11],R=n[15],S=s[0],x=s[4],b=s[8],D=s[12],w=s[1],N=s[5],I=s[9],C=s[13],B=s[2],z=s[6],J=s[10],W=s[14],j=s[3],q=s[7],U=s[11],tt=s[15];return r[0]=a*S+o*w+l*B+c*j,r[4]=a*x+o*N+l*z+c*q,r[8]=a*b+o*I+l*J+c*U,r[12]=a*D+o*C+l*W+c*tt,r[1]=h*S+u*w+d*B+f*j,r[5]=h*x+u*N+d*z+f*q,r[9]=h*b+u*I+d*J+f*U,r[13]=h*D+u*C+d*W+f*tt,r[2]=p*S+_*w+g*B+m*j,r[6]=p*x+_*N+g*z+m*q,r[10]=p*b+_*I+g*J+m*U,r[14]=p*D+_*C+g*W+m*tt,r[3]=M*S+A*w+E*B+R*j,r[7]=M*x+A*N+E*z+R*q,r[11]=M*b+A*I+E*J+R*U,r[15]=M*D+A*C+E*W+R*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],M=l*f-c*d,A=o*f-c*u,E=o*d-l*u,R=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return e*(_*M-g*A+m*E)-n*(p*M-g*R+m*S)+s*(p*A-_*R+m*x)-r*(p*E-_*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=e*o-n*a,A=e*l-s*a,E=e*c-r*a,R=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*_-u*p,D=h*g-d*p,w=h*m-f*p,N=u*g-d*_,I=u*m-f*_,C=d*m-f*g,B=M*C-A*I+E*N+R*w-S*D+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*C-l*I+c*N)*z,t[1]=(s*I-n*C-r*N)*z,t[2]=(_*x-g*S+m*R)*z,t[3]=(d*S-u*x-f*R)*z,t[4]=(l*w-a*C-c*D)*z,t[5]=(e*C-s*w+r*D)*z,t[6]=(g*E-p*x-m*A)*z,t[7]=(h*x-d*E+f*A)*z,t[8]=(a*I-o*w+c*b)*z,t[9]=(n*w-e*I-r*b)*z,t[10]=(p*S-_*E+m*M)*z,t[11]=(u*E-h*S-f*M)*z,t[12]=(o*D-a*N-l*b)*z,t[13]=(e*N-n*D+s*b)*z,t[14]=(_*A-p*R-g*M)*z,t[15]=(h*R-u*A+d*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,M=l*c,A=l*h,E=l*u,R=n.x,S=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+E)*R,s[2]=(p-A)*R,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(d+m))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(p+A)*x,s[9]=(g-M)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===vn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ys)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===vn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ys)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ao.prototype.isMatrix4=!0;var ne=ao,is=new L,Pn=new ne,Tf=new L(0,0,0),Af=new L(1,1,1),bi=new L,Kr=new L,hn=new L,bh=new ne,Sh=new Mn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rf=0,Eh=new L,ss=new Mn,ai=new ne,Qr=new L,qs=new L,Cf=new L,If=new Mn,wh=new L(1,0,0),Th=new L(0,1,0),Ah=new L(0,0,1),Rh={type:"added"},Pf={type:"removed"},rs={type:"childadded",child:null},El={type:"childremoved",child:null},wl=!0,Tl=!0,ke=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Zn,n=new Mn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(qs,Qr,this.up):ai.lookAt(Qr,qs,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ai),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,If,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=t}};ke.DEFAULT_UP=new L(0,1,0);var ui=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=wc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Al(a,r,t+1/3),this.g=Al(a,r,t),this.b=Al(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Kt.workingToColorSpace(Je.copy(this),t),Math.round(Xt(Je.r*255,0,255))*65536+Math.round(Xt(Je.g*255,0,255))*256+Math.round(Xt(Je.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ce){Kt.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(zi),Dn.s===0&&(Dn.h=zi.h),zi.s===0&&(zi.h=Dn.h);let n=js(Dn.h,zi.h,e),s=js(Dn.s,zi.s,e),r=js(Dn.l,zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Gt;Gt.NAMES=Bu;var qi=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new L,oi=new L,Rl=new L,li=new L,as=new L,os=new L,Ch=new L,Cl=new L,Il=new L,Pl=new L,Dl=new he,Ll=new he,Nl=new he,ar=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),oi.subVectors(n,e),Rl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(oi),l=Ln.dot(Rl),c=oi.dot(oi),h=oi.dot(Rl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dl.setScalar(0),Ll.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),oi.subVectors(t,e),Ln.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),Cl.subVectors(t,n);let l=as.dot(Cl),c=os.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,s);let h=as.dot(Il),u=os.dot(Il);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);Pl.subVectors(t,r);let f=as.dot(Pl),p=os.dot(Pl);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(os,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ch.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Ch,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ys),ta.subVectors(this.max,Ys),ls.subVectors(t.a,Ys),cs.subVectors(t.b,Ys),hs.subVectors(t.c,Ys),!Ul(Lf,ls,cs,hs,ta)))return!1;Si.subVectors(cs,ls),Ei.subVectors(hs,cs),Hi.subVectors(ls,hs);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return Ul(e,ls,cs,hs,ta)?(ea.crossVectors(Si,Ei),e=[ea.x,ea.y,ea.z],Ul(e,ls,cs,hs,ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,jr=new Kn,ls=new L,cs=new L,hs=new L,Si=new L,Ei=new L,Hi=new L,Ys=new L,ta=new L,ea=new L,Gi=new L,Lf=[1,0,0,0,1,0,0,0,1];function Ul(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new L,na=new Mt,Nf=0,dn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var Ts=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uf=new Kn,$s=new L,Fl=new L,Ti=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Fl)),this.expandByPoint($s.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ff=0,yn=new ne,Bl=new ke,us=new L,un=new Kn,Js=new Kn,Wn=new L,ia=new L,sa=new L,Ie=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?As:Ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,un.min),sa.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(ia.addVectors(un.min,Js.min),sa.addVectors(un.max,Js.max),un.expandByPoint(ia),un.expandByPoint(sa)):(un.expandByPoint(Js.min),un.expandByPoint(Js.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Wn.add(us)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let h=new L,u=new L,d=new L,f=new Mt,p=new Mt,_=new Mt,g=new L,m=new L;function M(D,w,N){c[D]=c[w]=c[N]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[D].add(g),o[w].add(g),o[N].add(g),l[D].add(m),l[w].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,w=A.length;D<w;++D){let N=A[D],I=N.start,C=N.count;for(let B=I,z=Math.min(t.count,I+C);B<z;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new L,R=new L,S=new L,x=new L;function b(D){S.fromBufferAttribute(s,D),x.copy(S);let w=o[D];E.copy(w),E.sub(S.multiplyScalar(S.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),R.crossVectors(x,w);let I=R.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,I)}for(let D=0,w=n.count;D<w;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new L,Bf=new L,Of=new zt,Un=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ol.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Of.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kf=0,fi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Ns,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new L,kl=new L,ra=new L,aa=new L,or=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kl.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(kl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),l=-aa.dot(ra),c=aa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kl).addScaledVector(ra,d),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,A=n.z-a.z,E=Math.abs(l),R=Math.abs(c),S=Math.abs(h),x,b,D,w,N,I,C,B,z,J,W,j;if(E>=R&&E>=S?(D=l,I=u,z=p,j=m,l>=0?(x=c,b=h,w=d,N=f,C=_,B=g,J=M,W=A):(x=h,b=c,w=f,N=d,C=g,B=_,J=A,W=M)):R>=S?(D=c,I=d,z=_,j=M,c>=0?(x=h,b=l,w=f,N=u,C=g,B=p,J=A,W=m):(x=l,b=h,w=u,N=f,C=p,B=g,J=m,W=A)):(D=h,I=f,z=g,j=A,h>=0?(x=l,b=c,w=u,N=d,C=p,B=_,J=m,W=M):(x=c,b=l,w=d,N=u,C=_,B=p,J=M,W=m)),D===0)return null;let q=x/D,U=b/D,tt=1/D,st=w-q*I,At=N-U*I,Y=C-q*z,ot=B-U*z,yt=J-q*j,Rt=W-U*j,pt=yt*ot-Rt*Y,Nt=st*Rt-At*yt,Te=Y*At-ot*st;if(s){if(pt<0||Nt<0||Te<0)return null}else if((pt<0||Nt<0||Te<0)&&(pt>0||Nt>0||Te>0))return null;let Ut=pt+Nt+Te;if(Ut===0)return null;let le=tt*(pt*I+Nt*z+Te*j);return(Ut>0?le<0:le>0)?null:this.at(le/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ih=new ne,Vi=new or,oa=new Ti,Ph=new L,la=new L,ca=new L,ha=new L,Dh=new L,Lh=new L,Nh=new L,ua=new Mt,da=new Mt,fa=new Mt,zl=new he,pa=new he,Uh=new L,ma=new L,Qt=class extends ke{constructor(t=new Ie,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){pa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(zl.fromBufferAttribute(a[c],e),o?pa.addScaledVector(zl,u):pa.addScaledVector(zl.sub(n),u))}n.add(pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(oa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(oa,Ph)===null||Vi.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,R=A;E<R;E+=3){let S=o.getX(E),x=o.getX(E+1),b=o.getX(E+2);s=ga(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=o.getX(g),A=o.getX(g+1),E=o.getX(g+2);s=ga(this,a,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,R=A;E<R;E+=3){let S=E,x=E+1,b=E+2;s=ga(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=g,A=g+1,E=g+2;s=ga(this,a,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zf(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,la),i.getVertexAttribute("position",l,ca),i.getVertexAttribute("position",c,ha);let h=zf(i,t,e,n,la,ca,ha,Uh);if(h){let u=new L;ar.getBarycoord(Uh,la,ca,ha,u),s&&(i.getVertexAttribute("uv",o,ua),i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",c,fa),h.uv=new Mt().addScaledVector(ua,u.x).addScaledVector(da,u.y).addScaledVector(fa,u.z)),r&&(i.getVertexAttribute("uv1",o,ua),i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",c,fa),h.uv1=new Mt().addScaledVector(ua,u.x).addScaledVector(da,u.y).addScaledVector(fa,u.z)),a&&(i.getVertexAttribute("normal",o,Dh),i.getVertexAttribute("normal",l,Lh),i.getVertexAttribute("normal",c,Nh),h.normal=new L().addScaledVector(Dh,u.x).addScaledVector(Lh,u.y).addScaledVector(Nh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};ar.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var lr=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new ne,Fh=new ne,xa=[],Bh=new Kn,Hf=new ne,Zs=new Qt,Ks=new Ti,cr=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Bh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ks.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Fh.multiplyMatrices(n,ds),Zs.matrixWorld=Fh,Zs.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=r,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,fo,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new Ti,Gf=new Mt(.5,.5),_a=new L,Ai=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],M=r[12],A=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-M).normalize(),s[1].setComponents(c+a,f+h,m+p,R+M).normalize(),s[2].setComponents(c+o,f+u,m+_,R+A).normalize(),s[3].setComponents(c-o,f-u,m-_,R-A).normalize(),n)s[4].setComponents(l,d,g,E).normalize(),s[5].setComponents(c-l,f-d,m-g,R-E).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-E).normalize(),e===vn)s[5].setComponents(c+l,f+d,m+g,R+E).normalize();else if(e===ys)s[5].setComponents(l,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=Gf.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_a.x=s.normal.x>0?t.max.x:t.min.x,_a.y=s.normal.y>0?t.max.y:t.min.y,_a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new ne,Oa=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hr=class extends Ke{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Ke{constructor(t,e,n=Bn,s,r,a,o=ve,l=ve,c,h=$n,u=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends mi{constructor(t,e=Bn,n=xi,s,r,a=ve,o=ve,l,c=$n){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(_,g,m,M,A,E,R,S,x,b,D){let w=E/x,N=R/b,I=E/2,C=R/2,B=S/2,z=x+1,J=b+1,W=0,j=0,q=new L;for(let U=0;U<J;U++){let tt=U*N-C;for(let st=0;st<z;st++){let At=st*w-I;q[_]=At*M,q[g]=tt*A,q[m]=B,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[m]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(st/x),u.push(1-U/b),W+=1}}for(let U=0;U<b;U++)for(let tt=0;tt<x;tt++){let st=d+tt+z*U,At=d+tt+z*(U+1),Y=d+(tt+1)+z*(U+1),ot=d+(tt+1)+z*U;l.push(st,At,ot),l.push(At,Y,ot),j+=6}o.addGroup(f,j,D),f+=j,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class i extends Ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,_=s+1,g=new L,m=new L;for(let M=0;M<=p;M++){let A=0,E=0,R=0,S=0;if(M<=n){let D=M/n,w=D*Math.PI/2;E=-h-t*Math.cos(w),R=t*Math.sin(w),S=-t*Math.cos(w),A=D*u}else if(M<=n+r){let D=(M-n)/r;E=-h+D*e,R=t,S=0,A=u+D*d}else{let D=(M-n-r)/n,w=D*Math.PI/2;E=h+t*Math.sin(w),R=t*Math.cos(w),S=t*Math.sin(w),A=u+d+D*u}let x=Math.max(0,Math.min(1,A/f)),b=0;M===0?b=-.5/s:M===p&&(b=.5/s);for(let D=0;D<=s;D++){let w=D/s,N=w*Math.PI*2,I=Math.sin(N),C=Math.cos(N);m.x=-R*C,m.y=E,m.z=R*I,o.push(m.x,m.y,m.z),g.set(-R*C,S,R*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+b,x)}if(M>0){let D=(M-1)*_;for(let w=0;w<s;w++){let N=D+w,I=D+w+1,C=M*_+w,B=M*_+w+1;a.push(N,I,C),a.push(I,B,C)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function M(){let E=new L,R=new L,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let D=[],w=b/r,N=w*(e-t)+t;for(let I=0;I<=s;I++){let C=I/s,B=C*l+o,z=Math.sin(B),J=Math.cos(B);R.x=N*z,R.y=-w*n+g,R.z=N*J,u.push(R.x,R.y,R.z),E.set(z,x,J).normalize(),d.push(E.x,E.y,E.z),f.push(C,1-w),D.push(p++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let w=_[D][b],N=_[D+1][b],I=_[D+1][b+1],C=_[D][b+1];(t>0||D!==0)&&(h.push(w,N,C),S+=3),(e>0||D!==r-1)&&(h.push(N,I,C),S+=3)}c.addGroup(m,S,0),m+=S}function A(E){let R=p,S=new Mt,x=new L,b=0,D=E===!0?t:e,w=E===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let N=p;for(let I=0;I<=s;I++){let B=I/s*l+o,z=Math.cos(B),J=Math.sin(B);x.x=D*J,x.y=g*w,x.z=D*z,u.push(x.x,x.y,x.z),d.push(0,w,0),S.x=z*.5+.5,S.y=J*.5*w+.5,f.push(S.x,S.y),p++}for(let I=0;I<s;I++){let C=R+I,B=N+I;E===!0?h.push(B,B+1,C):h.push(B+1,B,C),b+=3}c.addGroup(m,b,E===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class i extends Ri{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ne;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kh=new L,zh=new L,Hl=new Ac,Gl=new Ac,Vl=new Ac,Cs=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zh.subVectors(s[0],s[1]).add(s[0]),c=zh);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Hl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Gl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),Vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hl.calc(l),Gl.calc(l),Vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Vf(i,t){let e=1-i;return e*e*t}function Wf(i,t){return 2*(1-i)*i*t}function Xf(i,t){return i*i*t}function tr(i,t,e,n){return Vf(i,t)+Wf(i,e)+Xf(i,n)}function qf(i,t){let e=1-i;return e*e*e*t}function Yf(i,t){let e=1-i;return 3*e*e*i*t}function $f(i,t){return 3*(1-i)*i*i*t}function Jf(i,t){return i*i*i*t}function er(i,t,e,n,s){return qf(i,t)+Yf(i,e)+$f(i,n)+Jf(i,s)}var za=class extends Sn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends Sn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y),er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Sn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Sn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Sn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends Sn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y),tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hh(o,l.x,c.x,h.x,u.x),Hh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Cs,CubicBezierCurve:za,CubicBezierCurve3:Ha,EllipseCurve:mr,LineCurve:Ga,LineCurve3:Va,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:gr,SplineCurve:Xa});var xr=class i extends Ie{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new Mt,f=new L,p=new L,_=new L,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=e;M++){let A=n+M*h*s,E=Math.sin(A),R=Math.cos(A);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*E,u.y=t[S].y,u.z=t[S].x*R,a.push(u.x,u.y,u.z),d.x=M/e,d.y=S/(t.length-1),o.push(d.x,d.y);let x=l[3*S+0]*E,b=l[3*S+1],D=l[3*S+0]*R;c.push(x,b,D)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let E=A+M*t.length,R=E,S=E+t.length,x=E+t.length+1,b=E+1;r.push(R,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Le=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let M=m*d-a;for(let A=0;A<c;A++){let E=A*u-r;p.push(E,-M,0),_.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let A=M+c*m,E=M+c*(m+1),R=M+1+c*(m+1),S=M+1+c*m;f.push(A,E,S),f.push(E,R,S)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fn=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let M=[],A=m/n,E=a+A*o,R=t*Math.cos(E),S=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let D=b/e,w=s+D*r;u.x=-S*Math.cos(w),u.y=R,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(D+x,1-A),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let A=h[m][M+1],E=h[m][M],R=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&f.push(A,E,S),(m!==n-1||l<Math.PI)&&f.push(E,R,S)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,M=(s+1)*(_-1)+g-1,A=(s+1)*(_-1)+g,E=(s+1)*_+g;l.push(m,M,E),l.push(M,A,E)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _r=class i extends Ie{constructor(t=new gr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Mt,h=new L,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),M(),m()}function g(A){h=t.getPointAt(A/e,h);let E=a.normals[A],R=a.binormals[A];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),D=-Math.cos(x);l.x=D*E.x+b*R.x,l.y=D*E.y+b*R.y,l.z=D*E.z+b*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let E=1;E<=s;E++){let R=(s+1)*(A-1)+(E-1),S=(s+1)*A+(E-1),x=(s+1)*A+E,b=(s+1)*(A-1)+E;p.push(R,S,b),p.push(S,x,b)}}function M(){for(let A=0;A<=e;A++)for(let E=0;E<=s;E++)c.x=A/e,c.y=E/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gh(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Ou={clone:Qi,merge:Qe},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yr=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ya=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,o=2*e-n;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,l=2*n-e;break;case $l:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*_+.5*p,E=f*g-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+A*a[l+R]+E*a[u+R];return r}},Za=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ka=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,M=u[m],A=u[m+1],E=t*d+p*2,R=h[E],S=h[E+1],x=ep(n,e,M,R,s);r[p]=ku(x,_,A,S,g)}return r}};function ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ep(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case Xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&of(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Na;var Ii=class extends pn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=nr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var to=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends pn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var io=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new io,Is=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,so=class extends Is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=vs("img");function l(){h(),e&&e(this);let u=ps.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),wa.remove(`image:${t}`);let d=ps.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Mr=class extends Is{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,a=new so(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ps=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},br=class extends Ps{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wl=new ne,qh=new L,Yh=new L,Sr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new L,Ma=new Mn,Xn=new L,Er=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,Ma,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ma,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(va,Ma,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ma,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new L,$h=new Mt,Jh=new Mt,Ze=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Jh),e.subVectors(Jh,$h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jl=class extends Sr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Di=class extends Ps{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wr=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends Sr{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ms=-90,gs=1,Ds=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ro=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",np=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",ip="[^"+Cc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Ic),rp=/(WCOD+)?/.source.replace("WCOD",ip),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),lp=new RegExp("^"+sp+rp+ap+op+"$"),cp=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],Kl=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Kl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Zh=new ne,Ar=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Pt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,n=[]){return Ql(t,this,n,e),n.sort(Kh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ql(t[s],this,n,e);return n.sort(Kh),n}};function Kh(i,t){return i.distance-t.distance}function Ql(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],t,e,!0)}}var Fc=class Fc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fc.prototype.isMatrix2=!0;var jl=Fc;function Pc(i,t,e,n){let s=hp(n);switch(e){case _c:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case vo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case bo:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Ur:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case rn:case pc:return{byteLength:1,components:1};case Us:case mc:case On:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Bn:case co:case sn:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:vp,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:Ep,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Bp,color_pars_fragment:Op,color_pars_vertex:kp,color_vertex:zp,common:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:cm,envmap_vertex:jp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:Em,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Bm,normal_pars_vertex:Om,normal_vertex:km,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:o0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:v0,cube_vert:M0,cube_frag:b0,depth_vert:S0,depth_frag:E0,distance_vert:w0,distance_frag:T0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:I0,meshbasic_vert:P0,meshbasic_frag:D0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:F0,meshnormal_vert:B0,meshnormal_frag:O0,meshphong_vert:k0,meshphong_frag:z0,meshphysical_vert:H0,meshphysical_frag:G0,meshtoon_vert:V0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:Y0,shadow_frag:$0,sprite_vert:J0,sprite_frag:Z0},Gr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:$i});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=nn),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Qt(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(i,t,e){return new Gr(i,{minFilter:Zi,generateMipmaps:t,type:On,colorSpace:ir,depthBuffer:e})}function ks(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:We,blending:$i,depthTest:!1,depthWrite:!1})}function Hu(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K0=256,Vu=256,Q0=512,kc=class{constructor(t){this._cubeMapGenerator=new Jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Or(6/r),16),K0),o=Math.min(2*a,Vu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zo(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Or(s),Vu),Q0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j0(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ni={basic:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Qe([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Qe([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Qe([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Qe([xt.common,xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Qe([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ni.physical={uniforms:Qe([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Yo={r:0,b:0,g:0},tg=new ne,cd=new zt;cd.set(-1,0,0,0,1,0,0,0,1);function eg(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let x=S.mapping;(x===xi||x===Ni||x===Cr||x===Ir)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new kc(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(R){let S=!1,x=_(R);x===null?A(a,o):x&&x.isColor&&(A(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new ze(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Qi(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Le(2,2),new Qn({name:"BackgroundMaterial",uniforms:Qi(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,S){R.getRGB(Yo,Rc(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:M,dispose:E}}function ng(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,I,C,B,z){let J=!1,W=u(N,B,C,I);r!==W&&(r=W,c(r.object)),J=f(N,B,C,z),J&&p(N,B,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,E(N,I,C,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,I,C,B){let z=B.wireframe===!0,J=n[I.id];J===void 0&&(J={},n[I.id]=J);let W=N.isInstancedMesh===!0?N.id:0,j=J[W];j===void 0&&(j={},J[W]=j);let q=j[C.id];q===void 0&&(q={},j[C.id]=q);let U=q[z];return U===void 0&&(U=d(l()),q[z]=U),U}function d(N){let I=[],C=[],B=[];for(let z=0;z<e;z++)I[z]=0,C[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,I,C,B){let z=r.attributes,J=I.attributes,W=0,j=C.getAttributes();for(let q in j)if(j[q].location>=0){let tt=z[q],st=J[q];if(st===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(st=N.instanceColor)),tt===void 0||tt.attribute!==st||st&&tt.data!==st.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(N,I,C,B){let z={},J=I.attributes,W=0,j=C.getAttributes();for(let q in j)if(j[q].location>=0){let tt=J[q];tt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor));let st={};st.attribute=tt,tt&&tt.data&&(st.data=tt.data),z[q]=st,W++}r.attributes=z,r.attributesNum=W,r.index=B}function _(){let N=r.newAttributes;for(let I=0,C=N.length;I<C;I++)N[I]=0}function g(N){m(N,0)}function m(N,I){let C=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;C[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),z[N]!==I&&(i.vertexAttribDivisor(N,I),z[N]=I)}function M(){let N=r.newAttributes,I=r.enabledAttributes;for(let C=0,B=I.length;C<B;C++)I[C]!==N[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function A(N,I,C,B,z,J,W){W===!0?i.vertexAttribIPointer(N,I,C,z,J):i.vertexAttribPointer(N,I,C,B,z,J)}function E(N,I,C,B){_();let z=B.attributes,J=C.getAttributes(),W=I.defaultAttributeValues;for(let j in J){let q=J[j];if(q.location>=0){let U=z[j];if(U===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(U=N.instanceColor)),U!==void 0){let tt=U.normalized,st=U.itemSize,At=t.get(U);if(At===void 0)continue;let Y=At.buffer,ot=At.type,yt=At.bytesPerElement,Rt=ot===i.INT||ot===i.UNSIGNED_INT||U.gpuType===co;if(U.isInterleavedBufferAttribute){let pt=U.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Te=U.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<q.locationSize;Ut++)m(q.location+Ut,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<q.locationSize;Ut++)g(q.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ut=0;Ut<q.locationSize;Ut++)A(q.location+Ut,st/q.locationSize,ot,tt,Nt*yt,(Te+st/q.locationSize*Ut)*yt,Rt)}else{if(U.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt,U.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pt=0;pt<q.locationSize;pt++)g(q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pt=0;pt<q.locationSize;pt++)A(q.location+pt,st/q.locationSize,ot,tt,st*yt,st/q.locationSize*pt*yt,Rt)}}else if(W!==void 0){let tt=W[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(q.location,tt);break;case 3:i.vertexAttrib3fv(q.location,tt);break;case 4:i.vertexAttrib4fv(q.location,tt);break;default:i.vertexAttrib1fv(q.location,tt)}}}}M()}function R(){D();for(let N in n){let I=n[N];for(let C in I){let B=I[C];for(let z in B){let J=B[z];for(let W in J)h(J[W].object),delete J[W];delete B[z]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let I=n[N.id];for(let C in I){let B=I[C];for(let z in B){let J=B[z];for(let W in J)h(J[W].object),delete J[W];delete B[z]}}delete n[N.id]}function x(N){for(let I in n){let C=n[I];for(let B in C){let z=C[B];if(z[N.id]===void 0)continue;let J=z[N.id];for(let W in J)h(J[W].object),delete J[W];delete z[N.id]}}}function b(N){for(let I in n){let C=n[I],B=N.isInstancedMesh===!0?N.id:0,z=C[B];if(z!==void 0){for(let J in z){let W=z[J];for(let j in W)h(W[j].object),delete W[j];delete z[J]}delete C[B],Object.keys(C).length===0&&delete n[I]}}}function D(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function ig(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==rn&&x!==sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:R,samples:S}}function rg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,A=M*4,E=m.clippingState||null;l.value=E,E=h(p,d,A,f);for(let R=0;R!==A;++R)E[R]=e[R];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,E=f;A!==_;++A,E+=4)a.copy(u[A]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Wu=256,ag=3,og=20,hd=256,ud=16,lg=3,cg=new L,hg=new Gt,Os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(hg));let g=new Ds(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wu,Or(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ni?this._setSize(t.image.length===0?Wu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zo(t,!1,!1),n=Math.log2(t)-ag;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=dg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ug(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function dg(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function fg(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function pg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Cr||f===Ir)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Gr(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Cr||f===Ir,_=f===xi||f===Ni;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Os(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Os(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Cr?d.mapping=xi:f===Ir&&(d.mapping=Ni),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function gg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=_!==null?_.count:g.count-1,A=g.count>=65535?As:Ts,E=new A(Math.ceil(M/3)*6,1),R=E.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,D=0;b<M;b+=3){let w=x[b+0],N=x[b+1],I=x[b+2];R[D++]=w,R[D++]=N,R[D++]=N,R[D++]=I,R[D++]=I,R[D++]=w}}else{m=g.version;for(let x=0,b=0;x<M;x+=3){let D=x+0,w=x+1,N=x+2;R[b++]=D,R[b++]=w,R[b++]=w,R[b++]=N,R[b++]=N,R[b++]=D}}E.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,E)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function xg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let E=o.attributes.position.count*A,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*R*4*u),x=new rr(S,E,R,u);x.type=sn,x.needsUpdate=!0;let b=A*4;for(let w=0;w<u;w++){let N=g[w],I=m[w],C=M[w],B=E*R*4*w;for(let z=0;z<N.count;z++){let J=z*b;f===!0&&(s.fromBufferAttribute(N,z),S[B+J+0]=s.x,S[B+J+1]=s.y,S[B+J+2]=s.z,S[B+J+3]=0),p===!0&&(s.fromBufferAttribute(I,z),S[B+J+4]=s.x,S[B+J+5]=s.y,S[B+J+6]=s.z,S[B+J+7]=0),_===!0&&(s.fromBufferAttribute(C,z),S[B+J+8]=s.x,S[B+J+9]=s.y,S[B+J+10]=s.z,S[B+J+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Mt(E,R)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mg={[ac]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[Rr]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function bg(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(h,u),f=new wr(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,M=null,A=[],E=!1,R=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<A.length;b++){let D=A[b];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){A=S,E=A.length>0&&A[0].isRenderPass===!0;let x=a.width,b=a.height;A.length>0&&o===null&&(o=new fn(x,b,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new fn(x,b,{type:On,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(w=>w.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new mi(x,b),r===!0&&(c.format=ti,c.type=Ki)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let w=0;w<A.length;w++){let N=A[w];N.setSize&&N.setSize(x,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===jn&&A.length===0)return!1;if(M=x,x!==null){let b=x.width,D=x.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return E===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=jn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let D=a,w=o;for(let N=0;N<A.length;N++){let I=A[N];I.enabled!==!1&&(I.render(S,w,D,b),I.needsSwap!==!1&&(D=w,w=w===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},Kt.getTransfer(p)===ie&&(u.defines.SRGB_TRANSFER="");let N=Mg[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(M),S.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dd=new Ke,fd=new mi(1,1),pd=new ur(1),md=new rr,gd=new Ba,xd=new hr,Xu=[],qu=[],Yu=new Float32Array(16),$u=new Float32Array(9),Ju=new Float32Array(4);function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Fe(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Fe(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),Fe(e,n)}}function Ig(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function jo(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(fd):r=dd,e.setTexture2D(t||r,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(pd):r=xd,e.setTextureCube(t||r,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function Gg(i){switch(i){case 5126:return Sg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Wg(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xg(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function qg(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Yg(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function tx(i,t){i.uniform1uiv(this.addr,t)}function ex(i,t){i.uniform2uiv(this.addr,t)}function nx(i,t){i.uniform3uiv(this.addr,t)}function ix(i,t){i.uniform4uiv(this.addr,t)}function sx(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jo(fd):a=dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gd,r[a])}function ax(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jo(pd):a=xd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||md,r[a])}function lx(i){switch(i){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Zu(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),a=Bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(e,c===void 0?new zc(o,i,t):new Hc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Gc(o),Zu(e,u)),e=u}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hx=37297,ux=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qu=new zt;function fx(i){Kt._getMatrix(Qu,Kt.workingColorSpace,i);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ju(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(t),o)}else return r}function px(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[ac]:"Linear",[oc]:"Reinhard",[lc]:"Cineon",[cc]:"ACESFilmic",[uc]:"AgX",[Rr]:"Neutral",[hc]:"Custom"};function gx(i,t){let e=mx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new L;function xx(){Kt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Hr(i){return i!==""}function td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(Mx,bx)}function bx(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vc(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(Sx,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wx={[Yi]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Tx(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[Ni]:"ENVMAP_MODE_REFRACTION"};function Rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[oo]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[i.combine]||"ENVMAP_BLENDING_NONE"}function Px(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rx(e),u=Ix(e),d=_x(e),f=yx(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Hr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Hr).join(`
`),g.length>0&&(g+=`
`)):(_=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==jn?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Vc(a),a=td(a,e),a=ed(a,e),o=Vc(o),o=td(o,e),o=ed(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+_+a,A=m+g+o,E=Ku(s,s.VERTEX_SHADER,M),R=Ku(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(E)||"",C=s.getShaderInfoLog(R)||"",B=N.trim(),z=I.trim(),J=C.trim(),W=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,R);else{let q=ju(s,E,"vertex"),U=ju(s,R,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+q+`
`+U)}else B!==""?Dt("WebGLProgram: Program Info Log:",B):(z===""||J==="")&&(j=!1);j&&(w.diagnostics={runnable:W,programLog:B,vertexShader:{log:z,prefix:_},fragmentShader:{log:J,prefix:g}})}s.deleteShader(E),s.deleteShader(R),x=new Bs(s,p),b=vx(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,hx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=R,this}var Dx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xc(t),e.set(t,n)),n}},Xc=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Lx(i){return i===Ui||i===Ur||i===Fr}function Nx(i,t,e,n,s,r){let a=new Es,o=new Wc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,D,w,N,I){let C=w.fog,B=N.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||z,J),j=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let U=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=U!==void 0?U.length:0,st=0;B.morphAttributes.position!==void 0&&(st=1),B.morphAttributes.normal!==void 0&&(st=2),B.morphAttributes.color!==void 0&&(st=3);let At,Y,ot,yt;if(j){let gt=ni[j];At=gt.vertexShader,Y=gt.fragmentShader}else{At=x.vertexShader,Y=x.fragmentShader;let gt=o.getVertexShaderStage(x),Wt=o.getFragmentShaderStage(x);o.update(x,gt,Wt),ot=gt.id,yt=Wt.id}let Rt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,Ut=!!x.map,le=!!x.matcap,ge=!!W,Jt=ge&&W.isPMREMTexture===!0,Ge=!!x.aoMap,Me=!!x.lightMap,mn=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Rn=!!x.displacementMap,Ve=!!x.emissiveMap,cn=!!x.metalnessMap,gn=!!x.roughnessMap,xn=x.anisotropy>0,O=x.clearcoat>0,_n=x.diffuseRoughness>0,_e=x.dispersion>0,ye=x.retroreflectivity>0,ct=x.iridescence>0,Pe=x.sheen>0,Ft=x.transmission>0,Ht=xn&&!!x.anisotropyMap,T=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,et=_n&&!!x.diffuseRoughnessMap,Q=ct&&!!x.iridescenceMap,at=ct&&!!x.iridescenceThicknessMap,ht=Pe&&!!x.sheenColorMap,Z=Pe&&!!x.sheenRoughnessMap,K=!!x.specularMap,lt=!!x.specularColorMap,bt=!!x.specularIntensityMap,P=Ft&&!!x.transmissionMap,$=Ft&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,ft=x.alphaTest>0,mt=!!x.alphaHash,Bt=!!x.extensions,it=jn;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Jt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Tt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:Y,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:le,envMap:ge,envMapMode:ge&&W.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Vt.length-1:null,envMapSize:Jt?Vt[0].width:null,aoMap:Ge,lightMap:Me,bumpMap:mn,normalMap:xe,displacementMap:Rn,emissiveMap:Ve,normalMapObjectSpace:xe&&x.normalMapType===Su,normalMapTangentSpace:xe&&x.normalMapType===Br,packedNormalMap:xe&&x.normalMapType===Br&&Lx(x.normalMap.format),metalnessMap:cn,roughnessMap:gn,anisotropy:xn,anisotropyMap:Ht,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:_n,diffuseRoughnessMap:et,dispersion:_e,retroreflection:ye,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Pe,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:K,specularColorMap:lt,specularIntensityMap:bt,transmission:Ft,transmissionMap:P,thicknessMap:$,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:mt,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:Ge&&f(x.aoMap.channel),lightMapUv:Me&&f(x.lightMap.channel),bumpMapUv:mn&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:Rn&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:cn&&f(x.metalnessMap.channel),roughnessMapUv:gn&&f(x.roughnessMap.channel),anisotropyMapUv:Ht&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:lt&&f(x.specularColorMap.channel),specularIntensityMapUv:bt&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xe||xn),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ut||rt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:st,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ne,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=d[x.type],D;if(b){let w=ni[b];D=Ou.clone(w.uniforms)}else D=x.uniforms;return D}function A(x,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Px(i,b,x,s),c.push(D),h.set(b,D)),D}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:S}}function Ux(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=m),t++,M}function l(d,f,p,_,g,m,M){M.reversedDepth===!0&&(g=-g);let A=o(d,f,p,_,g,m);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,f,p,_,g,m){let M=o(d,f,p,_,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||Fx),n.length>1&&n.sort(f||sd),s.length>1&&s.sort(f||sd)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rd,i.set(n,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function Hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gx(i){let t=new Ox,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,M=0,A=0,E=0,R=0,S=0,x=0,b=0,D=0;c.sort(Hx);for(let N=0,I=c.length;N<I;N++){let C=c[N],B=C.color,z=C.intensity,J=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ui?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(C.isSunLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,U=e.get(C);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=W;let tt=q.getViewportCount();for(let st=0;st<tt;st++)n.sunShadowMatrix[_+st]=q.getMatrix(st),n.sunShadowCascade[_+st]=q._cascadeData[st];_+=tt,p++}n.sun[f]=j,f++}else if(C.isDirectionalLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,U=e.get(C);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=C.shadow.matrix,R++}n.directional[g]=j,g++}else if(C.isSpotLight){let j=t.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(B).multiplyScalar(z),j.distance=J,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,n.spot[M]=j;let q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,q.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[M]=q.matrix,C.castShadow){let U=e.get(C);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.spotShadow[M]=U,n.spotShadowMap[M]=W,x++}M++}else if(C.isRectAreaLight){let j=t.get(C);j.color.copy(B).multiplyScalar(z),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=j,A++}else if(C.isPointLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){let q=C.shadow,U=e.get(C);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,U.shadowCameraNear=q.camera.near,U.shadowCameraFar=q.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=j,m++}else if(C.isHemisphereLight){let j=t.get(C);j.skyColor.copy(C.color).multiplyScalar(z),j.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[E]=j,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==A||w.hemiLength!==E||w.numSunShadows!==p||w.numDirectionalShadows!==R||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=m,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,w.sunLength=f,w.directionalLength=g,w.pointLength=m,w.spotLength=M,w.rectAreaLength=A,w.hemiLength=E,w.numSunShadows=p,w.numDirectionalShadows=R,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=b,n.version=zx++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let E=c[M];if(E.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(E.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ad(i){let t=new Gx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ad(i),t.set(s,[o])):r>=a.length?(o=new ad(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,qx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Yx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],od=new ne,zr=new L,Oc=new L;function $x(i,t,e){let n=new Ai,s=new Mt,r=new Mt,a=new he,o=new Ya,l=new $a,c={},h=e.maxTextureSize,u={[Li]:We,[We]:Li,[Ne]:Ne},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===tu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let D=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending($i),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=S.length;B<z;B++){let J=S[B],W=J.shadow;if(W===void 0){Dt("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ls){if(J.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new fn(s.x,s.y,{format:Ui,type:On,minFilter:nn,magFilter:nn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new mi(s.x,s.y,sn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=$n,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ve,W.map.depthTexture.magFilter=ve}else J.isPointLight?(W.map=new Gr(s.x),W.map.depthTexture=new ur(s.x,Bn)):(W.map=new fn(s.x,s.y),W.map.depthTexture=new mi(s.x,s.y,Bn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=$n,this.type===Yi?(W.map.depthTexture.compareFunction=q?Mc:vc,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ve,W.map.depthTexture.magFilter=ve);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let U=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,b);let tt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let st=0;st<U;st++){let At=W.getCamera(st);if(J.isPointLight){let Y=W.camera,ot=W.matrix,yt=J.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),zr.setFromMatrixPosition(J.matrixWorld),Y.position.copy(zr),Oc.copy(Y.position),Oc.add(qx[st]),Y.up.copy(Yx[st]),Y.lookAt(Oc),Y.updateMatrixWorld(),ot.makeTranslation(-zr.x,-zr.y,-zr.z),od.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W._frustum.setFromProjectionMatrix(od,Y.coordinateSystem,Y.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,st),i.clear();else{st===0&&(i.setRenderTarget(W.map),i.clear());let Y=W.getViewport(st);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}n=W.getFrustum(st),E(x,b,At,J,tt,this.type)}W.isPointLightShadow!==!0&&this.type===Ls&&M(W,b),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,w,N)};function M(S,x){let b=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:Ui,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function A(S,x,b,D){let w=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)w=N;else if(w=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=w.uuid,C=x.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let z=B[C];z===void 0&&(z=w.clone(),B[C]=z,x.addEventListener("dispose",R)),w=z}if(w.visible=x.visible,w.wireframe=x.wireframe,D===Ls?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=b}return w}function E(S,x,b,D,w,N){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=t.update(S),z=S.material;if(Array.isArray(z)){let J=B.groups;for(let W=0,j=J.length;W<j;W++){let q=J[W],U=z[q.materialIndex];if(U&&U.visible){let tt=A(S,U,D,N);S.onBeforeShadow(i,S,x,b,B,tt,q),i.renderBufferDirect(b,null,B,tt,S,q),S.onAfterShadow(i,S,x,b,B,tt,q)}}}else if(z.visible){let J=A(S,z,D,N);S.onBeforeShadow(i,S,x,b,B,J,null),i.renderBufferDirect(b,null,B,J,S,null),S.onAfterShadow(i,S,x,b,B,J,null)}}let C=S.children;for(let B=0,z=C.length;B<z;B++)E(C[B],x,b,D,w,N)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let D=c[b],w=S.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function Jx(i,t){function e(){let P=!1,$=new he,nt=null,rt=new he(0,0,0,0);return{setMask:function(ft){nt!==ft&&!P&&(i.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){P=ft},setClear:function(ft,mt,Bt,it,Vt){Vt===!0&&(ft*=it,mt*=it,Bt*=it),$.set(ft,mt,Bt,it),rt.equals($)===!1&&(i.clearColor(ft,mt,Bt,it),rt.copy($))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,nt=null,rt=null,ft=null;return{setReversed:function(mt){if($!==mt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),$=mt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(mt){mt?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!P&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if($&&(mt=Nu[mt]),rt!==mt){switch(mt){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){P=mt},setClear:function(mt){ft!==mt&&(ft=mt,$&&(mt=1-mt),i.clearDepth(mt))},reset:function(){P=!1,nt=null,rt=null,ft=null,$=!1}}}function s(){let P=!1,$=null,nt=null,rt=null,ft=null,mt=null,Bt=null,it=null,Vt=null;return{setTest:function(Tt){P||(Tt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!P&&(i.stencilMask(Tt),$=Tt)},setFunc:function(Tt,gt,Wt){(nt!==Tt||rt!==gt||ft!==Wt)&&(i.stencilFunc(Tt,gt,Wt),nt=Tt,rt=gt,ft=Wt)},setOp:function(Tt,gt,Wt){(mt!==Tt||Bt!==gt||it!==Wt)&&(i.stencilOp(Tt,gt,Wt),mt=Tt,Bt=gt,it=Wt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){Vt!==Tt&&(i.clearStencil(Tt),Vt=Tt)},reset:function(){P=!1,$=null,nt=null,rt=null,ft=null,mt=null,Bt=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,A=null,E=null,R=null,S=null,x=null,b=new Gt(0,0,0),D=0,w=!1,N=null,I=null,C=null,B=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=j>=2);let U=null,tt={},st=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Y=new he().fromArray(st),ot=new he().fromArray(At);function yt(P,$,nt,rt){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(P,mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<nt;Bt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D($+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let Rt={};Rt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(_s),xe(!1),Rn(tc),pt(i.CULL_FACE),Me($i);function pt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Nt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Te(P,$){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[P]===$?!1:(i.bindFramebuffer(P,$),d[P]=$,!0)}function Ut(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function le(P,$){let nt=p,rt=!1;if(P){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let ft=P.textures;if(nt.length!==ft.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Bt=ft.length;mt<Bt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=ft.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ge(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Jt={[Ji]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};Jt[su]=i.MIN,Jt[ru]=i.MAX;let Ge={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(P,$,nt,rt,ft,mt,Bt,it,Vt,Tt){if(P===$i){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),P!==eu){if(P!==m||Tt!==w){if((M!==Ji||R!==Ji)&&(i.blendEquation(i.FUNC_ADD),M=Ji,R=Ji),Tt)switch(P){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",P);break}A=null,E=null,S=null,x=null,b.set(0,0,0),D=0,m=P,w=Tt}return}ft=ft||$,mt=mt||nt,Bt=Bt||rt,($!==M||ft!==R)&&(i.blendEquationSeparate(Jt[$],Jt[ft]),M=$,R=ft),(nt!==A||rt!==E||mt!==S||Bt!==x)&&(i.blendFuncSeparate(Ge[nt],Ge[rt],Ge[mt],Ge[Bt]),A=nt,E=rt,S=mt,x=Bt),(it.equals(b)===!1||Vt!==D)&&(i.blendColor(it.r,it.g,it.b,Vt),b.copy(it),D=Vt),m=P,w=!1}function mn(P,$){P.side===Ne?Nt(i.CULL_FACE):pt(i.CULL_FACE);let nt=P.side===We;$&&(nt=!nt),xe(nt),P.blending===Ns&&P.transparent===!1?Me($i):Me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),cn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function Rn(P){P!==Qh?(pt(i.CULL_FACE),P!==I&&(P===tc?i.cullFace(i.BACK):P===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),I=P}function Ve(P){P!==C&&(W&&i.lineWidth(P),C=P)}function cn(P,$,nt){P?(pt(i.POLYGON_OFFSET_FILL),(B!==$||z!==nt)&&(B=$,z=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Nt(i.POLYGON_OFFSET_FILL)}function gn(P){P?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function xn(P){P===void 0&&(P=i.TEXTURE0+J-1),U!==P&&(i.activeTexture(P),U=P)}function O(P,$,nt){nt===void 0&&(U===null?nt=i.TEXTURE0+J-1:nt=U);let rt=tt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},tt[nt]=rt),(rt.type!==P||rt.texture!==$)&&(U!==nt&&(i.activeTexture(nt),U=nt),i.bindTexture(P,$||Rt[P]),rt.type=P,rt.texture=$)}function _n(){let P=tt[U];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function H(){try{i.texImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Q(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function at(P,$){u[P]!==$&&(i.pixelStorei(P,$),u[P]=$)}function ht(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function Z(P){ot.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function K(P,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(P);rt===void 0&&(rt=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,rt,rt),nt.set(P,rt))}function lt(P,$,nt){let ft=c.get($).get(P);l[ft]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,tt={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,A=null,E=null,R=null,S=null,x=null,b=new Gt(0,0,0),D=0,w=!1,N=null,I=null,C=null,B=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:Te,getBoundFramebuffer:Ut,drawBuffers:le,useProgram:ge,setBlending:Me,setMaterial:mn,setFlipSided:xe,setCullFace:Rn,setLineWidth:Ve,setPolygonOffset:cn,setScissorTest:gn,activeTexture:xn,bindTexture:O,unbindTexture:_n,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:H,texImage3D:et,pixelStorei:at,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:T,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Pe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:ht,viewport:Z,reset:bt}}function Zx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return g?new OffscreenCanvas(T,y):vs("canvas")}function M(T,y,H){let et=1,Q=Ht(T);if((Q.width>H||Q.height>H)&&(et=H/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);d===void 0&&(d=m(at,ht));let Z=y?m(at,ht):d;return Z.width=at,Z.height=ht,Z.getContext("2d").drawImage(T,0,0,at,ht),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ht+")."),Z}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function A(T){return T.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,y,H,et,Q,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),H===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),H===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),H===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){let K=at?sr:Kt.getTransfer(Q);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=K===ie?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),H===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(T,y){let H;return T?y===null||y===Bn||y===Ki?H=i.DEPTH24_STENCIL8:y===sn?H=i.DEPTH32F_STENCIL8:y===Us&&(H=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===Ki?H=i.DEPTH_COMPONENT24:y===sn?H=i.DEPTH_COMPONENT32F:y===Us&&(H=i.DEPTH_COMPONENT16),H}function b(T,y){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==ve&&T.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function D(T){let y=new WeakRef(T);n.get(T).__ref=y,p.add(y),_.register(T,y,y)}function w(T){let y=n.get(T).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function N(T){C(T.target)}function I(T){B(T.target)}function C(T){T.removeEventListener("dispose",N),w(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function B(T){T.removeEventListener("dispose",I),w(T),j(T)}function z(){for(let T of p){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):C(y))}p.clear(),u.clear()}function J(T){let y=n.get(T);if(y.__webglInit===void 0)return;let H=T.source,et=f.get(H);if(et){let Q=et[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(T),Object.keys(et).length===0&&f.delete(H)}n.remove(T)}function W(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let H=T.source,et=f.get(H);delete et[y.__cacheKey],a.memory.textures--}function j(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&C(H),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=T.textures;for(let Q=0,at=et.length;Q<at;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(T)}let q=0;function U(){q=0}function tt(){return q}function st(T){q=T}function At(){let T=q;return T>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,T}function Y(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function ot(T,y){let H=n.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let et=T.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(H,T,y);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function yt(T,y){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Me(H,T,y);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function Rt(T,y){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Me(H,T,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function pt(T,y){let H=n.get(T);if(T.version>0&&H.__version!==T.version){mn(H,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let Nt={[Xi]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Te={[ve]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Mu]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Ut={[wu]:i.NEVER,[bc]:i.ALWAYS,[Tu]:i.LESS,[vc]:i.LEQUAL,[Au]:i.EQUAL,[Mc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function le(T,y){let H=y.magFilter,et=y.minFilter;if(y.type===sn&&y.format!==$n&&y.format!==ti&&t.has("OES_texture_float_linear")===!1&&((H!==ve||et!==ve&&et!==lo)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ve,et=et!==ve&&et!==nn&&y.mipmaps.length>0?lo:ve),i.texParameteri(T,i.TEXTURE_WRAP_S,Nt[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Nt[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Nt[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Te[H]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Te[et]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ve||y.minFilter!==fc&&y.minFilter!==Zi||y.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ge(T,y){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",N),D(y));let et=y.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let at=Y(y);if(at!==T.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[at].usedTimes++;let ht=Q[T.__cacheKey];ht!==void 0&&(Q[T.__cacheKey].usedTimes--,ht.usedTimes===0&&W(y)),T.__cacheKey=at,T.__webglTexture=Q[at].texture}return H}function Jt(T,y,H){return Math.floor(Math.floor(T/H)/y)}function Ge(T,y,H,et){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,et,y.data);else{at.sort((bt,P)=>bt.start-P.start);let ht=0;for(let bt=1;bt<at.length;bt++){let P=at[ht],$=at[bt],nt=P.start+P.count,rt=Jt($.start,y.width,4),ft=Jt(P.start,y.width,4);$.start<=nt+1&&rt===ft&&Jt($.start+$.count-1,y.width,4)===rt?P.count=Math.max(P.count,$.start+$.count-P.start):(++ht,at[ht]=$)}at.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let bt=0,P=at.length;bt<P;bt++){let $=at[bt],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),ft=nt%y.width,mt=Math.floor(nt/y.width),Bt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ft,mt,Bt,it,H,et,y.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Me(T,y,H){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ge(T,y),at=y.source;e.bindTexture(et,T.__webglTexture,i.TEXTURE0+H);let ht=n.get(at);if(at.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=Kt.getPrimaries(Kt.workingColorSpace),Vt=y.colorSpace===_i?null:Kt.getPrimaries(y.colorSpace),Tt=y.colorSpace===_i||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=M(y.image,!1,s.maxTextureSize);K=Ft(y,K);let lt=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),P=S(y.internalFormat,lt,bt,y.normalized,y.colorSpace,y.isVideoTexture);le(et,y);let $,nt=y.mipmaps,rt=y.isVideoTexture!==!0,ft=ht.__version===void 0||Q===!0,mt=at.dataReady,Bt=b(y,K);if(y.isDepthTexture)P=x(y.format===ti,y.type),ft&&(rt?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,lt,bt,null));else if(y.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Bt,P,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)$=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,bt,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,lt,bt,$.data);y.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(i.TEXTURE_2D,Bt,P,K.width,K.height),mt&&Ge(y,K,lt,bt)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,lt,bt,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,P,nt[0].width,nt[0].height,K.depth);for(let it=0,Vt=nt.length;it<Vt;it++)if($=nt[it],y.format!==kn)if(lt!==null)if(rt){if(mt)if(y.layerUpdates.size>0){let Tt=Pc($.width,$.height,y.format,y.type);for(let gt of y.layerUpdates){let Wt=$.data.subarray(gt*Tt/$.data.BYTES_PER_ELEMENT,(gt+1)*Tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,$.width,$.height,1,lt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,K.depth,0,$.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,lt,bt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,K.depth,0,lt,bt,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(i.TEXTURE_2D,Bt,P,nt[0].width,nt[0].height);for(let it=0,Vt=nt.length;it<Vt;it++)$=nt[it],y.format!==kn?lt!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,$.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,bt,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,lt,bt,$.data)}else if(y.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,P,K.width,K.height,K.depth),mt)if(y.layerUpdates.size>0){let it=Pc(K.width,K.height,y.format,y.type);for(let Vt of y.layerUpdates){let Tt=K.data.subarray(Vt*it/K.data.BYTES_PER_ELEMENT,(Vt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,lt,bt,Tt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,bt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,lt,bt,K.data);else if(y.isData3DTexture)rt?(ft&&e.texStorage3D(i.TEXTURE_3D,Bt,P,K.width,K.height,K.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,bt,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,lt,bt,K.data);else if(y.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(i.TEXTURE_2D,Bt,P,K.width,K.height);else{let it=K.width,Vt=K.height;for(let Tt=0;Tt<Bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,P,it,Vt,0,lt,bt,null),it>>=1,Vt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),u.add(y),it.onpaint=Wt=>{let Ae=Wt.changedElements;for(let Cn of u)Ae.includes(Cn.image)&&(Cn.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(K)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;it.requestPaint();return}let Tt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Tt===0||gt===0)return;(ft||T.__width!==Tt||T.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Tt,T.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){let it=Ht(nt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,P,it.width,it.height)}for(let it=0,Vt=nt.length;it<Vt;it++)$=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,bt,$):e.texImage2D(i.TEXTURE_2D,it,P,lt,bt,$);y.generateMipmaps=!1}else if(rt){if(ft){let it=Ht(K);e.texStorage2D(i.TEXTURE_2D,Bt,P,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,bt,K)}else e.texImage2D(i.TEXTURE_2D,0,P,lt,bt,K);A(y)&&y.mipmapsAutoUpdate===!0&&E(et),ht.__version=at.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function mn(T,y,H){if(y.image.length!==6)return;let et=ge(T,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ht=Kt.getPrimaries(Kt.workingColorSpace),Z=y.colorSpace===_i?null:Kt.getPrimaries(y.colorSpace),K=y.colorSpace===_i||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,bt=y.image[0]&&y.image[0].isDataTexture,P=[];for(let gt=0;gt<6;gt++)!lt&&!bt?P[gt]=M(y.image[gt],!0,s.maxCubemapSize):P[gt]=bt?y.image[gt].image:y.image[gt],P[gt]=Ft(y,P[gt]);let $=P[0],nt=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ft=S(y.internalFormat,nt,rt,y.normalized,y.colorSpace),mt=y.isVideoTexture!==!0,Bt=at.__version===void 0||et===!0,it=Q.dataReady,Vt=b(y,$);le(i.TEXTURE_CUBE_MAP,y);let Tt;if(y.isDepthTexture){if(ft=x(y.format===ti,y.type),Bt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,$.width,$.height,0,nt,rt,null)}else if(lt){mt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,$.width,$.height);for(let gt=0;gt<6;gt++){Tt=P[gt].mipmaps;for(let Wt=0;Wt<Tt.length;Wt++){let Ae=Tt[Wt];y.format!==kn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Ae.width,Ae.height,nt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,Ae.width,Ae.height,0,Ae.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Ae.width,Ae.height,nt,rt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,Ae.width,Ae.height,0,nt,rt,Ae.data)}}}else{if(Tt=y.mipmaps,mt&&Bt){Tt.length>0&&Vt++;let gt=Ht(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,P[gt].width,P[gt].height,nt,rt,P[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,P[gt].width,P[gt].height,0,nt,rt,P[gt].data);for(let Wt=0;Wt<Tt.length;Wt++){let Cn=Tt[Wt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Cn.width,Cn.height,nt,rt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,Cn.width,Cn.height,0,nt,rt,Cn.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,P[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,nt,rt,P[gt]);for(let Wt=0;Wt<Tt.length;Wt++){let Ae=Tt[Wt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,nt,rt,Ae.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,nt,rt,Ae.image[gt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),at.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function xe(T,y,H,et,Q,at){let ht=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),K=S(H.internalFormat,ht,Z,H.normalized,H.colorSpace),lt=n.get(y),bt=n.get(H);if(bt.__renderTarget=y,!lt.__hasExternalTextures){let P=Math.max(1,y.width>>at),$=Math.max(1,y.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,K,P,$,y.depth,0,ht,Z,null):e.texImage2D(Q,at,K,P,$,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,bt.__webglTexture,0,ye(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(T,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let et=y.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=x(y.stencilBuffer,Q),ht=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(y),at,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(y),at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,T)}else{let et=y.textures;for(let Q=0;Q<et.length;Q++){let at=et[Q],ht=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),K=S(at.internalFormat,ht,Z,at.normalized,at.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(y),K,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(T,y,H){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let at=et?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),et?pt(y.depthTexture,0):ot(y.depthTexture,0);let ht=Q.__webglTexture,Z=ye(y),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,lt=y.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===$n)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else if(y.depthTexture.format===ti)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(T){let y=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let et=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=et}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Ve(y.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],T,0):Ve(y.__webglFramebuffer,T,0);else if(H){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),Rn(y.__webglDepthbuffer[et],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Rn(y.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(T,y,H){let et=n.get(T);y!==void 0&&xe(et.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&cn(T)}function xn(T){let y=T.texture,H=n.get(T),et=n.get(y);T.addEventListener("dispose",I),D(T);let Q=T.textures,at=T.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let K=0;K<y.mipmaps.length;K++)H.__webglFramebuffer[Z][K]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,K=Q.length;Z<K;Z++){let lt=n.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ct(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let K=Q[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let lt=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),P=S(K.internalFormat,lt,bt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),$=ye(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)xe(H.__webglFramebuffer[Z][K],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else xe(H.__webglFramebuffer[Z],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,K=Q.length;Z<K;Z++){let lt=Q[Z],bt=n.get(lt),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),le(P,lt),xe(H.__webglFramebuffer,T,lt,i.COLOR_ATTACHMENT0+Z,P,0),A(lt)&&E(P)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),le(Z,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)xe(H.__webglFramebuffer[K],T,y,i.COLOR_ATTACHMENT0,Z,K);else xe(H.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,Z,0);A(y)?E(Z):y.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&cn(T)}function O(T){let y=T.textures;for(let H=0,et=y.length;H<et;H++){let Q=y[H];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let at=R(T),ht=n.get(Q).__webglTexture;e.bindTexture(at,ht),E(at),e.unbindTexture()}}}let _n=[];function _e(T){if(T.samples>0){if(ct(T)===!1){let y=T.textures,H=T.width,et=T.height,Q=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(T),Z=y.length>1;if(Z)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(y[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,Q,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&_n.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(y[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ye(T){return Math.min(s.maxSamples,T.samples)}function ct(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ft(T,y){let H=T.colorSpace,et=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==ir&&H!==_i&&(Kt.getTransfer(H)===ie?(et!==kn||Q!==rn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",H)),y}function Ht(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=U,this.getTextureUnits=tt,this.setTextureUnits=st,this.setTexture2D=ot,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=pt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ct,this.dispose=z}function Kx(i,t){function e(n,s=_i){let r,a=Kt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===yc)return i.RGB;if(n===kn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Lr||n===Nr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===yo||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===bo||n===So||n===Eo||n===wo||n===Ur||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===bo)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Do||n===Lo||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===ko||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Fr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:Qx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new qc,m={},M=e.getContextAttributes(),A=null,E=null,R=[],S=[],x=new Mt,b=null,D=null,w=new Ze;w.viewport=new he;let N=new Ze;N.viewport=new he;let I=[w,N],C=new ro,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=R[Y];return ot===void 0&&(ot=new ws,R[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=R[Y];return ot===void 0&&(ot=new ws,R[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=R[Y];return ot===void 0&&(ot=new ws,R[Y]=ot),ot.getHandSpace()};function J(Y){let ot=S.indexOf(Y.inputSource);if(ot===-1)return;let yt=R[ot];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<R.length;Y++){let ot=S[Y];ot!==null&&(S[Y]=null,R[Y].disconnect(ot))}B=null,z=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,E=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?ti:$n,Rt=M.stencil?Ki:Bn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new fn(d.textureWidth,d.textureHeight,{format:kn,type:rn,depthTexture:new mi(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new fn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let ot=0;ot<Y.removed.length;ot++){let yt=Y.removed[ot],Rt=S.indexOf(yt);Rt>=0&&(S[Rt]=null,R[Rt].disconnect(yt))}for(let ot=0;ot<Y.added.length;ot++){let yt=Y.added[ot],Rt=S.indexOf(yt);if(Rt===-1){for(let Nt=0;Nt<R.length;Nt++)if(Nt>=S.length){S.push(yt),Rt=Nt;break}else if(S[Nt]===null){S[Nt]=yt,Rt=Nt;break}if(Rt===-1)break}let pt=R[Rt];pt&&pt.connect(yt)}}function q(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,yt=Y.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),C.near=N.near=w.near=ot,C.far=N.far=w.far=yt,(B!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,z=C.far),C.layers.mask=Y.layers.mask|6,w.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Rt=Y.parent,pt=C.cameras;q(C,Rt);for(let Nt=0;Nt<pt.length;Nt++)q(pt[Nt],Rt);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),U(Y,C,Rt)};function U(Y,ot,yt){yt===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let tt=null;function st(Y,ot){if(h=ot.getViewerPose(c||a),p=ot,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Rt=!1;yt.length!==C.cameras.length&&(C.cameras.length=0,Rt=!0);for(let Ut=0;Ut<yt.length;Ut++){let le=yt[Ut],ge=null;if(f!==null)ge=f.getViewport(le);else{let Ge=u.getViewSubImage(d,le);ge=Ge.viewport,Ut===0&&(t.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(E))}let Jt=I[Ut];Jt===void 0&&(Jt=new Ze,Jt.layers.enable(Ut),Jt.viewport=new he,I[Ut]=Jt),Jt.matrix.fromArray(le.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(le.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ut===0&&(C.matrix.copy(Jt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Rt===!0&&C.cameras.push(Jt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<yt.length;Ut++){let le=yt[Ut].camera;if(le){let ge=m[le];ge||(ge=new dr,m[le]=ge);let Jt=u.getCameraImage(le);ge.sourceTexture=Jt}}}}for(let yt=0;yt<R.length;yt++){let Rt=S[yt],pt=R[yt];Rt!==null&&pt!==void 0&&pt.update(Rt,ot,c||a)}tt&&tt(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let At=new ld;At.setAnimationLoop(st),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},t_=new ne,_d=new zt;_d.set(-1,0,0,0,1,0,0,0,1);function e_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,A,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===We&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===We&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),A=M.envMap,E=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_d),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={};function a(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,A){let E=s[M.id];E===void 0&&(p(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",g));let R=A.program;n.updateUBOMapping(M,R);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let A=i.createBuffer(),E=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,x=E.length;S<x;S++){let b=E[S];if(Array.isArray(b))for(let D=0,w=b.length;D<w;D++)h(b[D],S,D,R);else h(b,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,E,R){if(d(M,A,E,R)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){let w=x[D],N=_(w,!0);u(w,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function u(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function d(M,A,E,R){let S=M.value,x=A+"_"+E;if(Array.isArray(S)){R[x]===void 0&&(R[x]=[]);let b=R[x],D=!1;for(let w=0;w<S.length;w++)f(S[w],b,w)===!0&&(D=!0);return D}return f(S,R,x)}function f(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let R=A[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let A=M.uniforms,E=0,R=16;for(let x=0,b=A.length;x<b;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let w=0,N=D.length;w<N;w++){let I=D[w],C=Array.isArray(I.value)?I.value:[I.value],B=Array.isArray(A[x])||Array.isArray(I.value),z=E;for(let W=0,j=C.length;W<j;W++){let q=C[W],U=_(q,B),tt=E%R,st=tt%U.boundary,At=tt+st;E+=st,At!==0&&R-At<U.storage&&(E+=R-At),W===0&&(z=E),E+=U.storage}let J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((E-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let S=E%R;return S>0&&(E+=R-S),M.__size=E,M.__cache={},this}function _(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function s_(){return ei===null&&(ei=new lr(i_,16,16,Ui,On),ei.name="DFG_LUT",ei.minFilter=nn,ei.magFilter=nn,ei.wrapS=qn,ei.wrapT=qn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Ko=class{constructor(t={}){let{canvas:e=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([go,mo,po]),m=new Set([rn,Bn,Us,Ki,ho,uo]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,x=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,I=null,C=null,B=null,z=null;this._outputColorSpace=Ce;let J=0,W=0,j=null,q=-1,U=null,tt=new he,st=new he,At=null,Y=new Gt(0),ot=0,yt=e.width,Rt=e.height,pt=1,Nt=null,Te=null,Ut=new he(0,0,yt,Rt),le=new he(0,0,yt,Rt),ge=!1,Jt=new Ai,Ge=new Oa,Me=!1,mn=!1,xe=new ne,Rn=new L,Ve=new he,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return j===null?pt:1}let O=n;function _n(v,F){return e.getContext(v,F)}let _e,ye,ct,Pe,Ft,Ht,T,y,H,et,Q,at,ht,Z,K,lt,bt,P,$,nt,rt,ft,mt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let F="webgl2";if(O=_n(F,v),O===null)throw _n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(v){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Pt("WebGLRenderer: "+v.message),v}function Bt(){_e=new mg(O),_e.init(),rt=new Kx(O,_e),ye=new sg(O,_e,t,rt),ct=new Jx(O,_e),ye.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),C=O.createFramebuffer(),B=O.createFramebuffer(),z=O.createFramebuffer(),Pe=new _g(O),Ft=new Ux,Ht=new Zx(O,_e,ct,Ft,ye,rt,Pe),T=new pg(w),y=new xp(O),ft=new ng(O,y),H=new gg(O,y,Pe,ft),et=new vg(O,H,y,ft,Pe),P=new yg(O,ye,Ht),K=new rg(Ft),Q=new Nx(w,T,_e,ye,ft,K),at=new e_(w,Ft),ht=new Bx,Z=new Vx(_e),bt=new eg(w,T,ct,et,p,l),lt=new $x(w,et,ye),mt=new n_(O,Pe,ye,ct),$=new ig(O,_e,Pe),nt=new xg(O,_e,Pe),Pe.programs=Q.programs,w.capabilities=ye,w.extensions=_e,w.properties=Ft,w.renderLists=ht,w.shadowMap=lt,w.state=ct,w.info=Pe}_!==rn&&(D=new bg(_,e.width,e.height,o,s,r));let it=new Yc(w,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=_e.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=_e.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(yt,Rt,!1))},this.getSize=function(v){return v.set(yt,Rt)},this.setSize=function(v,F,X=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=v,Rt=F,e.width=Math.floor(v*pt),e.height=Math.floor(F*pt),X===!0&&(e.style.width=v+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(yt*pt,Rt*pt).floor()},this.setDrawingBufferSize=function(v,F,X){yt=v,Rt=F,pt=X,e.width=Math.floor(v*X),e.height=Math.floor(F*X),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,F)},this.setEffects=function(v){if(_===rn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let F=0;F<v.length;F++)if(v[F].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(tt)},this.getViewport=function(v){return v.copy(Ut)},this.setViewport=function(v,F,X,G){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,F,X,G),ct.viewport(tt.copy(Ut).multiplyScalar(xn()).round())},this.getScissor=function(v){return v.copy(le)},this.setScissor=function(v,F,X,G){v.isVector4?le.set(v.x,v.y,v.z,v.w):le.set(v,F,X,G),ct.scissor(st.copy(le).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(v){ct.setScissorTest(ge=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){Te=v},this.getClearColor=function(v){return v.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,X=!0){let G=0;if(v){let V=!1;if(j!==null){let ut=j.texture.format;V=g.has(ut)}if(V){let ut=j.texture.type,St=m.has(ut),dt=bt.getClearColor(),_t=bt.getClearAlpha(),Ct=dt.r,Ot=dt.g,Zt=dt.b;St?(M[0]=Ct,M[1]=Ot,M[2]=Zt,M[3]=_t,O.clearBufferuiv(O.COLOR,0,M)):(A[0]=Ct,A[1]=Ot,A[2]=Zt,A[3]=_t,O.clearBufferiv(O.COLOR,0,A))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),bt.dispose(),ht.dispose(),Z.dispose(),Ht.dispose(),Ft.dispose(),T.dispose(),et.dispose(),H.dispose(),ft.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",oh),it.removeEventListener("sessionend",lh),Bi.stop()};function Vt(v){v.preventDefault(),Ec("WebGLRenderer: Context Lost."),N=!0}function Tt(){Ec("WebGLRenderer: Context Restored."),N=!1;let v=Pe.autoReset,F=lt.enabled,X=lt.autoUpdate,G=lt.needsUpdate,V=lt.type;Bt(),Pe.autoReset=v,lt.enabled=F,lt.autoUpdate=X,lt.needsUpdate=G,lt.type=V}function gt(v){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Wt(v){let F=v.target;F.removeEventListener("dispose",Wt),Ae(F)}function Ae(v){Cn(v),Ft.remove(v)}function Cn(v){let F=Ft.get(v).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,F,X,G,V,ut){F===null&&(F=cn);let St=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=ef(v,F,X,G,V);ct.setMaterial(G,St);let _t=X.index,Ct=1;if(G.wireframe===!0){if(_t=H.getWireframeAttribute(X),_t===void 0)return;Ct=2}let Ot=X.drawRange,Zt=X.attributes.position,wt=Ot.start*Ct,Yt=(Ot.start+Ot.count)*Ct;ut!==null&&(wt=Math.max(wt,ut.start*Ct),Yt=Math.min(Yt,(ut.start+ut.count)*Ct)),_t!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,_t.count)):Zt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Zt.count));let be=Yt-wt;if(be<0||be===1/0)return;ft.setup(V,G,dt,X,_t);let ue,ce=$;if(_t!==null&&(ue=y.get(_t),ce=nt,ce.setIndex(ue)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*xn()),ce.setMode(O.LINES)):ce.setMode(O.TRIANGLES);else if(V.isLine){let qe=G.linewidth;qe===void 0&&(qe=1),ct.setLineWidth(qe*xn()),V.isLineSegments?ce.setMode(O.LINES):V.isLineLoop?ce.setMode(O.LINE_LOOP):ce.setMode(O.LINE_STRIP)}else V.isPoints?ce.setMode(O.POINTS):V.isSprite&&ce.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qe=V._multiDrawStarts,Et=V._multiDrawCounts,en=V._multiDrawCount,ee=_t?y.get(_t).bytesPerElement:1,Oi=Ft.get(G).currentProgram.getUniforms();for(let Ye=0;Ye<en;Ye++)Oi.setValue(O,"_gl_DrawID",Ye),ce.render(qe[Ye]/ee,Et[Ye])}else if(V.isInstancedMesh)ce.renderInstances(wt,be,V.count);else if(X.isInstancedBufferGeometry){let qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,qe);ce.renderInstances(wt,be,Et)}else ce.render(wt,be)};function ah(v,F,X,G){I!==null&&v.isNodeMaterial&&I.setObject(G,v),Me===!0&&K.setState(v,X,!1),v.transparent===!0&&v.side===Ne&&v.forceSinglePass===!1?(v.side=We,v.needsUpdate=!0,Xs(v,F,G),v.side=Li,v.needsUpdate=!0,Xs(v,F,G),v.side=Ne):Xs(v,F,G)}this.compile=function(v,F,X=null){X===null&&(X=v),I!==null&&I.renderStart(v,F,X),S=Z.get(X),S.init(F),b.push(S),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),v!==X&&v.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),mn=this.localClippingEnabled,Me=K.init(this.clippingPlanes,mn),Me===!0&&K.setGlobalState(this.clippingPlanes,F),I!==null&&lt.render(S.state.shadowsArray,X,F);let G=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let dt=ut[St];ah(dt,X,F,V),G.add(dt)}else ah(ut,X,F,V),G.add(ut)}),S=b.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(v,F,X=null){let G=this.compile(v,F,X);return new Promise(V=>{function ut(){if(G.forEach(function(St){let _t=Ft.get(St).currentProgram;(_t===void 0||_t.isReady())&&G.delete(St)}),G.size===0){V(v);return}setTimeout(ut,10)}_e.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let _l=null;function jd(v){_l&&_l(v)}function oh(){Bi.stop()}function lh(){Bi.start()}let Bi=new ld;Bi.setAnimationLoop(jd),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(v){_l=v,it.setAnimationLoop(v),v===null?Bi.stop():Bi.start()},it.addEventListener("sessionstart",oh),it.addEventListener("sessionend",lh),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(v,F);let X=it.enabled===!0&&it.isPresenting===!0,G=D!==null&&(j===null||X)&&D.begin(w,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),v.isScene===!0&&v.onBeforeRender(w,v,F,j),S=Z.get(v,b.length),S.init(F),S.state.textureUnits=Ht.getTextureUnits(),b.push(S),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ge.setFromArrayCamera(F):Jt.setFromProjectionMatrix(xe,vn,F.reversedDepth),mn=this.localClippingEnabled,Me=K.init(this.clippingPlanes,mn),R=ht.get(v,x.length),R.init(),x.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=w.xr.getDepthSensingMesh();St!==null&&yl(St,F,-1/0,w.sortObjects)}yl(v,F,0,w.sortObjects),R.finish(),I!==null&&I.updateLights(S.state.lightsArray),w.sortObjects===!0&&R.sort(Nt,Te),gn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,gn&&bt.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),Me===!0&&K.beginShadows();let V=S.state.shadowsArray;if(lt.render(V,v,F),Me===!0&&K.endShadows(),(G&&D.hasRenderPass())===!1){let St=R.opaque,dt=R.transmissive;if(S.setupLights(),F.isArrayCamera){let _t=F.cameras;if(dt.length>0)for(let Ct=0,Ot=_t.length;Ct<Ot;Ct++){let Zt=_t[Ct];hh(St,dt,v,Zt)}gn&&bt.render(v);for(let Ct=0,Ot=_t.length;Ct<Ot;Ct++){let Zt=_t[Ct];ch(R,v,Zt,Zt.viewport)}}else dt.length>0&&hh(St,dt,v,F),gn&&bt.render(v),ch(R,v,F)}j!==null&&W===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),G&&D.end(w),v.isScene===!0&&v.onAfterRender(w,v,F),ft.resetDefaultState(),q=-1,U=null,b.pop(),b.length>0?(S=b[b.length-1],Ht.setTextureUnits(S.state.textureUnits),Me===!0&&K.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,I!==null&&I.renderEnd()};function yl(v,F,X,G){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(F);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let St=F.isArrayCamera?Ge:Jt;if(!v.frustumCulled||v.intersectsFrustum(St)){G&&Ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xe);let dt=et.update(v),_t=v.material;_t.visible&&R.push(v,dt,_t,X,Ve.z,null,F)}}else if(v.isMesh||v.isLine||v.isPoints){let St=F.isArrayCamera?Ge:Jt;if(!v.frustumCulled||v.intersectsFrustum(St)){let dt=et.update(v),_t=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ve.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ve.copy(dt.boundingSphere.center)),Ve.applyMatrix4(v.matrixWorld).applyMatrix4(xe)),Array.isArray(_t)){let Ct=dt.groups;for(let Ot=0,Zt=Ct.length;Ot<Zt;Ot++){let wt=Ct[Ot],Yt=_t[wt.materialIndex];Yt&&Yt.visible&&R.push(v,dt,Yt,X,Ve.z,wt,F)}}else _t.visible&&R.push(v,dt,_t,X,Ve.z,null,F)}}}let ut=v.children;for(let St=0,dt=ut.length;St<dt;St++)yl(ut[St],F,X,G)}function ch(v,F,X,G){let{opaque:V,transmissive:ut,transparent:St}=v;S.setupLightsView(X),Me===!0&&K.setGlobalState(w.clippingPlanes,X),G&&ct.viewport(tt.copy(G)),V.length>0&&Jr(V,F,X),ut.length>0&&Jr(ut,F,X),St.length>0&&Jr(St,F,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function hh(v,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let wt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new fn(1,1,{generateMipmaps:!0,type:wt?On:rn,minFilter:Zi,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ut=S.state.transmissionRenderTarget[G.id],St=G.viewport||tt;ut.setSize(St.z*w.transmissionResolutionScale,St.w*w.transmissionResolutionScale);let dt=w.getRenderTarget(),_t=w.getActiveCubeFace(),Ct=w.getActiveMipmapLevel();w.setRenderTarget(ut),w.getClearColor(Y),ot=w.getClearAlpha(),ot<1&&w.setClearColor(16777215,.5),w.clear(),gn&&bt.render(X);let Ot=w.toneMapping;w.toneMapping=jn;let Zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Me===!0&&K.setGlobalState(w.clippingPlanes,G),Jr(v,X,G),Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut),_e.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,be=F.length;Yt<be;Yt++){let ue=F[Yt],{object:ce,geometry:qe,material:Et,group:en}=ue;if(Et.side===Ne&&ce.layers.test(G.layers)){let ee=Et.side;Et.side=We,Et.needsUpdate=!0,uh(ce,X,G,qe,Et,en),Et.side=ee,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut))}w.setRenderTarget(dt,_t,Ct),w.setClearColor(Y,ot),Zt!==void 0&&(G.viewport=Zt),w.toneMapping=Ot}function Jr(v,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ut=v.length;V<ut;V++){let St=v[V],{object:dt,geometry:_t,group:Ct}=St,Ot=St.material;Ot.allowOverride===!0&&G!==null&&(Ot=G),dt.layers.test(X.layers)&&uh(dt,F,X,_t,Ot,Ct)}}function uh(v,F,X,G,V,ut){I!==null&&V.isNodeMaterial&&I.setObject(v,V),v.onBeforeRender(w,F,X,G,V,ut),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(w,F,X,G,v,ut),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,w.renderBufferDirect(X,F,G,V,v,ut),V.side=Li,V.needsUpdate=!0,w.renderBufferDirect(X,F,G,V,v,ut),V.side=Ne):w.renderBufferDirect(X,F,G,V,v,ut),v.onAfterRender(w,F,X,G,V,ut)}function dh(v){let F=0;for(let X of v)X.texture!==null&&F++;return F}function Xs(v,F,X){F.isScene!==!0&&(F=cn);let G=Ft.get(v),V=S.state.lights,ut=S.state.shadowsArray,St=V.state.version,dt=Q.getParameters(v,V.state,ut,F,X,S.state.lightProbeGridArray),_t=Q.getProgramCacheKey(dt),Ct=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ot=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=T.get(v.envMap||G.environment,Ot),G.envMapRotation=G.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",Wt),Ct=new Map,G.programs=Ct,G.programVariants=new Map);let Zt=Ct.get(_t);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===St)return ph(v,dt),Zt}else dt.uniforms=Q.getUniforms(v),I!==null&&v.isNodeMaterial&&I.build(v,X,dt),v.onBeforeCompile(dt,w),Zt=Q.acquireProgram(dt,_t),Ct.set(_t,Zt),G.uniforms=dt.uniforms;let wt=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=K.uniform),ph(v,dt),G.needsLights=sf(v),G.lightsStateVersion=St,G.needsLights&&(wt.ambientLightColor.value=V.state.ambient,wt.sunLights.value=V.state.sun,wt.sunLightShadows.value=V.state.sunShadow,wt.directionalLights.value=V.state.directional,wt.directionalLightShadows.value=V.state.directionalShadow,wt.spotLights.value=V.state.spot,wt.spotLightShadows.value=V.state.spotShadow,wt.rectAreaLights.value=V.state.rectArea,wt.ltc_1.value=V.state.rectAreaLTC1,wt.ltc_2.value=V.state.rectAreaLTC2,wt.pointLights.value=V.state.point,wt.pointLightShadows.value=V.state.pointShadow,wt.hemisphereLights.value=V.state.hemi,wt.sunShadowMatrix.value=V.state.sunShadowMatrix,wt.sunShadowCascade.value=V.state.sunShadowCascade,wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,wt.spotLightMatrix.value=V.state.spotLightMatrix,wt.spotLightMap.value=V.state.spotLightMap,wt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=dh(S.state.lightProbeGridArray),G.currentProgram=Zt,G.uniformsList=null,Zt}function tf(v,F,X,G,V){let ut=Ft.get(v),St=ut.currentProgram.id+","+G+","+V,dt=ut.programVariants.get(St);return dt===void 0?(dt=Xs(v,F,X),ut.programVariants.set(St,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=G,ut.toneMapping=V),dt}function fh(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=Bs.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function ph(v,F){let X=Ft.get(v);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function ef(v,F,X,G,V){F.isScene!==!0&&(F=cn),Ht.resetTextureUnits();let ut=F.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,dt=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Kt.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ct=T.get(G.envMap||St,_t),Ot=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,ue=jn;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ue=w.toneMapping);let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=ce!==void 0?ce.length:0,Et=Ft.get(G),en=S.state.lights;if(Me===!0&&(mn===!0||v!==U)){let fe=v===U&&G.id===q;K.setState(G,v,fe)}let ee=!1,Oi=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==en.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Ct||G.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==Zt||Et.morphTargets!==wt||Et.morphNormals!==Yt||Et.morphColors!==be||Et.morphTargetsCount!==qe||Et.numLightProbeGrids!==dh(S.state.lightProbeGridArray)?ee=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==ue)&&(Oi=!0):(ee=!0,Et.__version=G.version);let Ye=Et.currentProgram;(ee===!0||Oi===!0)&&(Ye=Oi===!0?tf(G,F,V,dt,ue):Xs(G,F,V),I&&G.isNodeMaterial&&I.onUpdateProgram(G,Ye,Et));let Zr=!1,Mi=!1,ki=!1,te=Ye.getUniforms(),Oe=Et.uniforms;if(ct.useProgram(Ye.program)&&(Zr=!0,Mi=!0,ki=!0),G.id!==q&&(q=G.id,Mi=!0),Zr||U!==v){ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),te.setValue(O,"projectionMatrix",v.projectionMatrix),te.setValue(O,"viewMatrix",v.matrixWorldInverse);let De=te.map.cameraPosition;De!==void 0&&De.setValue(O,Rn.setFromMatrixPosition(v.matrixWorld)),ye.logarithmicDepthBuffer&&te.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&te.setValue(O,"isOrthographic",v.isOrthographicCamera===!0),U!==v&&(U=v,Mi=!0,ki=!0)}if(Et.needsLights&&(en.state.sunShadowMap.length>0&&te.setValue(O,"sunShadowMap",en.state.sunShadowMap,Ht),en.state.directionalShadowMap.length>0&&te.setValue(O,"directionalShadowMap",en.state.directionalShadowMap,Ht),en.state.spotShadowMap.length>0&&te.setValue(O,"spotShadowMap",en.state.spotShadowMap,Ht),en.state.pointShadowMap.length>0&&te.setValue(O,"pointShadowMap",en.state.pointShadowMap,Ht)),V.isSkinnedMesh){te.setOptional(O,V,"bindMatrix"),te.setOptional(O,V,"bindMatrixInverse");let fe=V.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),te.setValue(O,"boneTexture",fe.boneTexture,Ht))}V.isBatchedMesh&&(te.setOptional(O,V,"batchingTexture"),te.setValue(O,"batchingTexture",V._matricesTexture,Ht),te.setOptional(O,V,"batchingIdTexture"),te.setValue(O,"batchingIdTexture",V._indirectTexture,Ht),te.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&te.setValue(O,"batchingColorTexture",V._colorsTexture,Ht));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&P.update(V,X,Ye),(Mi||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,te.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Oe.envMapIntensity.value=F.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=s_()),Mi){if(te.setValue(O,"toneMappingExposure",w.toneMappingExposure),Et.needsLights&&nf(Oe,ki),ut&&G.fog===!0&&at.refreshFogUniforms(Oe,ut),at.refreshMaterialUniforms(Oe,G,pt,Rt,S.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let fe=E,De=0;for(let Vn of S.state.lightProbeGridArray)Vn.texture!==null&&(fe.textures[De]=Vn.texture,fe.min[De]=Vn.boundingBox.min,fe.max[De]=Vn.boundingBox.max,fe.resolution[De]=Vn.resolution,fe.intensity[De]=Vn.intensity,De++);for(let Vn in fe)fe[Vn].length=De;Oe.probesSH.value=fe.textures,Oe.probesMin.value=fe.min,Oe.probesMax.value=fe.max,Oe.probesResolution.value=fe.resolution,Oe.probesIntensity.value=fe.intensity}Bs.upload(O,fh(Et),Oe,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bs.upload(O,fh(Et),Oe,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&te.setValue(O,"center",V.center),te.setValue(O,"modelViewMatrix",V.modelViewMatrix),te.setValue(O,"normalMatrix",V.normalMatrix),te.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let fe=G.uniformsGroups;for(let De=0,Vn=fe.length;De<Vn;De++){let gh=fe[De];mt.update(gh,Ye),mt.bind(gh,Ye)}}return Ye}function nf(v,F){v.ambientLightColor.needsUpdate=F,v.sunLights.needsUpdate=F,v.sunLightShadows.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function sf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,F,X){let G=Ft.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ft.get(v.texture).__webglTexture=F,Ft.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let X=Ft.get(v);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(v,F=0,X=0){j=v,J=F,W=X;let G=null,V=!1,ut=!1;if(v){let dt=Ft.get(v);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(v.viewport),st.copy(v.scissor),At=v.scissorTest,ct.viewport(tt),ct.scissor(st),ct.setScissorTest(At),q=-1;return}else if(dt.__webglFramebuffer===void 0)Ht.setupRenderTarget(v);else if(dt.__hasExternalTextures)Ht.rebindTextures(v,Ft.get(v.texture).__webglTexture,Ft.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ot=v.depthTexture;if(dt.__boundDepthTexture!==Ot){if(Ot!==null&&Ft.has(Ot)&&(v.width!==Ot.image.width||v.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(v)}}let _t=v.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Ct=Ft.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?G=Ct[F][X]:G=Ct[F],V=!0):v.samples>0&&Ht.useMultisampledRTT(v)===!1?G=Ft.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?G=Ct[X]:G=Ct,tt.copy(v.viewport),st.copy(v.scissor),At=v.scissorTest}else tt.copy(Ut).multiplyScalar(pt).round(),st.copy(le).multiplyScalar(pt).round(),At=ge;if(X!==0&&(G=C),ct.bindFramebuffer(O.FRAMEBUFFER,G)&&ct.drawBuffers(v,G),ct.viewport(tt),ct.scissor(st),ct.setScissorTest(At),V){let dt=Ft.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,X)}else if(ut){let dt=F;for(let _t=0;_t<v.textures.length;_t++){let Ct=Ft.get(v.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,X,dt)}}else if(v!==null&&X!==0){let dt=Ft.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function mh(v){let F=Ft.get(v);return(F.__readFormat!==v.format||F.__readType!==v.type)&&(F.__readFormat=v.format,F.__readType=v.type,F.__formatReadable=ye.textureFormatReadable(v.format),F.__typeReadable=ye.textureTypeReadable(v.type)),F}this.readRenderTargetPixels=function(v,F,X,G,V,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ct=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{let Ot=v.textures[dt],Zt=Ot.format,wt=Ot.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Yt=mh(Ot);if(Yt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=v.width-G&&X>=0&&X<=v.height-V&&O.readPixels(F,X,G,V,rt.convert(Zt),rt.convert(wt),ut)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,F,X,G,V,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(F>=0&&F<=v.width-G&&X>=0&&X<=v.height-V){let Ct=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,_t);let Ot=v.textures[dt],Zt=Ot.format,wt=Ot.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Yt=mh(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(F,X,G,V,rt.convert(Zt),rt.convert(wt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lu(O,ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(be),O.deleteSync(ue),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,X=0){let G=Math.pow(2,-X),V=Math.floor(v.image.width*G),ut=Math.floor(v.image.height*G),St=F!==null?F.x:0,dt=F!==null?F.y:0;Ht.setTexture2D(v,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,St,dt,V,ut),ct.unbindTexture()},this.copyTextureToTexture=function(v,F,X=null,G=null,V=0,ut=0){let St,dt,_t,Ct,Ot,Zt,wt,Yt,be,ue=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(X!==null)St=X.max.x-X.min.x,dt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Ot=X.min.y,Zt=X.isBox3?X.min.z:0;else{let te=Math.pow(2,-V);St=Math.floor(v.width*te),dt=Math.floor(v.height*te),v.isDataArrayTexture?_t=ue.depth:v.isData3DTexture?_t=Math.floor(ue.depth*te):_t=1,Ct=0,Ot=0,Zt=0}G!==null?(wt=G.x,Yt=G.y,be=G.z):(wt=0,Yt=0,be=0);let ce=rt.convert(F.format),qe=rt.convert(F.type),Et;F.isData3DTexture?(Ht.setTexture3D(F,0),Et=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),Et=O.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),Et=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let en=ct.getParameter(O.UNPACK_ROW_LENGTH),ee=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=ct.getParameter(O.UNPACK_SKIP_PIXELS),Ye=ct.getParameter(O.UNPACK_SKIP_ROWS),Zr=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Mi=v.isDataArrayTexture||v.isData3DTexture,ki=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let te=Ft.get(v),Oe=Ft.get(F),In=Ft.get(te.__renderTarget),fe=Ft.get(Oe.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,In.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let De=0;De<_t;De++)Mi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(v).__webglTexture,V,Zt+De),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(F).__webglTexture,ut,be+De)),O.blitFramebuffer(Ct,Ot,Ct+St,Ot+dt,wt,Yt,wt+St,Yt+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Ft.has(v)){let te=Ft.get(v),Oe=Ft.get(F);ct.bindFramebuffer(O.READ_FRAMEBUFFER,B),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let In=0;In<_t;In++)Mi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,te.__webglTexture,V,Zt+In):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,te.__webglTexture,V),ki?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.__webglTexture,ut,be+In):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Oe.__webglTexture,ut),V!==0?O.blitFramebuffer(Ct,Ot,Ct+St,Ot+dt,wt,Yt,wt+St,Yt+dt,O.COLOR_BUFFER_BIT,O.NEAREST):ki?O.copyTexSubImage3D(Et,ut,wt,Yt,be+In,Ct,Ot,St,dt):O.copyTexSubImage2D(Et,ut,wt,Yt,Ct,Ot,St,dt);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ki?v.isDataTexture||v.isData3DTexture?O.texSubImage3D(Et,ut,wt,Yt,be,St,dt,_t,ce,qe,ue.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,ut,wt,Yt,be,ue.width,ue.height,_t,ce,ue.data):O.texSubImage3D(Et,ut,wt,Yt,be,St,dt,_t,ce,qe,ue):v.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,wt,Yt,St,dt,ce,qe,ue.data):v.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,wt,Yt,ue.width,ue.height,ce,ue.data):O.texSubImage2D(O.TEXTURE_2D,ut,wt,Yt,St,dt,ce,qe,ue);ct.pixelStorei(O.UNPACK_ROW_LENGTH,en),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Zr),ut===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),ct.unbindTexture()},this.initRenderTarget=function(v){Ft.get(v).__webglFramebuffer===void 0&&Ht.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ht.setTextureCube(v,0):v.isData3DTexture?Ht.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ht.setTexture2DArray(v,0):Ht.setTexture2D(v,0),ct.unbindTexture()},this.resetState=function(){J=0,W=0,j=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var tl=class extends qi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ze;t.deleteAttribute("uv");let e=new jt({side:We}),n=new jt,s=new Di(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new cr(t,n,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qt(t,Hs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qt(t,Hs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qt(t,Hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qt(t,Hs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Qt(t,Hs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Qt(t,Hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Hs(i){return new yr({color:0,emissive:16777215,emissiveIntensity:i})}var el=(i,t,e)=>new L(i,t,e),$c=(i,t,e)=>i+(t-i)*e,nl=class{constructor(t){this.canvas=t;let e=this.renderer=new Ko({canvas:t,antialias:!0});e.toneMapping=Rr,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Yi,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy());let n=this.scene=new qi;n.background=new Gt("#1b1512");let s=new Os(e);n.environment=s.fromScene(new tl,.04).texture,n.environmentIntensity=.32,s.dispose(),this.hemi=new br("#fff2dc","#4a3524",.9),this.sun=new Tr("#fff0d0",2.4),this.sun.position.set(-3.6,4.2,2.2),this.sun.target.position.set(.1,.7,-.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),Object.assign(this.sun.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:11}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.02,this.sun.shadow.radius=3,this.lamp=new Di("#ffc87a",1.6,3.2,1.6),this.ceiling=new Di("#ffe2b0",9,9,1.6),this.ceiling.position.set(0,2.9,-2.2),n.add(this.hemi,this.sun,this.sun.target,this.lamp,this.ceiling),this.camera=new Ze(60,1,.05,30),this.cur={pos:el(0,1.6,1.3),target:el(0,.7,-1.2),fov:60,ox:0,oy:0},this.goal=this.cur,this.look={yaw:0,pitch:0,tYaw:0,tPitch:0},this.shake=0,this.speed=5,this.ratio=Math.min(window.devicePixelRatio||1,2),this.slow=[]}resize(){this.w=Math.max(1,window.innerWidth),this.h=Math.max(1,window.innerHeight),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h}setView(t,e=!1){this.goal={ox:0,oy:0,...t,pos:el(...t.pos),target:el(...t.target)},this.look.tYaw=this.look.tPitch=0,e&&(this.cur={...this.goal,pos:this.goal.pos.clone(),target:this.goal.target.clone()}),this.moving=!0}dirtyShadows(){this.renderer.shadowMap.needsUpdate=!0}updateCamera(t){let e=this.cur,n=this.goal,s=1-Math.exp(-this.speed*t),r=this.look;if(e!==n){e.pos.lerp(n.pos,s),e.target.lerp(n.target,s);for(let o of["fov","ox","oy"])e[o]=$c(e[o],n[o],s)}r.yaw=$c(r.yaw,r.tYaw,s),r.pitch=$c(r.pitch,r.tPitch,s),this.moving=e.pos.distanceTo(n.pos)+e.target.distanceTo(n.target)>.002||Math.abs(r.yaw-r.tYaw)+Math.abs(r.pitch-r.tPitch)>.001||this.shake>.001;let a=this.camera;a.position.copy(e.pos),a.lookAt(e.target),a.rotateOnWorldAxis(ke.DEFAULT_UP,r.yaw),a.rotateX(r.pitch),this.shake>.001&&(a.position.y-=Math.random()*this.shake*.03,a.rotateZ((Math.random()-.5)*this.shake*.03),this.shake*=Math.exp(-14*t)),a.fov=e.fov,a.setViewOffset(this.w,this.h,-e.ox*this.w,-e.oy*this.h,this.w,this.h)}adapt(t){if(t>250||(this.slow.push(t),this.slow.length<45))return;let e=this.slow.reduce((n,s)=>n+s)/this.slow.length;this.slow.length=0,e>26&&this.ratio>.8&&(this.ratio=Math.max(.75,this.ratio*.8),this.resize())}render(){this.renderer.render(this.scene,this.camera)}setDaylight(t){let e=Math.sin(Math.min(1,Math.max(0,t*.8+.18))*Math.PI);this.sun.intensity=.5+2.1*e,this.sun.color.set("#ff9a55").lerp(new Gt("#fff2dc"),e),this.hemi.intensity=.55+.45*e,this.lamp.intensity=1.2+1.6*(1-e)}project(t){let e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*this.w,y:(-e.y*.5+.5)*this.h,front:e.z<1}}};var an={linear:i=>i,inOut:i=>i<.5?2*i*i:1-(-2*i+2)**2/2,out:i=>1-(1-i)**3,in:i=>i*i*i,back:i=>1+2.2*(i-1)**3+1.2*(i-1)**2},il=class{constructor(){this.list=new Set}get busy(){for(let t of this.list)if(t.fn)return!0;return!1}run(t,e,n=an.inOut){return new Promise(s=>this.list.add({t:0,duration:t,fn:e,easing:n,resolve:s}))}wait(t){return this.run(t,null)}move(t,e,n,{easing:s=an.inOut,arc:r=0}={}){let a=t.position,o=t.rotation,l={x:a.x,y:a.y,z:a.z,rx:o.x,ry:o.y,rz:o.z},c={...l,...e},h=(u,d)=>l[u]+(c[u]-l[u])*d;return this.run(n,(u,d)=>{a.set(h("x",u),h("y",u)+Math.sin(d*Math.PI)*r,h("z",u)),o.set(h("rx",u),h("ry",u),h("rz",u))},s)}tick(t){for(let e of[...this.list]){if(!this.list.has(e))continue;e.t=Math.min(e.t+t,e.duration);let n=e.duration?e.t/e.duration:1;e.fn&&e.fn(e.easing(n),n),n>=1&&(this.list.delete(e),e.resolve())}}clear(){this.list.clear()}};var sl=class{constructor(){this.ctx=null,this.muted=!1,this.stops=new Set}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.out=this.ctx.createGain(),this.out.gain.value=this.muted?0:.8;let e=this.ctx.createDynamicsCompressor();this.out.connect(e).connect(this.ctx.destination);let n=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,n,n);let s=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}setMuted(t){this.muted=t,this.ctx&&this.out.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.02)}get ready(){return this.ctx?.state==="running"}env(t,e,n,s){let r=this.ctx.createGain(),a=this.ctx.currentTime+t;return r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(e,a+n),r.gain.exponentialRampToValueAtTime(1e-4,a+n+s),r.connect(this.out),r}tone(t,{at:e=0,peak:n=.2,attack:s=.004,decay:r=.2,type:a="sine",to:o=t}={}){if(!this.ready)return;let l=this.ctx.createOscillator(),c=this.ctx.currentTime+e;l.type=a,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(o,c+s+r),l.connect(this.env(e,n,s,r)),l.start(c),l.stop(c+s+r+.05)}noise({at:t=0,peak:e=.2,attack:n=.004,decay:s=.1,freq:r=1e3,to:a=r,q:o=.8,type:l="bandpass"}={}){if(!this.ready)return;let c=this.ctx.createBufferSource(),h=this.ctx.createBiquadFilter(),u=this.ctx.currentTime+t;c.buffer=this.noiseBuf,c.loop=!0,h.type=l,h.Q.value=o,h.frequency.setValueAtTime(r,u),h.frequency.exponentialRampToValueAtTime(a,u+n+s),c.connect(h).connect(this.env(t,e,n,s)),c.start(u,Math.random()),c.stop(u+n+s+.05)}stamp(t){this.tone(t?190:120,{to:42,peak:t?.35:.9,decay:.2}),this.noise({freq:1500,to:300,peak:t?.25:.6,decay:.07}),this.noise({at:.14,freq:3200,peak:.05,decay:.06})}paper(){for(let t=0;t<4;t++)this.noise({at:t*.055+Math.random()*.02,freq:3500+Math.random()*3e3,peak:.09,attack:.02,decay:.07,q:.6})}step(){this.noise({freq:2100,peak:.14,decay:.022,q:3}),this.tone(310,{to:170,peak:.09,decay:.04})}tick(t){this.noise({freq:t?3900:2900,peak:.022,decay:.012,q:6})}door(t){for(let e=0;e<7;e++)this.tone(170+e*17+Math.random()*30,{at:e*.065,peak:.022,decay:.07,type:"sawtooth"});t||(this.tone(90,{at:.42,to:50,peak:.5,decay:.14}),this.noise({at:.42,freq:500,peak:.25,decay:.05}))}knock(){for(let t of[0,.15,.3])this.tone(230,{at:t,to:110,peak:.28,decay:.05}),this.noise({at:t,freq:700,peak:.12,decay:.03})}drawer(){this.noise({freq:380,to:900,peak:.28,attack:.12,decay:.3,q:1.5}),this.tone(110,{at:.42,to:60,peak:.3,decay:.08})}squish(){this.noise({freq:700,to:240,peak:.35,attack:.03,decay:.13,q:2.5}),this.tone(170,{to:80,peak:.16,decay:.12})}bell(){for(let[t,e]of[[2350,.2],[4710,.09],[6900,.04]])this.tone(t,{peak:e,decay:1.1})}click(){this.noise({freq:1900,peak:.12,decay:.018,q:2})}slurp(){this.noise({freq:700,to:2600,peak:.16,attack:.25,decay:.12,q:5}),this.tone(260,{at:.55,to:160,peak:.07,attack:.05,decay:.3})}chew(){for(let t=0;t<5;t++)this.noise({at:t*.21,freq:900+Math.random()*700,peak:.2,attack:.02,decay:.07,q:1.2})}pop(){this.tone(500,{to:1500,peak:.4,decay:.05}),this.tone(3600,{at:.5,peak:.13,decay:.35}),this.tone(4100,{at:.72,peak:.06,decay:.2})}cuckoo(){this.tone(784,{peak:.14,attack:.02,decay:.24,type:"triangle"}),this.tone(622,{at:.32,peak:.14,attack:.02,decay:.34,type:"triangle"})}chime(){[523,415,466,311].forEach((t,e)=>{this.tone(t,{at:e*.55,peak:.22,decay:1.5}),this.tone(t*2.01,{at:e*.55,peak:.07,decay:.9})})}dial(){this.tone(425,{peak:.1,attack:.02,decay:1.1})}sob(){[520,470,505,400].forEach((t,e)=>this.tone(t,{at:e*.2,to:t*.78,peak:.035,attack:.05,decay:.13,type:"triangle"}))}ring(){for(let t=0;t<22;t++)this.tone(t%2?1750:2080,{at:t*.045,peak:.13,decay:.09}),this.tone(t%2?3480:4150,{at:t*.045,peak:.05,decay:.06})}mumble(t=1){if(!this.ready)return;let e=(105+Math.random()*55)*t,n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.currentTime;n.type="sawtooth",n.frequency.setValueAtTime(e,r),n.frequency.linearRampToValueAtTime(e*(.8+Math.random()*.4),r+.1),s.type="bandpass",s.Q.value=5,s.frequency.setValueAtTime(500+Math.random()*800,r),s.frequency.linearRampToValueAtTime(500+Math.random()*900,r+.1),n.connect(s).connect(this.env(0,.4,.015,.09)),n.start(r),n.stop(r+.16)}};var Vr=new L;function wn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Vr.copy(t),Vr[n]=0,Vr.normalize();let c=.5*a/(a+o),h=1-Vr.angleTo(i)/l;return Math.sign(Vr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var rl=class i extends ze{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new L,g=.5/a;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[M+0]=wn(_,c,"z","y",r,n),f[M+1]=1-wn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-wn(_,c,"z","y",r,n),f[M+1]=1-wn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-wn(_,c,"x","z",r,t),f[M+1]=wn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-wn(_,c,"x","z",r,t),f[M+1]=1-wn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-wn(_,c,"x","y",r,t),f[M+1]=1-wn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=wn(_,c,"x","y",r,t),f[M+1]=1-wn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function vd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=yd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new dn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var r_=new Float64Array(1),mb=new Int32Array(r_.buffer);var Md="data:image/jpeg;base64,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";var bd="data:image/jpeg;base64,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";var Sd="data:image/jpeg;base64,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";var c_=new Mr,Zc=[];function Jc(i,t,e,n=0){let{promise:s,resolve:r}=Promise.withResolvers?.()??(()=>{let o={};return o.promise=new Promise(l=>o.resolve=l),o})();Zc.push(s);let a=c_.load(i,r,void 0,r);return a.colorSpace=Ce,a.wrapS=a.wrapT=Xi,a.repeat.set(t,e),a.rotation=n,a.anisotropy=4,a}function je(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new pi(s);return r.colorSpace=Ce,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Xi,r.repeat.set(...n)),r}var Xe=(i,t=.7,e={})=>new jt({color:i,roughness:t,...e});function Ed(){return{desk:Xe("#d9b9a4",.38,{map:Jc(Md,1,1)}),floor:Xe("#b8a898",.55,{map:Jc(bd,4,4)}),oak:Xe("#8f6238",.55,{map:Jc(Sd,1,1)}),leather:Xe("#24513c",.62),brass:Xe("#d8a743",.28,{metalness:.9}),gold:Xe("#e0b04a",.36,{metalness:.75}),black:Xe("#17161a",.32),dark:Xe("#241a16",.8),white:Xe("#f3eee2",.7),red:Xe("#a3201d",.75),skin:Xe("#e9a889",.55),shirt:Xe("#f4f1ea",.75),jacket:Xe("#3a3f52",.85),glass:Xe("#bfe0d0",.08,{transparent:!0,opacity:.35}),tea:Xe("#7a2f0c",.15,{transparent:!0,opacity:.88}),green:Xe("#1e6b43",.25),plaster:Xe("#e6dcc6",.95)}}var h_=i=>(i.castShadow=i.receiveShadow=!0,i),k=(i,t,e=0,n=0,s=0,r=0,a=0,o=0)=>{let l=h_(new Qt(i,t));return l.position.set(e,n,s),l.rotation.set(r,a,o),l},vt=(i,t,e,n=.008)=>new rl(i,t,e,2,Math.min(n,i/2.1,t/2.1,e/2.1)),kt=(i,t,e,n=28)=>new Ri(i,t,e,n),se=(i,t=24,e=16)=>new Fn(i,t,e),Tn=(i,t=32)=>new xr(i.map(e=>new Mt(...e)),t),An=(i,t)=>new fr(i,t,5,12),It=(...i)=>{let t=new ui;return i.length&&t.add(...i),t};function re(i,t=1,e=!1){let n=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv;for(let a=0;a<n.count;a++){let o=Math.abs(s.getX(a)),l=Math.abs(s.getY(a)),c=Math.abs(s.getZ(a)),h,u;l>=o&&l>=c?[h,u]=[n.getX(a),n.getZ(a)]:o>=c?[h,u]=[n.getZ(a),n.getY(a)]:[h,u]=[n.getX(a),n.getY(a)],r.setXY(a,(e?u:h)*t,(e?h:u)*t)}return i}function de(i){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),e=new Map;i.traverse(n=>{if(!n.isMesh||!n.visible)return;let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.applyMatrix4(new ne().multiplyMatrices(t,n.matrixWorld));let r=n.material.uuid+n.castShadow;e.has(r)||e.set(r,{mat:n.material,cast:n.castShadow,geos:[]}),e.get(r).geos.push(s)}),i.clear();for(let{mat:n,cast:s,geos:r}of e.values()){let a=new Qt(vd(r),n);a.castShadow=s,a.receiveShadow=!0,i.add(a)}return i}function on(i,t,e,n,s,r=0,a=0,o=0){let l=new Qt(new ze(t,e,n));return l.visible=!1,l.position.set(r,a,o),l.userData.action=s,i.add(l),l}var ae={x:-.62,z:-4.1,w:1.04,h:2.12},me=3.1,tn=3.05,Se=-4.1,al=2.4,u_=()=>je(256,256,(i,t,e)=>{i.fillStyle="#6f7f5c",i.fillRect(0,0,t,e),i.fillStyle="#78885f",i.fillRect(0,0,64,e),i.fillRect(128,0,64,e),i.strokeStyle="#b39b57",i.lineWidth=1.5;for(let n of[0,64,128,192,256])i.beginPath(),i.moveTo(n,0),i.lineTo(n,e),i.stroke();i.fillStyle="rgba(200,175,100,.6)";for(let[n,s]of[[32,64],[96,192],[160,64],[224,192]]){for(let r=0;r<8;r++)i.save(),i.translate(n,s),i.rotate(r*Math.PI/4),i.beginPath(),i.ellipse(0,-14,4,11,0,0,7),i.fill(),i.restore();i.beginPath(),i.arc(n,s,4,0,7),i.fill()}},[1,1]);function wd(i,t,e,n){return je(384,540,(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(16,16,r-32,a-32),s.fillStyle=t,s.textAlign="center",n(s,r,a),e.forEach(([o,l,c])=>{s.font=`600 ${l}px Oswald`,s.fillText(o,r/2,c,r-50)})})}function d_(){return je(512,640,(i,t,e)=>{let n=i.createRadialGradient(t/2,250,40,t/2,280,430);n.addColorStop(0,"#8b5a3a"),n.addColorStop(1,"#22120d"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="#39404f",i.beginPath(),i.ellipse(t/2,660,270,230,0,0,7),i.fill(),i.fillStyle="#e8e1d0",i.beginPath(),i.moveTo(200,440),i.lineTo(312,440),i.lineTo(256,545),i.fill(),i.fillStyle="#d99a78",i.beginPath(),i.ellipse(t/2,400,128,74,0,0,7),i.fill(),i.fillStyle="#e5ab88",i.beginPath(),i.ellipse(t/2,280,122,158,0,0,7),i.fill(),i.strokeStyle="#b9785a",i.lineWidth=5,i.beginPath(),i.arc(t/2,330,92,.5,2.6),i.stroke(),i.fillStyle="#d98b6c",i.beginPath(),i.ellipse(t/2,295,27,36,0,0,7),i.fill(),i.fillStyle="#2a1a14",i.beginPath(),i.ellipse(t/2-42,340,56,19,-.22,0,7),i.ellipse(t/2+42,340,56,19,.22,0,7),i.fill();for(let s of[-1,1])i.fillStyle="#f4ead8",i.beginPath(),i.ellipse(t/2+s*50,236,21,11,0,0,7),i.fill(),i.fillStyle="#1b110d",i.beginPath(),i.arc(t/2+s*50,239,9,0,7),i.fill(),i.save(),i.translate(t/2+s*52,206),i.rotate(s*-.34),i.fillRect(-36,-9,72,17),i.restore();i.beginPath(),i.ellipse(t/2,150,112,42,0,Math.PI,0),i.fill(),i.fillStyle="#e0b04a";for(let s=0;s<6;s++)i.beginPath(),i.arc(328+s%3*38,532+Math.floor(s/3)*44,15,0,7),i.fill()})}function Kc(i,t,e,n){let s=It(),r=new Qt(new Le(e,n),new jt({map:t,roughness:.6}));r.position.z=.012,s.add(r);let a=.05;return s.add(k(vt(e+a*2,a,.05),i.gold,0,n/2+a/2,0),k(vt(e+a*2,a,.05),i.gold,0,-n/2-a/2,0),k(vt(a,n,.05),i.gold,e/2+a/2,0,0),k(vt(a,n,.05),i.gold,-e/2-a/2,0,0)),s}function Td(i){let t=It(),e=It(),n=new jt({map:u_(),roughness:.9}),s=(U,tt,st,At,Y,ot=0)=>{let yt=new Le(U,tt),Rt=yt.attributes.uv;for(let Nt=0;Nt<Rt.count;Nt++)Rt.setXY(Nt,Rt.getX(Nt)*U*1.6,Rt.getY(Nt)*tt*1.6);let pt=k(yt,n,st,At,Y,0,ot);pt.castShadow=!1,e.add(pt)},r=al-Se,a=(al+Se)/2,o=ae.x-ae.w/2,l=ae.x+ae.w/2;s(o+me,tn,(o-me)/2,tn/2,Se),s(me-l,tn,(l+me)/2,tn/2,Se),s(ae.w,tn-ae.h,ae.x,(tn+ae.h)/2,Se),s(r,tn,me,tn/2,a,-Math.PI/2),s(Se*-1-2.6,tn,-me,tn/2,(Se-2.6)/2,Math.PI/2),s(al+1,tn,-me,tn/2,(al-1)/2,Math.PI/2),s(1.6,.85,-me,.425,-1.8,Math.PI/2),s(1.6,tn-2.4,-me,(tn+2.4)/2,-1.8,Math.PI/2);let c=k(new Le(me*2,r),i.floor,0,0,a,-Math.PI/2);c.castShadow=!1;let h=k(new Le(me*2,r),i.plaster,0,tn,a,Math.PI/2);h.castShadow=!1,e.add(c,h);let u=(U,tt,st,At)=>{let Y=It(k(re(vt(U,.92,.04),.7),i.oak,0,.46,0),k(re(vt(U,.06,.08),.7),i.oak,0,.94,.01),k(re(vt(U,.13,.07),.7),i.oak,0,.065,.01)),ot=Math.max(1,Math.round(U/.55));for(let yt=0;yt<ot;yt++)Y.add(k(re(vt(U/ot-.13,.58,.03,.012),.7),i.oak,-U/2+(yt+.5)*(U/ot),.52,.02));Y.position.set(tt,0,st),Y.rotation.y=At,e.add(Y)};u(o+me-.09,(o-.09-me)/2,Se,0),u(me-l-.09,(l+.09+me)/2,Se,0),u(r,-me,a,Math.PI/2),u(r,me,a,-Math.PI/2),e.add(k(vt(me*2,.12,.12),i.plaster,0,tn-.06,Se+.05));let d=new jt({roughness:1,map:je(256,512,(U,tt,st)=>{U.fillStyle="#7e1a1c",U.fillRect(0,0,tt,st),U.strokeStyle="#d3a548",U.lineWidth=7,U.strokeRect(18,18,tt-36,st-36),U.lineWidth=2,U.strokeRect(34,34,tt-68,st-68);for(let At=80;At<st-40;At+=72)U.save(),U.translate(tt/2,At),U.rotate(Math.PI/4),U.strokeRect(-20,-20,40,40),U.fillStyle="#d3a548",U.fillRect(-7,-7,14,14),U.restore()})}),f=k(vt(1.25,.014,2.9),d,-.35,.007,-2.55);f.castShadow=!1,e.add(f);let p=.1;e.add(k(re(vt(p,ae.h+p,.16),.7),i.oak,o-p/2,(ae.h+p)/2,Se),k(re(vt(p,ae.h+p,.16),.7),i.oak,l+p/2,(ae.h+p)/2,Se),k(re(vt(ae.w+p*2,p,.18),.7),i.oak,ae.x,ae.h+p/2,Se));let _=new jt({roughness:.5,map:je(512,96,(U,tt,st)=>{U.fillStyle="#7e1a1c",U.fillRect(0,0,tt,st),U.strokeStyle=U.fillStyle="#efd28a",U.lineWidth=5,U.strokeRect(8,8,tt-16,st-16),U.font="600 54px Oswald",U.textAlign="center",U.fillText("ВЫХОДА НЕТ",tt/2,68)})});e.add(k(vt(.72,.135,.02),_,ae.x,ae.h+.2,Se+.02));let g=new bn({map:je(128,256,(U,tt,st)=>{let At=U.createLinearGradient(0,0,0,st);At.addColorStop(0,"#8d9a7a"),At.addColorStop(.55,"#a9b08c"),At.addColorStop(.56,"#3e5a49"),At.addColorStop(1,"#1f2d25"),U.fillStyle=At,U.fillRect(0,0,tt,st)})}),m=new Qt(new Le(4,3),g);m.position.set(ae.x,1.4,Se-1.5),t.add(m);let M=k(new Le(4,1.6),i.floor,ae.x,0,Se-.8,-Math.PI/2);M.castShadow=!1,e.add(M);let A=It(k(re(vt(1,2.2,.04),.7),i.oak,0,1.1,-.16));for(let U of[-.5,.5])A.add(k(re(vt(.05,2.2,.36),.7),i.oak,U,1.1,0));let E=["#7a2a22","#2d4a3a","#3a3d57","#8a6a35","#54302a","#c2b28a"].map(U=>new jt({color:U,roughness:.8}));for(let U=0;U<6;U++){let tt=.05+U*.42;if(A.add(k(re(vt(1,.04,.36),.7),i.oak,0,tt,0)),U===5)break;for(let st=-.44,At=0;st<.42;At++){let Y=.035+(At*7+U*3)%5*.009,ot=.26+(At*5+U)%4*.022;(At+U*2)%9!==5&&A.add(k(new ze(Y,ot,.22),E[(At*3+U)%6],st+Y/2,tt+.02+ot/2,.02)),st+=Y+.004}}A.position.set(2.45,0,Se+.22),e.add(A);let R=It(k(kt(.09,.11,.06),i.plaster,0,.03,0),k(Tn([[0,0],[.16,.02],[.15,.1],[.06,.17],[.055,.22]]),i.plaster,0,.06,0),k(se(.095),i.plaster,0,.35,0),k(se(.022),i.plaster,0,.34,.095));R.position.set(2.45,2.17,Se+.24),e.add(R);let S=It(k(vt(.62,.8,.5,.03),i.green,0,.4,0),k(vt(.52,.7,.03,.02),i.green,0,.4,.25),k(kt(.05,.05,.04),i.brass,-.1,.46,.28,Math.PI/2),k(vt(.03,.14,.03),i.brass,.12,.44,.28));S.position.set(-2.6,0,Se+.35),e.add(S);let x=Kc(i,d_(),.72,.9);x.position.set(-2.1,1.88,Se+.03),e.add(x);let b=Kc(i,wd("#b3231d","#f6e7c4",[["НЕ ПУЩАТЬ!",78,500]],(U,tt)=>{U.beginPath(),U.arc(tt/2,215,135,0,7),U.fill(),U.fillStyle="#b3231d",U.fillRect(tt/2-98,188,196,54)}),.42,.59);b.position.set(1.68,1.72,Se+.03),e.add(b);let D=Kc(i,wd("#e9d9b0","#8e1c18",[["СЛОВО —",66,330],["НЕ ВОРОБЕЙ:",56,400],["ВЫЛЕТИТ — СТАТЬЯ",46,462]],(U,tt)=>{U.beginPath(),U.ellipse(tt/2,170,82,56,-.2,0,7),U.fill(),U.beginPath(),U.arc(tt/2+76,118,36,0,7),U.fill(),U.beginPath(),U.moveTo(tt/2+104,106),U.lineTo(tt/2+146,118),U.lineTo(tt/2+104,132),U.fill(),U.lineWidth=11;for(let st=0;st<6;st++)U.beginPath(),U.moveTo(62+st*52,52),U.lineTo(62+st*52,258),U.stroke()}),.5,.7);D.rotation.y=-Math.PI/2,D.position.set(me-.03,1.75,-2.2),e.add(D);let w=new bn({color:"#cfe4ee"}),N=new Qt(new Le(1.6,1.55),w);N.rotation.y=Math.PI/2,N.position.set(-me-.04,1.62,-1.8),t.add(N);for(let U of[-2.6,-1.8,-1])e.add(k(vt(.07,1.6,.07),i.white,-me,1.62,U));for(let U of[.85,1.95,2.4])e.add(k(vt(.07,.07,1.66),i.white,-me,U,-1.8));e.add(k(vt(.26,.04,1.8),i.white,-me+.1,.84,-1.8));for(let U of[-1,1])for(let tt=0;tt<6;tt++)e.add(k(kt(.05,.065,1.9,10),i.red,-me+.12,1.55,-1.8+U*(.75+tt*.065)));e.add(k(kt(.018,.018,2.6),i.brass,-me+.12,2.54,-1.8,Math.PI/2));let I=new jt({color:"#2f6a35",roughness:.45,side:Ne}),C=It(k(Tn([[0,0],[.13,0],[.18,.32],[.16,.32],[.15,.27],[0,.27]]),i.red),k(kt(.012,.02,.9,8),i.dark,0,.72,0));for(let U=0;U<17;U++){let tt=U*2.4,st=k(se(.1,10,6),I,Math.cos(tt)*.17,.5+U*.044,Math.sin(tt)*.17);st.scale.set(1.35,.1,.65),st.rotation.set(0,-tt,.55),C.add(st)}C.position.set(-2.62,0,-.45),e.add(C);let B=k(Tn([[.02,.16],[.1,.14],[.26,0]]),new jt({color:"#f7e3b5",emissive:"#ffd48a",emissiveIntensity:.9,side:Ne}),0,2.72,-2.2);B.castShadow=!1,e.add(B,k(kt(.008,.008,.2),i.dark,0,2.95,-2.2)),de(e),t.add(e);let z=It(k(re(vt(ae.w,ae.h,.055),.7,!1),i.oak,ae.w/2,ae.h/2,0));for(let[U,tt]of[[.52,.72],[1.5,.92]])for(let st of[.29,.75])z.add(k(re(vt(.34,tt,.03,.014),.7),i.oak,st,U,.024));z.add(k(se(.036),i.brass,ae.w-.08,1.02,.08),k(vt(.05,.2,.012),i.brass,ae.w-.08,1,.034)),de(z),z.position.set(o,0,Se),t.add(z);let[J,W,j]=["#f3c9a0","#cfe6f2","#f08a4b","#2a3352"].map(U=>new Gt(U)),q=new Gt("#38406a");return{root:t,door:z,setDaylight(U){U<.35?w.color.lerpColors(J,W,U/.35):U<.65?w.color.copy(W):U<.9?w.color.lerpColors(W,j,(U-.65)/.25):w.color.lerpColors(j,q,(U-.9)/.1)}}}function Ad(i){let t=It(),e=It(),n=new jt({roughness:.4,map:je(512,512,(u,d)=>{let f=d/2;u.fillStyle="#f6ecd2",u.fillRect(0,0,d,d),u.strokeStyle="#8d6b24",u.lineWidth=6;for(let p of[246,172])u.beginPath(),u.arc(f,f,p,0,7),u.stroke();u.fillStyle="#23180e",u.font='700 58px "Old Standard TT"',u.textAlign="center",u.textBaseline="middle",["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((p,_)=>{u.save(),u.translate(f,f),u.rotate(_*Math.PI/6),u.fillText(p,0,-208),u.restore()});for(let p=0;p<60;p++)u.save(),u.translate(f,f),u.rotate(p*Math.PI/30),u.fillRect(-1.5,-186,3,p%5?8:15),u.restore();u.fillStyle="#8e1c18",u.font="600 25px Oswald",u.fillText("ВРЕМЯ",f,f-78),u.fillText("КАЗЁННОЕ",f,f+84)})}),s=new Qt(new pr(.21,48),n);s.position.z=.075,s.castShadow=!1,e.add(s),e.add(k(kt(.25,.27,.07,48),i.oak,0,0,.035,Math.PI/2),k(new En(.228,.024,12,56),i.gold,0,0,.075));for(let u=0;u<24;u++){let d=u/24*Math.PI*2;if(Math.sin(d)<-.75)continue;let f=u%2?.07:.12,p=.255+f/2;e.add(k(new gi(.017,f,6),i.gold,Math.cos(d)*p,Math.sin(d)*p,.03,0,0,d-Math.PI/2))}for(let u of[-1,1])for(let d=0;d<3;d++){let f=new En(.075-d*.017,.013,8,22,4.6);e.add(k(f,i.gold,u*(.2+d*.035),-.27-d*.075,.05,0,u<0?Math.PI:0,.6+d))}for(let u=-2;u<=2;u++)e.add(k(new gi(.022,.1+.05*(2-Math.abs(u)),6),i.gold,u*.05,.37+.02*(2-Math.abs(u)),.08),k(se(.017,10,8),i.red,u*.05,.43+.045*(2-Math.abs(u)),.08));e.add(k(vt(.27,.045,.07),i.gold,0,.32,.07)),e.add(k(vt(.25,.52,.05,.02),i.oak,0,-.5,.025),k(vt(.29,.035,.09),i.gold,0,-.77,.04),k(new gi(.11,.13,6),i.gold,0,-.85,.04,Math.PI)),de(e),t.add(e);let r=It(k(kt(.006,.006,.4,8),i.brass,0,-.2,0),k(kt(.06,.06,.018,28),i.brass,0,-.41,0,Math.PI/2));r.position.set(0,-.25,.085);let a=(u,d,f)=>{let p=It(k(new ze(d,u,.006),i.black,0,u/2-.02,0),k(new gi(d*1.7,.035,4),i.black,0,u-.01,0));return p.position.z=f,p},o=a(.105,.013,.084),l=a(.165,.008,.092),c=It(k(se(.036,14,10),i.red),k(se(.024,12,8),i.red,0,.034,.02),k(new gi(.009,.03,8),i.gold,0,.034,.055,Math.PI/2));c.position.set(0,.255,-.06),t.add(r,o,l,c,k(se(.014,12,8),i.gold,0,0,.098)),t.position.set(.82,1.98,-4.06);let h=0;return{root:t,bird:c,set(u,d){return o.rotation.z=-(u/720)*Math.PI*2,l.rotation.z=-(u/60)*Math.PI*2,h+=d*4.4,r.rotation.z=Math.sin(h)*.2,Math.sin(h)}}}var we=.78,Ee={x:0,z:.14,w:.3,h:.424},f_={round:[.052,40],triangle:[.068,3],approve:[.06,48]};function Rd(i,t){let e=It(),n=i==="approve"?t.green:t.desk,s={round:"#5a2a9c",square:"#c01f1f",triangle:"#1c4fa3",approve:"#177a3b"}[i],r=new jt({color:s,roughness:.5});if(i==="square")e.add(k(vt(.092,.01,.092),r,0,.005,0),k(vt(.1,.026,.1),n,0,.023,0));else{let[a,o]=f_[i],l=i==="triangle"?Math.PI:0,c=k(kt(a*.95,a*.95,.01,o),r,0,.005,0,0,l),h=k(kt(a,a,.026,o),n,0,.023,0,0,l);i==="approve"&&(c.scale.z=h.scale.z=.72),o===3&&(h.material=h.material.clone(),h.material.flatShading=!0),e.add(c,h)}return e.add(k(Tn([[0,.034],[.026,.036],[.022,.046],[.011,.062],[.012,.078],[.024,.098],[.026,.112],[.017,.127],[0,.131]],26),i==="approve"?t.gold:n)),e.add(k(kt(.0125,.0125,.007,20),t.brass,0,.066,0)),de(e),e.userData.shape=i,e}function Cd(i,t,e){let n=It(),s=.34,r=.47;n.add(k(re(vt(s,.012,r),1.5),i.oak,0,.006,0));for(let o of[-1,1])n.add(k(re(vt(.012,.055,r),1.5),i.oak,o*s/2,.028,0));n.add(k(re(vt(s,.055,.012),1.5),i.oak,0,.028,-r/2)),n.add(k(re(vt(s,.045,.012),1.5),i.oak,0,.022,r/2));let a=new jt({roughness:.5,map:je(256,48,(o,l,c)=>{o.fillStyle=e,o.fillRect(0,0,l,c),o.fillStyle="#f7ecd0",o.font="600 34px Oswald",o.textAlign="center",o.fillText(t,l/2,37)})});return n.add(k(vt(.2,.036,.004),a,0,.024,r/2+.008)),n}function p_(i){let t=It();t.add(k(Tn([[0,0],[.12,0],[.12,.02],[.095,.06],[.06,.092],[0,.094]],4),i.black,0,0,0,0,Math.PI/4));let e=It(k(kt(.052,.056,.012),i.brass),k(kt(.024,.024,.015),i.white));for(let r=0;r<10;r++){let a=.5+r*.52;e.add(k(kt(.0075,.0075,.014,12),i.black,Math.cos(a)*.039,.001,Math.sin(a)*.039))}e.position.set(0,.062,.062),e.rotation.x=.82,t.add(e);for(let r of[-1,1])t.add(k(vt(.02,.035,.05),i.brass,r*.045,.105,-.012));de(t);let n=It(k(An(.014,.15),i.black,0,.022,0,0,0,Math.PI/2));for(let r of[-1,1])n.add(k(kt(.024,.033,.036),i.black,r*.092,.002,0,0,0,r*.25),k(kt(.034,.034,.006),i.brass,r*.096,-.015,0,0,0,r*.25));de(n),n.position.set(0,.132,-.012);let s=Array.from({length:90},(r,a)=>{let o=a/89,l=a*1.1;return new L(-.1-o*.02+Math.cos(l)*.008,.018+Math.sin(l)*.008,.05-o*.17)});return t.add(k(new _r(new Cs(s),180,.0028,5),i.black)),t.add(n),{root:t,handset:n}}function m_(i){let t=It(k(Tn([[0,0],[.085,0],[.085,.014],[.03,.03],[.012,.05],[.012,.32],[0,.32]]),i.brass));t.add(k(kt(.008,.008,.2,10),i.brass,0,.32,0,0,0,Math.PI/2));let e=new jt({color:"#1f8a55",emissive:"#1c7a45",emissiveIntensity:.7,roughness:.15,side:Ne}),n=k(new Ri(.075,.075,.3,24,1,!0,Math.PI/2,Math.PI),e,0,.31,0,0,0,Math.PI/2);n.castShadow=!1;let s=k(An(.016,.16),new bn({color:"#ffeec4"}),0,.33,0,0,0,Math.PI/2);return s.castShadow=!1,t.add(n,s),{root:t,shade:e,bulb:s}}function Id(i,t){let e=It(),n=It();n.add(k(re(vt(2.56,.06,1.14,.02),.9),i.desk,0,we-.03,-.05)),n.add(k(vt(1.5,.003,.84,.001),i.leather,0,we+8e-4,-.02));for(let[I,C,B,z]of[[1.52,.012,0,-.44],[1.52,.012,0,.4],[.012,.84,-.755,-.02],[.012,.84,.755,-.02]])n.add(k(vt(I,.004,C,.001),i.gold,B,we+.001,z));n.add(k(re(vt(2.4,.66,.05),.9),i.desk,0,.39,-.55));for(let I=-2;I<=2;I++)n.add(k(re(vt(.4,.46,.03,.012),.9),i.desk,I*.46,.4,-.58));n.add(k(re(vt(.58,.7,.98),.9),i.desk,-.9,.37,-.04),k(re(vt(.58,.55,.98),.9),i.desk,.9,.29,-.04));for(let I of[.6,1.2])n.add(k(re(vt(.03,.2,.98),.9),i.desk,I,.64,-.04));for(let[I,C]of[[-.9,.58],[-.9,.34],[.9,.4],[.9,.17]])n.add(k(re(vt(.5,.19,.03),.9),i.desk,I,C,.455),k(se(.017,12,8),i.brass,I,C,.485));let s=It(),r=.52,a=.46,o=.13,l=It(k(re(vt(r,.012,a),1.5),i.oak,0,0,0),k(re(vt(.012,o,a),1.5),i.oak,-r/2,o/2,0),k(re(vt(.012,o,a),1.5),i.oak,r/2,o/2,0),k(re(vt(r,o,.012),1.5),i.oak,0,o/2,-a/2),k(re(vt(r+.05,o+.03,.025),.9),i.desk,0,o/2,a/2),k(se(.018,12,8),i.brass,0,o/2,a/2+.03));l.add(k(kt(.004,.004,.15,6),i.red,.17,.012,.13,0,.7,Math.PI/2));for(let[I,C,B]of[[.2,-.02,i.gold],[.215,.03,i.red],[.18,.035,i.green]])l.add(k(se(.012,10,8),B,I,.018,C));de(l),s.add(l);let c=new Qt(new Le(.2,.2),new bn({transparent:!0,depthWrite:!1,opacity:.8,map:je(256,256,(I,C)=>{I.strokeStyle="rgba(240,240,235,.75)",I.lineWidth=1.6;let B=z=>z/7*Math.PI/2;for(let z=0;z<=7;z++)I.beginPath(),I.moveTo(0,0),I.lineTo(Math.cos(B(z))*C,Math.sin(B(z))*C),I.stroke();for(let z=1;z<9;z++){I.beginPath();for(let J=0;J<=7;J++)I.lineTo(Math.cos(B(J))*z*28,Math.sin(B(J))*z*28);I.stroke()}})}));c.rotation.x=-Math.PI/2,c.position.set(-r/2+.106,o-.012,-a/2+.106),s.add(c);let h=k(vt(.13,.002,.085,.001),new jt({roughness:.9,map:je(256,168,(I,C,B)=>{I.fillStyle="#efe2b8",I.fillRect(0,0,C,B),I.fillStyle="#8e1c18",I.font="600 38px Oswald",I.textAlign="center",I.fillText("НЕ ТРОГАТЬ!",C/2,62),I.fillStyle="#27418a",I.font='34px "Marck Script"',I.fillText("последний раз —",C/2,108),I.fillText("1974",C/2,146)})}),-.12,.009,.15,0,.12);s.add(h);let u=It(k(vt(.15,.022,.12),i.black,0,.011,0),k(vt(.128,.01,.098),new jt({color:"#0f5a2c",roughness:.25}),0,.02,0),k(vt(.15,.115,.008),i.black,0,.075,-.062,-.25));de(u),u.position.set(.09,.008,-.02),s.add(u),s.position.set(.9,.585,.215);let d=new L(-.11,.008,.02),f=new jt({color:"#b5aa98",roughness:1,transparent:!0,opacity:.55}),p=Cd(i,"ВХОДЯЩИЕ","#7e1a1c"),_=Cd(i,"ПРОВЕРЕНО","#1f4e39");de(p),de(_);let g=p_(i),m=m_(i),M={},A={};[["round",-.13],["square",0],["triangle",.13]].forEach(([I,C])=>{M[I]=Rd(I,i),A[I]=new L(C,we+.003,-.25),M[I].position.copy(A[I]),e.add(M[I]),on(M[I],.12,.16,.12,{type:"stamp",shape:I,label:{round:"Круглая печать",square:"Квадратная печать",triangle:"Треугольная печать"}[I]},0,.075,0)}),M.approve=Rd("approve",i),M.approve.position.copy(d),s.add(M.approve);let E=k(kt(.061,.061,.004,32),f,0,.0375,0);E.scale.z=.72,M.approve.add(E);let R=It(k(kt(.046,.05,.012),i.black,0,.006,0),k(new Fn(.042,24,12,0,7,0,Math.PI/2),i.brass,0,.014,0),k(kt(.007,.007,.016,12),i.brass,0,.062,0));de(R);let S=It(k(vt(.2,.018,.1),i.black,0,.009,0),k(kt(.026,.03,.045),i.glass,-.05,.04,0),k(kt(.022,.026,.03),i.black,-.05,.034,0),k(kt(.026,.03,.045),i.glass,.05,.04,0),k(kt(.022,.026,.03),i.red,.05,.034,0),k(kt(.003,.006,.2,8),i.red,.01,.1,.01,.35,0,-.35));de(S);let x=It(k(kt(.036,.034,.1),i.glass,0,.055,0),k(kt(.032,.031,.072),i.tea,0,.042,0),k(kt(.039,.037,.055,24),i.brass,0,.032,0),k(new En(.026,.005,8,20),i.brass,.05,.036,0),k(kt(.0025,.0025,.13,6),i.brass,.01,.09,0,0,0,-.3));de(x);let b=It();for(let I=0;I<9;I++)b.add(k(new ze(.21,.011,.29),I%3?i.white:i.red,0,.006+I*.0115,0,0,Math.sin(I*5)*.09));de(b);let D=It(k(Tn([[0,0],[.05,0],[.085,.012],[.082,.015],[.05,.005],[0,.005]]),i.white)),w=k(An(.028,.06),new jt({color:"#c98235",roughness:.45}),0,.03,0,0,.5,Math.PI/2);w.scale.set(1,1,1.25),D.add(w),on(D,.2,.12,.2,{type:"lunch",label:"Съесть пирожок"},0,.04,0),D.visible=!1,de(n),e.add(n,s,p,_,g.root,m.root,R,S,x,b,D),on(p,.38,.2,.5,{type:"inbox",label:"Взять документ"},0,.08,0),on(_,.38,.2,.5,{type:"outbox",label:"Отдать в проверенные"},0,.08,0),on(g.root,.28,.22,.26,{type:"phone",label:"Телефон"},0,.09,0),on(R,.12,.1,.12,{type:"bell",label:"Вызвать секретаршу"},0,.04,0),on(m.root,.32,.42,.18,{type:"lamp",label:"Лампа"},0,.2,0),on(x,.13,.16,.12,{type:"tea",label:"Чай"},0,.07,0),on(s,.56,.17,.08,{type:"drawer",label:"Ящик"},0,.06,.25),on(s,.18,.18,.18,{type:"approve",label:"Печать «Одобрено»"},d.x,.08,d.z),on(s,.17,.12,.16,{type:"pad",label:"Смочить чернилами"},.09,.05,-.02);let N=(I,C,B,z=0)=>{I.position.set(C,we+.002,B),I.rotation.y=z};return{root:e,drawer:s,trayIn:p,trayOut:_,phone:g,lamp:m,stamps:M,stampHome:A,approveHome:d,dusty:E,web:c,bell:R,lunch:D,pie:w,teaCup:x,layout(I){let C=(B,z)=>B+(z-B)*I;N(p,C(-.52,-.36),C(-.17,-.2),.05*(1-I)),N(_,C(.52,.36),C(-.17,-.2),-.05*(1-I)),N(g.root,C(.98,.4),C(-.12,.19),-.35),N(m.root,C(-.98,-.7),-.38,.25),N(R,-.25,C(-.45,-.52)),N(S,0,-.47),N(x,C(-.86,.26),C(.12,-.52),.6),N(b,C(1.05,.9),-.42,.2),N(D,C(-.64,-.33),C(.3,.2)),m.root.updateMatrixWorld(),t.lamp.position.setFromMatrixPosition(m.root.matrixWorld).add(new L(.05,.27,.08))}}}var si=new L(.56,.5,.56),Dd=Math.PI*2,Pd=[.62,.86,1.1,1.34,1.58,1.82];function ol(i,t,e=1){let n=Math.sqrt(Math.max(0,1-(i/si.x)**2))*e;return new L(i*e,Math.sin(t)*si.y*n,-Math.cos(t)*si.z*n)}function Qc(i,t,e,n=1){let s=ol(t,e,n);i.position.copy(s);let r=new L(s.x/si.x**2,s.y/si.y**2,s.z/si.z**2).normalize();return i.quaternion.setFromUnitVectors(new L(0,0,1),r),i}var jc=(i,t=0,e=Math.PI)=>new Fn(1,72,40,0,Dd,t,e).rotateZ(-Math.PI/2).scale(si.x*i,si.y*i,si.z*i);function g_(i){let t=It(),e=je(2048,512,(p,_,g)=>{p.fillStyle="#f5f2ea",p.fillRect(0,0,_,g),p.fillStyle="rgba(110,140,190,.3)";for(let m=4;m<g;m+=14)p.fillRect(0,m,_,3);p.fillStyle="rgba(80,75,85,.28)",p.fillRect(0,g/2-11,_,2),p.fillRect(0,g/2+10,_,2);for(let m of Pd)for(let M of[-1,1])for(let A=-2;A<=2;A++){let E=(.75+m/Dd)%1*_;p.strokeStyle=`rgba(80,75,90,${.3-Math.abs(A)*.07})`,p.lineWidth=3.5,p.beginPath(),p.moveTo(E,g/2+M*6),p.quadraticCurveTo(E+A*6,g/2+M*34,E+A*22,g/2+M*82),p.stroke()}});t.add(k(jc(1),new jt({map:e,roughness:.8})));let n=[];Pd.forEach((p,_)=>{let g=Qc(It(k(kt(.0135,.0135,.007,20),i.white,0,0,0,Math.PI/2),k(kt(.0045,.0045,.009,8),i.dark,0,0,0,Math.PI/2)),0,p,1.006);if(t.add(g),n.push(g),!_)return;let m=Qc(It(),0,p-.12,1),M=k(se(1,20,12),i.dark),A=k(se(1,20,12),i.skin);M.scale.set(.019,.042,.003),A.scale.set(.015,.037,.008),M.castShadow=A.castShadow=!1,m.add(M,A),t.add(m)});let s=new Ie,r=[],a=[],o=[],l=30;for(let p=0;p<=l;p++){let _=p/l,g=2.2-_*1.42,m=.06+.1*_*_,M=_>.9?.052*(1.001-(_-.9)*10):.022+.033*_;for(let[A,E]of[[-1,1.008],[0,1.03],[1,1.008]]){let R=ol(m+A*M,g,E);r.push(R.x,R.y,R.z),a.push(A*.5+.5,_*5)}if(p)for(let A of[0,1]){let E=p*3+A,R=E-3;o.push(R,E,R+1,R+1,E,E+1)}}s.setAttribute("position",new $t(r,3)),s.setAttribute("uv",new $t(a,2)),s.setIndex(o),s.computeVertexNormals(),t.add(x_(new Qt(s,new jt({side:Ne,roughness:.5,map:je(64,64,p=>{p.fillStyle="#8d1b22",p.fillRect(0,0,64,64),p.strokeStyle="#d3a548",p.lineWidth=7,p.beginPath(),p.moveTo(0,40),p.lineTo(64,14),p.stroke(),p.lineWidth=2,p.beginPath(),p.moveTo(0,56),p.lineTo(64,30),p.stroke()},[1,1])}))));let c=.27,h=new jt({color:"#3b4259",roughness:.9,side:Ne}),u=new jt({color:"#2b3044",roughness:.8,side:Ne}),d=Math.acos(c/si.x),f=1.05;t.add(k(jc(f,0,d),h),k(jc(f,Math.PI-d,d),h));for(let p of[-1,1]){let _=new Ie,g=[],m=[],M=40;for(let E=0;E<=M;E++){let R=E/M,S=2.4-R*1.75,x=.09*(1-R)+.004,b=ol(p*(c-.012),S,f+.012),D=ol(p*(c+x),S,f+.03);if(g.push(b.x,b.y,b.z,D.x,D.y,D.z),E){let w=E*2;m.push(w-2,w-1,w,w-1,w+1,w)}}_.setAttribute("position",new $t(g,3)),_.setIndex(m),_.computeVertexNormals(),t.add(k(_,u));let A=Qc(It(k(kt(.017,.017,.008,18),i.dark,0,0,0,Math.PI/2)),p*(c+.05),.75,f+.008);t.add(A)}return t.position.set(0,.7,1.1),{root:t,buttons:n}}var x_=i=>(i.receiveShadow=!0,i);function __(i,t,e){let n=It();if(e){let s=k(se(.05,20,14),i.skin,t*.022,.1,.03);s.scale.set(.95,.72,1.15),n.add(s);for(let r=0;r<4;r++){let a=-.5+r*.5;n.add(k(An(.0135,.034),i.skin,-t*.03+t*r*.006,.072+r*.0165,-.012-r*.002,Math.PI/2-.2,0,t*(.5+a*.12)))}n.add(k(An(.0145,.04),i.skin,t*.012,.118,-.026,1.2,0,t*.75))}else{let s=k(se(.05,20,14),i.skin,0,.024,.02);s.scale.set(1,.5,1.15),n.add(s);for(let r=0;r<4;r++)n.add(k(An(.0135,.05),i.skin,(r-1.5)*.026,.017,-.052+Math.abs(r-1.3)*.008,Math.PI/2-.12,0,(r-1.5)*-.12));n.add(k(An(.015,.042),i.skin,t*-.056,.018,0,Math.PI/2,0,t*.75)),n.add(k(new En(.0135,.0032,8,18),i.gold,-t*.013,.018,-.03))}return de(n)}var ll=class{constructor(t,e,n,s){this.root=It(),this.shoulder=s,this.fist=n,this.hand=__(t,e,n),this.root.add(this.hand),this.sleeve=It(k(kt(.105,.058,1,24),t.jacket,0,.5,0)),this.cuff=de(It(k(kt(.049,.045,.06,22),t.shirt,0,.03,0),k(se(.0075,8,6),t.gold,0,.03,-.049))),this.root.add(this.sleeve,this.cuff),this.wrist=new L(n?e*.03:0,n?.1:.034,n?.07:.065)}update(){let t=this.shoulder.clone().sub(this.root.position).sub(this.wrist),e=t.length(),n=new Mn().setFromUnitVectors(new L(0,1,0),t.normalize());this.cuff.position.copy(this.wrist),this.cuff.quaternion.copy(n),this.sleeve.position.copy(this.wrist).addScaledVector(t,.045),this.sleeve.quaternion.copy(n),this.sleeve.scale.y=e}},yi={x:.27,y:we+.004,z:.36};function Ld(i){let t=It(),e=g_(i),n=new ll(i,1,!0,new L(.62,1.2,1.36)),s=new ll(i,-1,!1,new L(-.62,1.2,1.36));n.root.position.set(yi.x,yi.y,yi.z),s.root.position.set(-.3,we+.004,.4),s.hand.rotation.y=-.25,t.add(e.root,n.root,s.root),n.update(),s.update();let r={t:0,fat:1};return{root:t,belly:e,right:n,left:s,state:r,update(a){r.t+=a;let o=Math.sin(r.t*1.5)*.012;e.root.scale.set(r.fat*(1+o*.6),r.fat*(1+o),r.fat*(1+o))}}}var Gs=(i,t=.7)=>new jt({color:i,roughness:t}),cl=class{constructor(t,e,n){this.tweens=e,this.audio=n;let s=Gs("#efbf9f",.6),r=Gs("#5a2a17",.45),a=Gs("#efe3ea"),o=Gs("#6b2338",.85),l=Gs("#1a1416",.25),c=Gs("#b3182c",.35);this.root=It(),this.torso=It(),this.torso.add(k(Tn([[0,0],[.135,0],[.152,.1],[.108,.27],[.135,.42],[.13,.5],[.055,.57],[.045,.62],[0,.62]]),a,0,.82,0)),this.torso.add(k(kt(.12,.13,.035),l,0,1.08,0),k(Tn([[0,0],[.125,0],[.165,.18],[.172,.27],[.125,.47],[0,.47]]),o,0,.6,0));for(let p of[-1,1])this.torso.add(k(vt(.05,.034,.018),c,p*.028,1.385,.06,0,0,p*.35));this.torso.add(k(kt(.036,.042,.1),s,0,1.46,0)),de(this.torso);let h=this.head=It(),u=k(se(.098,28,20),s);u.scale.set(.9,1.12,.94),h.add(u);let d=k(new Fn(.11,28,16,0,7,0,1.55),r,0,.018,-.014,-.42);h.add(d,k(se(.066),r,0,.135,-.05),k(kt(.004,.004,.2,6),c,0,.14,-.05,0,.4,1.3));for(let p of[-1,1])h.add(k(new En(.0265,.004,8,24),l,p*.036,.012,.094),k(se(.0125,12,8),t.white,p*.034,.01,.081),k(se(.0072,10,8),l,p*.034,.008,.091)),h.add(k(vt(.034,.006,.006,.002),r,p*.036,.05,.088,0,0,p*.24),k(se(.01,10,8),t.gold,p*.088,-.035,0),k(kt(.0025,.0025,.085,6),l,p*.075,.014,.05,Math.PI/2,0,p*.35));h.add(k(vt(.024,.004,.004,.001),l,0,.014,.097),k(se(.0125,10,8),s,0,-.014,.096));let f=k(se(.017,12,8),c,0,-.052,.079);f.scale.set(1.15,.42,.6),h.add(f),de(h),h.position.y=1.565,this.legs=[-1,1].map(p=>{let _=de(It(k(kt(.05,.032,.62,16),s,0,-.33,0),k(vt(.062,.04,.15,.018),l,0,-.665,.03),k(kt(.012,.007,.06,8),l,0,-.665,-.045)));return _.position.set(p*.062,.7,0),_}),this.arms=[-1,1].map(p=>{let _=de(It(k(se(.052),a),k(An(.036,.2),a,0,-.13,0),k(An(.027,.2),s,0,-.34,.03,-.25),k(se(.032,14,10),s,0,-.47,.065)));return _.position.set(p*.165,1.3,0),_.rotation.z=p*.09,_}),this.carry=It(),this.carry.position.set(0,1.02,.36),this.root.add(this.torso,h,...this.legs,...this.arms,this.carry),this.root.visible=!1,this.phase=0}hold(t){return this.tweens.run(.3,e=>this.arms.forEach(n=>n.rotation.x=-(t?e:1-e)*.78))}face(t,e=.35){let n=this.root.rotation.y,s=Math.atan2(Math.sin(t-n),Math.cos(t-n));return this.tweens.run(e,r=>this.root.rotation.y=n+s*r)}async walk(t,e,n=1.7){let s=this.root.position,r=s.x,a=s.z,o=Math.hypot(t-r,e-a);if(o<.02)return;await this.face(Math.atan2(t-r,e-a),.22);let l=Math.floor(this.phase/Math.PI),c=this.phase;await this.tweens.run(o/n,h=>{s.x=r+(t-r)*h,s.z=a+(e-a)*h,this.phase=c+h*o/.42*Math.PI;let u=Math.sin(this.phase);this.legs[0].rotation.x=u*.42,this.legs[1].rotation.x=-u*.42,s.y=Math.abs(Math.cos(this.phase))*.018,this.torso.rotation.z=u*.035,this.torso.rotation.y=u*.07,this.head.rotation.z=-u*.03;let d=Math.floor(this.phase/Math.PI);d!==l&&(l=d,this.audio.step())},an.linear),this.legs.forEach(h=>h.rotation.x=0),s.y=0,this.torso.rotation.set(0,0,0)}headTop(){return new L(0,1.84,0).add(this.root.position)}};var Wr=["Всё хуйня, переделывай","Порочит честь меньшинств","Порочит честь большинства","Статья №1251","Автора на дыбу","КГ/АМ","Не пущать","В топку","Сжечь. Пепел допросить","Идейно незрело","Клевета на берёзы","Слишком много буков","Намёк понят. Автор — нет","Где мораль? Где, я спрашиваю?!","Запретить до прочтения","Вызывает мысли","Очернение серого","Смешно. Изъять","Не смешно. Посадить","Дочь нарисовала лучше","Крамола обыкновенная","Подозрительно талантливо","Между строк — пусто. Проверить","Оскорбляет чувства мебели","Разжигает. Потушить","Рукописи горят. Проверено","Ересь II категории","Мало надоев","Нет слов. И у вас не будет","Понял. Осудил","Не читал, но осуждаю","Упадничество без справки","Расстрелять запятые","Гони гонорар назад"],Xr=[{m:"вопиющий",f:"вопиющая",n:"вопиющее",p:"вопиющие"},{m:"идейно гнилой",f:"идейно гнилая",n:"идейно гнилое",p:"идейно гнилые"},{m:"махровый",f:"махровая",n:"махровое",p:"махровые"},{m:"безродный",f:"безродная",n:"безродное",p:"безродные"},{m:"бесстыжий",f:"бесстыжая",n:"бесстыжее",p:"бесстыжие"},{m:"унылый",f:"унылая",n:"унылое",p:"унылые"},{m:"подрывной",f:"подрывная",n:"подрывное",p:"подрывные"},{m:"несогласованный",f:"несогласованная",n:"несогласованное",p:"несогласованные"},{m:"антинаучный",f:"антинаучная",n:"антинаучное",p:"антинаучные"},{m:"сраный",f:"сраная",n:"сраное",p:"сраные"},{m:"тлетворный",f:"тлетворная",n:"тлетворное",p:"тлетворные"},{m:"пьяный",f:"пьяная",n:"пьяное",p:"пьяные"},{m:"двусмысленный",f:"двусмысленная",n:"двусмысленное",p:"двусмысленные"},{m:"мелкобуржуазный",f:"мелкобуржуазная",n:"мелкобуржуазное",p:"мелкобуржуазные"},{m:"преступно бодрый",f:"преступно бодрая",n:"преступно бодрое",p:"преступно бодрые"},{m:"недопустимый",f:"недопустимая",n:"недопустимое",p:"недопустимые"}],qr=[{t:"мазня",g:"f"},{t:"бред",g:"m"},{t:"хуйня",g:"f"},{t:"крамола",g:"f"},{t:"графомания",g:"f"},{t:"пасквиль",g:"m"},{t:"непотребство",g:"n"},{t:"поклёп",g:"m"},{t:"каракули",g:"p"},{t:"высер",g:"m"},{t:"словоблудие",g:"n"},{t:"ересь",g:"f"},{t:"диверсия",g:"f"},{t:"вольнодумство",g:"n"},{t:"декадентство",g:"n"},{t:"помои",g:"p"},{t:"намёки",g:"p"},{t:"самодеятельность",g:"f"}],hl=["автора на дыбу","автора в угол","автора на картошку","автора к логопеду","автору — по рукам","автора лишить карандаша","автора женить","автора — в завхозы","автора забыть","автору — валенки","автора на учёт","автора перевоспитать","автору прописать розги","автора сдать в макулатуру","автора в Союз не пущать","автора — мыть полы","мать автора — в школу","автора переписать начисто"],y_=i=>i[0].toUpperCase()+i.slice(1);function th(i,t,e){let n=t==null?null:qr[t];return[[i==null?null:Xr[i][n?n.g:"n"],n?.t].filter(Boolean).join(" "),e==null?"":hl[e]].filter(Boolean).map(y_).join(". ")}var Vs="Принято. Одобрено";var Lt=i=>document.getElementById(i),eh=i=>Math.floor(Math.random()*i),ul=class{constructor(t){this.on=t,this.phrase=Wr[0],this.shape="round",this.tags=new Map,this.timers=new Set;for(let s of Wr){let r=document.createElement("button");r.textContent=s,r.setAttribute("aria-pressed",s===this.phrase),r.onclick=()=>this.setPhrase(s),Lt("ready").append(r)}let e=(s,r)=>{Lt(s).append(new Option("—","")),r.forEach((a,o)=>Lt(s).append(new Option(a,o))),Lt(s).onchange=()=>this.composePhrase()};e("w-adj",Xr.map(s=>s.f)),e("w-noun",qr.map(s=>s.t)),e("w-author",hl),this.randomize(!1),Lt("btn-random").onclick=()=>{this.tab(!0),this.randomize()},Lt("tab-ready").onclick=()=>this.tab(!1),Lt("tab-make").onclick=()=>{this.tab(!0),this.composePhrase()},this.tab(!1,!0),document.querySelectorAll("[data-shape]").forEach(s=>s.onclick=()=>t.shape(s.dataset.shape));let n={"btn-drawer":"drawer","btn-send":"send","btn-back":"back","btn-close":"close","btn-start":"start","btn-again":"restart","btn-restart":"restart","btn-sound":"sound"};for(let[s,r]of Object.entries(n))Lt(s).onclick=()=>t[r]()}tab(t,e){Lt("tab-ready").setAttribute("aria-selected",!t),Lt("tab-make").setAttribute("aria-selected",t),Lt("ready").hidden=t,Lt("make").hidden=!t,!t&&!e&&this.setPhrase(Wr.includes(this.phrase)?this.phrase:Wr[0])}randomize(t=!0){Lt("w-adj").value=eh(Xr.length),Lt("w-noun").value=eh(qr.length),Lt("w-author").value=eh(hl.length),this.agree(),t&&this.composePhrase()}agree(){let t=qr[Lt("w-noun").value]?.g??"n";Xr.forEach((e,n)=>Lt("w-adj").options[n+1].text=e[t])}composePhrase(){this.agree();let t=n=>Lt(n).value===""?null:+Lt(n).value,e=th(t("w-adj"),t("w-noun"),t("w-author"));e||(Lt("w-noun").value=0,this.agree(),e=th(null,0,null)),this.setPhrase(e)}setPhrase(t){this.phrase=t;for(let e of Lt("ready").children)e.setAttribute("aria-pressed",e.textContent===t);this.on.phrase(t)}setShape(t,e=0){this.shape=t,document.querySelectorAll("[data-shape]").forEach(s=>s.setAttribute("aria-checked",s.dataset.shape===t));let n=t==="approve";Lt("phrases").hidden=n,Lt("approve-note").hidden=!n,n&&(Lt("approve-note").textContent=e>=3?`В руке печать «${Vs}». Она мокрая, зелёная и смотрит на вас. Ещё не поздно взять другую.`:"Печать высохла в 1974 году. Чернила в ящике, рядом с ней.")}preview(t,e=1){let n=Lt("preview").getContext("2d");n.clearRect(0,0,320,320),n.globalAlpha=e,n.drawImage(t,6,6,308,308)}show(t,e){Lt(t).hidden===e&&(Lt(t).hidden=!e)}screenFor({phase:t,view:e}){let n=t==="work";this.show("hud",t!=="title"),this.show("panel",n&&e==="doc"),this.show("btn-close",n&&e==="drawer"),document.body.classList.toggle("reading",e==="doc")}freeRect(t,e){if(t<=e){let r=Math.min(84,e*.12);return{x:0,y:r,w:t,h:e*.55-r}}let n=e<=480?330:374,s=e<=480?6:58;return{x:0,y:s,w:t-n,h:e-s-8}}text(t,e){Lt(t).textContent!==e&&(Lt(t).textContent=e)}hint(t){this.text("hint",t)}time(t){this.text("time",t)}sound(t){Lt("btn-sound").setAttribute("aria-pressed",t)}canSend(t){Lt("btn-send").disabled=!t}ready(){Lt("btn-start").disabled=!1,Lt("btn-start").textContent="Начать рабочий день"}tag(t,e,n,{hot:s=!1}={}){let r=this.tags.get(t);if(!e){r?.remove(),this.tags.delete(t);return}r||(r=document.createElement("button"),r.className="tag",r.onclick=()=>this.on.tag(t),Lt("tags").append(r),this.tags.set(t,r)),r.textContent!==e&&(r.textContent=e,r.w=0),r.classList.toggle("hot",s),r.w||(r.w=r.offsetWidth);let a=Math.min(innerWidth-r.w-6,Math.max(6,n.x-r.w/2)),o=Math.min(innerHeight-48,n.y);r.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px)`}clearTags(){for(let t of[...this.tags.keys()])this.tag(t,null)}bubble(t,e){let n=Lt("bubble");if(!t){this.show("bubble",!1);return}this.show("bubble",!0),n.textContent!==t&&(n.textContent=t,n.style.width="max-content",n.w=n.offsetWidth,n.h=n.offsetHeight);let s=Math.min(innerWidth-n.w-8,Math.max(8,e.x-n.w/2)),r=Math.max(76,e.y-n.h-14);n.style.transform=`translate(${s.toFixed(1)}px,${r.toFixed(1)}px)`}tip(t,e=0,n=0){this.show("tip",!!t),t&&(this.text("tip",t),Lt("tip").style.transform=`translate(${e+14}px,${n+18}px)`)}toast(t,e=3600){let n=document.createElement("div");for(n.className="toast",n.textContent=t,Lt("toasts").append(n);Lt("toasts").children.length>3;)Lt("toasts").firstChild.remove();this.later(()=>n.remove(),e)}later(t,e){let n=setTimeout(()=>{this.timers.delete(n),t()},e);this.timers.add(n)}async call({who:t,lines:e},n){Lt("call-who").textContent=t,this.show("call",!0);for(let[s,r]of e)await new Promise(a=>{let o=Lt("call-replies");o.replaceChildren();let l=0,c=()=>{clearInterval(this.typing),Lt("call").onclick=null,Lt("call-text").textContent=s;for(let h of r){let u=document.createElement("button");u.className="btn",u.textContent=h,u.onclick=d=>{d.stopPropagation(),a()},o.append(u)}};Lt("call").onclick=c,this.typing=setInterval(()=>{l++,Lt("call-text").textContent=s.slice(0,l),l%4===1&&new RegExp("\\p{L}","u").test(s[l]??"")&&n(),l>=s.length&&c()},34)});this.show("call",!1)}end({no:t,title:e,text:n,doc:s}){Lt("end-no").textContent=t,Lt("end-title").textContent=e,Lt("end-text").textContent=n,this.show("end-fig",!!s),s&&Lt("end-doc").getContext("2d").drawImage(s,0,0,360,509),this.show("end",!0),this.tip(null),this.bubble(null)}reset(){this.timers.forEach(clearTimeout),this.timers.clear(),clearInterval(this.typing);for(let t of["call","end","start","tip","bubble"])this.show(t,!1);Lt("toasts").replaceChildren(),this.clearTags()}};var ri=class{constructor(t=Math.random()*2**32>>>0){this.s=t>>>0}next(){let t=this.s=this.s+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/2**32}float(t=0,e=1){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.float(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}shuffle(t){let e=[...t];for(let n=e.length-1;n>0;n--){let s=this.int(0,n);[e[n],e[s]]=[e[s],e[n]]}return e}sample(t,e){return this.shuffle(t).slice(0,e)}},ji=class{constructor(t,e){this.items=t,this.rng=e,this.rest=[]}draw(){return this.rest.length||(this.rest=this.rng.shuffle(this.items),this.rest.length>1&&this.rest.at(-1)===this.last&&this.rest.reverse()),this.last=this.rest.pop()}};var v_=["Аркадий","Глафира","Иннокентий","Зинаида","Поликарп","Эльвира","Никодим","Клавдия","Ипполит","Серафима","Вольдемар","Прасковья","Тихон","Аделаида"],Nd=["Недопляс","Хмурко","Перегной","Заплетайло","Чернозуб","Кочерга","Пустовойт","Дребедень","Сипло","Полушкин-Ой","Тугодум","Невзначай","Бублик","Шаромыго","Грусть","Запечный"],nh=i=>`${i.pick(v_)} ${i.pick(Nd)}`,M_=[[["Стоит над городом заря","Мы жили, в общем-то, не зря","Корова смотрит на моря","Не трогай, милый, снегиря"],["И пахнет супом с пустыря","Начальник спит у фонаря","Мне выдали пол-октября","И ту отняли втихаря"]],[["Я шёл домой и нёс кефир","Во мне проснулся командир","Луна дырява, словно сыр","Прощай, мой жэк, прощай, мой мир"],["А мне навстречу — дезертир","Потом закончился эфир","И дождь стучит в пустой сортир","Скелет примерил мой мундир"]],[["О, Родина моя, квашня","Не жди меня, моя родня","Берёза смотрит на меня","Скрипит диван, судьбу кляня"],["И я молчу четыре дня","В кармане дырка да фигня","В душе моей идёт грызня","Сосед опять завёл коня"]],[["Трактор плачет у ворот","Кто-то умный не поймёт","Председатель воду пьёт","На столе лежит отчёт"],["А под ним — ещё народ","Снег идёт. Потом — уйдёт","Мысль пришла. Наоборот","Кот поёт и не соврёт"]],[["Свобода — это колбаса","Гляжу в пустые небеса","Молчат дремучие леса","Кукушка врёт по два часа"],["Но в очереди три часа","И чешется моя краса","Отдайте, гады, паруса","По радио — опять роса"]]];function b_(i){let t=[];for(let[e,n]of i.sample(M_,3)){let[s,r]=i.sample(e,2),[a,o]=i.sample(n,2);t.push(`${s},
${a}.
${r} —
${o}!`)}return{kind:"Стихотворение",font:"serif",center:!0,body:t.join(`

`),title:i.pick(["Осень завхоза","Моей кочегарке","К столбу","Ода протоколу","Элегия о талоне","Исповедь кефира","Не про вас"])}}var S_=`Иван вышел на крыльцо и понял что весна уже была вчера . Весна пахла соляркой и тревогой . Он вспомнил отца который всю жизнь строил забор вокруг забора .
Забор был высокий и честный как передовица . Марья смотрела в окно и видела там Ивана который смотрел на забор . Она любила забор больше чем Ивана но молчала об этом .
Ночью пришёл председатель и сказал что солнце теперь встаёт по графику . Иван не спорил потому что график был красивый . Председатель плакал и ел огурец .
Огурец хрустел как совесть . Марья вышла на крыльцо и сказала что так жить нельзя . Но так жить было можно и все жили . Трактор вспомнил молодость и завёлся сам .
Отец говорил что правда лежит в сарае под брезентом . Иван пошёл в сарай но там лежал только председатель . Весна уже была вчера сказал председатель и закрыл глаза .
Солнце смотрело на забор и не понимало зачем . Марья любила огурец и тревогу . Утром все проснулись и поняли что забор вышел на крыльцо .`,Ws;function E_(i){if(!Ws){Ws=new Map;let e=S_.split(/\s+/);e.forEach((n,s)=>{e[s+1]&&(Ws.get(n)??Ws.set(n,[]).get(n)).push(e[s+1])})}let t=[];for(;t.length<9;){let e=i.pick(Ws.get(".")),n=[];for(;e&&e!=="."&&n.length<16;)n.push(e),e=i.pick(Ws.get(e)??["."]);n.length>3&&t.push(n.join(" ").replace(/ (что|который|потому|но|зачем)(?= )/g,", $1")+".")}return{kind:"Глава из романа",font:"serif",title:i.pick(["Забор","Весна была вчера","Огурец и совесть","Тихий брезент","Крыльцо"])+`, гл. ${i.int(2,88)}`,body:"    "+t.slice(0,5).join(" ")+`
    `+t.slice(5).join(" ")}}function w_(i){let t=["бр","др","х","щ","зв","гл","мж","р","л","ш","кр","ф","т","п"],e=["ы","у","о","а","э","ю","и"],n=["л","р","щ","м","бр","","","к"],s=a=>Array.from({length:a},()=>i.pick(t)+i.pick(e)).join("")+i.pick(n),r=[];for(let a=0;a<13;a++){let o=" ".repeat(a%4*3),l=Array.from({length:i.int(1,3)},()=>s(i.int(1,2))).join(" ");r.push(o+(i.chance(.35)?l.toUpperCase()+"!":l))}return r.splice(6,0,"завод","   завод","      я — твой завод"),{kind:"Поэма (заумь)",font:"mono",title:`${s(2)}-${s(1)}`.toUpperCase(),body:r.join(`
`)}}function T_(i){let t=`гр. ${i.pick(Nd)}`,e=i.sample(["улыбался без повода","читал книгу не с той стороны","насвистывал нечто мажорное","назвал кашу «кашей» с сарказмом","долго смотрел на памятник и вздохнул","имел мнение, но сказал, что насморк","кормил голубя иностранной булкой","знает слово «экзистенциальный»"],4);return{kind:"Докладная",font:"mono",title:`О поведении ${t}`,body:`Довожу до сведения, что ${t} за отчётный период:

${e.map((n,s)=>`${s+1}) ${n};`).join(`
`)}

Свидетели: ${i.pick(["дворник","вахтёрша","лифт"])}, ${i.pick(["портрет в холле","кот Барсик","я сам"])}.

Прошу принять меры, а мне — ${i.pick(["путёвку","его комнату","спасибо","новые галоши"])}.`}}function A_(i){let t=i.pick(["кипячёной воды","табуретки","бюрократа среднего","квашеной капусты","эха в подъезде"]),e=i.pick(["на моральный облик","на приливы","на рост поголовья","на длину очереди","на международную обстановку"]),n=i.int(101,340);return{kind:"Научная статья",font:"serif",title:`Влияние ${t} ${e}`,body:`Аннотация. В работе впервые доказано то, что и так все знали. Выборка: ${i.int(2,7)} чел., из них ${i.int(8,19)} — добровольно.

Метод. Испытуемым показывали ${i.pick(["палец","график","начальника"])}. Контрольной группе — ${i.pick(["два пальца","дверь","ничего, и она обиделась"])}.

Результат. Эффект составил ${n}% (p < ${i.pick(["нормы","совести","0,5 литра"])}). Остальные ${n-100}% списаны.

Вывод. Требуется ещё одна командировка.`}}function R_(i){let[t,e]=i.sample(["СТЕПАН","ТЕНЬ ОТЦА","БУФЕТЧИЦА","ВТОРОЙ РАБОЧИЙ","ЧАЙКА","ГОЛОС ИЗ ТРУБЫ","РЕВИЗОР"],2),n=i.sample(["Ты слышишь?","Кто здесь молчал?","А где третий акт?","Зачем ты принёс ружьё?","Мы все умрём в антракте."],3),s=i.sample(["Это пар.","Третий акт вырезали. Вместе с третьим.","Оно само пришло.","Не при декорациях.","Тише. Там зритель."],3);return{kind:"Пьеса",font:"mono",title:i.pick(["Ружьё не выстрелило","Три завхоза","На дне буфета","Антракт навсегда"]),body:`Действие ${i.int(1,9)}. ${i.pick(["Котельная.","Пустая сцена. Очень пустая.","Вишнёвый склад."])}

`+n.map((r,a)=>`${t}. ${r}
${e}. ${s[a]}`).join(`
`)+`

(${i.pick(["Пауза. Длинная. Ещё длиннее.","Входит лошадь. Всё понимает.","Оба смотрят в зал с укором."])})`}}function C_(i){let t=i.sample(["вода — если дадут","лук репчатый, задумчивый","мясо (воображаемое)","лавровый лист, 1 на район","соль по совести","картофель, бывший в употреблении","сметана из воспоминаний"],4);return{kind:"Кулинарная книга",font:"serif",title:i.pick(["Суп «Надежда»","Котлета «Отчётная»","Салат «Дефицит»","Кисель «Перспектива»"]),body:`Взять:
${t.map(e=>`— ${e}`).join(`
`)}

Всё смешать, но не показывать соседям. Варить ${i.int(2,9)} ч. на медленном гневе. Помешивать против ${i.pick(["часовой стрелки","линии","воли"])}.

Подавать холодным, как взгляд администратора. Рассчитано на ${i.int(3,40)} персон или одного ${i.pick(["депутата","ревизора","поэта"])}.`}}function I_(i){return{kind:"Письмо пионера",font:"hand",title:"Дарагая ридакция!",body:`Меня завут ${i.pick(["Вова","Лида","Костик","Рая"])}, мне ${i.int(6,9)} лет. ${i.pick(["Мой папа работает забором.","У нас дома живёт бабушка и плесень.","Я нашёл в лесу дядю."])}

Кагда я вырасту, я хачу быть ${i.pick(["цензором, патаму что он толстый","трактором","начальником снега","никем, как дядя Толя"])}.

Пачему ${i.pick(["взрослые грустные, если всё харашо?","в газете все улыбаются, а в автобусе нет?","луну не выключают на ночь?"])}

Напичатайте, пажалуста. Мама не знает.`}}function P_(i){let t=["Догоним","Перевыполним","Осушим","Возглавим","Не допустим","Удвоим","Обнимем"],e=["весну","надои с крыш","график отпусков","светлое вчера","самих себя","план по вздохам","удои метро","тишину"],n=["к пятнице","любой ценой","всем подъездом","не вставая","молча","вопреки уму","и ещё раз"],[s,r,a]=[i.shuffle(t),i.shuffle(e),i.shuffle(n)];return{kind:"Лозунги к празднику",font:"mono",center:!0,title:"На утверждение, 7 шт.",body:s.map((o,l)=>`${o} ${r[l]} ${a[l]}!`).join(`

`)}}var Ud=[b_,E_,w_,T_,A_,R_,C_,I_,P_];var Be=Math.PI*2,ts=[["#e9dcc0","#c3272b","#1d1b1a","#e0a526","#2c5b7d"],["#f0e6d2","#d1495b","#00798c","#edae49","#30343f"],["#dfe3d8","#3d5a40","#a3b18a","#bc4b32","#22301f"],["#f3ddc7","#5f0f40","#9a031e","#fb8b24","#0f4c5c"],["#e8e4dc","#2d3047","#93b7be","#e0a458","#a44a3f"]],zn=(i,t,e,n)=>{i.fillStyle=n,i.fillRect(0,0,t,e)},Fi=(i,t)=>{i.beginPath(),t.forEach(([e,n],s)=>s?i.lineTo(e,n):i.moveTo(e,n)),i.closePath()};function Fd(i){let t=Float32Array.from({length:4096},()=>i.next()),e=(s,r)=>t[((s&63)<<6|r&63)&4095],n=s=>s*s*(3-2*s);return(s,r=0)=>{let a=Math.floor(s),o=Math.floor(r),l=n(s-a),c=n(r-o);return(e(a,o)*(1-l)+e(a+1,o)*l)*(1-c)+(e(a,o+1)*(1-l)+e(a+1,o+1)*l)*c}}function D_(i,t,e,n){let s=n.pick(ts);zn(i,t,e,s[0]),i.translate(t/2,e/2),i.rotate(n.float(-.6,.6));for(let r=0;r<15;r++){i.save(),i.translate(n.float(-t,t)*.36,n.float(-e,e)*.34),n.chance(.25)&&i.rotate(n.float(-1,1)),i.fillStyle=n.pick(s.slice(1));let a=n.next(),o=n.float(30,230)*(1-r/22);a<.55?i.fillRect(-o,-o*n.float(.06,.6),o*2,o*n.float(.12,.9)):a<.75?(i.beginPath(),i.arc(0,0,o*.6,0,Be),i.fill()):(Fi(i,[[-o,o*.6],[o*.8,o*.4],[0,-o]]),i.fill()),i.restore()}return{title:n.pick(["Чёрный квадрат ушёл","Композиция №7, без уважения","Белым по начальству","Супрематический обед"]),medium:"супрематизм, холст, масло"}}function L_(i,t,e,n){let s=n.pick(ts);zn(i,t,e,s[4]);let r=n.int(3,4),a=r+1,o=t/r,l=e/a;for(let c=0;c<a;c++)for(let h=0;h<r;h++){i.fillStyle=n.pick(s),i.fillRect(h*o+4,c*l+4,o-8,l-8);let u=Math.min(o,l)*.47,d=n.int(3,6);for(let f=0;f<d;f++)i.fillStyle=n.pick(s),i.beginPath(),i.ellipse(h*o+o/2+n.float(-5,5),c*l+l/2+n.float(-5,5),u*(1-f/d),u*(1-f/d)*n.float(.92,1.05),0,0,Be),i.fill()}return{title:n.pick(["Глаза коллектива","Двенадцать мнений (лишние)","Мишени","Собрание жильцов"]),medium:"абстракция, гуашь"}}function N_(i,t,e,n){let s=Fd(n),r=n.chance(.35),a=r?230:n.pick([15,30,200,330]),o=i.createLinearGradient(0,0,0,e*.7);o.addColorStop(0,`hsl(${a},45%,${r?14:58}%)`),o.addColorStop(1,`hsl(${a+25},65%,${r?34:84}%)`),zn(i,t,e,o),i.fillStyle=r?"#f3ecc8":"#fff1c9",i.beginPath(),i.arc(t*n.float(.2,.8),e*n.float(.14,.32),n.float(34,66),0,Be),i.fill();for(let l=0;l<6;l++){let c=e*(.42+l*.095),h=170-l*22,u=n.float(0,40);i.fillStyle=`hsl(${a+100+l*6},${18+l*5}%,${(r?30:62)-l*(r?4:8)}%)`,i.beginPath(),i.moveTo(0,e);for(let d=0;d<=t;d+=6)i.lineTo(d,c-h*(s(d/(170-l*14)+u,l*7)-.35)-14*s(d/22+u,l));i.lineTo(t,e),i.fill()}for(let l=0,c=n.int(3,7);l<c;l++){let h=n.float(20,t-20),u=n.float(9,20),d=e*n.float(.12,.35);i.fillStyle="#e9e6da",Fi(i,[[h-u/2,e],[h+u/2,e],[h+u/4,d],[h-u/4,d]]),i.fill(),i.fillStyle="#26231f";for(let f=d;f<e;f+=n.float(16,50))i.fillRect(h-u/2+n.float(0,u/2),f,u*.5,3.5);for(let f=0;f<90;f++)i.fillStyle=`hsla(${n.float(45,105)},45%,${r?28:46}%,.55)`,i.beginPath(),i.ellipse(h+n.float(-75,75),d+n.float(-60,170),11,6,n.float(0,3),0,Be),i.fill()}return{title:n.pick(["Клевета на берёзы","Родной простор, вид из очереди","Закат завода","Утро без разрешения"]),medium:"пейзаж, масло"}}function U_(i,t,e,n){let s=n.pick(ts);zn(i,t,e,s[0]);for(let h=0;h<26;h++){let u=n.float(0,t),d=n.float(0,e),f=n.float(70,210);i.globalAlpha=.5,i.fillStyle=n.pick(s),Fi(i,[[u,d-f],[u+f,d+n.float(-f,f)],[u-f*.7,d+f*.7]]),i.fill()}i.globalAlpha=1,i.lineWidth=7,i.lineJoin="round",i.strokeStyle="#1b1715";let r=t/2,a=e*.46,o=t*n.float(.27,.34),l=e*n.float(.28,.34),c=Array.from({length:11},(h,u)=>{let d=u/11*Be,f=n.float(.86,1.16);return[r+Math.cos(d)*o*f,a+Math.sin(d)*l*f]});i.fillStyle=s[1],Fi(i,[[r-o*1.5,e],[r-o*.5,a+l*.8],[r+o*.5,a+l*.8],[r+o*1.6,e]]),i.fill(),i.stroke(),c.forEach((h,u)=>{i.fillStyle=n.pick(["#e8b98f","#c98a5e",s[3],"#f1d6b4",s[2]]),Fi(i,[[r,a],h,c[(u+1)%11]]),i.fill()}),Fi(i,c),i.stroke();for(let h of[-1,1]){let u=r+h*o*.42,d=a-l*n.float(.02,.36),f=n.float(24,52);i.fillStyle="#f7f1e3",i.beginPath(),i.ellipse(u,d,f,f*n.float(.5,1),n.float(-.5,.5),0,Be),i.fill(),i.stroke(),i.fillStyle="#1b1715",i.beginPath(),i.arc(u+n.float(-9,9),d,f*.36,0,Be),i.fill(),i.beginPath(),i.moveTo(u-f,d-f*1.3),i.lineTo(u+f,d-f*n.float(.9,1.9)),i.stroke()}return i.beginPath(),i.moveTo(r-8,a-l*.2),i.lineTo(r+o*n.float(.2,.42),a+l*.26),i.lineTo(r-18,a+l*.27),i.stroke(),i.fillStyle="#9a1b1b",i.beginPath(),i.ellipse(r+n.float(-28,28),a+l*.56,o*.36,n.float(10,32),n.float(-.3,.3),0,Be),i.fill(),i.stroke(),{title:n.pick(["Портрет министра (сходство!)","Тёща, вид одновременно","Автопортрет до зарплаты","Ударник, разобранный на части"]),medium:"кубизм, холст"}}function F_(i,t,e,n){let s=n.pick(ts),r=Fd(n);zn(i,t,e,s[4]),i.lineCap="round";for(let a=0;a<620;a++){let o=n.float(0,t),l=n.float(0,e);i.strokeStyle=n.pick(s),i.lineWidth=n.float(1.5,8),i.globalAlpha=.75,i.beginPath(),i.moveTo(o,l);for(let c=0;c<26;c++){let h=r(o/180,l/180)*Be*1.7;o+=Math.cos(h)*9,l+=Math.sin(h)*9,i.lineTo(o,l)}i.stroke()}return i.globalAlpha=1,{title:n.pick(["Ветер перемен (северный)","Мысли до протокола","Шерсть времени","Куда всё катится"]),medium:"поток сознания, темпера"}}function B_(i,t,e,n){zn(i,t,e,"#f1ece0");let s=["#c8261c","#1f4e9c","#edc22e","#f1ece0","#f1ece0","#f1ece0","#dcd6c6"];return(function r(a,o,l,c,h){if(h&&Math.max(l,c)>130&&(h>3||n.chance(.8))){let u=n.float(.28,.72);l>c?(r(a,o,l*u,c,h-1),r(a+l*u,o,l*(1-u),c,h-1)):(r(a,o,l,c*u,h-1),r(a,o+c*u,l,c*(1-u),h-1))}else i.fillStyle=n.pick(s),i.fillRect(a,o,l,c),i.lineWidth=13,i.strokeStyle="#171513",i.strokeRect(a,o,l,c)})(0,0,t,e,6),{title:n.pick(["План эвакуации совести","Коммуналка, вид сверху","Решётка (намёк?)","Окно в никуда"]),medium:"неопластицизм, эмаль"}}function O_(i,t,e,n){let s=i.createRadialGradient(t/2,e*.4,40,t/2,e*.4,e*.75);s.addColorStop(0,n.pick(["#f6d9a0","#e8a87c","#cfe0dc"])),s.addColorStop(1,n.pick(["#5e3a4a","#33424f","#6b2f22"])),zn(i,t,e,s),i.lineCap="round";let r=n.float(.28,.55);return(function a(o,l,c,h,u){let d=o+Math.cos(c)*h,f=l+Math.sin(c)*h;if(i.strokeStyle="#1c1412",i.lineWidth=u*2.7,i.beginPath(),i.moveTo(o,l),i.lineTo(d,f),i.stroke(),u<=1){n.chance(.35)&&(i.fillStyle=n.pick(["#c3272b","#e0a526","#8c1c13"]),i.beginPath(),i.arc(d,f,n.float(4,11),0,Be),i.fill());return}for(let p of[-1,1])a(d,f,c+p*r+n.float(-.2,.2),h*n.float(.68,.84),u-1)})(t/2,e,-Math.PI/2,e*.21,9),{title:n.pick(["Древо познания (не согласовано)","Родословная доносчика","Дуб. Просто дуб","Нервы редактора"]),medium:"символизм, тушь"}}function k_(i,t,e,n){let s=n.pick(ts);zn(i,t,e,s[0]),i.lineCap="round";for(let r=0;r<65;r++){let a=n.float(0,t),o=n.float(0,e),l=n.float(0,Be);i.strokeStyle=i.fillStyle=n.pick(s.slice(1));for(let c=0;c<34;c++){l+=n.float(-.7,.7);let h=a+Math.cos(l)*24,u=o+Math.sin(l)*24;i.lineWidth=n.float(1,9),i.beginPath(),i.moveTo(a,o),i.lineTo(h,u),i.stroke(),a=h,o=u,n.chance(.12)&&(i.beginPath(),i.arc(a+n.float(-26,26),o+n.float(-26,26),n.float(2,13),0,Be),i.fill())}}return{title:n.pick(["Уронил и подписал","Ремонт в душе","Взрыв на складе чувств","Без названия и без стыда"]),medium:"живопись действия, что было"}}function z_(i,t,e,n){let a=n.pick([90,150,30,105,73]),o=n.pick(ts),l=t/79,c=e/103,h=Array.from({length:81},(u,d)=>d===40?1:+n.chance(.12));zn(i,t,e,o[4]);for(let u=0;u<52;u++){for(let d=0;d<40;d++)if(h[d]){i.fillStyle=o[(d+u)%3?1:3];for(let f of[d,78-d])for(let p of[u,102-u])i.fillRect(f*l,p*c,l+.6,c+.6)}h=h.map((d,f)=>a>>((h[f-1]??0)<<2|d<<1|(h[f+1]??0))&1)}return i.strokeStyle=o[0],i.lineWidth=12,i.strokeRect(22,22,t-44,e-44),{title:n.pick(["Ковёр с умыслом","Узор, похожий на что-то","Гобелен «Очередь»","Орнамент (шифр?)"]),medium:"клеточный автомат, шерсть"}}function H_(i,t,e,n){let s=n.pick(ts);zn(i,t,e,s[4]),i.fillStyle=s[2],i.globalAlpha=.5,i.fillRect(0,0,t*n.float(.3,.6),e*.62),i.globalAlpha=1,i.fillStyle=s[0],Fi(i,[[0,e*.6],[t,e*.55],[t,e],[0,e]]),i.fill();let r=(l,c,h,u)=>{let d=i.createRadialGradient(l-h*.35,c-h*.4,h*.1,l,c,h);return d.addColorStop(0,"#fff3d6"),d.addColorStop(.25,u),d.addColorStop(1,"#1d1210"),d},a=t*n.float(.24,.42),o=e*.72;i.fillStyle=n.pick(["#2f5d3a","#5c3b1e","#31506b"]),i.beginPath(),i.moveTo(a-58,o),i.lineTo(a-58,o-250),i.quadraticCurveTo(a-54,o-320,a-20,o-345),i.lineTo(a-20,o-450),i.lineTo(a+20,o-450),i.lineTo(a+20,o-345),i.quadraticCurveTo(a+54,o-320,a+58,o-250),i.lineTo(a+58,o),i.fill(),i.fillStyle="#efe6cf",i.fillRect(a-50,o-215,100,105),i.fillStyle="#9a1b1b",i.font="600 32px Oswald",i.textAlign="center",i.fillText(n.pick(["КЕФИР","40°","УКСУС","ЯД"]),a,o-150),i.fillStyle="rgba(255,255,255,.22)",i.fillRect(a-45,o-245,9,225);for(let l=0,c=n.int(3,6);l<c;l++){let h=n.float(42,72),u=t*.45+l*n.float(55,78),d=e*n.float(.71,.82);i.fillStyle="rgba(0,0,0,.25)",i.beginPath(),i.ellipse(u+14,d+h*.85,h*1.1,h*.28,0,0,Be),i.fill(),i.fillStyle=r(u,d,h,n.pick(["#c3272b","#d98a1f","#7a9a2e"])),i.beginPath(),i.arc(u,d,h,0,Be),i.fill()}return i.save(),i.translate(t*.4,e*.9),i.rotate(-.12),i.fillStyle="#8fa3ad",i.strokeStyle="#26313a",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,185,40,0,0,Be),i.fill(),i.stroke(),Fi(i,[[170,0],[245,-45],[245,45]]),i.fill(),i.stroke(),i.fillStyle="#fff",i.beginPath(),i.arc(-140,-8,11,0,Be),i.fill(),i.stroke(),i.restore(),{title:n.pick(["Натюрморт с намёком","Ужин холостяка","Селёдка смотрит","Завтрак вместо отчёта"]),medium:"натюрморт, масло"}}function G_(i,t,e,n){zn(i,t,e,"#f6f1e2"),i.lineCap="round",i.lineJoin="round";let s=(c,h,u=8)=>{i.strokeStyle=h,i.lineWidth=u,i.beginPath(),c.forEach(([d,f],p)=>{let _=d+n.float(-6,6),g=f+n.float(-6,6);p?i.lineTo(_,g):i.moveTo(_,g)}),i.stroke()},r=(c,h,u,d)=>s(Array.from({length:19},(f,p)=>[c+Math.cos(p/18*Be)*u,h+Math.sin(p/18*Be)*u]),d);for(let c=0;c<46;c++)s([[c*t/45,e*.86],[c*t/45+9,e*.8]],"#4c9a3f",7);r(t*.84,e*.13,56,"#e7a913");for(let c=0;c<9;c++){let h=c/9*Be;s([[t*.84+Math.cos(h)*72,e*.13+Math.sin(h)*72],[t*.84+Math.cos(h)*112,e*.13+Math.sin(h)*112]],"#e7a913")}s([[60,e*.8],[60,e*.5],[255,e*.5],[255,e*.8],[60,e*.8]],"#8a4b2a"),s([[42,e*.5],[158,e*.34],[275,e*.5]],"#c3272b",10),s([[125,e*.57],[190,e*.57],[190,e*.65],[125,e*.65],[125,e*.57]],"#2c5b9d");let a=t*.63,o=e*.52,l=n.float(85,125);return r(a,o-l*1.3,48,"#26231f"),r(a,o,l,"#26231f"),r(a,o,l*.94,"#8a6fb0"),s([[a-24,o-l*1.3],[a-17,o-l*1.3]],"#26231f",11),s([[a+17,o-l*1.3],[a+24,o-l*1.3]],"#26231f",11),s([[a-24,o-l*1.3+27],[a,o-l*1.3+14],[a+24,o-l*1.3+27]],"#c3272b",7),s([[a-l,o-20],[a-l-65,o-85]],"#26231f"),s([[a+l,o-20],[a+l+40,o-75]],"#26231f"),s([[a-30,o+l],[a-34,e*.82]],"#26231f"),s([[a+30,o+l],[a+34,e*.82]],"#26231f"),i.fillStyle="#c3272b",i.font='60px "Marck Script"',i.textAlign="center",i.fillText(n.pick(["ДЯДЯ ЦЕНЗОР","ОН ВСЁ ЗАПРЕТИЛ","МОЙ ПАПА НАЧАЛЬНИК"]),t/2,e*.95),{title:n.pick(["Рисунок с утренника","Дядя, который не улыбается","Моя семья (без справки)"]),medium:"карандаш, 6 лет"}}var Bd=[D_,L_,N_,U_,F_,B_,O_,k_,z_,H_,G_];var He=720,vi=1018,V_={serif:'"Old Standard TT"',mono:'"PT Mono"',hand:'"Marck Script"'};function Od(i,t,e){let n=[];for(let s of t.split(`
`)){let r=s.match(/^ */)[0],a=!0;for(let o of s.trim().split(" ")){let l=a?r+o:`${r} ${o}`;!a&&i.measureText(l).width>e?(n.push(r),r=o):r=l,a=!1}n.push(r)}return n}function W_(i,t){let[e,n]=[He,vi];i.fillStyle=t.pick(["#f1e8d2","#ece2c8","#f3eddd","#e9dfc9"]),i.fillRect(0,0,e,n);for(let r=0;r<500;r++)i.fillStyle=`rgba(${t.chance(.5)?"90,60,20":"255,255,255"},${t.float(.03,.12)})`,i.fillRect(t.float(0,e),t.float(0,n),t.float(1,12),t.float(1,2));let s=i.createRadialGradient(e/2,n/2,n*.35,e/2,n/2,n*.72);s.addColorStop(0,"rgba(120,80,30,0)"),s.addColorStop(1,"rgba(120,80,30,.2)"),i.fillStyle=s,i.fillRect(0,0,e,n),t.chance(.4)&&(i.strokeStyle="rgba(110,60,15,.24)",i.lineWidth=6,i.beginPath(),i.arc(t.float(80,e-80),t.float(500,n-80),74,t.float(0,2),t.float(5,6.2)),i.stroke())}function X_(i,t,e){let n=t.textGen(t),s=nh(t),r=56,a=He-r*2;W_(i,t),i.fillStyle="#140e08",i.font='400 20px "PT Mono"',i.textAlign="left",i.fillText("В ГЛАВЦЕНЗУРУ",r,62),i.textAlign="right",i.fillText(`вх. № ${e}`,He-r,62),i.fillRect(r,76,a,2),i.fillRect(r,81,a,1),i.textAlign="center",i.fillStyle="#7a4b2a",i.fillText(n.kind.toUpperCase(),He/2,120),i.fillStyle="#0f0a06";let o=48,l;do i.font=`700 ${o}px "Old Standard TT"`,l=Od(i,n.title,a),o-=3;while(l.length>2&&o>24);l.forEach((p,_)=>i.fillText(p,He/2,172+_*o*1.1));let c=172+l.length*o*1.1+18,h=vi-118,u=n.font==="hand"?42:n.font==="mono"?30:36,d,f;do u-=1,i.font=`400 ${u}px ${V_[n.font]}`,f=u*1.24,d=Od(i,n.body,a);while(d.length*f>h-c&&u>15);return i.fillStyle=i.strokeStyle=n.font==="hand"?"#142c78":"#0f0a06",i.lineWidth=n.font==="serif"?.9:.6,i.textAlign=n.center?"center":"left",d.forEach((p,_)=>{let g=n.center?He/2:r,m=c+u+_*f;i.fillText(p,g,m),i.strokeText(p,g,m)}),i.textAlign="left",i.fillStyle="#140e08",i.font='400 20px "PT Mono"',i.fillText("Автор:",r,vi-52),i.fillStyle="#142c78",i.font='40px "Marck Script"',i.fillText(s,r+88,vi-50),{...n,author:s}}function q_(i,t){let e=vi-104,n=nh(t);i.save(),i.beginPath(),i.rect(0,0,He,e),i.clip();let s=t.artGen(i,He,e,t);i.restore(),i.save(),i.globalAlpha=.03;for(let o=0;o<e;o+=4)i.fillStyle=o%8?"#000":"#fff",i.fillRect(0,o,He,2);for(let o=0;o<He;o+=4)i.fillStyle=o%8?"#000":"#fff",i.fillRect(o,0,2,e);i.restore();let r=i.createLinearGradient(0,e,0,vi);r.addColorStop(0,"#d9b45c"),r.addColorStop(.5,"#f0d791"),r.addColorStop(1,"#b48b36"),i.fillStyle=r,i.fillRect(0,e,He,104),i.fillStyle="#2b1c0a",i.textAlign="center";let a=38;do i.font=`700 ${--a}px "Old Standard TT"`;while(i.measureText(`«${s.title}»`).width>He-50);return i.fillText(`«${s.title}»`,He/2,e+46),i.font='400 21px "PT Mono"',i.fillText(`${n}. ${s.medium}`,He/2,e+82,He-40),{...s,kind:"Картина",author:n}}var dl=class{constructor(){this.rng=new ri,this.texts=new ji(Ud,this.rng),this.arts=new ji(Bd,this.rng),this.no=this.rng.int(1200,8800)}make(t=this.rng.chance(.48)){let e=document.createElement("canvas");e.width=He,e.height=vi;let n=e.getContext("2d"),s=new ri(this.rng.next()*2**32>>>0);s.textGen=t?null:this.texts.draw(),s.artGen=t?this.arts.draw():null;let r=t?q_(n,s):X_(n,s,++this.no);return{canvas:e,ctx:n,meta:r,isArt:t}}};var ln=640,oe=ln/2,Hn=Math.PI*2,Yr={round:{name:"Круглая",ink:"#5a2a9c",size:400},square:{name:"Квадратная",ink:"#c01f1f",size:390},triangle:{name:"Треугольная",ink:"#1c4fa3",size:480},approve:{name:"«Одобрено»",ink:"#177a3b",size:440}};function fl(i,t,e,n,s){let r=t.toUpperCase().split(" ");for(let a=128;a>14;a-=2){i.font=`600 ${a}px Oswald`;let o=a*1.08;for(let l=1;l*o<=n-e&&l<=8;l++){let c=(e+n-l*o)/2,h=[],u=0;for(let d=0;d<l&&u<r.length;d++){let f=s(c+d*o,c+(d+1)*o),p="";for(;u<r.length;){let _=p?`${p} ${r[u]}`:r[u];if(i.measureText(_).width>f)break;p=_,u++}h.push(p)}if(u===r.length&&h.every(Boolean)&&h.length===l)return{size:a,lh:o,y0:c,lines:h}}}return{size:14,lh:15,y0:e,lines:[t.toUpperCase()]}}function Y_(i,t,e,n,s){[...t].forEach((r,a)=>{i.save(),i.translate(oe,oe),i.rotate(n+a*s),i.fillText(r,0,-e),i.restore()})}var pl=(i,t,e,n)=>{i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,a=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*a,e+Math.sin(r)*a)}i.fill()},kd=(i,t,e)=>{i.beginPath();for(let n=0;n<3;n++){let s=-Math.PI/2+n*Hn/3;i.lineTo(oe+Math.cos(s)*t,e+Math.sin(s)*t)}i.closePath(),i.stroke()};function ih(i,t,{wear:e=1,date:n=""}={}){let s=document.createElement("canvas");s.width=s.height=ln;let r=s.getContext("2d"),a=new ri;r.fillStyle=r.strokeStyle=Yr[i].ink,r.textAlign="center",r.textBaseline="alphabetic",r.lineJoin="round";let o;if(i==="square")r.lineWidth=16,r.strokeRect(22,22,ln-44,ln-44),r.lineWidth=5,r.strokeRect(44,44,ln-88,ln-88),r.fillRect(44,520,ln-88,5),r.font="600 40px Oswald",r.fillText(`ГЛАВЦЕНЗУРА  ${n}`,oe,572,520),o=fl(r,t,62,506,()=>500);else if(i==="round"){r.lineWidth=14,r.beginPath(),r.arc(oe,oe,306,0,Hn),r.stroke(),r.lineWidth=5,r.beginPath(),r.arc(oe,oe,238,0,Hn),r.stroke(),r.font="600 42px Oswald";let h="★ ГЛАВЦЕНЗУРА ★ ОТДЕЛ ИСКОРЕНЕНИЯ ";Y_(r,h,256,0,Hn/h.length),o=fl(r,t,oe-185,oe+185,(u,d)=>2*Math.sqrt(Math.max(0,222**2-Math.max(Math.abs(u-oe),Math.abs(d-oe))**2)))}else i==="triangle"?(r.lineWidth=15,kd(r,372,408),r.lineWidth=5,kd(r,330,408),pl(r,oe,182,44),o=fl(r,t,236,560,d=>Math.max(0,(d-18)/585*676-118))):(r.lineWidth=12,r.beginPath(),r.ellipse(oe,oe,308,218,0,0,Hn),r.stroke(),r.lineWidth=5,r.beginPath(),r.ellipse(oe,oe,284,194,0,0,Hn),r.stroke(),pl(r,oe,176,34),pl(r,oe-60,192,18),pl(r,oe+60,192,18),r.font="600 34px Oswald",r.fillText("ВПЕРВЫЕ С 1974 ГОДА",oe,464),o=fl(r,t,218,420,()=>470));r.font=`600 ${o.size}px Oswald`,o.lines.forEach((h,u)=>r.fillText(h,oe,o.y0+u*o.lh+o.size*.92)),r.globalCompositeOperation="destination-out";for(let h=0;h<1500*e;h++)r.globalAlpha=a.float(.2,.9),r.beginPath(),r.arc(a.float(0,ln),a.float(0,ln),a.float(.6,3),0,Hn),r.fill();let l=a.float(0,Hn),c=r.createLinearGradient(oe-Math.cos(l)*oe,oe-Math.sin(l)*oe,oe+Math.cos(l)*oe,oe+Math.sin(l)*oe);return c.addColorStop(0,`rgba(0,0,0,${.5*e})`),c.addColorStop(.45,"rgba(0,0,0,0)"),r.globalAlpha=1,r.fillStyle=c,r.fillRect(0,0,ln,ln),s}function zd(i,t,e,n,s,r,a=.9,o=!1){let l=Yr[e].size,c=new ri;if(i.save(),i.translate(n,s),i.rotate(r),o){let h=document.createElement("canvas");h.width=h.height=ln;let u=h.getContext("2d");u.drawImage(t,0,0),u.globalCompositeOperation="source-in",u.fillStyle="#fbf3df",u.fillRect(0,0,ln,ln),i.globalAlpha=a*.75;for(let d=0;d<10;d++){let f=d/10*Hn;i.drawImage(h,-l/2+Math.cos(f)*5,-l/2+Math.sin(f)*5,l,l)}}if(i.globalAlpha=a*(o?1:.55),i.drawImage(t,-l/2,-l/2,l,l),i.globalCompositeOperation="multiply",i.globalAlpha=a*.8,i.drawImage(t,-l/2,-l/2,l,l),i.globalAlpha=a*.25,i.drawImage(t,-l/2+4,-l/2+3,l,l),a>.5){i.globalAlpha=.8,i.fillStyle=Yr[e].ink;for(let h=0;h<12;h++){let u=c.float(0,Hn),d=l*c.float(.44,.62);i.beginPath(),i.arc(Math.cos(u)*d,Math.sin(u)*d,c.float(1,5),0,Hn),i.fill()}}i.restore()}var Hd=[{who:"Товарищ Верхний",lines:[["Алло. Это вы там… одобрили?",["Рука дрогнула","Мне понравилось"]],["Сорок лет. Сорок лет отдел ничего не одобрял. У нас на этом держалась вентиляция.",["Я всё исправлю!","А что с вентиляцией?"]],["Поздно. Автор уже счастлив. Вы понимаете, что вы наделали?",["Понимаю…","Счастлив? Какой ужас"]],["Сдайте печать, стул и живот. Живот казённый.",["Положить трубку"]]],end:"Вас сняли с должности за одобрение в особо крупном размере. Живот сдан по описи."},{who:"Министерство Недопущения",lines:[["Говорит Министерство. У нас тут лампочка загорелась. Зелёная. Мы даже не знали, что она есть.",["Это не я","Красивая хоть?"]],["Электрик плачет. Он говорит, что провод вёл прямо к вашей совести.",["Там давно обрыв","Перережьте"]],["Уже. Вас переводят. Вы теперь будете… творить.",["Только не это!","Положить трубку"]]],end:"Вас перевели в поэты. Завтра в 9:00 ваша первая рукопись ляжет на этот самый стол."},{who:"Голос без фамилии",lines:[["…",["Алло?","Кто это?"]],["Мы прочли то, что вы одобрили. Всем кабинетом. Вслух.",["И как?","Я не читал!"]],["Полковник смеялся. Полковник не смеялся с рождения. Его увезли.",["Соболезную","Дать вторую часть?"]],["Оставайтесь на месте. За вами уже выехала критика.",["Положить трубку"]]],end:"За вами приехала критика. Она была конструктивной, и это самое страшное."},{who:"Мама",lines:[["Сынок, мне соседка сказала, что ты сегодня кому-то разрешил.",["Мам, я на работе","Кто проболтался?"]],["Я не так тебя воспитывала. Дед твой за всю жизнь одно «ладно» сказал, и то во сне.",["Мама…","Прости, мам"]],["Иди домой. Суп остыл. И печать свою зелёную выкинь, пока отец не видел.",["Положить трубку"]]],end:"Вас забрала мама. Рабочий день окончен досрочно, компот не положен."}],Gd=["Свежая крамола, Пал Палыч.","Авторы в коридоре. Дрожат.","Вот. Местами рифмуется.","Принесла. Осторожно, оно с идеей.","Тут один написал… сами увидите.","Срочное. Лежало с марта.","Это из самотёка. Само притекло.","Говорят, шедевр. Я бы проверила.","Краска ещё не высохла. Совесть тоже.","Художник просил бережно. Я уронила дважды.","Почта. Мешок я оставила внизу."],Vd=["Забираю. Автор уже плачет.","Отнесу в печь… в печать, простите.","Ой, как вы его!","Строго. Но справедливо. Но строго.","Подошью в дело.","Передам родственникам."],Wd=["Работайте, Пал Палыч, работайте.","Лоток полон. Культура стоит.","Я потом зайду."],Xd="Обед, Пал Палыч. Пирожок с ливером. Не одобрять — съесть.",qd=["Из коридора: «За что?!»","Из коридора: глухой удар лбом о дверь","Из коридора: «Я перепишу! Я всё перепишу!»","Из коридора: тихое рыдание ямбом","Из коридора: «А в журнал „Крот“ меня взяли!»","Из коридора: кто-то ест рукопись","Из коридора: «Мама была права, надо было в стоматологи»","Из коридора: шаги. Уходит. Вернулся. Уходит."],Yd=["Культура снова спасена от самой себя.","Ни одна мысль не прошла. Некоторые пытались.","Авторы разошлись по домам и другим инстанциям.","Завтра принесут ещё. Они всегда приносят ещё.","Печать остыла. Совесть не нагревалась."];var ml=class{constructor(t,e,n){Object.assign(this,t),this.stamps=[],this.approved=!1,this.tex=new pi(this.canvas),this.tex.colorSpace=Ce,this.tex.anisotropy=n,this.mat=new jt({map:this.tex,color:this.isArt?"#e6e6e6":"#d4d4d8",roughness:this.isArt?.6:.92,envMapIntensity:.5}),this.height=this.isArt?.016:.004;let s=new Le(Ee.w,Ee.h,this.isArt?1:10,this.isArt?1:14);if(s.rotateX(-Math.PI/2),!this.isArt){let r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a)/Ee.w,l=r.getZ(a)/Ee.h;r.setY(a,.0014*Math.sin(o*9+l*6)+.05*Math.max(0,o-l-.72))}s.computeVertexNormals()}if(this.sheet=k(s,this.mat,0,this.isArt?.009:.0025,0),this.sheet.castShadow=this.isArt,this.root=It(this.sheet),this.isArt){let a=Ee.w+.017,o=Ee.h+.017;this.root.add(k(vt(a+.017,.018,.017,.005),e.gold,0,.009,-o/2),k(vt(a+.017,.018,.017,.005),e.gold,0,.009,o/2),k(vt(.017,.018,o,.005),e.gold,-a/2,.009,0),k(vt(.017,.018,o,.005),e.gold,a/2,.009,0))}this.hit=on(this.root,Ee.w,.03,Ee.h,{type:"doc",label:"Вернуться к документу"},0,.01,0)}toPixels(t){return[t.x*He,(1-t.y)*vi]}dispose(){this.root.removeFromParent(),this.root.traverse(t=>t.geometry?.dispose()),this.tex.dispose(),this.mat.dispose(),this.canvas.width=this.canvas.height=0}};var Gn=(i,t,e)=>i+(t-i)*e,$_=i=>Math.min(1,Math.max(0,i)),$r=i=>$_((1.35-i)/.75);function $d(i){let t=$r(i);return{pos:[0,Gn(1.72,1.86,t),Gn(1.5,1.74,t)],target:[0,Gn(.66,.56,t),-1.2],fov:Gn(61,71,t)}}function Jd(i,t,e){let s=72*Math.PI/180,r=Math.tan(38*Math.PI/360),o=Math.max((Ee.h+.05)*t/e.h,(Ee.w+.05)*t/e.w)/(2*r);return{pos:[Ee.x,we+Math.sin(s)*o,Ee.z+Math.cos(s)*o],target:[Ee.x,we,Ee.z],fov:38,ox:(e.x+e.w/2)/i-.5,oy:(e.y+e.h/2)/t-.5}}function Zd(i){let t=$r(i);return{pos:[.88,Gn(1.42,1.62,t),Gn(1,1.08,t)],target:[.88,.62,.62],fov:Gn(44,52,t)}}function Kd(i,t){let e=$r(t);return{pos:[Gn(.25,.12,e),Gn(1.35,1.55,e),Gn(.85,1.15,e)],target:[i.x-.05,we+.02,i.z],fov:Gn(42,52,e),oy:-.08}}var sh=540,gl=1080,J_=1,es=3,Z_=4,rh=-.95,Qd=new Date().toLocaleDateString("ru-RU",{day:"2-digit",month:"2-digit",year:"2-digit"}),xl=class{constructor(t){Object.assign(this,t),this.rng=new ri,this.bags=Object.fromEntries(Object.entries({CALLS:Hd,ENTER:Gd,TAKE:Vd,IDLE:Wd,CORRIDOR:qd,DAY_END:Yd}).map(([e,n])=>[e,new ji(n,this.rng)])),this.ghost=new Qt(new Le(1,1).rotateX(-Math.PI/2),new bn({transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1})),this.ghost.visible=!1,this.stage.scene.add(this.ghost),this.inbox=[],this.outbox=[],this.phase="title",this.view="room",this.resetState()}resetState(){this.tweens.clear();for(let a of[...this.inbox,...this.outbox,...this.carried??[],this.current])a?.dispose();this.inbox=[],this.outbox=[],this.carried=[],this.current=null,Object.assign(this,{minutes:sh,visitIn:1.2,visiting:!1,busy:!1,wet:0,lunch:"none",speech:null,lampOn:!0,ringT:0,corridorIn:1/0,tick:0,drawerOpen:!1,keepsake:null}),this.factory=new dl;let{desk:t,body:e,secretary:n,room:s,clock:r}=this;t.drawer.position.z=.215,t.lunch.visible=!1,t.pie.visible=!0,t.pie.scale.set(1,1,1.25),t.phone.handset.position.set(0,.132,-.012),t.phone.handset.rotation.set(0,0,0),t.phone.root.rotation.z=0,t.dusty.visible=t.web.visible=!0,n.root.visible=!1,n.carry.clear(),n.arms.forEach(a=>a.rotation.x=0),s.door.rotation.y=0,r.bird.position.z=-.06,e.state.fat=1,e.right.root.position.set(yi.x,yi.y,yi.z),e.right.update(),this.lostButton&&(this.lostButton.removeFromParent(),this.lostButton=null),e.belly.buttons.forEach(a=>a.visible=!0),this.hold("round"),this.setLamp(!0)}start(){this.ui.reset(),this.resetState(),this.phase="work",this.go("room"),this.audio.chime()}finish(t){this.phase="over",this.go("room"),this.ui.screenFor(this),this.ui.end({...t,doc:this.keepsake})}go(t,e){this.view=t,this.frame(e),this.ui.screenFor(this),this.ui.tip(null),this.ghost.visible=!1,t!=="drawer"&&this.drawerOpen&&this.slideDrawer(!1),t==="drawer"&&!this.drawerOpen&&this.slideDrawer(!0)}frame(t){let{w:e,h:n}=this.stage,s=e/n,r={room:()=>$d(s),doc:()=>Jd(e,n,this.ui.freeRect(e,n)),drawer:()=>Zd(s),phone:()=>Kd(this.desk.phone.root.position,s)}[this.view]();this.stage.setView(r,t)}resize(){this.stage.resize(),this.desk.layout($r(this.stage.w/this.stage.h));let{trayIn:t,trayOut:e}=this.desk;this.inbox.forEach((n,s)=>this.settle(n,t,s)),this.outbox.forEach((n,s)=>this.settle(n,e,s)),this.frame(!0),this.stage.dirtyShadows()}settle(t,e,n){let s=this.slot(e,n);t.root.position.set(s.x,s.y,s.z),t.root.rotation.set(0,s.ry,0)}slot(t,e){return{x:t.position.x,y:we+.016+e*.019,z:t.position.z,rx:0,ry:t.rotation.y+Math.sin(e*7+2)*.045,rz:0}}hold(t){if(this.held===t&&this.heldMesh?.parent===this.body.right.root){this.refreshImprint();return}let{stamps:e,stampHome:n,approveHome:s,drawer:r,root:a}=this.desk;if(this.held){let o=e[this.held];this.held==="approve"?(r.add(o),o.position.copy(s)):(a.add(o),o.position.copy(n[this.held])),o.rotation.set(0,0,0)}this.held=t,this.heldMesh=e[t],this.body.right.root.add(this.heldMesh),this.heldMesh.position.set(0,0,0),this.stage.dirtyShadows(),this.refreshImprint()}refreshImprint(){let t=this.held==="approve";this.imprint=ih(this.held,t?Vs:this.ui.phrase,{date:Qd}),this.ui.setShape(this.held,this.wet),this.ui.preview(this.imprint,t&&this.wet<es?.2:1),this.ghost.material.map?.dispose();let e=new pi(this.imprint);e.colorSpace=Ce,this.ghost.material.map=e,this.ghost.material.needsUpdate=!0,this.ghost.scale.setScalar(Yr[this.held].size/720*Ee.w)}chooseShape(t){this.phase!=="work"||this.busy||(this.audio.click(),this.hold(t))}async hand(t,e,n){let s=this.body.right,r=s.root.position.clone(),a=new L(t.x,t.y,t.z);await this.tweens.run(e,o=>{s.root.position.lerpVectors(r,a,o),s.update()},n)}async stampAt(t,e){let n=this.current;if(!n||this.busy||this.phase!=="work")return;this.busy=!0,this.ghost.visible=!1;let s=this.held,r=s==="approve",a=r&&this.wet<es,o=this.rng.float(-.32,.32),l=we+.006+n.height;this.heldMesh.rotation.y=-o,await this.hand({x:t.x,y:l+.15,z:t.z},.17,an.out),await this.hand({x:t.x,y:l,z:t.z},.07,an.in);let[c,h]=n.toPixels(e);zd(n.ctx,this.imprint,s,c,h,o,a?.09:.92,n.isArt&&!a),n.tex.needsUpdate=!0,this.audio.stamp(a),this.stage.shake=a?.25:1,navigator.vibrate?.(a?10:35),a||n.stamps.push(r?Vs:this.ui.phrase),await this.tweens.wait(.09),a||(this.imprint=ih(s,r?Vs:this.ui.phrase,{date:Qd})),await this.hand({x:t.x,y:l+.12,z:t.z+.03},.12,an.out),await this.hand(yi,.26),this.heldMesh.rotation.y=0,this.busy=!1,a&&this.ui.toast("Сухо. Печать не помнит, как это делается. Чернила — в ящике."),r&&!a&&this.scandal()}async takeDoc(){if(this.phase!=="work"||this.busy)return;if(this.current)return this.go("doc");let t=this.inbox.pop();if(!t){this.ui.toast("Входящих нет. Позвоните в звонок — принесут.");return}this.current=t,this.busy=!0,this.audio.paper(),this.go("doc"),await this.tweens.move(t.root,{x:Ee.x,y:we+.005,z:Ee.z,rx:0,ry:0,rz:0},.6,{arc:.14}),this.busy=!1}async sendDoc(){let t=this.current;if(this.phase!=="work"||this.busy||!t)return;if(!t.stamps.length){this.ui.toast("Без печати нельзя. Без печати он ещё искусство."),this.go("doc");return}this.busy=!0,this.current=null,this.keep(t),this.audio.paper(),this.go("room");let e=this.outbox.push(t)-1;await this.tweens.move(t.root,this.slot(this.desk.trayOut,e),.6,{arc:.16}),this.busy=!1,this.outbox.length>=2&&(this.visitIn=Math.min(this.visitIn,3))}keep(t){(this.keepsake??(this.keepsake=Object.assign(document.createElement("canvas"),{width:360,height:509}))).getContext("2d").drawImage(t.canvas,0,0,360,509)}say(t,e=3.4){this.speech={text:t,left:e}}async visit(){if(this.visiting)return;this.visiting=!0;let{secretary:t,room:e,desk:n,tweens:s,stage:r}=this,a=this.lunch==="none"&&this.minutes>=780;this.audio.knock(),await s.wait(.55);let o=this.phase==="work"?Math.min(Z_-this.inbox.length,this.rng.int(2,3)):0;for(let h=0;h<o;h++){let u=new ml(this.factory.make(),this.mats,r.maxAniso);this.carried.push(u),t.carry.add(u.root),u.root.position.set(0,h*.02,0),u.root.rotation.set(0,0,0),await s.wait(.04)}t.root.position.set(ae.x,0,-4.85),t.root.rotation.y=0,t.root.visible=!0,t.arms.forEach(h=>h.rotation.x=o||a?-.78:0),this.audio.door(!0),await s.run(.45,h=>e.door.rotation.y=h*1.65);let l=n.trayIn.position.x,c=n.trayOut.position.x;for(await t.walk(ae.x,-3.6),await t.walk(l,rh),await t.face(0),a?(this.lunch="served",this.say(Xd,4.5)):this.say(o?this.bags.ENTER.draw():this.bags.IDLE.draw());this.carried.length;){let h=this.carried[0];r.scene.attach(h.root);let u=this.slot(n.trayIn,this.inbox.length);this.audio.paper(),await s.move(h.root,u,.4,{arc:.08}),this.carried.shift(),this.inbox.push(h)}if(a){let h=n.lunch,u=h.position.clone();h.visible=!0,h.position.set(l,1.05,-.55),this.audio.click(),await s.move(h,u,.5,{arc:.1})}if(await t.hold(!1),this.outbox.length&&this.phase==="work"){await t.walk(c,rh),await t.face(0),await t.hold(!0);let h=this.outbox.splice(0);this.audio.paper(),this.carried.push(...h),await Promise.all(h.map((u,d)=>s.move(u.root,{x:c,y:1.02+d*.02,z:rh+.36,ry:0},.45,{arc:.1}))),h.forEach(u=>t.carry.attach(u.root)),this.say(this.bags.TAKE.draw(),2.6),await s.wait(.7),this.corridorIn=7}else await s.wait(.5);await t.walk(ae.x,-3.7),await t.walk(ae.x,-4.85),this.audio.door(!1),await s.run(.4,h=>e.door.rotation.y=(1-h)*1.65),t.root.visible=!1,this.carried.forEach(h=>h.dispose()),this.carried=[],this.visiting=!1,this.visitIn=26}ringBell(){this.audio.bell(),this.phase==="work"&&(this.visiting?this.say("Иду я, иду!",1.8):this.visitIn=Math.min(this.visitIn,.4))}slideDrawer(t){this.drawerOpen=t,this.audio.drawer(),this.tweens.move(this.desk.drawer,{z:t?.6:.215},.55,{easing:t?an.out:an.inOut})}openDrawer(){this.phase==="work"&&!this.busy&&this.go("drawer")}closeDrawer(){this.busy||this.go(this.current?"doc":"room")}async takeApprove(){this.busy||this.held==="approve"||(this.audio.click(),this.hold("approve"),this.desk.web.visible&&(this.desk.web.visible=!1,this.ui.toast("Вы сдули паутину. Паук подал жалобу.")),this.busy=!0,await this.hand({x:.72,y:.76,z:.74},.3),this.busy=!1)}async dip(){if(this.busy)return;if(this.held!=="approve"){this.ui.toast("Сначала возьмите печать «Одобрено».");return}this.busy=!0;let t=new L(.09,.034,-.02).add(this.desk.drawer.position);await this.hand({x:t.x,y:t.y+.09,z:t.z},.2),await this.hand(t,.12,an.in),this.audio.squish(),this.wet=Math.min(es,this.wet+1),this.desk.dusty.visible=!1,await this.tweens.wait(.12),await this.hand({x:t.x-.1,y:t.y+.11,z:t.z+.06},.2),this.refreshImprint(),this.busy=!1,this.ui.toast(["","Чернила зашипели. Мало.","Резина вспоминает. Ещё разок.","Печать готова. А вы?"][this.wet],2600)}async scandal(){this.keep(this.current),this.phase="hush",this.ui.screenFor(this),this.ui.hint("Тишина. Даже часы замолчали."),await this.tweens.wait(1.9),this.phase="ring",this.ringT=0,this.nextRing=0,this.go("phone"),this.hand({x:.06,y:yi.y,z:.4},.5),this.ui.hint("Звонят. Возьмите трубку.")}async answer(){if(this.phase!=="ring")return;this.phase="call",this.audio.click(),this.ui.clearTags(),this.ui.hint("");let t=this.desk.phone.handset;this.desk.phone.root.rotation.z=0,this.tweens.move(t,{x:-.55,y:.75,z:.95,rz:1.1,ry:.5},.7);let e=this.bags.CALLS.draw(),n=e.who==="Мама"?1.9:1,s=this.run={};await this.ui.call(e,()=>this.audio.mumble(n)),!(this.run!==s||this.phase!=="call")&&(this.audio.click(),this.audio.dial(),t.position.set(-.02,.018,.17),t.rotation.set(0,.3,0),this.finish({no:"Приказ № 1251",title:"Вы одобрили",text:e.end}))}setLamp(t){this.lampOn=t;let e=this.desk.lamp;e.shade.emissiveIntensity=t?.7:0,e.bulb.visible=t,this.stage.lamp.visible=t}async eat(){if(this.lunch!=="served")return;this.lunch="eaten",this.audio.chew();let t=this.desk.pie;await this.tweens.run(1.1,s=>t.scale.set(1-Math.floor(s*4)/4+.001,1-Math.floor(s*4)/4+.001,1.25)),t.visible=!1,await this.tweens.run(.7,s=>this.body.state.fat=1+.055*s,an.back);let e=this.body.belly.buttons[2],n=this.lostButton=e.clone();this.stage.scene.add(n),e.getWorldPosition(n.position),e.visible=!1,this.audio.pop(),this.stage.shake=.4,this.ui.toast("Пуговица покинула рубашку по собственному желанию."),await this.tweens.move(n,{x:.5,y:1.3,z:-3.9,rx:14,rz:9},.5,{easing:an.linear,arc:.35}),await this.tweens.move(n,{x:.75,y:.02,z:-3.1,rx:Math.PI/2,rz:0},.5,{easing:an.in})}act(t,e){if(this.phase==="ring"){t?.type==="phone"&&this.answer();return}if(this.phase!=="work"||!t)return;let{type:n}=t;if(this.view==="drawer"){n==="approve"?this.takeApprove():n==="pad"&&this.dip();return}if(n==="doc"&&this.view==="doc")return void(e?.uv&&this.stampAt(e.point,e.uv));({inbox:()=>this.takeDoc(),doc:()=>this.go("doc"),outbox:()=>this.current?this.sendDoc():this.ui.toast("Лоток проверенных. Сюда — только с печатью."),stamp:()=>this.chooseShape(t.shape),drawer:()=>this.openDrawer(),bell:()=>this.ringBell(),lunch:()=>this.eat(),phone:()=>{this.audio.dial(),this.ui.toast("Длинные гудки. Кто-то дышит им в такт.")},lamp:()=>{this.audio.click(),this.setLamp(!this.lampOn)},tea:()=>{this.audio.slurp(),this.ui.toast("Чай остыл ещё при предыдущем цензоре.")}})[n]?.()}moveGhost(t){let e=!!t?.uv&&this.view==="doc"&&this.phase==="work"&&!this.busy;this.ghost.visible=e,e&&this.ghost.position.set(t.point.x,t.point.y+.004,t.point.z)}update(t){let{phase:e,ui:n}=this;if(e==="work"){let a=Math.floor(this.minutes/60);this.minutes=Math.min(gl,this.minutes+t*J_),Math.floor(this.minutes/60)!==a&&this.minutes<gl&&this.cuckoo(),this.minutes>=gl&&this.closeDay(),!this.visiting&&this.phase==="work"&&(this.visitIn-=t,!this.inbox.length&&!this.current&&(this.visitIn=Math.min(this.visitIn,2.5)),this.visitIn<=0&&this.visit()),(this.corridorIn-=t)<=0&&(this.corridorIn=1/0,n.toast(this.bags.CORRIDOR.draw(),4200),this.audio.sob())}if(e==="ring"){this.ringT+=t;let a=this.ringT%2.4<1;this.desk.phone.root.rotation.z=a?Math.sin(this.ringT*75)*.022:0,this.ringT>=this.nextRing&&(this.audio.ring(),this.nextRing+=2.4),this.ringT>24&&this.answer()}let s=this.clock.set(this.minutes,e==="hush"?0:t);e!=="hush"&&Math.sign(s)!==this.tick&&(this.tick=Math.sign(s),e==="work"&&this.audio.tick(this.tick>0));let r=(this.minutes-sh)/(gl-sh);this.stage.setDaylight(r),this.room.setDaylight(r),this.body.update(t),this.speech&&(this.speech.left-=t)<=0&&(this.speech=null)}overlay(){let{ui:t,stage:e,desk:n}=this,s=(u,d,f)=>e.project(new L(u,d,f)),r=n.trayIn.position,a=n.trayOut.position;if(t.bubble(this.speech&&this.phase!=="over"&&this.view!=="drawer"?this.speech.text:null,this.speech&&(this.view==="doc"?{x:this.ui.freeRect(e.w,e.h).w/2,y:150}:e.project(this.secretary.headTop()))),this.phase==="ring"){let u=n.phone.root.position;t.tag("phone","Снять трубку",s(u.x,we-.02,u.z+.17),{hot:!0});return}if(this.phase!=="work"){t.clearTags();return}let o=Math.floor(this.minutes);t.time(`${String(Math.floor(o/60)).padStart(2,"0")}:${String(o%60).padStart(2,"0")}`);let l=this.view==="room",c=this.view==="drawer";t.tag("inbox",l&&!this.current&&(this.inbox.length?`Входящие: ${this.inbox.length}`:"Входящих нет"),s(r.x,we,r.z+.28),{hot:this.inbox.length>0}),t.tag("doc",l&&this.current&&"Продолжить",s(Ee.x,we,Ee.z+.08),{hot:!0}),t.tag("outbox",l&&this.outbox.length>0&&`Проверено: ${this.outbox.length}`,s(a.x,we,a.z+.28)),t.tag("drawer",l&&"Ящик стола",{x:e.w*.86,y:e.h-64}),t.tag("lunch",l&&this.lunch==="served"&&"Пирожок",s(n.lunch.position.x,we,n.lunch.position.z+.08));let h=n.drawer.position;t.tag("approve",c&&this.held!=="approve"&&"Взять «Одобрено»",s(h.x-.13,h.y,h.z+.09)),t.tag("pad",c&&this.held==="approve"&&(this.wet<es?`Макнуть ${this.wet}/${es}`:"Хватит, мокрая"),s(h.x+.1,h.y,h.z+.09),{hot:this.wet<es}),t.canSend(!!this.current?.stamps.length),t.hint(this.hintText())}hintText(){return this.view==="drawer"?this.held==="approve"?this.wet<es?"Печать пересохла. Смочите её чернилами.":"Закройте ящик. Или одумайтесь.":"Единственная печать, которой не пользовались.":this.view==="doc"?this.current?.stamps.length?"Можно ещё раз. Можно много раз.":"Выберите формулировку и ударьте по листу.":this.current?"Документ ждёт вашего гнева.":this.inbox.length?"Возьмите документ из лотка входящих.":"Секретарша уже несёт."}async cuckoo(){this.audio.cuckoo();let t=this.clock.bird.position;await this.tweens.run(.2,e=>t.z=-.06+.2*e),await this.tweens.wait(.7),await this.tweens.run(.25,e=>t.z=.14-.2*e)}async closeDay(){this.phase="closing",this.ui.clearTags(),this.ui.time("18:00"),this.ui.hint("18:00. Искусство подождёт до завтра."),this.go("room"),this.audio.chime(),await this.tweens.wait(3.2),this.finish({no:"Акт о закрытии дня",title:"Рабочий день окончен",text:this.bags.DAY_END.draw()})}};var K_=["600 20px Oswald",'400 20px "PT Mono"','400 20px "Old Standard TT"','700 20px "Old Standard TT"','400 20px "Marck Script"'];async function Q_(){await Promise.all(K_.flatMap(w=>["Жж","Aa1"].map(N=>document.fonts.load(w,N)))).catch(()=>{});let i=new nl(document.getElementById("gl")),t=Ed(),e=new il,n=new sl,s=Td(t),r=Ad(t),a=Id(t,i),o=Ld(t),l=new cl(t,e,n);i.scene.add(s.root,r.root,a.root,o.root,l.root);let c,h=w=>(...N)=>{n.unlock(),w(...N)},u=new ul({phrase:()=>c?.refreshImprint(),shape:h(w=>c.chooseShape(w)),send:h(()=>c.sendDoc()),back:h(()=>c.go("room")),drawer:h(()=>c.openDrawer()),close:h(()=>c.closeDrawer()),start:h(()=>c.start()),restart:h(()=>c.start()),sound:h(()=>{n.setMuted(!n.muted),u.sound(!n.muted)}),tag:h(w=>c.act({type:w}))});c=new xl({stage:i,mats:t,room:s,clock:r,desk:a,body:o,secretary:l,tweens:e,audio:n,ui:u}),addEventListener("resize",()=>c.resize()),c.resize(),await Promise.all(Zc);let d=new Ar,f=new Mt,p=i.canvas,_=w=>{if(f.set(w.clientX/i.w*2-1,1-w.clientY/i.h*2),d.setFromCamera(f,i.camera),c.view==="doc"&&c.current){let[B]=d.intersectObject(c.current.sheet,!1);if(B)return{action:{type:"doc"},hit:B}}if(c.view==="drawer"){let[B]=d.intersectObject(a.drawer,!0).filter(z=>["approve","pad"].includes(z.object.userData.action?.type));return B&&{action:B.object.userData.action,hit:B}}let N=[a.root];c.current&&N.push(c.current.root);let C=d.intersectObjects(N,!0).filter(B=>B.object.userData.action&&(B.object.userData.action.type!=="lunch"||c.lunch==="served")).find(B=>B.object.userData.action.type!=="approve"&&B.object.userData.action.type!=="pad");return C&&{action:C.object.userData.action,hit:C}},g=null,m=0;p.addEventListener("pointerdown",w=>{n.unlock(),g={x:w.clientX,y:w.clientY,yaw:i.look.tYaw,pitch:i.look.tPitch,drag:!1},p.setPointerCapture?.(w.pointerId)}),p.addEventListener("pointermove",w=>{if(m=performance.now(),g){let N=w.clientX-g.x,I=w.clientY-g.y;Math.hypot(N,I)>9&&(g.drag=!0),g.drag&&c.view==="room"&&(i.look.tYaw=kr.clamp(g.yaw+N*.0028,-.75,.75),i.look.tPitch=kr.clamp(g.pitch+I*.0022,-.35,.3))}else w.pointerType==="mouse"&&(A=w)});let M=w=>{let N=g;if(g=null,N&&!N.drag&&w.type==="pointerup"){let I=_(w);I&&c.act(I.action,I.hit)}};p.addEventListener("pointerup",M),p.addEventListener("pointercancel",M),p.addEventListener("pointerleave",()=>{A=null,u.tip(null),c.ghost.visible=!1}),p.addEventListener("contextmenu",w=>w.preventDefault()),addEventListener("keydown",w=>{w.key==="Escape"&&c.phase==="work"&&(c.view==="drawer"?c.closeDrawer():c.go("room"))}),document.addEventListener("visibilitychange",()=>n.suspend(document.hidden));let A=null,E=()=>{let w=A;A=null;let N=_(w),I=N&&c.phase==="work"&&!(N.action.type==="doc"&&c.view==="doc")&&N.action.label;c.moveGhost(N?.hit),p.style.cursor=N?"pointer":"default",u.tip(I||null,w.clientX,w.clientY)},R={frames:0,ms:0},S=performance.now(),x=0,b=0;function D(w){requestAnimationFrame(D);let N=w-S,I=e.busy||i.moving||w-m<120,C=c.phase==="over"||c.phase==="title";if(N<(I?14:C?95:31))return;S=w;let B=Math.min(N/1e3,.25),z=performance.now();I&&i.adapt(N),e.tick(B),c.update(B),e.busy?(b=0,i.dirtyShadows()):b++===0&&i.dirtyShadows(),(x+=B)>20&&(x=0,i.dirtyShadows()),i.updateCamera(B),A&&E(),i.render(),c.overlay(),R.frames++,R.ms+=performance.now()-z}i.renderer.compile(i.scene,i.camera),requestAnimationFrame(D),u.ready(),/[?&]debug\b/.test(location.search)&&(window.__game={game:c,stage:i,stats:R,tweens:e,ui:u})}Q_().catch(i=>{console.error(i),document.getElementById("btn-start").textContent="Нужен браузер с WebGL 2"});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&!/[?&]debug\b/.test(location.search)&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
