(()=>{var md=0,Gh=1,gd=2;var Fs=1,xd=2,Ar=3,Ti=0,Qe=1,Ce=2,Os=0,cs=1,Fe=2,Vh=3,Wh=4,yd=5;var ks=100,vd=101,_d=102,Md=103,bd=104,Sd=200,Ed=201,wd=202,Td=203,Xh=204,qh=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Dd=212,Nd=213,Ud=214,Ha=0,za=1,Ga=2,gr=3,Va=4,Wa=5,Xa=6,qa=7,bl=0,Fd=1,Od=2,Ai=0,Yh=1,$h=2,Zh=3,jh=4,Jh=5,Kh=6,No=7;var Qh=300,Bs=301,Rr=302,Sl=303,El=304,vi=1e3,yi=1001,Ya=1002,hn=1003,kd=1004;var Uo=1005;var Pn=1006,wl=1007;var Gn=1008;var Nn=1009,tu=1010,eu=1011,Cr=1012,Tl=1013,hi=1014,jn=1015,In=1016,Al=1017,Rl=1018,Hs=1020,nu=35902,iu=35899,su=1021,ru=1022,ui=1023,Hi=1026,Gi=1027,Cl=1028,Pl=1029,hs=1030,Il=1031;var Ll=1033,Fo=33776,Oo=33777,ko=33778,Bo=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,kl=37492,Bl=37496,Hl=37488,zl=37489,Ho=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,Zl=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,zo=36285,lc=36286;var io=2300,$a=2301,ka=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var Bd=3200;var Go=0,Hd=1,fi="",Xe="srgb",so="srgb-linear",ro="linear",Pe="srgb";var Ba=7680;var zd=519,Gd=512,Vd=513,Wd=514,ou=515,Xd=516,qd=517,au=518,lu=519,cu=35044,Vo=35048;var hu="300 es",Xn=2e3,xr=2001;function l0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yd(){let s=oo("canvas");return s.style.display="block",s}var Rf={},yr=null;function ao(...s){let t="THREE."+s.shift();yr?yr("log",t,...s):console.log(t,...s)}function $d(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=$d(s);let t="THREE."+s.shift();if(yr)yr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=$d(s);let t="THREE."+s.shift();if(yr)yr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ws(...s){let t=s.join(" ");t in Rf||(Rf[t]=!0,Qt(...s))}function Zd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[Ha]:Ha,[Ga]:Xa,[Va]:Va,[gr]:Wa,[za]:za,[Xa]:Ga,[qa]:qa,[Wa]:gr},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,Qr=Math.PI/180,Ts=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function uu(s,t){return(s%t+t)%t}function h0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function u0(s,t,e){return s!==t?(e-s)/(t-s):0}function to(s,t,e){return(1-e)*s+e*t}function f0(s,t,e,n){return to(s,t,1-Math.exp(-e*n))}function d0(s,t=1){return t-Math.abs(uu(s,t*2)-t)}function p0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function m0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function g0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function x0(s,t){return s+Math.random()*(t-s)}function y0(s){return s*(.5-Math.random())}function v0(s){s!==void 0&&(Cf=s);let t=Cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(s){return s*Qr}function M0(s){return s*Ts}function b0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function S0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function E0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pu(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Wi={DEG2RAD:Qr,RAD2DEG:Ts,generateUUID:Vi,clamp:ge,euclideanModulo:uu,mapLinear:h0,inverseLerp:u0,lerp:to,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:y0,seededRandom:v0,degToRad:_0,radToDeg:M0,isPowerOfTwo:b0,ceilPowerOfTwo:S0,floorPowerOfTwo:fu,setQuaternionFromProperEuler:E0,normalize:pu,denormalize:du},_u=class _u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_u.prototype.isVector2=!0;var ot=_u,Ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mu=class Mu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mu.prototype.isVector3=!0;var L=Mu,ih=new L,Pf=new Ve,bu=class bu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],M=i[4],_=i[7],w=i[2],S=i[5],v=i[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*M+l*S,r[6]=o*g+a*_+l*v,r[1]=c*x+h*y+u*w,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*v,r[2]=f*x+d*y+p*w,r[5]=f*m+d*M+p*S,r[8]=f*g+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var ae=bu,sh=new ae,If=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let s={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[so]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var Me=w0();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Js,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=oo("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rh(i[o].image)):r.push(rh(i[o]))}else r=rh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var A0=0,oh=new L,vn=class s extends _i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=yi,i=yi,r=Pn,o=Gn,a=ui,l=Nn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Vi(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Qh;vn.DEFAULT_ANISOTROPY=1;var Su=class Su{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,w=(g+1)/2,S=(h+f)/4,v=(u+x)/4,b=(p+m)/4;return M>_&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=v/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Su.prototype.isVector4=!0;var qe=Su,ja=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends vn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ki.crossVectors(n,kn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ki.crossVectors(n,kn)),Ki.normalize(),la.crossVectors(kn,Ki),i[0]=Ki.x,i[4]=la.x,i[8]=kn.x,i[1]=Ki.y,i[5]=la.y,i[9]=kn.y,i[2]=Ki.z,i[6]=la.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],w=n[15],S=i[0],v=i[4],b=i[8],P=i[12],A=i[1],R=i[5],C=i[9],U=i[13],I=i[2],O=i[6],z=i[10],G=i[14],rt=i[3],V=i[7],nt=i[11],K=i[15];return r[0]=o*S+a*A+l*I+c*rt,r[4]=o*v+a*R+l*O+c*V,r[8]=o*b+a*C+l*z+c*nt,r[12]=o*P+a*U+l*G+c*K,r[1]=h*S+u*A+f*I+d*rt,r[5]=h*v+u*R+f*O+d*V,r[9]=h*b+u*C+f*z+d*nt,r[13]=h*P+u*U+f*G+d*K,r[2]=p*S+x*A+m*I+g*rt,r[6]=p*v+x*R+m*O+g*V,r[10]=p*b+x*C+m*z+g*nt,r[14]=p*P+x*U+m*G+g*K,r[3]=y*S+M*A+_*I+w*rt,r[7]=y*v+M*R+_*O+w*V,r[11]=y*b+M*C+_*z+w*nt,r[15]=y*P+M*U+_*G+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,M=a*d-c*u,_=a*f-l*u,w=o*d-c*h,S=o*f-l*h,v=o*u-a*h;return e*(x*y-m*M+g*_)-n*(p*y-m*w+g*S)+i*(p*M-x*w+g*v)-r*(p*_-x*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-i*o,_=e*c-r*o,w=n*l-i*a,S=n*c-r*a,v=i*c-r*l,b=h*x-u*p,P=h*m-f*p,A=h*g-d*p,R=u*m-f*x,C=u*g-d*x,U=f*g-d*m,I=y*U-M*C+_*R+w*A-S*P+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(a*U-l*C+c*R)*O,t[1]=(i*C-n*U-r*R)*O,t[2]=(x*v-m*S+g*w)*O,t[3]=(f*S-u*v-d*w)*O,t[4]=(l*A-o*U-c*P)*O,t[5]=(e*U-i*A+r*P)*O,t[6]=(m*_-p*v-g*M)*O,t[7]=(h*v-f*_+d*M)*O,t[8]=(o*C-a*A+c*b)*O,t[9]=(n*A-e*C-r*b)*O,t[10]=(p*S-x*_+g*y)*O,t[11]=(u*_-h*S-d*y)*O,t[12]=(a*P-o*R-l*b)*O,t[13]=(e*R-n*P+i*b)*O,t[14]=(x*M-p*w-m*y)*O,t[15]=(h*w-u*M+f*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,_=l*u,w=n.x,S=n.y,v=n.z;return i[0]=(1-(x+g))*w,i[1]=(d+_)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+M)*v,i[9]=(m-y)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ks.set(i[0],i[1],i[2]).length(),a=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Xn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===xr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var de=Ml,Ks=new L,ii=new de,R0=new L(0,0,0),C0=new L(1,1,1),Ki=new L,la=new L,kn=new L,Df=new de,Nf=new Ve,fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Uf=new L,Qs=new Ve,Di=new de,ca=new L,Gr=new L,I0=new L,L0=new Ve,Ff=new L(1,0,0),Of=new L(0,1,0),kf=new L(0,0,1),Bf={type:"added"},D0={type:"removed"},tr={type:"childadded",child:null},ah={type:"childremoved",child:null},Ie=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new fn,n=new Ve,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new ae}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Gr,ca,this.up):Di.lookAt(ca,Gr,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Di),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),tr.child=t,this.dispatchEvent(tr),tr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new L(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function lh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=uu(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lh(o,r,t+1/3),this.g=lh(o,r,t),this.b=lh(o,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Me.workingToColorSpace(En.copy(this),t),Math.round(ge(En.r*255,0,255))*65536+Math.round(ge(En.g*255,0,255))*256+Math.round(ge(En.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(En.copy(this),e);let n=En.r,i=En.g,r=En.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Xe){Me.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,i=En.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ha);let n=to(Qi.h,ha.h,e),i=to(Qi.s,ha.s,e),r=to(Qi.l,ha.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Mt;Mt.NAMES=Jd;var ho=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qn=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new L,Ni=new L,ch=new L,Ui=new L,er=new L,nr=new L,Hf=new L,hh=new L,uh=new L,fh=new L,dh=new qe,ph=new qe,mh=new qe,ki=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){si.subVectors(i,e),Ni.subVectors(n,e),ch.subVectors(t,e);let o=si.dot(si),a=si.dot(Ni),l=si.dot(ch),c=Ni.dot(Ni),h=Ni.dot(ch),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Ni.subVectors(t,e),si.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;er.subVectors(i,n),nr.subVectors(r,n),hh.subVectors(t,n);let l=er.dot(hh),c=nr.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,i);let h=er.dot(uh),u=nr.dot(uh);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(er,o);fh.subVectors(t,r);let d=er.dot(fh),p=nr.dot(fh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(nr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Hf.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Hf,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),fa.subVectors(this.max,Vr),ir.subVectors(t.a,Vr),sr.subVectors(t.b,Vr),rr.subVectors(t.c,Vr),ts.subVectors(sr,ir),es.subVectors(rr,sr),_s.subVectors(ir,rr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-_s.z,_s.y,ts.z,0,-ts.x,es.z,0,-es.x,_s.z,0,-_s.x,-ts.y,ts.x,0,-es.y,es.x,0,-_s.y,_s.x,0];return!gh(e,ir,sr,rr,fa)||(e=[1,0,0,0,1,0,0,0,1],!gh(e,ir,sr,rr,fa))?!1:(da.crossVectors(ts,es),e=[da.x,da.y,da.z],gh(e,ir,sr,rr,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,ua=new Mi,ir=new L,sr=new L,rr=new L,ts=new L,es=new L,_s=new L,Vr=new L,fa=new L,da=new L,Ms=new L;function gh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var en=new L,pa=new ot,U0=0,xe=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var uo=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},F0=new Mi,Wr=new L,xh=new L,bi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(xh)),this.expandByPoint(Wr.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},O0=0,Wn=new de,yh=new Ie,or=new L,Bn=new Mi,Xr=new Mi,cn=new L,he=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Bn.min,Xr.min),Bn.expandByPoint(cn),cn.addVectors(Bn.max,Xr.max),Bn.expandByPoint(cn)):(Bn.expandByPoint(Xr.min),Bn.expandByPoint(Xr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),cn.add(or)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let h=new L,u=new L,f=new L,d=new ot,p=new ot,x=new ot,m=new L,g=new L;function y(P,A,R){c[P]=c[A]=c[R]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),a[P].add(m),a[A].add(m),a[R].add(m),l[P].add(g),l[A].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let R=M[P],C=R.start,U=R.count;for(let I=C,O=C+U;I<O;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new L,w=new L,S=new L,v=new L;function b(P){S.fromBufferAttribute(i,P),v.copy(S);let A=a[P];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(v,A);let C=w.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,A=n.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new L,po=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.data.array)}},vh=new L,k0=new L,B0=new ae,oi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vh.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B0.getNormalMatrix(t),i=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,Yn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=cs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sn=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,qr=new L,lr=new L,cr=new L,hr=new ot,Yr=new ot,Kd=new de,ma=new L,$r=new L,ga=new L,Gf=new ot,_h=new ot,Vf=new ot,dn=class extends Ie{constructor(t=new sn){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ka(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new po(n,3,0,!1)),ar.setAttribute("uv",new po(n,2,3,!1))}this.geometry=ar,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;xa(ma.set(-.5,-.5,0),cr,o,lr,i,r),xa($r.set(.5,-.5,0),cr,o,lr,i,r),xa(ga.set(.5,.5,0),cr,o,lr,i,r),Gf.set(0,0),_h.set(1,0),Vf.set(1,1);let a=t.ray.intersectTriangle(ma,$r,ga,!1,qr);if(a===null&&(xa($r.set(-.5,.5,0),cr,o,lr,i,r),_h.set(0,1),a=t.ray.intersectTriangle(ma,ga,$r,!1,qr),a===null))return;let l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:ki.getInterpolation(qr,ma,$r,ga,Gf,_h,Vf,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function xa(s,t,e,n,i,r){hr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Yr.x=r*hr.x-i*hr.y,Yr.y=i*hr.x+r*hr.y):Yr.copy(hr),s.copy(t),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(Kd)}var Oi=new L,Mh=new L,ya=new L,va=new L,Mr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mh.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),va.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=va.dot(this.direction),l=-va.dot(ya),c=va.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mh).addScaledVector(ya,f),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,P,A,R,C,U,I,O,z,G,rt;if(_>=w&&_>=S?(P=l,C=u,O=p,rt=g,l>=0?(v=c,b=h,A=f,R=d,U=x,I=m,z=y,G=M):(v=h,b=c,A=d,R=f,U=m,I=x,z=M,G=y)):w>=S?(P=c,C=f,O=x,rt=y,c>=0?(v=h,b=l,A=d,R=u,U=m,I=p,z=M,G=g):(v=l,b=h,A=u,R=d,U=p,I=m,z=g,G=M)):(P=h,C=d,O=m,rt=M,h>=0?(v=l,b=c,A=u,R=f,U=p,I=x,z=g,G=y):(v=c,b=l,A=f,R=u,U=x,I=p,z=y,G=g)),P===0)return null;let V=v/P,nt=b/P,K=1/P,Ct=A-V*C,Vt=R-nt*C,Z=U-V*O,dt=I-nt*O,Pt=z-V*rt,Wt=G-nt*rt,pt=Pt*dt-Wt*Z,kt=Ct*Wt-Vt*Pt,be=Z*Vt-dt*Ct;if(i){if(pt<0||kt<0||be<0)return null}else if((pt<0||kt<0||be<0)&&(pt>0||kt>0||be>0))return null;let at=pt+kt+be;if(at===0)return null;let lt=K*(pt*C+kt*O+be*rt);return(at>0?lt<0:lt>0)?null:this.at(lt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wf=new de,bs=new Mr,_a=new bi,Xf=new L,Ma=new L,ba=new L,Sa=new L,bh=new L,Ea=new L,qf=new L,wa=new L,Ot=class extends Ie{constructor(t=new he,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,t),o?Ea.addScaledVector(bh,h):Ea.addScaledVector(bh.sub(e),h))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(_a.containsPoint(bs.origin)===!1&&(bs.intersectSphere(_a,Xf)===null||bs.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=M;_<w;_+=3){let S=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);i=Ta(this,g,t,n,c,h,u,S,v,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=Ta(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=M;_<w;_+=3){let S=_,v=_+1,b=_+2;i=Ta(this,g,t,n,c,h,u,S,v,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;i=Ta(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function z0(s,t,e,n,i,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ti,a),l===null)return null;wa.copy(a),wa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:s}}function Ta(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ma),s.getVertexPosition(l,ba),s.getVertexPosition(c,Sa);let h=z0(s,t,e,n,Ma,ba,Sa,qf);if(h){let u=new L;ki.getBarycoord(qf,Ma,ba,Sa,u),i&&(h.uv=ki.getInterpolatedAttribute(i,a,l,c,u,new ot)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new ot)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ki.getNormal(Ma,ba,Sa,f.normal),h.face=f,h.barycoord=u}return h}var mo=class extends vn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=hn,h=hn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var go=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new de,Yf=new de,Aa=[],$f=new Mi,G0=new de,Zr=new Ot,jr=new bi,wn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,G0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),$f.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),jr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),Yf.multiplyMatrices(n,ur),Zr.matrixWorld=Yf,Zr.raycast(t,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(i*this.count),i,this.count,Cl,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new bi,V0=new ot(.5,.5),Ra=new L,is=class{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,o=new oi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(i[0].setComponents(c-o,d-h,g-p,w-y).normalize(),i[1].setComponents(c+o,d+h,g+p,w+y).normalize(),i[2].setComponents(c+a,d+u,g+x,w+M).normalize(),i[3].setComponents(c-a,d-u,g-x,w-M).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,g-m,w-_).normalize();else if(i[4].setComponents(c-l,d-f,g-m,w-_).normalize(),e===Xn)i[5].setComponents(c+l,d+f,g+m,w+_).normalize();else if(e===xr)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=V0.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new de,Qa=class s{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new is),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var $n=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new L,el=new L,jf=new de,Jr=new Mr,Ca=new bi,Sh=new L,Jf=new L,ss=class extends Ie{constructor(t=new he,e=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)tl.fromBufferAttribute(e,i-1),el.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tl.distanceTo(el);t.setAttribute("lineDistance",new ne(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;jf.copy(i).invert(),Jr.copy(t.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Pa(this,t,Jr,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Pa(this,t,Jr,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Pa(this,t,Jr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Pa(this,t,Jr,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(tl.fromBufferAttribute(a,i),el.fromBufferAttribute(a,r),e.distanceSqToSegment(tl,el,Sh,Jf)>n)return;Sh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Sh);if(!(c<t.near||c>t.far))return{distance:c,point:Jf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Kf=new L,Qf=new L,As=class extends ss{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Kf.fromBufferAttribute(e,i),Qf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kf.distanceTo(Qf);t.setAttribute("lineDistance",new ne(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},td=new de,Lh=new Mr,Ia=new bi,La=new L,ai=class extends Ie{constructor(t=new he,e=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;td.copy(i).invert(),Lh.copy(t.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);La.fromBufferAttribute(u,m),ed(La,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)La.fromBufferAttribute(u,p),ed(La,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ed(s,t,e,n,i,r,o){let a=Lh.distanceSqToPoint(s);if(a<e){let l=new L;Lh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends vn{constructor(t=[],e=Bs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends vn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends vn{constructor(t,e,n=hi,i,r,o,a=hn,l=hn,c,h=Hi,u=1){if(h!==Hi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends zi{constructor(t,e=hi,n=Bs,i,r,o=hn,a=hn,l,c=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function p(x,m,g,y,M,_,w,S,v,b,P){let A=_/v,R=w/b,C=_/2,U=w/2,I=S/2,O=v+1,z=b+1,G=0,rt=0,V=new L;for(let nt=0;nt<z;nt++){let K=nt*R-U;for(let Ct=0;Ct<O;Ct++){let Vt=Ct*A-C;V[x]=Vt*y,V[m]=K*M,V[g]=I,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(Ct/v),u.push(1-nt/b),G+=1}}for(let nt=0;nt<b;nt++)for(let K=0;K<v;K++){let Ct=f+K+O*nt,Vt=f+K+O*(nt+1),Z=f+(K+1)+O*(nt+1),dt=f+(K+1)+O*nt;l.push(Ct,Vt,dt),l.push(Vt,Z,dt),rt+=6}a.addGroup(d,rt,P),d+=rt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nn=class s extends he{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,m=new L,g=new L;for(let y=0;y<=p;y++){let M=0,_=0,w=0,S=0;if(y<=n){let P=y/n,A=P*Math.PI/2;_=-h-t*Math.cos(A),w=t*Math.sin(A),S=-t*Math.cos(A),M=P*u}else if(y<=n+r){let P=(y-n)/r;_=-h+P*e,w=t,S=0,M=u+P*f}else{let P=(y-n-r)/n,A=P*Math.PI/2;_=h+t*Math.sin(A),w=t*Math.cos(A),S=t*Math.sin(A),M=u+f+P*u}let v=Math.max(0,Math.min(1,M/d)),b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let P=0;P<=i;P++){let A=P/i,R=A*Math.PI*2,C=Math.sin(R),U=Math.cos(R);g.x=-w*U,g.y=_,g.z=w*C,a.push(g.x,g.y,g.z),m.set(-w*U,S,w*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,v)}if(y>0){let P=(y-1)*x;for(let A=0;A<i;A++){let R=P+A,C=P+A+1,U=y*x+A,I=y*x+A+1;o.push(R,C,U),o.push(C,I,U)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Tn=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bt=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function y(){let _=new L,w=new L,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,R=A*(e-t)+t;for(let C=0;C<=i;C++){let U=C/i,I=U*l+a,O=Math.sin(I),z=Math.cos(I);w.x=R*O,w.y=-A*n+m,w.z=R*z,u.push(w.x,w.y,w.z),_.set(O,v,z).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-A),P.push(p++)}x.push(P)}for(let b=0;b<i;b++)for(let P=0;P<r;P++){let A=x[P][b],R=x[P+1][b],C=x[P+1][b+1],U=x[P][b+1];(t>0||P!==0)&&(h.push(A,R,U),S+=3),(e>0||P!==r-1)&&(h.push(R,C,U),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let w=p,S=new ot,v=new L,b=0,P=_===!0?t:e,A=_===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=i;C++){let I=C/i*l+a,O=Math.cos(I),z=Math.sin(I);v.x=P*z,v.y=m*A,v.z=P*O,u.push(v.x,v.y,v.z),f.push(0,A,0),S.x=O*.5+.5,S.y=z*.5*A+.5,d.push(S.x,S.y),p++}for(let C=0;C<i;C++){let U=w+C,I=R+C;_===!0?h.push(I,I+1,U):h.push(I+1,I,U),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Te=class s extends bt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,_=new L,w=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],w),l(M,_,w,y)}function l(y,M,_,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let P=y.clone().lerp(_,b/S),A=M.clone().lerp(_,b/S),R=S-b;for(let C=0;C<=R;C++)C===0&&b===S?v[b][C]=P:v[b][C]=P.clone().lerp(A,C/R)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let A=Math.floor(P/2);P%2===0?(f(v[b][A+1]),f(v[b+1][A]),f(v[b][A])):(f(v[b][A+1]),f(v[b+1][A+1]),f(v[b+1][A]))}}function c(y){let M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(_,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],w=o[y+4],S=Math.max(M,_,w),v=Math.min(M,_,w);S>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new L,M=new L,_=new L,w=new L,S=new ot,v=new ot,b=new ot;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),S.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),w.copy(y).add(M).add(_).divideScalar(3);let R=m(w);x(S,A+0,y,R),x(v,A+2,M,R),x(b,A+4,_,R)}}function x(y,M,_,w){w<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Rs=class s extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new de;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ge(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends br{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var nd=new L,id=new L,Eh=new mu,wh=new mu,Th=new mu,Sr=class extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(id.subVectors(i[0],i[1]).add(i[0]),c=id);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(nd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Eh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),wh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Th.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Th.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Eh.calc(l),wh.calc(l),Th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function W0(s,t){let e=1-s;return e*e*t}function X0(s,t){return 2*(1-s)*s*t}function q0(s,t){return s*s*t}function eo(s,t,e,n){return W0(s,t)+X0(s,e)+q0(s,n)}function Y0(s,t){let e=1-s;return e*e*e*t}function $0(s,t){let e=1-s;return 3*e*e*s*t}function Z0(s,t){return 3*(1-s)*s*s*t}function j0(s,t){return s*s*s*t}function no(s,t,e,n,i){return Y0(s,t)+$0(s,e)+Z0(s,n)+j0(s,i)}var Mo=class extends Hn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Hn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y),no(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends Hn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Hn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Hn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Hn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y),eo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:Sr,CubicBezierCurve:Mo,CubicBezierCurve3:il,EllipseCurve:br,LineCurve:bo,LineCurve3:sl,QuadraticBezierCurve:So,QuadraticBezierCurve3:rl,SplineCurve:Eo}),ol=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Dh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},wo=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new So(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Mo(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new br(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class extends wo{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new wo().fromJSON(i))}return this}};function J0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Qd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ng(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return To(r,o,e,a,l,c,0),o}function Qd(s,t,e,n,i){let r;if(i===dg(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=rd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rd(o/n|0,s[o],s[o+1],r);return r&&Er(r,r.next)&&(Ro(r),r=r.next),r}function Cs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Er(e,e.next)||je(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function To(s,t,e,n,i,r,o){if(!s)return;!o&&r&&ag(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Q0(s,n,i,r):K0(s)){t.push(l.i,s.i,c.i),Ro(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=tg(Cs(s),t),To(s,t,e,n,i,r,2)):o===2&&eg(s,t,e,n,i,r):To(Cs(s),t,e,n,i,r,1);break}}}function K0(s){let t=s.prev,e=s,n=s.next;if(je(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Kr(i,a,r,l,o,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Q0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(je(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Nh(d,p,t,e,n),y=Nh(x,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Kr(a,h,l,u,c,f,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Kr(a,h,l,u,c,f,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Kr(a,h,l,u,c,f,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Kr(a,h,l,u,c,f,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tg(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Er(n,i)&&ep(n,e,e.next,i)&&Ao(n,i)&&Ao(i,n)&&(t.push(n.i,e.i,i.i),Ro(e),Ro(e.next),e=s=i),e=e.next}while(e!==s);return Cs(e)}function eg(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hg(o,a)){let l=np(o,a);o=Cs(o,o.next),l=Cs(l,l.next),To(o,t,e,n,i,r,0),To(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ng(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Qd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(cg(c))}i.sort(ig);for(let r=0;r<i.length;r++)e=sg(i[r],e);return e}function ig(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function sg(s,t){let e=rg(s,t);if(!e)return t;let n=np(e,s);return Cs(n,n.next),Cs(e,e.next)}function rg(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Er(s,e))return e;do{if(Er(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&tp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Ao(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&og(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function og(s,t){return je(s.prev,s,t.prev)<0&&je(t.next,s,s.next)<0}function ag(s,t,e,n){let i=s;do i.z===0&&(i.z=Nh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lg(i)}function lg(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Nh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function tp(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Kr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&tp(s,t,e,n,i,r,o,a)}function hg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ug(s,t)&&(Ao(s,t)&&Ao(t,s)&&fg(s,t)&&(je(s.prev,s,t.prev)||je(s,t.prev,t))||Er(s,t)&&je(s.prev,s,s.next)>0&&je(t.prev,t,t.next)>0)}function je(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Er(s,t){return s.x===t.x&&s.y===t.y}function ep(s,t,e,n){let i=Na(je(s,t,e)),r=Na(je(s,t,n)),o=Na(je(e,n,s)),a=Na(je(e,n,t));return!!(i!==r&&o!==a||i===0&&Da(s,e,t)||r===0&&Da(s,n,t)||o===0&&Da(e,s,n)||a===0&&Da(e,t,n))}function Da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Na(s){return s>0?1:s<0?-1:0}function ug(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ep(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ao(s,t){return je(s.prev,s,s.next)<0?je(s,t,s.next)>=0&&je(s,s.prev,t)>=0:je(s,t,s.prev)<0||je(s,s.next,t)<0}function fg(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function np(s,t){let e=Uh(s.i,s.x,s.y),n=Uh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(s,t,e,n){let i=Uh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Fh=class{static triangulate(t,e,n=2){return J0(t,e,n)}},Es=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];od(t),ad(n,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ad(n,e[l]);let a=Fh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ad(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ci=class s extends he{constructor(t=new Zn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:pg,M,_=!1,w,S,v,b;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Q),S=new L,v=new L,b=new L}f||(m=0,d=0,p=0,x=0);let P=a.extractPoints(c),A=P.shape,R=P.holes;if(!Es.isClockWise(A)){A=A.reverse();for(let Q=0,mt=R.length;Q<mt;Q++){let gt=R[Q];Es.isClockWise(gt)&&(R[Q]=gt.reverse())}}function U(Q){let gt=10000000000000001e-36,Ut=Q[0];for(let ht=1;ht<=Q.length;ht++){let qt=ht%Q.length,Lt=Q[qt],te=Lt.x-Ut.x,pe=Lt.y-Ut.y,Se=te*te+pe*pe,B=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Ut.x),Math.abs(Ut.y)),$e=gt*B*B;if(Se<=$e){Q.splice(qt,1),ht--;continue}Ut=Lt}}U(A),R.forEach(U);let I=R.length,O=A;for(let Q=0;Q<I;Q++){let mt=R[Q];A=A.concat(mt)}function z(Q,mt,gt){return mt||oe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(mt,gt)}let G=A.length;function rt(Q,mt,gt){let Ut,ht,qt,Lt=Q.x-mt.x,te=Q.y-mt.y,pe=gt.x-Q.x,Se=gt.y-Q.y,B=Lt*Lt+te*te,$e=Lt*Se-te*pe;if(Math.abs($e)>Number.EPSILON){let ue=Math.sqrt(B),Ae=Math.sqrt(pe*pe+Se*Se),St=mt.x-te/ue,We=mt.y+Lt/ue,jt=gt.x-Se/Ae,ee=gt.y+pe/Ae,D=((jt-St)*Se-(ee-We)*pe)/(Lt*Se-te*pe);Ut=St+Lt*D-Q.x,ht=We+te*D-Q.y;let E=Ut*Ut+ht*ht;if(E<=2)return new ot(Ut,ht);qt=Math.sqrt(E/2)}else{let ue=!1;Lt>Number.EPSILON?pe>Number.EPSILON&&(ue=!0):Lt<-Number.EPSILON?pe<-Number.EPSILON&&(ue=!0):Math.sign(te)===Math.sign(Se)&&(ue=!0),ue?(Ut=-te,ht=Lt,qt=Math.sqrt(B)):(Ut=Lt,ht=te,qt=Math.sqrt(B/2))}return new ot(Ut/qt,ht/qt)}let V=[];for(let Q=0,mt=O.length,gt=mt-1,Ut=Q+1;Q<mt;Q++,gt++,Ut++)gt===mt&&(gt=0),Ut===mt&&(Ut=0),V[Q]=rt(O[Q],O[gt],O[Ut]);let nt=[],K,Ct=V.concat();for(let Q=0,mt=I;Q<mt;Q++){let gt=R[Q];K=[];for(let Ut=0,ht=gt.length,qt=ht-1,Lt=Ut+1;Ut<ht;Ut++,qt++,Lt++)qt===ht&&(qt=0),Lt===ht&&(Lt=0),K[Ut]=rt(gt[Ut],gt[qt],gt[Lt]);nt.push(K),Ct=Ct.concat(K)}let Vt;if(m===0)Vt=Es.triangulateShape(O,R);else{let Q=[],mt=[];for(let gt=0;gt<m;gt++){let Ut=gt/m,ht=d*Math.cos(Ut*Math.PI/2),qt=p*Math.sin(Ut*Math.PI/2)+x;for(let Lt=0,te=O.length;Lt<te;Lt++){let pe=z(O[Lt],V[Lt],qt);kt(pe.x,pe.y,-ht),Ut===0&&Q.push(pe)}for(let Lt=0,te=I;Lt<te;Lt++){let pe=R[Lt];K=nt[Lt];let Se=[];for(let B=0,$e=pe.length;B<$e;B++){let ue=z(pe[B],K[B],qt);kt(ue.x,ue.y,-ht),Ut===0&&Se.push(ue)}Ut===0&&mt.push(Se)}}Vt=Es.triangulateShape(Q,mt)}let Z=Vt.length,dt=p+x;for(let Q=0;Q<G;Q++){let mt=f?z(A[Q],Ct[Q],dt):A[Q];_?(v.copy(w.normals[0]).multiplyScalar(mt.x),S.copy(w.binormals[0]).multiplyScalar(mt.y),b.copy(M[0]).add(v).add(S),kt(b.x,b.y,b.z)):kt(mt.x,mt.y,0)}for(let Q=1;Q<=h;Q++)for(let mt=0;mt<G;mt++){let gt=f?z(A[mt],Ct[mt],dt):A[mt];_?(v.copy(w.normals[Q]).multiplyScalar(gt.x),S.copy(w.binormals[Q]).multiplyScalar(gt.y),b.copy(M[Q]).add(v).add(S),kt(b.x,b.y,b.z)):kt(gt.x,gt.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let mt=Q/m,gt=d*Math.cos(mt*Math.PI/2),Ut=p*Math.sin(mt*Math.PI/2)+x;for(let ht=0,qt=O.length;ht<qt;ht++){let Lt=z(O[ht],V[ht],Ut);kt(Lt.x,Lt.y,u+gt)}for(let ht=0,qt=R.length;ht<qt;ht++){let Lt=R[ht];K=nt[ht];for(let te=0,pe=Lt.length;te<pe;te++){let Se=z(Lt[te],K[te],Ut);_?kt(Se.x,Se.y+M[h-1].y,M[h-1].x+gt):kt(Se.x,Se.y,u+gt)}}}Pt(),Wt();function Pt(){let Q=i.length/3;if(f){let mt=0,gt=G*mt;for(let Ut=0;Ut<Z;Ut++){let ht=Vt[Ut];be(ht[2]+gt,ht[1]+gt,ht[0]+gt)}mt=h+m*2,gt=G*mt;for(let Ut=0;Ut<Z;Ut++){let ht=Vt[Ut];be(ht[0]+gt,ht[1]+gt,ht[2]+gt)}}else{for(let mt=0;mt<Z;mt++){let gt=Vt[mt];be(gt[2],gt[1],gt[0])}for(let mt=0;mt<Z;mt++){let gt=Vt[mt];be(gt[0]+G*h,gt[1]+G*h,gt[2]+G*h)}}n.addGroup(Q,i.length/3-Q,0)}function Wt(){let Q=i.length/3,mt=0;pt(O,mt),mt+=O.length;for(let gt=0,Ut=R.length;gt<Ut;gt++){let ht=R[gt];pt(ht,mt),mt+=ht.length}n.addGroup(Q,i.length/3-Q,1)}function pt(Q,mt){let gt=Q.length;for(;--gt>=0;){let Ut=gt,ht=gt-1;ht<0&&(ht=Q.length-1);for(let qt=0,Lt=h+m*2;qt<Lt;qt++){let te=G*qt,pe=G*(qt+1),Se=mt+Ut+te,B=mt+ht+te,$e=mt+ht+pe,ue=mt+Ut+pe;at(Se,B,$e,ue)}}}function kt(Q,mt,gt){l.push(Q),l.push(mt),l.push(gt)}function be(Q,mt,gt){lt(Q),lt(mt),lt(gt);let Ut=i.length/3,ht=y.generateTopUV(n,i,Ut-3,Ut-2,Ut-1);Jt(ht[0]),Jt(ht[1]),Jt(ht[2])}function at(Q,mt,gt,Ut){lt(Q),lt(mt),lt(Ut),lt(mt),lt(gt),lt(Ut);let ht=i.length/3,qt=y.generateSideWallUV(n,i,ht-6,ht-3,ht-2,ht-1);Jt(qt[0]),Jt(qt[1]),Jt(qt[3]),Jt(qt[1]),Jt(qt[2]),Jt(qt[3])}function lt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Jt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Dh[i.type]().fromJSON(i)),new s(n,t.options)}},pg={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-p),new ot(x,1-g)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-p),new ot(m,1-g)]}};function mg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ps=class s extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Is=class s extends he{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ge(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,f=new ot,d=new L,p=new L,x=new L,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*i,_=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*w,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let v=l[3*S+0]*_,b=l[3*S+1],P=l[3*S+0]*w;c.push(v,b,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,w=_,S=_+t.length,v=_+t.length+1,b=_+1;r.push(w,S,b),r.push(v,b,S)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var pn=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;d.push(M,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ls=class s extends he{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new L,p=new ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,_=y+n+1,w=y+n+2,S=y+1;a.push(M,_,S),a.push(_,w,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ie=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=i+P*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],w=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(M,_,S),(g!==n-1||l<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ne=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ld(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ld(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){let t={};for(let e=0;e<s.length;e++){let n=zs(s[e]);for(let i in n)t[i]=n[i]}return t}function ld(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var hc={clone:zs,merge:An},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new de().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Dt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ei=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Ih:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*n-e;break;case Ih:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+M*o[l+w]+_*o[u+w];return r}},ul=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=u[g],M=u[g+1],_=t*f+p*2,w=h[_],S=h[_+1],v=_g(n,e,y,w,i);r[p]=ip(v,x,M,S,m)}return r}};function ip(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function vg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function _g(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=ip(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=vg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ua(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ua(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ua(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&c0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ua(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function hd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=$a;var os=class extends zn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="color";var ml=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};ml.prototype.ValueTypeName="number";var gl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends zn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=io;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};xl.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sp=new yl,vl=class{constructor(t){this.manager=t!==void 0?t:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ds=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new de,ud=new L,fd=new L,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new L,Oa=new Ve,xi=new L,Io=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fa,Oa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new L,dd=new ot,pd=new ot,Ge=class extends Io{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oh=class extends wr{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ts*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Lo=class extends ls{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},kh=class extends wr{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends ls{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Us=class extends Io{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends wr{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Do=class extends ls{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var dr=-90,pr=1,Tr=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(dr,pr,t,e);i.layers=this.layers,this.add(i);let r=new Ge(dr,pr,t,e);r.layers=this.layers,this.add(r);let o=new Ge(dr,pr,t,e);o.layers=this.layers,this.add(o);let a=new Ge(dr,pr,t,e);a.layers=this.layers,this.add(a);let l=new Ge(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Ge(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_l=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",Mg=new RegExp("["+xu+"]","g"),yu="[^"+xu+"]",bg="[^"+xu.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",yu),Eg=/(WCOD+)?/.source.replace("WCOD",bg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Ag=new RegExp("^"+Sg+Eg+wg+Tg+"$"),Rg=["material","materials","bones","map"],Hh=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Hh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var Eu=class Eu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Eu.prototype.isMatrix2=!0;var zh=Eu;function vu(s,t,e,n){let i=Cg(n);switch(e){case su:return s*t;case Cl:return s*t/i.components*i.byteLength;case Pl:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case Il:return s*t*2/i.components*i.byteLength;case ru:return s*t*3/i.components*i.byteLength;case ui:return s*t*4/i.components*i.byteLength;case Ll:return s*t*4/i.components*i.byteLength;case Fo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(s,16)*Math.max(t,8)/4;case Dl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case Ol:case kl:case Hl:case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Ho:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(s){switch(s){case Nn:case tu:return{byteLength:1,components:1};case Cr:case eu:case In:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case hi:case Tl:case jn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ig(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dg=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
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
#endif`,qg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Sx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Px=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,Hy=`#define DISTANCE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,$y=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,Ky=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Lg,alphahash_pars_fragment:Dg,alphamap_fragment:Ng,alphamap_pars_fragment:Ug,alphatest_fragment:Fg,alphatest_pars_fragment:Og,aomap_fragment:kg,aomap_pars_fragment:Bg,batching_pars_vertex:Hg,batching_vertex:zg,begin_vertex:Gg,beginnormal_vertex:Vg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:qg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:jg,color_fragment:Jg,color_pars_fragment:Kg,color_pars_vertex:Qg,color_vertex:tx,common:ex,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:fx,envmap_physical_pars_fragment:Sx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:yx,lightmap_pars_fragment:vx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:Mx,lights_pars_begin:bx,lights_toon_fragment:Ex,lights_toon_pars_fragment:wx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:Px,lights_fragment_maps:Ix,lights_fragment_end:Lx,lightprobes_pars_fragment:Dx,logdepthbuf_fragment:Nx,logdepthbuf_pars_fragment:Ux,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Ox,map_fragment:kx,map_pars_fragment:Bx,map_particle_fragment:Hx,map_particle_pars_fragment:zx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:$x,normal_fragment_begin:Zx,normal_fragment_maps:jx,normal_pars_fragment:Jx,normal_pars_vertex:Kx,normal_vertex:Qx,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:ly,dithering_fragment:cy,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:yy,skinning_vertex:vy,skinnormal_vertex:_y,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:Ey,transmission_fragment:wy,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Ny,cube_vert:Uy,cube_frag:Fy,depth_vert:Oy,depth_frag:ky,distance_vert:By,distance_frag:Hy,equirect_vert:zy,equirect_frag:Gy,linedashed_vert:Vy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:$y,meshmatcap_vert:Zy,meshmatcap_frag:jy,meshnormal_vert:Jy,meshnormal_frag:Ky,meshphong_vert:Qy,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},It={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ci={basic:{uniforms:An([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:An([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:An([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:An([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:An([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:An([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:An([It.points,It.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:An([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:An([It.common,It.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:An([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:An([It.sprite,It.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:An([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:An([It.lights,It.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var uc={r:0,b:0,g:0},uv=new de,Ap=new ae;Ap.set(-1,0,0,0,1,0,0,0,1);function fv(s,t,e,n,i,r){let o=new Mt(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1,_=d(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let _=d(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new Le(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:zs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=Me.getTransfer(_.colorSpace)!==Pe,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new pn(2,2),new Ue({name:"BackgroundMaterial",uniforms:zs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(uc,gu(s)),e.buffers.color.setClear(uc.r,uc.g,uc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function dv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(R,C,U,I,O){let z=!1,G=u(R,I,U,C);r!==G&&(r=G,c(r.object)),z=d(R,I,U,O),z&&p(R,I,U,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(R,C,U,I),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,C,U,I){let O=I.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let G=R.isInstancedMesh===!0?R.id:0,rt=z[G];rt===void 0&&(rt={},z[G]=rt);let V=rt[U.id];V===void 0&&(V={},rt[U.id]=V);let nt=V[O];return nt===void 0&&(nt=f(l()),V[O]=nt),nt}function f(R){let C=[],U=[],I=[];for(let O=0;O<e;O++)C[O]=0,U[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,C,U,I){let O=r.attributes,z=C.attributes,G=0,rt=U.getAttributes();for(let V in rt)if(rt[V].location>=0){let K=O[V],Ct=z[V];if(Ct===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Ct=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Ct=R.instanceColor)),K===void 0||K.attribute!==Ct||Ct&&K.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function p(R,C,U,I){let O={},z=C.attributes,G=0,rt=U.getAttributes();for(let V in rt)if(rt[V].location>=0){let K=z[V];K===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let Ct={};Ct.attribute=K,K&&K.data&&(Ct.data=K.data),O[V]=Ct,G++}r.attributes=O,r.attributesNum=G,r.index=I}function x(){let R=r.newAttributes;for(let C=0,U=R.length;C<U;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){let U=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;U[R]=1,I[R]===0&&(s.enableVertexAttribArray(R),I[R]=1),O[R]!==C&&(s.vertexAttribDivisor(R,C),O[R]=C)}function y(){let R=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==R[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function M(R,C,U,I,O,z,G){G===!0?s.vertexAttribIPointer(R,C,U,O,z):s.vertexAttribPointer(R,C,U,I,O,z)}function _(R,C,U,I){x();let O=I.attributes,z=U.getAttributes(),G=C.defaultAttributeValues;for(let rt in z){let V=z[rt];if(V.location>=0){let nt=O[rt];if(nt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),nt!==void 0){let K=nt.normalized,Ct=nt.itemSize,Vt=t.get(nt);if(Vt===void 0)continue;let Z=Vt.buffer,dt=Vt.type,Pt=Vt.bytesPerElement,Wt=dt===s.INT||dt===s.UNSIGNED_INT||nt.gpuType===Tl;if(nt.isInterleavedBufferAttribute){let pt=nt.data,kt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,be=nt.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)g(V.location+at,pt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let at=0;at<V.locationSize;at++)m(V.location+at);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let at=0;at<V.locationSize;at++)M(V.location+at,Ct/V.locationSize,dt,K,kt*Pt,(be+Ct/V.locationSize*at)*Pt,Wt)}else{if(nt.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt,nt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let pt=0;pt<V.locationSize;pt++)M(V.location+pt,Ct/V.locationSize,dt,K,Ct*Pt,Ct/V.locationSize*pt*Pt,Wt)}}else if(G!==void 0){let K=G[rt];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(V.location,K);break;case 3:s.vertexAttrib3fv(V.location,K);break;case 4:s.vertexAttrib4fv(V.location,K);break;default:s.vertexAttrib1fv(V.location,K)}}}}y()}function w(){P();for(let R in n){let C=n[R];for(let U in C){let I=C[U];for(let O in I){let z=I[O];for(let G in z)h(z[G].object),delete z[G];delete I[O]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let U in C){let I=C[U];for(let O in I){let z=I[O];for(let G in z)h(z[G].object),delete z[G];delete I[O]}}delete n[R.id]}function v(R){for(let C in n){let U=n[C];for(let I in U){let O=U[I];if(O[R.id]===void 0)continue;let z=O[R.id];for(let G in z)h(z[G].object),delete z[G];delete O[R.id]}}}function b(R){for(let C in n){let U=n[C],I=R.isInstancedMesh===!0?R.id:0,O=U[I];if(O!==void 0){for(let z in O){let G=O[z];for(let rt in G)h(G[rt].object),delete G[rt];delete O[z]}delete U[I],Object.keys(U).length===0&&delete n[C]}}}function P(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function pv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==ui&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Nn&&v!==jn&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function gv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new oi,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let w=0;w!==M;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var qo=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Os});r.uniforms.tEquirect.value=e;let o=new Ot(i,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Pn),new Tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},rp=256,xv=3,yv=20,Rp=256,Cp=16,vv=3,_v=new L,Mv=new Mt,Ir=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ot(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=_v}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Mv));let m=new Tr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,fu(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===Rr?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=op(t,!1,!1),n=Math.log2(t)-xv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=op(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Sv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-vv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Rp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ev());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function op(s,t,e){return new qo(s,{minFilter:Gn,generateMipmaps:t,type:In,colorSpace:so,depthBuffer:e})}function Yo(s,t,e){return new Ue({name:s,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Qe,blending:Os,depthTest:!1,depthWrite:!1})}function bv(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rp}u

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
	`)}function Sv(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function Ev(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function ap(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sl||d===El)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new qo(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Sl||d===El,x=d===Bs||d===Rr;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ir(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ir(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Sl?f.mapping=Bs:d===El&&(f.mapping=Rr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Tv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function Av(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?fo:uo,_=new M(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,P=0;b<y;b+=3){let A=v[b+0],R=v[b+1],C=v[b+2];w[P++]=A,w[P++]=R,w[P++]=R,w[P++]=C,w[P++]=C,w[P++]=A}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let P=v+0,A=v+1,R=v+2;w[b++]=P,w[b++]=A,w[b++]=A,w[b++]=R,w[b++]=R,w[b++]=P}}_.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Rv(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Pv(s,t,e){let n=new WeakMap,i=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*u),v=new lo(S,_,w,u);v.type=jn,v.needsUpdate=!0;let b=M*4;for(let A=0;A<u;A++){let R=m[A],C=g[A],U=y[A],I=_*w*4*A;for(let O=0;O<R.count;O++){let z=O*b;d===!0&&(i.fromBufferAttribute(R,O),S[I+z+0]=i.x,S[I+z+1]=i.y,S[I+z+2]=i.z,S[I+z+3]=0),p===!0&&(i.fromBufferAttribute(C,O),S[I+z+4]=i.x,S[I+z+5]=i.y,S[I+z+6]=i.z,S[I+z+7]=0),x===!0&&(i.fromBufferAttribute(U,O),S[I+z+8]=i.x,S[I+z+9]=i.y,S[I+z+10]=i.z,S[I+z+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new ot(_,w)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Iv(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Lv={[Yh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[No]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function Dv(s,t,e,n,i,r){let o=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new he;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(h,u),d=new Us(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,v=o.height;M.length>0&&a===null&&(a=new un(S,v,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new un(S,v,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new zi(S,v),r===!0&&(c.format=Gi,c.type=Hs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(S,v),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===Ai&&M.length===0)return!1;if(y=S,S!==null){let v=S.width,b=S.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return _},this.end=function(w,S){w.toneMapping=g,m=!0;let v=o,b=a;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(w,b,v,S),A.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Me.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let P=Lv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Pp=new vn,Ip=new zi(1,1),Lp=new yo(1),Dp=new lo,Np=new Ja,Up=new xo,cp=[],hp=[],up=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function Lr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=cp[i];if(r===void 0&&(r=new Float32Array(i),cp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function rn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function on(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pc(s,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Nv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2fv(this.addr,t),on(e,t)}}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;s.uniform3fv(this.addr,t),on(e,t)}}function Ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4fv(this.addr,t),on(e,t)}}function kv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;dp.set(n),s.uniformMatrix2fv(this.addr,!1,dp),on(e,n)}}function Bv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;fp.set(n),s.uniformMatrix3fv(this.addr,!1,fp),on(e,n)}}function Hv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;up.set(n),s.uniformMatrix4fv(this.addr,!1,up),on(e,n)}}function zv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2iv(this.addr,t),on(e,t)}}function Vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3iv(this.addr,t),on(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4iv(this.addr,t),on(e,t)}}function Xv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2uiv(this.addr,t),on(e,t)}}function Yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3uiv(this.addr,t),on(e,t)}}function $v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4uiv(this.addr,t),on(e,t)}}function mc(s){return s.version===0&&(s.compareFunction=lu,s.needsUpdate=!0),s}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=mc(Ip):r=Pp,e.setTexture2D(t||r,i)}function jv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Np,i)}function Jv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=mc(Lp):r=Up,e.setTextureCube(t||r,i)}function Kv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dp,i)}function Qv(s){switch(s){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return Ov;case 35674:return kv;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return zv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}function t_(s,t){s.uniform1fv(this.addr,t)}function e_(s,t){let e=Lr(t,this.size,2);s.uniform2fv(this.addr,e)}function n_(s,t){let e=Lr(t,this.size,3);s.uniform3fv(this.addr,e)}function i_(s,t){let e=Lr(t,this.size,4);s.uniform4fv(this.addr,e)}function s_(s,t){let e=Lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function r_(s,t){let e=Lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function o_(s,t){let e=Lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function a_(s,t){s.uniform1iv(this.addr,t)}function l_(s,t){s.uniform2iv(this.addr,t)}function c_(s,t){s.uniform3iv(this.addr,t)}function h_(s,t){s.uniform4iv(this.addr,t)}function u_(s,t){s.uniform1uiv(this.addr,t)}function f_(s,t){s.uniform2uiv(this.addr,t)}function d_(s,t){s.uniform3uiv(this.addr,t)}function p_(s,t){s.uniform4uiv(this.addr,t)}function m_(s,t,e){let n=this.cache,i=t.length,r=pc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=mc(Ip):o=Pp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function g_(s,t,e){let n=this.cache,i=t.length,r=pc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Np,r[o])}function x_(s,t,e){let n=this.cache,i=t.length,r=pc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=mc(Lp):o=Up;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function y_(s,t,e){let n=this.cache,i=t.length,r=pc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Dp,r[o])}function v_(s){switch(s){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}var Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}},Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function pp(s,t){s.seq.push(t),s.map[t.id]=t}function __(s,t,e){let n=s.name,i=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pp(e,c===void 0?new Au(a,s,t):new Ru(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Cu(a),pp(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);__(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function mp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var M_=37297,b_=0;function S_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gp=new ae;function E_(s){Me._getMatrix(gp,Me.workingColorSpace,s);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case ro:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+S_(s.getShaderSource(t),a)}else return r}function w_(s,t){let e=E_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T_={[Yh]:"Linear",[$h]:"Reinhard",[Zh]:"Cineon",[jh]:"ACESFilmic",[Kh]:"AgX",[No]:"Neutral",[Jh]:"Custom"};function A_(s,t){let e=T_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new L;function R_(){Me.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function P_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xo(s){return s!==""}function yp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(s){return s.replace(L_,D_)}function D_(s,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pu(e)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(s){return s.replace(N_,U_)}function U_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var F_={[Fs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function O_(s){return F_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k_={[Rr]:"ENVMAP_MODE_REFRACTION"};function B_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function z_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":H_[s.combine]||"ENVMAP_BLENDING_NONE"}function G_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=B_(e),u=z_(e),f=C_(e),d=P_(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(x=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ai?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Pu(o),o=yp(o,e),o=vp(o,e),a=Pu(a),a=yp(a,e),a=vp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,_=mp(i,i.VERTEX_SHADER,y),w=mp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",C=i.getShaderInfoLog(_)||"",U=i.getShaderInfoLog(w)||"",I=R.trim(),O=C.trim(),z=U.trim(),G=!0,rt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,w);else{let V=xp(i,_,"vertex"),nt=xp(i,w,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+nt)}else I!==""?Qt("WebGLProgram: Program Info Log:",I):(O===""||z==="")&&(rt=!1);rt&&(A.diagnostics={runnable:G,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(_),i.deleteShader(w),v=new Pr(i,p),b=I_(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,M_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var V_=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lu(t),e.set(t,n)),n}},Lu=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};function W_(s){return s===hs||s===Ho||s===zo}function X_(s,t,e,n,i,r){let o=new co,a=new Iu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,P,A,R,C){let U=A.fog,I=R.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||O,z),rt=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=nt!==void 0?nt.length:0,Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let Vt,Z,dt,Pt;if(rt){let Nt=Ci[rt];Vt=Nt.vertexShader,Z=Nt.fragmentShader}else{Vt=v.vertexShader,Z=v.fragmentShader;let Nt=a.getVertexShaderStage(v),De=a.getFragmentShaderStage(v);a.update(v,Nt,De),dt=Nt.id,Pt=De.id}let Wt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),kt=R.isInstancedMesh===!0,be=R.isBatchedMesh===!0,at=!!v.map,lt=!!v.matcap,Jt=!!G,Q=Jt&&G.isPMREMTexture===!0,mt=!!v.aoMap,gt=!!v.lightMap,Ut=!!v.bumpMap&&v.wireframe===!1,ht=!!v.normalMap,qt=!!v.displacementMap,Lt=!!v.emissiveMap,te=!!v.metalnessMap,pe=!!v.roughnessMap,Se=v.anisotropy>0,B=v.clearcoat>0,$e=v.diffuseRoughness>0,ue=v.dispersion>0,Ae=v.retroreflectivity>0,St=v.iridescence>0,We=v.sheen>0,jt=v.transmission>0,ee=Se&&!!v.anisotropyMap,D=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,H=B&&!!v.clearcoatRoughnessMap,it=$e&&!!v.diffuseRoughnessMap,et=St&&!!v.iridescenceMap,ut=St&&!!v.iridescenceThicknessMap,vt=We&&!!v.sheenColorMap,j=We&&!!v.sheenRoughnessMap,tt=!!v.specularMap,_t=!!v.specularColorMap,F=!!v.specularIntensityMap,st=jt&&!!v.transmissionMap,J=jt&&!!v.thicknessMap,wt=!!v.gradientMap,yt=!!v.alphaMap,Et=v.alphaTest>0,Yt=!!v.alphaHash,me=!!v.extensions,ft=Ai;v.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ft=s.toneMapping);let Kt=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,fe={shaderID:rt,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:Z,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:Pt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:be,batchingColor:be&&R._colorsTexture!==null,instancing:kt,instancingColor:kt&&R.instanceColor!==null,instancingMorph:kt&&R.morphTexture!==null,outputColorSpace:Wt===null?s.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:lt,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?Kt.length-1:null,envMapSize:Q?Kt[0].width:null,aoMap:mt,lightMap:gt,bumpMap:Ut,normalMap:ht,displacementMap:qt,emissiveMap:Lt,normalMapObjectSpace:ht&&v.normalMapType===Hd,normalMapTangentSpace:ht&&v.normalMapType===Go,packedNormalMap:ht&&v.normalMapType===Go&&W_(v.normalMap.format),metalnessMap:te,roughnessMap:pe,anisotropy:Se,anisotropyMap:ee,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:$e,diffuseRoughnessMap:it,dispersion:ue,retroreflection:Ae,iridescence:St,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:We,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:_t,specularIntensityMap:F,transmission:jt,transmissionMap:st,thicknessMap:J,gradientMap:wt,opaque:v.transparent===!1&&v.blending===cs&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:Et,alphaHash:Yt,combine:v.combine,mapUv:at&&d(v.map.channel),aoMapUv:mt&&d(v.aoMap.channel),lightMapUv:gt&&d(v.lightMap.channel),bumpMapUv:Ut&&d(v.bumpMap.channel),normalMapUv:ht&&d(v.normalMap.channel),displacementMapUv:qt&&d(v.displacementMap.channel),emissiveMapUv:Lt&&d(v.emissiveMap.channel),metalnessMapUv:te&&d(v.metalnessMap.channel),roughnessMapUv:pe&&d(v.roughnessMap.channel),anisotropyMapUv:ee&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:_t&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:st&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:yt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ht||Se),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(at||yt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ht===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ce,flipSided:v.side===Qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=f[v.type],P;if(b){let A=Ci[b];P=hc.clone(A.uniforms)}else P=v.uniforms;return P}function M(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new G_(s,b,v,i),c.push(P),h.set(b,P)),P}function _(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function q_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Y_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function bp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Y_),n.length>1&&n.sort(d||bp),i.length>1&&i.sort(d||bp)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function $_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Sp,s.set(n,[o])):i>=r.length?(o=new Sp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Z_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Mt};break;case"SpotLight":e={position:new L,direction:new L,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function j_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var J_=0;function K_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Q_(s){let t=new Z_,e=j_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new de,o=new de;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,w=0,S=0,v=0,b=0,P=0,A=0;c.sort(K_);for(let C=0,U=c.length;C<U;C++){let I=c[C],O=I.color,z=I.intensity,G=I.distance,rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],z);A++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,K=e.get(I);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=rt;let Ct=nt.getViewportCount();for(let Vt=0;Vt<Ct;Vt++)n.sunShadowMatrix[x+Vt]=nt.getMatrix(Vt),n.sunShadowCascade[x+Vt]=nt._cascadeData[Vt];x+=Ct,p++}n.sun[d]=V,d++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,K=e.get(I);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=V,m++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(O).multiplyScalar(z),V.distance=G,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[y]=V;let nt=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,nt.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=nt.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=rt,v++}y++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(O).multiplyScalar(z),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=V,M++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let nt=I.shadow,K=e.get(I);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,K.shadowCameraNear=nt.camera.near,K.shadowCameraFar=nt.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(z),V.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[_]=V,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=A,n.version=J_++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Ep(s){let t=new Q_(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ep(s),t.set(i,[a])):r>=o.length?(a=new Ep(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],s1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],wp=new de,Wo=new L,Tu=new L;function r1(s,t,e){let n=new is,i=new ot,r=new ot,o=new qe,a=new ll,l=new cl,c={},h=e.maxTextureSize,u={[Ti]:Qe,[Qe]:Ti,[Ce]:Ce},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(S,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xd&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Os),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=g!==this.type;U&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let z=S[I],G=z.shadow;if(G===void 0){Qt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let rt=G.getFrameExtents();i.multiply(rt),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,G.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ar){if(z.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new un(i.x,i.y,{format:hs,type:In,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new zi(i.x,i.y,jn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=Hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn}else z.isPointLight?(G.map=new qo(i.x),G.map.depthTexture=new yo(i.x,hi)):(G.map=new un(i.x,i.y),G.map.depthTexture=new zi(i.x,i.y,hi)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=Hi,this.type===Fs?(G.map.depthTexture.compareFunction=V?au:ou,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let nt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,b);let K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ct=0;Ct<nt;Ct++){let Vt=G.getCamera(Ct);if(z.isPointLight){let Z=G.camera,dt=G.matrix,Pt=z.distance||Z.far;Pt!==Z.far&&(Z.far=Pt,Z.updateProjectionMatrix()),Wo.setFromMatrixPosition(z.matrixWorld),Z.position.copy(Wo),Tu.copy(Z.position),Tu.add(i1[Ct]),Z.up.copy(s1[Ct]),Z.lookAt(Tu),Z.updateMatrixWorld(),dt.makeTranslation(-Wo.x,-Wo.y,-Wo.z),wp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(wp,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Ct),s.clear();else{Ct===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(Ct);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(o)}n=G.getFrustum(Ct),_(v,b,Vt,z,K,this.type)}G.isPointLightShadow!==!0&&this.type===Ar&&y(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,A,R)};function y(S,v){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new un(i.x,i.y,{format:hs,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,b,d,x,null)}function M(S,v,b,P){let A=null,R=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)A=R;else if(A=b.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,U=v.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let O=I[U];O===void 0&&(O=A.clone(),I[U]=O,v.addEventListener("dispose",w)),A=O}if(A.visible=v.visible,A.wireframe=v.wireframe,P===Ar?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=s.properties.get(A);C.light=b}return A}function _(S,v,b,P,A,R){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ar)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=t.update(S),O=S.material;if(Array.isArray(O)){let z=I.groups;for(let G=0,rt=z.length;G<rt;G++){let V=z[G],nt=O[V.materialIndex];if(nt&&nt.visible){let K=M(S,nt,P,R);S.onBeforeShadow(s,S,v,b,I,K,V),s.renderBufferDirect(b,null,I,K,S,V),S.onAfterShadow(s,S,v,b,I,K,V)}}}else if(O.visible){let z=M(S,O,P,R);S.onBeforeShadow(s,S,v,b,I,z,null),s.renderBufferDirect(b,null,I,z,S,null),S.onAfterShadow(s,S,v,b,I,z,null)}}let U=S.children;for(let I=0,O=U.length;I<O;I++)_(U[I],v,b,P,A,R)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function o1(s,t){function e(){let F=!1,st=new qe,J=null,wt=new qe(0,0,0,0);return{setMask:function(yt){J!==yt&&!F&&(s.colorMask(yt,yt,yt,yt),J=yt)},setLocked:function(yt){F=yt},setClear:function(yt,Et,Yt,me,ft){ft===!0&&(yt*=me,Et*=me,Yt*=me),st.set(yt,Et,Yt,me),wt.equals(st)===!1&&(s.clearColor(yt,Et,Yt,me),wt.copy(st))},reset:function(){F=!1,J=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,st=!1,J=null,wt=null,yt=null;return{setReversed:function(Et){if(st!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),st=Et;let me=yt;yt=null,this.setClear(me)}},getReversed:function(){return st},setTest:function(Et){Et?pt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(Et){J!==Et&&!F&&(s.depthMask(Et),J=Et)},setFunc:function(Et){if(st&&(Et=jd[Et]),wt!==Et){switch(Et){case Ha:s.depthFunc(s.NEVER);break;case za:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=Et}},setLocked:function(Et){F=Et},setClear:function(Et){yt!==Et&&(yt=Et,st&&(Et=1-Et),s.clearDepth(Et))},reset:function(){F=!1,J=null,wt=null,yt=null,st=!1}}}function i(){let F=!1,st=null,J=null,wt=null,yt=null,Et=null,Yt=null,me=null,ft=null;return{setTest:function(Kt){F||(Kt?pt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!F&&(s.stencilMask(Kt),st=Kt)},setFunc:function(Kt,fe,Nt){(J!==Kt||wt!==fe||yt!==Nt)&&(s.stencilFunc(Kt,fe,Nt),J=Kt,wt=fe,yt=Nt)},setOp:function(Kt,fe,Nt){(Et!==Kt||Yt!==fe||me!==Nt)&&(s.stencilOp(Kt,fe,Nt),Et=Kt,Yt=fe,me=Nt)},setLocked:function(Kt){F=Kt},setClear:function(Kt){ft!==Kt&&(s.clearStencil(Kt),ft=Kt)},reset:function(){F=!1,st=null,J=null,wt=null,yt=null,Et=null,Yt=null,me=null,ft=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,w=null,S=null,v=null,b=new Mt(0,0,0),P=0,A=!1,R=null,C=null,U=null,I=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,rt=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=rt>=1):V.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=rt>=2);let nt=null,K={},Ct=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),Z=new qe().fromArray(Ct),dt=new qe().fromArray(Vt);function Pt(F,st,J,wt){let yt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(F,Et),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<J;Yt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(st+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Et}let Wt={};Wt[s.TEXTURE_2D]=Pt(s.TEXTURE_2D,s.TEXTURE_2D,1),Wt[s.TEXTURE_CUBE_MAP]=Pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[s.TEXTURE_2D_ARRAY]=Pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Wt[s.TEXTURE_3D]=Pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(gr),Ut(!1),ht(Gh),pt(s.CULL_FACE),mt(Os);function pt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function be(F,st){return f[F]!==st?(s.bindFramebuffer(F,st),f[F]=st,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=st),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=st),!0):!1}function at(F,st){let J=p,wt=!1;if(F){J=d.get(st),J===void 0&&(J=[],d.set(st,J));let yt=F.textures;if(J.length!==yt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Yt=yt.length;Et<Yt;Et++)J[Et]=s.COLOR_ATTACHMENT0+Et;J.length=yt.length,wt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,wt=!0);wt&&s.drawBuffers(J)}function lt(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let Jt={[ks]:s.FUNC_ADD,[vd]:s.FUNC_SUBTRACT,[_d]:s.FUNC_REVERSE_SUBTRACT};Jt[Md]=s.MIN,Jt[bd]=s.MAX;let Q={[Sd]:s.ZERO,[Ed]:s.ONE,[wd]:s.SRC_COLOR,[Xh]:s.SRC_ALPHA,[Id]:s.SRC_ALPHA_SATURATE,[Cd]:s.DST_COLOR,[Ad]:s.DST_ALPHA,[Td]:s.ONE_MINUS_SRC_COLOR,[qh]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[Ld]:s.CONSTANT_COLOR,[Dd]:s.ONE_MINUS_CONSTANT_COLOR,[Nd]:s.CONSTANT_ALPHA,[Ud]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(F,st,J,wt,yt,Et,Yt,me,ft,Kt){if(F===Os){m===!0&&(kt(s.BLEND),m=!1);return}if(m===!1&&(pt(s.BLEND),m=!0),F!==yd){if(F!==g||Kt!==A){if((y!==ks||w!==ks)&&(s.blendEquation(s.FUNC_ADD),y=ks,w=ks),Kt)switch(F){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fe:s.blendFunc(s.ONE,s.ONE);break;case Vh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",F);break}else switch(F){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",F);break}M=null,_=null,S=null,v=null,b.set(0,0,0),P=0,g=F,A=Kt}return}yt=yt||st,Et=Et||J,Yt=Yt||wt,(st!==y||yt!==w)&&(s.blendEquationSeparate(Jt[st],Jt[yt]),y=st,w=yt),(J!==M||wt!==_||Et!==S||Yt!==v)&&(s.blendFuncSeparate(Q[J],Q[wt],Q[Et],Q[Yt]),M=J,_=wt,S=Et,v=Yt),(me.equals(b)===!1||ft!==P)&&(s.blendColor(me.r,me.g,me.b,ft),b.copy(me),P=ft),g=F,A=!1}function gt(F,st){F.side===Ce?kt(s.CULL_FACE):pt(s.CULL_FACE);let J=F.side===Qe;st&&(J=!J),Ut(J),F.blending===cs&&F.transparent===!1?mt(Os):mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;a.setTest(wt),wt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(F){R!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),R=F)}function ht(F){F!==md?(pt(s.CULL_FACE),F!==C&&(F===Gh?s.cullFace(s.BACK):F===gd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),C=F}function qt(F){F!==U&&(G&&s.lineWidth(F),U=F)}function Lt(F,st,J){F?(pt(s.POLYGON_OFFSET_FILL),(I!==st||O!==J)&&(I=st,O=J,o.getReversed()&&(st=-st,J=-J),s.polygonOffset(st,J))):kt(s.POLYGON_OFFSET_FILL)}function te(F){F?pt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function pe(F){F===void 0&&(F=s.TEXTURE0+z-1),nt!==F&&(s.activeTexture(F),nt=F)}function Se(F,st,J){J===void 0&&(nt===null?J=s.TEXTURE0+z-1:J=nt);let wt=K[J];wt===void 0&&(wt={type:void 0,texture:void 0},K[J]=wt),(wt.type!==F||wt.texture!==st)&&(nt!==J&&(s.activeTexture(J),nt=J),s.bindTexture(F,st||Wt[F]),wt.type=F,wt.texture=st)}function B(){let F=K[nt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $e(){try{s.compressedTexImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function Ae(){try{s.texSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function St(){try{s.texSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function We(){try{s.compressedTexSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function ee(){try{s.texStorage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function D(){try{s.texStorage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function H(){try{s.texImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function it(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function et(F,st){u[F]!==st&&(s.pixelStorei(F,st),u[F]=st)}function ut(F){Z.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function vt(F){dt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),dt.copy(F))}function j(F,st){let J=c.get(st);J===void 0&&(J=new WeakMap,c.set(st,J));let wt=J.get(F);wt===void 0&&(wt=s.getUniformBlockIndex(st,F.name),s.uniformBlockBinding(st,wt,wt),J.set(F,wt))}function tt(F,st,J){let yt=c.get(st).get(F);l[yt]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,J),l[yt]=J)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,K={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,w=null,S=null,v=null,b=new Mt(0,0,0),P=0,A=!1,R=null,C=null,U=null,I=null,O=null,Z.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:kt,bindFramebuffer:be,drawBuffers:at,useProgram:lt,setBlending:mt,setMaterial:gt,setFlipSided:Ut,setCullFace:ht,setLineWidth:qt,setPolygonOffset:Lt,setScissorTest:te,activeTexture:pe,bindTexture:Se,unbindTexture:B,compressedTexImage2D:$e,compressedTexImage3D:ue,texImage2D:E,texImage3D:H,pixelStorei:et,getParameter:it,updateUBOMapping:j,uniformBlockBinding:tt,texStorage2D:ee,texStorage3D:D,texSubImage2D:Ae,texSubImage3D:St,compressedTexSubImage2D:We,compressedTexSubImage3D:jt,scissor:ut,viewport:vt,reset:_t}}function a1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):oo("canvas")}function y(D,E,H){let it=1,et=ee(D);if((et.width>H||et.height>H)&&(it=H/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ut=Math.floor(it*et.width),vt=Math.floor(it*et.height);f===void 0&&(f=g(ut,vt));let j=E?g(ut,vt):f;return j.width=ut,j.height=vt,j.getContext("2d").drawImage(D,0,0,ut,vt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+vt+")."),j}else return"data"in D&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function M(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,E,H,it,et,ut=!1){if(D!==null){if(s[D]!==void 0)return s[D];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;it&&(vt=t.get("EXT_texture_norm16"),vt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8),H===s.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),H===s.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),E===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8),H===s.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),H===s.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),H===s.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),E===s.RGBA){let tt=ut?ro:Me.getTransfer(et);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=tt===Pe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),H===s.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(D,E){let H;return D?E===null||E===hi||E===Hs?H=s.DEPTH24_STENCIL8:E===jn?H=s.DEPTH32F_STENCIL8:E===Cr&&(H=s.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===Hs?H=s.DEPTH_COMPONENT24:E===jn?H=s.DEPTH_COMPONENT32F:E===Cr&&(H=s.DEPTH_COMPONENT16),H}function b(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==hn&&D.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),x.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function R(D){U(D.target)}function C(D){I(D.target)}function U(D){D.removeEventListener("dispose",R),A(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function I(D){D.removeEventListener("dispose",C),A(D),rt(D)}function O(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):U(E))}p.clear(),u.clear()}function z(D){let E=n.get(D);if(E.__webglInit===void 0)return;let H=D.source,it=d.get(H);if(it){let et=it[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(D),Object.keys(it).length===0&&d.delete(H)}n.remove(D)}function G(D){let E=n.get(D);s.deleteTexture(E.__webglTexture);let H=D.source,it=d.get(H);delete it[E.__cacheKey],o.memory.textures--}function rt(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=D.depthTexture;if(H&&H.renderTarget===D&&U(H),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ut=0;ut<E.__webglFramebuffer[et].length;ut++)s.deleteFramebuffer(E.__webglFramebuffer[et][ut]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=D.textures;for(let et=0,ut=it.length;et<ut;et++){let vt=n.get(it[et]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(it[et])}n.remove(D)}let V=0;function nt(){V=0}function K(){return V}function Ct(D){V=D}function Vt(){let D=V;return D>=i.maxTextures&&Qt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,D}function Z(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function dt(D,E){let H=n.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let it=D.image;if(it===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(H,D,E);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Pt(D,E){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){gt(H,D,E);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function Wt(D,E){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){gt(H,D,E);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function pt(D,E){let H=n.get(D);if(D.version>0&&H.__version!==D.version){Ut(H,D,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let kt={[vi]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},be={[hn]:s.NEAREST,[kd]:s.NEAREST_MIPMAP_NEAREST,[Uo]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[wl]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},at={[Gd]:s.NEVER,[lu]:s.ALWAYS,[Vd]:s.LESS,[ou]:s.LEQUAL,[Wd]:s.EQUAL,[au]:s.GEQUAL,[Xd]:s.GREATER,[qd]:s.NOTEQUAL};function lt(D,E){if(E.type===jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===wl||E.magFilter===Uo||E.magFilter===Gn||E.minFilter===Pn||E.minFilter===wl||E.minFilter===Uo||E.minFilter===Gn)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,kt[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,kt[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,kt[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,be[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,be[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==Uo&&E.minFilter!==Gn||E.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(D,E){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",R),P(E));let it=E.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let ut=Z(E);if(ut!==D.__cacheKey){et[ut]===void 0&&(et[ut]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[ut].usedTimes++;let vt=et[D.__cacheKey];vt!==void 0&&(et[D.__cacheKey].usedTimes--,vt.usedTimes===0&&G(E)),D.__cacheKey=ut,D.__webglTexture=et[ut].texture}return H}function Q(D,E,H){return Math.floor(Math.floor(D/H)/E)}function mt(D,E,H,it){let ut=D.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,it,E.data);else{ut.sort((F,st)=>F.start-st.start);let vt=0;for(let F=1;F<ut.length;F++){let st=ut[vt],J=ut[F],wt=st.start+st.count,yt=Q(J.start,E.width,4),Et=Q(st.start,E.width,4);J.start<=wt+1&&yt===Et&&Q(J.start+J.count-1,E.width,4)===yt?st.count=Math.max(st.count,J.start+J.count-st.start):(++vt,ut[vt]=J)}ut.length=vt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,st=ut.length;F<st;F++){let J=ut[F],wt=Math.floor(J.start/4),yt=Math.ceil(J.count/4),Et=wt%E.width,Yt=Math.floor(wt/E.width),me=yt,ft=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,Et,Yt,me,ft,H,it,E.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function gt(D,E,H){let it=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=s.TEXTURE_3D);let et=Jt(D,E),ut=E.source;e.bindTexture(it,D.__webglTexture,s.TEXTURE0+H);let vt=n.get(ut);if(ut.version!==vt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=Me.getPrimaries(Me.workingColorSpace),Kt=E.colorSpace===fi?null:Me.getPrimaries(E.colorSpace),fe=E.colorSpace===fi||ft===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=y(E.image,!1,i.maxTextureSize);tt=jt(E,tt);let _t=r.convert(E.format,E.colorSpace),F=r.convert(E.type),st=S(E.internalFormat,_t,F,E.normalized,E.colorSpace,E.isVideoTexture);lt(it,E);let J,wt=E.mipmaps,yt=E.isVideoTexture!==!0,Et=vt.__version===void 0||et===!0,Yt=ut.dataReady,me=b(E,tt);if(E.isDepthTexture)st=v(E.format===Gi,E.type),Et&&(yt?e.texStorage2D(s.TEXTURE_2D,1,st,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,st,tt.width,tt.height,0,_t,F,null));else if(E.isDataTexture)if(wt.length>0){yt&&Et&&e.texStorage2D(s.TEXTURE_2D,me,st,wt[0].width,wt[0].height);for(let ft=0,Kt=wt.length;ft<Kt;ft++)J=wt[ft],yt?Yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,J.width,J.height,_t,F,J.data):e.texImage2D(s.TEXTURE_2D,ft,st,J.width,J.height,0,_t,F,J.data);E.generateMipmaps=!1}else yt?(Et&&e.texStorage2D(s.TEXTURE_2D,me,st,tt.width,tt.height),Yt&&mt(E,tt,_t,F)):e.texImage2D(s.TEXTURE_2D,0,st,tt.width,tt.height,0,_t,F,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,me,st,wt[0].width,wt[0].height,tt.depth);for(let ft=0,Kt=wt.length;ft<Kt;ft++)if(J=wt[ft],E.format!==ui)if(_t!==null)if(yt){if(Yt)if(E.layerUpdates.size>0){let fe=vu(J.width,J.height,E.format,E.type);for(let Nt of E.layerUpdates){let De=J.data.subarray(Nt*fe/J.data.BYTES_PER_ELEMENT,(Nt+1)*fe/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,Nt,J.width,J.height,1,_t,De)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,tt.depth,_t,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,st,J.width,J.height,tt.depth,0,J.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,J.width,J.height,tt.depth,_t,F,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,st,J.width,J.height,tt.depth,0,_t,F,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{yt&&Et&&e.texStorage2D(s.TEXTURE_2D,me,st,wt[0].width,wt[0].height);for(let ft=0,Kt=wt.length;ft<Kt;ft++)J=wt[ft],E.format!==ui?_t!==null?yt?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,J.width,J.height,_t,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,st,J.width,J.height,0,J.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,J.width,J.height,_t,F,J.data):e.texImage2D(s.TEXTURE_2D,ft,st,J.width,J.height,0,_t,F,J.data)}else if(E.isDataArrayTexture)if(yt){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,me,st,tt.width,tt.height,tt.depth),Yt)if(E.layerUpdates.size>0){let ft=vu(tt.width,tt.height,E.format,E.type);for(let Kt of E.layerUpdates){let fe=tt.data.subarray(Kt*ft/tt.data.BYTES_PER_ELEMENT,(Kt+1)*ft/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,tt.width,tt.height,1,_t,F,fe)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,F,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,tt.width,tt.height,tt.depth,0,_t,F,tt.data);else if(E.isData3DTexture)yt?(Et&&e.texStorage3D(s.TEXTURE_3D,me,st,tt.width,tt.height,tt.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,F,tt.data)):e.texImage3D(s.TEXTURE_3D,0,st,tt.width,tt.height,tt.depth,0,_t,F,tt.data);else if(E.isFramebufferTexture){if(Et)if(yt)e.texStorage2D(s.TEXTURE_2D,me,st,tt.width,tt.height);else{let ft=tt.width,Kt=tt.height;for(let fe=0;fe<me;fe++)e.texImage2D(s.TEXTURE_2D,fe,st,ft,Kt,0,_t,F,null),ft>>=1,Kt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ft=s.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),tt.parentNode!==ft){ft.appendChild(tt),u.add(E),ft.onpaint=Kt=>{let fe=Kt.changedElements;for(let Nt of u)fe.includes(Nt.image)&&(Nt.needsUpdate=!0)},ft.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let fe=s.RGBA,Nt=s.RGBA,De=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,fe,Nt,De,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(wt.length>0){if(yt&&Et){let ft=ee(wt[0]);e.texStorage2D(s.TEXTURE_2D,me,st,ft.width,ft.height)}for(let ft=0,Kt=wt.length;ft<Kt;ft++)J=wt[ft],yt?Yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,_t,F,J):e.texImage2D(s.TEXTURE_2D,ft,st,_t,F,J);E.generateMipmaps=!1}else if(yt){if(Et){let ft=ee(tt);e.texStorage2D(s.TEXTURE_2D,me,st,ft.width,ft.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,F,tt)}else e.texImage2D(s.TEXTURE_2D,0,st,_t,F,tt);M(E)&&E.mipmapsAutoUpdate===!0&&_(it),vt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ut(D,E,H){if(E.image.length!==6)return;let it=Jt(D,E),et=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+H);let ut=n.get(et);if(et.version!==ut.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let vt=Me.getPrimaries(Me.workingColorSpace),j=E.colorSpace===fi?null:Me.getPrimaries(E.colorSpace),tt=E.colorSpace===fi||vt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,st=[];for(let Nt=0;Nt<6;Nt++)!_t&&!F?st[Nt]=y(E.image[Nt],!0,i.maxCubemapSize):st[Nt]=F?E.image[Nt].image:E.image[Nt],st[Nt]=jt(E,st[Nt]);let J=st[0],wt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),Et=S(E.internalFormat,wt,yt,E.normalized,E.colorSpace),Yt=E.isVideoTexture!==!0,me=ut.__version===void 0||it===!0,ft=et.dataReady,Kt=b(E,J);lt(s.TEXTURE_CUBE_MAP,E);let fe;if(E.isDepthTexture){if(Et=v(E.format===Gi,E.type),me)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,J.width,J.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Et,J.width,J.height,0,wt,yt,null)}else if(_t){Yt&&me&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Et,J.width,J.height);for(let Nt=0;Nt<6;Nt++){fe=st[Nt].mipmaps;for(let De=0;De<fe.length;De++){let an=fe[De];E.format!==ui?wt!==null?Yt?ft&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De,0,0,an.width,an.height,wt,an.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De,Et,an.width,an.height,0,an.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De,0,0,an.width,an.height,wt,yt,an.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De,Et,an.width,an.height,0,wt,yt,an.data)}}}else{if(fe=E.mipmaps,Yt&&me){fe.length>0&&Kt++;let Nt=ee(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Et,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(F){Yt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,st[Nt].width,st[Nt].height,wt,yt,st[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Et,st[Nt].width,st[Nt].height,0,wt,yt,st[Nt].data);for(let De=0;De<fe.length;De++){let ji=fe[De].image[Nt].image;Yt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De+1,0,0,ji.width,ji.height,wt,yt,ji.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De+1,Et,ji.width,ji.height,0,wt,yt,ji.data)}}else{Yt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,wt,yt,st[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Et,wt,yt,st[Nt]);for(let De=0;De<fe.length;De++){let an=fe[De];Yt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De+1,0,0,wt,yt,an.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,De+1,Et,wt,yt,an.image[Nt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ut.__version=et.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ht(D,E,H,it,et,ut){let vt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),tt=S(H.internalFormat,vt,j,H.normalized,H.colorSpace),_t=n.get(E),F=n.get(H);if(F.__renderTarget=E,!_t.__hasExternalTextures){let st=Math.max(1,E.width>>ut),J=Math.max(1,E.height>>ut);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,tt,st,J,E.depth,0,vt,j,null):e.texImage2D(et,ut,tt,st,J,0,vt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),St(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,et,F.__webglTexture,0,Ae(E)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,et,F.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(D,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let it=E.depthTexture,et=it&&it.isDepthTexture?it.type:null,ut=v(E.stencilBuffer,et),vt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(E),ut,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(E),ut,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ut,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,D)}else{let it=E.textures;for(let et=0;et<it.length;et++){let ut=it[et],vt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),tt=S(ut.internalFormat,vt,j,ut.normalized,ut.colorSpace);St(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(E),tt,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(E),tt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,tt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(D,E,H){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ut=it?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),it?pt(E.depthTexture,0):dt(E.depthTexture,0);let vt=et.__webglTexture,j=Ae(E),tt=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,_t=E.depthTexture.format===Gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)St(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,tt,vt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,_t,tt,vt,0);else if(E.depthTexture.format===Gi)St(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,tt,vt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,_t,tt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(D){let E=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=it}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Lt(E.__webglFramebuffer[it],D,it);else D.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],D,0):Lt(E.__webglFramebuffer,D,0);else if(H){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=s.createRenderbuffer(),qt(E.__webglDepthbuffer[it],D,!1);else{let et=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ut)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),qt(E.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(D,E,H){let it=n.get(D);E!==void 0&&ht(it.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&te(D)}function Se(D){let E=D.texture,H=n.get(D),it=n.get(E);D.addEventListener("dispose",C),P(D);let et=D.textures,ut=D.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=E.version,o.memory.textures++),ut){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<E.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=s.createFramebuffer()}else H.__webglFramebuffer[j]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[j]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(vt)for(let j=0,tt=et.length;j<tt;j++){let _t=n.get(et[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&St(D)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let tt=et[j];H.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let _t=r.convert(tt.format,tt.colorSpace),F=r.convert(tt.type),st=S(tt.internalFormat,_t,F,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),J=Ae(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,st,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,H.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),lt(s.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)ht(H.__webglFramebuffer[j][tt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else ht(H.__webglFramebuffer[j],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,tt=et.length;j<tt;j++){let _t=et[j],F=n.get(_t),st=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,F.__webglTexture),lt(st,_t),ht(H.__webglFramebuffer,D,_t,s.COLOR_ATTACHMENT0+j,st,0),M(_t)&&_(st)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),lt(j,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)ht(H.__webglFramebuffer[tt],D,E,s.COLOR_ATTACHMENT0,j,tt);else ht(H.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,j,0);M(E)?_(j):E.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&te(D)}function B(D){let E=D.textures;for(let H=0,it=E.length;H<it;H++){let et=E[H];if(M(et)&&et.mipmapsAutoUpdate===!0){let ut=w(D),vt=n.get(et).__webglTexture;e.bindTexture(ut,vt),_(ut),e.unbindTexture()}}}let $e=[];function ue(D){if(D.samples>0){if(St(D)===!1){let E=D.textures,H=D.width,it=D.height,et=s.COLOR_BUFFER_BIT,ut=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(D),j=E.length>1;if(j)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let F=n.get(E[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,et,s.NEAREST),l===!0&&($e.length=0,$e.push(s.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&$e.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let F=n.get(E[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,F,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ae(D){return Math.min(i.maxSamples,D.samples)}function St(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function jt(D,E){let H=D.colorSpace,it=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==so&&H!==fi&&(Me.getTransfer(H)===Pe?(it!==ui||et!==Nn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",H)),E}function ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=nt,this.getTextureUnits=K,this.setTextureUnits=Ct,this.setTexture2D=dt,this.setTexture2DArray=Pt,this.setTexture3D=Wt,this.setTextureCube=pt,this.rebindTextures=pe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St,this.dispose=O}function l1(s,t){function e(n,i=fi){let r,o=Me.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return s.BYTE;if(n===eu)return s.SHORT;if(n===Cr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===su)return s.ALPHA;if(n===ru)return s.RGB;if(n===ui)return s.RGBA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Pl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===Il)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===Fo||n===Oo||n===ko||n===Bo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===kl||n===Bl||n===Hl||n===zl||n===Ho||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===kl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===jl||n===Jl||n===Kl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===zo||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends _i{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Du,g={},y=e.getContextAttributes(),M=null,_=null,w=[],S=[],v=new ot,b=null,P=null,A=new Ge;A.viewport=new qe;let R=new Ge;R.viewport=new qe;let C=[A,R],U=new _l,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=w[Z];return dt===void 0&&(dt=new _r,w[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=w[Z];return dt===void 0&&(dt=new _r,w[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=w[Z];return dt===void 0&&(dt=new _r,w[Z]=dt),dt.getHandSpace()};function z(Z){let dt=S.indexOf(Z.inputSource);if(dt===-1)return;let Pt=w[dt];Pt!==void 0&&(Pt.update(Z.inputSource,Z.frame,c||o),Pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",rt);for(let Z=0;Z<w.length;Z++){let dt=S[Z];dt!==null&&(S[Z]=null,w[Z].disconnect(dt))}I=null,O=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Wt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?Gi:Hi,Wt=y.stencil?Hs:hi);let kt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new un(f.textureWidth,f.textureHeight,{format:ui,type:Nn,depthTexture:new zi(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new un(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(Z){for(let dt=0;dt<Z.removed.length;dt++){let Pt=Z.removed[dt],Wt=S.indexOf(Pt);Wt>=0&&(S[Wt]=null,w[Wt].disconnect(Pt))}for(let dt=0;dt<Z.added.length;dt++){let Pt=Z.added[dt],Wt=S.indexOf(Pt);if(Wt===-1){for(let kt=0;kt<w.length;kt++)if(kt>=S.length){S.push(Pt),Wt=kt;break}else if(S[kt]===null){S[kt]=Pt,Wt=kt;break}if(Wt===-1)break}let pt=w[Wt];pt&&pt.connect(Pt)}}function V(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let dt=Z.near,Pt=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),U.near=R.near=A.near=dt,U.far=R.far=A.far=Pt,(I!==U.near||O!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,O=U.far),U.layers.mask=Z.layers.mask|6,A.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let Wt=Z.parent,pt=U.cameras;V(U,Wt);for(let kt=0;kt<pt.length;kt++)V(pt[kt],Wt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),nt(Z,U,Wt)};function nt(Z,dt,Pt){Pt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(Pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let K=null;function Ct(Z,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Wt=!1;Pt.length!==U.cameras.length&&(U.cameras.length=0,Wt=!0);for(let at=0;at<Pt.length;at++){let lt=Pt[at],Jt=null;if(d!==null)Jt=d.getViewport(lt);else{let mt=u.getViewSubImage(f,lt);Jt=mt.viewport,at===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let Q=C[at];Q===void 0&&(Q=new Ge,Q.layers.enable(at),Q.viewport=new qe,C[at]=Q),Q.matrix.fromArray(lt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(lt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),at===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Wt===!0&&U.cameras.push(Q)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let at=u.getDepthInformation(Pt[0]);at&&at.isValid&&at.texture&&m.init(at,i.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<Pt.length;at++){let lt=Pt[at].camera;if(lt){let Jt=g[lt];Jt||(Jt=new vo,g[lt]=Jt);let Q=u.getCameraImage(lt);Jt.sourceTexture=Q}}}}for(let Pt=0;Pt<w.length;Pt++){let Wt=S[Pt],pt=w[Pt];Wt!==null&&pt!==void 0&&pt.update(Wt,dt,c||o)}K&&K(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Vt=new Tp;Vt.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},u1=new de,Fp=new ae;Fp.set(-1,0,0,0,1,0,0,0,1);function f1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,gu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d1(s,t,e,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(p(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),_=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],_=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,v=_.length;S<v;S++){let b=_[S];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],S,P,w);else h(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,w){if(f(y,M,_,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let A=v[P],R=x(A,!0);u(A,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function f(y,M,_,w){let S=y.value,v=M+"_"+_;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],P=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(P=!0);return P}return d(S,w,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let w=M[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,w=16;for(let v=0,b=M.length;v<b;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,R=P.length;A<R;A++){let C=P[A],U=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(M[v])||Array.isArray(C.value),O=_;for(let G=0,rt=U.length;G<rt;G++){let V=U[G],nt=x(V,I),K=_%w,Ct=K%nt.boundary,Vt=K+Ct;_+=Ct,Vt!==0&&w-Vt<nt.storage&&(_+=w-Vt),G===0&&(O=_),_+=nt.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let S=_%w;return S>0&&(_+=w-S),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function m1(){return Ri===null&&(Ri=new mo(p1,16,16,hs,In),Ri.name="DFG_LUT",Ri.minFilter=Pn,Ri.magFilter=Pn,Ri.wrapS=yi,Ri.wrapT=yi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var dc=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ll,Il,Pl]),g=new Set([Nn,hi,Cr,Hs,Al,Rl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,S=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,C=null,U=null,I=null,O=null;this._outputColorSpace=Xe;let z=0,G=0,rt=null,V=-1,nt=null,K=new qe,Ct=new qe,Vt=null,Z=new Mt(0),dt=0,Pt=e.width,Wt=e.height,pt=1,kt=null,be=null,at=new qe(0,0,Pt,Wt),lt=new qe(0,0,Pt,Wt),Jt=!1,Q=new is,mt=new Qa,gt=!1,Ut=!1,ht=new de,qt=new L,Lt=new qe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Se(){return rt===null?pt:1}let B=n;function $e(T,k){return e.getContext(T,k)}let ue,Ae,St,We,jt,ee,D,E,H,it,et,ut,vt,j,tt,_t,F,st,J,wt,yt,Et,Yt;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let k="webgl2";if(B=$e(k,T),B===null)throw $e(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),oe("WebGLRenderer: "+T.message),T}function me(){ue=new Tv(B),ue.init(),yt=new l1(B,ue),Ae=new mv(B,ue,t,yt),St=new o1(B,ue),Ae.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),U=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),We=new Cv(B),jt=new q_,ee=new a1(B,ue,St,jt,Ae,yt,We),D=new wv(A),E=new Ig(B),Et=new dv(B,E),H=new Av(B,E,We,Et),it=new Iv(B,H,E,Et,We),st=new Pv(B,Ae,ee),tt=new gv(jt),et=new X_(A,D,ue,Ae,Et,tt),ut=new f1(A,jt),vt=new $_,j=new t1(ue),F=new fv(A,D,St,it,p,l),_t=new r1(A,it,Ae),Yt=new d1(B,We,Ae,St),J=new pv(B,ue,We),wt=new Rv(B,ue,We),We.programs=et.programs,A.capabilities=Ae,A.extensions=ue,A.properties=jt,A.renderLists=vt,A.shadowMap=_t,A.state=St,A.info=We}x!==Nn&&(P=new Dv(x,e.width,e.height,a,i,r));let ft=new Nu(A,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T!==void 0&&(pt=T,this.setSize(Pt,Wt,!1))},this.getSize=function(T){return T.set(Pt,Wt)},this.setSize=function(T,k,q=!0){if(ft.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=T,Wt=k,e.width=Math.floor(T*pt),e.height=Math.floor(k*pt),q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Pt*pt,Wt*pt).floor()},this.setDrawingBufferSize=function(T,k,q){Pt=T,Wt=k,pt=q,e.width=Math.floor(T*q),e.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===Nn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,k,q,W){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,k,q,W),St.viewport(K.copy(at).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,k,q,W){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,q,W),St.scissor(Ct.copy(lt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){St.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){be=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let W=0;if(T){let X=!1;if(rt!==null){let Rt=rt.texture.format;X=m.has(Rt)}if(X){let Rt=rt.texture.type,Bt=g.has(Rt),At=F.getClearColor(),Ft=F.getClearAlpha(),Xt=At.r,ce=At.g,ve=At.b;Bt?(y[0]=Xt,y[1]=ce,y[2]=ve,y[3]=Ft,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Xt,M[1]=ce,M[2]=ve,M[3]=Ft,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}k&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),F.dispose(),vt.dispose(),j.dispose(),ee.dispose(),jt.dispose(),D.dispose(),it.dispose(),H.dispose(),Et.dispose(),Yt.dispose(),et.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",yf),ft.removeEventListener("sessionend",vf),xs.stop()};function Kt(T){T.preventDefault(),ao("WebGLRenderer: Context Lost."),R=!0}function fe(){ao("WebGLRenderer: Context Restored."),R=!1;let T=We.autoReset,k=_t.enabled,q=_t.autoUpdate,W=_t.needsUpdate,X=_t.type;me(),We.autoReset=T,_t.enabled=k,_t.autoUpdate=q,_t.needsUpdate=W,_t.type=X}function Nt(T){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){let k=T.target;k.removeEventListener("dispose",De),an(k)}function an(T){ji(T),jt.remove(T)}function ji(T){let k=jt.get(T).programs;k!==void 0&&(k.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,W,X,Rt){k===null&&(k=te);let Bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,At=r0(T,k,q,W,X);St.setMaterial(W,Bt);let Ft=q.index,Xt=1;if(W.wireframe===!0){if(Ft=H.getWireframeAttribute(q),Ft===void 0)return;Xt=2}let ce=q.drawRange,ve=q.attributes.position,Ht=ce.start*Xt,_e=(ce.start+ce.count)*Xt;Rt!==null&&(Ht=Math.max(Ht,Rt.start*Xt),_e=Math.min(_e,(Rt.start+Rt.count)*Xt)),Ft!==null?(Ht=Math.max(Ht,0),_e=Math.min(_e,Ft.count)):ve!=null&&(Ht=Math.max(Ht,0),_e=Math.min(_e,ve.count));let tn=_e-Ht;if(tn<0||tn===1/0)return;Et.setup(X,W,At,q,Ft);let He,Oe=J;if(Ft!==null&&(He=E.get(Ft),Oe=wt,Oe.setIndex(He)),X.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*Se()),Oe.setMode(B.LINES)):Oe.setMode(B.TRIANGLES);else if(X.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),St.setLineWidth(Mn*Se()),X.isLineSegments?Oe.setMode(B.LINES):X.isLineLoop?Oe.setMode(B.LINE_LOOP):Oe.setMode(B.LINE_STRIP)}else X.isPoints?Oe.setMode(B.POINTS):X.isSprite&&Oe.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mn=X._multiDrawStarts,zt=X._multiDrawCounts,Rn=X._multiDrawCount,Re=Ft?E.get(Ft).bytesPerElement:1,ys=jt.get(W).currentProgram.getUniforms();for(let bn=0;bn<Rn;bn++)ys.setValue(B,"_gl_DrawID",bn),Oe.render(Mn[bn]/Re,zt[bn])}else if(X.isInstancedMesh)Oe.renderInstances(Ht,tn,X.count);else if(q.isInstancedBufferGeometry){let Mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,Mn);Oe.renderInstances(Ht,tn,zt)}else Oe.render(Ht,tn)};function xf(T,k,q,W){C!==null&&T.isNodeMaterial&&C.setObject(W,T),gt===!0&&tt.setState(T,q,!1),T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,zr(T,k,W),T.side=Ti,T.needsUpdate=!0,zr(T,k,W),T.side=Ce):zr(T,k,W)}this.compile=function(T,k,q=null){q===null&&(q=T),C!==null&&C.renderStart(T,k,q),S=j.get(q),S.init(k),b.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Ut),gt===!0&&tt.setGlobalState(this.clippingPlanes,k),C!==null&&_t.render(S.state.shadowsArray,q,k);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Rt=X.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){let At=Rt[Bt];xf(At,q,k,X),W.add(At)}else xf(Rt,q,k,X),W.add(Rt)}),S=b.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(T,k,q=null){let W=this.compile(T,k,q);return new Promise(X=>{function Rt(){if(W.forEach(function(Bt){let Ft=jt.get(Bt).currentProgram;(Ft===void 0||Ft.isReady())&&W.delete(Bt)}),W.size===0){X(T);return}setTimeout(Rt,10)}ue.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let eh=null;function i0(T){eh&&eh(T)}function yf(){xs.stop()}function vf(){xs.start()}let xs=new Tp;xs.setAnimationLoop(i0),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){eh=T,ft.setAnimationLoop(T),T===null?xs.stop():xs.start()},ft.addEventListener("sessionstart",yf),ft.addEventListener("sessionend",vf),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(T,k);let q=ft.enabled===!0&&ft.isPresenting===!0,W=P!==null&&(rt===null||q)&&P.begin(A,rt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,rt),S=j.get(T,b.length),S.init(k),S.state.textureUnits=ee.getTextureUnits(),b.push(S),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?mt.setFromArrayCamera(k):Q.setFromProjectionMatrix(ht,Xn,k.reversedDepth),Ut=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Ut),w=vt.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&nh(Bt,k,-1/0,A.sortObjects)}nh(T,k,0,A.sortObjects),w.finish(),C!==null&&C.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(kt,be),pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,pe&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),gt===!0&&tt.beginShadows();let X=S.state.shadowsArray;if(_t.render(X,T,k),gt===!0&&tt.endShadows(),(W&&P.hasRenderPass())===!1){let Bt=w.opaque,At=w.transmissive;if(S.setupLights(),k.isArrayCamera){let Ft=k.cameras;if(At.length>0)for(let Xt=0,ce=Ft.length;Xt<ce;Xt++){let ve=Ft[Xt];Mf(Bt,At,T,ve)}pe&&F.render(T);for(let Xt=0,ce=Ft.length;Xt<ce;Xt++){let ve=Ft[Xt];_f(w,T,ve,ve.viewport)}}else At.length>0&&Mf(Bt,At,T,k),pe&&F.render(T),_f(w,T,k)}rt!==null&&G===0&&(ee.updateMultisampleRenderTarget(rt),ee.updateRenderTargetMipmap(rt)),W&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),Et.resetDefaultState(),V=-1,nt=null,b.pop(),b.length>0?(S=b[b.length-1],ee.setTextureUnits(S.state.textureUnits),gt===!0&&tt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,C!==null&&C.renderEnd()};function nh(T,k,q,W){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Bt=k.isArrayCamera?mt:Q;if(!T.frustumCulled||T.intersectsFrustum(Bt)){W&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);let At=it.update(T),Ft=T.material;Ft.visible&&w.push(T,At,Ft,q,Lt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Bt=k.isArrayCamera?mt:Q;if(!T.frustumCulled||T.intersectsFrustum(Bt)){let At=it.update(T),Ft=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Lt.copy(At.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Ft)){let Xt=At.groups;for(let ce=0,ve=Xt.length;ce<ve;ce++){let Ht=Xt[ce],_e=Ft[Ht.materialIndex];_e&&_e.visible&&w.push(T,At,_e,q,Lt.z,Ht,k)}}else Ft.visible&&w.push(T,At,Ft,q,Lt.z,null,k)}}}let Rt=T.children;for(let Bt=0,At=Rt.length;Bt<At;Bt++)nh(Rt[Bt],k,q,W)}function _f(T,k,q,W){let{opaque:X,transmissive:Rt,transparent:Bt}=T;S.setupLightsView(q),gt===!0&&tt.setGlobalState(A.clippingPlanes,q),W&&St.viewport(K.copy(W)),X.length>0&&oa(X,k,q),Rt.length>0&&oa(Rt,k,q),Bt.length>0&&oa(Bt,k,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Mf(T,k,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ht=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new un(1,1,{generateMipmaps:!0,type:Ht?In:Nn,minFilter:Gn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Rt=S.state.transmissionRenderTarget[W.id],Bt=W.viewport||K;Rt.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),Ft=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(Z),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),pe&&F.render(q);let ce=A.toneMapping;A.toneMapping=Ai;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),gt===!0&&tt.setGlobalState(A.clippingPlanes,W),oa(T,q,W),ee.updateMultisampleRenderTarget(Rt),ee.updateRenderTargetMipmap(Rt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let _e=0,tn=k.length;_e<tn;_e++){let He=k[_e],{object:Oe,geometry:Mn,material:zt,group:Rn}=He;if(zt.side===Ce&&Oe.layers.test(W.layers)){let Re=zt.side;zt.side=Qe,zt.needsUpdate=!0,bf(Oe,q,W,Mn,zt,Rn),zt.side=Re,zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ee.updateMultisampleRenderTarget(Rt),ee.updateRenderTargetMipmap(Rt))}A.setRenderTarget(At,Ft,Xt),A.setClearColor(Z,dt),ve!==void 0&&(W.viewport=ve),A.toneMapping=ce}function oa(T,k,q){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Rt=T.length;X<Rt;X++){let Bt=T[X],{object:At,geometry:Ft,group:Xt}=Bt,ce=Bt.material;ce.allowOverride===!0&&W!==null&&(ce=W),At.layers.test(q.layers)&&bf(At,k,q,Ft,ce,Xt)}}function bf(T,k,q,W,X,Rt){C!==null&&X.isNodeMaterial&&C.setObject(T,X),T.onBeforeRender(A,k,q,W,X,Rt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,k,q,W,T,Rt),X.transparent===!0&&X.side===Ce&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,A.renderBufferDirect(q,k,W,X,T,Rt),X.side=Ti,X.needsUpdate=!0,A.renderBufferDirect(q,k,W,X,T,Rt),X.side=Ce):A.renderBufferDirect(q,k,W,X,T,Rt),T.onAfterRender(A,k,q,W,X,Rt)}function Sf(T){let k=0;for(let q of T)q.texture!==null&&k++;return k}function zr(T,k,q){k.isScene!==!0&&(k=te);let W=jt.get(T),X=S.state.lights,Rt=S.state.shadowsArray,Bt=X.state.version,At=et.getParameters(T,X.state,Rt,k,q,S.state.lightProbeGridArray),Ft=et.getProgramCacheKey(At),Xt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let ce=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=D.get(T.envMap||W.environment,ce),W.envMapRotation=W.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",De),Xt=new Map,W.programs=Xt,W.programVariants=new Map);let ve=Xt.get(Ft);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Bt)return wf(T,At),ve}else At.uniforms=et.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,q,At),T.onBeforeCompile(At,A),ve=et.acquireProgram(At,Ft),Xt.set(Ft,ve),W.uniforms=At.uniforms;let Ht=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),wf(T,At),W.needsLights=a0(T),W.lightsStateVersion=Bt,W.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.sunLights.value=X.state.sun,Ht.sunLightShadows.value=X.state.sunShadow,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.sunShadowMatrix.value=X.state.sunShadowMatrix,Ht.sunShadowCascade.value=X.state.sunShadowCascade,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Sf(S.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function s0(T,k,q,W,X){let Rt=jt.get(T),Bt=Rt.currentProgram.id+","+W+","+X,At=Rt.programVariants.get(Bt);return At===void 0?(At=zr(T,k,q),Rt.programVariants.set(Bt,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=W,Rt.toneMapping=X),At}function Ef(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function wf(T,k){let q=jt.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function r0(T,k,q,W,X){k.isScene!==!0&&(k=te),ee.resetTextureUnits();let Rt=k.fog,Bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,At=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Me.workingColorSpace,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xt=D.get(W.envMap||Bt,Ft),ce=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ve=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!q.morphAttributes.position,_e=!!q.morphAttributes.normal,tn=!!q.morphAttributes.color,He=Ai;W.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(He=A.toneMapping);let Oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mn=Oe!==void 0?Oe.length:0,zt=jt.get(W),Rn=S.state.lights;if(gt===!0&&(Ut===!0||T!==nt)){let Ze=T===nt&&W.id===V;tt.setState(W,T,Ze)}let Re=!1,ys=!1;W.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Rn.state.version||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Xt||W.fog===!0&&zt.fog!==Rt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==tt.numPlanes||zt.numIntersection!==tt.numIntersection)||zt.vertexAlphas!==ce||zt.vertexTangents!==ve||zt.morphTargets!==Ht||zt.morphNormals!==_e||zt.morphColors!==tn||zt.morphTargetsCount!==Mn||zt.numLightProbeGrids!==Sf(S.state.lightProbeGridArray)?Re=!0:(zt.outputColorSpace!==At||zt.toneMapping!==He)&&(ys=!0):(Re=!0,zt.__version=W.version);let bn=zt.currentProgram;(Re===!0||ys===!0)&&(bn=ys===!0?s0(W,k,X,At,He):zr(W,k,X),C&&W.isNodeMaterial&&C.onUpdateProgram(W,bn,zt));let aa=!1,Ji=!1,vs=!1,we=bn.getUniforms(),yn=zt.uniforms;if(St.useProgram(bn.program)&&(aa=!0,Ji=!0,vs=!0),W.id!==V&&(V=W.id,Ji=!0),aa||nt!==T){St.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(B,"projectionMatrix",T.projectionMatrix),we.setValue(B,"viewMatrix",T.matrixWorldInverse);let ln=we.map.cameraPosition;ln!==void 0&&ln.setValue(B,qt.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Ji=!0,vs=!0)}if(zt.needsLights&&(Rn.state.sunShadowMap.length>0&&we.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,ee),Rn.state.directionalShadowMap.length>0&&we.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,ee),Rn.state.spotShadowMap.length>0&&we.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,ee),Rn.state.pointShadowMap.length>0&&we.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,ee)),X.isSkinnedMesh){we.setOptional(B,X,"bindMatrix"),we.setOptional(B,X,"bindMatrixInverse");let Ze=X.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),we.setValue(B,"boneTexture",Ze.boneTexture,ee))}X.isBatchedMesh&&(we.setOptional(B,X,"batchingTexture"),we.setValue(B,"batchingTexture",X._matricesTexture,ee),we.setOptional(B,X,"batchingIdTexture"),we.setValue(B,"batchingIdTexture",X._indirectTexture,ee),we.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(B,"batchingColorTexture",X._colorsTexture,ee));let ni=q.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&st.update(X,q,bn),(Ji||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,we.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=m1()),Ji){if(we.setValue(B,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&o0(yn,vs),Rt&&W.fog===!0&&ut.refreshFogUniforms(yn,Rt),ut.refreshMaterialUniforms(yn,W,pt,Wt,S.state.transmissionRenderTarget[T.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ze=_,ln=0;for(let Li of S.state.lightProbeGridArray)Li.texture!==null&&(Ze.textures[ln]=Li.texture,Ze.min[ln]=Li.boundingBox.min,Ze.max[ln]=Li.boundingBox.max,Ze.resolution[ln]=Li.resolution,ln++);for(let Li in Ze)Ze[Li].length=ln;yn.probesSH.value=Ze.textures,yn.probesMin.value=Ze.min,yn.probesMax.value=Ze.max,yn.probesResolution.value=Ze.resolution}Pr.upload(B,Ef(zt),yn,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pr.upload(B,Ef(zt),yn,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(B,"center",X.center),we.setValue(B,"modelViewMatrix",X.modelViewMatrix),we.setValue(B,"normalMatrix",X.normalMatrix),we.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ze=W.uniformsGroups;for(let ln=0,Li=Ze.length;ln<Li;ln++){let Af=Ze[ln];Yt.update(Af,bn),Yt.bind(Af,bn)}}return bn}function o0(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function a0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(T,k,q){let W=jt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),jt.get(T.texture).__webglTexture=k,jt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let q=jt.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,q=0){rt=T,z=k,G=q;let W=null,X=!1,Rt=!1;if(T){let At=jt.get(T);if(At.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(B.FRAMEBUFFER,At.__webglFramebuffer),K.copy(T.viewport),Ct.copy(T.scissor),Vt=T.scissorTest,St.viewport(K),St.scissor(Ct),St.setScissorTest(Vt),V=-1;return}else if(At.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(At.__hasExternalTextures)ee.rebindTextures(T,jt.get(T.texture).__webglTexture,jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ce=T.depthTexture;if(At.__boundDepthTexture!==ce){if(ce!==null&&jt.has(ce)&&(T.width!==ce.image.width||T.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);let Xt=jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?W=Xt[k][q]:W=Xt[k],X=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?W=jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[q]:W=Xt,K.copy(T.viewport),Ct.copy(T.scissor),Vt=T.scissorTest}else K.copy(at).multiplyScalar(pt).floor(),Ct.copy(lt).multiplyScalar(pt).floor(),Vt=Jt;if(q!==0&&(W=U),St.bindFramebuffer(B.FRAMEBUFFER,W)&&St.drawBuffers(T,W),St.viewport(K),St.scissor(Ct),St.setScissorTest(Vt),X){let At=jt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,q)}else if(Rt){let At=k;for(let Ft=0;Ft<T.textures.length;Ft++){let Xt=jt.get(T.textures[Ft]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,q,At)}}else if(T!==null&&q!==0){let At=jt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,q)}V=-1};function Tf(T){let k=jt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Ae.textureFormatReadable(T.format),k.__typeReadable=Ae.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,q,W,X,Rt,Bt,At=0){if(!(T&&T.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){St.bindFramebuffer(B.FRAMEBUFFER,Ft);try{let Xt=T.textures[At],ce=Xt.format,ve=Xt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let Ht=Tf(Xt);if(Ht.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-W&&q>=0&&q<=T.height-X&&B.readPixels(k,q,W,X,yt.convert(ce),yt.convert(ve),Rt)}finally{let Xt=rt!==null?jt.get(rt).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,W,X,Rt,Bt,At=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(k>=0&&k<=T.width-W&&q>=0&&q<=T.height-X){St.bindFramebuffer(B.FRAMEBUFFER,Ft);let Xt=T.textures[At],ce=Xt.format,ve=Xt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let Ht=Tf(Xt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.bufferData(B.PIXEL_PACK_BUFFER,Rt.byteLength,B.STREAM_READ),B.readPixels(k,q,W,X,yt.convert(ce),yt.convert(ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let tn=rt!==null?jt.get(rt).__webglFramebuffer:null;St.bindFramebuffer(B.FRAMEBUFFER,tn);let He=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zd(B,He,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Rt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_e),B.deleteSync(He),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){let W=Math.pow(2,-q),X=Math.floor(T.image.width*W),Rt=Math.floor(T.image.height*W),Bt=k!==null?k.x:0,At=k!==null?k.y:0;ee.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Bt,At,X,Rt),St.unbindTexture()},this.copyTextureToTexture=function(T,k,q=null,W=null,X=0,Rt=0){let Bt,At,Ft,Xt,ce,ve,Ht,_e,tn,He=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(q!==null)Bt=q.max.x-q.min.x,At=q.max.y-q.min.y,Ft=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,ce=q.min.y,ve=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-X);Bt=Math.floor(He.width*we),At=Math.floor(He.height*we),T.isDataArrayTexture?Ft=He.depth:T.isData3DTexture?Ft=Math.floor(He.depth*we):Ft=1,Xt=0,ce=0,ve=0}W!==null?(Ht=W.x,_e=W.y,tn=W.z):(Ht=0,_e=0,tn=0);let Oe=yt.convert(k.format),Mn=yt.convert(k.type),zt;k.isData3DTexture?(ee.setTexture3D(k,0),zt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ee.setTexture2DArray(k,0),zt=B.TEXTURE_2D_ARRAY):(ee.setTexture2D(k,0),zt=B.TEXTURE_2D),St.activeTexture(B.TEXTURE0),St.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),St.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),St.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=St.getParameter(B.UNPACK_ROW_LENGTH),Re=St.getParameter(B.UNPACK_IMAGE_HEIGHT),ys=St.getParameter(B.UNPACK_SKIP_PIXELS),bn=St.getParameter(B.UNPACK_SKIP_ROWS),aa=St.getParameter(B.UNPACK_SKIP_IMAGES);St.pixelStorei(B.UNPACK_ROW_LENGTH,He.width),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,He.height),St.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),St.pixelStorei(B.UNPACK_SKIP_ROWS,ce),St.pixelStorei(B.UNPACK_SKIP_IMAGES,ve);let Ji=T.isDataArrayTexture||T.isData3DTexture,vs=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let we=jt.get(T),yn=jt.get(k),ni=jt.get(we.__renderTarget),Ze=jt.get(yn.__renderTarget);St.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let ln=0;ln<Ft;ln++)Ji&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,X,ve+ln),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.get(k).__webglTexture,Rt,tn+ln)),B.blitFramebuffer(Xt,ce,Xt+Bt,ce+At,Ht,_e,Ht+Bt,_e+At,B.DEPTH_BUFFER_BIT,B.NEAREST);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||jt.has(T)){let we=jt.get(T),yn=jt.get(k);St.bindFramebuffer(B.READ_FRAMEBUFFER,I),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ni=0;ni<Ft;ni++)Ji?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,X,ve+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,X),vs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,Rt,tn+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,Rt),X!==0?B.blitFramebuffer(Xt,ce,Xt+Bt,ce+At,Ht,_e,Ht+Bt,_e+At,B.COLOR_BUFFER_BIT,B.NEAREST):vs?B.copyTexSubImage3D(zt,Rt,Ht,_e,tn+ni,Xt,ce,Bt,At):B.copyTexSubImage2D(zt,Rt,Ht,_e,Xt,ce,Bt,At);St.bindFramebuffer(B.READ_FRAMEBUFFER,null),St.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(zt,Rt,Ht,_e,tn,Bt,At,Ft,Oe,Mn,He.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,Rt,Ht,_e,tn,Bt,At,Ft,Oe,He.data):B.texSubImage3D(zt,Rt,Ht,_e,tn,Bt,At,Ft,Oe,Mn,He):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Rt,Ht,_e,Bt,At,Oe,Mn,He.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Rt,Ht,_e,He.width,He.height,Oe,He.data):B.texSubImage2D(B.TEXTURE_2D,Rt,Ht,_e,Bt,At,Oe,Mn,He);St.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),St.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re),St.pixelStorei(B.UNPACK_SKIP_PIXELS,ys),St.pixelStorei(B.UNPACK_SKIP_ROWS,bn),St.pixelStorei(B.UNPACK_SKIP_IMAGES,aa),Rt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(zt),St.unbindTexture()},this.initRenderTarget=function(T){jt.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){z=0,G=0,rt=null,St.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Un=[{id:"home",name:"Bunny Hometown",place:"Hudsonville, Michigan",flag:"\u{1F3E1}",lat:42.8709,lon:-85.865,loop:{dx:-120,dz:40,rx:900,rz:640,rot:8,wob:.18,seed:3},branches:[{at:.3,len:.16,side:-1,width:150,kind:"carrots"}],time:"morning",trees:{kind:"round",count:900},animals:["cow","sheep"],obstacles:2,signals:0,stations:3,goal:4,par:330,carrotGoal:40,music:{key:0,tempo:112,voice:"marimba"},intro:"Choo choo! Let\u2019s ride around our town!"},{id:"florida",name:"Rocket Coast",place:"Kennedy Space Center, Florida",flag:"\u{1F680}",lat:28.5863,lon:-80.651,loop:{dx:250,dz:-150,rx:1150,rz:560,rot:5,wob:.14,seed:43},branches:[],time:"noon",sea:!0,trees:{kind:"palm",count:800},props:["rocket"],animals:["gator","flamingo","turtle"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:7,tempo:118,voice:"steel"},intro:"Florida! This is where rockets blast off to space!"},{id:"hawaii",name:"Turtle Beach",place:"North Shore, Hawai\u02BBi",flag:"\u{1F33A}",lat:21.6155,lon:-158.0815,loop:{dx:0,dz:0,rx:1350,rz:330,rot:38,wob:.08,seed:7},branches:[{at:.58,len:.14,side:1,width:170,kind:"beach"}],time:"noon",sea:!0,trees:{kind:"palm",count:700},animals:["turtle","turtle","crab"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:5,tempo:104,voice:"steel"},intro:"Aloha! Sea turtles live here. Watch out for turtles on the track!"},{id:"giza",name:"Pyramid Express",place:"Giza, Egypt",flag:"\u{1F42A}",lat:29.9765,lon:31.1318,loop:{dx:0,dz:0,rx:880,rz:780,rot:30,wob:.12,seed:11},branches:[{at:.12,len:.14,side:1,width:210,kind:"oasis"}],time:"golden",exag:1.15,trees:{kind:"palm",count:220},props:["pyramids"],animals:["camel","camel"],obstacles:3,signals:2,stations:3,goal:6,par:430,carrotGoal:50,music:{key:2,tempo:100,voice:"pluck",minor:!0},intro:"The great pyramids! They are super old and super big."},{id:"monument",name:"Red Rock Valley",place:"Monument Valley, Arizona",flag:"\u{1F335}",lat:36.989,lon:-110.101,loop:{dx:-200,dz:380,rx:1100,rz:650,rot:-12,wob:.2,seed:19},branches:[{at:.22,len:.12,side:1,width:180,kind:"canyon"},{at:.68,len:.12,side:-1,width:180,kind:"carrots"}],time:"sunset",exag:1,trees:{kind:"cactus",count:420},animals:["goat","horse"],obstacles:4,signals:2,stations:4,goal:6,par:480,carrotGoal:55,music:{key:7,tempo:96,voice:"guitar"},intro:"Giant red rocks, as tall as skyscrapers!"},{id:"fuji",name:"Cherry Blossom Lake",place:"Lake Kawaguchi & Mt Fuji, Japan",flag:"\u{1F338}",lat:35.4995,lon:138.7655,outerZ:13,outerN:10,loop:{dx:0,dz:0,rx:1150,rz:520,rot:10,wob:.16,seed:23},branches:[{at:.45,len:.15,side:-1,width:160,kind:"blossom"}],time:"morning",trees:{kind:"blossom",count:1e3},animals:["deer","turtle"],obstacles:4,signals:3,stations:4,goal:7,par:520,carrotGoal:60,music:{key:9,tempo:108,voice:"koto",pentatonic:!0},intro:"Look! That big mountain is Mount Fuji!"},{id:"alps",name:"Waterfall Valley",place:"Lauterbrunnen, Switzerland",flag:"\u{1F3D4}\uFE0F",lat:46.5905,lon:7.9115,loop:{dx:0,dz:0,rx:1080,rz:220,rot:98,wob:.06,seed:29},branches:[{at:.2,len:.13,side:1,width:120,kind:"carrots"}],time:"noon",exag:1,trees:{kind:"pine",count:1400},animals:["cow","goat"],obstacles:5,signals:3,stations:4,goal:8,par:560,carrotGoal:65,music:{key:4,tempo:116,voice:"accordion"},intro:"Mountains and waterfalls! Moo say the cows with bells."},{id:"galapagos",name:"Giant Tortoise Island",place:"Santa Cruz, Gal\xE1pagos",flag:"\u{1F422}",lat:-.662,lon:-90.33,loop:{dx:0,dz:150,rx:1e3,rz:720,rot:0,wob:.22,seed:31},branches:[{at:.15,len:.13,side:1,width:170,kind:"carrots"},{at:.62,len:.13,side:-1,width:170,kind:"tortoise"}],time:"golden",trees:{kind:"round",count:1300,dark:!0},animals:["tortoise","tortoise","tortoise"],obstacles:6,signals:3,stations:4,goal:8,par:600,carrotGoal:70,music:{key:11,tempo:100,voice:"marimba"},intro:"Giant tortoises! They can be 100 years old!"},{id:"aurora",name:"Northern Lights",place:"Troms\xF8, Norway",flag:"\u2744\uFE0F",lat:69.66,lon:18.935,z:16,innerN:12,loop:{dx:0,dz:0,rx:820,rz:620,rot:20,wob:.18,seed:37},branches:[{at:.5,len:.14,side:1,width:150,kind:"lights"}],time:"night",snow:!0,trees:{kind:"snowpine",count:1100},animals:["reindeer","reindeer"],obstacles:6,signals:4,stations:5,goal:9,par:640,carrotGoal:75,music:{key:3,tempo:92,voice:"bell"},intro:"It\u2019s night time at the top of the world. Look at the magic lights in the sky!"}],Op=[{lat:29.97917,lon:31.13417,base:230,h:139},{lat:29.97611,lon:31.13083,base:215,h:136},{lat:29.9725,lon:31.12806,base:103,h:65}];function Ee(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var ke=(s,t,e)=>s<t?t:s>e?e:s,mn=(s,t,e)=>s+(t-s)*e,di=(s,t,e)=>{let n=ke((e-s)/(t-s),0,1);return n*n*(3-2*n)},gn=(s,t,e,n)=>mn(s,t,1-Math.exp(-e*n));var pi=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;function mi(s=1){let t=Ee(s),e=new Uint8Array(512),n=[...Array(256).keys()];for(let o=255;o>0;o--){let a=Math.floor(t()*(o+1));[n[o],n[a]]=[n[a],n[o]]}for(let o=0;o<512;o++)e[o]=n[o&255];let i=new Float32Array(256);for(let o=0;o<256;o++)i[o]=t()*2-1;let r=o=>o*o*(3-2*o);return(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=i[e[(l&255)+e[c&255]]],d=i[e[(l+1&255)+e[c&255]]],p=i[e[(l&255)+e[c+1&255]]],x=i[e[(l+1&255)+e[c+1&255]]],m=r(h),g=r(u);return mn(mn(f,d,m),mn(p,x,m),g)}}function Vn(s,t,e,n=4){let i=.5,r=0,o=1;for(let a=0;a<n;a++)r+=i*s(t*o,e*o),o*=2.03,i*=.5;return r}function $t(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function se(s,{repeat:t=!1,srgb:e=!0,aniso:n=4}={}){let i=new li(s);return e&&(i.colorSpace=Xe),t&&(i.wrapS=i.wrapT=vi),i.anisotropy=n,i}var gc;function Ln(){if(gc)return gc;let s=$t(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),gc=se(s,{srgb:!1}),gc}function Gt(s,t,e,n=.2,i=3){n=Math.min(n,s/2-.001,t/2-.001,e/2-.001);let r=new Zn,o=-s/2+n,a=-t/2+n,l=s-2*n,c=t-2*n;r.moveTo(o,a-n),r.lineTo(o+l,a-n),r.quadraticCurveTo(o+l+n,a-n,o+l+n,a),r.lineTo(o+l+n,a+c),r.quadraticCurveTo(o+l+n,a+c+n,o+l,a+c+n),r.lineTo(o,a+c+n),r.quadraticCurveTo(o-n,a+c+n,o-n,a+c),r.lineTo(o-n,a),r.quadraticCurveTo(o-n,a-n,o,a-n);let h=new ci(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.98,bevelSegments:i,curveSegments:i+1});return h.translate(0,0,-(e-2*n)/2),h.computeVertexNormals(),h}var Uu={lite:!1};function Gs(s){if(!Uu.lite)return new Co(s);let t={...s};for(let e of["sheen","sheenRoughness","sheenColor","clearcoat","clearcoatRoughness"])delete t[e];return new Dt(t)}var kp=new Map;function xt(s,{rough:t=.42,metal:e=0,emissive:n=0,flat:i=!1}={}){let r=`${s}|${t}|${e}|${n}|${i}`,o=kp.get(r);return o||(o=new Dt({color:s,roughness:t,metalness:e,flatShading:i,emissive:n?s:0,emissiveIntensity:n}),kp.set(r,o)),o}function Vs(s,t=.5,e=16777215){let n=s.onBeforeCompile,i=new Mt(e);s.onBeforeCompile=(o,a)=>{n&&n.call(s,o,a),o.uniforms.rimColor={value:i},o.uniforms.rimK={value:t},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor;
uniform float rimK;`).replace("#include <opaque_fragment>",`{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
           float rimA = smoothstep(0.45, 1.0, fr) * rimK;
           outgoingLight += (diffuseColor.rgb * 0.7 + rimColor * 0.3) * rimA; }
        #include <opaque_fragment>`)};let r=s.customProgramCacheKey.bind(s);return s.customProgramCacheKey=()=>r()+"|rim"+t,s}function N(s,t,{cast:e=!0,receive:n=!1}={}){let i=new Ot(s,t);return i.castShadow=e,i.receiveShadow=n,i}var xc={red:16731486,blue:4164863,yellow:16763176,green:4181870,purple:10906623,orange:16747051,pink:16743107,teal:2279367},Fu=["red","blue","yellow","green","purple"];function Ws(s){return"#"+s.toString(16).padStart(6,"0")}function Dr(s){return new Promise(t=>setTimeout(t,s))}var ku=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,g1=(s,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${e}.png`,x1=40075016686e-3;function Ou(s,t,e){let n=256*2**e,i=t*Math.PI/180;return{x:(s+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function y1(s,t){return x1*Math.cos(s*Math.PI/180)/(256*2**t)}var yc=new Map;function Bu(s,t=15e3){if(yc.has(s))return yc.get(s);let e=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous";let r=!1,o=setTimeout(()=>{r||(r=!0,n(null))},t);i.onload=()=>{r||(r=!0,clearTimeout(o),n(i))},i.onerror=()=>{r||(r=!0,clearTimeout(o),n(null))},i.src=s});return yc.set(s,e),e.then(n=>{n||yc.delete(s)}),e}async function Hu(s,t,e){let n=0,i=async()=>{for(;n<s.length;){let r=n++;await s[r](),e&&e()}};await Promise.all(Array.from({length:t},i))}var $o=class{constructor(t,e,n,i){this.lat=t,this.lon=e,this.z=n,this.N=i;let r=Ou(e,t,n);this.cx=r.x,this.cy=r.y,this.mpp=y1(t,n),this.tx0=Math.floor(r.x/256-i/2+.5),this.ty0=Math.floor(r.y/256-i/2+.5),this.minX=(this.tx0*256-r.x)*this.mpp,this.minZ=(this.ty0*256-r.y)*this.mpp,this.size=i*256*this.mpp}world(t,e){let n=Ou(e,t,this.z);return{x:(n.x-this.cx)*this.mpp,z:(n.y-this.cy)*this.mpp}}};async function zu(s,t,e){let{N:n,z:i,tx0:r,ty0:o}=s,a=$t(n*256),l=a.getContext("2d"),c=0,h=[];for(let u=0;u<n;u++)for(let f=0;f<n;f++)h.push(async()=>{let d=await Bu(ku(i,r+f,o+u));d?(l.drawImage(d,f*256,u*256),c++):v1(l,f*256,u*256,256,e,r+f,o+u)});return await Hu(h,10,t),s.online=c>n*n*.5,a}function v1(s,t,e,n,i={},r,o){let a=mi(7),l=i.base||[92,140,70],c=s.createImageData(n,n);for(let h=0;h<n;h++)for(let u=0;u<n;u++){let f=Vn(a,(r*n+u)/90,(o*n+h)/90,4),d=(h*n+u)*4;c.data[d]=l[0]*(.8+f*.6),c.data[d+1]=l[1]*(.8+f*.6),c.data[d+2]=l[2]*(.8+f*.6),c.data[d+3]=255}s.putImageData(c,t,e)}async function Gu(s,t,e){t=Math.min(15,t);let n=2**(s.z-t),i=s.tx0*256/n,r=s.ty0*256/n,o=s.N*256/n,a=Math.floor(i/256)-1,l=Math.floor(r/256)-1,c=Math.floor((i+o)/256)+1,h=Math.floor((r+o)/256)+1,u=(c-a+1)*256,f=(h-l+1)*256,p=$t(u,f).getContext("2d",{willReadFrequently:!0}),x=0,m=0,g=[];for(let b=l;b<=h;b++)for(let P=a;P<=c;P++)m++,g.push(async()=>{let A=await Bu(g1(t,P,b));A?(p.drawImage(A,(P-a)*256,(b-l)*256),x++):(p.fillStyle="rgb(128,0,0)",p.fillRect((P-a)*256,(b-l)*256,256,256))});await Hu(g,6,e);let y;try{y=p.getImageData(0,0,u,f).data}catch{y=null}let M=new Float32Array(u*f);if(y&&x>0)for(let b=0;b<u*f;b++)M[b]=y[b*4]*256+y[b*4+1]+y[b*4+2]/256-32768;let _=!!(y&&x>m*.5),w=s.mpp*n,S=mi(s.z*13+5),v=(b,P)=>{if(!_)return 20+Vn(S,b/700,P/700,4)*40;let A=(s.cx+b/s.mpp)/n-a*256,R=(s.cy+P/s.mpp)/n-l*256,C=Math.max(0,Math.min(u-2,Math.floor(A))),U=Math.max(0,Math.min(f-2,Math.floor(R))),I=Math.max(0,Math.min(1,A-C)),O=Math.max(0,Math.min(1,R-U)),z=U*u+C,G=M[z],rt=M[z+1],V=M[z+u],nt=M[z+u+1];return(G*(1-I)+rt*I)*(1-O)+(V*(1-I)+nt*I)*O};return v.real=_,v.mpp=w,v}var vc=null;function _c(s){return vc||(vc=(async()=>{let n=$t(2048),i=n.getContext("2d");i.fillStyle="#1d4f86",i.fillRect(0,0,n.width,n.height);let r=0,o=[];for(let a=0;a<8;a++)for(let l=0;l<8;l++)o.push(async()=>{let c=await Bu(ku(3,l,a),12e3);c&&(i.drawImage(c,l*256,a*256),r++)});return await Hu(o,10,s),r||_1(n),n})(),vc)}function _1(s){let t=s.getContext("2d"),e=mi(99),n=t.getImageData(0,0,s.width,s.height);for(let i=0;i<s.height;i+=1)for(let r=0;r<s.width;r+=1){let o=Vn(e,r/180,i/180,5),a=(i*s.width+r)*4;o>.08&&(n.data[a]=70+o*200,n.data[a+1]=120+o*120,n.data[a+2]=60)}t.putImageData(n,0,0)}function Vu(s,t,e=13){let n=Ou(t,s,e);return ku(e,Math.floor(n.x/256),Math.floor(n.y/256))}function Bp(s,t=256){let n=$t(t).getContext("2d",{willReadFrequently:!0});n.drawImage(s,0,0,t,t);try{return n.getImageData(0,0,t,t).data}catch{return null}}var Ye=8,Jn=256,Wu=19,Hp=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,Mc=class{constructor(t,e){this.R=t,this.area=e;let n=2**(Wu-e.z);this.k=n,this.mpp=e.mpp,this.cx=e.cx,this.cy=e.cy;let i=document.createElement("canvas");i.width=i.height=Ye*Jn;let r=i.getContext("2d");r.fillStyle="#6a7a5a",r.fillRect(0,0,i.width,i.height),this.tex=new li(i),this.tex.colorSpace=Xe,this.tex.flipY=!1,this.tex.wrapS=this.tex.wrapT=vi,this.tex.anisotropy=Math.min(16,t.capabilities.getMaxAnisotropy()),this.tex.minFilter=Gn,t.initTexture(this.tex),this.slots=Array.from({length:Ye*Ye},()=>new ot(-1e6,-1e6)),this.want=new Map,this.loading=new Set,this.queue=[];let o=this.cx*n/Jn,a=this.cy*n/Jn;this.bx=Math.floor(o/8)*8,this.by=Math.floor(a/8)*8,this.ox=o,this.oy=a,this.uniforms={nearMap:{value:this.tex},nearSlots:{value:this.slots},nearOrigin:{value:new ot(o-this.bx,a-this.by)},nearScale:{value:1/(this.mpp*Jn/n)},nearCenter:{value:new ot(0,0)},nearHalf:{value:3.2},nearOn:{value:0}},this.t=0,this.alive=!0,this.uploads=0}tileAt(t,e){let n=this.uniforms.nearScale.value;return{x:this.ox+t*n,y:this.oy+e*n}}update(t,e,n){if(this.t-=t,this.t>0)return;this.t=.2;let i=this.tileAt(e,n),r=Math.floor(i.x),o=Math.floor(i.y),a=r-Ye/2+(i.x-r<.5?0:1),l=o-Ye/2+(i.y-o<.5?0:1);this.uniforms.nearCenter.value.set(a+Ye/2-this.bx,l+Ye/2-this.by);let c=[];for(let h=0;h<Ye;h++)for(let u=0;u<Ye;u++)c.push({x:a+u,y:l+h,d:Math.hypot(a+u+.5-i.x,l+h+.5-i.y)});for(c.sort((h,u)=>h.d-u.d),this.queue=c.filter(h=>!this.has(h.x,h.y)&&!this.loading.has(h.x+","+h.y)),this.x0=a,this.y0=l;this.loading.size<6&&this.queue.length;)this.fetch(this.queue.shift())}has(t,e){let n=this.slots[this.slotIndex(t,e)];return n.x===t-this.bx&&n.y===e-this.by}slotIndex(t,e){return(e%Ye+Ye)%Ye*Ye+(t%Ye+Ye)%Ye}inWindow(t,e){return t>=this.x0&&t<this.x0+Ye&&e>=this.y0&&e<this.y0+Ye}async fetch(t){let e=t.x+","+t.y;if(this.loading.has(e)||this.has(t.x,t.y)){this.queue.length&&this.fetch(this.queue.shift());return}this.loading.add(e);let n=await zp(Hp(Wu,t.x,t.y)),i=null;if(n&&Gp(n)&&(n=null),!n){let r=await zp(Hp(Wu-1,t.x>>1,t.y>>1));r&&!Gp(r)&&(n=r,i={sx:(t.x&1)*128,sy:(t.y&1)*128})}if(this.loading.delete(e),!this.alive||!n||!this.inWindow(t.x,t.y)){this.alive&&this.queue.length&&this.fetch(this.queue.shift());return}this.put(t,n,i),this.queue.length&&this.fetch(this.queue.shift())}put(t,e,n){let i=e;if(n||e.width!==Jn){let l=document.createElement("canvas");l.width=l.height=Jn;let c=l.getContext("2d");n?c.drawImage(e,n.sx,n.sy,128,128,0,0,Jn,Jn):c.drawImage(e,0,0,Jn,Jn),i=l}let r=this.slotIndex(t.x,t.y),o=new vn(i);o.flipY=!1;let a=new ot((t.x%Ye+Ye)%Ye*Jn,(t.y%Ye+Ye)%Ye*Jn);try{this.R.copyTextureToTexture(o,this.tex,null,a),this.slots[r].set(t.x-this.bx,t.y-this.by),this.uniforms.nearOn.value=1,this.uploads++}catch{}}dispose(){this.alive=!1,this.tex.dispose()}},Vp=`
uniform sampler2D nearMap;
uniform vec2 nearSlots[64];
uniform vec2 nearOrigin;
uniform float nearScale;
uniform vec2 nearCenter;
uniform float nearHalf;
uniform float nearOn;
vec4 nearSample(vec3 wp) {
  if (nearOn < 0.5) return vec4(0.0);
  vec2 t = nearOrigin + wp.xz * nearScale;
  vec2 tile = floor(t);
  vec2 rel = abs(t - nearCenter);
  float edge = 1.0 - smoothstep(nearHalf - 0.9, nearHalf + 0.6, max(rel.x, rel.y));
  if (edge <= 0.0) return vec4(0.0);
  vec2 sl = mod(tile, 8.0);
  int si = int(sl.y) * 8 + int(sl.x);
  vec2 have = nearSlots[si];
  if (abs(have.x - tile.x) > 0.5 || abs(have.y - tile.y) > 0.5) return vec4(0.0);
  vec2 uv = mod(t, 8.0) / 8.0;
  vec2 g = t / 8.0;
  vec3 c = textureGrad(nearMap, uv, dFdx(g), dFdy(g)).rgb;
  return vec4(c, edge);
}
`,Xs=new Map;function zp(s){if(Xs.has(s))return Xs.get(s);let t=new Promise(e=>{let n=new Image;n.crossOrigin="anonymous";let i=setTimeout(()=>e(null),12e3);n.onload=()=>{clearTimeout(i),e(n)},n.onerror=()=>{clearTimeout(i),e(null)},n.src=s});return Xs.set(s,t),Xs.size>400&&Xs.delete(Xs.keys().next().value),t.then(e=>{e||Xs.delete(s)}),t}var Zo=null;function Gp(s){try{Zo||(Zo=document.createElement("canvas"),Zo.width=Zo.height=8);let t=Zo.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0,8,8);let e=t.getImageData(0,0,8,8).data,n=255,i=0;for(let r=0;r<e.length;r+=4){let o=(e[r]+e[r+1]+e[r+2])/3;n=Math.min(n,o),i=Math.max(i,o)}return i-n<10}catch{return!1}}var Jo=class{constructor(t,e,n){this.area=t,this.seg=n,this.n=n+1,this.h=new Float32Array(this.n*this.n),this.step=t.size/n;for(let i=0;i<this.n;i++)for(let r=0;r<this.n;r++)this.h[i*this.n+r]=e(t.minX+r*this.step,t.minZ+i*this.step);this.raw=e}inside(t,e){let n=this.area;return t>=n.minX&&e>=n.minZ&&t<=n.minX+n.size&&e<=n.minZ+n.size}heightAt(t,e){let n=this.area,i=(t-n.minX)/this.step,r=(e-n.minZ)/this.step;if(i<0||r<0||i>=this.seg||r>=this.seg)return this.raw(t,e);let o=Math.floor(i),a=Math.floor(r),l=i-o,c=r-a,h=this.n,u=a*h+o;return(this.h[u]*(1-l)+this.h[u+1]*l)*(1-c)+(this.h[u+h]*(1-l)+this.h[u+h+1]*l)*c}carve(t,e){let i=new Map,r=(h,u)=>h*73856093^u*19349663;for(let h of t)for(let u=0;u<h.n;u++){let f=r(Math.floor(h.x[u]/24),Math.floor(h.z[u]/24)),d=i.get(f);d||i.set(f,d=[]),d.push(h.x[u],h.z[u],h.y[u])}let o=this.area,a=this.n,l=6.5,c=34;for(let h=0;h<a;h++)for(let u=0;u<a;u++){let f=o.minX+u*this.step,d=o.minZ+h*this.step,p=Math.floor(f/24),x=Math.floor(d/24),m=1e9,g=0;for(let _=-2;_<=2;_++)for(let w=-2;w<=2;w++){let S=i.get(r(p+w,x+_));if(S)for(let v=0;v<S.length;v+=3){let b=(S[v]-f)**2+(S[v+1]-d)**2;b<m&&(m=b,g=S[v+2])}}let y=h*a+u,M=this.h[y];if(m<c*c){let _=Math.sqrt(m),w=g-1.4,S=di(c,l,_);M>w||w-M<7?M=M+(w-M)*S:M=M+(w-M)*S*.15}for(let _ of e){let w=Math.hypot(f-_.x,d-_.z);if(w<_.r+30){let S=di(_.r+30,_.r,w);M=M+(_.y-M)*S}}this.h[y]=M}}mesh(t,{skirt:e=0,yOffset:n=0}={}){let i=this.area,r=this.n,o=new pn(i.size,i.size,this.seg,this.seg);o.rotateX(-Math.PI/2),o.translate(i.minX+i.size/2,0,i.minZ+i.size/2);let a=o.attributes.position;for(let c=0;c<r;c++)for(let h=0;h<r;h++){let u=this.h[c*r+h]+n;e&&(h===0||c===0||h===r-1||c===r-1)&&(u-=e),a.setY(c*r+h,u)}o.computeVertexNormals();let l=new Ot(o,t);return l.receiveShadow=!0,l}},bc=null;function M1(){if(bc)return bc;let s=$t(256),t=s.getContext("2d"),e=t.createImageData(256,256),n=mi(17);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let o=.5+.5*(Vn(n,r/18,i/18,3)*.6+Vn(n,r/5+40,i/5,2)*.4),a=(i*256+r)*4;e.data[a]=e.data[a+1]=e.data[a+2]=Math.max(0,Math.min(255,o*255)),e.data[a+3]=255}return t.putImageData(e,0,0),bc=se(s,{repeat:!0,srgb:!1}),bc}var jo=null;function b1(){if(jo)return jo;let s=$t(256),t=s.getContext("2d"),e=t.createImageData(256,256),n=mi(29),i=12345,r=()=>(i=i*1103515245+12345>>>0)/4294967296;for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=.5+.35*Vn(n,a/9,o/9,3)+(r()-.5)*.35,c=(o*256+a)*4;e.data[c]=e.data[c+1]=e.data[c+2]=Math.max(0,Math.min(255,l*255)),e.data[c+3]=255}return t.putImageData(e,0,0),jo=se(s,{repeat:!0,srgb:!1,aniso:8}),jo.minFilter=Gn,jo}function Xu(s,{snow:t=!1,sat:e=1.12,night:n=!1,near:i=null,paint:r=!1,mask:o=null,dry:a=0,sand:l=14268286,waterY:c=null}={}){let h=new Ei({map:s}),u=M1();return h.userData.uTime={value:0},h.customProgramCacheKey=()=>(i?"ground-near":"ground")+(r?"-paint":"")+(o?"-mask":"")+(r?"-d"+a:"")+(c!==null&&r?"-sea":""),h.onBeforeCompile=f=>{i&&Object.assign(f.uniforms,i.uniforms),f.uniforms.detailMap={value:u},f.uniforms.grainMap={value:b1()},f.uniforms.uPaint={value:r?1:0},f.uniforms.uSat={value:e},f.uniforms.uSnow={value:t?1:0},f.uniforms.uDry={value:a},f.uniforms.uTime=h.userData.uTime,f.uniforms.uWaterY={value:c!==null&&r?c:-1e5},f.uniforms.uSand={value:new Mt(l)},o&&(f.uniforms.trackMask={value:o.tex},f.uniforms.uMaskRect={value:o.rect}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed,1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;
uniform sampler2D detailMap;
uniform sampler2D grainMap;
uniform float uPaint;
uniform float uSat;
uniform float uSnow;
uniform float uDry;
uniform vec3 uSand;
uniform float uTime;
uniform float uWaterY;`+(o?`
uniform sampler2D trackMask;
uniform vec3 uMaskRect;`:"")+(i?Vp:"")).replace("#include <map_fragment>",`float gLum = 0.0;
        #include <map_fragment>
        ${i?"{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }":""}
        if (uPaint > 0.5) {
          /* The painted ground. The photo only says WHAT is where (grass,
             trees, road, dirt, water), read from a blurred copy so the
             zones are big and smooth rather than blotchy; the colour and
             the detail are painted here at world scale, like a hand-made
             game level. From high up (satellite view) the photo comes back. */
          float hUp = cameraPosition.y - vWp.y;
          float paintK = 1.0 - smoothstep(110.0, 175.0, hUp);
          if (paintK > 0.001) {
            vec3 sharp = sqrt(max(diffuseColor.rgb, 0.0));
            vec3 ph = sqrt(max(texture2D(map, vMapUv, 3.5).rgb, 0.0)); /* zones: blurred */
            ph = mix(ph, sharp, 0.25);
            float L = dot(ph, vec3(0.299, 0.587, 0.114));
            float Ls = dot(sharp, vec3(0.299, 0.587, 0.114));
            float mx = max(ph.r, max(ph.g, ph.b)), mn = min(ph.r, min(ph.g, ph.b));
            float S = (mx - mn) / (mx + 0.02);
            float veg = smoothstep(-0.06, 0.03, ph.g - ph.r) * smoothstep(-0.08, 0.0, ph.g - ph.b);
            float wet = smoothstep(0.03, 0.09, ph.b - max(ph.r, ph.g)) * (1.0 - smoothstep(0.35, 0.55, L));
            float grey = (1.0 - smoothstep(0.04, 0.1, S)) * (1.0 - veg) * smoothstep(0.3, 0.5, L);
            float soil = max(0.0, 1.0 - veg - wet - grey);
            /* lush levels lean green: stray bare patches become meadow */
            veg = mix(max(veg, soil * 0.55), veg, uDry);
            soil *= mix(0.45, 1.0, uDry);
            float n1 = texture2D(detailMap, vWp.xz / 13.0).r;
            float n2 = texture2D(detailMap, vWp.xz / 3.7 + 0.31).r;
            float m1 = texture2D(detailMap, vWp.xz / 160.0 + 0.17).r;
            float m2 = texture2D(detailMap, vWp.xz / 520.0 + 0.61).r;
            float gr = texture2D(grainMap, vWp.xz / 2.2).r;
            float gr2 = texture2D(grainMap, vWp.xz / 0.7 + 0.5).r;
            float shade = clamp((Ls - 0.1) / 0.42, 0.0, 1.0); /* tree shadows stay darker */
            /* meadow: big sweeps of warm and cool greens, then mottling, then blades */
            vec3 gWarm = vec3(0.50, 0.70, 0.17), gMid = vec3(0.30, 0.60, 0.13), gCool = vec3(0.14, 0.46, 0.20);
            gWarm = mix(gWarm, vec3(0.58, 0.62, 0.28), uDry); gMid = mix(gMid, vec3(0.42, 0.52, 0.22), uDry);
            vec3 grass = mix(gCool, gMid, smoothstep(0.25, 0.6, m2));
            grass = mix(grass, gWarm, smoothstep(0.55, 0.85, m1) * 0.7);
            grass *= 0.88 + 0.22 * (n1 * 0.7 + n2 * 0.3);
            grass = mix(grass * vec3(0.55, 0.7, 0.75), grass, 0.45 + 0.55 * shade);
            grass *= 0.86 + 0.26 * gr * (0.6 + 0.4 * gr2);
            /* warm, clean dirt */
            vec3 dirt = mix(vec3(0.66, 0.50, 0.32), vec3(0.78, 0.62, 0.40), n1);
            /* deserts: sand dunes in soft sweeps */
            vec3 sandC = sqrt(uSand) * (0.86 + 0.2 * smoothstep(0.3, 0.7, m1) + 0.08 * (n1 - 0.5));
            dirt = mix(dirt, sandC, uDry) * (0.7 + 0.35 * shade);
            dirt *= 0.9 + 0.2 * gr;
            vec3 pave = mix(vec3(0.42, 0.43, 0.47), vec3(0.70, 0.69, 0.66), smoothstep(0.3, 0.65, L)) * (0.94 + 0.1 * gr2);
            vec3 water = mix(vec3(0.05, 0.40, 0.62), vec3(0.16, 0.62, 0.78), n1);
            vec3 painted = grass * veg + dirt * soil + pave * grey + water * wet;
            painted /= max(veg + soil + grey + wet, 0.001);
            /* steep ground is rock: warm layered cliffs, grass on the ledges */
            float slope = 1.0 - clamp(vWn.y, 0.0, 1.0);
            float rockK = smoothstep(0.2, 0.34, slope + (n1 - 0.5) * 0.12);
            if (rockK > 0.001) {
              /* layered sandstone: chunky bands that wander a little, darker
                 cracks running down, lighter ledges */
              float u = abs(vWn.x) > abs(vWn.z) ? vWp.z : vWp.x;
              float wob = texture2D(detailMap, vec2(u / 40.0, vWp.y / 40.0)).r;
              float band = vWp.y / 3.2 + wob * 1.6;
              float id = floor(band);
              float f = fract(band);
              float hsh = fract(sin(id * 12.9898) * 43758.5453);
              vec3 rock = mix(vec3(0.62, 0.48, 0.36), vec3(0.80, 0.68, 0.52), hsh);
              rock = mix(rock, vec3(0.66, 0.62, 0.58), step(0.72, hsh) * 0.6);
              rock *= 0.82 + 0.22 * smoothstep(0.0, 0.25, f) - 0.12 * smoothstep(0.8, 1.0, f);
              float crack = texture2D(detailMap, vec2(u / 5.0, vWp.y / 26.0)).r;
              rock *= 1.0 - 0.28 * smoothstep(0.62, 0.8, crack);
              rock *= 0.9 + 0.18 * gr;
              painted = mix(painted, rock, rockK);
            }
            diffuseColor.rgb = mix(diffuseColor.rgb, painted * painted, paintK);
          }
        }
        if (uWaterY > -9e4) {
          /* the seaside: a pale sand beach, darker wet sand at the edge and
             rolling surf foam (it shows through the clear shallow water) */
          float hy = vWp.y - uWaterY;
          float bn = texture2D(detailMap, vWp.xz / 23.0 + 0.7).r;
          float flat2 = smoothstep(0.62, 0.8, vWn.y);
          float beach = (1.0 - smoothstep(1.8, 4.5, hy + (bn - 0.5) * 2.4)) * flat2;
          vec3 bs = vec3(0.95, 0.86, 0.64) * (0.92 + 0.12 * bn);
          diffuseColor.rgb = mix(diffuseColor.rgb, bs * bs, beach);
          diffuseColor.rgb *= 1.0 - 0.28 * (1.0 - smoothstep(-0.2, 0.7, hy)) * beach;
          float wave = sin(hy * 2.6 - uTime * 1.4 + bn * 5.0);
          float foam = smoothstep(0.55, 0.95, wave) * (1.0 - smoothstep(0.2, 0.9, abs(hy + 0.15))) * flat2;
          foam *= 0.6 + 0.4 * texture2D(detailMap, vWp.xz / 2.5 + uTime * 0.02).r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.99, 1.0), clamp(foam, 0.0, 0.9));
        }
        ${o?`{
          /* seat the track: a gravel bed and a worn dirt shoulder that
             feathers out into the grass, with a soft shadowed edge */
          vec3 tm = texture2D(trackMask, (vWp.xz - uMaskRect.xy) / uMaskRect.z).rgb;
          float nn = texture2D(detailMap, vWp.xz / 4.0).r;
          float sh = smoothstep(0.25, 0.65, tm.g + (nn - 0.5) * 0.35);
          vec3 dcol = mix(vec3(0.52, 0.40, 0.27), vec3(0.66, 0.53, 0.36), nn);
          diffuseColor.rgb = mix(diffuseColor.rgb, dcol * dcol, sh * 0.9);
          diffuseColor.rgb *= 1.0 - 0.18 * smoothstep(0.15, 0.4, tm.g) * (1.0 - sh);
          float bed = smoothstep(0.3, 0.7, tm.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.28, 0.27) * (0.8 + 0.4 * nn), bed * 0.8);
        }`:""}
                {
          float camD = length(vWp - cameraPosition);
          float dA = texture2D(detailMap, vWp.xz / 7.0).r;
          float dB = texture2D(detailMap, vWp.xz / 31.0).r;
          float fade = 1.0 - smoothstep(60.0, 420.0, camD);
          diffuseColor.rgb *= mix(1.0, 0.78 + 0.44 * dA, 0.55 * fade) * mix(1.0, 0.9 + 0.2 * dB, 0.5);
          /* de-haze the photo: deeper mid-tones, pale fields kept off pure white */
          diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.12));
          diffuseColor.rgb = diffuseColor.rgb * 1.18 / (1.0 + diffuseColor.rgb * 0.32);
          float l = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          gLum = l + (dA - 0.5) * 0.08 * fade;
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat);
          if (uSnow > 0.5) {
            float flt = smoothstep(0.55, 0.9, vWn.y);
            float sn = flt * smoothstep(0.05, 0.5, 1.0 - l * 1.3) * (0.75 + 0.25 * dB);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.95, 1.0), clamp(sn, 0.0, 0.92));
          }
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          /* Relief from the photo: dark things (tree crowns' shadows, ditches,
             roof edges) read as low, bright as high. Lit by the real sun, the
             flat photo gets depth up close; it fades out with distance where
             it would only shimmer. */
          float camD2 = length(vWp - cameraPosition);
          float bumpK = (1.0 - smoothstep(20.0, 200.0, camD2)) * 0.55;
          if (bumpK > 0.001) {
            vec3 sp = -vViewPosition;
            vec3 sX = dFdx(sp), sY = dFdy(sp);
            vec2 dH = clamp(vec2(dFdx(gLum), dFdy(gLum)), -0.12, 0.12) * bumpK;
            vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
            float det = dot(sX, R1) * faceDirection;
            vec3 grad = sign(det) * (dH.x * R1 + dH.y * R2);
            normal = normalize(abs(det) * normal - grad);
          }
        }`)},h}function Wp(s,t,e,n,i){let r=new pn(t,t,1,1);r.rotateX(-Math.PI/2);let o=new Ue({transparent:!0,depthWrite:!1,fog:!0,uniforms:hc.merge([It.fog,{uTime:{value:0},uSun:{value:i.clone()},uDeep:{value:new Mt(679838)},uShallow:{value:new Mt(3135184)}}]),vertexShader:`
      varying vec3 vWp;
      #include <fog_pars_vertex>
      void main(){
        vec4 wp = modelMatrix * vec4(position,1.0);
        vWp = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShallow;
      varying vec3 vWp;
      #include <fog_pars_fragment>
      float w(vec2 p, vec2 d, float f, float s){ return sin(dot(p,d)*f + uTime*s); }
      void main(){
        vec2 p = vWp.xz;
        float h = w(p, vec2(0.8,0.6), 0.05, 1.3) + w(p, vec2(-0.4,0.9), 0.08, 1.9)*0.6 + w(p, vec2(0.2,-1.0), 0.17, 2.7)*0.3 + w(p, vec2(-0.9,-0.3), 0.33, 3.3)*0.15;
        vec3 n = normalize(vec3(
          cos(dot(p,vec2(0.8,0.6))*0.05+uTime*1.3)*0.04 + cos(dot(p,vec2(0.2,-1.0))*0.17+uTime*2.7)*0.05 + cos(dot(p,vec2(-0.9,-0.3))*0.33+uTime*3.3)*0.05,
          1.0,
          cos(dot(p,vec2(-0.4,0.9))*0.08+uTime*1.9)*0.05 + cos(dot(p,vec2(0.2,-1.0))*0.17+uTime*2.7)*0.04));
        vec3 v = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 r = reflect(-uSun, n);
        float spec = pow(max(dot(r, v), 0.0), 120.0) * 2.5;
        vec3 col = mix(uShallow, uDeep, 0.35 + 0.65 * fres) + vec3(1.0, 0.95, 0.8) * spec;
        /* bright, painterly wave crests */
        float crest = smoothstep(1.15, 1.6, h + 0.25 * sin(p.x * 0.9 + uTime) * sin(p.y * 0.7 - uTime * 0.8));
        col = mix(col, vec3(0.85, 0.97, 1.0), crest * 0.55);
        float a = 0.45 + 0.4 * fres + spec + crest * 0.3;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.92));
        #include <fog_fragment>
      }`}),a=new Ot(r,o);return a.position.set(e,s,n),a.renderOrder=2,a}var us=2,xn=5.4,Nr=[xn,0,-xn],S1=3,Ko=class{constructor(t,e,n){this.closed=n,this.n=t.length,this.x=Float32Array.from(t),this.z=Float32Array.from(e),this.y=new Float32Array(this.n),this.tx=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.L=n?this.n*us:(this.n-1)*us;for(let i=0;i<this.n;i++){let r=this.idx(i-1),o=this.idx(i+1),a=this.x[o]-this.x[r],l=this.z[o]-this.z[r],c=Math.hypot(a,l)||1;this.tx[i]=a/c,this.tz[i]=l/c}}idx(t){return this.closed?(t%this.n+this.n)%this.n:Math.max(0,Math.min(this.n-1,t))}wrap(t){return this.closed?(t%this.L+this.L)%this.L:Math.max(0,Math.min(this.L,t))}at(t,e={}){t=this.wrap(t);let n=t/us,i=Math.floor(n),r=n-i,o=this.idx(i),a=this.idx(i+1);e.x=this.x[o]+(this.x[a]-this.x[o])*r,e.y=this.y[o]+(this.y[a]-this.y[o])*r,e.z=this.z[o]+(this.z[a]-this.z[o])*r;let l=this.tx[o]+(this.tx[a]-this.tx[o])*r,c=this.tz[o]+(this.tz[a]-this.tz[o])*r,h=Math.hypot(l,c)||1;return e.tx=l/h,e.tz=c/h,e.grade=(this.y[a]-this.y[o])/us,e}curvature(t,e=30){let n=this.at(t-e),i=this.at(t+e),r=Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz);return Math.abs(r)/(2*e)}turn(t,e=25){let n=this.at(t-e),i=this.at(t+e);return Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz)/(2*e)}};function Xp(s,t){let e=[],n=[],i=[],r=0,o=t?s.length:s.length-1;for(let u=0;u<o;u++){let f=s[u],d=s[(u+1)%s.length],p=Math.hypot(d.x-f.x,d.z-f.z);i.push(p),r+=p}let a=t?Math.round(r/us):Math.round(r/us)+1,l=t?r/a:r/(a-1),c=0,h=0;for(let u=0;u<a;u++){let f=u*l;for(;c<i.length-1&&h+i[c]<f;)h+=i[c],c++;let d=s[c],p=s[(c+1)%s.length],x=i[c]?(f-h)/i[c]:0;e.push(d.x+(p.x-d.x)*x),n.push(d.z+(p.z-d.z)*x)}return{xs:e,zs:n}}function qu(s,t,e){let n=s.length,i=Math.ceil(t*2.5),r=[],o=0;for(let l=-i;l<=i;l++){let c=Math.exp(-(l*l)/(2*t*t));r.push(c),o+=c}let a=new Float32Array(n);for(let l=0;l<n;l++){let c=0,h=0;for(let u=-i;u<=i;u++){let f=l+u;if(e)f=(f%n+n)%n;else if(f<0||f>=n)continue;c+=s[f]*r[u+i],h+=r[u+i]}a[l]=c/h}return a}function qp(s,t,e){let n=s.length,i=t*us;for(let r=0;r<3;r++){for(let o=1;o<n+(e?n:0);o++){let a=(o-1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}for(let o=n-2+(e?n:0);o>=0;o--){let a=(o+1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}}}function Yp(s,t,e,n){let i=s.loop,r=Ee(i.seed),o=r()*6.28,a=r()*6.28,l=r()*6.28,c=i.rot*Math.PI/180,h=[],u=18;for(let y=0;y<u;y++){let M=y/u*Math.PI*2,_=1+i.wob*(.55*Math.sin(2*M+o)+.3*Math.sin(3*M+a)+.15*Math.sin(5*M+l)),w=Math.cos(M)*i.rx*_,S=Math.sin(M)*i.rz*_,v=w*Math.cos(c)-S*Math.sin(c),b=w*Math.sin(c)+S*Math.cos(c);h.push(new L(i.dx+v,0,i.dz-b))}if(n){let M=1;for(let _ of h){let w=_.x-i.dx,S=_.z-i.dz,v=(b,P,A,R)=>P>0?(R-b)/P:P<0?(A-b)/P:1/0;M=Math.min(M,v(i.dx,w,n.minX+320,n.minX+n.size-320),v(i.dz,S,n.minZ+320,n.minZ+n.size-320))}if(M<1)for(let _ of h)_.x=i.dx+(_.x-i.dx)*M,_.z=i.dz+(_.z-i.dz)*M}let f=new Sr(h,!0,"centripetal",.5),d=f.getSpacedPoints(Math.round(f.getLength()/1));d.pop();let{xs:p,zs:x}=Xp(d,!0),m=new Ko(p,x,!0);E1(m,t,e,!0);let g=[];for(let y of s.branches||[]){let M=m.L*y.at,_=m.L*(y.at+y.len),w=[],S={};for(let R=M;R<=_;R+=1){let C=(R-M)/(_-M),U=di(0,.28,C)*di(1,.72,C);m.at(R,S);let I=y.side*y.width*U;w.push({x:S.x-S.tz*I,z:S.z+S.tx*I})}let v=Xp(w,!1),b=new Ko(v.xs,v.zs,!1),P=new Float32Array(b.n);for(let R=0;R<b.n;R++)P[R]=t(b.x[R],b.z[R]);let A=qu(P,18,!1);for(let R=0;R<b.n;R++){let C=R/(b.n-1),U=di(0,.28,C)*di(1,.72,C),I=m.at(M+C*(_-M)).y,O=A[R];e!==null&&(O=Math.max(O,e+3.5)),b.y[R]=I+(O-I)*U}qp(b.y,.06,!1),b.y[0]=m.at(M).y,b.y[b.n-1]=m.at(_).y,g.push({path:b,sA:M,sB:_,kind:y.kind,side:y.side,choice:0})}return{main:m,branches:g}}function E1(s,t,e,n){let i=new Float32Array(s.n);for(let a=0;a<s.n;a++)i[a]=t(s.x[a],s.z[a]);let r=qu(i,26,n);for(let a=0;a<s.n;a++){let l=r[a]+.4;e!==null&&(l=Math.max(l,e+3.5)),s.y[a]=l}qp(s.y,.05,n);let o=qu(s.y,6,n);s.y.set(o)}function w1(){let s=$t(256),t=s.getContext("2d");t.fillStyle="#8b8378",t.fillRect(0,0,256,256);let e=Ee(5);for(let n=0;n<2600;n++){let i=90+e()*110;t.fillStyle=`rgb(${i},${i*.95},${i*.88})`,t.beginPath(),t.arc(e()*256,e()*256,1+e()*3,0,7),t.fill()}return se(s,{repeat:!0})}function T1(){let s=$t(64,256),t=s.getContext("2d");t.fillStyle="#7a4a2a",t.fillRect(0,0,64,256);let e=mi(3);for(let n=0;n<256;n++)for(let i=0;i<64;i+=2){let r=Vn(e,i/30,n/4,3);t.fillStyle=`rgba(40,20,8,${.25+r*.4})`,t.fillRect(i,n,2,1)}return se(s,{repeat:!0})}function Sc(s,t,e,n,{vScale:i=.25,closedLoop:r=!1}={}){let o=[],a=[],l=[],c=t.length,h={},u=[];for(let p=e;p<=n;p++)u.push(p);r&&u.push(e);let f=[0];for(let p=1;p<c;p++){let x=t[p][0]-t[p-1][0],m=t[p][1]-t[p-1][1];f.push(f[p-1]+Math.hypot(x,m))}u.forEach((p,x)=>{let m=s.idx(p),g=s.x[m],y=s.y[m],M=s.z[m],_=-s.tz[m],w=s.tx[m];for(let S=0;S<c;S++){let[v,b]=t[S];o.push(g+_*v,y+b,M+w*v),a.push(f[S]/f[c-1],x*us*i)}});for(let p=0;p<u.length-1;p++)for(let x=0;x<c-1;x++){let m=p*c+x,g=m+1,y=m+c,M=y+1;l.push(m,g,y,g,M,y)}let d=new he;return d.setAttribute("position",new ne(o,3)),d.setAttribute("uv",new ne(a,2)),d.setIndex(l),d.computeVertexNormals(),d}var Ec=null;function A1(){return Ec||(Ec={ballast:new Dt({map:w1(),roughness:1}),rail:new Dt({color:13225686,metalness:.85,roughness:.28}),railSide:new Dt({color:7035468,metalness:.4,roughness:.6}),sleeper:new Dt({map:T1(),roughness:.85}),pier:new Dt({color:14206888,roughness:.9}),girder:new Dt({color:13780283,roughness:.5,metalness:.3}),rainbow:null},Ec)}function $p(s,t,e={}){let n=A1(),i=e.lanes||[0],r=Math.max(...i.map(Math.abs)),o=new ct,a=s.closed,l=s.n-1,c=new Ot(Sc(s,[[-4.2-r,-1.6],[-2.9-r,0],[2.9+r,0],[4.2+r,-1.6]],0,l,{closedLoop:a,vScale:.12}),n.ballast);c.receiveShadow=!0,o.add(c);for(let v of i)for(let b of[-1,1]){let P=v+b*S1/2,A=new Ot(Sc(s,[[P-.2,.3],[P-.2,.75],[P+.2,.75],[P+.2,.3]],0,l,{closedLoop:a}),n.rail);A.castShadow=!0,o.add(A)}let h=Math.floor(s.L/1.8),u=h*i.length,f=new wn(new Le(4.8,.36,.9),n.sleeper,u),d=new de,p=new Ve,x=new fn,m=new L,g=new L(1,1,1),y={};for(let v=0;v<u;v++){s.at(v%h*1.8+.9,y);let b=i[Math.floor(v/h)];x.set(0,Math.atan2(y.tx,y.tz),0),p.setFromEuler(x),m.set(y.x+y.tz*b,y.y+.14,y.z-y.tx*b),d.compose(m,p,g),f.setMatrixAt(v,d)}f.receiveShadow=!0,o.add(f);let M=new Float32Array(s.n);for(let v=0;v<s.n;v++)M[v]=s.y[v]-t(s.x[v],s.z[v]);let _=[],w=-1;for(let v=0;v<=s.n;v++){let b=v<s.n&&M[v]>2.2;b&&w<0&&(w=v),!b&&w>=0&&(v-w>3&&_.push([Math.max(0,w-3),Math.min(s.n-1,v+2)]),w=-1)}let S=[];for(let[v,b]of _){let P=new Ot(Sc(s,[[-4.4-r,-1.4],[-4.4-r,-3.2],[4.4+r,-3.2],[4.4+r,-1.4]],v,b),n.girder);P.castShadow=!0,P.receiveShadow=!0,o.add(P);for(let A of[-1,1]){let R=new Ot(Sc(s,[[A*(4.3+r),1.6],[A*(4.3+r),2],[A*(4+r),2]],v,b),n.girder);o.add(R)}for(let A=v;A<=b;A+=8)M[A]>3&&S.push(A)}if(S.length){let v=new bt(1.6,2.2,1,10);v.translate(0,-.5,0);let b=new wn(v,n.pier,S.length*2),P=0;for(let A of S)for(let R of[-1,1]){let C=s.x[A]-s.tz[A]*R*(2.6+r),U=s.z[A]+s.tx[A]*R*(2.6+r),I=s.y[A]-3.1,O=Math.max(1,I-t(C,U)+3);d.compose(m.set(C,I,U),p.identity(),new L(1,O,1)),b.setMatrixAt(P++,d)}b.castShadow=!0,b.receiveShadow=!0,o.add(b)}return s.bridgeGap=M,o}function Zp(s,t){let e=[],n=[];for(let r=0;r<s.n;r++)e.push(s.x[r]+s.tz[r]*t),n.push(s.z[r]-s.tx[r]*t);let i=new Ko(e,n,s.closed);return i.y.set(s.y),i}var Yu=new de,jp=new de;function $u(s,t,e=0){if(!(!s||e>3)){if(s.isObject3D){t.add(s);return}if(Array.isArray(s)){for(let n of s)$u(n,t,e+1);return}if(typeof s=="object"&&s.constructor===Object)for(let n in s)$u(s[n],t,e+1)}}function R1(s){return s.isMesh&&s.children.length===0&&!s.isInstancedMesh&&!s.isSkinnedMesh&&!Array.isArray(s.material)&&s.visible&&s.geometry&&s.geometry.attributes.position&&!s.userData.noBake}var Jp=new Map,Kp=s=>!s.map&&!s.transparent&&!s.vertexColors&&!s.isShaderMaterial&&s.color&&s.side===Ti;function Dn(s,t=[],e=.45,{byColor:n=!1}={}){let i=new Set(t.filter(Boolean));s.traverse(l=>{for(let c in l.userData)$u(l.userData[c],i);(l.userData.rig||l.userData.spin||l.userData.flop||l.userData.dyn)&&i.add(l)}),i.add(s);let r=new Map;s.updateMatrixWorld(!0),s.traverse(l=>{if(l===s||i.has(l)||!R1(l))return;let c=l.parent;for(;c&&!i.has(c);)c=c.parent;c&&(r.has(c)||r.set(c,[]),r.get(c).push(l))});let o=0;for(let[l,c]of r){let h=new Map;for(let u of c){let d=(n&&Kp(u.material)?"vc:"+u.material.type:u.material.uuid)+"|"+(u.castShadow?1:0)+"|"+(u.receiveShadow?1:0)+"|"+u.renderOrder;h.has(d)||h.set(d,[]),h.get(d).push(u)}jp.copy(l.matrixWorld).invert();for(let u of h.values()){if(u.length<2)continue;let f=n&&Kp(u[0].material)&&u.some(y=>y.material!==u[0].material),d=u[0],p=-1,x=u.map(y=>{Yu.multiplyMatrices(jp,y.matrixWorld);let M=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone();for(let _ of Object.keys(M.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&M.deleteAttribute(_);if(M.attributes.normal||M.computeVertexNormals(),M.applyMatrix4(Yu),Yu.determinant()<0&&I1(M),f){let _=M.attributes.position.count,w=new Float32Array(_*3),S=y.material.color;for(let v=0;v<_;v++)w.set([S.r,S.g,S.b],v*3);M.setAttribute("color",new xe(w,3)),M.computeBoundingSphere(),M.boundingSphere.radius>p&&(p=M.boundingSphere.radius,d=y)}return M}),m=u[0].material;f&&(m=Jp.get(d.material.uuid),m||(m=d.material.clone(),m.vertexColors=!0,m.color.set(16777215),Jp.set(d.material.uuid,m)));let g=new Ot(L1(x,f),m);g.castShadow=u[0].castShadow,g.receiveShadow=u[0].receiveShadow,g.renderOrder=u[0].renderOrder,g.userData.baked=!0,l.add(g);for(let y of u)y.parent.remove(y),o++;x.forEach(y=>y.dispose())}}s.updateMatrixWorld(!0);let a=new L;return s.traverse(l=>{if(!l.isMesh||!l.castShadow||!l.geometry)return;l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),l.matrixWorld.decompose(C1,P1,a),l.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z)<e&&(l.castShadow=!1)}),o}var C1=new L,P1=new Ve;function I1(s){for(let t of["position","normal","uv"]){let e=s.attributes[t];if(!e)continue;let n=e.itemSize,i=e.array;for(let r=0;r+3*n<=i.length;r+=3*n)for(let o=0;o<n;o++){let a=i[r+n+o];i[r+n+o]=i[r+2*n+o],i[r+2*n+o]=a}}}function L1(s,t=!1){let e=0;for(let c of s)e+=c.attributes.position.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),r=new Float32Array(e*2),o=t?new Float32Array(e*3):null,a=0;for(let c of s){let h=c.attributes.position.count;n.set(c.attributes.position.array,a*3),i.set(c.attributes.normal.array,a*3),c.attributes.uv&&r.set(c.attributes.uv.array,a*2),o&&o.set(c.attributes.color.array,a*3),a+=h}let l=new he;return l.setAttribute("position",new xe(n,3)),l.setAttribute("normal",new xe(i,3)),l.setAttribute("uv",new xe(r,2)),o&&l.setAttribute("color",new xe(o,3)),l.computeBoundingSphere(),l}function D1(s,t,e){let n=new Ps(s,t),i=n.attributes.position,r=new L;for(let o=0;o<i.count;o++){r.fromBufferAttribute(i,o);let a=r.clone().normalize(),l=1+.13*Math.sin(a.x*5.1+e)*Math.sin(a.y*4.3+e*1.7)*Math.sin(a.z*4.7+e*.6)+.06*Math.sin(a.x*11+a.z*9+e);r.multiplyScalar(l),r.y<-s*.35&&(r.y=-s*.35+(r.y+s*.35)*.4),i.setXYZ(o,r.x,r.y,r.z)}return n.computeVertexNormals(),n}function Qo(s,t,e,n=.5,i=1.12,r=1){let o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){let c=Math.min(1,Math.max(0,(o.getY(l)-t)/(e-t))),h=.94+.12*Math.abs(Math.sin(l*12.9898+r*78.233)*43758.5453%1),u=(n+(i-n)*Math.pow(c,.8))*h;a.push(u,u,u)}return s.setAttribute("color",new ne(a,3)),s}function N1(s){let t=new Dt({color:6044966,roughness:.95}),e=r=>Vs(new Dt({color:r,roughness:.9,vertexColors:!0}),.3,15269808),n=[],i=(r,o,a,l,c,h)=>{r.translate(a,l,c),n.push({geo:r,mat:o,tint:h})};if(s==="round"||s==="blossom"){let r=new bt(.38,.7,6.4,8);r.translate(0,3.2,0);let o=new bt(.18,.3,2.6,6);o.rotateZ(.8),o.translate(.9,5.6,0);let a=new bt(.16,.28,2.4,6);a.rotateZ(-.75),a.rotateY(.6),a.translate(-.8,5.4,.4),i(Qo(Xi([r,o,a]),0,7,.75,1.05),t,0,0,0),t.vertexColors=!0;let l=e(16777215),c=[[0,1.2,0,3.3],[1.9,.1,.8,2.4],[-1.8,0,-.5,2.5],[.4,-.3,-1.9,2.3],[-.6,.2,1.9,2.2],[.7,2.6,.3,2.1],[-1,2.2,-.6,1.8]].map(([u,f,d,p],x)=>{let m=D1(p,x===0?2:1,x*2.3+1);return m.translate(u,f,d),m}),h=Xi(c);Qo(h,-2.2,4.8,.42,1.15,3),i(h,l,0,7.8,0,!0)}else if(s==="pine"||s==="snowpine"){i(new bt(.4,.6,4,6),t,0,2,0);let r=e(16777215),o=[];if([[3.4,5,4.6],[2.7,4.4,7],[1.9,3.6,9.2]].forEach(([a,l,c])=>{let h=new Te(a,l,9);h.translate(0,c,0),o.push(h)}),i(Qo(Xi(o),2,11,.45,1.1),r,0,0,0,!0),s==="snowpine"){let a=[];[[2,2.2,6.5],[1.5,2,8.6],[1,1.8,10.5]].forEach(([l,c,h])=>{let u=new Te(l,c,9);u.translate(0,h,0),a.push(u)}),i(Xi(a),new Dt({color:16054527,roughness:.7}),0,0,0)}}else if(s==="palm"){let r=[],o=x=>.018*x*x;for(let x=0;x<8;x++){let m=x*1.35,g=new bt(.62-x*.035,.72-x*.035,1.25,9);g.translate(0,.62,0);let y=g.attributes.position;for(let M=0;M<y.count;M++){let _=y.getY(M)/1.25,w=1+.12*Math.sin(_*Math.PI);y.setX(M,y.getX(M)*w),y.setZ(M,y.getZ(M)*w)}g.computeVertexNormals(),g.rotateZ(-.035*x),g.translate(o(m+.6),m,0),r.push(g)}let a=Xi(r);{let x=a.attributes.position,m=[];for(let g=0;g<x.count;g++){let y=x.getY(g)/1.35%1,M=.74+.34*Math.sin(Math.min(1,Math.max(0,y))*Math.PI);m.push(M,M*.97,M*.93)}a.setAttribute("color",new ne(m,3))}i(a,new Dt({color:12884582,roughness:.9,vertexColors:!0}),0,0,0);let l=o(10.8),c=10.8,h=[],u=9;for(let x=0;x<u;x++){let m=6.2+x%3*.6,g=8,y=[],M=[];for(let S=0;S<=g;S++){let v=S/g,b=1.35*Math.sin(Math.min(1,v*1.6)*Math.PI*.5)*(1-v*.85),P=v*m,A=Math.sin(v*Math.PI*.6)*1.6-v*v*3.4;y.push(P,A+.25,0),y.push(P,A-.15,-b),y.push(P,A-.15,b)}for(let S=0;S<g;S++){let v=S*3,b=(S+1)*3;M.push(v,b,v+1,v+1,b,b+1,v,v+2,b,v+2,b+2,b)}let _=new he;_.setAttribute("position",new ne(y,3)),_.setIndex(M),_.computeVertexNormals();let w=_.attributes.normal;for(let S=0;S<w.count;S++)w.setXYZ(S,w.getX(S)*.35,1,w.getZ(S)*.35);_.rotateZ(.15-x%2*.25),_.rotateY(x/u*Math.PI*2+x%2*.2),_.translate(l,c,0),_.deleteAttribute("uv"),h.push(_)}let f=Xi(h.map(x=>(x.setAttribute("uv",new ne(new Float32Array(x.attributes.position.count*2),2)),x))),d=e(16777215);d.side=Ce,i(Qo(f,c-4,c+1.5,.6,1.12),d,0,0,0,!0);let p=[];for(let x=0;x<3;x++){let m=new ie(.42,10,8);m.translate(l+Math.cos(x*2.1)*.6,c-.45,Math.sin(x*2.1)*.6),p.push(m)}i(Xi(p),new Dt({color:7031338,roughness:.7}),0,0,0)}else if(s==="cactus"){let r=e(16777215),o=new nn(.8,6,4,10);o.translate(0,3.8,0);let a=new nn(.5,2.4,4,8);a.translate(1.5,4.8,0);let l=new bt(.5,.5,1.2,8);l.rotateZ(Math.PI/2),l.translate(1,3.6,0);let c=new nn(.45,1.8,4,8);c.translate(-1.4,4,0);let h=new bt(.45,.45,1,8);h.rotateZ(Math.PI/2),h.translate(-.9,3,0),i(Qo(Xi([o,a,l,c,h]),0,8,.6,1.08),r,0,0,0,!0)}return n}function Xi(s){let t=0,e=0,n=s.map(d=>d.index?d:d.toNonIndexed()),i=s.some(d=>!d.index),r=i?s.map(d=>d.index?d.toNonIndexed():d):n;for(let d of r)t+=d.attributes.position.count,i||(e+=d.index.count);let o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t*2),c=i?null:new Uint32Array(e),h=0,u=0;for(let d of r){let p=d.attributes.position.count;if(o.set(d.attributes.position.array,h*3),d.attributes.normal&&a.set(d.attributes.normal.array,h*3),d.attributes.uv&&l.set(d.attributes.uv.array,h*2),c){let x=d.index.array;for(let m=0;m<x.length;m++)c[u+m]=x[m]+h;u+=x.length}h+=p}let f=new he;return f.setAttribute("position",new xe(o,3)),f.setAttribute("normal",new xe(a,3)),f.setAttribute("uv",new xe(l,2)),c&&f.setIndex(new xe(c,1)),f}var Qp={round:[4165434,3111476,5676092,3900482,6987840,4947758],rounddark:[3042100,3964218,2776622,4885052],blossom:[16758741,16763104,16752327,16773366,16755408],pine:[3107653,2382138,3833168],snowpine:[3104586,2773569],palm:[5221948,6537290,4037167],cactus:[5216842,5941330,4622912]};function tm(s,t){let{kind:e,count:n,grid:i,area:r,heightAt:o,nearTrack:a,waterY:l,seed:c=1,dark:h=!1,avoid:u=[]}=t,f=Ee(c),d=[],p=n*30;for(let b=0;b<p&&d.length<n;b++){let P=f(),A=f(),R=r.minX+P*r.size,C=r.minZ+A*r.size,U=.25;if(i){let O=Math.floor(P*256),G=(Math.floor(A*256)*256+O)*4,rt=i[G],V=i[G+1],nt=i[G+2],K=(rt+V+nt)/765;e==="cactus"?U=K>.25&&K<.75?.25:0:e==="palm"?U=V>rt*.95&&V>nt?.55:.05:U=V>=rt*.98&&V>nt*1.02&&K<.45?.95:K<.3?.15:.02}if(f()>U||a(R,C)<16||u.some(O=>Math.hypot(O.x-R,O.z-C)<O.r))continue;let I=o(R,C);l!==null&&I<l+1||d.push([R,I,C])}let x=N1(e),m=Qp[e==="round"&&h?"rounddark":e]||Qp.round,g=new ct,y=new de,M=new Ve,_=new L,w=new L,S=new fn,v=new Mt;for(let b of x){let P=new wn(b.geo,b.mat,d.length),A=Ee(c+7);d.forEach(([R,C,U],I)=>{let O=1.2+A()*.9;S.set((A()-.5)*.08,A()*6.28,(A()-.5)*.08),M.setFromEuler(S),y.compose(w.set(R,C-.3,U),M,_.set(O,O*(.85+A()*.3),O)),P.setMatrixAt(I,y),b.tint&&P.setColorAt(I,v.setHex(m[Math.floor(A()*m.length)]).offsetHSL(0,0,(A()-.5)*.06))}),P.castShadow=!0,P.receiveShadow=!0;for(let R of wc(P))g.add(R)}return s.add(g),{group:g,spots:d}}function em(s,t){let e=$t(512),n=e.getContext("2d");n.fillStyle="#d9b77c",n.fillRect(0,0,512,512);let i=Ee(4);for(let l=0;l<512;l+=8){n.fillStyle=`rgba(120,85,40,${.25+i()*.15})`,n.fillRect(0,l,512,2);for(let c=0;c<512;c+=14+i()*20)n.fillStyle=`rgba(90,60,30,${.15+i()*.2})`,n.fillRect(c,l,2,8)}let r=se(e);r.wrapS=r.wrapT=vi,r.repeat.set(3,6);let o=new Te(s/Math.SQRT2,t,4,1);o.rotateY(Math.PI/4),o.translate(0,t/2,0);let a=new Ot(o,new Dt({map:r,roughness:.95,flatShading:!0}));return a.castShadow=!0,a.receiveShadow=!0,a}function U1(s,t){let e=$t(256),n=e.getContext("2d");return n.fillStyle="#ffffff",n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle=Ws(s),n.beginPath(),n.arc(128,128,108,0,7),n.fill(),n.font='130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,138),se(e)}function nm(s,t){let e=xc[s],n=new ct,i=xt(15656148,{rough:.85}),r=N(Gt(8,2.6,46,.3),i,{receive:!0});r.position.set(7.6,0,0),n.add(r);let o=N(Gt(.8,.12,46,.05),xt(16765503,{rough:.6}),{cast:!1});o.position.set(4.2,1.32,0),n.add(o);let a=xt(e,{rough:.45}),l=xt(16777215,{rough:.5});for(let S of[-10,-3.4,3.4,10])for(let v of[6,10.4]){let b=N(new bt(.22,.22,6.2,8),l);b.position.set(v,4.3,S),n.add(b)}let c=N(Gt(7.6,.5,24,.2),a);c.position.set(8.2,7.6,0),c.rotation.z=-.08,n.add(c);for(let S=0;S<12;S++){let v=N(new ie(.55,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),S%2?l:a,{cast:!1});v.position.set(4.45,7.55,-11+S*2),v.scale.set(.3,.7,1.8),n.add(v)}let h=new ct,u=N(Gt(9,7,14,.3),xt(16774108,{rough:.8}));u.position.y=3.5,h.add(u);let f=new Zn;f.moveTo(-5.4,0),f.lineTo(5.4,0),f.lineTo(0,4.2),f.closePath();let d=new ci(f,{depth:15.4,bevelEnabled:!1});d.translate(0,0,-7.7);let p=N(d,a);p.position.y=7,h.add(p);for(let S of[-3.6,3.6]){let v=N(Gt(.3,2.2,2.2,.1),xt(10475775,{rough:.1,metal:.2}),{cast:!1});v.position.set(-4.55,4.2,S),h.add(v)}let x=N(Gt(.3,4,2.6,.12),xt(9067068),{cast:!1});x.position.set(-4.55,2,0),h.add(x);let m=N(Gt(1.2,3,1.2,.1),xt(12605502));m.position.set(2.2,10,4),h.add(m),h.position.set(17.5,0,8),n.add(h);let g=new Ot(new Tn(2.6,32),new Dt({map:U1(e,t),roughness:.4,side:Ce}));g.position.set(8.2,10.6,0),g.rotation.y=Math.PI/2,n.add(g);let y=N(new bt(.2,.2,3,8),l);y.position.set(8.2,8.6,0),n.add(y);let M=Ee(s.length);for(let S=0;S<26;S++){let v=N(new ie(.4,8,6),xt([16740241,16765503,16777215,10906623,16747051][S%5],{rough:.7}),{cast:!1});v.position.set(11.2+M()*.6,1.6+M()*.3,-21+S*1.65),n.add(v)}for(let S of[-18,18]){let v=N(new bt(.15,.2,5,8),xt(2829622));v.position.set(5.5,3.8,S),n.add(v);let b=N(new ie(.5,12,8),new Dt({color:16773552,emissive:16769162,emissiveIntensity:1.5}),{cast:!1});b.position.set(5.5,6.5,S),n.add(b)}let _=new Je({color:e,transparent:!0,opacity:.85,depthWrite:!1}),w=new Ot(new Ne(4.2,.35,8,40),_);return w.position.set(0,5,0),w.userData.mat=_,n.add(w),n.userData.ring=w,n.userData.color=e,Dn(n),n}var Tc=class{constructor(t,e){this.max=e;let n=[],i=40;for(let d=0;d<=i;d++){let p=d/i,x=.95*Math.pow(Math.sin(p*Math.PI/2),.65)*(p>.9?1-Math.pow((p-.9)*10,2)*.35:1);n.push(new ot(Math.max(.03,x),-1.7+p*3.2))}n.push(new ot(.001,1.52));let r=new Is(n,24);{let d=r.attributes.position,p=[],x=new Mt;for(let m=0;m<d.count;m++){let g=d.getY(m),y=(g+1.7)/3.2,M=Math.max(0,1-Math.abs((g+1.7)*1.25%1-.5)*9);x.setRGB(.95,.22+.1*y,.01).multiplyScalar(1-.45*M*(y<.92?1:0)),p.push(x.r,x.g,x.b)}r.setAttribute("color",new ne(p,3)),r.computeVertexNormals()}let o=[];for(let d=0;d<3;d++){let p=d/3*Math.PI*2,x=.42,m=new bt(.11,.15,1.3,7);m.translate(0,.65,0),m.rotateZ(x),m.rotateY(p),m.translate(0,1.4,0),o.push(m);for(let[g,y,M]of[[1.3,.33,0],[.95,.26,.24],[1,.26,-.24]]){let _=new Ps(y,1);_.scale(1,1.25,.7),_.translate(M,g,0),_.rotateZ(x),_.rotateY(p),_.translate(0,1.4,0),o.push(_)}}let a=Xi(o),l=(d,p)=>{let x=d.clone(),m=x.attributes.position,g=x.attributes.normal;for(let y=0;y<m.count;y++)m.setXYZ(y,m.getX(y)+g.getX(y)*p,m.getY(y)+g.getY(y)*p,m.getZ(y)+g.getZ(y)*p);return x.deleteAttribute("color"),x},c=Vs(Gs({vertexColors:!0,roughness:.35,clearcoat:.5,clearcoatRoughness:.3,emissive:16730624,emissiveIntensity:.07}),.35,16765088),h=Vs(new Dt({color:2793006,roughness:.6,emissive:1001994,emissiveIntensity:.2,flatShading:!0}),.3,13696928),u=new Je({color:4856832,side:Qe}),f=new Je({color:735758,side:Qe});this.meshes=[new wn(r,c,e),new wn(a,h,e),new wn(l(r,.11),u,e),new wn(l(a,.09),f,e)],this.meshes.forEach((d,p)=>{d.castShadow=p<2,d.frustumCulled=!1,t.add(d)}),this.size=1.5,this.items=[],this.m4=new de,this.q=new Ve,this.e=new fn,this.s=new L,this.p=new L}add(t,e,n,i={}){this.items.length>=this.max||this.items.push({x:t,y:e,z:n,on:!0,t:Math.random()*6,back:0,...i})}update(t){let e=0;for(let n of this.items){if(n.t+=t,!n.on){n.respawn&&(n.back-=t,n.back<=0&&(n.on=!0,n.pop=0));continue}n.pop=Math.min(1,(n.pop??1)+t*3);let i=this.size*n.pop*(1+Math.sin(n.t*5)*.05);this.e.set(.22,n.t*1.8,Math.sin(n.t*2.2)*.12),this.q.setFromEuler(this.e),this.m4.compose(this.p.set(n.x,n.y+.6+Math.sin(n.t*2.5)*.45,n.z),this.q,this.s.set(i,i,i));for(let r of this.meshes)r.setMatrixAt(e,this.m4);e++}for(let n of this.meshes)n.count=e,n.instanceMatrix.needsUpdate=!0}};function im(s){let t=Ee(s),e=new ct,n=7+t()*3.5,i=8+t()*3.5,r=4.6+t()*2,o=O=>O[Math.floor(t()*O.length)],a=o([16773590,16768998,14676223,16774072,14481375,15983615]),l=o([14701373,4157400,3122027,9133302,16747051,14241658]),c=16777215,h=o([4164863,3122027,14701373,16756782,9133302]),u=(O,z,G,rt,V,nt=0,K)=>{let Ct=N(O,z,K);return Ct.position.set(G,rt,V),Ct.rotation.y=nt,e.add(Ct),Ct},f=xt(a,{rough:.85}),d=xt(c,{rough:.6}),p=xt(l,{rough:.55});u(Gt(n+.5,.9,i+.5,.2),xt(10130830,{rough:.95}),0,.45,0,0,{receive:!0}),u(Gt(n,r,i,.25),f,0,.8+r/2,0,0,{receive:!0});for(let O of[-1,1])for(let z of[-1,1])u(Gt(.45,r,.45,.1),d,O*n/2,.8+r/2,z*i/2,0,{cast:!1});let x=.62,m=n/2*x,g=new Zn;g.moveTo(-n/2,0),g.lineTo(n/2,0),g.lineTo(0,m),g.closePath();let y=new ci(g,{depth:i-.3,bevelEnabled:!1});y.translate(0,0,-(i-.3)/2),u(y,f,0,.8+r,0);let M=Math.atan(x),_=Math.hypot(n/2,m)+1.1;for(let O of[-1,1]){let z=u(Gt(_,.55,i+1.8,.2),p,O*(n/4+.15),.8+r+m/2+.05,0);z.rotation.z=-O*M;let G=u(Gt(_,.12,i+1.85,.05),d,O*(n/4+.15)+O*Math.sin(M)*.32,.8+r+m/2-.27,0,0,{cast:!1});G.rotation.z=-O*M}u(Gt(.7,.5,i+2,.22),xt(new Mt(l).multiplyScalar(.75).getHex(),{rough:.5}),0,.8+r+m+.2,0);let w=(t()<.5?-1:1)*n*.22,S=(t()-.5)*i*.5;u(Gt(1.1,2.8,1.1,.12),xt(12083786,{rough:.9}),w,.8+r+m*(1-Math.abs(w)/(n/2))+.7,S),u(Gt(1.4,.3,1.4,.1),xt(7236198,{rough:.9}),w,.8+r+m*(1-Math.abs(w)/(n/2))+2.2,S);let v=xt(8375039,{rough:.08}),b=xt(h,{rough:.6}),P=xt(9067068,{rough:.8}),A=[16731501,16765503,16747224,16777215].map(O=>xt(O,{rough:.6})),R=xt(4173386,{rough:.8}),C=(O,z,G,rt)=>{let V=new ct,nt=N(Gt(1.9,1.9,.25,.08),d,{cast:!1}),K=N(Gt(1.5,1.5,.2,.05),v,{cast:!1});K.position.z=.06;let Ct=N(new Le(.12,1.5,.1),d,{cast:!1});Ct.position.z=.17;let Vt=N(new Le(1.5,.12,.1),d,{cast:!1});Vt.position.z=.17,V.add(nt,K,Ct,Vt);for(let dt of[-1,1]){let Pt=N(Gt(.7,1.9,.12,.05),b,{cast:!1});Pt.position.set(dt*1.35,0,.02),V.add(Pt)}let Z=N(Gt(1.9,.45,.55,.08),P,{cast:!1});Z.position.set(0,-1.15,.25),V.add(Z);for(let dt=0;dt<5;dt++){let Pt=N(new ie(.22,8,6),A[(dt+s)%4],{cast:!1});Pt.position.set(-.75+dt*.37,-.82,.3);let Wt=N(new ie(.2,6,5),R,{cast:!1});Wt.position.set(-.6+dt*.3,-.92,.42),V.add(Pt,Wt)}V.position.set(O,z,G),V.rotation.y=rt,e.add(V)},U=.8+r*.58;C(-n*.27,U,i/2+.1,0),C(n*.27,U,i/2+.1,0),C(-n*.25,U,-i/2-.1,Math.PI),C(n*.25,U,-i/2-.1,Math.PI),C(n/2+.1,U,0,Math.PI/2),C(-n/2-.1,U,0,-Math.PI/2),u(Gt(1.9,3.1,.3,.1),d,0,.8+1.55,i/2+.05,0,{cast:!1}),u(Gt(1.5,2.8,.3,.12),xt(o([9067068,14241658,4164863,3122027]),{rough:.55}),0,.8+1.4,i/2+.12,0,{cast:!1}),u(new ie(.12,8,6),xt(16765503,{rough:.25,metal:.6}),.5,.8+1.4,i/2+.32,0,{cast:!1});let I=u(Gt(2.9,.25,1.5,.08),p,0,.8+3.55,i/2+.7);return I.rotation.x=.25,u(Gt(2.6,.35,1.2,.1),xt(12169896,{rough:.95}),0,.6,i/2+.75,0,{receive:!0,cast:!1}),Dn(e),e}function sm(s,t,e,n,i=16777215,r=500){let o=$t(256,128),a=o.getContext("2d"),l=Ee(n);for(let u=0;u<26;u++){let f=40+l()*176,d=50+l()*40,p=18+l()*30,x=a.createRadialGradient(f,d,0,f,d,p);x.addColorStop(0,"rgba(255,255,255,0.95)"),x.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=x,a.beginPath(),a.arc(f,d,p,0,7),a.fill()}let c=se(o),h=new ct;for(let u=0;u<e;u++){let f=new dn(new sn({map:c,color:i,transparent:!0,depthWrite:!1,fog:!1,opacity:.9})),d=l()*Math.PI*2,p=900+l()*3500;f.position.set(t.x+Math.cos(d)*p,r+l()*450,t.z+Math.sin(d)*p);let x=500+l()*700;f.scale.set(x,x*.45,1),h.add(f)}return s.add(h),h}function rm(s,t=1500){let e=new Float32Array(t*3),n=Ee(77);for(let o=0;o<t;o++){let a=n()*Math.PI*2,l=Math.asin(n()*.98+.02),c=2e4;e[o*3]=Math.cos(a)*Math.cos(l)*c,e[o*3+1]=Math.sin(l)*c,e[o*3+2]=Math.sin(a)*Math.cos(l)*c}let i=new he;i.setAttribute("position",new xe(e,3));let r=new ai(i,new Si({map:Ln(),size:3,sizeAttenuation:!1,color:16777215,transparent:!0,depthWrite:!1,fog:!1}));return s.add(r),r}function om(s,t){let e=new Ue({transparent:!0,depthWrite:!1,blending:Fe,side:Ce,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`}),n=new ct;for(let i=0;i<3;i++){let r=new pn(14e3,2600,160,1),o=new Ot(r,e);o.position.set(t.x+(i-1)*1500,2600+i*300,t.z-5e3-i*1800),o.rotation.y=(i-1)*.35,n.add(o)}return n.userData.mat=e,s.add(n),n}function F1(s){let t=Ee(s*7+1),e=[],n=[],i=[],r=12,o=4;for(let c=0;c<r;c++){let h=t()*Math.PI*2,u=Math.pow(t(),.6)*.75,f=Math.cos(h)*u,d=Math.sin(h)*u,p=t()*Math.PI,x=Math.cos(p),m=Math.sin(p),g=.25+t()*.55,y=h+(t()-.5)*.8,M=1.3+t()*1.5,_=.13+t()*.06,w=e.length/3;for(let S=0;S<=o;S++){let v=S/o,b=_*(1-v*.92),P=g*v*v*M*.6,A=f+Math.cos(y)*P,R=d+Math.sin(y)*P,C=M*v*(1-.12*v);e.push(A-x*b,C,R-m*b,A+x*b,C,R+m*b);let U=.35+.75*v;if(n.push(U,U,U*.9,U,U,U*.9),S<o){let I=w+S*2;i.push(I,I+1,I+2,I+1,I+3,I+2)}}}let a=new he;a.setAttribute("position",new ne(e,3)),a.setAttribute("color",new ne(n,3)),a.setIndex(i),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<l.count;c++){let h=new L(l.getX(c)*.4,1,l.getZ(c)*.4).normalize();l.setXYZ(c,h.x,h.y,h.z)}return a}function am(s,{paths:t,area:e,grid:n,heightAt:i,nearTrack:r,waterY:o,kind:a,count:l,avoid:c=[],seed:h=5}){let u=Ee(h),f=new ct,d=[],p=l*4,x={};for(let S=0;S<p&&d.length<l;S++){let v=t[Math.floor(u()*t.length)];v.at(u()*v.L,x);let b=u()<.5?-1:1,P=9+Math.pow(u(),1.3)*120,A=x.x-x.tz*P*b+(u()-.5)*6,R=x.z+x.tx*P*b+(u()-.5)*6;if(r(A,R)<6.5||c.some(I=>Math.hypot(I.x-A,I.z-R)<I.r*.6))continue;let C=i(A,R);if(o!==null&&C<o+.6)continue;let U=null;if(n){let I=(A-e.minX)/e.size,O=(R-e.minZ)/e.size;if(I>0&&O>0&&I<1&&O<1){let z=(Math.floor(O*256)*256+Math.floor(I*256))*4;U=[n[z]/255,n[z+1]/255,n[z+2]/255]}}d.push({x:A,y:C,z:R,col:U})}let m=new de,g=new Ve,y=new fn,M=new L,_=new L,w=new Mt;if(a!=="rock"){let S=F1(h),v=new Ei({vertexColors:!0,side:Ce});v.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},v.customProgramCacheKey=()=>"grass3d";let b=Vs(v,.3,16056272),P=new wn(S,b,d.length);d.forEach((A,R)=>{let C=.55+u()*.7;y.set(0,u()*3.14,0),g.setFromEuler(y),m.compose(_.set(A.x,A.y-.15,A.z),g,M.set(C,C*(.8+u()*.5),C)),P.setMatrixAt(R,m),A.col?w.setRGB(A.col[0]*1,A.col[1]*1.12,A.col[2]*.8,Xe):w.setHex(7126858),w.lerp(new Mt(a==="dry"?12100202:4886328),.3),P.setColorAt(R,w)}),P.receiveShadow=!0;for(let A of wc(P,120))f.add(A);if(a==="grass"){let A=new wn(new Ps(.38,0),new Ei({color:16777215}),Math.floor(d.length*.6)),R=[16736143,16765503,16777215,11566079,16747051,6269183];for(let C=0;C<A.count;C++){let U=d[C];m.compose(_.set(U.x+(u()-.5)*2,U.y+.9+u()*.8,U.z+(u()-.5)*2),g.identity(),M.set(1,1,1)),A.setMatrixAt(C,m),A.setColorAt(C,w.setHex(R[C%R.length]))}for(let C of wc(A,120))f.add(C)}}if(a==="rock"||a==="dry"){let S=a==="rock"?d.length:Math.floor(d.length/3),v=new wn(new Rs(.9,0),new Dt({color:16777215,roughness:.95,flatShading:!0}),S);for(let b=0;b<S;b++){let P=d[b],A=.5+u()*1.6;y.set(u()*3,u()*3,u()*3),g.setFromEuler(y),m.compose(_.set(P.x,P.y+A*.2,P.z),g,M.set(A,A*.7,A)),v.setMatrixAt(b,m),P.col?w.setRGB(P.col[0],P.col[1],P.col[2],Xe).multiplyScalar(.9):w.setHex(11569760),v.setColorAt(b,w)}v.castShadow=!0,v.receiveShadow=!0;for(let b of wc(v,120))f.add(b)}return s.add(f),f}function wc(s,t=180){let e=new de,n=new Mt,i=new Map;for(let o=0;o<s.count;o++){s.getMatrixAt(o,e);let a=Math.floor(e.elements[12]/t)+","+Math.floor(e.elements[14]/t),l=i.get(a);l||i.set(a,l=[]),l.push(o)}let r=[];for(let o of i.values()){let a=new wn(s.geometry,s.material,o.length);o.forEach((l,c)=>{s.getMatrixAt(l,e),a.setMatrixAt(c,e),s.instanceColor&&(s.getColorAt(l,n),a.setColorAt(c,n))}),a.castShadow=s.castShadow,a.receiveShadow=s.receiveShadow,a.computeBoundingSphere(),a.userData.chunk=!0,r.push(a)}return s.dispose(),r}var lm={morning:{zenith:3112934,horizon:11985151,haze:16774102,glow:16769446},noon:{zenith:2060256,horizon:10475263,haze:15398911,glow:16774358},golden:{zenith:3303108,horizon:16765082,haze:16771012,glow:16756821},sunset:{zenith:2898570,horizon:16749670,haze:16762010,glow:16740402}};function Zu(s,t){let e=lm[s]||lm.noon,n=new Ue({side:Qe,depthWrite:!1,fog:!1,uniforms:{uZen:{value:new Mt(e.zenith)},uHor:{value:new Mt(e.horizon)},uHaze:{value:new Mt(e.haze)},uGlow:{value:new Mt(e.glow)},uSun:{value:t.clone().normalize()}},vertexShader:`varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uHaze; uniform vec3 uGlow; uniform vec3 uSun; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        float up = pow(clamp(h, 0.0, 1.0), 0.45);
        vec3 col = mix(uHor, uZen, up);
        /* a thin bright band right on the horizon */
        col = mix(col, uHaze, exp(-abs(h) * 22.0) * 0.55);
        /* below the horizon: hold the horizon colour, a touch deeper */
        if (h < 0.0) col = mix(uHor, uHor * 0.82, clamp(-h * 4.0, 0.0, 1.0));
        float s = max(dot(d, uSun), 0.0);
        col += uGlow * (pow(s, 6.0) * 0.35 + pow(s, 64.0) * 0.6);
        col += vec3(1.0, 0.97, 0.9) * smoothstep(0.9993, 0.9997, s) * 6.0;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new Ot(new ie(1,32,16),n);return i.scale.setScalar(4e4),i.frustumCulled=!1,i.renderOrder=-10,i.userData.palette=e,i}function cm(s,t,e){let i=document.createElement("canvas");i.width=i.height=1024;let r=i.getContext("2d"),o=1024/s.size,a=f=>(f-s.minX)*o,l=f=>(f-s.minZ)*o,c={},h=(f,d,p)=>{r.filter=p?`blur(${p}px)`:"none",r.strokeStyle=d,r.lineWidth=Math.max(1,f*o),r.lineCap=r.lineJoin="round";for(let x of t){r.beginPath();for(let m=0;m<=x.L;m+=4)x.at(m,c),m===0?r.moveTo(a(c.x),l(c.z)):r.lineTo(a(c.x),l(c.z));x.closed&&r.closePath(),r.stroke()}};r.fillStyle="#000",r.fillRect(0,0,1024,1024),r.globalCompositeOperation="lighter",h((e+9)*2,"rgb(0,255,0)",3),h((e+1.5)*2,"rgb(255,0,0)",1.5),r.filter="none";let u=new li(i);return u.colorSpace=fi,u.flipY=!1,{tex:u,rect:new L(s.minX,s.minZ,s.size)}}var hm={morning:{elev:24,az:115,turb:3.5,ray:1.4,sun:16773336,sunI:3,hemiS:13625087,hemiG:7110490,hemiI:.62,fog:11060964,density:7e-5,exposure:.96},noon:{elev:62,az:170,turb:2.5,ray:1,sun:16777215,sunI:3.3,hemiS:13822975,hemiG:8030816,hemiI:.58,fog:10798310,density:65e-6,exposure:.85},golden:{elev:13,az:245,turb:5,ray:2,sun:16764810,sunI:3.1,hemiS:16769732,hemiG:8020032,hemiI:.6,fog:14729112,density:8e-5,exposure:.96},sunset:{elev:5,az:262,turb:7,ray:2.6,sun:16752736,sunI:2.8,hemiS:16761510,hemiG:6965818,hemiI:.65,fog:14916214,density:8e-5,exposure:1.08},night:{elev:30,az:200,sun:11059455,sunI:.9,hemiS:3824296,hemiG:1712960,hemiI:.9,fog:858168,density:12e-5,exposure:1.47,night:!0}};async function um(s,t,e){let n=hm[s.time]||hm.noon,i=new qn,r=s.z||17,o=new $o(s.lat,s.lon,r,s.innerN||12),a=new $o(s.lat,s.lon,s.outerZ||r-3,s.outerN||8),l=o.N*o.N,c=a.N*a.N,h=0,u=l+c+20,f=()=>e&&e(Math.min(1,++h/u)),d={base:s.snow?[200,205,215]:s.time==="sunset"||s.id==="giza"?[200,150,100]:[92,140,70]},[p,x,m,g]=await Promise.all([zu(o,f,d),zu(a,f,d),Gu(o,r-2,f),Gu(a,a.z-2,f)]),y=s.exag||1,M=s.loop,_=m(M.dx,M.dz),w=(E,H)=>{let it=o.minX<E&&E<o.minX+o.size&&o.minZ<H&&H<o.minZ+o.size?m(E,H):g(E,H);return(Math.max(it,-12)-_)*y},S=(E,H)=>(Math.max(g(E,H),-12)-_)*y,v=s.sea?(0-_)*y+.3:null,b=Yp({...s,branches:[]},w,v,o);b.lanes=Nr.map(E=>E===0?b.main:Zp(b.main,E));let P=k1(s,b),A=P.map(E=>({x:E.px,z:E.pz,y:E.y+.3,r:16})),R=new Jo(o,w,255);R.carve(b.lanes,A);let C=t.capabilities.getMaxAnisotropy(),U=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent),I=(E,H)=>{if(!U||E.width<=H)return E;let it=document.createElement("canvas");return it.width=it.height=H,it.getContext("2d").drawImage(E,0,0,H,H),it},O=Math.min(U?4:16,C),z=se(I(p,2048),{aniso:O}),G=se(I(x,1024),{aniso:O}),rt=s.time==="night"?1:1.06,V=!s.snow&&o.online!==!1&&!/[?&]photo/.test(location.search),nt=/[?&]near\b/.test(location.search)||!V&&!U&&!/[?&]nonear/.test(location.search),K=o.online!==!1&&nt?new Mc(t,o):null,Ct=cm(o,[b.main],xn+4.2),Vt={giza:1,monument:1,galapagos:.35}[s.id]||0,Z=s.id==="monument"?14260844:14859652,dt=R.mesh(Xu(z,{snow:s.snow,sat:rt,near:K,paint:V,mask:Ct,dry:Vt,sand:Z,waterY:v}),{skirt:5});i.add(dt);let Pt=new Jo(a,S,160);{let E=Pt.n,H=Pt.step;for(let it=0;it<E;it++)for(let et=0;et<E;et++){let ut=a.minX+et*H,vt=a.minZ+it*H,j=H*1.5,tt=ut>o.minX+j&&ut<o.minX+o.size-j&&vt>o.minZ+j&&vt<o.minZ+o.size-j;Pt.h[it*E+et]+=tt?-80:-3}}let Wt=Pt.mesh(Xu(G,{snow:s.snow,sat:rt,paint:V,dry:Vt,sand:Z}));Wt.receiveShadow=!1,i.add(Wt);let pt=null;v!==null&&(pt=Wp(v,a.size,a.minX+a.size/2,a.minZ+a.size/2,new L(0,1,0)),i.add(pt));let kt=(E,H)=>R.heightAt(E,H);i.add($p(b.main,kt,{lanes:Nr}));let be=new L,at=Wi.degToRad(90-n.elev),lt=Wi.degToRad(n.az);be.setFromSphericalCoords(1,at,lt);let Jt=null,Q=null,mt=null,gt=n.fog;if(n.night)i.background=O1(),Q=rm(i),mt=om(i,{x:0,z:0});else{Jt=Zu(s.time,be),i.add(Jt);let E=Jt.userData.palette;gt=new Mt(E.horizon).lerp(new Mt(E.haze),.25).getHex()}i.fog=new ho(gt,n.night?n.density:n.density*2.1),pt&&pt.material.uniforms.uSun.value.copy(be);let Ut=new Ds(n.hemiS,n.hemiG,n.night?n.hemiI:n.hemiI*1.55);i.add(Ut);let ht=new wi(n.sun,n.sunI);ht.position.copy(be).multiplyScalar(300),ht.castShadow=!0;let qt=2048;ht.shadow.mapSize.set(qt,qt);let Lt=ht.shadow.camera;Lt.left=-75,Lt.right=75,Lt.top=75,Lt.bottom=-75,Lt.near=10,Lt.far=900,ht.shadow.bias=-4e-4,ht.shadow.normalBias=.06,i.add(ht,ht.target);let te=new Ir(t),pe=new qn;if(Jt){let E=Zu(s.time,be);E.scale.setScalar(100),pe.add(E)}else pe.background=new Mt(1714773);let Se=te.fromScene(pe,.04).texture;i.environment=Se,i.environmentIntensity=n.night?.5:.32,te.dispose();let B=o.online!==!1?Bp(p):null,$e=b.lanes,ue=B1($e),Ae=P.map(E=>({x:E.px,z:E.pz,r:45})),St=[];if((s.props||[]).includes("pyramids"))for(let E of Op){let H=o.world(E.lat,E.lon),it=em(E.base,E.h*y),et=Math.min(kt(H.x,H.z),kt(H.x+E.base/3,H.z),kt(H.x-E.base/3,H.z));it.position.set(H.x,et-2,H.z),i.add(it),Ae.push({x:H.x,z:H.z,r:E.base*.8}),St.push(it)}let We=tm(i,{kind:s.trees.kind,count:t.userData?.quality==="low"?Math.round(s.trees.count*.6):s.trees.count,grid:B,area:o,heightAt:kt,nearTrack:ue,waterY:v,seed:s.loop.seed,dark:s.trees.dark,avoid:Ae}),jt=s.snow?null:s.id==="giza"||s.id==="monument"?"rock":s.id==="galapagos"?"dry":"grass";jt&&am(i,{paths:$e,area:o,grid:B,heightAt:kt,nearTrack:ue,waterY:v,kind:jt,avoid:Ae,count:t.userData?.quality==="low"?1800:3600,seed:s.loop.seed+11});let ee=Ee(s.loop.seed+3);for(let E of P)for(let H=0;H<3;H++){let it=im(s.loop.seed*10+H+E.idx*3),et=1,ut=(H-1)*26+(ee()-.5)*6,vt=42+ee()*18,j=E.px+E.tx*ut+E.tz*vt*et,tt=E.pz+E.tz*ut-E.tx*vt*et;ue(j,tt)<22||(it.position.set(j,kt(j,tt)-.2,tt),it.rotation.y=Math.atan2(-E.tz,E.tx)+(ee()-.5)*.5,it.traverse(_t=>{_t.isMesh&&(_t.castShadow=!0)}),i.add(it))}let D=n.night?null:sm(i,{x:0,z:0},22,s.loop.seed,s.time==="sunset"?16765888:16777215);return{scene:i,inner:o,outer:a,terrain:R,net:b,stations:P,waterY:v,water:pt,sky:Jt,stars:Q,aurora:mt,sun:ht,hemi:Ut,T:n,groundAt:kt,nearTrack:ue,sunDir:be,innerCanvas:p,near:K,trees:We,clouds:D,props:St,online:o.online,update(E,H,it){pt&&(pt.material.uniforms.uTime.value=H),dt.material.userData.uTime.value=H,mt&&(mt.userData.mat.uniforms.uTime.value=H),it&&(ht.position.copy(it).addScaledVector(be,300),ht.target.position.copy(it),Q&&Q.position.copy(it)),D&&D.children.forEach((et,ut)=>{et.position.x+=E*(4+ut%3)})},dispose(){K&&K.dispose(),i.traverse(E=>{E.geometry&&E.geometry.dispose(),E.material&&(Array.isArray(E.material)?E.material:[E.material]).forEach(it=>{it.map&&it.map!==z&&it.map.dispose?.(),it.dispose()})}),z.dispose(),G.dispose(),Se.dispose()}}}function O1(){let s=document.createElement("canvas");s.width=4,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#03061a"),e.addColorStop(.55,"#0b1640"),e.addColorStop(1,"#1b2c66"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new li(s);return n.colorSpace=Xe,n}function k1(s,t){let e=t.main,n=s.stations,i=[],r=o=>t.branches.some(a=>{let l=a.sA-120,c=a.sB+120;return o>l&&o<c||o+e.L>l&&o+e.L<c});for(let o=0;o<n;o++){let a=e.L*(o+.15)/n,l=null,c=1e9;for(let u=-.3;u<=.3;u+=.01){let f=e.wrap(a+u*e.L/n);if(r(f))continue;let d=e.curvature(f,30)+e.curvature(f+25,30)+e.curvature(f-25,30),p=Math.abs(e.at(f+25).y-e.at(f-25).y)/50,x=d*400+p*20+Math.abs(u)*.4;x<c&&(c=x,l=f)}l===null&&(l=e.wrap(a));let h=e.at(l);i.push({idx:o,s:l,x:h.x,y:h.y,z:h.z,tx:h.tx,tz:h.tz,lx:h.x+h.tz*xn,lz:h.z-h.tx*xn,px:h.x+h.tz*(9+xn),pz:h.z-h.tx*(9+xn)})}return i}function B1(s){let e=new Map,n=(i,r)=>i*92821+r;for(let i of s)for(let r=0;r<i.n;r+=2){let o=n(Math.floor(i.x[r]/40),Math.floor(i.z[r]/40)),a=e.get(o);a||e.set(o,a=[]),a.push(i.x[r],i.z[r])}return(i,r)=>{let o=Math.floor(i/40),a=Math.floor(r/40),l=1e9;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=e.get(n(o+h,a+c));if(u)for(let f=0;f<u.length;f+=2){let d=(u[f]-i)**2+(u[f+1]-r)**2;d<l&&(l=d)}}return Math.sqrt(l)}}var le=(s,t=32,e=24)=>new ie(Math.max(s,.001),Math.max(t,16),Math.max(e,12)),fm=new Map;function re(s,{rough:t=.42,metal:e=0,emissive:n=0}={}){let i=`${s}|${t}|${e}|${n}`,r=fm.get(i);if(!r){let o=new Mt(s),a=t>.55,l=o.r*.3+o.g*.59+o.b*.11;a&&l>.8&&o.multiplyScalar(.86),r=Gs({color:o,roughness:a?Math.min(.85,t):t,metalness:e,emissive:n?o:0,emissiveIntensity:n,sheen:a?.5:0,sheenRoughness:.5,sheenColor:o.clone().lerp(new Mt(16777215),.25),clearcoat:a?0:.5,clearcoatRoughness:.3}),Vs(r,a?.24:.16,16774374),fm.set(i,r)}return r}var dm={},Tt=(s,t)=>dm[s]||(dm[s]=t());function fs(s,t,e,n,i=1){let r=new ct;r.position.set(t,e+.02,n-.02),r.scale.setScalar(i);let o=(l,c,h,u,f,d,p,x)=>{let m=N(Tt(l,()=>le(c)),re(h,u),{cast:!1});return m.position.set(f,d,p),x&&m.scale.set(1,1,x),r.add(m),m},a=o("sclera",.175,16777215,{rough:.2},0,0,0,.7);return a.scale.y=1.1,o("iris",.12,3809814,{rough:.15},0,-.012,.072,.5),o("pupil",.07,459786,{rough:.1},0,-.012,.1,.5),o("eyehl",.042,16777215,{emissive:1.2},.045,.045,.135,.6),o("eyehl2",.02,16777215,{emissive:1.2},-.04,-.055,.135,.6),s.add(r),r}var _n={white:16447216,cream:15981752,brown:11565650,grey:12172486,pink:16762588,choc:8014643};function qs({fur:s=_n.white,inner:t=16752575,hat:e=null,scarf:n=null,size:i=1,seed:r=1}={}){let o=Ee(r),a=new ct,l=new ct;a.add(l);let c=re(s,{rough:.75}),h=re(16777215,{rough:.8}),u=re(t,{rough:.6}),f=N(Tt("torso",()=>le(.75)),c);f.scale.set(1,1.1,.95),f.position.y=1,l.add(f);let d=N(Tt("belly",()=>le(.55)),h);d.scale.set(1,1.05,.7),d.position.set(0,.95,.38),l.add(d);let p=new ct;p.position.y=2,l.add(p);let x=N(Tt("head",()=>le(.7,24,18)),c);x.scale.set(1.05,.95,.95),p.add(x);for(let S of[-1,1]){let v=N(Tt("cheek",()=>le(.28)),h);v.position.set(.22*S,-.18,.5),p.add(v);let b=N(Tt("blush",()=>le(.12,10,8)),re(16748465,{rough:.9}),{cast:!1});b.scale.set(1,.6,.3),b.position.set(.43*S,-.08,.5),p.add(b)}let m=[fs(p,-.25,.1,.57),fs(p,.25,.1,.57)],g=N(Tt("nose",()=>le(.09,10,8)),re(16740250,{rough:.4}),{cast:!1});g.position.set(0,-.08,.7),p.add(g);let y=[];for(let S of[-1,1]){let v=new ct;v.position.set(.26*S,.5,-.05),v.rotation.z=-.18*S;let b=N(Tt("ear",()=>new nn(.17,.95,6,12)),c);b.position.y=.62,b.scale.set(1,1,.6),v.add(b);let P=N(Tt("earin",()=>new nn(.1,.75,4,10)),u,{cast:!1});P.position.set(0,.62,.07),P.scale.set(1,1,.4),v.add(P),p.add(v),y.push(v)}o()<.3&&(y[0].userData.flop=!0);let M=[];for(let S of[-1,1]){let v=new ct;v.position.set(.62*S,1.35,.1);let b=N(Tt("arm",()=>new nn(.14,.42,4,8)),c);b.position.y=-.3,v.add(b),v.rotation.z=.35*S,l.add(v),M.push(v)}let _=[];for(let S of[-1,1]){let v=N(Tt("foot",()=>le(.3)),c);v.scale.set(.9,.5,1.4),v.position.set(.32*S,.14,.22),l.add(v),_.push(v)}let w=N(Tt("tail",()=>le(.27,12,10)),h);if(w.position.set(0,.7,-.72),l.add(w),e==="engineer"){let S=z1("#2e5fb7","#ffffff",8,!0),v=N(Tt("cap",()=>new bt(.62,.66,.42,20)),new Dt({map:S,roughness:.8}));v.position.set(0,.62,0),p.add(v);let b=N(Tt("captop",()=>le(.62,20,8)),new Dt({map:S,roughness:.8}));b.scale.set(1,.35,1),b.position.set(0,.83,0),p.add(b);let P=N(Tt("brim",()=>new bt(.42,.42,.06,16,1,!1,-Math.PI/2,Math.PI)),re(1916800));P.position.set(0,.45,.52),P.scale.set(1.3,1,1),p.add(P),y.forEach(A=>A.position.y=.62)}else if(e==="flower"){let S=H1(16740264);S.position.set(.35,.55,.15),p.add(S)}else if(e==="bow"){let S=new ct;for(let v of[-1,1]){let b=N(Tt("bow",()=>new Te(.22,.4,10)),re(16732043));b.rotation.z=Math.PI/2*v,b.position.x=.2*v,S.add(b)}S.position.set(0,.62,.15),p.add(S)}if(n){let S=N(Tt("scarf",()=>new Ne(.5,.14,8,20)),re(n,{rough:.9}));S.rotation.x=Math.PI/2,S.position.y=1.55,l.add(S)}return a.scale.setScalar(i),a.userData.rig={kind:"bunny",body:l,head:p,ears:y,arms:M,eyes:m,feet:_,t:o()*10,blink:2+o()*3,mood:"idle",moodT:0},Dn(a,[],.45,{byColor:!0}),a}function H1(s){let t=new ct;for(let n=0;n<5;n++){let i=N(Tt("petal",()=>le(.12,8,6)),re(s,{rough:.7}),{cast:!1}),r=n/5*Math.PI*2;i.position.set(Math.cos(r)*.13,Math.sin(r)*.13,0),i.scale.set(1,1,.5),t.add(i)}let e=N(Tt("fcenter",()=>le(.09,8,6)),re(16765503),{cast:!1});return t.add(e),t}function z1(s,t,e,n=!1){let i=$t(128),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle=o%2?t:s,n?r.fillRect(o*128/e,0,128/e+1,128):r.fillRect(0,o*128/e,128,128/e+1);return se(i)}var ju={};function pm(s,t){let e=s+t;if(ju[e])return ju[e];let n=$t(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=7,i.lineJoin="round";let r=30;for(let o=-1;o<7;o++)for(let a=-1;a<6;a++){let l=a*r*1.75+(o%2?r*.87:0),c=o*r*1.5;i.beginPath();for(let h=0;h<6;h++){let u=Math.PI/3*h+Math.PI/6,f=l+Math.cos(u)*r,d=c+Math.sin(u)*r;h?i.lineTo(f,d):i.moveTo(f,d)}i.closePath(),i.stroke(),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(l-6,c-6,r*.45,0,7),i.fill()}return ju[e]=se(n)}var Ju=[["#3f9b4f","#23602f"],["#2fa39a","#166159"],["#8a6bd1","#4f3a8f"],["#d88b2e","#8a5414"],["#e0577b","#8d2643"]];function G1({skin:s=9426027,shell:t=Ju[0],size:e=1,seed:n=1,hat:i=null}={}){let r=Ee(n),o=new ct,a=new ct;o.add(a);let l=re(s,{rough:.6}),c=re(16048794,{rough:.7}),h=N(Tt("ttorso",()=>le(.7)),c);h.scale.set(1,1.12,.8),h.position.y=1,a.add(h);let u=new Dt({map:pm(t[0],t[1]),roughness:.4}),f=N(Tt("tshell",()=>new ie(.85,24,14,0,Math.PI*2,0,Math.PI/2)),u);f.rotation.x=-Math.PI/2,f.scale.set(1.05,.75,1.2),f.position.set(0,1.05,-.12),a.add(f);let d=N(Tt("trim",()=>new Ne(.86,.09,8,28)),re(t[1]==="#23602f"?2783802:4473924,{rough:.5}));d.material=new Dt({color:new Mt(t[1]),roughness:.5}),d.scale.set(1.05,1.2,1),d.position.set(0,1.05,-.12),a.add(d);let p=new ct;p.position.y=2,a.add(p);let x=N(Tt("thead",()=>le(.6,22,16)),l);x.scale.set(1.1,.95,1),p.add(x);let m=[fs(p,-.24,.1,.48,1.15),fs(p,.24,.1,.48,1.15)],g=N(Tt("smile",()=>new Ne(.16,.035,6,14,Math.PI)),re(2767386),{cast:!1});g.rotation.z=Math.PI,g.position.set(0,-.16,.55),p.add(g);for(let _ of[-1,1]){let w=N(Tt("blush",()=>le(.12,10,8)),re(16748465,{rough:.9}),{cast:!1});w.scale.set(1,.6,.3),w.position.set(.38*_,-.08,.45),p.add(w)}let y=[];for(let _ of[-1,1]){let w=new ct;w.position.set(.66*_,1.35,.15);let S=N(Tt("tarm",()=>new nn(.15,.4,4,8)),l);S.position.y=-.28,w.add(S),w.rotation.z=.4*_,a.add(w),y.push(w)}let M=[];for(let _ of[-1,1]){let w=N(Tt("tfoot",()=>le(.3)),l);w.scale.set(1,.55,1.25),w.position.set(.33*_,.15,.2),a.add(w),M.push(w)}if(i==="bow"){let _=new ct;for(let w of[-1,1]){let S=N(Tt("bow",()=>new Te(.22,.4,10)),re(16732043));S.rotation.z=Math.PI/2*w,S.position.x=.2*w,_.add(S)}_.position.set(0,.55,.1),p.add(_)}else if(i==="sun"){let _=N(Tt("sunbrim",()=>new bt(.95,.95,.06,20)),re(15913850,{rough:.9}));_.position.y=.45,p.add(_);let w=N(Tt("suncrown",()=>new bt(.45,.55,.4,16)),re(15913850,{rough:.9}));w.position.y=.65,p.add(w);let S=N(Tt("sunband",()=>new bt(.56,.56,.12,16)),re(16740193));S.position.y=.5,p.add(S)}return o.scale.setScalar(e),o.userData.rig={kind:"turtle",body:a,head:p,ears:[],arms:y,eyes:m,feet:M,t:r()*10,blink:2+r()*3,mood:"idle",moodT:0},Dn(o,[],.45,{byColor:!0}),o}function V1({size:s=1,seed:t=1,hat:e=null,scarf:n=null}={}){let i=Ee(t),r=new ct,o=new ct;r.add(o);let a=re(16764762,{rough:.65}),l=re(14254635,{rough:.7}),c=re(16773324,{rough:.7}),h=re(7029798,{rough:.6}),u=re(12083231,{rough:.8}),f=N(Tt("gtorso",()=>le(.62)),a);f.scale.set(1,1.15,.88),f.position.y=1,o.add(f);let d=N(Tt("gbelly",()=>le(.42)),c);d.scale.set(1,1.2,.5),d.position.set(0,.95,.38),o.add(d);let p=new ct;p.position.set(0,1.45,.05),p.rotation.x=.12,o.add(p);let x=N(Tt("gneck",()=>new nn(.25,1.35,6,14)),a);x.position.y=.75,p.add(x);for(let R=0;R<6;R++){let C=N(Tt("gmane",()=>le(.11,10,8)),u,{cast:!1});C.position.set(0,.25+R*.27,-.24),C.scale.set(.8,1.2,1),p.add(C)}let m=(R,C,U,I,O,z,G)=>{let rt=N(Tt("gspot",()=>le(.12,10,8)),l,{cast:!1});rt.position.set(C,U,I),rt.scale.set(G,G*(.8+i()*.4),.3),rt.lookAt(C+O,U,I+z),R.add(rt)};for(let R=0;R<12;R++){let C=R/12*Math.PI*2+i()*.4;if(Math.abs(Math.sin(C))>.92&&Math.cos(C)>0)continue;let U=.75+i()*.55,I=Math.sqrt(Math.max(0,1-Math.pow((U-1)/.72,2))),O=Math.sin(C)*.62*I*1,z=Math.cos(C)*.62*I*.88;z>.25&&Math.abs(O)<.32||m(o,O*1.01,U,z*1.01,O,z,.9+i()*.5)}for(let R=0;R<7;R++){let C=R/7*Math.PI*2+i(),U=.3+R*.2;m(p,Math.sin(C)*.25,U,Math.cos(C)*.25,Math.sin(C),Math.cos(C),.6+i()*.3)}let g=new ct;g.position.y=1.65,p.add(g);let y=N(Tt("ghead",()=>le(.5,22,16)),a);y.scale.set(1,.92,1.05),g.add(y);let M=N(Tt("gmuz",()=>le(.34,18,12)),c);M.scale.set(1.15,.8,.9),M.position.set(0,-.16,.36),g.add(M);for(let R of[-1,1]){let C=N(Tt("gnose",()=>le(.045,8,6)),h,{cast:!1});C.position.set(.1*R,-.08,.66),g.add(C)}let _=[fs(g,-.2,.12,.38,1.05),fs(g,.2,.12,.38,1.05)],w=N(Tt("smile",()=>new Ne(.16,.035,6,14,Math.PI)),re(5911576),{cast:!1});w.rotation.z=Math.PI,w.scale.setScalar(.8),w.position.set(0,-.26,.6),g.add(w);for(let R of[-1,1]){let C=N(Tt("blush",()=>le(.12,10,8)),re(16748465,{rough:.9}),{cast:!1});C.scale.set(1,.6,.3),C.position.set(.33*R,-.06,.37),g.add(C);let U=N(Tt("ghorn",()=>new bt(.06,.08,.38,8)),a,{cast:!1});U.position.set(.16*R,.52,-.05),U.rotation.z=-.15*R,g.add(U);let I=N(Tt("ghtip",()=>le(.1,10,8)),u,{cast:!1});I.position.set(.19*R,.72,-.05),g.add(I)}let S=[];for(let R of[-1,1]){let C=new ct;C.position.set(.42*R,.3,-.05);let U=N(Tt("gear",()=>le(.16,12,8)),a,{cast:!1});U.scale.set(1.5,.6,.8),U.position.x=.12*R,C.add(U);let I=N(Tt("gearin",()=>le(.1,10,8)),re(16757702,{rough:.8}),{cast:!1});I.scale.set(1.5,.5,.5),I.position.set(.14*R,0,.06),C.add(I),g.add(C),S.push(C)}let v=[];for(let R of[-1,1]){let C=new ct;C.position.set(.58*R,1.35,.12);let U=N(Tt("garm",()=>new nn(.13,.45,4,8)),a);U.position.y=-.3,C.add(U);let I=N(Tt("ghoof",()=>le(.15,10,8)),h,{cast:!1});I.position.y=-.62,I.scale.set(1,.7,1),C.add(I),C.rotation.z=.4*R,o.add(C),v.push(C)}let b=[];for(let R of[-1,1]){let C=N(Tt("gleg",()=>new nn(.15,.3,4,8)),a);C.position.set(.28*R,.38,.05),o.add(C);let U=N(Tt("gfoot",()=>le(.22)),h);U.scale.set(1,.6,1.2),U.position.set(.28*R,.12,.12),o.add(U),b.push(U)}let P=N(Tt("gtail",()=>new bt(.035,.05,.6,6)),a,{cast:!1});P.position.set(0,.9,-.62),P.rotation.x=.6,o.add(P);let A=N(Tt("gtuft",()=>le(.11,10,8)),u,{cast:!1});if(A.position.set(0,.66,-.8),o.add(A),e==="bow"){let R=new ct;for(let U of[-1,1]){let I=N(Tt("bow",()=>new Te(.22,.4,10)),re(16732043));I.rotation.z=Math.PI/2*U,I.position.x=.2*U,R.add(I)}let C=N(Tt("bowknot",()=>le(.09,10,8)),re(16732043));R.add(C),R.position.set(0,.55,.18),R.scale.setScalar(.8),g.add(R)}if(n){let R=N(Tt("gscarf",()=>new Ne(.3,.1,8,18)),re(n,{rough:.8}));R.rotation.x=Math.PI/2,R.position.y=.2,p.add(R)}return r.scale.setScalar(s),r.userData.rig={kind:"giraffe",body:o,head:g,ears:S,arms:v,eyes:_,feet:b,t:i()*10,blink:2+i()*3,mood:"idle",moodT:0},Dn(r,[],.45,{byColor:!0}),r}function Ys(s,t,e,n=1){let i=[_n.white,_n.cream,_n.brown,_n.grey,_n.pink,_n.choc],r=Math.floor(e/5),o=t==="mom"?"bow":t==="dad"?s==="turtle"?"sun":null:["flower",null][e%2];return s==="turtle"?G1({shell:Ju[(r+(t==="dad"?1:0))%Ju.length],seed:e,hat:o,size:n}):s==="giraffe"?V1({seed:e,size:n*(t==="mom"||t==="dad"?.95:1),hat:t==="mom"?"bow":null,scarf:t==="dad"?4164863:null}):qs({fur:i[(r+(t==="dad"?2:0))%i.length],seed:e,hat:o,scarf:t==="dad"?4164863:null,size:n})}function Pi(s,t){let e=s.userData.rig;if(!e)return;e.t+=t,e.moodT+=t;let n=e.t;e.blink-=t;let i=1;e.blink<.12&&(i=.15),e.blink<0&&(e.blink=2+Math.random()*3.5);for(let u of e.eyes)u.scale.y=i*(e.kind==="turtle"?1.15:1);let r=e.body,o=Math.sin(n*2.2)*.04,a=.35,l=.35,c=Math.sin(n*1.7)*.08;switch(r.position.y=0,r.rotation.z=0,r.scale.set(1,1,1),e.mood){case"wave":l=2.5+Math.sin(n*9)*.35,o=Math.sin(n*4)*.06;break;case"cheer":{let u=n*3.2%1,f=Math.sin(u*Math.PI);r.position.y=f*1.1;let d=u<.1?1-(.1-u)*2.5:1;r.scale.set(1/Math.sqrt(d),d,1/Math.sqrt(d)),a=2.6+f*.3,l=2.6+f*.3,c=f*.4;break}case"ride":o=Math.abs(Math.sin(n*6))*.08,r.rotation.z=Math.sin(n*1.3)*.05,a=.9+Math.sin(n*3)*.1,l=.9+Math.sin(n*3+1)*.1;break;case"drive":o=Math.abs(Math.sin(n*6))*.06,a=1.3,l=1.3+Math.sin(n*2)*.1;break;case"look":e.head.rotation.y=Math.sin(n*.8)*.6;break;default:break}e.mood!=="look"&&(e.head.rotation.y*=.9),r.position.y+=o,e.head.rotation.z=Math.sin(n*1.1)*.06;let h=Math.min(1,t*10);e.arms[0].rotation.z+=(-a-e.arms[0].rotation.z)*h,e.arms[1].rotation.z+=(l-e.arms[1].rotation.z)*h;for(let u=0;u<e.ears.length;u++){let f=e.ears[u],d=u?1:-1,p=f.userData.flop?-1.1*d:0;f.rotation.z=-.18*d+c*d+p,f.rotation.x=Math.sin(n*2.3+u)*.06}}function Ku(s){let t=new ct,e=new Dt({color:s,roughness:.18,metalness:0,emissive:s,emissiveIntensity:.12}),n=N(Tt("balloon",()=>le(.6,18,14)),e);n.scale.set(1,1.18,1),n.position.y=1.6,t.add(n);let i=N(Tt("knot",()=>new Te(.12,.2,8)),e,{cast:!1});i.position.y=.9,t.add(i);let r=new ss(new he().setFromPoints([new L(0,.85,0),new L(.05,.4,0),new L(0,0,0)]),new $n({color:16777215}));return t.add(r),t.userData.ball=n,t}function W1(s,t,e=1){let n=$t(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);let r=Ee(e);i.fillStyle=t;for(let o=0;o<9;o++){i.beginPath();let a=r()*256,l=r()*256,c=18+r()*30;for(let h=0;h<9;h++){let u=h/9*Math.PI*2,f=c*(.7+r()*.5);h?i.lineTo(a+Math.cos(u)*f,l+Math.sin(u)*f):i.moveTo(a+f,l)}i.fill()}return se(n)}function Ur(s,t,e,n,i,r=.22){let o=[];for(let a of e)for(let l of n){let c=new ct;c.position.set(a,i,l);let h=N(Tt("leg"+i+r,()=>new nn(r,i-r*2,4,8)),t);h.position.y=-i/2,c.add(h),s.add(c),o.push(c)}return o}function Fr(s,t=1){let e=new ct,n=new ct;e.add(n);let i=[],r=new ct,o=0,a="moo",l=(c,h,u,f=1)=>{fs(r,-c,h,u,f),fs(r,c,h,u,f)};if(s==="cow"||s==="goat"||s==="horse"||s==="deer"||s==="reindeer"||s==="camel"){let c={cow:{c:"#fbfbf7",s:"#2b2622",w:1.9,h:1.6,l:3,leg:1.5,neck:.4,hs:.75,snout:16757688,sound:"moo"},goat:{c:"#f1ece0",s:"#c9b89a",w:1.2,h:1.1,l:2,leg:1.2,neck:.5,hs:.55,snout:14272692,sound:"baa"},horse:{c:"#a8643a",s:"#8c4f2a",w:1.4,h:1.5,l:3,leg:2,neck:1,hs:.65,snout:7027232,sound:"neigh"},deer:{c:"#c98a4f",s:"#f6e6cf",w:1.1,h:1.2,l:2.4,leg:1.8,neck:.9,hs:.55,snout:3877408,sound:"boing"},reindeer:{c:"#9a7656",s:"#e9dccb",w:1.4,h:1.4,l:2.7,leg:1.8,neck:.8,hs:.6,snout:16726843,sound:"boing"},camel:{c:"#d9b27a",s:"#c99d62",w:1.5,h:1.5,l:3,leg:2.6,neck:1.6,hs:.6,snout:12094293,sound:"boing"}}[s];a=c.sound;let h=W1(c.c,s==="cow"?c.s:c.c,t),u=new Dt({map:h,roughness:.8}),f=re(s==="cow"?2827810:5913384,{rough:.8}),d=N(Gt(c.w,c.h,c.l,.5),u);if(d.position.y=c.leg+c.h/2-.2,n.add(d),i=Ur(n,s==="cow"?u:f,[-c.w*.32,c.w*.32],[-c.l*.32,c.l*.32],c.leg,.24),s==="camel"){let y=N(Tt("hump",()=>le(.8)),u);y.scale.set(1,.9,1.2),y.position.set(0,c.leg+c.h+.2,-.1),n.add(y)}let p=N(Tt("neck"+s,()=>new nn(.32,c.neck,4,8)),u);p.position.set(0,c.leg+c.h*.8+c.neck*.4,c.l*.42),p.rotation.x=.5,n.add(p),r.position.set(0,c.leg+c.h*.85+c.neck*.85,c.l*.5+c.neck*.3),n.add(r);let x=N(Gt(c.hs*1.3,c.hs*1.2,c.hs*1.7,c.hs*.45),u);r.add(x);let m=N(Gt(c.hs*1.15,c.hs*.7,c.hs*.6,c.hs*.25),re(c.snout,{rough:.6}));m.position.set(0,-c.hs*.25,c.hs*.85),r.add(m),l(c.hs*.42,c.hs*.2,c.hs*.7);for(let y of[-1,1]){let M=N(Tt("aear",()=>le(.22,10,8)),u);M.scale.set(1.4,.5,.8),M.position.set(c.hs*.8*y,c.hs*.35,-c.hs*.2),r.add(M)}if(s==="cow"||s==="goat"){for(let M of[-1,1]){let _=N(Tt("horn",()=>new Te(.12,.5,8)),re(15985362));_.position.set(.35*M*c.hs*1.4,c.hs*.7,-c.hs*.2),_.rotation.z=-.5*M,r.add(_)}let y=N(Tt("cowbell",()=>new bt(.15,.3,.4,10)),re(15909198,{metal:.8,rough:.3}));y.position.set(0,c.leg+c.h*.25,c.l*.5),n.add(y)}if(s==="deer"||s==="reindeer"){let y=re(15326404,{rough:.7});for(let M of[-1,1]){let _=new ct;_.position.set(.3*M,c.hs*.6,-.1),_.rotation.z=-.4*M;let w=N(Tt("ant",()=>new bt(.06,.09,1.3,6)),y);w.position.y=.6,_.add(w);for(let S=0;S<3;S++){let v=N(Tt("ant2",()=>new bt(.04,.06,.6,6)),y);v.position.set(0,.4+S*.35,.2),v.rotation.x=.9,_.add(v)}r.add(_)}}if(s==="horse"){let y=N(Gt(.25,.5,c.neck+.8,.12),f);y.position.set(0,c.leg+c.h+c.neck*.45,c.l*.38),y.rotation.x=.5,n.add(y)}let g=N(Tt("atail",()=>new nn(.1,.8,4,6)),f);g.position.set(0,c.leg+c.h*.6,-c.l/2-.1),g.rotation.x=-.4,n.add(g)}else if(s==="sheep"){a="baa";let c=re(16645367,{rough:1}),h=Ee(t);for(let d=0;d<14;d++){let p=N(Tt("wool",()=>le(.6,12,10)),c);p.position.set((h()-.5)*1.3,1.9+(h()-.5)*.7,(h()-.5)*2),n.add(p)}i=Ur(n,re(2762278),[-.45,.45],[-.7,.7],1.4,.16),r.position.set(0,2.3,1.35),n.add(r);let u=N(Tt("sheephead",()=>le(.5,16,12)),re(2762278,{rough:.7}));u.scale.set(.9,1,1.2),r.add(u);let f=N(Tt("wool",()=>le(.6,12,10)),c);f.scale.setScalar(.6),f.position.set(0,.45,-.05),r.add(f),l(.22,.12,.45)}else if(s==="turtle"||s==="tortoise"){a="boing";let c=s==="tortoise",h=re(c?10194802:8179594,{rough:.7}),u=new Dt({map:pm(c?"#7a6243":"#3fa86b",c?"#4a3a26":"#1f6b45"),roughness:.5}),f=c?1.5:1.1,d=N(Tt("dome",()=>new ie(1.3,24,14,0,Math.PI*2,0,Math.PI/2)),u);d.scale.set(f,f*(c?.95:.6),f*1.2),d.position.y=.6*f,n.add(d);let p=N(Tt("under",()=>new bt(1.3,1.2,.3,24)),re(15325082));p.scale.set(f,1,f*1.2),p.position.y=.55*f,n.add(p),i=Ur(n,h,[-.9*f,.9*f],[-.9*f,.9*f],.65*f,.28*f),r.position.set(0,1*f,1.7*f),n.add(r);let x=N(Tt("thd",()=>le(.5,16,12)),h);x.scale.set(1,.9,1.2),x.scale.multiplyScalar(f),r.add(x),l(.22*f,.15*f,.45*f,f)}else if(s==="crab"){a="boing";let c=re(16734780,{rough:.45}),h=N(Tt("crab",()=>le(1)),c);h.scale.set(1.3,.55,.9),h.position.y=1,n.add(h),i=Ur(n,c,[-.9,.9],[-.4,0,.4],.9,.11),i.forEach((u,f)=>u.rotation.z=f<3?.9:-.9);for(let u of[-1,1]){let f=N(Tt("claw",()=>le(.45,12,10)),c);f.scale.set(1,.7,1.3),f.position.set(1.4*u,1.3,.8),n.add(f);let d=N(Tt("stalk",()=>new bt(.06,.06,.6,6)),c);d.position.set(.3*u,1.7,.45),n.add(d)}r.position.set(0,2,.45),n.add(r),l(.3,0,0,1.2)}else if(s==="gator"){a="boing";let c=re(5212730,{rough:.75}),h=re(14279584,{rough:.8}),u=N(Gt(1.7,.9,3.6,.42),c);u.position.y=.85,n.add(u);let f=N(Gt(1.5,.3,3.3,.14),h);f.position.y=.5,n.add(f);for(let g=0;g<6;g++){let y=N(Tt("gbump",()=>le(.2,8,6)),c);y.position.set(g%2?.35:-.35,1.32,1.3-g*.5),n.add(y)}let d=N(Tt("gtail",()=>new Te(.5,3.2,10)),c);d.rotation.x=-Math.PI/2,d.position.set(0,.8,-3.2),n.add(d),i=Ur(n,c,[-.95,.95],[-1.1,1.1],.55,.22),r.position.set(0,1,1.9),n.add(r);let p=N(Gt(1.2,.7,1,.3),c);p.position.set(0,.1,.3),r.add(p);let x=N(Gt(.95,.42,1.5,.2),c);x.position.set(0,-.08,1.35),r.add(x);let m=N(Gt(.98,.06,1.45,.03),re(16777215,{rough:.4}));m.position.set(0,-.2,1.36),r.add(m);for(let g of[-1,1]){let y=N(Tt("geyeb",()=>le(.26,12,10)),c);y.position.set(g*.35,.48,.25),r.add(y)}l(.35,.58,.4,.9)}else if(s==="flamingo"){a="boing";let c=re(16748472,{rough:.6}),h=re(16740252,{rough:.6}),u=N(Tt("fbody",()=>le(.9,16,12)),c);u.scale.set(.85,.75,1.3),u.position.y=3.2,n.add(u);let f=N(Tt("fwing",()=>le(.6,12,10)),re(16736147,{rough:.6}));f.scale.set(1.45,.7,1.6),f.position.set(0,3.35,-.25),n.add(f),i=Ur(n,h,[-.25,.25],[0],2.7,.07);let d=new ct;d.position.set(0,3.5,.8),n.add(d);for(let g=0;g<7;g++){let y=g/6,M=N(Tt("fneck",()=>le(.18,10,8)),c);M.position.set(0,y*2,Math.sin(y*Math.PI*1.1)*.55),d.add(M)}r.position.set(0,5.6,.95),n.add(r);let p=N(Tt("fhead",()=>le(.34,14,10)),c);r.add(p);let x=N(Tt("fbeak",()=>new Te(.16,.7,10)),re(16773600,{rough:.5}));x.rotation.x=Math.PI/2+.7,x.position.set(0,-.2,.45),r.add(x);let m=N(Tt("ftip",()=>new Te(.1,.3,8)),re(1774896));m.rotation.x=Math.PI/2+.7,m.position.set(0,-.42,.68),r.add(m),l(.2,.08,.22,.7)}return e.userData.rig={kind:s,body:n,head:r,legs:i,t:Ee(t)()*10,sound:a,mood:"idle"},Dn(e,[],.45,{byColor:!0}),e}function ta(s,t,e){let n=s.userData.rig;n.t+=t;let i=n.t,r=e?7:0;n.legs.forEach((o,a)=>{let l=a%2?0:Math.PI;n.kind==="crab"?o.rotation.x=Math.sin(i*14+l)*(e?.4:.05):o.rotation.x=Math.sin(i*r+l+(a>1?Math.PI:0))*(e?.5:0)}),n.head.rotation.x=Math.sin(i*1.5)*.1+(n.mood==="look"?-.2:0),n.head.rotation.y=n.mood==="look"?Math.sin(i*2)*.3:Math.sin(i*.5)*.2,n.body.position.y=e?Math.abs(Math.sin(i*r))*.15:0}function mm(){let s=$t(128),t=s.getContext("2d");t.fillStyle="#fff",t.beginPath(),t.arc(64,60,54,0,7),t.fill(),t.beginPath(),t.moveTo(50,105),t.lineTo(64,126),t.lineTo(78,105),t.fill(),t.fillStyle="#ff4d5e",t.font="bold 90px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("!",64,64);let e=new dn(new sn({map:se(s),depthTest:!1}));return e.scale.set(3.6,3.6,1),e.renderOrder=10,e}var qi={red:15087942,blue:3108836,green:2076251,yellow:16761370,pink:16736168,purple:9133302,orange:16743196,teal:1357990,black:2500142,gold:13934615},X1={red:16765503,blue:16765503,green:16765503,yellow:15087942,pink:16777215,purple:16765503,orange:3108836,teal:16765503,black:13934615,gold:2500142},Qu={},Be=(s,t)=>Qu[s]||(Qu[s]=t());function q1(s){let t=$t(256),e=t.getContext("2d");e.fillStyle="#222",e.fillRect(0,0,256,256),e.fillStyle=s,e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.fillStyle="#222",e.beginPath(),e.arc(128,128,96,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=16,e.lineCap="round";for(let n=0;n<10;n++){let i=n/10*Math.PI*2;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(i)*100,128+Math.sin(i)*100),e.stroke()}return e.fillStyle="#e8e8e8",e.beginPath(),e.arc(128,128,26,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(128,128,14,0,7),e.fill(),se(t)}function Y1(){let s=$t(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#4a4e5e",t.beginPath(),t.arc(128,128,120,0,7),t.fill();for(let e of[84,172])t.fillStyle="#fff",t.beginPath(),t.ellipse(e,104,26,32,0,0,7),t.fill(),t.fillStyle="#1b1420",t.beginPath(),t.ellipse(e+4,110,15,19,0,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(e+9,102,6,0,7),t.fill();t.fillStyle="rgba(255,120,150,0.55)";for(let e of[56,200])t.beginPath(),t.ellipse(e,160,20,12,0,0,7),t.fill();return t.strokeStyle="#1b1420",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.arc(128,150,40,.2*Math.PI,.8*Math.PI),t.stroke(),se(s)}function $1(){let s=$t(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#555a6b",t.beginPath(),t.arc(128,128,118,0,7),t.fill(),t.fillStyle="#c9ccd6";for(let e=0;e<16;e++){let n=e/16*Math.PI*2;t.beginPath(),t.arc(128+Math.cos(n)*100,128+Math.sin(n)*100,6,0,7),t.fill()}return t.fillStyle="#ffd23f",t.beginPath(),t.arc(128,128,30,0,7),t.fill(),se(s)}function Z1(s){let t=$t(256),e=t.getContext("2d"),n="#"+new Mt(s).getHexString();for(let i=0;i<8;i++)e.fillStyle=i%2?"#ffffff":n,e.fillRect(i*256/8,0,33,256);return se(t)}function Ac(s,t,e,n=.4){let i=Be(`axle${s}_${t}_${n}`,()=>{let o=p=>{let x=new bt(s,s,n,28),m=x.attributes.uv,g=58;for(let y=0;y<g;y++)m.setXY(y,.5,.5);return x.rotateZ(Math.PI/2),x.translate(p*t,0,0),x},a=o(-1),l=o(1),c=new he;for(let p of["position","normal","uv"]){let x=a.attributes[p],m=l.attributes[p],g=new Float32Array(x.array.length+m.array.length);g.set(x.array,0),g.set(m.array,x.array.length),c.setAttribute(p,new xe(g,x.itemSize))}let h=a.index.array,u=l.index.array,f=a.attributes.position.count,d=new Uint32Array(h.length+u.length);d.set(h,0);for(let p=0;p<u.length;p++)d[h.length+p]=u[p]+f;return c.setIndex(new xe(d,1)),c}),r=new Ot(i,e);return r.userData.noShadow=!0,r}function ea(){return{engine:"red",cars:"blue",chimney:"classic",count:2,face:!0,steam:"white",driver:"white"}}var ds=class{constructor(t=ea()){this.look={...ea(),...t},this.vehicles=[],this.wheels=[],this.rods=[],this.seats=[],this.group=new ct,this.build()}build(){let t=this.look,e=qi[t.engine]??qi.red,n=X1[t.engine]??16765503,i=qi[t.cars]??qi.blue,r=Gs({color:e,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18}),o=new Dt({color:n,roughness:.4,metalness:.05}),a=new Dt({color:15909198,roughness:.22,metalness:.9}),l=new Dt({color:2829622,roughness:.55,metalness:.3}),c=new Dt({color:1842466,roughness:.5,metalness:.4}),h=new Dt({color:10133674,roughness:.3,metalness:.9}),u=new Dt({map:q1("#"+new Mt(n===2500142?15087942:e).getHexString()),roughness:.4}),f=Gs({color:i,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18});this.mats={paint:r,carPaint:f};let d=new ct,p=N(Gt(3.4,.7,12.6,.2),l);p.position.set(0,1.55,0),d.add(p);let x=N(Gt(4.3,.26,9.4,.1),o);x.position.set(0,2.05,.9),d.add(x);let m=N(Be("boiler",()=>new bt(1.65,1.65,7,32).rotateX(Math.PI/2)),r);m.position.set(0,3.75,1.8),d.add(m);for(let at of[-.6,1.8,4.2]){let lt=N(Be("band",()=>new bt(1.7,1.7,.22,32).rotateX(Math.PI/2)),a);lt.position.set(0,3.75,at),d.add(lt)}let g=N(Be("smokebox",()=>new bt(1.72,1.72,1.3,32).rotateX(Math.PI/2)),c);g.position.set(0,3.75,5.75),d.add(g);let y=new Ot(Be("front",()=>new Tn(1.72,32)),new Dt({map:t.face?Y1():$1(),roughness:.5}));y.position.set(0,3.75,6.41),d.add(y);let M=new ct;M.position.set(0,5.2,5.4);let _=2;if(t.chimney==="funnel"){let at=N(Be("funnel",()=>new bt(1.15,.5,1.9,20)),c);at.position.y=.95,M.add(at);let lt=N(Be("frim",()=>new Ne(1.15,.12,8,24).rotateX(Math.PI/2)),a);lt.position.y=1.9,M.add(lt),_=2}else if(t.chimney==="tall"){let at=N(Be("tall",()=>new bt(.5,.6,3,18)),c);at.position.y=1.5,M.add(at);let lt=N(Be("tcap",()=>new bt(.75,.55,.4,18)),a);lt.position.y=3.1,M.add(lt),_=3.3}else{let at=N(Be("classic",()=>new bt(.62,.72,1.7,18)),c);at.position.y=.85,M.add(at);let lt=N(Be("ccap",()=>new bt(.92,.65,.42,18)),t.chimney==="gold"?a:c);lt.position.y=1.85,M.add(lt);let Jt=N(Be("crim",()=>new Ne(.9,.09,8,24).rotateX(Math.PI/2)),a);if(Jt.position.y=2.05,M.add(Jt),_=2.1,t.chimney==="star"){let Q=N(j1(),a);Q.position.y=3,Q.userData.spin=!0,M.add(Q),this.star=Q}}d.add(M),this.chimneyTip=new Ie,this.chimneyTip.position.set(0,5.2+_,5.4),d.add(this.chimneyTip);let w=N(Be("dome",()=>new ie(.85,20,12,0,Math.PI*2,0,Math.PI/2)),a);w.position.set(0,5.25,2.3),w.scale.set(1,1.1,1.2),d.add(w);let S=N(Be("sand",()=>new ie(.6,16,10,0,Math.PI*2,0,Math.PI/2)),r);S.position.set(0,5.3,.4),d.add(S);let v=N(Be("whistle",()=>new bt(.16,.22,.9,10)),a);v.position.set(0,5.6,-.9),d.add(v),this.whistleTip=new Ie,this.whistleTip.position.set(0,6.2,-.9),d.add(this.whistleTip);let b=N(Be("lamp",()=>new bt(.42,.42,.6,16).rotateX(Math.PI/2)),a);b.position.set(0,5.55,6),d.add(b);let P=new Ot(Be("lens",()=>new Tn(.34,16)),new Dt({color:16774064,emissive:16773280,emissiveIntensity:2.2}));P.position.set(0,5.55,6.31),d.add(P),this.lamp=P;let A=N(Gt(4,.7,.45,.1),o);A.position.set(0,1.65,6.45),d.add(A);for(let at of[-1,1]){let lt=N(Be("buffer",()=>new bt(.22,.22,.5,10).rotateX(Math.PI/2)),l);lt.position.set(1.4*at,1.65,6.85),d.add(lt)}let R=N(Be("cow",()=>{let at=new Zn;at.moveTo(-1.9,0),at.lineTo(1.9,0),at.lineTo(1.2,1.1),at.lineTo(-1.2,1.1),at.closePath();let lt=new ci(at,{depth:1.3,bevelEnabled:!1});return lt.rotateX(-Math.PI/2),lt.translate(0,0,0),lt}),o);R.position.set(0,.35,7.9),R.rotation.x=-.15,R.scale.set(1,1,1),d.add(R);for(let at of[-1,1]){let lt=N(Be("cyl",()=>new bt(.55,.55,1.8,16).rotateX(Math.PI/2)),r);lt.position.set(1.95*at,1.75,4.6),d.add(lt)}let C=-6,U=-2.2,I=new ct,O=r,z=N(Gt(4.1,1.7,U-C,.25),O);z.position.set(0,2.95,(C+U)/2),I.add(z);let G=N(Gt(4.1,3.2,.35,.12),O);G.position.set(0,4.6,U),I.add(G);for(let at of[-1,1]){let lt=new Ot(Be("cabwin",()=>new Tn(.5,18)),new Dt({color:12576511,roughness:.05,metalness:.3}));lt.position.set(1.05*at,5,U+.19),I.add(lt)}for(let at of[-1.85,1.85])for(let lt of[C+.25,U-.2]){let Jt=N(Be("post",()=>new bt(.15,.15,3,8)),o);Jt.position.set(at,5.2,lt),I.add(Jt)}let rt=N(Gt(4.7,.45,U-C+1.2,.2),o);rt.position.set(0,6.8,(C+U)/2),I.add(rt),d.add(I);let V=qs({fur:_n[t.driver]??_n.white,hat:"engineer",seed:3,size:1});V.position.set(0,2.3,-4),V.userData.rig.mood="drive",d.add(V),this.driver=V;let nt=[-.9,2];for(let at of nt){let lt=Ac(1.3,1.72,u);lt.position.set(0,1.3,at),d.add(lt),this.wheels.push({m:lt,r:1.3})}for(let at of[4.6,-4.6]){let lt=Ac(.75,1.7,u,.35);lt.position.set(0,.75,at),d.add(lt),this.wheels.push({m:lt,r:.75})}for(let at of[-1,1]){let lt=N(Be("rod",()=>new Le(.2,.32,3.4)),new Dt({color:14278117,metalness:.9,roughness:.25}));lt.position.set(2*at,1.3,.55),d.add(lt),this.rods.push({m:lt,phase:at>0?0:Math.PI/2,cy:1.3,cz:.55})}d.userData.len=14.5,this.loco=d,this.vehicles.push(d),this.group.add(d);let K=new ct,Ct=N(Gt(3.2,.6,6.2,.15),l);Ct.position.y=1.4,K.add(Ct);let Vt=N(Gt(4,2.2,6,.35),r);Vt.position.y=2.8,K.add(Vt);let Z=N(Gt(4.08,.3,6.08,.12),o);Z.position.y=3.3,K.add(Z);let dt=new ct,Pt=xt(16747036,{rough:.5}),Wt=xt(4177743,{rough:.6}),pt=Ee(9);for(let at=0;at<16;at++){let lt=new ct,Jt=N(Be("carrot",()=>new Te(.32,1.5,10).rotateX(Math.PI)),Pt);lt.add(Jt);let Q=N(Be("leaf",()=>new Te(.22,.6,6)),Wt);Q.position.y=1,lt.add(Q),lt.position.set((pt()-.5)*3,4.1+pt()*.5,(pt()-.5)*4.8),lt.rotation.set((pt()-.5)*2.5,pt()*6,(pt()-.5)*2.5),dt.add(lt)}K.add(dt);for(let at of[-1.8,1.8]){let lt=Ac(.75,1.7,u,.35);lt.position.set(0,.75,at),K.add(lt),this.wheels.push({m:lt,r:.75})}K.userData.len=7,this.vehicles.push(K),this.group.add(K);let kt=new Dt({map:Z1(i),roughness:.7});for(let at=0;at<t.count;at++){let lt=new ct,Jt=N(Gt(3.2,.6,9.2,.15),l);Jt.position.y=1.4,lt.add(Jt);let Q=N(Gt(4.1,1.7,9,.45),f);Q.position.y=2.55,lt.add(Q);let mt=N(Gt(4.25,.25,9.15,.12),o);mt.position.y=3.4,lt.add(mt);let gt=N(Gt(3.5,.2,8.4,.08),xt(8014378,{rough:.8}),{cast:!1});gt.position.y=3.3,lt.add(gt);for(let qt of[-1.85,1.85])for(let Lt of[-4.1,4.1]){let te=N(Be("cpost",()=>new bt(.12,.12,3.6,8)),xt(16777215,{rough:.4}));te.position.set(qt,5.1,Lt),lt.add(te)}let Ut=N(Gt(4.6,.35,9.6,.15),kt);Ut.position.y=7,lt.add(Ut);for(let qt=0;qt<9;qt++)for(let Lt of[-1,1]){let te=N(Be("scallop",()=>new ie(.5,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2)),qt%2?xt(16777215,{rough:.7}):f,{cast:!1});te.position.set(2.28*Lt,6.85,-4.2+qt*1.05),te.scale.set(.25,.6,1),lt.add(te)}let ht=[];for(let qt of[-2.2,2]){let Lt=N(Gt(3.4,.5,1,.15),o);Lt.position.set(0,3.55,qt-.9),lt.add(Lt);let te=new Ie;te.position.set(0,2.85,qt),lt.add(te),ht.push(te)}for(let qt of[-3,3]){let Lt=Ac(.75,1.7,u,.35);Lt.position.set(0,.75,qt),lt.add(Lt),this.wheels.push({m:Lt,r:.75})}lt.userData.len=10,this.vehicles.push(lt),this.seats.push(...ht),this.group.add(lt)}this.group.traverse(at=>{at.isMesh&&(at.castShadow=!at.userData.noShadow)});let be=[...this.wheels.map(at=>at.m),...this.rods.map(at=>at.m),...this.seats,this.chimneyTip,this.whistleTip];for(let at of this.vehicles)Dn(at,be)}offsets(){let t=[],e=0;for(let n of this.vehicles){let i=n.userData.len;t.push(e+i/2),e+=i+.6}return t}animate(t,e,n){for(let r of this.wheels)r.m.rotation.x+=e*t/r.r;let i=this.wheels[0]?this.wheels[0].m.rotation.x:0;for(let r of this.rods)r.m.position.y=r.cy+Math.sin(i+r.phase)*.55,r.m.position.z=r.cz+Math.cos(i+r.phase)*.55;this.star&&(this.star.rotation.y+=t*2)}dispose(){this.group.traverse(t=>{t.isMesh&&t.geometry&&!Object.values(Qu).includes(t.geometry)&&t.geometry.dispose?.()})}};function j1(){let s=new Zn;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,i=e%2?.35:.8;e?s.lineTo(Math.cos(n)*i,Math.sin(n)*i):s.moveTo(Math.cos(n)*i,Math.sin(n)*i)}let t=new ci(s,{depth:.25,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return t.center(),t}function J1(){let s=$t(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="#fff",t.beginPath();for(let n=0;n<8;n++){let i=n/8*Math.PI*2,r=n%2?10:62,o=64+Math.cos(i)*r,a=64+Math.sin(i)*r;n?t.lineTo(o,a):t.moveTo(o,a)}return t.fill(),se(s,{srgb:!1})}function K1(){let s=$t(32),t=s.getContext("2d");return t.fillStyle="#fff",t.fillRect(4,8,24,16),se(s,{srgb:!1})}function Q1(){let s=$t(64),t=s.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.moveTo(32,56),t.bezierCurveTo(6,38,2,22,12,13),t.bezierCurveTo(21,5,30,10,32,18),t.bezierCurveTo(34,10,43,5,52,13),t.bezierCurveTo(62,22,58,38,32,56),t.fill(),se(s,{srgb:!1})}var $s=class{constructor(t,{texture:e=Ln(),additive:n=!1,depthWrite:i=!1,nearFade:r=0}={}){this.max=t,this.n=0,this.p=[];let o=new he;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),o.setAttribute("position",new xe(this.pos,3).setUsage(Vo)),o.setAttribute("color",new xe(this.col,4).setUsage(Vo)),o.setAttribute("size",new xe(this.size,1).setUsage(Vo)),this.mat=new Ue({transparent:!0,depthWrite:i,blending:n?Fe:cs,uniforms:{map:{value:e},scale:{value:600},nearFade:{value:r}},vertexShader:`
        attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; uniform float nearFade;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          /* puffs close to the camera thin out, so they never fill the screen */
          if (nearFade > 0.0) vC.a *= smoothstep(nearFade * 0.35, nearFade, -mv.z);
          gl_PointSize = min(size * scale / -mv.z, 420.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        uniform sampler2D map; varying vec4 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`}),this.points=new ai(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t){this.p.length>=this.max&&this.p.shift(),this.p.push({x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,life:t.life||1,age:0,s0:t.s0??1,s1:t.s1??t.s0??1,r:t.r??1,g:t.g??1,b:t.b??1,a:t.a??1,grav:t.grav||0,drag:t.drag??.5,fadeIn:t.fadeIn??.05,hue:t.hue})}update(t,e){this.mat.uniforms.scale.value=e*.9;let n=this.p,i=0;for(let a=0;a<n.length;a++){let l=n[a];if(l.age+=t,l.age>=l.life)continue;let c=Math.exp(-l.drag*t);l.vx*=c,l.vy=l.vy*c-l.grav*t,l.vz*=c,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,n[i++]=l}n.length=i;let r=Math.min(n.length,this.max);for(let a=0;a<r;a++){let l=n[a],c=l.age/l.life;this.pos[a*3]=l.x,this.pos[a*3+1]=l.y,this.pos[a*3+2]=l.z;let h=l.r,u=l.g,f=l.b;if(l.hue!==void 0){let p=tM.setHSL((l.hue+l.age*.4)%1,.9,.62);h=p.r,u=p.g,f=p.b}this.col[a*4]=h,this.col[a*4+1]=u,this.col[a*4+2]=f;let d=Math.min(1,l.age/l.fadeIn);this.col[a*4+3]=l.a*d*(1-c)*(1-c*.3),this.size[a]=l.s0+(l.s1-l.s0)*c}let o=this.points.geometry;o.setDrawRange(0,r),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0,o.attributes.size.needsUpdate=!0}},tM=new Mt,Rc=class{constructor(t){this.steam=new $s(420,{nearFade:34}),this.spark=new $s(500,{texture:J1(),additive:!0}),this.confetti=new $s(600,{texture:K1()}),this.glow=new $s(200,{additive:!0}),this.heart=new $s(160,{texture:Q1()});for(let e of[this.steam,this.spark,this.confetti,this.glow,this.heart])t.add(e.points)}puff(t,e,n,{vx:i=0,vy:r=6,vz:o=0,big:a=1,color:l=null,hue:c}={}){let h=l||{r:1,g:1,b:1};this.steam.emit({x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vx:i+(Math.random()-.5)*2,vy:r+Math.random()*2,vz:o+(Math.random()-.5)*2,life:2.2+Math.random()*1.2,s0:1.6*a,s1:9*a,r:h.r,g:h.g,b:h.b,a:.6,drag:1.3,grav:-1.2,fadeIn:.12,hue:c})}sparkle(t,e,n,i=18,r={r:1,g:.85,b:.3},o=10){for(let a=0;a<i;a++){let l=Math.random()*Math.PI*2,c=Math.random()*Math.PI-Math.PI/2,h=o*(.4+Math.random()*.8);this.spark.emit({x:t,y:e,z:n,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.sin(c)*h+4,vz:Math.sin(l)*Math.cos(c)*h,life:.7+Math.random()*.6,s0:2.4,s1:.4,r:r.r,g:r.g,b:r.b,a:1,drag:2.2,grav:6})}this.glow.emit({x:t,y:e,z:n,life:.45,s0:4,s1:16,r:r.r,g:r.g,b:r.b,a:.8,drag:0})}confettiBurst(t,e,n,i=80,r=14){let o=[[1,.3,.37],[.25,.55,1],[1,.79,.16],[.25,.81,.43],[.65,.42,1],[1,.48,.76]];for(let a=0;a<i;a++){let l=o[a%o.length],c=Math.random()*Math.PI*2,h=r*(.3+Math.random());this.confetti.emit({x:t,y:e,z:n,vx:Math.cos(c)*h,vy:10+Math.random()*14,vz:Math.sin(c)*h,life:2.2+Math.random()*1.5,s0:.9,s1:.7,r:l[0],g:l[1],b:l[2],a:1,drag:1.4,grav:9,fadeIn:.01})}}hearts(t,e,n,i=12){for(let r=0;r<i;r++){let o=Math.random()<.5;this.heart.emit({x:t+(Math.random()-.5)*3,y:e+Math.random()*2,z:n+(Math.random()-.5)*3,vx:(Math.random()-.5)*3,vy:4+Math.random()*4,vz:(Math.random()-.5)*3,life:1.6+Math.random()*.8,s0:1.4,s1:2.6,r:1,g:o?.45:.25,b:o?.7:.35,a:1,drag:.8,grav:-.5,fadeIn:.05})}}firework(t,e,n){let i=Math.random(),r=new Mt().setHSL(i,.9,.6);for(let o=0;o<70;o++){let a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=28+Math.random()*6;this.spark.emit({x:t,y:e,z:n,vx:Math.sin(l)*Math.cos(a)*c,vy:Math.cos(l)*c,vz:Math.sin(l)*Math.sin(a)*c,life:1.4+Math.random()*.6,s0:4,s1:1,r:r.r,g:r.g,b:r.b,a:1,drag:1.6,grav:5})}this.glow.emit({x:t,y:e,z:n,life:.6,s0:20,s1:70,r:r.r,g:r.g,b:r.b,a:.9,drag:0})}update(t,e){this.steam.update(t,e),this.spark.update(t,e),this.confetti.update(t,e),this.glow.update(t,e),this.heart.update(t,e)}};var Fn=s=>440*Math.pow(2,(s-69)/12),eM=[0,2,4,5,7,9,11],nM=[0,2,3,5,7,8,10],iM=[0,2,4,7,9],sf=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.seq=null,this.chime=0,this.chimeT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=this.musicOn?.32:0,this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?.9:0,this.music.connect(this.master),this.sfx.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.6);let i=e.createGain();i.gain.value=.22,this.verb.connect(i).connect(this.master);let r=e.sampleRate;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<r;a++)o[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,3)}return i}get t(){return this.ctx?this.ctx.currentTime:0}setMusic(t){this.musicOn=t,this.music&&this.music.gain.setTargetAtTime(t?.32:0,this.t,.2)}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?.9:0,this.t,.1)}duck(t){this.music&&this.musicOn&&this.music.gain.setTargetAtTime(.32*t,this.t,.15)}env(t,e,n,i,r,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(i,e+n),t.gain.setValueAtTime(i,e+n+r),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r+o)}tone(t,{type:e="sine",t:n=this.t,a:i=.005,peak:r=.3,hold:o=.02,rel:a=.3,out:l=this.sfx,verb:c=.3,detune:h=0,slide:u=0}={}){if(!this.ctx)return;let f=this.ctx,d=f.createOscillator();d.type=e,d.frequency.setValueAtTime(t,n),u&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t*u),n+i+o+a),d.detune.value=h;let p=f.createGain();if(this.env(p,n,i,r,o,a),d.connect(p).connect(l),c){let x=f.createGain();x.gain.value=c,p.connect(x).connect(this.verb)}d.start(n),d.stop(n+i+o+a+.05)}noise({t=this.t,dur:e=.2,peak:n=.3,filter:i="bandpass",freq:r=1200,q:o=1,freqEnd:a=0,out:l=this.sfx,a:c=.005}={}){if(!this.ctx)return;let h=this.ctx,u=h.createBufferSource();u.buffer=this.noiseBuf;let f=h.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(r,t),a&&f.frequency.exponentialRampToValueAtTime(a,t+e),f.Q.value=o;let d=h.createGain();this.env(d,t,c,n,0,e),u.connect(f).connect(d).connect(l),u.start(t,Math.random()*.5),u.stop(t+e+c+.05)}whistle(t=!1){if(!this.ctx)return;let e=this.ctx,n=t?[[0,1.1]]:[[0,.32],[.45,.7]];for(let[i,r]of n){let o=this.t+i,a=e.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(.16,o+.06),a.gain.setValueAtTime(.16,o+r),a.gain.exponentialRampToValueAtTime(1e-4,o+r+.25),a.connect(this.sfx);let l=e.createGain();l.gain.value=.5,a.connect(l).connect(this.verb);let c=e.createOscillator();c.frequency.value=5.5;let h=e.createGain();h.gain.value=6,c.connect(h);for(let u of[523.25,659.25,783.99]){let f=e.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(u*.94,o),f.frequency.exponentialRampToValueAtTime(u,o+.08),h.connect(f.detune);let d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=u*2,d.Q.value=2,f.connect(d).connect(a),f.start(o),f.stop(o+r+.35)}c.start(o),c.stop(o+r+.35),this.noise({t:o,dur:r+.1,peak:.05,freq:3e3,q:.7,a:.05})}}chuff(t=1){this.ctx&&(this.noise({dur:.16,peak:.08*t,filter:"bandpass",freq:700,freqEnd:260,q:.8}),this.noise({dur:.06,peak:.03*t,filter:"highpass",freq:3500,q:.5}))}carrot(){let t=performance.now();t-this.chimeT>1600&&(this.chime=0),this.chimeT=t;let e=[0,2,4,7,9,12,14,16,19,21,24],n=76+e[Math.min(this.chime++,e.length-1)];this.tone(Fn(n),{type:"triangle",peak:.22,rel:.35}),this.tone(Fn(n+12),{type:"sine",peak:.1,rel:.25,t:this.t+.03})}pop(){this.noise({dur:.08,peak:.35,filter:"highpass",freq:1500}),this.tone(900,{type:"sine",peak:.2,rel:.12,slide:.4})}bell(){for(let[t,e]of[[0,1568],[.32,1318.5]]){let n=this.t+t;for(let[i,r]of[[1,.2],[2.76,.07],[5.4,.04]])this.tone(e*i,{t:n,peak:r,rel:1.2,verb:.5})}}boing(){this.tone(220,{type:"sine",peak:.3,hold:.05,rel:.25,slide:2.4})}hop(){this.tone(330,{type:"triangle",peak:.15,rel:.15,slide:1.8})}cheer(){let t=this.t;[72,76,79,84].forEach((e,n)=>this.tone(Fn(e),{type:"triangle",t:t+n*.07,peak:.18,rel:.4})),this.noise({t,dur:.6,peak:.06,freq:2500,q:.4,a:.05})}click(){this.tone(1200,{type:"sine",peak:.12,rel:.05,verb:0})}move(){this.tone(700,{type:"triangle",peak:.08,rel:.06,verb:0})}moo(){let t=this.t;this.tone(130,{type:"sawtooth",t,a:.15,peak:.12,hold:.5,rel:.4,slide:.75,verb:.2}),this.tone(196,{type:"sine",t,a:.15,peak:.08,hold:.5,rel:.4,slide:.75})}baa(){if(!this.ctx)return;let t=this.ctx,e=this.t,n=t.createOscillator();n.type="sawtooth",n.frequency.value=380;let i=t.createOscillator();i.frequency.value=22;let r=t.createGain();r.gain.value=40,i.connect(r).connect(n.frequency);let o=t.createGain();this.env(o,e,.05,.1,.4,.2);let a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1200,n.connect(a).connect(o).connect(this.sfx),n.start(e),i.start(e),n.stop(e+.8),i.stop(e+.8)}neigh(){this.tone(700,{type:"sawtooth",a:.05,peak:.08,hold:.3,rel:.3,slide:.5})}animal(t){({moo:()=>this.moo(),baa:()=>this.baa(),neigh:()=>this.neigh()}[t]||(()=>this.boing()))()}whoosh(){this.noise({dur:1,peak:.25,filter:"bandpass",freq:300,freqEnd:3e3,q:1.2,a:.2}),[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Fn(t),{type:"square",t:this.t+e*.05,peak:.05,rel:.2}))}satBeeps(){this.ctx&&([1320,1760,1480,2093,1760].forEach((t,e)=>this.tone(t,{t:this.t+e*.11,type:"square",peak:.05,hold:.04,rel:.06,verb:.4})),this.tone(220,{type:"sine",peak:.12,a:.3,hold:.4,rel:.6,slide:2.5,verb:.5}))}shutter(){this.ctx&&(this.noise({dur:.04,peak:.5,filter:"highpass",freq:2500}),this.noise({t:this.t+.09,dur:.06,peak:.4,filter:"bandpass",freq:1800,q:2}),this.tone(2600,{t:this.t+.02,type:"triangle",peak:.08,rel:.05,verb:0}),this.tone(3e3,{t:this.t+.15,peak:.04,a:.02,hold:.1,rel:.5,slide:1.6,verb:.2}))}oops(){this.tone(Fn(67),{type:"triangle",peak:.15,rel:.2}),this.tone(Fn(63),{type:"triangle",peak:.15,rel:.4,t:this.t+.18})}fanfare(){let t=this.t,e=[[67,0],[72,.15],[76,.3],[79,.45],[76,.75],[79,.9],[84,1.05]];for(let[n,i]of e)this.tone(Fn(n),{type:"square",t:t+i,peak:.06,hold:.1,rel:.25}),this.tone(Fn(n),{type:"triangle",t:t+i,peak:.15,hold:.1,rel:.35});this.tone(Fn(48),{type:"triangle",t:t+1.05,peak:.2,hold:.4,rel:.8})}star(t){this.tone(Fn(79+t*5),{type:"triangle",peak:.2,rel:.6}),this.tone(Fn(91+t*5),{type:"sine",peak:.08,rel:.6,t:this.t+.04})}firework(){this.noise({dur:.5,peak:.12,filter:"lowpass",freq:600,q:.5}),this.noise({t:this.t+.05,dur:1,peak:.05,filter:"highpass",freq:5e3,q:.5})}play(t){if(this.stopMusic(),!this.ctx)return;let e={key:0,tempo:110,voice:"marimba",minor:!1,pentatonic:!1,...t},n=Ee(e.key*31+e.tempo),i=e.pentatonic?iM:e.minor?nM:eM,r=60+e.key-(e.key>6?12:0),o=e.minor?[0,5,3,4]:[0,4,5,3],a=60/e.tempo/2,l=x=>{let m=i.length,g=Math.floor(x/m);return i[(x%m+m)%m]+g*12},c=[],h=4;for(let x=0;x<16;x++)n()<.25?c.push(null):(h+=Math.round((n()-.5)*3),h=Math.max(0,Math.min(10,h)),c.push(h));let u=[1,0,1,1,1,0,1,0],f={step:0,next:this.t+.1,timer:0,s:e},d=(x,m,g,y)=>{let M=Fn(x),_=this.music;switch(e.voice){case"steel":this.tone(M,{t:m,type:"sine",peak:y,rel:g*2.2,out:_,verb:.4}),this.tone(M*2.01,{t:m,type:"sine",peak:y*.4,rel:g,out:_,verb:.2});break;case"koto":this.tone(M,{t:m,type:"triangle",peak:y,rel:g*2.5,out:_,verb:.5,slide:.995}),this.tone(M*3,{t:m,type:"sine",peak:y*.2,rel:g*.6,out:_});break;case"accordion":this.tone(M,{t:m,type:"sawtooth",peak:y*.3,a:.03,hold:g*.6,rel:.12,out:_,detune:6,verb:.2}),this.tone(M,{t:m,type:"square",peak:y*.18,a:.03,hold:g*.6,rel:.12,out:_,detune:-6});break;case"guitar":this.tone(M,{t:m,type:"triangle",peak:y,rel:g*3,out:_,verb:.4}),this.tone(M*2,{t:m,type:"sawtooth",peak:y*.07,rel:g*1.2,out:_});break;case"bell":this.tone(M,{t:m,type:"sine",peak:y*.9,rel:g*4,out:_,verb:.8}),this.tone(M*2.76,{t:m,type:"sine",peak:y*.15,rel:g*2,out:_,verb:.8});break;case"pluck":this.tone(M,{t:m,type:"sawtooth",peak:y*.25,rel:g*1.4,out:_,verb:.5}),this.tone(M,{t:m,type:"sine",peak:y*.7,rel:g*1.8,out:_});break;default:this.tone(M,{t:m,type:"sine",peak:y,rel:g*1.6,out:_,verb:.35}),this.tone(M*4,{t:m,type:"sine",peak:y*.12,rel:g*.3,out:_})}},p=()=>{for(;f.next<this.t+.25;){let x=f.step,m=f.next,g=Math.floor(x/8)%4,y=o[g],M=x%8,_=Math.floor(x/32)%4;if(M===0||M===4||M===6&&n()<.5){let w=r-24+l(y+(M===4?4:0));this.tone(Fn(w),{t:m,type:"triangle",peak:.28,hold:a*.8,rel:.12,out:this.music,verb:0})}if(M%2===1&&_!==3)for(let w of[0,2,4]){let S=r-12+l(y+w);this.tone(Fn(S),{t:m,type:"triangle",peak:.035,hold:.04,rel:.12,out:this.music,verb:.1})}if(_!==1||M%2===0){let w=(g*8+M)%16+(g>=2,0),S=c[w];if(S!==null&&u[M]&&!(_===2&&g===3&&M>3)){let v=r+l(S+(_===2?2:0));d(v,m,a,.13)}}(M===0||M===4)&&this.tone(110,{t:m,type:"sine",peak:.25,rel:.12,slide:.4,out:this.music,verb:0}),(M===2||M===6)&&this.noise({t:m,dur:.1,peak:.07,filter:"bandpass",freq:1800,q:.7,out:this.music}),this.noise({t:m,dur:.03,peak:M%2?.02:.035,filter:"highpass",freq:7e3,q:.5,out:this.music}),f.step++,f.next+=a}};f.timer=setInterval(p,60),p(),this.seq=f}stopMusic(){this.seq&&clearInterval(this.seq.timer),this.seq=null}},$=new sf,Pc=null,tf=null,Or=null,na=null,ef=0,nf=new Map;function xm(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim()}function rf(){return tf||(tf=fetch("voice/index.json").then(s=>s.ok?s.json():{}).catch(()=>({})).then(s=>Pc=s)),tf}rf();function ym(s){return nf.has(s)||nf.set(s,fetch(`voice/${s}.mp3`).then(t=>t.arrayBuffer()).then(t=>new Promise((e,n)=>$.ctx.decodeAudioData(t,e,n))).catch(()=>null)),nf.get(s)}function vm(s){rf().then(()=>{if($.ctx)for(let t of s){let e=Pc[xm(t)];e&&ym(e)}})}function sM(){if(Or){try{Or.stop()}catch{}Or=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}function Zt(s,t){let e=++ef;if(!Pc){rf().then(()=>{e===ef&&Zt(s,t)});return}let n=Pc[xm(s)];if(n&&$.ctx){sM(),ym(n).then(i=>{if(e!==ef)return;if(!i)return gm(s,t);let r=$.ctx;na||(na=r.createGain(),na.gain.value=1.15,na.connect($.master));let o=r.createBufferSource();o.buffer=i,o.connect(na),o.start(),Or=o,$.duck(.4),o.onended=()=>{Or===o&&(Or=null,$.duck(1))}});return}gm(s,t)}var Cc=null;function gm(s,{pitch:t=1.25,rate:e=.95}={}){try{if(window.BunnyNative&&window.BunnyNative.speak){window.BunnyNative.speak(s);return}let n=window.speechSynthesis;if(!n)return;if(!Cc){let r=n.getVoices();Cc=r.find(o=>/en[-_]US/i.test(o.lang)&&/female|samantha|google us/i.test(o.name))||r.find(o=>/^en/i.test(o.lang))||null}n.cancel();let i=new SpeechSynthesisUtterance(s);Cc&&(i.voice=Cc),i.pitch=t,i.rate=e,n.speak(i)}catch{}}var _m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",W:"up",S:"down",A:"left",D:"right",Enter:"ok"," ":"ok",NumpadEnter:"ok",z:"ok",Z:"ok",t:"turbo",T:"turbo",x:"turbo",X:"turbo",Shift:"turbo",c:"camera",C:"camera",y:"camera",Y:"camera",Escape:"back",Backspace:"back",BrowserBack:"back",GoBack:"back",p:"back",P:"back"},rM={19:"up",20:"down",21:"left",22:"right",23:"ok",66:"ok",160:"ok",96:"ok",4:"back",97:"back",111:"back",108:"back",99:"turbo",103:"turbo",105:"turbo",90:"turbo",100:"camera",102:"camera",104:"camera",89:"camera",82:"camera",109:"camera",106:"ok",107:"ok",85:"ok",126:"ok",127:"ok"},of=class{constructor(){this.down=new Set,this.listeners=[],this.lastDevice="touch",this.pads={},window.addEventListener("keydown",t=>{let e=_m[t.key];e&&(t.preventDefault(),this.lastDevice="keys",!t.repeat&&this.press(e))}),window.addEventListener("keyup",t=>{let e=_m[t.key];e&&this.release(e)}),window.nativeKey=(t,e)=>{let n=rM[t];return n?(this.lastDevice="remote",e?this.press(n):this.release(n),!0):!1},window.addEventListener("pointerdown",()=>{this.lastDevice="touch"},{capture:!0,passive:!0})}press(t){if(!this.down.has(t)){this.down.add(t);for(let e of this.listeners)e(t)}}emit(t){this.lastDevice="touch";for(let e of this.listeners)e(t)}release(t){this.down.delete(t)}held(t){return this.down.has(t)}on(t){return this.listeners.push(t),()=>this.listeners=this.listeners.filter(e=>e!==t)}poll(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=this.pads[e.index]||(this.pads[e.index]={}),i=a=>e.buttons[a]&&e.buttons[a].pressed,r=e.axes||[],o={ok:i(0),back:i(1)||i(9),turbo:i(2)||i(5)||i(7),camera:i(3)||i(4)||i(6),up:i(12)||r[1]<-.6,down:i(13)||r[1]>.6,left:i(14)||r[0]<-.6,right:i(15)||r[0]>.6};for(let a in o)o[a]&&!n[a]&&(this.lastDevice="pad",this.press(a)),!o[a]&&n[a]&&this.release(a),n[a]=o[a]}}bind(t,e){let n=r=>{r.preventDefault(),this.lastDevice="touch",this.press(e),t.classList.add("pressed")},i=r=>{r.preventDefault(),this.release(e),t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i)}},On=new of;var Mm="bunnyExpress.v1",af=[{id:"addison",name:"Addison",mode:"big",fur:"white",bow:!0,blurb:"Big Engineer"},{id:"sophie",name:"Sophie",mode:"little",fur:"cream",bow:!0,blurb:"Little Engineer"},{id:"grownup",name:"Grown-up",mode:"big",fur:"brown",bow:!1,blurb:"Expert Engineer",hard:!0}];function oM(){return{carrots:0,stars:{},best:{},owned:["engine:red","cars:blue","chimney:classic","count:2","face:on","steam:white","driver:white"],look:ea(),postcards:[]}}var Ii;function Ic(){if(Ii)return Ii;try{Ii=JSON.parse(localStorage.getItem(Mm))||{}}catch{Ii={}}return Ii.profiles=Ii.profiles||{},Ii.settings={music:!0,sfx:!0,...Ii.settings||{}},Ii}function Yi(){try{localStorage.setItem(Mm,JSON.stringify(Ii))}catch{}}function ps(s){let t=Ic();t.profiles[s]||(t.profiles[s]=oM());let e=t.profiles[s];return e.look={...ea(),...e.look},e}function kr(){return Ic().settings}function bm(){return Ic().last||null}function Sm(s){Ic().last=s,Yi()}function lf(s){return Object.values(s.stars).reduce((t,e)=>t+e,0)}var Lc,Dc;function aM(){if(Lc)return Lc;let s=$t(256,128),t=s.getContext("2d");t.fillStyle="#0d2a6b",t.fillRect(0,0,256,128);for(let e=0;e<8;e++)for(let n=0;n<16;n++){let i=30+(n*7+e*13)%5*6;t.fillStyle=`rgb(${i*.4},${i*.9},${i*2.6+40})`,t.fillRect(n*16+1,e*16+1,14,14),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(n*16+2,e*16+2,5,2)}return t.strokeStyle="#c9b067",t.lineWidth=3,t.strokeRect(1,1,254,126),Lc=se(s),Lc}function Em(){if(Dc)return Dc;let s=$t(128,128),t=s.getContext("2d");t.fillStyle="#e0a82a",t.fillRect(0,0,128,128);for(let e=0;e<140;e++){let n=Math.random()*128,i=Math.random()*128,r=3+Math.random()*12;t.fillStyle=Math.random()<.5?"rgba(255,240,170,0.35)":"rgba(120,70,0,0.25)",t.beginPath(),t.moveTo(n,i),t.lineTo(n+r,i+r*.3),t.lineTo(n+r*.2,i+r),t.fill()}return Dc=se(s),Dc}function Nc(s,t){let e=new Dt({map:aM(),roughness:.3,metalness:.5,side:Ce,emissive:661568,emissiveIntensity:.6});return N(new Le(s,.08,t),e)}function lM(s,t,e){let n=new Dt({map:Em(),roughness:.35,metalness:.75,color:16777215});return N(Gt(s,t,e,Math.min(s,t,e)*.12,2),n)}function cf(s=16724804){let t=new ct,e=N(new ie(.16,10,8),new Je({color:s})),n=new dn(new sn({map:Ln(),color:s,transparent:!0,depthWrite:!1,blending:Fe}));return n.scale.setScalar(1.6),t.add(e,n),t.userData.halo=n,t}function cM(s,t,e=0,n=1){let i=xt(16777215,{rough:.3}),r=xt(1774896,{rough:.2});for(let a of[-1,1]){let l=N(new ie(.26*n,16,12),i);l.scale.z=.5,l.position.set(a*.42*n,e+.15*n,t);let c=N(new ie(.15*n,12,10),r);c.position.set(a*.42*n,e+.15*n,t+.1*n);let h=N(new ie(.05*n,8,6),i);h.position.set(a*.42*n+.05*n,e+.21*n,t+.22*n),s.add(l,c,h)}let o=N(new Ne(.22*n,.05*n,6,16,Math.PI),r);o.rotation.z=Math.PI,o.position.set(0,e-.18*n,t+.02),s.add(o);for(let a of[-1,1]){let l=N(new ie(.12*n,10,8),xt(16748464,{rough:.6}));l.scale.z=.3,l.position.set(a*.7*n,e-.12*n,t),s.add(l)}}function Br(s="camera",t=16736168){let e=new ct,n=new ct;e.add(n);let i=[],r=[],o=xt(16052974,{rough:.45,metal:.1}),a=xt(12041416,{rough:.35,metal:.6}),l=xt(t,{rough:.35}),c=null;if(s==="station"){let h=N(new Le(14,.45,.45),a);n.add(h);for(let p of[-1,1]){let x=new ct;x.position.x=p*6.2;for(let g of[-1,1])for(let y of[-.7,.7]){let M=Nc(1.2,5.2);M.position.set(y,0,g*3),x.add(M)}n.add(x),i.push(x);let m=N(new Le(.1,1.6,2.6),xt(16777215,{rough:.8}));m.position.set(p*3,-1.1,0),n.add(m)}let u=new bt(.55,.55,1,16),f=[[0,0,0,4.2,"z",o],[0,0,2.6,2.2,"z",l],[0,0,-2.4,2.4,"z",o],[1.3,0,.6,2.2,"x",o],[-1.3,0,-.4,2,"x",o]];for(let[p,x,m,g,y,M]of f){let _=N(u,M);_.scale.y=g,_.position.set(p,x-.8,m),y==="z"?_.rotation.x=Math.PI/2:_.rotation.z=Math.PI/2,n.add(_)}let d=N(new ie(.5,14,10,0,Math.PI*2,0,Math.PI/2),new Dt({color:10477823,emissive:5814527,emissiveIntensity:.6,roughness:.1,metalness:.3}));d.position.set(0,-1.4,0),d.rotation.x=Math.PI,n.add(d);for(let[p,x]of[[-7,16724804],[7,4521847]]){let m=cf(x);m.position.set(p,.3,0),n.add(m),r.push(m)}}else if(s==="telescope"){let h=N(new bt(.95,.95,4.6,24),xt(14278118,{rough:.25,metal:.85}));h.rotation.x=Math.PI/2,n.add(h);let u=N(new bt(1,1,1.4,24),new Dt({map:Em(),roughness:.35,metalness:.75}));u.rotation.x=Math.PI/2,u.position.z=-2.9,n.add(u);let f=N(new bt(1,1,.08,24),l);f.geometry.translate(0,0,1),f.position.set(0,0,2.3),f.rotation.x=Math.PI/2-1.1,n.add(f);let d=N(new Tn(.88,24),new Je({color:592664}));d.position.z=2.31,n.add(d);for(let x of[-1,1]){let m=Nc(3.6,1.3);m.position.set(x*2.9,0,-.6),n.add(m),i.push(m);let g=N(new bt(.05,.05,1.2,6),a);g.rotation.z=Math.PI/2,g.position.set(x*1.2,0,-.6),n.add(g)}let p=cf(16724804);p.position.set(0,1.05,-2),n.add(p),r.push(p)}else{let h=lM(2,2,2);n.add(h);let u=N(Gt(2.15,.25,2.15,.08,2),l);u.position.y=1.08,n.add(u);let f=N(Gt(1.7,1.5,.12,.1,2),o);if(f.position.set(0,0,1.02),n.add(f),cM(n,1.1,.05,1),s==="camera"){let x=N(new bt(.55,.65,.9,20),xt(2763320,{rough:.4,metal:.5}));x.position.y=-1.4,n.add(x),c=N(new ie(.48,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new Dt({color:7327999,emissive:2789375,emissiveIntensity:.8,roughness:.05,metalness:.4})),c.position.y=-1.82,n.add(c);for(let m of[-1,1]){let g=Nc(3.4,1.6);g.position.set(m*3,.2,0),n.add(g),i.push(g)}}else{let x=Nc(5.6,1.8);x.position.set(-4,.3,0),n.add(x),i.push(x);let m=N(new ie(.8,18,8,0,Math.PI*2,0,1),xt(16777215,{rough:.5}));m.material.side=Ce,m.position.set(1.3,-.9,0),m.rotation.z=-2.3,n.add(m)}let d=N(new bt(.04,.04,1.2,6),a);d.position.set(.6,1.7,-.4),n.add(d);let p=cf(16724804);p.position.set(.6,2.35,-.4),n.add(p),r.push(p)}return e.traverse(h=>{h.isMesh&&(h.castShadow=!1)}),e.userData={spin:n,panels:i,blinks:r,lens:c,kind:s,seed:Math.random()*10},Dn(e),e}function Hr(s,t){let e=s.userData;e.panels.forEach((n,i)=>{n.rotation.x=Math.sin(t*.4+e.seed+i)*.25}),e.blinks.forEach((n,i)=>{let r=(t+e.seed+i*.5)%1.4<.18;n.visible=r}),e.kind!=="station"&&(e.spin.rotation.z=Math.sin(t*.7+e.seed)*.12),e.lens&&(e.lens.material.emissiveIntensity=.6+Math.sin(t*4)*.3)}var hM=398600.4418,hf=6378.137,uM=.00108263,Zs=Math.PI/180,Kn=[{id:25544,name:"Space Station",emoji:"\u{1F9D1}\u200D\u{1F680}",kind:"station",color:16765503,fact:"Astronauts live inside it!",tle:["1 25544U 98067A   26337.58623248  .00006631  00000+0  12531-3 0  9999","2 25544  51.6308 181.7467 0007407  91.4631 268.7206 15.49700788598014"]},{id:40115,name:"WorldView-3",emoji:"\u{1F4F8}",kind:"camera",color:16736168,fact:"A Vantor camera satellite, like the ones that took the pictures of our train tracks!",tle:["1 40115U 14048A   26337.55169951  .00000545  00000+0  70313-4 0  9991","2 40115  97.8606  49.9398 0001697  84.9169 275.2239 14.84941900667044"]},{id:20580,name:"Hubble Telescope",emoji:"\u{1F52D}",kind:"telescope",color:10147839,fact:"It takes pictures of faraway stars!",tle:["1 20580U 90037B   26337.23081484  .00005512  00000+0  16335-3 0  9998","2 20580  28.4752   3.7080 0001959 218.0980 141.9478 15.32486539814514"]},{id:49260,name:"Landsat 9",emoji:"\u{1F333}",kind:"camera",color:8314986,fact:"It takes pictures of forests and farms!",tle:["1 49260U 21088A   26337.46747871  .00000250  00000+0  65512-4 0  9994","2 49260  98.2109  45.4229 0001073  96.7656 263.3665 14.57104522275655"]},{id:43013,name:"NOAA-20",emoji:"\u26C5",kind:"weather",color:9097471,fact:"It watches clouds, rain and snow!",tle:["1 43013U 17073A   26337.58978000  .00000046  00000+0  42614-4 0  9997","2 43013  98.7373 275.5924 0001696 109.3368 250.7992 14.19552601468507"]},{id:48274,name:"Tiangong Station",emoji:"\u{1F3E0}",kind:"station",color:16747100,fact:"Another space house for astronauts!",tle:["1 48274U 21035A   26336.16761173  .00014622  00000+0  17984-3 0  9994","2 48274  41.4710  21.1219 0008952 336.0403  24.0018 15.59913831319400"]},{id:40697,name:"Sentinel-2A",emoji:"\u{1F5FA}\uFE0F",kind:"camera",color:12618751,fact:"It makes colorful maps of the whole world!",tle:["1 40697U 15028A   26337.58517751  .00000307  00000+0  13369-3 0  9996","2 40697  98.5652  49.9492 0001243  92.5867 267.5458 14.30822347597953"]}];function Uc(s,t){let e=+s.slice(18,20),n=parseFloat(s.slice(20,32)),i=e<57?2e3+e:1900+e,r=Date.UTC(i,0,1)+(n-1)*864e5,o=parseFloat(s.slice(33,43));return{epoch:r,i:parseFloat(t.slice(8,16))*Zs,raan:parseFloat(t.slice(17,25))*Zs,e:parseFloat("0."+t.slice(26,33).trim()),argp:parseFloat(t.slice(34,42))*Zs,M:parseFloat(t.slice(43,51))*Zs,n:parseFloat(t.slice(52,63)),ndot2:isFinite(o)?o:0}}function fM(s){return(280.46061837+360.98564736629*(s/864e5+24405875e-1-2451545))%360*Zs}function js(s,t,e={}){let n=(t-s.epoch)/864e5,i=s.n+2*s.ndot2*n,r=i*2*Math.PI/86400,o=Math.cbrt(hM/(r*r)),a=s.e,l=o*(1-a*a),c=1.5*uM*(hf/l)*(hf/l)*r,h=n*86400,u=s.raan-c*Math.cos(s.i)*h,f=s.argp+.5*c*(5*Math.cos(s.i)**2-1)*h,d=s.n*n+s.ndot2*n*n,p=(s.M+d*2*Math.PI)%(2*Math.PI),x=p;for(let O=0;O<8;O++)x-=(x-a*Math.sin(x)-p)/(1-a*Math.cos(x));let m=2*Math.atan2(Math.sqrt(1+a)*Math.sin(x/2),Math.sqrt(1-a)*Math.cos(x/2)),g=o*(1-a*Math.cos(x)),y=f+m,M=Math.cos(u),_=Math.sin(u),w=Math.cos(s.i),S=Math.sin(s.i),v=Math.cos(y),b=Math.sin(y),P=g*(M*v-_*b*w),A=g*(_*v+M*b*w),R=g*(b*S),C=fM(t),U=P*Math.cos(C)+A*Math.sin(C),I=-P*Math.sin(C)+A*Math.cos(C);return e.lat=Math.atan2(R,Math.hypot(U,I))/Zs,e.lon=Math.atan2(I,U)/Zs,e.alt=g-hf,e.period=1440/i,e}var wm="bunnyExpress.tle";async function Tm(){for(let e of Kn)e.el=e.el||Uc(e.tle[0],e.tle[1]);let s={};try{s=JSON.parse(localStorage.getItem(wm))||{}}catch{}for(let e of Kn)s[e.id]&&(e.el=Uc(s[e.id][0],s[e.id][1]));if(s.at&&Date.now()-s.at<12*36e5)return!0;let t=await Promise.all(Kn.map(async e=>{try{let n=new AbortController;setTimeout(()=>n.abort(),8e3);let i=await fetch(`https://tle.ivanstanojevic.me/api/tle/${e.id}`,{signal:n.signal});if(!i.ok)return!1;let r=await i.json();return!r.line1||!r.line2?!1:(e.el=Uc(r.line1,r.line2),s[e.id]=[r.line1,r.line2],!0)}catch{return!1}}));if(t.some(Boolean)){s.at=Date.now();try{localStorage.setItem(wm,JSON.stringify(s))}catch{}}return t.some(Boolean)}for(let s of Kn)s.el=Uc(s.tle[0],s.tle[1]);function Fc(s,t,e){if(s>66)return"the North Pole";if(s<-62)return"Antarctica";let n=e?e(s,t):null,i=()=>s>7&&s<18.5&&t>-92.5&&t<-77?"Central America":s>12&&t>-170&&t<-52?"North America":s<=12&&s>-57&&t>-82&&t<-34?"South America":s>35&&t>-25&&t<45?"Europe":s>-36&&s<=37&&t>-18&&t<52?"Africa":s<-10&&s>-45&&t>112&&t<155?"Australia":s>-10&&t>=45?"Asia":null,r=()=>s<-50?"the Southern Ocean":s>18&&s<31&&t>-98&&t<-80?"the Gulf of Mexico":s>9&&s<22&&t>=-90&&t<-60&&!(s<15&&t<-84)?"the Caribbean Sea":s>50&&t>-95&&t<-75?"Hudson Bay":t>-70&&t<20&&s>-50?"the Atlantic Ocean":t>=20&&t<120&&s<25?"the Indian Ocean":s>0&&t>=20&&t<45&&s<45?"the Mediterranean Sea":"the Pacific Ocean";if(n===!0)return r();let o=i();return n===!1?o||"an island":o||r()}var ia={rocks:{emoji:"\u{1FAA8}",say:"Rocks",hard:!0},log:{emoji:"\u{1FAB5}",say:"A log",hard:!0},hay:{emoji:"\u{1F33E}",say:"Hay bales",hard:!0},cones:{emoji:"\u{1F6A7}",say:"Cones",hard:!0},crates:{emoji:"\u{1F4E6}",say:"Boxes",hard:!0},mud:{emoji:"\u{1F4A9}",say:"Mud",hard:!1}},Oc={cow:"\u{1F404}",sheep:"\u{1F411}",turtle:"\u{1F422}",crab:"\u{1F980}",camel:"\u{1F42A}",goat:"\u{1F410}",horse:"\u{1F434}",deer:"\u{1F98C}",tortoise:"\u{1F422}",reindeer:"\u{1F98C}",gator:"\u{1F40A}",flamingo:"\u{1F9A9}"};function Am(s,t=1){let e=new ct,n=Ee(t*13+5);if(s==="rocks"){let i=xt(10130828,{rough:.9,flat:!0}),r=xt(8222573,{rough:.9,flat:!0});for(let o=0;o<5;o++){let a=.9+n()*.9,l=N(new Rs(a,0),o%2?i:r);l.position.set((n()-.5)*3.2,a*.6,(n()-.5)*2),l.rotation.set(n()*3,n()*3,n()*3),e.add(l)}}else if(s==="log"){let i=xt(9067059,{rough:.85}),r=xt(15122570,{rough:.7}),o=N(new bt(.85,.85,4.6,14),i);o.rotation.z=Math.PI/2,o.position.y=.85,e.add(o);for(let l of[-1,1]){let c=N(new bt(.78,.78,.06,14),r);c.rotation.z=Math.PI/2,c.position.set(l*2.31,.85,0),e.add(c)}let a=N(new ie(.5,8,6),xt(5226314));a.scale.set(1,.5,1.2),a.position.set(.8,1.7,.2),e.add(a)}else if(s==="hay"){let i=new Dt({map:dM(),roughness:1});for(let[r,o]of[[-1.2,.8],[1.2,.8],[0,2.35]]){let a=N(new bt(.95,.95,1.6,16),i);a.rotation.x=Math.PI/2,a.position.set(r,o,0),e.add(a)}}else if(s==="cones"){let i=xt(16738842,{rough:.5}),r=xt(16777215,{rough:.5});for(let a=0;a<3;a++){let l=(a-1)*1.6,c=N(new Te(.55,1.8,14),i);c.position.set(l,.95,0);let h=N(new bt(.33,.4,.3,14),r);h.position.set(l,1.05,0);let u=N(new Le(1.2,.15,1.2),i);u.position.set(l,.08,0),e.add(c,h,u)}let o=N(new Le(4.4,.4,.15),new Dt({map:pM(),roughness:.5}));o.position.set(0,1.5,.45),e.add(o)}else if(s==="crates"){let i=new Dt({map:mM(),roughness:.8});for(let[r,o,a,l]of[[-1.1,.8,0,1.6],[1,.75,.2,1.5],[-.1,2.3,.05,1.4]]){let c=N(new Le(l,l,l),i);c.position.set(r,o,a),c.rotation.y=(n()-.5)*.4,e.add(c)}}else if(s==="mud"){let i=new Dt({color:7031338,roughness:.15,metalness:0}),r=N(new Tn(2.6,24),i,{cast:!1,receive:!0});r.rotation.x=-Math.PI/2,r.scale.set(1,1.3,1),r.position.y=.32,e.add(r);for(let o=0;o<4;o++){let a=N(new ie(.3+n()*.2,8,6),i,{cast:!1});a.scale.y=.35,a.position.set((n()-.5)*3,.35,(n()-.5)*3.5),e.add(a)}}return Dn(e),e}function dM(){let s=$t(64,64),t=s.getContext("2d");t.fillStyle="#e8c35a",t.fillRect(0,0,64,64);for(let e=0;e<120;e++){t.strokeStyle=Math.random()<.5?"#c99a32":"#f7dc84",t.beginPath();let n=Math.random()*64,i=Math.random()*64;t.moveTo(n,i),t.lineTo(n+8,i+(Math.random()-.5)*3),t.stroke()}return se(s)}function pM(){let s=$t(128,16),t=s.getContext("2d");for(let e=0;e<8;e++)t.fillStyle=e%2?"#ffffff":"#ff3b3b",t.beginPath(),t.moveTo(e*16,0),t.lineTo(e*16+16,0),t.lineTo(e*16+8,16),t.lineTo(e*16-8,16),t.fill();return se(s)}function mM(){let s=$t(64,64),t=s.getContext("2d");return t.fillStyle="#c98b4a",t.fillRect(0,0,64,64),t.strokeStyle="#8a5526",t.lineWidth=6,t.strokeRect(3,3,58,58),t.beginPath(),t.moveTo(3,3),t.lineTo(61,61),t.stroke(),se(s)}function Rm(){let s=new ct,t=xt(16185074,{rough:.35}),e=xt(16731486,{rough:.35}),n=xt(2764090,{rough:.5,metal:.4}),i=xt(13059631,{rough:.6,metal:.3}),r=N(new bt(22,24,3,24),xt(12170926,{rough:.9}),{receive:!0});r.position.y=1.5,s.add(r);let o=new ct;o.position.set(13,3,0);for(let[y,M]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]]){let _=N(new Le(.6,66,.6),i);_.position.set(y,33,M),o.add(_)}for(let y=4;y<66;y+=5)for(let[M,_,w,S]of[[5.6,.4,0,-2.5],[5.6,.4,0,2.5],[.4,5.6,-2.5,0],[.4,5.6,2.5,0]]){let v=N(new Le(M,.4,_),i);v.position.set(w,y,S),o.add(v)}for(let y of[20,40,55]){let M=N(new Le(8,.8,1.6),i);M.position.set(-6,y,0),o.add(M)}let a=N(new Te(.4,6,6),i);a.position.y=69,o.add(a),s.add(o);let l=new ct;l.position.y=3;let c=N(new bt(3.4,3.4,44,24),t);c.position.y=26,l.add(c);for(let y of[12,36]){let M=N(new bt(3.45,3.45,2,24),n);M.position.y=y,l.add(M)}let h=N(new Te(3.4,11,24),e);h.position.y=53.5,l.add(h);for(let y=0;y<4;y++){let M=y/4*Math.PI*2+Math.PI/4,_=N(new Le(.6,9,4.5),e);_.position.set(Math.cos(M)*4.2,7,Math.sin(M)*4.2),_.rotation.y=-M,l.add(_);let w=N(new bt(1.2,1.2,22,14),t);w.position.set(Math.cos(M+Math.PI/4)*4.6,13,Math.sin(M+Math.PI/4)*4.6),l.add(w);let S=N(new Te(1.2,3.5,14),t);S.position.set(Math.cos(M+Math.PI/4)*4.6,25.7,Math.sin(M+Math.PI/4)*4.6),l.add(S)}let u=N(new Tn(1.5,20),new Dt({color:10477823,emissive:3842303,emissiveIntensity:.6,roughness:.1}));u.position.set(0,44,3.45),l.add(u);let f=N(new pn(4,2.6),new Dt({map:gM(),roughness:.6,side:Ce}));f.position.set(0,28,3.42),l.add(f);let d=new ct,p=new Je({color:16765803,transparent:!0,opacity:.9,blending:Fe,depthWrite:!1}),x=new Ot(new Te(3,16,16),p);x.rotation.x=Math.PI,x.position.y=-8;let m=new Ot(new Te(1.8,10,16),new Je({color:16777215,transparent:!0,opacity:.95,blending:Fe,depthWrite:!1}));m.rotation.x=Math.PI,m.position.y=-5,d.add(x,m),d.visible=!1,l.add(d);let g=new Ns(16756832,0,400,1.2);return g.position.y=-6,l.add(g),s.add(l),s.userData={rocket:l,flame:d,light:g,tower:o},Dn(s,[l,d]),s}function gM(){let s=$t(64,40),t=s.getContext("2d");for(let e=0;e<7;e++)t.fillStyle=e%2?"#ffffff":"#d8303f",t.fillRect(0,e*40/7,64,40/7+1);return t.fillStyle="#28408f",t.fillRect(0,0,28,22),se(s)}var Y=s=>document.getElementById(s);function gi(s){document.querySelectorAll(".screen").forEach(t=>{t.id===s?t.classList.add("on"):(!(s==="pause"||s==="results")||t.id!=="hud")&&t.classList.remove("on")})}function $i(s){Y(s).classList.remove("on")}var kc=class{constructor(){this.items=[],this.i=0,this.active=!1,this.custom=null,On.on(t=>{if(this.active&&!(this.custom&&this.custom(t)===!0))if(t==="ok"){let e=this.items[this.i];e&&($.click(),e.click())}else t==="back"?this.onBack&&this.onBack():["up","down","left","right"].includes(t)&&this.move(t)})}set(t,e=0,{custom:n=null,onBack:i=null}={}){this.items=t.filter(Boolean),this.custom=n,this.onBack=i,this.active=!0,this.focus(ke(e,0,this.items.length-1))}off(){this.active=!1,this.items.forEach(t=>t.classList.remove("focus"))}focus(t){this.items.forEach(n=>n.classList.remove("focus")),this.i=t;let e=this.items[t];e&&On.lastDevice!=="touch"&&e.classList.add("focus"),e&&e.scrollIntoView&&e.closest(".shop")&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}move(t){let e=this.items[this.i];if(!e)return;let n=e.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2,o=-1,a=1e9;this.items.forEach((l,c)=>{if(c===this.i)return;let h=l.getBoundingClientRect(),u=h.left+h.width/2,f=h.top+h.height/2,d=u-i,p=f-r;if(!(t==="left"?d<-4:t==="right"?d>4:t==="up"?p<-4:p>4))return;let m=Math.abs(t==="left"||t==="right"?d:p),g=Math.abs(t==="left"||t==="right"?p:d),y=m+g*2.2;y<a&&(a=y,o=c)}),o>=0&&($.move(),On.lastDevice=On.lastDevice==="touch"?"keys":On.lastDevice,this.focus(o))}},Bc=class{constructor(){this.toastT=0;for(let[i,r]of[["btnUp","up"],["btnDown","down"],["btnToot","ok"],["btnTurbo","turbo"],["btnCam","camera"],["btnPause","back"],["jl","left"],["jr","right"]])On.bind(Y(i),r);this.sc=Y("scout").getContext("2d");let t=null,e=0,n=Y("hud");window.addEventListener("pointerdown",i=>{!n.classList.contains("on")||i.target.closest("button,.lever,.jarrow,.panel")||(t=i.clientX,e=i.clientY)}),window.addEventListener("pointerup",i=>{if(t===null)return;let r=i.clientX-t,o=i.clientY-e;t=null,Math.abs(r)>30&&Math.abs(r)>Math.abs(o)&&On.emit(r<0?"left":"right")})}startLevel(t){this.g=t,document.body.classList.toggle("little",t.little);let e=Y("goal");e.innerHTML="";for(let n=0;n<t.goal;n++)e.appendChild(document.createElement("i"));this.setCarrots(0,0),this.setThrottle(t.little?1:2),this.turbo(!1),this.lastPrompt=null,this.setHearts(t.hearts,t.maxHearts),Y("hearts").style.display=t.little?"none":"",this.setLane(t.lane),Y("btnToot").innerHTML=t.little?"\u{1F430}<span>JUMP!</span>":"\u{1F4EF}<span>TOOT!</span>",this.buildScout(t),Y("nextStop").classList.remove("on"),t.mission&&this.mission(t.mission)}trip(t,e){let n=Y("trip");if(!n)return;if(t==null){this.tripOn&&n.classList.remove("on"),this.tripOn=!1;return}this.tripOn||n.classList.add("on"),this.tripOn=!0,e!==this.tripIcon&&(this.tripIcon=e,Y("tripPlace").textContent=e);let i=Math.round(t*1e3)/10;i!==this.tripPct&&(this.tripPct=i,Y("tripFill").style.width=i+"%",Y("tripLoco").style.left=`calc(${(i/100).toFixed(3)} * (100% - var(--u) * 5) + var(--u) * 2)`,n.classList.toggle("close",t>.8))}mission(t){let e=Y("nextStop");if(!t){e.classList.remove("on");return}let n={turtle:"\u{1F422}",giraffe:"\u{1F992}"}[t.kind]||"\u{1F430}",i=t.type==="baby"?"\u{1F37C}"+n:n.repeat(Math.min(4,t.members.length)),r=l=>l.place.name.replace(/^the /,""),o=l=>`<span class="dot" style="background:${Ws(l.color)}">${t.type==="space"&&l===t.dest?"\u{1F680}":l.place.icon}</span>`,a;t.done?a='<span class="mk">\u2B50</span><span class="mt">Mission complete!</span>':t.boarded<t.members.length?a=`<span class="mk">${t.type==="rescue"?"\u{1F198}":""}${i}</span><span class="mt">Pick up at</span>${o(t.from)}<span class="ar">\u279C</span>${o(t.dest)}`:a=`<span class="mk">${i}</span><span class="mt">Going to</span>${o(t.dest)}<b>${t.type==="space"?"Space!":r(t.dest)}</b>`,e.innerHTML=a,e.classList.add("on"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}delivered(t,e,n){let i=Y("goal").children[t-1];i&&(i.className="got",i.textContent={turtle:"\u{1F422}",giraffe:"\u{1F992}"}[n]||"\u{1F430}")}setCarrots(t,e){if(Y("carrotN").textContent=t,e){let n=Y("carrotPlus");n.textContent=(e>0?"+":"")+e,n.className="",n.offsetWidth,n.className="show"+(e<0?" minus":"")}}setThrottle(t){document.querySelectorAll("#notches div").forEach(e=>e.classList.toggle("on",+e.dataset.n===t))}setHearts(t,e,n){let i=Y("hearts"),r="";for(let o=0;o<e;o++)r+=`<span class="${o<t?"on":"off"}${n&&o===t-1?" pop":""}">${o<t?"\u2764\uFE0F":"\u{1F90D}"}</span>`;i.innerHTML=r,i.classList.remove("hurt"),i.offsetWidth,n||i.classList.add("hurt")}setLane(t){[...Y("lanes").children].forEach((n,i)=>n.classList.toggle("on",i===t))}countdown(t){let e=Y("countdown");e.textContent=t,e.className="countdown",e.offsetWidth,e.className="countdown on"}scoutSnap(){this.snapT=.35,(!this.g||!this.g.little)&&$.tone(1760,{type:"sine",peak:.025,rel:.05})}turbo(t){Y("speedlines").classList.toggle("on",t)}toast(t,e=""){let n=Y("toast");n.textContent=`${e} ${t}`,n.classList.add("on"),this.toastT=2.6}combo(t){let e=Y("combo");e.textContent=`x${t}`,e.className="combo",e.offsetWidth,e.className="combo on"+(t>=10?" party":t>=6?" hot":"")}hint(t){this.hintKind=t}prompt(t){if(t===this.lastPrompt)return;this.lastPrompt=t;let e=Y("prompt"),n=document.body.classList.contains("tv"),i={station:["\u2B05\uFE0F","Left track for the station!"],left:["\u2B05\uFE0F","Go LEFT!"],right:["\u27A1\uFE0F","Go RIGHT!"],toot:["\u{1F4EF}","TOOT TOOT!"],jump:["\u2B06\uFE0F",n?"Press A to JUMP!":"Tap JUMP!"],steer:["\u2194\uFE0F",n?"Press \u25C0 \u25B6 to change tracks!":"Swipe or tap \u2B05 \u27A1 to change tracks!"],go:["\u{1F7E2}","Press \u25B2 to GO!"],cheese:["\u{1F4F8}","Say cheese! TOOT!"]};if(!t){e.classList.remove("on");return}let r=document.body.classList.contains("tv"),[o,a]=i[t];this.g&&this.g.little&&(a={toot:"Press the horn!",go:"Here we go!",station:"Station!",jump:n?"Press A to JUMP!":"Tap JUMP!",left:"Go left!",right:"Go right!",steer:"Left and right!",cheese:"Say cheese!"}[t]),!r&&t==="toot"&&(a="Tap TOOT!"),!r&&t==="cheese"&&!(this.g&&this.g.little)&&(a="Say cheese! Tap TOOT!"),e.innerHTML=`<span class="ic">${o}</span><span class="tx">${a}</span>`,e.className=`prompt on k-${t}`}buildScout(t){let e=t.world,n=e.inner,i=t.main,r=2,o=16,a=2,l=o*2*r,c=Math.ceil(i.L/a),h=document.createElement("canvas");h.width=l,h.height=c;let u=h.getContext("2d"),f=null;try{f=e.innerCanvas.getContext("2d").getImageData(0,0,e.innerCanvas.width,e.innerCanvas.height)}catch{}let d=u.createImageData(l,c),p={},x=e.innerCanvas.width,m=e.innerCanvas.height;for(let g=0;g<c;g++){i.at(g*a,p);for(let y=0;y<l;y++){let M=o-(y+.5)/r,_=p.x+p.tz*M,w=p.z-p.tx*M,S=90,v=130,b=80;if(f){let A=Math.floor((_-n.minX)/n.size*x),R=Math.floor((w-n.minZ)/n.size*m);if(A>=0&&R>=0&&A<x&&R<m){let C=(R*x+A)*4;S=f.data[C],v=f.data[C+1],b=f.data[C+2]}}let P=((c-1-g)*l+y)*4;d.data[P]=S,d.data[P+1]=v,d.data[P+2]=b,d.data[P+3]=255}}u.putImageData(d,0,0);for(let g of[0,1,2]){let y=(o-(1-g)*xn)*r;u.fillStyle="rgba(120,90,60,0.85)",u.fillRect(y-4,0,8,c),u.fillStyle="rgba(230,230,240,0.95)",u.fillRect(y-3,0,1,c),u.fillRect(y+2,0,1,c)}this.scout={strip:h,rows:c,STEP:a,PXM:r,HALF:o,w:l}}drawScout(t){let e=this.sc,n=e.canvas.width,i=e.canvas.height,r=this.scout;if(!r)return;let o=320,a=30,l=o+a,c=i/l,h=n/r.w,u=t.cur.s-a;e.save(),e.fillStyle="#123",e.fillRect(0,0,n,i);let f=t.main.L,d=(C,U,I)=>{let O=r.rows-(C+U)/r.STEP;e.drawImage(r.strip,0,Math.max(0,O),r.w,U/r.STEP,0,I,n,U*c)},p=(u%f+f)%f,x=l,m=i;for(;x>0;){let C=Math.min(x,f-p);m-=C*c,d(p,C,m),x-=C,p=0}let g=C=>i-((C-u)%f+f)%f*c,y=C=>(r.HALF-C)*r.PXM*h;e.fillStyle="#ff9a1f";let M=t.carrotField,_=t.locoFwd.x,w=t.locoFwd.z;for(let C of M.items){if(!C.on)continue;let U=C.x-t.locoPos.x,I=C.z-t.locoPos.z,O=U*_+I*w;if(O<-20||O>o)continue;let z=U*w-I*_;Math.abs(z)>12||(e.beginPath(),e.arc(y(z+t.latCur),i-(O+a+7-t.offsets[0])*c,2.6,0,7),e.fill())}e.textAlign="center",e.textBaseline="middle";for(let C of t.stations){if(t.aheadMain(C.stopS)>o)continue;let I=g(C.stopS),O=t.hasBusiness(C);e.fillStyle=Ws(C.color),e.globalAlpha=O?.9:.5,e.fillRect(0,I-14,y(xn)-10,28),e.globalAlpha=1,e.font="20px sans-serif",e.fillText("\u{1F689}",14,I)}let S=t.t;for(let C of t.rows){let U=t.aheadMain(C.s);if(!(U>o||!C.seen))for(let I of C.items){if(I.state!=="on")continue;let O=y(I.lat),z=g(C.s);I.lane===t.lane&&U<200&&!C.passed&&(e.fillStyle=`rgba(255,60,80,${.45+Math.sin(S*10)*.25})`,e.beginPath(),e.arc(O,z,17,0,7),e.fill()),e.font="22px sans-serif",e.fillText(I.animal?Oc[I.kind]||"\u2757":ia[I.kind].emoji,O,z)}}let v=t.satEvent;v&&(v.phase==="open"||v.phase==="coming")&&t.aheadMain(v.s)<o&&(e.fillStyle=`rgba(150,230,255,${.35+Math.sin(S*5)*.15})`,e.beginPath(),e.arc(n/2,g(v.s),28,0,7),e.fill());let b=i-a*c,P=y(t.latCur);e.fillStyle="#ff3d8f",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(P,b-14),e.lineTo(P-9,b+8),e.lineTo(P+9,b+8),e.closePath(),e.fill(),e.stroke();let A=S*.33%1*i,R=e.createLinearGradient(0,A-30,0,A);R.addColorStop(0,"rgba(120,230,255,0)"),R.addColorStop(1,"rgba(120,230,255,0.35)"),e.fillStyle=R,e.fillRect(0,A-30,n,30),this.snapT>0&&(e.fillStyle=`rgba(255,255,255,${this.snapT*1.6})`,e.fillRect(0,0,n,i)),e.restore()}update(t,e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&Y("toast").classList.remove("on"));let n=Y("powerArc");n.style.strokeDashoffset=String(119.4*(1-t.power)),Y("powerRing").classList.toggle("ready",t.power>=1),Y("btnTurbo").classList.toggle("ready",t.power>=1&&t.turboT<=0);let i=null;t.state==="play"&&(t.cheesePrompt?i="cheese":t.jumpPrompt?i="jump":t.dodgePrompt?i=t.dodgePrompt:t.stopPrompt?i=t.stopPrompt:t.tootPrompt?i="toot":this.hintKind==="steer"||this.hintKind==="jump"?i=this.hintKind:t.dwell&&t.dwell.phase==="ready"&&!t.little&&(i="go")),this.prompt(i),Y("btnToot").classList.toggle("call",i==="toot"||i==="cheese"||i==="jump"),Y("jl").classList.toggle("call",i==="left"||i==="station"),Y("jr").classList.toggle("call",i==="right"),Y("junction").classList.toggle("on",!t.little&&(t.state==="play"||t.state==="intro")),this.snapT>0&&(this.snapT-=e),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=1/20,this.drawScout(t))}};var Cm="bunnyExpress.photos",xM=30;function Pm(){try{return JSON.parse(localStorage.getItem(Cm))||[]}catch{return[]}}var yM=16e5;function zc(s){let t=()=>{let n=Pm();n.unshift(s),n=n.slice(0,xM);let i=0,r=0;for(let o of n){if(i+=(o.data?o.data.length:0)+200,i>yM)break;r++}n=n.slice(0,Math.max(1,r));for(let o=0;o<4&&n.length;o++)try{localStorage.setItem(Cm,JSON.stringify(n));return}catch{n=n.slice(0,Math.floor(n.length/2))}},e=window.requestIdleCallback||(n=>setTimeout(n,1));return setTimeout(()=>e(t,{timeout:4e3}),1500),!0}var Hc=class{constructor(t){this.app=t}open(t,e){this.app.mode="album",gi("album");let n=Y("albumGrid"),i=Pm().filter(a=>a.who===t.id);Y("albumCount").textContent=i.length?`${i.length} photo${i.length>1?"s":""} from space`:"",n.innerHTML="",i.length||(n.innerHTML=`<div class="album-empty"><div>\u{1F6F0}\uFE0F</div>No space photos yet!<br><small>In a level, watch for the satellite's glowing light on the track. Drive into it and TOOT to say cheese!</small></div>`);let r=i.map((a,l)=>{let c=document.createElement("button");c.className="snap",c.style.setProperty("--tilt",`${l*37%9-4}deg`);let h=new Date(a.at);return c.innerHTML=`<img src="${a.data}" alt=""><span>${a.flag||""} ${a.name||""}<small>${a.icon||"\u{1F6F0}\uFE0F"} ${a.sat||""} \xB7 ${h.toLocaleDateString()}</small></span>`,c.onclick=()=>{let u=!c.classList.contains("big");n.querySelectorAll(".snap.big").forEach(f=>f.classList.remove("big")),c.classList.toggle("big",u),$.pop(),u&&Zt(`${t.name}'s train in ${a.name}, from space!`)},n.appendChild(c),c}),o=()=>{$i("album"),e()};Y("albumBack").onclick=o,this.app.nav.set([...r,Y("albumBack")],0,{onBack:()=>{let a=n.querySelector(".snap.big");a?a.classList.remove("big"):o()}}),$.whoosh()}};var sa=16,vM=170,Im=Kn.filter(s=>s.kind==="camera"),Gc=class{constructor(t){this.g=t;let e=t.scene;this.pick=Im[(t.level.loop.seed||0)%Im.length],this.obj=Br("camera",this.pick.color),this.obj.scale.setScalar(5),this.obj.visible=!1,e.add(this.obj),this.phase="idle",this.t=0,this.next=1/0,this.center=new L,this.from=new L,this.to=new L,this.taken=0,this.beamMat=new Ue({uniforms:{uT:{value:0},uOp:{value:0},uCol:{value:new Mt(12578815)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float a = uOp * (0.10 + 0.32 * pow(1.0 - vUv.y, 1.5)) * (0.7 + 0.3 * sin(vUv.y * 40.0 + uT * 7.0));
          a *= 0.6 + 0.4 * sin(vUv.x * 6.2832 * 6.0 - uT * 2.0) * 0.5 + 0.2;
          gl_FragColor = vec4(uCol, a);
        }`,transparent:!0,depthWrite:!1,side:Ce,blending:Fe,fog:!1});let n=new bt(1.4,sa,1,40,1,!0);if(n.translate(0,-.5,0),this.beam=new Ot(n,this.beamMat),this.beam.visible=!1,this.beam.frustumCulled=!1,e.add(this.beam),this.spotMat=new Ue({uniforms:{uT:{value:0},uOp:{value:0},uIn:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform float uIn; varying vec2 vUv;
        void main(){
          float r = length(vUv);
          if (r > 1.0) discard;
          float ang = atan(vUv.y, vUv.x);
          float ring = smoothstep(0.80, 0.86, r) * (1.0 - smoothstep(0.95, 1.0, r));
          float dash = step(0.0, sin(ang * 12.0 + uT * 3.0)) * smoothstep(0.66, 0.7, r) * (1.0 - smoothstep(0.74, 0.78, r));
          float fill = (1.0 - smoothstep(0.0, 0.85, r)) * (0.18 + 0.1 * sin(uT * 5.0));
          float pulse = smoothstep(0.0, 0.04, abs(r - fract(uT * 0.6)) ) ;
          vec3 c = mix(vec3(0.55, 0.9, 1.0), vec3(1.0, 0.85, 0.3), uIn);
          float a = (ring * 0.95 + dash * 0.8 + fill + (1.0 - pulse) * 0.35 * (1.0 - r)) * uOp;
          gl_FragColor = vec4(c, a);
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),this.spot=new Ot(new pn(2*sa+4,2*sa+4).rotateX(-Math.PI/2),this.spotMat),this.spot.visible=!1,this.spot.renderOrder=2,e.add(this.spot),this.skySats=[],t.world.T.night)for(let i=0;i<4;i++){let r=new dn(new sn({map:Ln(),color:16774877,transparent:!0,depthWrite:!1,fog:!1,blending:Fe}));r.scale.setScalar(55),e.add(r);let o=new L(Math.random()-.5,Math.random()*.3,Math.random()-.5).normalize(),a=new L().randomDirection().cross(o).normalize();this.skySats.push({sp:r,axis:o,start:a,speed:.025+Math.random()*.03,ph:Math.random()*6.28})}this.introSaid=!1}get open(){return this.phase==="open"}update(t){let e=this.g;this.t+=t,this.beamMat.uniforms.uT.value=this.t,this.spotMat.uniforms.uT.value=this.t,Hr(this.obj,this.t);for(let n of this.skySats){let i=n.ph+this.t*n.speed,r=n.start.clone().applyAxisAngle(n.axis,i);n.sp.visible=r.y>.05,n.sp.position.copy(e.locoPos).addScaledVector(r,5e3)}if(e.state==="intro"){let n=e.locoPos,i=e.locoFwd,r=new L(i.z,0,-i.x);this.obj.visible=!0,this.obj.scale.setScalar(6),this.obj.position.copy(n).addScaledVector(i,-48).addScaledVector(r,26),this.obj.position.y+=1150+Math.sin(this.t)*3,this.obj.rotation.set(-1.1,Math.atan2(i.x,i.z),0),this.introSaid||(this.introSaid=!0,e.hud.toast("Zooming down from space!","\u{1F6F0}\uFE0F"),$.satBeeps());return}if(this.introSaid===!0&&(this.introSaid="done",this.obj.visible=!1,this.obj.scale.setScalar(5),this.obj.rotation.set(0,0,0)),e.state!=="play"){e.cheesePrompt=!1;return}if(this.phase==="idle"){e.dwell||(this.next-=t),this.next<=0&&!e.dwell&&!e.cur.branch&&e.v>1&&this.begin();return}if(this.phase==="coming"){let n=pi(ke(this.t0/4.5,0,1));this.t0+=t,this.obj.position.lerpVectors(this.from,this.to,n),this.obj.position.y+=Math.sin(n*Math.PI)*120,this.face(),this.t0>4.5&&(this.phase="open",this.t0=0,this.inT=0,this.wasIn=!1,$.satBeeps(),this.beam.visible=this.spot.visible=!0);return}if(this.phase==="open"){this.t0+=t;let n=ke(this.t0/.8,0,1);this.beamMat.uniforms.uOp.value=n,this.spotMat.uniforms.uOp.value=n,this.obj.position.copy(this.to),this.obj.position.y+=Math.sin(this.t*1.3)*2,this.face(),this.placeBeam();let i=this.center,r=Math.hypot(e.midPos.x-i.x,e.midPos.z-i.z),o=Math.hypot(e.locoPos.x-i.x,e.locoPos.z-i.z),a=r<sa+3||o<sa-2;this.spotMat.uniforms.uIn.value=a?1:0,e.cheesePrompt=a,a?(this.wasIn=!0,this.inT+=t,e.little&&this.inT>.9&&this.snap()):this.wasIn?this.miss("Whoops, we zoomed past the light! It will come back soon."):this.t0>(e.little?70:50)&&this.miss("The satellite had to go. It will come back soon!");return}if(this.phase==="leaving"){this.t0+=t;let n=pi(ke(this.t0/4,0,1)),i=ke(1-this.t0/.6,0,1);this.beamMat.uniforms.uOp.value=i,this.spotMat.uniforms.uOp.value=i,i<=0&&(this.beam.visible=this.spot.visible=!1),this.obj.position.lerpVectors(this.to,this.away,n),this.face(),this.t0>4&&(this.obj.visible=!1,this.phase="idle")}}begin(){let t=this.g,e=t.main,n=t.cur.s+(t.little?150:200);for(let a=0;a<4;a++){let l=!1;for(let c of t.stations)Math.abs(e.wrap(c.stopS-n+e.L/2)-e.L/2)<55&&(n+=70,l=!0);for(let c of t.rows||[])Math.abs(e.wrap(c.s-n+e.L/2)-e.L/2)<50&&(n+=60,l=!0);if(!l)break}n=e.wrap(n),this.s=n;let i=e.at(n);this.center.set(i.x,i.y,i.z),this.to.set(i.x,i.y+vM,i.z);let r=Math.random()*Math.PI*2;this.from.set(i.x+Math.cos(r)*1100,i.y+520,i.z+Math.sin(r)*1100),this.away=new L(i.x-Math.cos(r)*1300,i.y+700,i.z-Math.sin(r)*1300),this.obj.position.copy(this.from),this.obj.visible=!0,this.phase="coming",this.t0=0;let o=this.pick.name==="WorldView-3"?"World View 3":this.pick.name;t.hud.toast(`${this.pick.name} is coming to take our picture!`,"\u{1F6F0}\uFE0F"),Zt(t.little?"A satellite is coming! Drive into the light!":`${o} is coming to take our picture! Drive into the light and toot!`),$.satBeeps()}face(){let t=this.g.cam.position,e=this.obj.position;this.obj.rotation.set(0,Math.atan2(t.x-e.x,t.z-e.z),0)}placeBeam(){let t=this.obj.position,e=this.center,n=t.y-1.8*5-(e.y+.3);this.beam.position.set(e.x,t.y-1.8*5,e.z),this.beam.scale.set(1,n,1),this.spot.position.set(e.x,e.y+.45,e.z)}miss(t){let e=this.g;e.cheesePrompt=!1,e.hud.toast(t,"\u{1F6F0}\uFE0F"),e.little||Zt(t),$.oops(),this.leave(e.little?18:24)}leave(t){this.phase="leaving",this.t0=0,this.next=t}toot(){return this.phase!=="open"||!this.g.cheesePrompt?!1:(this.snap(),!0)}snap(){let t=this.g;t.cheesePrompt=!1;let e=this.capture();$.shutter(),Y("flash").classList.remove("on"),Y("flash").offsetWidth,Y("flash").classList.add("on"),this.taken++,t.addCarrots(10,"Say cheese!"),t.fx.confettiBurst(t.midPos.x,t.midPos.y+4,t.midPos.z,60,12),t.fx.sparkle(t.midPos.x,t.midPos.y+6,t.midPos.z,40,{r:.7,g:.95,b:1},16);for(let n of t.riders)n.obj&&n.obj.userData.rig&&(n.obj.userData.rig.mood="cheer");if(setTimeout(()=>{$.cheer(),Zt(t.little?"Click! Say cheese!":"Click! A picture from space! Great job!")},350),e){let n=t.level;Y("polImg").src=e.big,Y("polImg").style.display="";let i=Y("polaroid").querySelector("canvas");i&&i.remove(),Y("polText").innerHTML=`\u{1F4F8} ${n.flag} ${n.name}<small>taken by \u{1F6F0}\uFE0F ${this.pick.name}</small>`;let r=Y("polaroid");r.classList.remove("in"),r.offsetWidth,r.classList.add("in"),zc({who:t.prof.id,level:n.id,name:n.name,flag:n.flag,sat:this.pick.name,data:e.small,at:Date.now()})}this.leave(t.little?40:60)}capture(){let t=this.g,e=t.app.renderer,n=e.domElement,i=n.width,r=n.height,o=t.midPos,a=new Ge(30,i/r,20,4e3);a.position.set(o.x,o.y+150,o.z),a.up.copy(t.locoFwd),a.lookAt(o.x,o.y,o.z);let l=[this.beam,this.spot,this.obj],c=l.map(d=>d.visible);l.forEach(d=>{d.visible=!1});let h=t.scene.fog,u=h&&h.density;h&&(h.density=u*.2);let f=null;try{e.render(t.scene,a);let d=Math.min(i,r)*.86,p=$t(560),x=p.getContext("2d");x.drawImage(n,(i-d)/2,(r-d)/2,d,d,0,0,560,560),_M(x,560,t,this.pick);let m=$t(320);m.getContext("2d").drawImage(p,0,0,320,320),f={big:p.toDataURL("image/jpeg",.88),small:m.toDataURL("image/jpeg",.8)}}catch{f=null}return h&&(h.density=u),l.forEach((d,p)=>{d.visible=c[p]}),f}dispose(){for(let t of[this.obj,this.beam,this.spot,...this.skySats.map(e=>e.sp)])t.parent&&t.parent.remove(t);this.g.cheesePrompt=!1}};function _M(s,t,e,n){let i=e.level,r=i.lat-e.midPos.z/111320,o=i.lon+e.midPos.x/(111320*Math.cos(i.lat*Math.PI/180));s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let a=18,l=46;for(let[f,d,p,x]of[[a,a,1,1],[t-a,a,-1,1],[a,t-a,1,-1],[t-a,t-a,-1,-1]])s.beginPath(),s.moveTo(f,d+x*l),s.lineTo(f,d),s.lineTo(f+p*l,d),s.stroke();let c=s.createLinearGradient(0,t-90,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=c,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.textBaseline="alphabetic",s.fillText(`\u{1F6F0}\uFE0F ${n.name}`,30,t-46),s.font="500 17px Fredoka, sans-serif";let h=r>=0?"N":"S",u=o>=0?"E":"W";s.fillText(`${Math.abs(r).toFixed(4)}\xB0${h}  ${Math.abs(o).toFixed(4)}\xB0${u}`,30,t-24),s.textAlign="right",s.fillText(new Date().toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),t-30,t-24),s.textAlign="left",s.fillStyle="#ff3b5c",s.beginPath(),s.arc(t-40,40,8,0,7),s.fill()}var Dm=["bunny","turtle","giraffe"],Vc={bunny:"\u{1F430}",turtle:"\u{1F422}",giraffe:"\u{1F992}"},MM=380,uf=new L(30,0,-3),ms=new L,Qn=new L,bM={},Nm=["All aboard! Next stop, the rocket!","Rocket launch! Five! Four! Three! Two! One! Blast off!","We are in space! Put our friends in the circle and press the button!","We are in space! Press the button to take a picture!","Look! Our friends are waving at us!","Look! There is our train!","Click! Got it!","Whoops! Let's go around again!","Time to go home! Here comes the parachute!","Welcome home, space explorers! Mission complete!",...Dm.map(s=>`Space mission! The ${s} family wants to go to space!`)],Wc=class{constructor(t){this.g=t,this.active=!1,this.pose=null,this.focus=new L,this.el=Y("space");let e=(n,i)=>{let r=Y(n);r&&(r.onpointerdown=o=>{o.preventDefault(),t.onAction(i)})};e("spSnap","ok"),e("spL","left"),e("spR","right")}prepare(t){let e=t.dest;e.rocket||(e.rocket=AM(),e.rocket.position.copy(uf),e.group.add(e.rocket)),t.rocket=e.rocket;let n=t.rocket.userData;n.ship.position.y=0,n.ship.rotation.set(0,0,0),n.ship.visible=!0,n.flame.visible=!1,n.chute.visible=!1,t.rocket.visible=!0}seatFor(t,e){let n=e.rocket.userData,i=e.members.length,r=e.members.indexOf(t),o=new Ie,a=r/i*Math.PI*2+.6;return o.position.set(Math.cos(a)*.85,n.seatY,Math.sin(a)*.85),o.rotation.y=Math.PI/2-a+Math.PI,n.ship.add(o),t.spaceScale=(t.kind==="giraffe"?.36:.5)*(t.size||1),o}launch(t,e){let n=this.g;this.active=!0,this.m=t,this.st=e,this.phase="count",this.t=0,this.shown=0,this.snaps=0,this.camFrom={pos:n.camPos.clone(),look:n.camLook.clone()},this.pose={pos:n.camPos.clone(),look:n.camLook.clone(),up:new L(0,1,0),fov:n.fov||56},Zt("Rocket launch! Five! Four! Three! Two! One! Blast off!"),n.hud.toast("Rocket launch!","\u{1F680}"),document.body.classList.add("inspace");for(let i of t.members)i.obj.userData.rig&&(i.obj.userData.rig.mood="wave");this.targets=[],setTimeout(()=>{this.active&&this.phase!=="orbit"&&this.buildTargets()},400)}buildTargets(){let t=this.g,e=this.m,n=this.st,i=t.main,r=Dm.filter(c=>c!==e.kind);this.targets=[];let o=(c,h,u)=>{let f=i.wrap(n.stopS+c),d=this.frame(f,h,new L);this.targets.push(Lm(t,d,u,this.dirAt(f,new L),3+this.targets.length*7)),this.targets[this.targets.length-1].s=c,this.targets[this.targets.length-1].lat=h};o(470,46,r[0]),o(250,-46,r[1]);let a=Lm(t,t.midPos.clone(),"train",this.dirAt(n.stopS,new L));a.s=0,a.lat=0,this.targets.push(a);let l=t.app.renderer;for(let c of this.targets){c.group.traverse(h=>{let u=h.material;u&&u.map&&l.initTexture&&l.initTexture(u.map)});try{l.compileAsync&&l.compileAsync(c.group,t.cam,t.scene).catch(()=>{})}catch{}}}rocketWorld(t){return this.m.rocket.userData.ship.getWorldPosition(t)}update(t){if(!this.active)return;let e=this.g;this.t+=t;let n=this.m,i=n.rocket.userData;for(let o of n.members)Pi(o.obj,t);let r=this.pose;if(this.phase==="count"){let o=5-Math.floor(this.t*.95);o!==this.shown&&o>=1&&(this.shown=o,e.hud.countdown(String(o)),$.tone(660,{type:"square",peak:.08,rel:.15}));let a=this.rocketWorld(ms),l=pi(ke(this.t/2,0,1));Qn.copy(a).y+=7,r.look.lerpVectors(this.camFrom.look,Qn,l),Qn.copy(this.camFrom.pos).sub(a).setY(0).normalize().multiplyScalar(42).add(a),Qn.y=a.y+16,r.pos.lerpVectors(this.camFrom.pos,Qn,l),this.t>5.3&&(this.phase="launch",this.t=0,this.vy=0,i.flame.visible=!0,e.hud.countdown("BLAST OFF! \u{1F680}"),$.whoosh(),$.firework(),e.shake=.7,this.launchCam=r.pos.clone());return}if(this.phase==="launch"){this.vy+=t*(8+this.t*14),i.ship.position.y+=this.vy*t,i.ship.rotation.y+=t*.8,i.flame.scale.set(1+Math.sin(e.t*40)*.15,1+Math.sin(e.t*33)*.25+Math.min(1.2,this.t*.4),1);let o=this.rocketWorld(ms);this.puffT=(this.puffT||0)-t,this.puffT<=0&&this.t<2.2&&(this.puffT=.07,e.fx.puff(o.x+(Math.random()-.5)*3,o.y-2,o.z+(Math.random()-.5)*3,{vy:-2,vx:(Math.random()-.5)*14,vz:(Math.random()-.5)*14,big:1.6})),Math.random()<.5&&e.fx.sparkle(o.x,o.y-3,o.z,2,{r:1,g:.75,b:.3},4),r.look.copy(o).y+=4,r.pos.copy(this.launchCam),r.pos.y+=Math.max(0,o.y-this.launchCam.y-10)*.75,this.t>4.2&&this.toSpace();return}if(this.phase==="orbit")return this.updateOrbit(t);if(this.phase==="down"){let o=ke(this.t/7,0,1),a=mn(140,0,1-Math.pow(1-o,1.6));i.ship.position.y=a,i.ship.rotation.z=Math.sin(this.t*1.6)*.08*(1-o),i.chute.rotation.y+=t*.4;let l=this.rocketWorld(ms);r.look.copy(l).y+=8,Qn.copy(this.landCam),r.pos.lerp(Qn,1-Math.exp(-3*t)),o>=1&&(this.phase="out",this.t=0,i.chute.visible=!1,$.boing(),e.fx.confettiBurst(l.x,l.y+6,l.z,120,14),e.fx.sparkle(l.x,l.y+4,l.z,40),this.hopOut());return}if(this.phase==="out"){let o=this.rocketWorld(ms);Qn.copy(o),Qn.y+=4,r.look.lerp(Qn,1-Math.exp(-2*t)),this.t>1.2&&this.outDone&&this.end()}}toSpace(){let t=this.g,e=this.m;this.flash(),e.rocket.userData.ship.visible=!1,e.rocket.userData.flame.visible=!1,this.phase="orbit",this.t=0,(!this.targets||!this.targets.length)&&this.buildTargets();for(let i of this.targets)t.scene.add(i.group);this.ti=0,this.ds=640,this.lat=0,this.latWant=0,this.inT=0,this.saidLook=-1,this.introT=0;let n=t.scene.fog;n&&(this.fogWas=n.density,n.density*=.3),this.el.classList.add("on"),this.el.classList.toggle("little",t.little),this.renderChecklist(),$.satBeeps(),Zt(t.little?"We are in space! Press the button to take a picture!":"We are in space! Put our friends in the circle and press the button!"),Y("spFaces").textContent=e.members.map(i=>Vc[i.kind]||"\u{1F430}").join("")}frame(t,e,n){let i=this.g.main.at(t,bM),r=this.dirAt(t,Qn),o=ms.set(-r.z,0,r.x);return n.set(i.x,0,i.z).addScaledVector(o,e),n.y=this.g.world.groundAt(n.x,n.z),n}dirAt(t,e){let n=this.g.main.at(t,{});return e.set(-n.tx,0,-n.tz).normalize()}updateOrbit(t){let e=this.g,n=this.pose,i=this.targets[this.ti];for(let p of this.targets)SM(p,e.t,t);let r=i?Math.abs(this.ds-i.s):999,o=r<70?e.little?9:16:34;this.introT+=t,this.introT>2.2&&(this.ds-=o*t),e.little&&i&&(this.latWant=i.lat!==void 0?i.lat:i.latP),this.lat=gn(this.lat,this.latWant,4,t);let a=e.main.wrap(this.st.stopS+this.ds),l=this.frame(a,this.lat,this.focus),c=this.dirAt(a,Qn),h=mn(1300,MM,pi(ke(this.introT/2.2,0,1)));if(ms.copy(l).addScaledVector(c,-h*.28),ms.y+=h,n.pos.lerp(ms,this.introT<.1?1:1-Math.exp(-5*t)),n.look.lerp(l,this.introT<.1?1:1-Math.exp(-6*t)),n.up.set(0,1,0),n.fov=42,!i)return;let u=Math.hypot(i.pos.x-l.x,i.pos.z-l.z),f=e.little?46:30,d=u<f;this.inside=d,this.el.classList.toggle("lock",d),this.saidLook!==this.ti&&r<190&&(this.saidLook=this.ti,Zt(i.kind==="train"?"Look! There is our train!":"Look! Our friends are waving at us!")),d?(this.inT+=t,e.little&&this.inT>1.6&&this.snap()):this.inT=0,this.ds<i.s-80&&(Zt("Whoops! Let's go around again!"),this.flash(),this.ds=i.s+230,this.introT=2.2)}onAction(t){this.phase==="orbit"&&(t==="ok"?this.inside?this.snap():($.shutter(),this.flash(),this.g.hud.toast("Put them in the circle!","\u{1F3AF}")):(t==="left"||t==="right")&&!this.g.little&&(this.latWant=ke(this.latWant+(t==="left"?-22:22),-90,90),$.move()))}snap(){let t=this.g,e=this.targets[this.ti];if(!e||e.snapped)return;e.snapped=!0,this.inside=!1,this.el.classList.remove("lock"),$.shutter(),this.flash();let n=this.capture(e);this.snaps++,t.addCarrots(8,"Click!");for(let i of e.members)i.userData.rig&&(i.userData.rig.mood="cheer");if(e.ring.material.color.set(6160266),e.sprite.material.opacity=.5,setTimeout(()=>{$.cheer(),Zt("Click! Got it!")},300),n){let i=t.level,r=e.kind==="train"?"Our train":`The ${e.kind} family`,o=Y("polImg"),a=o.parentNode.querySelector("canvas");a&&a.remove(),n.big.className="polCv",o.style.display="none",o.after(n.big),Y("polText").innerHTML=`\u{1F4F8} ${r}<small>taken from space by the ${Vc[this.m.kind]} ${this.m.kind} family</small>`;let l=Y("polaroid");l.classList.remove("in"),l.offsetWidth,l.classList.add("in");let c={who:t.prof.id,level:i.id,name:`${r} \xB7 ${i.name}`,flag:i.flag,sat:`${this.m.kind} family's rocket`,icon:"\u{1F680}",at:Date.now()};setTimeout(()=>{let h=$t(320);h.getContext("2d").drawImage(n.big,0,0,320,320),h.toBlob(u=>{if(!u)return;let f=new FileReader;f.onload=()=>{c.data=f.result,zc(c)},f.readAsDataURL(u)},"image/jpeg",.8)},900)}this.ti++,this.renderChecklist(),this.ti>=this.targets.length&&setTimeout(()=>this.goHome(),3200)}renderChecklist(){Y("spList").innerHTML=this.targets.map((t,e)=>`<span class="${t.snapped?"got":e===this.ti?"now":""}">${t.kind==="train"?"\u{1F682}":Vc[t.kind]}</span>`).join("")}goHome(){if(this.phase!=="orbit")return;let t=this.g,e=this.m;this.flash(),this.el.classList.remove("on","lock");for(let r of this.targets)r.group.parent&&r.group.parent.remove(r.group);this.targets=[],t.scene.fog&&this.fogWas&&(t.scene.fog.density=this.fogWas);let n=e.rocket.userData;n.ship.visible=!0,n.ship.rotation.set(0,0,0),n.ship.position.y=140,n.chute.visible=!0,n.flame.visible=!1,this.phase="down",this.t=0;let i=e.rocket.getWorldPosition(new L);this.landCam=this.camFrom.pos.clone().sub(i).setY(0).normalize().multiplyScalar(46).add(i),this.landCam.y=i.y+14,this.pose.pos.copy(this.landCam),this.pose.pos.y+=60,this.pose.look.copy(i).y+=140,this.pose.fov=56,Zt("Time to go home! Here comes the parachute!")}hopOut(){let t=this.g,e=this.m,n=e.members.length;e.members.forEach((i,r)=>{setTimeout(()=>{let o=new Ie;o.position.set(uf.x-6+r%2*1.6,1.3,uf.z-4-r*2.4),o.rotation.y=-Math.PI/2,this.st.group.add(o),$.boing(),t.tween(i.obj,o,.55,4,()=>{i.obj.scale.setScalar(i.size||1),i.obj.userData.rig.mood="cheer",i.state="arrived",--n===0?(e.arrived=e.members.length,t.missionDone(e,i),this.outDone=!0,setTimeout(()=>e.members.forEach(a=>{a.leaveT=0}),2600)):(t.addCarrots(2),$.hop())})},r*380)})}end(){this.active=!1,this.pose=null,this.phase="idle",document.body.classList.remove("inspace")}flash(){let t=Y("flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}capture(t){let e=this.g,n=e.app.renderer,i=n.domElement,r=i.width,o=i.height,a=new Ge(38,r/o,1,3e3),l=t.pos,c=t.dir,h=t.kind==="train"?46:21;a.position.copy(l).addScaledVector(c,-h),a.position.y+=h*(t.kind==="train"?.8:.75),a.lookAt(l.x,l.y+(t.kind==="train"?2:3),l.z);let u=[t.ring,t.sprite];u.forEach(x=>{x.visible=!1});let f=e.scene.fog,d=f&&f.density;f&&(f.density=d*.2);let p=null;try{n.render(e.scene,a);let x=Math.min(r,o)*.92,m=$t(560),g=m.getContext("2d");g.drawImage(i,(r-x)/2,(o-x)/2,x,x,0,0,560,560),TM(g,560,e,t,this.m.kind),p={big:m}}catch{p=null}return f&&(f.density=d),u.forEach(x=>{x.visible=!0}),p}dispose(){if(this.targets)for(let t of this.targets)t.group.parent&&t.group.parent.remove(t.group);this.active&&this.g.scene.fog&&this.fogWas&&(this.g.scene.fog.density=this.fogWas),this.el.classList.remove("on","lock"),document.body.classList.remove("inspace"),this.active=!1}};function Lm(s,t,e,n,i=1){let r=new ct;r.position.copy(t);let o=[];if(e!=="train"){let c=N(new bt(8,8,.25,40),new Dt({map:EM(),roughness:.9}),{cast:!1,receive:!0});c.position.y=.15,r.add(c);let h=["mom","dad","kid","baby"],u=[1.6,1.75,1,.85];h.forEach((f,d)=>{let p=Ys(e,f,400+i*5+d,u[d]);p.position.set((d-1.5)*3.4,.3,d>=2?1.6:0),p.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),p.userData.rig&&(p.userData.rig.mood="wave"),r.add(p),o.push(p)}),r.rotation.y=Math.atan2(-n.x,-n.z)}let a=new Ot(new Ls(e==="train"?26:15,e==="train"?30:18.5,48).rotateX(-Math.PI/2),new Je({color:16769357,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}));a.position.y=1,a.renderOrder=3,r.add(a);let l=new dn(new sn({map:wM(e==="train"?"\u{1F682}":Vc[e]),depthWrite:!1,fog:!1}));return l.scale.setScalar(26),l.position.y=30,r.add(l),{group:r,members:o,ring:a,sprite:l,kind:e,pos:t.clone(),dir:n.clone(),latP:0}}function SM(s,t,e){for(let i of s.members)Pi(i,e);let n=1+Math.sin(t*4)*.06;s.ring.scale.set(n,1,n),s.ring.material.opacity=.55+Math.sin(t*5)*.3,s.sprite.position.y=30+Math.sin(t*2.5)*3}function EM(){let s=$t(64),t=s.getContext("2d"),e=["#ff5f7e","#ffffff"];for(let n=0;n<8;n++)for(let i=0;i<8;i++)t.fillStyle=e[(n+i)%2],t.fillRect(n*8,i*8,8,8);return se(s)}function wM(s){let t=$t(128),e=t.getContext("2d");return e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.lineWidth=6,e.strokeStyle="#ffd23f",e.stroke(),e.font="80px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,64,70),se(t)}function TM(s,t,e,n,i){let r=e.level;s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let o=18,a=46;for(let[c,h,u,f]of[[o,o,1,1],[t-o,o,-1,1],[o,t-o,1,-1],[t-o,t-o,-1,-1]])s.beginPath(),s.moveTo(c,h+f*a),s.lineTo(c,h),s.lineTo(c+u*a,h),s.stroke();let l=s.createLinearGradient(0,t-90,0,t);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=l,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.fillText("\u{1F680} Hello from space!",30,t-46),s.font="500 17px Fredoka, sans-serif",s.fillText(`${r.flag||""} ${r.name} \xB7 by the ${i} family`,30,t-22),s.font="30px sans-serif",s.fillText("\u2B50",t-62,58)}function AM(){let s=new ct,t=new ct,e=xt(16514038,{rough:.3}),n=xt(16731486,{rough:.32}),i=xt(4164863,{rough:.35}),r=xt(2764090,{rough:.5,metal:.3}),o=N(new bt(5.2,5.6,.7,32),xt(13223615,{rough:.9}),{receive:!0});o.position.y=.35,s.add(o);let a=N(new Ne(4.4,.18,6,40).rotateX(Math.PI/2),xt(16765503,{rough:.6}),{cast:!1});a.position.y=.72,s.add(a);let l=[];for(let R=0;R<=14;R++){let C=R/14*7.2,U=1.35+Math.sin(R/14*Math.PI*.95+.15)*1;l.push(new ot(U,C))}let c=N(new Is(l,28),e);c.position.y=1.6,t.add(c);for(let[R,C]of[[3.2,n],[5.6,i]]){let U=N(new Ne(2.33,.22,8,32).rotateX(Math.PI/2),C);U.position.y=R+1.6,t.add(U)}let h=N(new bt(1,1.4,1.2,20),r);h.position.y=1.2,t.add(h);for(let R=0;R<3;R++){let C=R/3*Math.PI*2,U=N(new Le(.4,3.4,2),n);U.position.set(Math.cos(C)*2.2,2.2,Math.sin(C)*2.2),U.rotation.y=-C,U.rotation.z=0,t.add(U);let I=N(new ie(.45,12,8),n);I.position.set(Math.cos(C)*2.6,.7,Math.sin(C)*2.6),t.add(I)}let u=8.8,f=N(new bt(1.9,1.9,.3,28),i);f.position.y=u-.15,t.add(f);let d=new Ot(new ie(2.05,32,18,0,Math.PI*2,0,Math.PI*.62),new Dt({color:12577279,transparent:!0,opacity:.28,roughness:.05,metalness:.1,depthWrite:!1}));d.position.y=u-.6,d.scale.y=1.25,d.renderOrder=2,t.add(d);let p=N(new Ne(1.98,.2,8,32).rotateX(Math.PI/2),n);p.position.y=u-.1,t.add(p);let x=N(new bt(.06,.06,1.4,6),r);x.position.y=u+2.7,t.add(x);let m=N(new ie(.28,12,8),xt(16765503,{emissive:16757504}));m.position.y=u+3.45,t.add(m);let g=new ct,y=new Ot(new Te(1.2,6,16),new Je({color:16757575,transparent:!0,opacity:.9,blending:Fe,depthWrite:!1}));y.rotation.x=Math.PI,y.position.y=-3;let M=new Ot(new Te(.7,3.6,16),new Je({color:16777215,transparent:!0,opacity:.95,blending:Fe,depthWrite:!1}));M.rotation.x=Math.PI,M.position.y=-1.8,g.add(y,M),g.position.y=.6,g.visible=!1,t.add(g);let _=new ct,w=$t(256,64),S=w.getContext("2d"),v=["#ff4d5e","#ffffff","#ffd23f","#ffffff","#3f8cff","#ffffff"];for(let R=0;R<12;R++)S.fillStyle=v[R%v.length],S.fillRect(R*256/12,0,256/12+1,64);let b=new Ot(new ie(6,24,10,0,Math.PI*2,0,Math.PI/2.4),new Dt({map:se(w),side:Ce,roughness:.7}));b.position.y=16,b.scale.y=.75,_.add(b);let P=new $n({color:4473924}),A=[];for(let R=0;R<8;R++){let C=R/8*Math.PI*2;A.push(new L(Math.cos(C)*1.5,u+3.3,Math.sin(C)*1.5),new L(Math.cos(C)*5.3,18.2,Math.sin(C)*5.3))}return _.add(new As(new he().setFromPoints(A),P)),_.visible=!1,t.add(_),s.add(t),s.traverse(R=>{R.isMesh&&R!==d&&(R.castShadow=!0)}),s.userData={ship:t,flame:g,chute:_,seatY:u},s}var Om={"Space Station":"the Space Station","WorldView-3":"Vantor's WorldView 3 satellite","Hubble Telescope":"the Hubble Telescope","Landsat 9":"Landsat 9","NOAA-20":"the NOAA weather satellite","Tiangong Station":"the Tiangong space station","Sentinel-2A":"Sentinel 2"},km=Object.values(Om).map(s=>`Look up! ${s[0].toUpperCase()+s.slice(1)} is flying over us! Toot to wave hello!`),RM=["the North Pole","Antarctica","Central America","North America","South America","Europe","Africa","Australia","Asia","an island","the Southern Ocean","the Gulf of Mexico","the Caribbean Sea","Hudson Bay","the Atlantic Ocean","the Indian Ocean","the Mediterranean Sea","the Pacific Ocean"],Bm=s=>`Right now it is really over ${s}!`,Hm=RM.map(Bm),Xc=["The astronauts wave back! Hello!","Hello up there! The satellite saw you wave!"],CM=["Space Station","WorldView-3","Tiangong Station","Hubble Telescope","Landsat 9","Sentinel-2A","NOAA-20"],Um=16,PM=new L,Fm=34;function IM(s){let t=Om[s.name]||s.name;return`Look up! ${t[0].toUpperCase()+t.slice(1)} is flying over us! Toot to wave hello!`}var qc=class{constructor(t){this.g=t,this.list=CM.map(e=>Kn.find(n=>n.name===e)).filter(Boolean),this.k=0,this.next=t.little?150:120,this.cur=null,this.from=new L,this.to=new L}info(t){let e=js(t.el,Date.now()),n=2*Math.PI*(6378+e.alt)/(e.period/60);return{lat:e.lat,lon:e.lon,alt:e.alt,kmh:n,place:Fc(e.lat,e.lon,null)}}start(){let t=this.g,e=this.list[this.k++%this.list.length],n=Br(e.kind,e.color);n.scale.setScalar(e.kind==="station"?11:13),t.scene.add(n),n.traverse(a=>{a.isMesh&&(a.material=a.material.clone(),a.material.fog=!1)});let i=new dn(new sn({map:Ln(),color:e.color,transparent:!0,depthWrite:!1,blending:Fe,opacity:.35}));i.scale.setScalar(3),n.add(i),n.position.copy(t.locoPos).addScaledVector(t.locoFwd,260),n.position.y+=Fm,this.cur={S:e,obj:n,t:0,waved:!1,info:this.info(e)};let r=this.cur.info,o=Y("skyCard");o&&(o.innerHTML=`<div class="se">${e.emoji}</div><canvas width="240" height="150"></canvas><div class="live">\u25CF LIVE</div>`,this.map=o.querySelector("canvas"),this.drawMap(),o.classList.add("on")),$.satBeeps&&$.satBeeps(),Zt(IM(e)),setTimeout(()=>{this.cur&&this.cur.S===e&&Zt(Bm(r.place))},5200)}drawMap(){let t=this.map,e=this.cur;if(!t||!e)return;let n=t.getContext("2d"),i=t.width,r=t.height,o=p=>{let x=Math.max(-80,Math.min(80,p))*Math.PI/180;return .5-Math.log(Math.tan(Math.PI/4+x/2))/(2*Math.PI)},a=o(70),l=o(-60),c=p=>(p+180)/360*i,h=p=>(o(p)-a)/(l-a)*r;n.fillStyle="#123a6b",n.fillRect(0,0,i,r),ff.img?n.drawImage(ff.img,0,a*256,256,(l-a)*256,0,0,i,r):ff.load(()=>this.drawMap());let u=this.g.level;n.font='22px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u{1F682}",c(u.lon),h(u.lat));let f=e.info,d=Math.floor(this.g.t*3)%2===0;n.beginPath(),n.arc(c(f.lon),h(f.lat),d?9:6,0,7),n.fillStyle="#ffd23f",n.fill(),n.lineWidth=3,n.strokeStyle="#ff3b6b",n.stroke()}toot(){let t=this.cur;if(!t||t.waved||t.t>Um-2)return;t.waved=!0;let e=this.g,n=t.obj.position;e.fx.sparkle(n.x,n.y,n.z,30,{r:1,g:.9,b:.4},30),e.fx.hearts(n.x,n.y-10,n.z,12),e.addCarrots(5),$.cheer(),e.hud.toast(t.S.kind==="station"?"The astronauts waved back!":"The satellite saw you wave!",t.S.emoji),Zt(t.S.kind==="station"?Xc[0]:Xc[1])}update(t){let e=this.g;if(e.state!=="play")return;let n=this.cur;if(!n){this.next-=t;let c=e.dwell||e.space&&e.space.active||e.satEvent&&e.satEvent.phase!=="idle"||e.rocket&&(e.rocket.state==="count"||e.rocket.state==="fly");this.next<=0&&!c&&(this.start(),this.next=170+Math.random()*60);return}n.t+=t,n.mapT=(n.mapT||0)-t,n.mapT<=0&&(n.mapT=.33,n.info=this.info(n.S),this.drawMap());let i=Math.min(1,n.t/Um),r=e.locoPos,o=e.locoFwd,a=PM.set(o.z,0,-o.x),l=pi(i)*.3+i*.7;if(this.from.copy(n.obj.position),n.obj.position.copy(r).addScaledVector(o,330-30*l).addScaledVector(a,-300+430*l),n.obj.position.y=r.y+Fm+Math.sin(l*Math.PI)*12,this.to.copy(n.obj.position).multiplyScalar(2).sub(this.from),n.obj.lookAt(this.to),Hr(n.obj,e.t),i>=1){n.obj.parent&&n.obj.parent.remove(n.obj),this.cur=null;let c=Y("skyCard");c&&c.classList.remove("on")}}lookAt(){return null}dispose(){this.cur&&this.cur.obj.parent&&this.cur.obj.parent.remove(this.cur.obj);let t=Y("skyCard");t&&t.classList.remove("on")}},ff={img:null,loading:!1,load(s){if(this.loading)return;this.loading=!0;let t=new Image;t.crossOrigin="anonymous",t.onload=()=>{this.img=t,s()},t.onerror=()=>{this.loading=!1},t.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0"}};function df(s=!1){let t=new ct;[16731486,16751135,16765503,5231467,4175615,5991423,10906623].forEach((a,l)=>{let c=13-l*.62,h=new Ot(new Ne(c,.34,8,40,Math.PI),new Je({color:a,fog:!1}));h.position.z=(l-3)*.05,t.add(h)});for(let a of[-13.2,13.2]){let l=new Ot(new ie(2.6,14,10),new Dt({color:16777215,roughness:.9}));l.position.set(a,.8,0),l.scale.set(1.3,.8,1),t.add(l)}let n=$t(256),i=n.getContext("2d");for(let a=0;a<360;a+=3)i.strokeStyle=`hsla(${a*2},95%,62%,0.9)`,i.lineWidth=9,i.beginPath(),i.arc(128,128,20+a*.29,a*Math.PI/180,(a+14)*Math.PI/180),i.stroke();let r=new Je({map:se(n),transparent:!0,opacity:s?.35:.7,side:Ce,depthWrite:!1,fog:!1}),o=new Ot(new Tn(10.6,48,0,Math.PI),r);return o.renderOrder=2,t.add(o),t.userData.spin=a=>{r.map.rotation=a*(s?-1.5:2),r.map.center.set(.5,.5)},t}var LM={id:"home",name:"Home",icon:"\u{1F3E0}",home:!0},DM=[{id:"beach",name:"the Beach",icon:"\u{1F3D6}\uFE0F"},{id:"grandma",name:"Grandma's House",icon:"\u{1F475}"},{id:"playground",name:"the Playground",icon:"\u{1F6DD}"},{id:"farm",name:"the Farm",icon:"\u{1F69C}"},{id:"icecream",name:"the Ice Cream Shop",icon:"\u{1F366}"},{id:"zoo",name:"the Zoo",icon:"\u{1F9A9}"}];function Gm(s,t){let e=DM.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return[LM,...e].slice(0,s)}function Vm(s,t){return(t?["baby","space","trip","baby","space"]:["trip","space","rescue","baby","space","trip"]).slice(0,s)}function Wm(s,t){let e=new ct,n=[],i=(r,o,a,l=0)=>(r.position.set(o,1.3,a),r.rotation.y=l,e.add(r),r);if(s.id==="home"){let r=N(new bt(.15,.15,2.2,8),xt(9067068)),o=N(Gt(.9,.7,1.3,.2),xt(16736143,{rough:.4}));o.position.y=1.2,r.add(o),r.position.y=1.1,i(new ct().add(r),11,-14);let a=N(Gt(2.4,.08,1.6,.05),xt(16765503,{rough:.9}),{cast:!1});i(a,12.6,8).position.y=.05}else if(s.id==="beach"){let r=N(new bt(.1,.1,4.2,8),xt(16777215));r.position.y=2.1;let o=N(new Te(2.6,1.1,12,1,!0),zm(16731486,16777215));o.position.y=4.1;let a=new ct().add(r,o);i(a,12,-14).position.y=0;let l=N(new ie(.6,20,14),zm(4164863,16765503,6,!0));i(l,10.4,-11).position.y=1.9;let c=N(Gt(1.6,1,1.6,.2),xt(15914906,{rough:.95}));i(c,13.6,-10.5).position.y=1.8;let h=N(new bt(4.2,4.6,.4,24),xt(16113576,{rough:1}),{cast:!1});i(h,12,-12.5).position.y=1.1}else if(s.id==="grandma"){let r=qs({fur:_n.grey,hat:"flower",size:1.15,seed:t+900});r.userData.rig.mood="wave",n.push(i(r,10.5,-12,-Math.PI/2));let o=N(new bt(.7,.6,.35,18),xt(14260814,{rough:.7})),a=N(Gt(1.8,.2,1.8,.08),xt(16777215));a.position.y=1.2,o.position.y=1.5;let l=N(new bt(.12,.12,1.2,8),xt(9067068));l.position.y=.6,i(new ct().add(a,o,l),12.8,-15)}else if(s.id==="playground"){let r=new ct,o=N(Gt(1.4,.2,5,.08),xt(16765503,{rough:.35}));o.position.set(0,1.6,0),o.rotation.x=-.55;let a=N(Gt(1.8,3.2,1.8,.15),xt(4164863,{rough:.5}));a.position.set(0,1.6,-2.6);let l=N(new Te(1.5,1.2,4),xt(16731486,{rough:.5}));l.position.set(0,3.8,-2.6),l.rotation.y=Math.PI/4,r.add(o,a,l),i(r,12.5,-12,Math.PI/2).position.y=1.3;let c=N(new Ne(1.6,.14,8,20,Math.PI),xt(10906623));c.position.y=1.6,i(new ct().add(c),12.5,-17)}else if(s.id==="farm"){let r=Fr("cow",t+50);r.scale.setScalar(.8),n.push(i(r,12.5,-13,-Math.PI/2));let o=N(new bt(.9,.9,1.3,16),xt(15254106,{rough:1}));o.rotation.z=Math.PI/2,i(o,10.6,-17.5).position.y=2.2}else if(s.id==="icecream"){let r=N(new Te(.9,2.6,16),xt(14260814,{rough:.7}));r.rotation.x=Math.PI,r.position.y=1.3;let o=N(new ie(1,20,14),xt(16752580,{rough:.35}));o.position.y=3;let a=N(new ie(.85,20,14),xt(16774108,{rough:.35}));a.position.y=4.3;let l=N(new ie(.28,12,8),xt(14688314,{rough:.2}));l.position.y=5.2;let c=i(new ct().add(r,o,a,l),12,-13);c.scale.setScalar(1.3),c.position.y=1.4}else if(s.id==="zoo"){for(let o=0;o<2;o++){let a=Fr("flamingo",t+70+o);n.push(i(a,11+o*2.6,-13-o*2.5,-Math.PI/2))}let r=N(new bt(3,3,.15,24),xt(6277119,{rough:.1}),{cast:!1});i(r,12.2,-14).position.y=1.32}return{group:e,critters:n}}function zm(s,t,e=8,n=!1){let i=$t(128,64),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle="#"+new Mt(o%2?t:s).getHexString(),n?r.fillRect(0,o*64/e,128,64/e+1):r.fillRect(o*128/e,0,128/e+1,64);return new Dt({map:se(i),roughness:.45,side:Ce})}function Xm(){let s=new ct,t=xt(10134453,{rough:.9}),e=[[0,0,0,1.6],[1.5,-.2,.3,1.2],[-1.5,-.1,-.2,1.3],[.4,.6,-.5,1.1],[-.6,.4,.8,1]];for(let[o,a,l,c]of e){let h=N(new ie(c,16,12),t,{cast:!1});h.position.set(o,a,l),s.add(h)}let n=[],i=xt(7321855,{rough:.1}),r=new nn(.06,.4,2,6);for(let o=0;o<16;o++){let a=N(r,i,{cast:!1});a.position.set((Math.random()-.5)*3.6,-Math.random()*5,(Math.random()-.5)*3),s.add(a),n.push(a)}return s.userData.drops=n,s}function qm(s,t){for(let e of s.userData.drops)e.position.y-=t*9,e.position.y<-5.5&&(e.position.y=-.8)}function Ym(){let s=$t(256,128),t=s.getContext("2d");t.fillStyle="#fff8e6",t.fillRect(0,0,256,128),t.strokeStyle="#e63946",t.lineWidth=12,t.strokeRect(6,6,244,116),t.fillStyle="#e63946",t.font='bold 78px "Fredoka Variable","Fredoka",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("HELP!",128,68);let e=new Ot(new pn(2.4,1.2),new Dt({map:se(s),roughness:.6,side:Ce}));e.position.y=3.2;let n=N(new bt(.07,.07,3,6),xt(9067068));return n.position.y=1.5,new ct().add(e,n)}function $m(s){let t=new ct,e=N(Gt(.9,.7,.35,.1),xt(s,{rough:.5}));e.position.y=.35;let n=N(new Ne(.16,.04,6,12,Math.PI),xt(2829622));return n.position.y=.72,t.add(e,n),t}var NM=["Chase camera","Sky camera","Side camera","Satellite view","Driver view"],UM=["\u{1F3A5}","\u{1F985}","\u{1F440}","\u{1F6F0}\uFE0F","\u{1F682}"],pf=[0,4,1,2,3],Zm={0:0,1:15,2:24,3:31},FM=45,OM=["rocks","log","hay","cones","crates","mud"];var ti=1024,ei=.5,kM=1450,BM=1050,HM=880;function jm(s,t,e,n,i){let r=2/n,o=r*i,a=1/(1+o+.48*o*o+.235*o*o*o),l=s-e,c=(t+r*l)*i;return[e+(l+c)*a,(t-r*c)*a]}var gs={red:"Red",blue:"Blue",yellow:"Yellow",green:"Green",purple:"Purple"},$c=class{constructor(t,e,n,i){this.app=t,this.level=e,this.prof=n,this.save=ps(n.id),this.little=n.mode==="little",this.hard=!!n.hard,this.world=i,this.scene=i.scene,this.hud=t.hud,this.r=Ee(e.loop.seed*7+1),this.t=0,this.time=0,this.paused=!1,this.state="intro",this.introT=0,this.delivered=0,this.deliveredKinds=[],this.carrots=0,this.carrotsGot=0,this.power=0,this.turboT=0,this.goal=this.little?3:ke(Math.round(e.goal/2),3,5),this.fx=new Rc(this.scene),this.levelIdx=Math.max(0,Un.findIndex(a=>a.id===e.id)),this.diff=ke(this.levelIdx/(Un.length-1)+(this.hard?.3:0),0,1.3),this.speedMul=this.little?.8:1+this.diff*.28,this.lane=i.stations.length?0:1,this.latCur=Nr[this.lane],this.roll=0,this.maxHearts=this.hard?3:4,this.hearts=this.maxHearts,this.bonks=0,this.dodged=0,this.dodgeRun=0,this.slowT=0,this.shake=0,this.scanT=1.5,this.train=new ds(this.save.look),this.scene.add(this.train.group),this.offsets=this.train.offsets(),this.main=i.net.main,this.branches=i.net.branches;let r=i.stations.length?i.stations[0].s+20-130:0;this.cur={path:this.main,branch:null,s:this.main.wrap(r)},this.v=0,this.throttle=0,this.od=2e3,this.trail=new Float32Array(ti*3),this.trailMax=this.od;let o={};for(let a=0;a<ti;a++){let l=this.od-a*ei;this.main.at(this.cur.s-a*ei,o),this.setTrail(l,o.x,o.y,o.z)}if(this.lastPos=new L(o.x,o.y,o.z),this.main.at(this.cur.s,o),this.lastPos.set(o.x,o.y,o.z),this.chuffAcc=0,this.idlePuff=0,this.locoPos=new L,this.locoFwd=new L(0,0,1),this.front=new L,this.midPos=new L,i.T.night){let a=new Lo(16773312,900,260,.5,.6,1.4);a.position.set(0,5.5,6.5),a.target.position.set(0,0,60),this.train.loco.add(a,a.target);let l=new Ns(16767392,60,40,1.6);l.position.set(0,6,-4),this.train.loco.add(l)}this.setupStations(),this.signals=[],this.obstacles=[],this.setupHazards(),this.setupCarrots(),this.setupDecor(),this.satEvent=new Gc(this),this.skyWatch=new qc(this),this.space=new Wc(this),this.cam=t.camera,this.camMode=0,this.camPos=new L,this.camLook=new L,this.fov=58,this.setupStreaks();{let a=[...Object.values(ia).map(c=>c.say),...e.animals.map(c=>`A ${c}`)],l=this.little?["Here we go! Press the button to jump!","Jump! Press the button!","Yay! Baby is home with Mommy and Daddy!","Mommy and Daddy give baby a big hug!","Hello baby bunnies!","Hello baby turtles!","Hello baby giraffes!"]:["Here we go! Press left and right to change tracks!","Bonk! Watch out!","Bonk! Oopsie!","Great driving!","Splash! Muddy wheels!"];for(let c of a)l.push(`${c} ahead! Go left!`,`${c} ahead! Go right!`);for(let c of this.stations)l.push(`${gs[c.colorName]} station! Go to the left track!`,`${gs[c.colorName]} station! All aboard!`,`${gs[c.colorName]} station! Everybody off!`);l.push(...Nm,"Rainbow tunnel! Wheee!");for(let c of this.stations){let h=c.place.name;l.push(`Pick them up at the ${gs[c.colorName]} station!`,`All aboard! Next stop, ${h}!`,`Mission complete! Have fun at ${h}!`);for(let u of["bunny","turtle","giraffe"])l.push(`New mission! The ${u} family wants to go to ${h}!`)}for(let c of["bunny","turtle","giraffe"])l.push(`Rescue mission! The ${c} family is stuck in the rain! Go save them!`,`Mission! Baby ${c} is lost! Let's take baby home to Mommy and Daddy!`);l.push("Animals on every track! Toot toot!","Almost there! Hold on, we are coming!","Almost there! Keep going!"),l.push("You saved them! Now let's take them home!","Home sweet home! Mission complete!",...km,...Xc,...Hm),vm(l)}this.unsub=On.on(a=>this.onAction(a)),this.hud.startLevel(this),this.placeTrain(0),this.camLook.copy(this.locoPos),this.camPos.copy(this.locoPos).add(new L(0,1400,10))}setTrail(t,e,n,i){let r=(Math.round(t/ei)%ti+ti)%ti;this.trail[r*3]=e,this.trail[r*3+1]=n,this.trail[r*3+2]=i}trailAt(t,e){if(t>=this.od)return e.copy(this.lastPos);let n=t/ei,i=Math.floor(n),r=n-i,o=(i%ti+ti)%ti,a=((i+1)%ti+ti)%ti,l=this.trail;return i+1>this.trailMax/ei?(e.set(l[o*3],l[o*3+1],l[o*3+2]),e.lerp(this.lastPos,ke((t-i*ei)/Math.max(.01,this.od-i*ei),0,1))):e.set(mn(l[o*3],l[a*3],r),mn(l[o*3+1],l[a*3+1],r),mn(l[o*3+2],l[a*3+2],r))}setupStations(){let t=this.world,e=Gm(t.stations.length,Ee(this.level.loop.seed*3+5));this.placeCritters=[],this.stations=t.stations.map((n,i)=>{let r=Fu[i%Fu.length],o=e[i]||e[0],a=nm(r,o.icon),l=Wm(o,i*31+7);return a.add(l.group),this.placeCritters.push(...l.critters),a.position.set(n.lx,n.y+.2,n.lz),a.rotation.y=Math.atan2(n.tx,n.tz),a.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)}),this.scene.add(a),{...n,i,colorName:r,place:o,color:xc[r],group:a,waiting:[],stopS:this.main.wrap(n.s+20)}}),this.riders=[],this.seatFree=this.train.seats.map(()=>!0),this.passengers=[],this.fading=[],this.pseed=1,this.plan=Vm(this.goal,this.little),this.mission=null,this.missionN=0,this.startMission(null,!0)}startMission(t,e=!1){let n=this.plan[this.missionN%this.plan.length],i=["bunny","turtle","giraffe"][this.missionN%3],r=this.stations,o=r.find(y=>y.place.home)||r[0],a=(y,M)=>r.filter(_=>_!==M).sort((_,w)=>this.main.wrap(_.stopS-y)-this.main.wrap(w.stopS-y)),l=t||a(this.cur.s-30)[0];n==="rescue"&&r.length<2&&(n="trip");let c;n==="rescue"&&(c=a(l.stopS,l).find(y=>y!==o)||a(l.stopS,l)[0],c===o&&(n="trip")),n!=="rescue"&&(c=l);let h;n==="rescue"?h=o:h=a(c.stopS,c)[0]||c;let u={n:this.missionN++,type:n,kind:i,from:c,dest:h,members:[],arrived:0,boarded:0,done:!1};this.mission=u;let f=this.train.seats.length,d=this.pseed;if(this.pseed+=5,n==="baby")u.members.push(this.spawnPassenger(c.i,{dest:h,kind:i,role:"baby",seed:d}));else{let y=Math.max(0,Math.min(f-2,1+(this.r()<.5?1:0))),M=f>=2?["mom","dad"]:["mom"];for(let _=0;_<y;_++)M.push("kid");if(M.forEach((_,w)=>u.members.push(this.spawnPassenger(c.i,{dest:h,kind:i,role:_,seed:d+w}))),n==="space")this.space.prepare(u);else if(n==="trip"){let _=$m([16731486,4164863,16763176][u.n%3]);_.position.set(.9,-1.3,-.5),u.members[1%u.members.length].obj.add(_),u.props=[_]}else{let _=Xm();_.position.set(6.8,9.5,-6+(u.members.length-1)*1.8),c.group.add(_);let w=Ym();w.position.set(5.6,1.3,-9.2),w.rotation.y=-Math.PI/2,c.group.add(w),u.cloud=_,u.sign=w}}this.hud.mission(u);let p=i,x=h.place.name,m=c===t?null:`Pick them up at the ${gs[c.colorName]} station!`,g=n==="space"?`Space mission! The ${p} family wants to go to space!`:n==="trip"?`New mission! The ${p} family wants to go to ${x}!`:n==="rescue"?`Rescue mission! The ${p} family is stuck in the rain! Go save them!`:`Mission! Baby ${p} is lost! Let's take baby home to Mommy and Daddy!`;this.hud.toast(n==="rescue"?"Rescue mission!":n==="space"?"Space mission!":"New mission!",n==="rescue"?"\u{1F198}":n==="baby"?"\u{1F37C}":n==="space"?"\u{1F680}":h.place.icon),setTimeout(()=>{this.state==="finish"||this.state==="results"||(Zt(g),m&&setTimeout(()=>Zt(m),3800))},e?5200:400)}missionBoarded(t){t.cloud&&(t.cloud.parent&&t.cloud.parent.remove(t.cloud),t.sign.parent&&t.sign.parent.remove(t.sign),t.cloud=null),this.hud.mission(t);let e=t.dest.place.name;setTimeout(()=>Zt(t.type==="space"?"All aboard! Next stop, the rocket!":t.type==="trip"?`All aboard! Next stop, ${e}!`:t.type==="rescue"?"You saved them! Now let's take them home!":"Let\u2019s take baby home to Mommy and Daddy!"),1200)}missionDone(t,e){t.done=!0,this.delivered++,this.deliveredKinds.push(t.kind),this.addCarrots(10),!this.little&&this.hearts<this.maxHearts&&(this.hearts++,this.hud.setHearts(this.hearts,this.maxHearts,!0));let n=e.obj.getWorldPosition(new L);this.fx.confettiBurst(n.x,n.y+3,n.z,110,12),this.fx.sparkle(n.x,n.y+3,n.z,30),this.fx.hearts(n.x,n.y+3,n.z,14),$.cheer(),this.hud.delivered(this.delivered,this.goal,t.kind),this.hud.mission(t);let i=t.dest.place.name,r=t.type==="space"?"Welcome home, space explorers! Mission complete!":t.type==="trip"?`Mission complete! Have fun at ${i}!`:t.type==="rescue"?"Home sweet home! Mission complete!":this.r()<.5?"Yay! Baby is home with Mommy and Daddy!":"Mommy and Daddy give baby a big hug!";setTimeout(()=>Zt(r),500)}spawnPassenger(t,{dest:e,kind:n="bunny",role:i="kid",seed:r=1}={}){let o=this.stations[t],a=Ys(n,i,r),l=i==="baby"||i==="kid",c=Ku(e.color);c.position.set(.75,1.3,.25),a.add(c),a.traverse(u=>{u.isMesh&&(u.castShadow=!0)});let h={obj:a,balloon:c,kind:n,dest:e,from:o,state:"waiting",seat:-1,role:i,size:l?.6:1};if(i==="baby"){h.baby=!0,h.size=.6;let u=e.parentSlot=((e.parentSlot||0)+1)%3,f=Ys(n,"mom",r+100,1.15),d=Ys(n,"dad",r+200,1.25);h.parents=[f,d],[f,d].forEach((p,x)=>{p.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),p.position.set(8.2,1.3,9+u*7+x*2.6),p.rotation.y=-Math.PI/2,e.group.add(p)})}return o.waiting.push(h),this.passengers.push(h),o.group.add(a),this.layoutWaiting(o),a.scale.setScalar(.01),h.grow=0,h.mission=this.mission,h}updateMissionFx(t){let e=this.mission;e&&e.cloud&&qm(e.cloud,t);for(let n of this.placeCritters){let i=n.userData.rig;i&&(i.eyes?Pi(n,t):ta(n,t,!1))}}updateParents(t){for(let e of this.passengers){if(!e.parents)continue;let n=this.locoPos.distanceTo(e.dest.group.position)<170&&e.state==="riding";for(let i of e.parents){let r=i.userData.rig;r&&r.mood!=="cheer"&&(r.mood=n?"wave":"look"),Pi(i,t)}}}layoutWaiting(t){t.waiting.forEach((e,n)=>{e.state==="waiting"&&(e.home=new L(6.6,1.3,-6+n*3.6),e.hopping||(e.obj.position.copy(e.home),e.obj.rotation.y=-Math.PI/2))})}setupCarrots(){let t=this.main.L;this.carrotField=new Tc(this.scene,700);let e={},n=this.r,i=this.rows,r=l=>this.stations.some(c=>this.main.wrap(l-c.s+120)<200),o=(l,c,h=0)=>{this.main.at(l,e),this.carrotField.add(e.x+e.tz*c,e.y+3.4+h,e.z-e.tx*c,{respawn:!0})};for(let l=0;l<i.length;l++){let c=i[l],h=i[(l+1)%i.length],u=this.main.wrap(h.s-c.s);if(u<60||u>400)continue;let f=[0,1,2].filter(y=>!h.items.some(M=>M.lane===y)),d=f.length?f[Math.floor(n()*f.length)]:1,p=[0,1,2][Math.floor(n()*3)],x=Math.min(9,Math.floor((u-50)/8)),m=c.s+25,g=n();for(let y=0;y<x;y++){let M=m+y*8;if(r(M))continue;let _=x>1?y/(x-1):1,w;g<.45?w=d:w=mn(p,d,di(.3,.75,_));let S=(1-w)*xn;o(M,S,g>.8?Math.sin(_*Math.PI)*4:0)}}this.bunches=[];let a=Math.floor(t/420);for(let l=0;l<a;l++){let c=(l+.25)*(t/a);this.main.at(c,e);let h=l%2?1:-1,u=26,f=e.x-e.tz*u*h,d=e.z+e.tx*u*h,p=new ct;for(let x=0;x<4;x++){let m=Ku([16731486,4164863,16763176,10906623,4181870][(l+x)%5]);m.position.set((x-1.5)*1.4,x%2*1.2,0),m.scale.setScalar(1.6),p.add(m)}p.position.set(f,this.world.groundAt(f,d)+9,d),this.scene.add(p),this.bunches.push({g:p,s:c,on:!0,back:0,x:f,z:d})}}setupHazards(){this.rows=[],this.pool={},this.spawnS=this.main.wrap(this.cur.s+330),this.herdN=0,this.legLen=1,this.tunIn=df(),this.tunOut=df(!0),this.tunIn.visible=this.tunOut.visible=!1,this.scene.add(this.tunIn,this.tunOut),this.shortcut=null}makeShortcut(t){let e=this.aheadMain(t.stopS),n=this.little?HM:BM;if(e<kM){this.shortcut=null,this.tunIn.visible=this.tunOut.visible=!1;return}let i=this.cur.s+160;for(let a=0;a<4&&this.branches.some(l=>this.main.wrap(i-l.sA+80)<170);a++)i+=110;i=this.main.wrap(i);let r=this.main.wrap(t.stopS-n);if(this.main.wrap(r-i)<200)return;this.shortcut={s:i,exitS:r,st:t,said:!1};let o=(a,l)=>{let c=this.main.at(l,Yc);a.position.set(c.x,c.y,c.z),a.rotation.set(0,Math.atan2(c.tx,c.tz),0),a.visible=!0};o(this.tunIn,i),o(this.tunOut,this.main.wrap(r-4))}updateShortcut(t){let e=this.shortcut;if(this.tunIn.userData.spin&&this.tunIn.userData.spin(this.t),this.tunOut.userData.spin&&this.tunOut.userData.spin(this.t),!e||this.state!=="play"||this.cur.branch)return;let n=this.aheadMain(e.s);!e.said&&n<140&&(e.said=!0,Zt("Rainbow tunnel! Wheee!")),n>this.main.L-30&&this.makeShortcut(e.st)}warp(){let t=this.shortcut;this.shortcut=null;let e=document.getElementById("flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),$.whoosh(),$.boing();let n=t.exitS;this.cur={path:this.main,branch:null,s:n};let i={};for(let o=0;o<ti;o++){let a=this.od-o*ei;this.main.at(n-o*ei,i),this.setTrail(a,i.x+i.tz*this.latCur,i.y,i.z-i.tx*this.latCur)}this.trailMax=this.od,this.main.at(n,i),this.lastPos.set(i.x+i.tz*this.latCur,i.y,i.z-i.tx*this.latCur);for(let o of this.rows)for(let a of o.items)this.dropObj(a);this.rows=[],this.spawnS=this.main.wrap(n+150),this.camSnap=!0,this.placeTrain(0);let r=this.locoPos;this.fx.sparkle(r.x,r.y+4,r.z,50,{r:1,g:.6,b:1},14),this.fx.confettiBurst(r.x,r.y+4,r.z,60,10),this.addCarrots(3),setTimeout(()=>{this.tunIn.visible=!1},400),setTimeout(()=>{this.tunOut.visible=!1},5e3)}legStart(){let t=this.mission,e=t&&!t.done?t.boarded<t.members.length?t.from:t.dest:null;this.legTo=e,this.legLen=e?Math.max(200,this.aheadMain(e.stopS)):1,this.almostSaid=!1,e&&this.makeShortcut(e)}legK(){return this.legTo?ke(1-this.aheadMain(this.legTo.stopS)/this.legLen,0,1):0}clearAt(t){if(this.shortcut&&this.main.wrap(t-this.shortcut.s+50)<90)return!1;for(let e of this.stations)if(this.main.wrap(t-e.stopS+210)<270)return!1;for(let e of this.branches)if(this.main.wrap(t-e.sA+60)<120)return!1;return!0}spawnRows(){if(this.state!=="play"||this.cur.branch)return;let t=this.aheadMain(this.spawnS);t>this.main.L-150&&(this.spawnS=this.main.wrap(this.cur.s+160),t=160);for(let e=0;t<300&&e<6;e++){let n=this.clearAt(this.spawnS)?this.spawnPattern(this.spawnS):30;this.spawnS=this.main.wrap(this.spawnS+n),t=this.aheadMain(this.spawnS)}}spawnPattern(t){let e=this.r,n=this.legK(),i=ke(this.diff+n*.35+Math.max(0,this.missionN-1)*.07,0,1.2),r=Math.max(this.v,Zm[2]*this.speedMul);if(this.little)return this.addRow(t,[1],{animal:!1,kinds:["log","hay","rocks","cones","crates"]}),this.littleCarrots(t),Math.max(75,r*mn(4.4,3.4,Math.min(1,i)));let o=mn(2.4,1.5,Math.min(1,i)),a=Math.max(36,r*o),l=e();if(l<.07+i*.04&&this.missionN>=1&&this.herdN<this.missionN){this.herdN++;let h=this.level.animals[Math.floor(e()*this.level.animals.length)];return this.addRow(t,[0,1,2],{animal:!0,kind:h,herd:!0}),a*1.5}if(l<.25+i*.12){let h=[[0,2,0],[2,0,2],[1,0,2],[1,2,0],[0,1,2],[2,1,0],[1,0,1],[1,2,1]],u=h[Math.floor(e()*h.length)].slice(0,i>.85?3:2),f=Math.max(a*.85,r*1.3);return u.forEach((d,p)=>this.addRow(t+p*f,[0,1,2].filter(x=>x!==d),{animal:!1,carrots:!0})),f*u.length+a*.4}if(l<.5+i*.12){let h=Math.floor(e()*3);return this.addRow(t,[0,1,2].filter(u=>u!==h),{carrots:!0}),a}let c=Math.floor(e()*3);return this.addRow(t,[c],{carrots:e()<.5,walker:e()<.25+i*.3}),a*.85}addRow(t,e,{animal:n=null,kind:i=null,kinds:r=OM,herd:o=!1,carrots:a=!1,walker:l=!1}={}){let c=this.r,h={s:this.main.wrap(t),items:[],passed:!1,hit:!1,warned:!1,seen:!0,herd:o},u=this.main.at(h.s,{}),f=e.length;for(let d of e){let p=n===!0||n===null&&c()<.3,x=i;if(!x)if(p)x=this.level.animals[Math.floor(c()*this.level.animals.length)];else{let y=r.filter(M=>M!=="mud"||f===1);x=y[Math.floor(c()*y.length)]}let m=this.takeObj(x,p),g={kind:x,animal:p,lane:d,lat:(1-d)*xn,obj:m,row:h,state:"on",t:c()*6};p&&l&&f===1&&(g.moving=!0,g.phase=c()*6.28,g.speed=.7+Math.min(1,this.diff)*.5),p&&(g.alert||(g.alert=mm(),this.scene.add(g.alert)),g.alert.visible=!1,m.userData.rig.mood="look"),m.rotation.set(0,Math.atan2(u.tx,u.tz)+(p?Math.PI:0)+(x==="rocks"?c()*6:0),0),h.items.push(g),this.placeHazard(g)}if(this.rows.push(h),a&&f<3&&c()<.55){let d=[0,1,2].filter(m=>!e.includes(m)),x=(1-d[Math.floor(c()*d.length)])*xn;for(let m=0;m<3;m++){let g=this.main.wrap(h.s-13+m*6);this.main.at(g,u),this.carrotField.add(u.x+u.tz*x,u.y+3.4,u.z-u.tx*x,{temp:!0,s:g})}}return h}littleCarrots(t){let e={};for(let n=0;n<5;n++){let i=this.main.wrap(t-9+n*4.5);this.main.at(i,e),this.carrotField.add(e.x,e.y+3.4+5.2+Math.sin(n/4*Math.PI)*1.6,e.z,{temp:!0,high:!0,s:i,group:-1})}}takeObj(t,e){let i=(this.pool[t]||(this.pool[t]=[])).pop();return i||(i=e?Fr(t,7+Math.floor(this.r()*50)):Am(t,Math.floor(this.r()*99)),i.traverse(r=>{r.isMesh&&r.castShadow!==!1&&(r.castShadow=!0)}),this.scene.add(i)),i.visible=!0,i.userData.hidden=!1,i}dropObj(t){t.obj.visible=!1,t.obj.userData.hidden=!0,(this.pool[t.kind]||(this.pool[t.kind]=[])).push(t.obj),t.alert&&(t.alert.visible=!1)}placeHazard(t){let e=this.main.at(t.row.s,Yc),n=e.x+e.tz*t.lat,i=e.z-e.tx*t.lat;t.obj.position.set(n,e.y+(t.animal?.75:.28),i),t.alert&&t.alert.visible&&t.alert.position.set(n,e.y+8+Math.sin(this.t*5)*.4,i)}laneAt(){return ke(Math.round(1-this.latCur/xn),0,2)}steer(t){if(this.dwell||this.state!=="play")return;let e=ke(this.lane+t,0,2);if(e===this.lane){$.tone(220,{type:"square",peak:.05,rel:.08}),this.roll+=t*-.04;return}this.lane=e,this.steerT=this.t,$.tone(t<0?660:880,{type:"triangle",peak:.09,rel:.12}),$.tone(t<0?520:1040,{type:"triangle",peak:.07,rel:.12,t:$.t+.06}),this.hud.setLane(this.lane)}setupDecor(){if((this.level.props||[]).includes("rocket")){let n=this.main.L,i=this.main.wrap(this.cur.s+n*.33),r=this.main.at(i),o=Rm(),a=110,l=r.x-r.tz*a,c=r.z+r.tx*a;o.position.set(l,this.world.groundAt(l,c)-.5,c),o.rotation.y=Math.atan2(r.tx,r.tz),this.scene.add(o),this.rocket={g:o,s:i,state:"wait",t:0}}if(this.families=[],this.little){let n=this.main.L,i={},r=7;for(let o=0;o<r;o++){let a=this.main.wrap(this.cur.s+(o+.6)/r*n);this.stations.some(x=>Math.abs(this.main.wrap(a-x.s+n/2)-n/2)<140)&&(a=this.main.wrap(a+170)),this.main.at(a,i);let l=["bunny","turtle","giraffe"][o%3],c=new ct,h=13,u=i.x-i.tz*h,f=i.z+i.tx*h;c.position.set(u,this.world.groundAt(u,f),f),c.rotation.y=Math.atan2(i.tz,-i.tx);let d=(x,m,g)=>Ys(l,x,300+o*5+m,g),p=[d("mom",0,1.45),d("dad",1,1.6),d("baby",2,.75),d("baby",3,.7)];p.forEach((x,m)=>{x.position.set((m-1.5)*3.1,0,m>=2?1.8:0),x.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),c.add(x)}),this.scene.add(c),this.families.push({g:c,members:p,kind:l,s:a,said:!1,jumpT:-1})}}this.critters=[];let t=this.r,e={};for(let n=0;n<10;n++){let i=t()*this.main.L;this.main.at(i,e);let r=t()<.5?-1:1,o=30+t()*40,a=e.x-e.tz*o*r,l=e.z+e.tx*o*r;if(this.world.waterY!==null&&this.world.groundAt(a,l)<this.world.waterY+1)continue;let c=n%3!==2,h=c?qs({fur:[_n.white,_n.brown,_n.grey,_n.cream][n%4],seed:50+n,size:.9}):Fr(this.level.animals[n%this.level.animals.length],60+n);h.position.set(a,this.world.groundAt(a,l),l),h.rotation.y=t()*6.28,h.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),this.scene.add(h),this.critters.push({obj:h,bunny:c,home:h.position.clone(),hopT:t()*3,jump:0,vy:0})}}onAction(t){if(!(this.paused||this.state==="results")){if(t==="back"){this.app.pause(this);return}if(this.state==="intro"){t==="ok"&&(this.introT=Math.max(this.introT,3.2));return}if(this.state!=="finish"){if(this.space.active){this.space.onAction(t);return}if(this.dwell&&this.dwell.phase==="ready"&&(t==="up"||t==="ok")){this.depart();return}if(t==="ok")this.little&&this.jump(),this.toot();else if(t==="turbo")this.tryTurbo();else if(t==="camera")this.camMode=pf[(pf.indexOf(this.camMode)+1)%pf.length],$.click(),this.hud.toast(NM[this.camMode],UM[this.camMode]),this.camMode===3&&($.satBeeps(),Zt("Satellite view!"));else if(t==="up"){if(this.dwell)return;this.throttle=Math.min(this.little?2:3,this.throttle+1),this.hud.setThrottle(this.throttle),$.move()}else if(t==="down"){if(this.dwell)return;this.throttle=Math.max(1,this.throttle-1),this.hud.setThrottle(this.throttle),$.move()}else(t==="left"||t==="right")&&(this.little?this.waveHi(t):this.steer(t==="left"?-1:1))}}}jump(){if(this.state!=="play"||this.dwell||this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<.55)return;this.jumpT=0,$.boing(),$.tone(520,{type:"triangle",peak:.1,rel:.25,slide:500});let t=this.locoPos;this.fx.sparkle(t.x,t.y+1,t.z,10,{r:1,g:.9,b:.5},6);for(let e of this.riders)e.obj.userData.rig&&(e.obj.userData.rig.mood="cheer")}waveHi(t){if((this.waveT||0)>this.t)return;this.waveT=this.t+.8;let e=this.train.driver.userData.rig;e.mood="wave",e.moodT=0,setTimeout(()=>{e.mood==="wave"&&(e.mood="drive")},1600);for(let i of this.riders){let r=i.obj.userData.rig;r&&(r.mood="cheer",r.moodT=0,setTimeout(()=>{r.mood==="cheer"&&(r.mood="ride")},1500))}$.tone(t==="left"?784:988,{type:"square",peak:.07,rel:.12,verb:.1}),$.tone(t==="left"?988:1175,{type:"square",peak:.07,rel:.12,verb:.1,t:$.t+.13});let n=this.train.loco.getWorldPosition(Km);this.fx.sparkle(n.x,n.y+8,n.z,10,{r:1,g:.8,b:.95},8);for(let i of this.critters)i.obj.visible&&i.obj.position.distanceTo(this.locoPos)<90&&(i.jump=.01);this.hud.toast(t==="left"?"Beep beep! \u{1F44B}":"Hello! \u{1F44B}",t==="left"?"\u{1F430}":"\u{1F422}")}toot(){$.whistle(),this.satEvent.toot(),this.skyWatch.toot(),this.tootT=1.2;let t=this.train.whistleTip.getWorldPosition(new L);for(let e of this.rows)if(!(this.aheadMain(e.s)>220))for(let i of e.items)i.animal&&i.state==="on"&&this.shoo(i);for(let e of this.bunches)e.on&&Math.hypot(e.x-this.locoPos.x,e.z-this.locoPos.z)<85&&(e.on=!1,e.back=60,e.g.visible=!1,$.pop(),setTimeout(()=>$.pop(),90),this.fx.sparkle(e.x,e.g.position.y+2,e.z,30,{r:1,g:.6,b:.9},14),this.fx.confettiBurst(e.x,e.g.position.y,e.z,40,10),this.addCarrots(4,"Pop!"));for(let e of this.critters)e.obj.position.distanceTo(this.locoPos)<120&&(e.jump=.01);for(let e of this.families)e.g.position.distanceTo(this.locoPos)<75&&e.jumpT<0&&(e.jumpT=0,this.fx.hearts(e.g.position.x,e.g.position.y+4,e.g.position.z,18),this.addCarrots(2),this.t-(this.famSaidT||-99)>6&&(this.famSaidT=this.t,Zt(`Hello baby ${e.kind==="bunny"?"bunnies":e.kind+"s"}!`)))}tryTurbo(){this.power>=1&&this.turboT<=0&&!this.dwell?(this.turboT=7,this.power=0,$.whoosh(),Zt("Super speed!"),this.hud.turbo(!0),this.throttle<2&&(this.throttle=2),this.hud.setThrottle(this.throttle)):this.power<1&&($.oops(),this.hud.toast("Collect more carrots for Super Speed!","\u{1F955}"))}addCarrots(t,e){this.carrots=Math.max(0,this.carrots+t),t>0&&(this.carrotsGot+=t),this.hud.setCarrots(this.carrots,t)}shoo(t){t.state="leaving",t.t=0,t.from=t.obj.position.clone(),t.side=t.lane===0?1:t.lane===2?-1:this.r()<.5?1:-1,t.alert&&(t.alert.visible=!1),$.animal(t.obj.userData.rig.sound),this.addCarrots(3),(!this.shooSaid||this.t-this.shooSaid>6)&&(this.shooSaid=this.t,this.hud.toast(`Bye bye, ${t.kind}! Thank you!`,Oc[t.kind]||"\u{1F49B}")),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,24)}aheadMain(t){return this.main.wrap(t-this.cur.s)}upcomingJunction(){if(this.cur.branch||!this.branches.length)return null;let t=null;for(let e of this.branches){let n=this.main.wrap(e.sA-this.cur.s);n<260&&(!t||n<t.d)&&(t={b:e,d:n})}return t}update(t){if(this.paused)return;this.t+=t,On.poll(),this.state==="intro"&&(this.introT+=t),this.state==="intro"&&this.introT>4.2&&(this.state="play",this.throttle=2,this.hud.setThrottle(this.throttle),Zt(this.little?"Here we go! Press the button to jump!":"Here we go! Press left and right to change tracks!"),this.hud.hint(this.little?"jump":"steer"),setTimeout(()=>this.hud.hint(null),6e3)),this.state==="play"&&(this.time+=t),this.drive(t),this.updateStations(t),this.spawnRows(),this.updateHazards(t),this.updateTrip(),this.updateShortcut(t),this.updateRocket(t),this.updateCarrots(t),this.updateDecor(t),this.satEvent.update(t),this.skyWatch.update(t),this.space.update(t),this.cullFar(t),this.updateCamera(t),this.updateStreaks(t),this.fx.update(t,this.app.viewH);let e=this.space.active&&this.space.phase==="orbit";if(this.world.update(t,this.t,e?this.space.focus:this.locoPos),e&&this.world.near)this.world.near.update(t,this.space.focus.x,this.space.focus.z);else if(this.world.near){let n=this.camMode===3?10:70;this.world.near.update(t,this.locoPos.x+this.locoFwd.x*n,this.locoPos.z+this.locoFwd.z*n)}for(let n of this.passengers)if(n.grow!==void 0&&n.grow<1&&(n.grow=Math.min(1,n.grow+t*2.5),n.obj.scale.setScalar(Math.max(.01,zM(n.grow))*(n.size||1))),Pi(n.obj,t),n.balloon){let i=n.balloon.userData.ball;i.position.x=Math.sin(this.t*1.7+n.obj.id)*.15,n.balloon.rotation.x=n.state==="riding"?-Math.min(.6,Math.abs(this.v)*.025):Math.sin(this.t+n.obj.id)*.06}Pi(this.train.driver,t),this.little&&this.updateParents(t),this.updateMissionFx(t),this.hud.update(this,t),this.state==="finish"&&this.updateFinish(t),this.tootT>0&&(this.tootT-=t)}targetSpeed(){if(this.state!=="play"||this.dwell)return 0;let t=Zm[Math.max(1,this.throttle)]*this.speedMul;if(this.turboT>0&&(t=FM),this.slowT>0&&(t*=.45),this.laneAt()===0&&this.lane===0){let e=n=>Math.sqrt(6.4*Math.max(0,n));for(let n of this.stations){if(!this.hasBusiness(n))continue;let i=this.aheadMain(n.stopS);i<230&&(t=Math.min(t,e(i-2)+.6))}}return t}drive(t){let e=this.targetSpeed(),n=this.turboT>0?12:7,i=9;this.v<e?this.v=Math.min(e,this.v+(this.v<0?i:n)*t):this.v>e&&(this.v=Math.max(e,this.v-(this.v>0?i:n)*t)),Math.abs(this.v)<.02&&e===0&&(this.v=0),this.turboT>0&&(this.turboT-=t,this.turboT<=0&&this.hud.turbo(!1)),this.slowT>0&&(this.slowT-=t),this.jumpT!==null&&this.jumpT!==void 0&&(this.jumpT+=t,this.jumpT>2&&(this.jumpT=null));let r=Nr[this.lane];this.latMid===void 0&&(this.latMid=this.latCur,this.latMV=this.latV=0),[this.latMid,this.latMV]=jm(this.latMid,this.latMV,r,.09,t),[this.latCur,this.latV]=jm(this.latCur,this.latV,this.latMid,.09,t),Math.abs(this.latCur-r)<.002&&Math.abs(this.latV)<.01&&Math.abs(this.latMV)<.01&&(this.latCur=this.latMid=r,this.latV=this.latMV=0),this.roll=gn(this.roll,ke(this.latV*.005,-.12,.12),10,t);let o=this.v*t,a=this.cur.s,l=this.cur.s+o;if(this.cur.branch){let p=this.cur.branch;l>=p.path.L?this.cur={path:this.main,branch:null,s:this.main.wrap(p.sB+(l-p.path.L))}:l<0?this.cur={path:this.main,branch:null,s:this.main.wrap(p.sA+l)}:this.cur.s=l}else{if(o>0)for(let p of this.branches){let x=this.main.wrap(p.sA-a);if(x<=o&&x>=0&&p.choice===1){this.cur={path:p.path,branch:p,s:o-x},this.hud.toast(GM(p.kind),"\u{1F308}"),$.cheer(),l=this.cur.s;break}}this.cur.branch||(this.cur.s=this.main.wrap(l))}if(!this.cur.branch&&o>0)for(let p of this.signals)this.main.wrap(p.s-a)<=o&&p.state==="red"&&(p.state="green",p.g.userData.set("green"),p.armed=!1,$.oops(),this.addCarrots(-3),this.hud.toast("Oops! Red light means STOP!","\u{1F6A6}"),Zt("Oops! Red means stop!"));if(this.shortcut&&!this.cur.branch&&o>0&&this.main.wrap(this.shortcut.s-a)<=o){this.od+=o,this.warp(),this.train.animate(t,this.v,this.t);return}this.od+=o,o>0&&this.state==="play"&&this.checkHazards(a,o),o>0&&this.cur.s<a&&(this.lap=(this.lap||0)+1);let c=this.cur.path.at(this.cur.s),h=c.x+c.tz*this.latCur,u=c.y,f=c.z-c.tx*this.latCur;if(this.od>this.trailMax){let p=this.trailMax,x=this.od;for(let m=Math.ceil((p+1e-6)/ei)*ei;m<=x;m+=ei){let g=(m-(x-o))/(o||1);this.setTrail(m,mn(this.lastPos.x,h,g),mn(this.lastPos.y,u,g),mn(this.lastPos.z,f,g))}this.trailMax=this.od}this.lastPos.set(h,u,f),this.placeTrain(t);let d=Math.abs(this.v);this.chuffAcc+=Math.abs(o),this.chuffAcc>2.1&&(this.chuffAcc=0,$.chuff(ke(.5+d/25,.5,1.4))),this.train.animate(t,this.v,this.t)}placeTrain(){let t=this.train,e=Km,n=Zi;for(let r=0;r<t.vehicles.length;r++){let o=t.vehicles[r],a=o.userData.len,l=this.od-this.offsets[r];this.trailAt(l+a*.32,e),this.trailAt(l-a*.32,n),o.position.set((e.x+n.x)/2,(e.y+n.y)/2+.75,(e.z+n.z)/2);let c=0;if(this.jumpT!==null&&this.jumpT!==void 0){let h=(this.jumpT-r*.09)/.95;h>0&&h<1&&(c=Math.sin(h*Math.PI)*6.5)}o.position.y+=c,ra.set(e.x,e.y+.75+c,e.z),e.distanceToSquared(n)>.01&&o.lookAt(ra),this.roll&&o.rotateZ(this.roll*(r===0?1:.7)),r===0&&(this.locoPos.copy(o.position),this.locoFwd.set(e.x-n.x,0,e.z-n.z).normalize(),this.front.copy(o.position).addScaledVector(this.locoFwd,7))}let i=t.vehicles[t.vehicles.length-1];this.midPos.copy(this.locoPos).lerp(i.position,.5)}hasBusiness(t){return this.state!=="play"?!1:this.riders.some(e=>e.dest===t)?!0:t.waiting.some(e=>e.state==="waiting")&&this.seatFree.some(e=>e)}updateStations(t){let e=null;for(let n of this.stations){let i=this.hasBusiness(n),r=n.group.userData.ring;if(r.visible=i&&!this.dwell,r.visible){r.rotation.y+=t*1.5,r.material.opacity=.55+Math.sin(this.t*6)*.3;let c=1+Math.sin(this.t*4)*.06;r.scale.set(c,c,c),r.position.z=20}let o=this.locoPos.distanceTo(n.group.position)<160;for(let c of n.waiting)c.state==="waiting"&&(c.obj.userData.rig.mood=o?"wave":"look");if(!i||this.dwell||this.state!=="play")continue;let a=this.aheadMain(n.stopS),l=this.main.L-a;if((a<3&&Math.abs(this.v)<3.5||l<2)&&this.laneAt()===0&&this.lane===0){this.beginDwell(n);continue}a<340&&a>8&&this.lane!==0&&(e="station",n.said||(n.said=!0,Zt(`${gs[n.colorName]} station! Go to the left track!`)),a<(this.little?240:170)&&this.t-(this.steerT||0)>.25&&this.steer(-1)),a>500&&l>60&&(n.said=n.missed=!1),l>6&&l<60&&!n.missed&&(n.missed=!0,$.oops(),this.hud.toast("We missed the station! Next time, the left track!","\u{1F501}"),Zt("Oops! We missed it. We will come around again!"),this.mission&&!this.mission.done&&setTimeout(()=>this.state==="play"&&!this.dwell&&this.makeShortcut(n),2500))}this.dwell&&this.updateDwell(t),this.stopPrompt=e,this.little&&this.state==="play"&&!this.dwell&&!this.stations.some(i=>this.hasBusiness(i)&&this.aheadMain(i.stopS)<260)&&this.lane!==1&&this.t-(this.steerT||0)>2&&this.steer(this.lane<1?1:-1)}beginDwell(t){this.v=0,this.dwell={st:t,t:0,queue:[],phase:"arrive"},this.throttle<0&&(this.throttle=0),this.throttle=0,this.hud.setThrottle(0),$.bell();let e=this.riders.filter(o=>o.dest===t),n=this.dwell.queue;e.forEach(o=>n.push({type:"off",p:o}));let i=t.waiting.filter(o=>o.state==="waiting"),r=this.seatFree.filter(o=>o).length+e.length;for(let o of i){if(r<=0)break;n.push({type:"on",p:o}),r--}Zt(e.length?`${gs[t.colorName]} station! Everybody off!`:`${gs[t.colorName]} station! All aboard!`),this.hud.hint(null)}updateDwell(t){let e=this.dwell;if(e.t+=t,e.busy||this.space.active)return;if(e.wait>0){e.wait-=t;return}if(e.t<.5)return;let n=e.queue.shift();if(n){e.busy=!0,n.type==="off"?this.hopOff(n.p,e.st,()=>{e.busy=!1,e.wait=.05}):this.hopOn(n.p,e.st,()=>{e.busy=!1,e.wait=.05});return}if(e.phase!=="ready"){if(this.delivered>=this.goal){this.finish(),this.dwell=null;return}if((!this.mission||this.mission.done)&&!e.started){e.started=!0,this.startMission(e.st);let i=e.st.waiting.filter(r=>r.state==="waiting");if(i.length){for(let r of i)e.queue.push({type:"on",p:r});e.wait=1.2;return}}e.phase="ready",e.readyT=0,$.whistle(!0),this.hud.toast("All aboard! Go go go!","\u{1F682}")}e.readyT+=t,e.readyT>(this.little?1:.9)&&this.depart()}depart(){if(!this.dwell)return;let t=this.dwell.st;t.said=!0,t.missed=!0,this.dwell=null,this.throttle=2,this.v=Math.max(this.v,8),this.legStart(),this.hud.setThrottle(this.throttle),this.hud.hint(null)}hopOn(t,e,n){let i=this.seatFree.findIndex(o=>o);if(i<0)return n();this.seatFree[i]=!1,t.state="boarding",e.waiting=e.waiting.filter(o=>o!==t);let r=this.train.seats[i];t.seat=i,t.obj.userData.rig.mood="cheer",this.tween(t.obj,r,.5,5,()=>{t.state="riding",t.obj.userData.rig.mood="ride",t.obj.rotation.set(0,0,0),t.obj.scale.setScalar(t.size||1);let o=t.mission;o&&++o.boarded===o.members.length&&this.missionBoarded(o),t.balloon.position.set(2.3*(t.seat%2?1:-1),1.4,-.6),this.riders.push(t),$.hop(),n()}),$.boing()}hopOff(t,e,n){let i=t.mission;if(i&&i.type==="space"&&i.rocket&&e===i.dest){this.seatFree[t.seat]=!0,this.riders=this.riders.filter(a=>a!==t),t.state="rocket";let o=this.space.seatFor(t,i);if(t.balloon){let a=t.balloon;this.scene.attach(a),this.floaters=this.floaters||[],this.floaters.push({o:a,t:0}),t.balloon=null}t.obj.userData.rig.mood="cheer",this.tween(t.obj,o,.7,7,()=>{t.obj.scale.setScalar(t.spaceScale),t.obj.userData.rig.mood="wave",$.hop(),this.addCarrots(1),++i.arrived===i.members.length&&this.space.launch(i,e),n()}),$.boing();return}this.seatFree[t.seat]=!0,this.riders=this.riders.filter(o=>o!==t),t.state="leaving";let r=new Ie;if(t.parents){let o=t.parents[0].position,a=t.parents[1].position;r.position.set((o.x+a.x)/2-1.2,1.3,(o.z+a.z)/2)}else r.position.set(7.4+(this.r()-.5)*2,1.3,-14+this.r()*10);e.group.add(r),t.balloon.position.set(.75,1.3,.25),this.tween(t.obj,r,.5,5,()=>{if(t.obj.userData.rig.mood="cheer",t.obj.rotation.y=-Math.PI/2,t.obj.scale.setScalar(t.size||1),t.parents){for(let c of t.parents)c.userData.rig.mood="cheer",c.rotation.y=Math.PI;let l=t.parents[0].getWorldPosition(new L);this.fx.hearts(l.x,l.y+3,l.z,24),setTimeout(()=>this.fx.hearts(l.x,l.y+3,l.z,16),600),setTimeout(()=>{for(let c of t.parents)this.fading.push({o:c,t:0})},2600)}let o=t.mission;o&&++o.arrived===o.members.length?this.missionDone(o,t):(this.addCarrots(2),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,12),$.hop());let a=t.balloon;this.scene.attach(a),this.floaters=this.floaters||[],this.floaters.push({o:a,t:0}),t.balloon=null,setTimeout(()=>{t.leaveT=0},1800),n()}),$.boing()}tween(t,e,n,i,r){this.scene.attach(t);let o=t.position.clone(),a=t.quaternion.clone();this.tweens=this.tweens||[],this.tweens.push({obj:t,target:e,from:o,q0:a,t:0,dur:n,arc:i,cb:r})}updateTweens(t){if(!this.tweens)return;let e=new L,n=new Ve;this.tweens=this.tweens.filter(i=>{i.t+=t/i.dur;let r=Math.min(1,i.t);return i.target.getWorldPosition(e),i.target.getWorldQuaternion(n),i.obj.position.lerpVectors(i.from,e,pi(r)),i.obj.position.y+=Math.sin(r*Math.PI)*i.arc,i.obj.quaternion.slerpQuaternions(i.q0,n,r),r>=1?(i.target.attach(i.obj),i.obj.position.set(0,0,0),i.obj.quaternion.identity(),i.cb&&i.cb(),!1):!0})}checkHazards(t,e){if(this.cur.branch)return;let n=7-this.offsets[0];for(let i of this.rows){if(i.passed||this.main.wrap(i.s-(t+n))>e)continue;i.passed=!0;let o=!1,a=this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<1.3;for(let l of i.items)if(l.state==="on"&&Math.abs(this.latCur-l.lat)<3.1){if(this.little&&a){let c=l.obj.position;this.fx.sparkle(c.x,c.y+4,c.z,18,{r:1,g:.9,b:.4},10),this.addCarrots(1),$.tone(1046,{type:"triangle",peak:.08,rel:.2}),this.t-(this.wheeT||-99)>8&&(this.wheeT=this.t,this.hud.toast("Wheee! Over it!","\u{1F998}"));continue}if(this.t<(this.safeT||0))continue;o=!0,this.hitHazard(l)}!o&&i.items.some(l=>l.state==="on"&&!this.little)&&(this.dodged++,this.dodgeRun++,this.dodgeRun%5===0?(this.addCarrots(5),$.fanfare(),this.hud.toast(`${this.dodgeRun} dodges in a row! +5`,"\u2B50"),Zt(this.dodgeRun>=10?"Wow! Super driver!":"Great driving!")):Math.abs(this.latCur-i.items[0].lat)<6.5&&$.tone(1320,{type:"triangle",peak:.06,rel:.1}))}}hitHazard(t){let e=t.obj.position;if(this.turboT>0){t.state="fly",t.t=0,t.vel=new L((this.r()-.5)*18,22,0).addScaledVector(this.locoFwd,30),this.fx.confettiBurst(e.x,e.y+2,e.z,50,10),this.fx.sparkle(e.x,e.y+2,e.z,30,{r:1,g:.9,b:.3},12),$.pop(),this.addCarrots(2),this.hud.toast("SMASH! Super speed!","\u{1F4A5}"),this.shake=.5;return}if(t.kind==="mud"){this.slowT=2.2;for(let i=0;i<10;i++)this.fx.puff(e.x+(this.r()-.5)*4,e.y+1,e.z+(this.r()-.5)*4,{vy:6,big:.8,color:{r:.45,g:.3,b:.15}});$.boing(),this.hud.toast("Splash! Muddy!","\u{1F4A6}"),Zt("Splash! Muddy wheels!"),this.shake=.35;return}this.bonks++,this.dodgeRun=0,this.safeT=this.t+1.4,this.v*=.35,this.slowT=1.6,this.shake=1,t.state="fly",t.t=0,t.vel=new L(0,16,0).addScaledVector(this.locoFwd,14).add(new L((this.r()-.5)*16,0,(this.r()-.5)*16)),t.alert&&(t.alert.visible=!1),$.oops(),$.boing(),t.animal&&$.animal(t.obj.userData.rig.sound),this.fx.sparkle(e.x,e.y+3,e.z,30,{r:1,g:1,b:.6},10);for(let i=0;i<6;i++)this.fx.puff(e.x,e.y+1,e.z,{vy:5,big:.9});let n=this.train.driver.userData.rig;if(n.mood="cheer",this.little){this.hud.toast("Bonk! Oopsie!","\u{1F648}"),Zt("Bonk! Oopsie!");return}if(this.addCarrots(-3),this.hearts--,this.hud.setHearts(this.hearts,this.maxHearts),this.hearts<=0){this.fail();return}this.hud.toast(this.hearts===1?"Bonk! Last heart, be careful!":"Bonk! Watch out!","\u{1F4A5}"),Zt(this.hearts===1?"Bonk! Last heart! Be careful!":"Bonk! Watch out!")}updateHazards(t){let e=null,n=!1,i=Math.max(95,Math.abs(this.v)*4.6);if(this.scanT-=t,this.scanT<=0&&this.state==="play"){this.scanT=3,this.hud.scoutSnap();for(let l of this.rows)this.aheadMain(l.s)<460&&(l.seen=!0)}for(let l of this.rows){let c=this.aheadMain(l.s),h=this.main.L-c;if(h<400&&h>0&&(l.passed=!0),l.passed&&h>90){for(let u of l.items)this.dropObj(u);l.dead=!0;continue}for(let u of l.items)if(u.t+=t,u.state==="on"){if(u.animal){let f=!!u.moving;if(ta(u.obj,t,f),u.moving&&c<420){let p=Math.sin(u.t*u.speed+u.phase);u.lat=ke(p*1.25,-1,1)*xn,u.lane=ke(Math.round(1-u.lat/xn),0,2),this.placeHazard(u);let x=this.main.at(l.s,Yc);u.obj.rotation.y=Math.atan2(x.tz,-x.tx)*(Math.cos(u.t*u.speed+u.phase)>0?1:-1)}let d=c<260&&!l.passed;u.alert&&(u.alert.visible=d,d&&u.alert.position.set(u.obj.position.x,u.obj.position.y+7+Math.sin(this.t*5)*.4,u.obj.position.z)),d&&c<200&&(n=!0)}}else if(u.state==="fly")u.vel.y-=40*t,u.obj.position.addScaledVector(u.vel,t),u.obj.rotation.x+=t*6,u.obj.rotation.z+=t*4,u.t>1.6&&(u.state="gone",u.obj.visible=!1);else if(u.state==="leaving"){let f=Math.min(1,u.t/1.2),d=this.main.at(l.s,Yc),p=(2+26*f)*u.side;u.obj.position.set(u.from.x+d.tz*p,mn(u.from.y,this.world.groundAt(u.from.x+d.tz*p,u.from.z-d.tx*p),f)+Math.sin(f*Math.PI)*5,u.from.z-d.tx*p),u.obj.rotation.y=Math.atan2(d.tz*u.side,-d.tx*u.side),ta(u.obj,t,!0),f>=1&&(u.state="gone")}if(!l.passed&&c<i&&c>12&&!e){let u=l.items.filter(f=>f.state==="on"&&f.lane===this.lane);u.length&&(e={row:l,h:u[0],d:c})}}this.rows.some(l=>l.dead)&&(this.rows=this.rows.filter(l=>!l.dead));let r=!1;for(let l of this.rows){if(!l.herd||l.passed||!l.items.some(h=>h.state==="on"))continue;this.aheadMain(l.s)<230&&(r=!0,!l.warned&&this.state==="play"&&(l.warned=!0,Zt("Animals on every track! Toot toot!"),this.hud.toast("Toot the whistle!","\u{1F4EF}"),$.satBeeps()))}let o=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let l of this.rows){if(l.passed)continue;let c=this.aheadMain(l.s);c>8&&c<50&&(o=!0,!l.warned&&this.t-(this.jumpSaidT||-99)>7&&(l.warned=!0,this.jumpSaidT=this.t,Zt("Jump! Press the button!")))}this.hazJump=o,this.tootPrompt=n||r;let a=null;if(e&&this.state==="play"&&!this.dwell){let l=new Set(e.row.items.filter(u=>u.state==="on").map(u=>u.lane)),c=[0,1,2].filter(u=>!l.has(u)).sort((u,f)=>Math.abs(u-this.lane)-Math.abs(f-this.lane)),h=c.length?c[0]:this.lane;if(a=h<this.lane?"left":h>this.lane?"right":null,!e.row.warned&&a){e.row.warned=!0;let u=e.h,f=u.animal?`A ${u.kind}`:ia[u.kind].say;u.animal&&u.moving?Zt(`${f} is walking on the tracks! Watch out!`):Zt(`${f} ahead! Go ${a}!`),$.satBeeps()}}this.dodgePrompt=a}updateTrip(){let t=this.mission;if(!t||t.done||this.dwell||this.state!=="play"){this.hud.trip(null);return}(!this.legTo||this.legTo!==(t.boarded<t.members.length?t.from:t.dest))&&this.legStart();let e=this.aheadMain(this.legTo.stopS);this.hud.trip(this.legK(),this.legTo.place.icon),!this.almostSaid&&e<420&&this.legLen>600&&(this.almostSaid=!0,Zt(t.boarded<t.members.length?"Almost there! Hold on, we are coming!":"Almost there! Keep going!"))}setupStreaks(){this.streaks=[];let e=new Float32Array(420),n=new Float32Array(420);for(let r=0;r<70;r++){let o=Math.random()*Math.PI*2,a=.42+Math.random()*.5;this.streaks.push({ax:Math.cos(o)*a*1.6,ay:Math.sin(o)*a*.9,z:-8-Math.random()*70,len:.6+Math.random()*.8})}let i=new he;i.setAttribute("position",new xe(e,3)),i.setAttribute("color",new xe(n,3)),this.streakMat=new $n({vertexColors:!0,transparent:!0,opacity:0,blending:Fe,depthWrite:!1,fog:!1}),this.streakObj=new As(i,this.streakMat),this.streakObj.frustumCulled=!1,this.streakObj.renderOrder=5,this.scene.add(this.streakObj),this.dustT=0}updateStreaks(t){let e=Math.max(0,this.v),n=this.turboT>0,i=this.camMode===3?0:ke((e-17)/14,0,1)*.5+(n?.5:0);this.streakMat.opacity=gn(this.streakMat.opacity,i,4,t);let r=this.streakObj;if(r.visible=this.streakMat.opacity>.01,r.visible){r.position.copy(this.cam.position),r.quaternion.copy(this.cam.quaternion);let o=r.geometry.attributes.position.array,a=r.geometry.attributes.color.array,l=e*2.2+25;for(let c=0;c<this.streaks.length;c++){let h=this.streaks[c];h.z+=l*t,h.z>-4&&(h.z=-60-Math.random()*25);let u=h.z,f=h.z-h.len*(4+e*.35);o.set([h.ax*-u,h.ay*-u,u,h.ax*-f,h.ay*-f,f],c*6);let d=n?[1,.85+.15*Math.sin(c),.6]:[1,1,1];a.set([...d,0,0,0],c*6)}r.geometry.attributes.position.needsUpdate=!0,r.geometry.attributes.color.needsUpdate=!0}}updateRocket(t){let e=this.rocket;if(!e)return;let n=this.aheadMain(e.s),i=e.g.userData;if(e.t+=t,e.state==="wait")this.state==="play"&&n<520&&n>120&&(e.state="count",e.t=0,Zt("Rocket launch! Five! Four! Three! Two! One! Blast off!"),this.hud.toast("Rocket launch! Look!","\u{1F680}"));else if(e.state==="count"){let r=5-Math.floor(e.t*.95);if(r!==e.shown&&r>=1&&(e.shown=r,this.hud.countdown(String(r)),$.tone(660,{type:"square",peak:.08,rel:.15})),e.t>5.3){e.state="fly",e.t=0,e.vy=0,i.flame.visible=!0,this.hud.countdown("BLAST OFF! \u{1F680}"),$.whoosh(),$.firework(),this.shake=.8,this.addCarrots(5);for(let o of this.riders)o.obj.userData.rig&&(o.obj.userData.rig.mood="cheer")}}else if(e.state==="fly"){e.vy+=t*(6+e.t*6),i.rocket.position.y+=e.vy*t,i.rocket.rotation.z=Math.min(.5,e.t*.02),i.flame.scale.set(1+Math.sin(this.t*40)*.12,1+Math.sin(this.t*33)*.2+Math.min(1.5,e.t*.1),1),i.light.intensity=3e5;let r=i.rocket.getWorldPosition(Zi);e.smoke=(e.smoke||0)-t,e.smoke<=0&&(e.smoke=.05,this.fx.puff(r.x+(this.r()-.5)*6,r.y-6,r.z+(this.r()-.5)*6,{vy:-4,vx:(this.r()-.5)*20,vz:(this.r()-.5)*20,big:3+Math.min(3,e.t*.4)})),e.t<3&&this.r()<.3&&$.chuff(.4),e.t>26&&(e.state="gone",i.rocket.visible=!1,i.light.intensity=0)}else e.state==="gone"&&n>900&&this.main.L-n>700&&(e.state="wait",e.shown=0,i.rocket.position.y=3,i.rocket.rotation.z=0,i.rocket.visible=!0,i.flame.visible=!1)}updateCarrots(t){let e=this.carrotField,n=this.front;for(let r of e.items){if(!r.on)continue;let o=r.x-n.x,a=r.z-n.z,l=r.y-(n.y+2);o*o+a*a<12&&Math.abs(l)<(this.little?3.4:8)&&(r.on=!1,r.back=45,this.addCarrots(1),this.power=Math.min(1,this.power+.07),$.carrot(),this.combo=this.t-(this.comboT||-9)<1.6?(this.combo||0)+1:1,this.comboT=this.t,this.combo>=3&&this.hud.combo(this.combo),this.combo===10&&(this.addCarrots(5,"Carrot party!"),this.hud.toast("CARROT PARTY! +5","\u{1F955}"),Zt("Carrot party!"),$.fanfare(),this.fx.confettiBurst(r.x,r.y+2,r.z,80,12)),this.fx.sparkle(r.x,r.y,r.z,12,{r:1,g:.6,b:.15},8),this.power>=1&&!this.powerSaid&&(this.powerSaid=!0,Zt("Super speed is ready!"),this.hud.toast("Super Speed ready!","\u26A1")))}this.power<1&&(this.powerSaid=!1);let i=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let r of e.items){if(!r.on||!r.high)continue;let o=this.aheadMain(r.s);if(o>14&&o<60){i=!0,this.jumpSaidG!==r.group&&this.t-(this.jumpSaidT||-99)>14&&(this.jumpSaidG=r.group,this.jumpSaidT=this.t,Zt("Jump! Press the button!"));break}}this.jumpPrompt=i||this.hazJump,this.pruneT=(this.pruneT||0)-t,this.pruneT<=0&&(this.pruneT=1,e.items=e.items.filter(r=>!r.temp||r.on&&this.aheadMain(r.s)<this.main.L-40)),e.update(t);for(let r of this.bunches)r.on?(r.g.position.y+=Math.sin(this.t*1.3+r.s)*.01,r.g.rotation.y=Math.sin(this.t*.5+r.s)*.3):(r.back-=t,r.back<=0&&(r.on=!0,r.g.visible=!0))}updateDecor(t){this.updateTweens(t);for(let e of this.families){let n=e.g.position.distanceTo(this.locoPos);if(e.g.visible=n<200,!e.g.visible)continue;let i=this.aheadMain(e.s);!e.said&&i<150&&i>40&&this.state==="play"&&(e.said=!0,Zt(`Look! A ${e.kind} family! Press the button to say hi!`)),i>600&&this.main.L-i>200&&(e.said=!1),e.members.forEach((r,o)=>{let a=r.userData.rig;if(a&&(a.mood=n<90?e.jumpT>=0?"cheer":"wave":"look"),Pi(r,t),e.jumpT>=0){let l=(e.jumpT-o*.12)/.6;r.position.y=l>0&&l<1?Math.sin(l*Math.PI)*(o>=2?2.2:1.4):0}}),e.jumpT>=0&&(e.jumpT+=t,e.jumpT>1.6&&(e.jumpT=-1))}for(let e of this.critters)if(e.obj.visible&&(e.bunny?(Pi(e.obj,t),e.hopT-=t,e.hopT<0&&e.jump<=0&&(e.hopT=1.5+Math.random()*3,e.jump=.01,e.obj.rotation.y+=(Math.random()-.5)*2)):ta(e.obj,t,!1),e.jump>0)){e.jump+=t/.55;let n=Math.min(1,e.jump),i=Jm.set(Math.sin(e.obj.rotation.y),0,Math.cos(e.obj.rotation.y));e.bunny&&e.obj.position.addScaledVector(i,t*6),e.obj.position.distanceTo(e.home)>25&&(e.obj.rotation.y+=Math.PI);let r=this.world.groundAt(e.obj.position.x,e.obj.position.z);e.obj.position.y=r+Math.sin(n*Math.PI)*2.2,n>=1&&(e.jump=0)}for(let e of this.passengers)if(e.leaveT!==void 0){e.leaveT+=t;let n=e.leaveT/.6;e.obj.scale.setScalar(Math.max(.001,1-n)),n>=1&&(e.obj.parent&&e.obj.parent.remove(e.obj),e.leaveT=void 0,e.state="gone")}this.passengers=this.passengers.filter(e=>e.state!=="gone"),this.fading=(this.fading||[]).filter(e=>{e.t+=t;let n=e.t/.7;return e.o.position.y+=t*2,e.o.scale.setScalar(Math.max(.001,(e.s0||(e.s0=e.o.scale.x))*(1-n))),n>=1?(e.o.parent&&e.o.parent.remove(e.o),!1):!0}),this.floaters&&(this.floaters=this.floaters.filter(e=>(e.t+=t,e.o.position.y+=t*6,e.o.position.x+=Math.sin(e.t*2)*t*2,e.t>8?(e.o.parent&&e.o.parent.remove(e.o),!1):!0)))}cullFar(t){if(this.cullT=(this.cullT||0)-t,this.cullT>0)return;this.cullT=.2;let e=this.cam.position,n=this.camMode===3?380:this.app.renderer.userData.quality==="low"?230:300,i=n*n,r=c=>c.getWorldPosition(Zi).distanceToSquared(e)<i,o=28900,a=c=>c.getWorldPosition(Zi).distanceToSquared(e)<o;for(let c of this.critters)c.obj.visible=a(c.obj);this.chunks||(this.chunks=[],this.scene.traverse(c=>{c.userData.chunk&&this.chunks.push(c)}));let l=this.camMode===3||this.space&&this.space.active?640:this.app.renderer.userData.quality==="low"?380:480;for(let c of this.chunks){let h=c.boundingSphere;c.visible=h.center.distanceTo(e)-h.radius<l}for(let c of this.passengers)c.state!=="riding"&&c.state!=="rocket"&&(c.obj.visible=this.space&&this.space.active||a(c.obj));for(let c of this.rows){let h=this.aheadMain(c.s),u=h<600||this.main.L-h<120;for(let f of c.items)(f.state==="on"||f.state==="leaving")&&(f.obj.visible=u&&r(f.obj))}}updateCamera(t){let e=this.space.active&&this.space.pose;if(e){if(this.camPos.copy(e.pos),this.camLook.copy(e.look),this.cam.position.copy(e.pos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let p=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*p,this.cam.position.y+=(Math.random()-.5)*p}this.cam.up.copy(e.up),this.cam.lookAt(e.look),this.fov=e.fov,this.cam.near!==2&&(this.cam.near=2),(Math.abs(this.cam.fov-e.fov)>.01||this.cam.near!==2)&&(this.cam.fov=e.fov,this.cam.updateProjectionMatrix());return}let n=this.locoPos,i=this.locoFwd,r=Jm.set(i.z,0,-i.x),o=Math.abs(this.v),a=new L,l=new L,c=3.2;if(this.state==="finish"){let p=this.t*.25;a.set(this.midPos.x+Math.cos(p)*55,this.midPos.y+22,this.midPos.z+Math.sin(p)*55),l.copy(this.midPos).y+=4,c=2}else if(this.dwell)a.copy(this.midPos).addScaledVector(r,-30).addScaledVector(i,-2),a.y+=24,l.copy(this.midPos).addScaledVector(r,7),l.y+=1,c=2.2;else if(this.camMode===1)a.copy(n).addScaledVector(i,-62),a.y+=48,l.copy(n).addScaledVector(i,30);else if(this.camMode===3)a.copy(this.midPos).addScaledVector(i,6+o*.6),a.y+=190+o*2,l.copy(this.midPos).addScaledVector(i,6+o*.6),c=2.4;else if(this.camMode===4)this.train.vehicles[0].localToWorld(a.set(-2.2,7.2,-.4)),l.copy(a).addScaledVector(i,70).addScaledVector(r,1.6),l.y-=7,c=30;else if(this.camMode===2)a.copy(n).addScaledVector(r,-26).addScaledVector(i,10),a.y+=5,l.copy(this.midPos),l.y+=3;else{let p=ra.copy(n).addScaledVector(r,-this.latCur*.55),x=this.cam.aspect<1?1:0;a.copy(p).addScaledVector(i,-(30+o*.45)-x*4),a.y+=17+o*.16+x*(20+o*.25),l.copy(p).addScaledVector(i,28+o*1-x*(6+o*.3)),l.y+=1.5;let m=this.skyWatch&&this.skyWatch.lookAt();m&&(Zi.copy(m),Zi.y=Math.min(Zi.y,n.y+60),l.lerp(Zi,.3));let g=this.rocket;if(g&&(g.state==="count"||g.state==="fly"&&g.t<9)){let y=g.g.userData.rocket.getWorldPosition(Zi);y.y=Math.min(y.y+30,n.y+70),l.lerp(y,.22)}}if(this.state==="intro"){let p=pi(ke((this.introT-.6)/3.4,0,1)),x=ra.copy(n);x.y+=1300,x.addScaledVector(i,-60),this.camPos.lerpVectors(x,a,p),this.camLook.copy(l)}else this.camSnap?(this.camSnap=!1,this.camPos.copy(a),this.camLook.copy(l)):(this.camPos.x=gn(this.camPos.x,a.x,c,t),this.camPos.y=gn(this.camPos.y,a.y,c,t),this.camPos.z=gn(this.camPos.z,a.z,c,t),this.camLook.x=gn(this.camLook.x,l.x,c*1.6,t),this.camLook.y=gn(this.camLook.y,l.y,c*1.6,t),this.camLook.z=gn(this.camLook.z,l.z,c*1.6,t));let h=this.world.groundAt(this.camPos.x,this.camPos.z);this.camPos.y<h+3&&(this.camPos.y=h+3);let u=this.camMode===4&&!this.dwell&&this.state==="play"?.35:2;if(this.cam.near!==u&&(this.cam.near=u,this.cam.updateProjectionMatrix()),this.cam.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let p=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*p,this.cam.position.y+=(Math.random()-.5)*p,this.cam.position.z+=(Math.random()-.5)*p}let f=this.camMode===3&&this.state==="play"&&!this.dwell;if(this.satK=gn(this.satK||0,f?1:0,3,t),f!==this.satOn&&(this.satOn=f,document.body.classList.toggle("satcam",f)),this.cam.up.set(0,1,0).lerp(ra.copy(i).setY(0).normalize(),this.satK).normalize(),this.cam.lookAt(this.camLook),f&&(this.satAltT=(this.satAltT||0)-t,this.satAltT<=0)){this.satAltT=.25;let p=this.level,x=p.lat-n.z/111320,m=p.lon+n.x/(111320*Math.cos(p.lat*Math.PI/180));VM().textContent=`${x.toFixed(4)}\xB0${x>=0?"N":"S"}  ${Math.abs(m).toFixed(4)}\xB0${m>=0?"E":"W"}  \xB7  ${Math.round(this.camPos.y-n.y)} m up`}let d=f?44:56+(this.turboT>0?16:o*.12);this.fov=gn(this.fov,d,3,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}finish(){this.state="finish",this.finishT=0,this.throttle=1,this.hud.hint(null),$.fanfare(),Zt("Hooray! Every mission complete! You are a super train driver!"),this.hud.toast("You did it!","\u{1F3C6}")}fail(){this.state="finish",this.failed=!0,this.finishT=0,this.hud.hint(null),$.oops(),Zt("Oh no! Out of hearts! Let\u2019s try again!"),this.hud.toast("Out of hearts!","\u{1F494}")}updateFinish(t){if(this.finishT+=t,this.failed){this.finishT>3.2&&this.state==="finish"&&(this.state="results",this.app.results(this,{fail:!0,stars:0,carrots:0,carrotsGot:this.carrotsGot,time:this.time,par:0,bonks:this.bonks,delivered:this.delivered}));return}if(this.fwT=(this.fwT||0)-t,this.fwT<0){this.fwT=.35+Math.random()*.4;let e=Math.random()*6.28,n=this.midPos;this.fx.firework(n.x+Math.cos(e)*60,n.y+50+Math.random()*30,n.z+Math.sin(e)*60),$.firework()}if(this.finishT>6&&this.state==="finish"){this.state="results";let e=this.level,n=e.par*1.35*(this.hard?.85:1)*(this.little?1.4:1),i=1+(this.carrotsGot>=e.carrotGoal?1:0)+(this.bonks<=(this.little?99:3)?1:0),r=this.save,o=r.stars[e.id]||0;r.stars[e.id]=Math.max(o,i),r.carrots+=this.carrots,(!r.best[e.id]||this.time<r.best[e.id])&&(r.best[e.id]=Math.round(this.time)),r.postcards.includes(e.id)||r.postcards.push(e.id),Yi(),this.app.results(this,{stars:i,carrots:this.carrots,carrotsGot:this.carrotsGot,time:this.time,par:n,newBest:i>o,bonks:this.bonks,dodged:this.dodged})}}dispose(){this.unsub&&this.unsub(),this.satEvent.dispose(),this.skyWatch.dispose(),this.space.dispose(),document.body.classList.remove("satcam"),this.cam.up.set(0,1,0),this.train.dispose()}};function zM(s){return 1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2)}function GM(s){return{carrots:"Carrot Lane!",beach:"Beach Run!",oasis:"Oasis Loop!",canyon:"Canyon Cutoff!",blossom:"Blossom Lane!",tortoise:"Tortoise Trail!",lights:"Starlight Loop!"}[s]||"Secret path!"}var Yc={},Jm=new L,Km=new L,Zi=new L,ra=new L,VM=()=>document.getElementById("satAlt");var Qm=45,t0={station:.36,telescope:.6,camera:.5,weather:.5},mf=s=>106+s*.022;function Zc(s,t,e=1){let n=Wi.degToRad(s),i=Wi.degToRad(t);return new L(Math.cos(n)*Math.sin(i)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(i)*e)}var jc=class{constructor(t){this.renderer=t,this.scene=new qn,this.scene.background=new Mt(329752),this.camera=new Ge(40,1,1,5e4),this.camera.position.set(0,0,330),this.earth=new ct,this.scene.add(this.earth),this.q=new Ve,this.qWant=new Ve,this.spin=0,this.camDist=330,this.camWant=330,this.offsetX=0,this.offsetXWant=0,this.t=0;let e=new L(-.5,.45,.75).normalize();this.mat=new Ue({uniforms:{map:{value:null},uSun:{value:e},uHas:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vObj; varying vec3 vView;
        void main(){ vObj = normalize(position); vN = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position,1.0); vView = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uSun; uniform float uHas;
        varying vec3 vN; varying vec3 vObj; varying vec3 vView;
        const float PI = 3.14159265;
        void main(){
          float lat = asin(clamp(vObj.y, -1.0, 1.0));
          float lon = atan(vObj.x, vObj.z);
          float u = lon / (2.0 * PI) + 0.5;
          float la = clamp(lat, -1.484, 1.484);
          float my = 0.5 - log(tan(PI * 0.25 + la * 0.5)) / (2.0 * PI);
          vec3 col = texture2D(map, vec2(u, 1.0 - my)).rgb;
          if (uHas < 0.5) col = vec3(0.1, 0.3, 0.6);
          float pole = smoothstep(1.40, 1.484, abs(lat));
          col = mix(col, vec3(0.93, 0.96, 1.0), pole);
          col = pow(col, vec3(0.9)) * 1.12;
          float d = dot(normalize(vN), uSun);
          float light = smoothstep(-0.25, 0.6, d) * 0.95 + 0.12;
          vec3 c = col * light;
          float water = smoothstep(0.05, 0.2, col.b - col.r);
          vec3 h = normalize(uSun + vView);
          c += vec3(1.0, 0.95, 0.85) * pow(max(dot(normalize(vN), h), 0.0), 60.0) * water * 0.6;
          float rim = pow(1.0 - max(dot(normalize(vN), vView), 0.0), 3.0);
          c += vec3(0.35, 0.6, 1.0) * rim * 0.9;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sphere=new Ot(new ie(100,96,64),this.mat),this.earth.add(this.sphere);let n=$t(1024,512),i=n.getContext("2d"),r=i.createImageData(1024,512),o=mi(5);for(let p=0;p<512;p++)for(let x=0;x<1024;x++){let m=x/1024,g=Vn(o,x/70,p/50,5)*(1-m)+Vn(o,(x-1024)/70,p/50,5)*m,y=(p*1024+x)*4,M=Math.max(0,Math.min(1,(g-.04)*3.2));r.data[y]=r.data[y+1]=r.data[y+2]=255,r.data[y+3]=M*200}i.putImageData(r,0,0),this.clouds=new Ot(new ie(101.6,64,48),new Ei({map:se(n),transparent:!0,depthWrite:!1,opacity:.85})),this.earth.add(this.clouds);let a=new Do(16777215,.6),l=new wi(16777215,2.2);l.position.copy(e).multiplyScalar(500),this.scene.add(a,l);let c=new Ot(new ie(112,64,48),new Ue({side:Qe,transparent:!0,depthWrite:!1,blending:Fe,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN; varying vec3 vV; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vV)), 2.2) * 2.6; gl_FragColor = vec4(vec3(0.3,0.6,1.0)*i, i); }"}));this.scene.add(c);let h=new Float32Array(3e3*3),u=Ee(3);for(let p=0;p<3e3;p++){let x=new L(u()-.5,u()-.5,u()-.5).normalize().multiplyScalar(8e3+u()*4e3);h.set([x.x,x.y,x.z],p*3)}let f=new he;f.setAttribute("position",new xe(h,3)),this.scene.add(new ai(f,new Si({map:Ln(),size:2.2,sizeAttenuation:!1,transparent:!0,depthWrite:!1}))),this.ringGroup=new ct,this.ringGroup.rotation.set(.35,0,.18),this.scene.add(this.ringGroup);let d=new Ot(new Ne(132,.5,8,200),new Dt({color:16765503,emissive:16752640,emissiveIntensity:.5,metalness:.6,roughness:.3}));d.rotation.x=Math.PI/2,this.ringGroup.add(d),this.pins=[],this.pinGroup=new ct,this.earth.add(this.pinGroup),this.setLook({}),this.simBase=Date.now(),this.simT0=0,this.simRate=Qm,this.follow=-1,this.satGroup=new ct,this.earth.add(this.satGroup),this.sats=Kn.map(p=>{let x=Br(p.kind,p.color);x.scale.setScalar(t0[p.kind]);let m=180,g=new he;g.setAttribute("position",new xe(new Float32Array(m*3),3)),g.setAttribute("color",new xe(new Float32Array(m*4),4));let y=new ss(g,new $n({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Fe}));y.frustumCulled=!1;let M=WM(p);return this.satGroup.add(x,y,M),{S:p,obj:x,line:y,N:m,tag:M,pos:{}}}),this.lineT=0,_c().then(p=>{try{this.earthPix={d:p.getContext("2d").getImageData(0,0,p.width,p.height).data,w:p.width,h:p.height}}catch{}let x=se(p,{aniso:8});x.generateMipmaps=!0,this.mat.uniforms.map.value=x,this.mat.uniforms.uHas.value=1})}setLook(t){this.orbitTrain&&(this.ringGroup.remove(this.orbitTrain.group),this.orbitTrain.dispose());let e=new ds({...t,count:Math.min(2,t.count||2)});e.group.scale.setScalar(.42),this.ringGroup.add(e.group),this.orbitTrain=e}setPins(t,e){this.pinGroup.clear(),this.pins=t.map((n,i)=>{let r=new ct,o=Zc(n.lat,n.lon,100);r.position.copy(o),r.lookAt(o.clone().multiplyScalar(2));let a=e[i],l=a.locked?9081766:a.stars?16763176:16736168,c=new Ot(new bt(.25,.25,6,8).rotateX(Math.PI/2),new Dt({color:16777215}));c.position.z=3;let h=new Ot(new ie(1.8,20,14),new Dt({color:l,emissive:l,emissiveIntensity:.6,roughness:.3}));h.position.z=6.5;let u=new dn(new sn({map:Ln(),color:l,transparent:!0,depthWrite:!1,blending:Fe}));u.scale.set(9,9,1),u.position.z=6.5;let f=new Ot(new Ls(2.4,3,32),new Je({color:l,transparent:!0,opacity:.8,side:Ce,depthWrite:!1}));return f.position.z=.3,r.add(c,h,u,f),r.userData={head:h,ring:f,halo:u,i},this.pinGroup.add(r),r})}focus(t,e,{offsetX:n=0,dist:i=330}={}){let r=Wi.degToRad(t),o=Wi.degToRad(e),a=new Ve().setFromAxisAngle(new L(0,1,0),-o),l=new Ve().setFromAxisAngle(new L(1,0,0),r);this.qWant.copy(l).multiply(a),this.camWant=i,this.offsetXWant=n,this.idle=!1}idleSpin(){this.idle=!0,this.camWant=380,this.offsetXWant=0}update(t,e=-1){if(this.t+=t,this.idle&&(this.spin+=t*.12,this.qWant.setFromEuler(new fn(.35,this.spin,0))),this.follow>=0){let i=this.sats[this.follow].pos;i.lat!==void 0&&this.focus(i.lat,i.lon,{offsetX:this.followOffset||0,dist:270})}this.q.slerp(this.qWant,1-Math.exp(-t*3.2)),this.earth.quaternion.copy(this.q),this.clouds.rotation.y+=t*.01,this.camDist=gn(this.camDist,this.camWant,2.6,t),this.offsetX=gn(this.offsetX,this.offsetXWant,3,t),this.camera.position.set(this.offsetX,0,this.camDist),this.camera.lookAt(this.offsetX,0,0),this.pins.forEach((i,r)=>{let o=r===e,a=o?1.6+Math.sin(this.t*5)*.15:1;i.scale.setScalar(gn(i.scale.x,a,8,t)),i.userData.head.position.z=6.5+(o?Math.abs(Math.sin(this.t*4))*2.5:0),i.userData.halo.position.z=i.userData.head.position.z,i.userData.ring.scale.setScalar(1+(this.t*.8+r*.3)%1*1.5),i.userData.ring.material.opacity=.8*(1-(this.t*.8+r*.3)%1)}),this.updateSats(t);let n=this.orbitTrain;if(n){let i=this.t*.18,r=132,o=n.offsets();n.vehicles.forEach((a,l)=>{let c=i-o[l]*.42/r;a.position.set(Math.cos(c)*r,.5/.42,-Math.sin(c)*r).divideScalar(.42);let h=c+.01;a.lookAt(new L(Math.cos(h)*r,.5/.42,-Math.sin(h)*r).divideScalar(.42))}),n.animate(t,12,this.t)}}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}simTime(){return this.simBase+(this.t-this.simT0)*1e3*this.simRate}realTime(t){t!==(this.simRate===1)&&(this.simBase=t?Date.now():this.simTime(),this.simT0=this.t,this.simRate=t?1:Qm,this.lineT=0)}isWater(t,e){let n=this.earthPix;if(!n)return null;let i=Math.max(-85,Math.min(85,t))*Math.PI/180,r=Math.floor((e+180)/360*n.w)%n.w,o=Math.floor((.5-Math.log(Math.tan(Math.PI/4+i/2))/(2*Math.PI))*n.h),a=0;for(let[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3]]){let h=(Math.min(n.h-1,Math.max(0,o+c))*n.w+(r+l+n.w)%n.w)*4,u=n.d[h],f=n.d[h+1],d=n.d[h+2];d>u+6&&d>=f-12&&u+f+d<420&&a++}return a>=3}satInfo(t){let e=this.sats[t],n=js(e.S.el,Date.now());return{...e.S,lat:n.lat,lon:n.lon,alt:n.alt,period:n.period,place:Fc(n.lat,n.lon,(i,r)=>this.isWater(i,r))}}updateSats(t){let e=this.simTime(),n={},i=this.earth.quaternion;for(let[r,o]of this.sats.entries()){js(o.S.el,e,o.pos);let a=Zc(o.pos.lat,o.pos.lon,mf(o.pos.alt));js(o.S.el,e+2e4,n);let l=Zc(n.lat,n.lon,mf(n.alt));o.obj.position.copy(a);let c=a.clone().applyQuaternion(i),h=l.clone().applyQuaternion(i);o.obj.up.copy(c).normalize(),o.obj.lookAt(h);let u=r===this.follow,f=t0[o.S.kind]*(u?1.7:1);o.obj.scale.setScalar(gn(o.obj.scale.x,f,6,t)),Hr(o.obj,this.t),o.tag.position.copy(a).multiplyScalar(1+6/a.length()*(u?1.6:1)),o.tag.scale.set(u?15:7,u?3.75:1.75,1),o.tag.material.opacity=this.follow<0||u?1:.45,o.line.material.opacity=this.follow<0?.55:u?1:.18}if(this.lineT-=t,!(this.lineT>0)){this.lineT=.5;for(let r of this.sats){let o=r.pos.period*6e4,a=r.line.geometry.attributes.position,l=r.line.geometry.attributes.color,c=new Mt(r.S.color);for(let h=0;h<r.N;h++){let u=h/(r.N-1);js(r.S.el,e+(u-.35)*o,n);let f=Zc(n.lat,n.lon,mf(n.alt));a.setXYZ(h,f.x,f.y,f.z);let d=u<.35?Math.pow(u/.35,2):1-Math.pow((u-.35)/.65,.7);l.setXYZW(h,c.r,c.g,c.b,d)}a.needsUpdate=l.needsUpdate=!0}}}pinWorld(t){return this.pins[t].userData.head.getWorldPosition(new L)}};function WM(s){let t=$t(512,128),e=t.getContext("2d");e.font="600 56px Fredoka, sans-serif";let n=`${s.emoji} ${s.name}`,i=Math.min(500,e.measureText(n).width+50);e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.roundRect((512-i)/2,20,i,88,44),e.fill(),e.fillStyle="#"+new Mt(s.color).getHexString(),e.fillRect((512-i)/2+30,98,i-60,6),e.fillStyle="#2a1f5c",e.textAlign="center",e.textBaseline="middle",e.fillText(n,256,66);let r=new dn(new sn({map:se(t),transparent:!0,depthWrite:!1}));return r.center.set(.5,0),r.renderOrder=5,r}var e0=[{cat:"engine",label:"Engine",items:Object.keys(qi).map((s,t)=>({v:s,cost:t<2?0:s==="gold"?120:25+t*5,swatch:qi[s]}))},{cat:"cars",label:"Cars",items:Object.keys(qi).map((s,t)=>({v:s,cost:s==="blue"||s==="red"?0:s==="gold"?100:20+t*4,swatch:qi[s]}))},{cat:"chimney",label:"Chimney",items:[{v:"classic",cost:0,icon:"\u{1F3A9}"},{v:"funnel",cost:30,icon:"\u{1F366}"},{v:"tall",cost:30,icon:"\u{1F56F}\uFE0F"},{v:"star",cost:80,icon:"\u2B50"},{v:"gold",cost:60,icon:"\u{1F451}"}]},{cat:"count",label:"Cars",items:[{v:1,cost:0,icon:"1\uFE0F\u20E3"},{v:2,cost:0,icon:"2\uFE0F\u20E3"},{v:3,cost:60,icon:"3\uFE0F\u20E3"},{v:4,cost:150,icon:"4\uFE0F\u20E3"}]},{cat:"face",label:"Face",items:[{v:!0,cost:0,icon:"\u{1F60A}"},{v:!1,cost:0,icon:"\u2699\uFE0F"}]},{cat:"driver",label:"Driver",items:[{v:"white",cost:0,icon:"\u{1F430}"},{v:"brown",cost:20,icon:"\u{1F90E}"},{v:"grey",cost:20,icon:"\u{1FA76}"},{v:"pink",cost:30,icon:"\u{1F338}"},{v:"choc",cost:30,icon:"\u{1F36B}"}]}],Jc=class{constructor(){this.scene=new qn;let t=$t(4,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fd3ff"),n.addColorStop(.6,"#d7f0ff"),n.addColorStop(1,"#fff4e0"),e.fillStyle=n,e.fillRect(0,0,4,256),this.scene.background=se(t),this.camera=new Ge(36,1,1,2e3),this.scene.add(new Ds(16777215,11584734,1.2));let i=new wi(16777215,2.6);i.position.set(40,60,30),i.castShadow=!0,i.shadow.mapSize.set(1024,1024);let r=i.shadow.camera;r.left=r.bottom=-40,r.right=r.top=40,this.scene.add(i);let o=new wi(16767472,1.2);o.position.set(-40,20,-40),this.scene.add(o),this.table=new ct;let a=new Ot(new bt(34,35,2,64),new Dt({color:16777215,roughness:.4}));a.position.y=-1,a.receiveShadow=!0,this.table.add(a);let l=new Ot(new Ne(34.2,.6,8,64),new Dt({color:16743107,emissive:16743107,emissiveIntensity:.3}));l.rotation.x=Math.PI/2,l.position.y=-.4,this.table.add(l);let c=new Dt({color:13225686,metalness:.8,roughness:.3});for(let u of[-1.5,1.5]){let f=new Ot(new Le(.4,.5,66),c);f.position.set(u,.5,0),this.table.add(f)}for(let u=-32;u<=32;u+=1.8){let f=new Ot(new Le(4.8,.36,.9),new Dt({color:8014378}));f.position.set(0,.18,u),this.table.add(f)}this.scene.add(this.table),this.sparkles=new ai(new he,new Si({map:Ln(),size:3,transparent:!0,depthWrite:!1,blending:Fe,color:16773800}));let h=new Float32Array(360);for(let u=0;u<120;u++)h.set([(Math.random()-.5)*120,Math.random()*50,(Math.random()-.5)*120-20],u*3);this.sparkles.geometry.setAttribute("position",new xe(h,3)),this.scene.add(this.sparkles),this.t=0,this.pop=1}setLook(t){this.train&&(this.table.remove(this.train.group),this.train.dispose()),this.train=new ds(t);let e=this.train.offsets(),n=e[e.length-1]+this.train.vehicles[this.train.vehicles.length-1].userData.len/2;this.train.vehicles.forEach((i,r)=>{i.position.set(0,.75,n/2-e[r])}),this.table.add(this.train.group),this.pop=0}update(t){this.t+=t,this.table.rotation.y+=t*.35,this.pop=Math.min(1,this.pop+t*3);let e=1+Math.sin(this.pop*Math.PI)*.06;this.train&&(this.train.group.scale.set(e,e,e),this.train.animate(t,4,this.t)),this.sparkles.rotation.y+=t*.05,this.camera.position.set(-18,28,78),this.camera.lookAt(-14,4,0)}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var Kc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Qc=class{constructor(t,{samples:e=4}={}){this.R=t,this.on=!0,this.bloom=!0,this.strength=.55,this.threshold=.82,this.vignette=.28;let n={type:In,depthBuffer:!1,stencilBuffer:!1};this.samples=e,this.rt=new un(4,4,{type:In,samples:e,depthBuffer:!0,stencilBuffer:!1}),this.mips=[0,1,2].map(()=>new un(4,4,n)),this.ups=[0,1].map(()=>new un(4,4,n)),this.cam=new Us(-1,1,1,-1,0,1),this.quad=new Ot(new pn(2,2)),this.quad.frustumCulled=!1,this.scene=new qn,this.scene.add(this.quad),this.bright=new Ue({uniforms:{tSrc:{value:null},uTexel:{value:new ot},uThr:{value:1},uExp:{value:1}},vertexShader:Kc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uExp; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
                 + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          c = min(c * 0.25 * uExp, vec3(16.0));
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float k = smoothstep(uThr, uThr * 1.6, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.down=new Ue({uniforms:{tSrc:{value:null},uTexel:{value:new ot}},vertexShader:Kc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          gl_FragColor = vec4(c / 8.0, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.up=new Ue({uniforms:{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ot}},vertexShader:Kc,fragmentShader:`uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec2 t = uTexel;
          vec3 c = texture2D(tSrc, vUv + vec2(-2.0, 0.0) * t).rgb + texture2D(tSrc, vUv + vec2(2.0, 0.0) * t).rgb
                 + texture2D(tSrc, vUv + vec2(0.0, -2.0) * t).rgb + texture2D(tSrc, vUv + vec2(0.0, 2.0) * t).rgb;
          c += (texture2D(tSrc, vUv + vec2(-1.0, -1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * t).rgb
              + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * t).rgb) * 2.0;
          gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.final=new Ue({uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:.5},uVig:{value:.3},uSat:{value:1.08},uAspect:{value:1},uTexel:{value:new ot},uSharp:{value:.45},uPop:{value:1}},vertexShader:Kc,fragmentShader:`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; uniform float uVig; uniform float uSat; uniform float uAspect;
        uniform vec2 uTexel; uniform float uSharp; uniform float uPop;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          /* contrast-adaptive sharpening: crisp edges and ground detail,
             gentler where there is already strong contrast (no halos) */
          vec3 n = texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb, s2 = texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb;
          vec3 e = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb, w = texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(n, s2), min(e, w))), mx = max(c, max(max(n, s2), max(e, w)));
          vec3 amp = clamp(min(mn, 2.0 - mx) / max(mx, 1e-3), 0.0, 1.0);
          vec3 wgt = -uSharp * 0.2 * sqrt(amp);
          c = max((c + (n + s2 + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0);
          vec3 b = texture2D(tBloom, vUv).rgb;
          c += b * uStrength;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = max(mix(vec3(l), c, uSat), 0.0);
          vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
          float v = smoothstep(0.35, 1.05, length(d));
          c *= 1.0 - uVig * v;
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          {
            /* "pop": a gentle S-curve and richer colour after tone mapping,
               so bright days look sunny rather than washed out */
            vec3 g = sqrt(clamp(gl_FragColor.rgb, 0.0, 1.0));
            float lg = dot(g, vec3(0.2126, 0.7152, 0.0722));
            g = mix(vec3(lg), g, 1.0 + 0.12 * uPop);
            g = clamp(g, 0.0, 1.0);
            g = mix(g, g * g * (3.0 - 2.0 * g), 0.5 * uPop);
            /* split tone: cool, clean shadows and warm sunlit highlights */
            float lt = dot(g, vec3(0.2126, 0.7152, 0.0722));
            g += uPop * (vec3(-0.025, 0.005, 0.045) * (1.0 - smoothstep(0.05, 0.5, lt)) + vec3(0.035, 0.018, -0.03) * smoothstep(0.45, 0.95, lt));
            g = clamp(g, 0.0, 1.0);
            gl_FragColor.rgb = g * g;
          }
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1})}setSize(t,e){t=Math.max(4,Math.floor(t)),e=Math.max(4,Math.floor(e)),this.w=t,this.h=e,this.rt.setSize(t,e);let n=t,i=e;for(let r=0;r<3;r++)n=Math.max(2,Math.floor(n/(r===0?4:2))),i=Math.max(2,Math.floor(i/(r===0?4:2))),this.mips[r].setSize(n,i),r<2&&this.ups[r].setSize(n,i);this.final.uniforms.uAspect.value=t/e,this.final.uniforms.uTexel.value.set(1/t,1/e)}setSamples(t){if(t===this.samples)return;this.samples=t;let e=this.rt.width,n=this.rt.height;this.rt.dispose(),this.rt=new un(e,n,{type:In,samples:t,depthBuffer:!0,stencilBuffer:!1})}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e){let n=this.R,i=n.getDrawingBufferSize(XM);(i.x!==this.w||i.y!==this.h)&&this.setSize(i.x,i.y);let r=n.autoClear;n.setRenderTarget(this.rt),n.render(t,e);let o=this.final.uniforms;if(!this.bloom){o.tScene.value=this.rt.texture,o.tBloom.value=this.mips[0].texture,o.uStrength.value=0,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r;return}let a=this.bright.uniforms;a.tSrc.value=this.rt.texture,a.uTexel.value.set(1/this.w,1/this.h),a.uThr.value=this.threshold,a.uExp.value=n.toneMappingExposure,this.pass(this.bright,this.mips[0]);for(let l=1;l<3;l++){let c=this.mips[l-1];this.down.uniforms.tSrc.value=c.texture,this.down.uniforms.uTexel.value.set(1/c.width,1/c.height),this.pass(this.down,this.mips[l])}this.up.uniforms.tSrc.value=this.mips[2].texture,this.up.uniforms.tAdd.value=this.mips[1].texture,this.up.uniforms.uTexel.value.set(1/this.mips[2].width,1/this.mips[2].height),this.pass(this.up,this.ups[1]),this.up.uniforms.tSrc.value=this.ups[1].texture,this.up.uniforms.tAdd.value=this.mips[0].texture,this.up.uniforms.uTexel.value.set(1/this.ups[1].width,1/this.ups[1].height),this.pass(this.up,this.ups[0]),o.tScene.value=this.rt.texture,o.tBloom.value=this.ups[0].texture,o.uStrength.value=this.strength,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r}dispose(){for(let t of[this.rt,...this.mips,...this.ups])t.dispose()}},XM=new ot;var n0=["Tip: press \u25BC near a glowing ring to stop at the station.","Tip: toot the horn to say hi to animals on the track!","Tip: collect carrots to fill up SUPER SPEED \u26A1","Tip: at a fork, pick \u25C0 or \u25B6 \u2014 rainbow paths have extra carrots!","Tip: balloons near the track pop when you toot!","Tip: red light? Stop and wait for green!","Every place is a real place on Earth, from a satellite!"],th=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent),gf=class{constructor(){let t=Y("gl");this.renderer=new dc({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});let e=this.renderer;e.outputColorSpace=Xe,e.toneMapping=No,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Fs;let n=/Mali-[GT][0-7]\d\b|Adreno \(TM\) [1-5]\d\d\b/i.test(this.gpuName())||/[?&]lite/.test(location.search);if(e.userData={quality:n?"low":"high"},Uu.lite=n,this.isTV=th,this.goodRuns=0,th){let r=Math.max(1,window.innerHeight*(window.devicePixelRatio||1));this.maxDpr=Math.min(window.devicePixelRatio||1,2)*Math.min(1,1080/r);let o=Math.max(1,window.innerHeight*this.maxDpr);this.minScale=Math.min(1,720/o),this.scale=Math.min(1,810/o)}else this.maxDpr=Math.min(window.devicePixelRatio||1,2),this.minScale=.6,this.scale=1;if(this.camera=new Ge(58,1,2,6e4),this.post=new Qc(e,{samples:n||th?2:4}),this.post.on=!/[?&]nopost/.test(location.search),this.hud=new Bc,this.nav=new kc,this.globe=new jc(e),this.garage=null,this.album=new Hc(this),Tm(),this.mode="boot",this.level=-1,this.sel=0,this.who=null,this.frames=[],/[?&]fps/.test(location.search)){let r=document.createElement("div");r.id="perfbox",r.style.cssText="position:fixed;left:4px;top:4px;z-index:99;font:11px monospace;color:#fff;background:#0009;padding:3px 6px;max-width:96vw;pointer-events:none",document.body.appendChild(r)}th?document.body.classList.add("tv"):window.matchMedia&&matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch");let i=kr();$.musicOn=i.music,$.sfxOn=i.sfx,window.addEventListener("resize",()=>this.resize()),this.resize(),On.on(()=>$.unlock()),window.addEventListener("pointerdown",()=>$.unlock(),{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.state==="play"&&this.pause(this.game),$.ctx&&(document.hidden?$.ctx.suspend():$.ctx.resume())}),window.onHidden=()=>this.game&&this.game.state==="play"&&!this.game.paused&&this.pause(this.game),this.last=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),this.boot(),window.BX=this}gpuName(){try{let t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{return""}}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.maxDpr*this.scale),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.globe.setSize(t,e),this.garage&&this.garage.setSize(t,e),this.viewH=e*this.maxDpr*this.scale}async boot(){gi("loading"),Y("loadTip").textContent="Every place in this game is a real place on Earth, seen from space!",Y("loadPlace").textContent="Getting the train ready\u2026";let t=0;await Promise.race([_c(()=>this.progress(++t/64)),Dr(9e3)]),this.progress(1),await Dr(250),this.title()}progress(t){Y("loadFill").style.width=`${Math.round(t*100)}%`,Y("loadTrain").style.left=`calc(${Math.round(t*100)}% - 2.5em)`}title(){this.mode="title",this.globe.idleSpin(),this.globe.setPins(Un,Un.map(()=>({}))),gi("title");let t=Y("profileCards");t.innerHTML="";let e={addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"},n=af.map(l=>{let c=ps(l.id),h=document.createElement("button");return h.className="card",h.innerHTML=`<div class="face">${e[l.id]||"\u{1F430}"}</div><div class="nm">${l.name}</div><div class="bl">${l.blurb}</div><div class="st">\u2B50 ${lf(c)} &nbsp; \u{1F955} ${c.carrots}</div>`,h.onclick=()=>{$.unlock(),$.cheer(),this.who=l,Sm(l.id),Zt(`Hi ${l.name}! Where should we go?`),this.map()},t.appendChild(h),h}),i=l=>Y("btnMusic").classList.toggle("off",!l),r=l=>Y("btnSfx").classList.toggle("off",!l);i($.musicOn),r($.sfxOn),Y("btnMusic").onclick=()=>{$.unlock(),$.setMusic(!$.musicOn),kr().music=$.musicOn,Yi(),i($.musicOn),$.musicOn&&this.menuMusic(!0)},Y("btnSfx").onclick=()=>{$.setSfx(!$.sfxOn),kr().sfx=$.sfxOn,Yi(),r($.sfxOn)};let o=bm(),a=Math.max(0,af.findIndex(l=>l.id===o));this.nav.set([...n,Y("btnMusic"),Y("btnSfx")],a,{onBack:()=>window.BunnyNative&&window.BunnyNative.exit&&window.BunnyNative.exit()}),this.menuMusic()}menuMusic(t){$.ctx&&(this.musicFor==="menu"&&!t||(this.musicFor="menu",$.play({key:0,tempo:118,voice:"marimba"})))}levelState(){let t=ps(this.who.id);return Un.map((e,n)=>({stars:t.stars[e.id]||0,locked:!1}))}map(){this.mode="map",this.disposeLevel(),gi("map");let t=ps(this.who.id);this.globe.setLook(t.look);let e=this.levelState();if(this.globe.setPins(Un,e),Y("mapWho").textContent=`${{addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"}[this.who.id]||"\u{1F430}"} ${this.who.name}`,Y("mapCarrots").textContent=t.carrots,Y("mapStars").textContent=lf(t),this.sel<0||this.sel>=Un.length||e[this.sel].locked){let i=e.findIndex(r=>!r.locked&&!r.stars);i<0&&(i=e.map(r=>!r.locked).lastIndexOf(!0)),this.sel=Math.max(0,i)}this.select(this.sel,!0),Y("mapPrev").onclick=()=>this.select(this.sel-1),Y("mapNext").onclick=()=>this.select(this.sel+1),Y("mapGo").onclick=()=>this.go(),Y("mapBack").onclick=()=>this.title(),Y("mapGarage").onclick=()=>this.openGarage(),Y("mapSat").onclick=()=>this.nextSat(),Y("mapAlbum").onclick=()=>this.album.open(this.who,()=>this.map()),this.satOff();let n=[6,3,4,5];this.mapTop=this.mapTop??1,this.nav.set([Y("mapGo"),Y("mapPrev"),Y("mapNext"),Y("mapSat"),Y("mapAlbum"),Y("mapGarage"),Y("mapBack")],0,{custom:i=>{let r=this.nav,o=r.i>=3;if(!["up","down","left","right"].includes(i))return!1;if(!o)return i==="left"||i==="right"?(this.select(this.sel+(i==="left"?-1:1)),r.focus(0)):i==="up"&&($.move(),r.focus(n[this.mapTop])),!0;if(i==="down")$.move(),r.focus(0);else if(i==="left"||i==="right"){let a=n.indexOf(r.i),l=Math.max(0,Math.min(n.length-1,a+(i==="left"?-1:1)));l!==a&&($.move(),this.mapTop=l,r.focus(n[l]))}return!0},onBack:()=>this.title()}),this.menuMusic()}nextSat(){let t=this.globe,e=(t.follow+1)%Kn.length;t.follow=e,t.realTime(!0);let n=window.innerHeight>window.innerWidth;t.followOffset=n?0:-60;let i=t.satInfo(e);Y("map").classList.add("sat");let r=Y("satCard");r.classList.remove("on"),r.offsetWidth,r.classList.add("on"),Y("scEmoji").textContent=i.emoji,Y("scName").textContent=i.name,Y("scWhere").textContent=`Right now it's over ${i.place}!`,Y("scFact").textContent=i.fact;let o=Math.round(2*Math.PI*(6371+i.alt)/(i.period/60)*.621);Y("scMeta").textContent=`${Math.round(i.alt*.621)} miles up \xB7 ${o.toLocaleString()} mph \xB7 once around the Earth every ${Math.round(i.period)} minutes`,$.whoosh(),Zt(`This is ${i.name==="WorldView-3"?"World View 3":i.name}! Right now it's over ${i.place}! ${i.fact}`)}satOff(){this.globe.follow=-1,this.globe.realTime(!1),Y("map").classList.remove("sat"),Y("satCard").classList.remove("on")}select(t,e){this.globe.follow>=0&&this.satOff();let n=Un.length;this.sel=(t%n+n)%n;let i=Un[this.sel],r=this.levelState()[this.sel],o=window.innerHeight>window.innerWidth;this.globe.focus(i.lat,i.lon,{offsetX:o?0:-75,dist:o?420:300});let a=Y("placeCard");a.classList.remove("pop"),a.offsetWidth,a.classList.add("pop"),a.classList.toggle("locked",r.locked),Y("pcImg").src=Vu(i.lat,i.lon,15),Y("pcFlag").textContent=i.flag,Y("pcName").textContent=i.name,Y("pcPlace").textContent=i.place,Y("pcStars").innerHTML=[0,1,2].map(c=>`<span class="${c<r.stars?"":"no"}">\u2B50</span>`).join("");let l=ps(this.who.id).best[i.id];Y("pcMeta").textContent=`${Math.min(5,Math.max(3,Math.round(i.goal/2)))} family missions \xB7 ${i.stations} stations${l?` \xB7 best ${qM(l)}`:""}`,Y("mapGo").disabled=r.locked,e||($.move(),Zt(i.name))}async go(){if(this.levelState()[this.sel].locked){$.oops();return}this.nav.off(),this.satOff(),$.whistle(!0);let e=Un[this.sel];this.globe.camWant=150,this.globe.offsetXWant=0,await Dr(700),Y("fade").classList.add("on"),await Dr(600),await this.startLevel(this.sel)}async startLevel(t){this.nav.off(),this.disposeLevel();let e=Un[t];this.level=t,this.mode="loading",gi("loading"),Y("fade").classList.remove("on"),Y("loadPlace").textContent=`Flying to ${e.place}\u2026 ${e.flag}`,Y("loadTip").textContent=n0[Math.floor(Math.random()*n0.length)],this.progress(0),$.stopMusic(),this.musicFor=null,Zt(`Let's go to ${e.name}!`);let n=performance.now(),i=await um(e,this.renderer,o=>this.progress(o*.9));this.world=i,this.renderer.toneMappingExposure=i.T.exposure,this.game=new $c(this,e,this.who,i),this.progress(.95),await this.precompile(i.scene),this.progress(1);let r=1400-(performance.now()-n);r>0&&await Dr(r),this.mode="level",gi("hud"),$.play(e.music),this.musicFor=e.id,setTimeout(()=>Zt(e.intro),900),i.online||this.hud.toast("No internet: using a pretend map","\u{1F4E1}")}async precompile(t){let e=[];t.traverse(n=>{n.visible||(e.push(n),n.visible=!0)});try{this.renderer.compileAsync?await this.renderer.compileAsync(t,this.camera):this.renderer.compile(t,this.camera),this.renderFrame(t,this.camera)}catch{}for(let n of e)n.visible=!1}disposeLevel(){this.game&&(this.game.dispose(),this.game=null),this.world&&(this.world.dispose(),this.world=null),this.renderer.toneMappingExposure=1}pause(t){t.paused=!0,$.duck(.3),gi("pause");let e=()=>{Y("pMusic").classList.toggle("off",!$.musicOn),Y("pSfx").classList.toggle("off",!$.sfxOn)};e();let n=()=>{$i("pause"),this.nav.off(),setTimeout(()=>{t.paused=!1,this.last=performance.now()},0),$.duck(1)};Y("pResume").onclick=n,Y("pRestart").onclick=()=>{$i("pause"),this.nav.off(),this.startLevel(this.level)},Y("pMap").onclick=()=>{$i("pause"),this.map()},Y("pMusic").onclick=()=>{$.setMusic(!$.musicOn),kr().music=$.musicOn,Yi(),e()},Y("pSfx").onclick=()=>{$.setSfx(!$.sfxOn),kr().sfx=$.sfxOn,Yi(),e()},this.nav.set([Y("pResume"),Y("pRestart"),Y("pMap"),Y("pMusic"),Y("pSfx")],0,{onBack:n})}results(t,e){gi("results");let n=t.level;Y("rTitle").textContent=e.fail?"Oh no! Out of hearts":["Hooray!","Amazing!","Super Star Engineer!"][e.stars-1];let i=Y("rStars").children;for(let a=0;a<3;a++)i[a].className="",setTimeout(()=>{i[a].className="in"+(a<e.stars?" got":""),a<e.stars&&$.star(a)},500+a*450);let r=t.little||e.bonks<=3;Y("rGoals").innerHTML=e.fail?`<div>\u2B50 ${e.delivered}/${t.goal} missions</div><div>\u{1F4A5} ${e.bonks} bumps</div><div class="ok">\u{1F4A1} Watch the Satellite Scout!</div>`:`<div class="ok">\u2705 Every mission complete</div><div class="${e.carrotsGot>=n.carrotGoal?"ok":""}">\u{1F955} ${e.carrotsGot}/${n.carrotGoal} carrots</div><div class="${r?"ok":""}">\u{1F4A5} ${t.little?"Bumps are OK!":`${e.bonks} bump${e.bonks===1?"":"s"} (3 or less)`}</div>`,Y("rStats").textContent=e.fail?"Try again: dodge with \u25C0 \u25B6":`+${e.carrots} carrots for the Train Shed!${e.dodged?`  \xB7  ${e.dodged} dodges`:""}`,Y("rPostcard").style.backgroundImage=`url(${Vu(n.lat,n.lon,14)})`,Y("rPostcard").textContent=`${n.flag} Postcard from ${n.name}`;let o=this.level+1<Un.length&&!e.fail;Y("rNext").style.display=o?"":"none",Y("rNext").onclick=()=>{$i("results"),this.sel=this.level+1,this.startLevel(this.level+1)},Y("rAgain").onclick=()=>{$i("results"),this.startLevel(this.level)},Y("rMap").onclick=()=>{$i("results"),!o&&!e.fail&&(this.sel=0),this.map()},this.nav.set(o?[Y("rNext"),Y("rAgain"),Y("rMap")]:[Y("rAgain"),Y("rMap")],0,{onBack:()=>Y("rMap").click()}),!e.fail&&setTimeout(()=>Zt(e.stars===3?"Three stars! You are a super star engineer!":`You got ${e.stars} star${e.stars>1?"s":""}! Great driving!`),1800)}openGarage(){this.mode="garage",this.garage||(this.garage=new Jc,this.garage.setSize(window.innerWidth,window.innerHeight));let t=ps(this.who.id);this.garage.setLook(t.look),gi("garage"),Zt("The train shed! Make your train fancy!");let e=()=>{Y("garCarrots").textContent=t.carrots;let r=Y("shop");r.innerHTML="";let o=[];for(let a of e0){let l=document.createElement("div");l.className="shoprow",l.innerHTML=`<h3>${a.label}</h3>`;let c=document.createElement("div");c.className="items";for(let h of a.items){let u=`${a.cat}:${h.v}`,f=h.cost===0||t.owned.includes(u),d=t.look[a.cat]===h.v,p=document.createElement("button");p.className="item"+(d?" on":"")+(!f&&t.carrots<h.cost?" cant":""),p.innerHTML=(h.swatch!==void 0?`<div class="sw" style="background:${Ws(h.swatch)}"></div>`:h.icon)+(f?"":`<span class="price">\u{1F955}${h.cost}</span>`),p.onclick=()=>{if(f)$.click();else{if(t.carrots<h.cost){$.oops(),Zt("You need more carrots!");return}t.carrots-=h.cost,t.owned.push(u),$.cheer()}t.look[a.cat]=h.v,Yi(),this.garage.setLook(t.look);let x=o.indexOf(p);e(),this.nav.set(this.shopItems,x,i)},c.appendChild(p),o.push(p)}l.appendChild(c),r.appendChild(l)}this.shopItems=[...o,Y("garBack")]},n=()=>{this.globe.setLook(t.look),this.map()},i={onBack:n};e(),Y("garBack").onclick=n,this.nav.set(this.shopItems,0,i)}loop(t){requestAnimationFrame(this.loop);let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),e<=0)return;let n=e,i=this.frameDur||1/60,r=Math.round(e/i);r>=1&&Math.abs(e-r*i)<i*.2&&(e=r*i),n>.012&&n<.02&&(this.frameDur=this.frameDur?this.frameDur*.99+n*.01:n),e*=this.timeScale||1;let o=performance.now();On.poll();let a=this.renderer;if(this.mode==="level"&&this.game){this.game.update(e);let l=performance.now();this.looks(this.world.T.night?"night":"day"),this.renderFrame(this.world.scene,this.camera),this.perf(n,l-o,performance.now()-l)}else this.mode==="garage"?(this.garage.update(e),this.looks("menu"),this.renderFrame(this.garage.scene,this.garage.camera)):(this.mode==="title"||this.mode==="map"||this.mode==="boot"||this.mode==="album")&&(this.globe.update(e,this.mode==="map"?this.sel:-1),this.looks("globe"),this.renderFrame(this.globe.scene,this.globe.camera));this.adapt(e)}perf(t,e,n){let i=this.perfS||(this.perfS={f:[],u:0,r:0,t:0});if(i.f.push(t*1e3),i.u+=e,i.r+=n,i.t+=t,i.t<10)return;let r=i.f.slice().sort((u,f)=>u-f),o=r.length,a=this.renderer,l=a.info.render,c=`[perf] fps ${(o/i.t).toFixed(1)} p95 ${r[Math.floor(o*.95)].toFixed(1)}ms worst ${r[o-1].toFixed(0)}ms slow ${r.filter(u=>u>25).length}/${o} js ${(i.u/o).toFixed(1)}ms gpu-submit ${(i.r/o).toFixed(1)}ms scale ${this.scale.toFixed(2)} bloom ${this.post.bloom?1:0} msaa ${this.post.samples} lines ${Math.round(this.viewH||0)} post ${this.post.on?1:0} calls ${l.calls} tris ${l.triangles} css ${innerWidth}x${innerHeight} dpr ${devicePixelRatio} q ${a.userData.quality}`;console.log(c);let h=document.getElementById("perfbox");h&&(h.textContent=c),this.perfS=null}looks(t){if(this.lookKind===t)return;this.lookKind=t;let e=this.post,n={globe:[.5,.9,.3],menu:[.35,1.2,.2],day:[.35,1.7,.2],night:[.7,1.25,.3]}[t];[e.strength,e.threshold,e.vignette]=n}renderFrame(t,e){this.post&&this.post.on?this.post.render(t,e):this.renderer.render(t,e)}adapt(t){if(this.frames.push(t),this.frames.length<45)return;let e=this.frames.reduce((r,o)=>r+o,0)/this.frames.length;this.frames.length=0;let n=this.post,i=this.scale;if(e>1/54&&this.mode==="level"){if(n.on&&n.bloom){n.bloom=!1;return}if(i>this.minScale)i=Math.max(this.minScale,i-.06);else if(n.on&&n.samples>0){n.setSamples(0);return}else if(n.on&&e>1/32){n.on=!1;return}}else e<1/59&&i<1&&++this.goodRuns>(this.isTV?8:4)&&(i=Math.min(1,i+.04),this.goodRuns=0);e>1/59&&(this.goodRuns=0),i!==this.scale&&(this.scale=i,this.resize())}};function qM(s){return s=Math.round(s),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}new gf;})();
