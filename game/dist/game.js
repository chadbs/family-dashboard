(()=>{var rf=0,Fh=1,of=2;var Is=1,af=2,Mr=3,ss=0,Ze=1,Oe=2,Ls=0,rs=1,$e=2,Oh=3,Bh=4,lf=5;var Ds=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,kh=204,zh=205,xf=206,vf=207,yf=208,_f=209,Mf=210,bf=211,Sf=212,Ef=213,wf=214,za=0,Ha=1,Ga=2,hr=3,Va=4,Wa=5,Xa=6,qa=7,bl=0,Tf=1,Af=2,_i=0,Hh=1,Gh=2,Vh=3,Wh=4,Xh=5,qh=6,Do=7;var Yh=300,Ns=301,br=302,Sl=303,El=304,fi=1e3,di=1001,Ya=1002,cn=1003,Rf=1004;var No=1005;var An=1006,wl=1007;var Gn=1008;var Dn=1009,$h=1010,Zh=1011,Sr=1012,Tl=1013,ri=1014,Zn=1015,Nn=1016,Al=1017,Rl=1018,Us=1020,jh=35902,Jh=35899,Kh=1021,Qh=1022,oi=1023,Ui=1026,Bi=1027,Cl=1028,Pl=1029,os=1030,Il=1031;var Ll=1033,Uo=33776,Fo=33777,Oo=33778,Bo=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,zl=37488,Hl=37489,ko=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,Zl=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,zo=36285,lc=36286;var to=2300,$a=2301,Ba=2302,bh=2303,Sh=2400,Eh=2401,wh=2402;var Cf=3200;var Ho=0,Pf=1,ki="",Ge="srgb",eo="srgb-linear",no="linear",Pe="srgb";var ka=7680;var If=519,Lf=512,Df=513,Nf=514,tu=515,Uf=516,Ff=517,eu=518,nu=519,iu=35044,Go=35048;var su="300 es",Xn=2e3,ur=2001;function Wm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Of(){let s=io("canvas");return s.style.display="block",s}var yd={},dr=null;function so(...s){let t="THREE."+s.shift();dr?dr("log",t,...s):console.log(t,...s)}function Bf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=Bf(s);let t="THREE."+s.shift();if(dr)dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ne(...s){s=Bf(s);let t="THREE."+s.shift();if(dr)dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function bs(...s){let t=s.join(" ");t in yd||(yd[t]=!0,ee(...s))}function kf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[za]:za,[Ga]:Xa,[Va]:Va,[hr]:Wa,[Ha]:Ha,[Xa]:Ga,[qa]:qa,[Wa]:hr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,jr=Math.PI/180,Ss=180/Math.PI;function zi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function ru(s,t){return(s%t+t)%t}function qm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ym(s,t,e){return s!==t?(e-s)/(t-s):0}function Jr(s,t,e){return(1-e)*s+e*t}function $m(s,t,e,n){return Jr(s,t,1-Math.exp(-e*n))}function Zm(s,t=1){return t-Math.abs(ru(s,t*2)-t)}function jm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Jm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Km(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Qm(s,t){return s+Math.random()*(t-s)}function t0(s){return s*(.5-Math.random())}function e0(s){s!==void 0&&(_d=s);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n0(s){return s*jr}function i0(s){return s*Ss}function s0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function r0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ou(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function o0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function lu(s,t){if(t.constructor===Float32Array)return s;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Hi={DEG2RAD:jr,RAD2DEG:Ss,generateUUID:zi,clamp:de,euclideanModulo:ru,mapLinear:qm,inverseLerp:Ym,lerp:Jr,damp:$m,pingpong:Zm,smoothstep:jm,smootherstep:Jm,randInt:Km,randFloat:Qm,randFloatSpread:t0,seededRandom:e0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:ou,setQuaternionFromProperEuler:o0,normalize:lu,denormalize:au},pu=class pu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pu.prototype.isVector2=!0;var st=pu,He=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mu=class mu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mu.prototype.isVector3=!0;var I=mu,Jc=new I,Md=new He,gu=class gu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],_=i[7],E=i[2],S=i[5],y=i[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*M+l*S,r[6]=o*g+a*_+l*y,r[1]=c*x+h*v+u*E,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*y,r[2]=f*x+d*v+p*E,r[5]=f*m+d*M+p*S,r[8]=f*g+d*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gu.prototype.isMatrix3=!0;var ae=gu,Kc=new ae,bd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let s={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[eo]:{primaries:t,whitePoint:n,transfer:no,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var Se=a0();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=io("canvas")),Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l0=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Qc(i[o].image)):r.push(Qc(i[o]))}else r=Qc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var c0=0,th=new I,dn=class s extends pi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=di,i=di,r=An,o=Gn,a=oi,l=Dn,c=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=zi(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Yh;dn.DEFAULT_ANISOTROPY=1;var xu=class xu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,E=(g+1)/2,S=(h+f)/4,y=(u+x)/4,b=(p+m)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=y/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;var Ve=xu,ja=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Yi.crossVectors(n,Bn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Yi.crossVectors(n,Bn)),Yi.normalize(),la.crossVectors(Bn,Yi),i[0]=Yi.x,i[4]=la.x,i[8]=Bn.x,i[1]=Yi.y,i[5]=la.y,i[9]=Bn.y,i[2]=Yi.z,i[6]=la.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],E=n[15],S=i[0],y=i[4],b=i[8],R=i[12],A=i[1],L=i[5],D=i[9],B=i[13],P=i[2],k=i[6],W=i[10],H=i[14],rt=i[3],X=i[7],Q=i[11],Z=i[15];return r[0]=o*S+a*A+l*P+c*rt,r[4]=o*y+a*L+l*k+c*X,r[8]=o*b+a*D+l*W+c*Q,r[12]=o*R+a*B+l*H+c*Z,r[1]=h*S+u*A+f*P+d*rt,r[5]=h*y+u*L+f*k+d*X,r[9]=h*b+u*D+f*W+d*Q,r[13]=h*R+u*B+f*H+d*Z,r[2]=p*S+x*A+m*P+g*rt,r[6]=p*y+x*L+m*k+g*X,r[10]=p*b+x*D+m*W+g*Q,r[14]=p*R+x*B+m*H+g*Z,r[3]=v*S+M*A+_*P+E*rt,r[7]=v*y+M*L+_*k+E*X,r[11]=v*b+M*D+_*W+E*Q,r[15]=v*R+M*B+_*H+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*f,M=a*d-c*u,_=a*f-l*u,E=o*d-c*h,S=o*f-l*h,y=o*u-a*h;return e*(x*v-m*M+g*_)-n*(p*v-m*E+g*S)+i*(p*M-x*E+g*y)-r*(p*_-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,M=e*l-i*o,_=e*c-r*o,E=n*l-i*a,S=n*c-r*a,y=i*c-r*l,b=h*x-u*p,R=h*m-f*p,A=h*g-d*p,L=u*m-f*x,D=u*g-d*x,B=f*g-d*m,P=v*B-M*D+_*L+E*A-S*R+y*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*B-l*D+c*L)*k,t[1]=(i*D-n*B-r*L)*k,t[2]=(x*y-m*S+g*E)*k,t[3]=(f*S-u*y-d*E)*k,t[4]=(l*A-o*B-c*R)*k,t[5]=(e*B-i*A+r*R)*k,t[6]=(m*_-p*y-g*M)*k,t[7]=(h*y-f*_+d*M)*k,t[8]=(o*D-a*A+c*b)*k,t[9]=(n*A-e*D-r*b)*k,t[10]=(p*S-x*_+g*v)*k,t[11]=(u*_-h*S-d*v)*k,t[12]=(a*R-o*L-l*b)*k,t[13]=(e*L-n*R+i*b)*k,t[14]=(x*M-p*E-m*v)*k,t[15]=(h*E-u*M+f*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,M=l*h,_=l*u,E=n.x,S=n.y,y=n.z;return i[0]=(1-(x+g))*E,i[1]=(d+_)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+M)*y,i[9]=(m-v)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qs.set(i[0],i[1],i[2]).length(),a=qs.set(i[4],i[5],i[6]).length(),l=qs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,h=1/a,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Xn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ur)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var fe=Ml,qs=new I,Qn=new fe,h0=new I(0,0,0),u0=new I(1,1,1),Yi=new I,la=new I,Bn=new I,Ed=new fe,wd=new He,hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},d0=0,Td=new I,Ys=new He,Ri=new fe,ca=new I,kr=new I,f0=new I,p0=new He,Ad=new I(1,0,0),Rd=new I(0,1,0),Cd=new I(0,0,1),Pd={type:"added"},m0={type:"removed"},$s={type:"childadded",child:null},eh={type:"childremoved",child:null},Ue=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new hn,n=new He,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new ae}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(kr,ca,this.up):Ri.lookAt(ca,kr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),$s.child=t,this.dispatchEvent($s),$s.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new I(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ha={h:0,s:0,l:0};function nh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=ru(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nh(o,r,t+1/3),this.g=nh(o,r,t),this.b=nh(o,r,t-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Se.workingToColorSpace(_n.copy(this),t),Math.round(de(_n.r*255,0,255))*65536+Math.round(de(_n.g*255,0,255))*256+Math.round(de(_n.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(_n.copy(this),e);let n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ge){Se.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,i=_n.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ha);let n=Jr($i.h,ha.h,e),i=Jr($i.s,ha.s,e),r=Jr($i.l,ha.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ct;Ct.NAMES=Hf;var ao=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qn=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new I,Ci=new I,ih=new I,Pi=new I,Zs=new I,js=new I,Id=new I,sh=new I,rh=new I,oh=new I,ah=new Ve,lh=new Ve,ch=new Ve,Di=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ti.subVectors(i,e),Ci.subVectors(n,e),ih.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ci),l=ti.dot(ih),c=Ci.dot(Ci),h=Ci.dot(ih),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Zs.subVectors(i,n),js.subVectors(r,n),sh.subVectors(t,n);let l=Zs.dot(sh),c=js.dot(sh);if(l<=0&&c<=0)return e.copy(n);rh.subVectors(t,i);let h=Zs.dot(rh),u=js.dot(rh);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Zs,o);oh.subVectors(t,r);let d=Zs.dot(oh),p=js.dot(oh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(js,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Id.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Id,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Zs,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),da.subVectors(this.max,zr),Js.subVectors(t.a,zr),Ks.subVectors(t.b,zr),Qs.subVectors(t.c,zr),Zi.subVectors(Ks,Js),ji.subVectors(Qs,Ks),xs.subVectors(Js,Qs);let e=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-xs.y,xs.x,0];return!hh(e,Js,Ks,Qs,da)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Js,Ks,Qs,da))?!1:(fa.crossVectors(Zi,ji),e=[fa.x,fa.y,fa.z],hh(e,Js,Ks,Qs,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,ua=new mi,Js=new I,Ks=new I,Qs=new I,Zi=new I,ji=new I,xs=new I,zr=new I,da=new I,fa=new I,vs=new I;function hh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){vs.fromArray(s,r);let a=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new I,pa=new st,x0=0,Te=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lu(t,this.array)}};var lo=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},v0=new mi,Hr=new I,uh=new I,gi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(uh)),this.expandByPoint(Hr.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},y0=0,Wn=new fe,dh=new Ue,tr=new I,kn=new mi,Gr=new mi,ln=new I,ye=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(kn.min,Gr.min),kn.expandByPoint(ln),ln.addVectors(kn.max,Gr.max),kn.expandByPoint(ln)):(kn.expandByPoint(Gr.min),kn.expandByPoint(Gr.max))}kn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),ln.add(tr)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let h=new I,u=new I,f=new I,d=new st,p=new st,x=new st,m=new I,g=new I;function v(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[R].add(m),a[A].add(m),a[L].add(m),l[R].add(g),l[A].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let L=M[R],D=L.start,B=L.count;for(let P=D,k=D+B;P<k;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new I,E=new I,S=new I,y=new I;function b(R){S.fromBufferAttribute(i,R),y.copy(S);let A=a[R];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(y,A);let D=E.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Te(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Tn=new I,ho=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lu(t,this.data.array)}},fh=new I,_0=new I,M0=new ae,ni=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fh.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),i=this.coplanarPoint(fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},b0=0,Yn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=rs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,Vr=new I,nr=new I,ir=new I,sr=new st,Wr=new st,Gf=new fe,ma=new I,Xr=new I,ga=new I,Dd=new st,ph=new st,Nd=new st,Mn=class extends Ue{constructor(t=new pn){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ka(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new ho(n,3,0,!1)),er.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;xa(ma.set(-.5,-.5,0),ir,o,nr,i,r),xa(Xr.set(.5,-.5,0),ir,o,nr,i,r),xa(ga.set(.5,.5,0),ir,o,nr,i,r),Dd.set(0,0),ph.set(1,0),Nd.set(1,1);let a=t.ray.intersectTriangle(ma,Xr,ga,!1,Vr);if(a===null&&(xa(Xr.set(-.5,.5,0),ir,o,nr,i,r),ph.set(0,1),a=t.ray.intersectTriangle(ma,ga,Xr,!1,Vr),a===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:Di.getInterpolation(Vr,ma,Xr,ga,Dd,ph,Nd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function xa(s,t,e,n,i,r){sr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Wr.x=r*sr.x-i*sr.y,Wr.y=i*sr.x+r*sr.y):Wr.copy(sr),s.copy(t),s.x+=Wr.x,s.y+=Wr.y,s.applyMatrix4(Gf)}var Li=new I,mh=new I,va=new I,ya=new I,mr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mh).addScaledVector(va,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,_=Math.abs(l),E=Math.abs(c),S=Math.abs(h),y,b,R,A,L,D,B,P,k,W,H,rt;if(_>=E&&_>=S?(R=l,D=u,k=p,rt=g,l>=0?(y=c,b=h,A=f,L=d,B=x,P=m,W=v,H=M):(y=h,b=c,A=d,L=f,B=m,P=x,W=M,H=v)):E>=S?(R=c,D=f,k=x,rt=v,c>=0?(y=h,b=l,A=d,L=u,B=m,P=p,W=M,H=g):(y=l,b=h,A=u,L=d,B=p,P=m,W=g,H=M)):(R=h,D=d,k=m,rt=M,h>=0?(y=l,b=c,A=u,L=f,B=p,P=x,W=g,H=v):(y=c,b=l,A=f,L=u,B=x,P=p,W=v,H=g)),R===0)return null;let X=y/R,Q=b/R,Z=1/R,Tt=A-X*D,kt=L-Q*D,$=B-X*k,_t=P-Q*k,It=W-X*rt,Vt=H-Q*rt,ft=It*_t-Vt*$,Zt=Tt*Vt-kt*It,me=$*kt-_t*Tt;if(i){if(ft<0||Zt<0||me<0)return null}else if((ft<0||Zt<0||me<0)&&(ft>0||Zt>0||me>0))return null;let ot=ft+Zt+me;if(ot===0)return null;let at=Z*(ft*D+Zt*k+me*rt);return(ot>0?at<0:at>0)?null:this.at(at/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ud=new fe,ys=new mr,_a=new gi,Fd=new I,Ma=new I,ba=new I,Sa=new I,gh=new I,Ea=new I,Od=new I,wa=new I,$t=class extends Ue{constructor(t=new ye,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(gh.fromBufferAttribute(u,t),o?Ea.addScaledVector(gh,h):Ea.addScaledVector(gh.sub(e),h))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(_a.containsPoint(ys.origin)===!1&&(ys.intersectSphere(_a,Fd)===null||ys.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Ud.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let S=a.getX(_),y=a.getX(_+1),b=a.getX(_+2);i=Ta(this,g,t,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=Ta(this,o,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let S=_,y=_+1,b=_+2;i=Ta(this,g,t,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;i=Ta(this,o,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function S0(s,t,e,n,i,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ss,a),l===null)return null;wa.copy(a),wa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:s}}function Ta(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ma),s.getVertexPosition(l,ba),s.getVertexPosition(c,Sa);let h=S0(s,t,e,n,Ma,ba,Sa,Od);if(h){let u=new I;Di.getBarycoord(Od,Ma,ba,Sa,u),i&&(h.uv=Di.getInterpolatedAttribute(i,a,l,c,u,new st)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,l,c,u,new st)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Di.getNormal(Ma,ba,Sa,f.normal),h.face=f,h.barycoord=u}return h}var uo=class extends dn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=cn,h=cn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new fe,Bd=new fe,Aa=[],kd=new mi,E0=new fe,qr=new $t,Yr=new gi,Rn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,E0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),kd.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Yr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Bd.multiplyMatrices(n,rr),qr.matrixWorld=Bd,qr.raycast(t,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(i*this.count),i,this.count,Cl,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new gi,w0=new st(.5,.5),Ra=new I,Ki=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-o,d-h,g-p,E-v).normalize(),i[1].setComponents(c+o,d+h,g+p,E+v).normalize(),i[2].setComponents(c+a,d+u,g+x,E+M).normalize(),i[3].setComponents(c-a,d-u,g-x,E-M).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,g-m,E-_).normalize();else if(i[4].setComponents(c-l,d-f,g-m,E-_).normalize(),e===Xn)i[5].setComponents(c+l,d+f,g+m,E+_).normalize();else if(e===ur)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=w0.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new fe,Qa=class s{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Qi=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new I,el=new I,Hd=new fe,$r=new mr,Ca=new gi,xh=new I,Gd=new I,Es=class extends Ue{constructor(t=new ye,e=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)tl.fromBufferAttribute(e,i-1),el.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tl.distanceTo(el);t.setAttribute("lineDistance",new oe(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Hd.copy(i).invert(),$r.copy(t.ray).applyMatrix4(Hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=Pa(this,t,$r,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Pa(this,t,$r,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Pa(this,t,$r,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Pa(this,t,$r,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(tl.fromBufferAttribute(a,i),el.fromBufferAttribute(a,r),e.distanceSqToSegment(tl,el,xh,Gd)>n)return;xh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(xh);if(!(c<t.near||c>t.far))return{distance:c,point:Gd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xi=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new fe,Th=new mr,Ia=new gi,La=new I,ii=class extends Ue{constructor(t=new ye,e=new xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;Vd.copy(i).invert(),Th.copy(t.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);La.fromBufferAttribute(u,m),Wd(La,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)La.fromBufferAttribute(u,p),Wd(La,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(s,t,e,n,i,r,o){let a=Th.distanceSqToPoint(s);if(a<e){let l=new I;Th.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var po=class extends dn{constructor(t=[],e=Ns,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends dn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends dn{constructor(t,e,n=ri,i,r,o,a=cn,l=cn,c,h=Ui,u=1){if(h!==Ui&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends Oi{constructor(t,e=ri,n=Ns,i,r,o=cn,a=cn,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class s extends ye{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(x,m,g,v,M,_,E,S,y,b,R){let A=_/y,L=E/b,D=_/2,B=E/2,P=S/2,k=y+1,W=b+1,H=0,rt=0,X=new I;for(let Q=0;Q<W;Q++){let Z=Q*L-B;for(let Tt=0;Tt<k;Tt++){let kt=Tt*A-D;X[x]=kt*v,X[m]=Z*M,X[g]=P,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Tt/y),u.push(1-Q/b),H+=1}}for(let Q=0;Q<b;Q++)for(let Z=0;Z<y;Z++){let Tt=f+Z+k*Q,kt=f+Z+k*(Q+1),$=f+(Z+1)+k*(Q+1),_t=f+(Z+1)+k*Q;l.push(Tt,kt,_t),l.push(kt,$,_t),rt+=6}a.addGroup(d,rt,R),d+=rt,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mn=class s extends ye{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,m=new I,g=new I;for(let v=0;v<=p;v++){let M=0,_=0,E=0,S=0;if(v<=n){let R=v/n,A=R*Math.PI/2;_=-h-t*Math.cos(A),E=t*Math.sin(A),S=-t*Math.cos(A),M=R*u}else if(v<=n+r){let R=(v-n)/r;_=-h+R*e,E=t,S=0,M=u+R*f}else{let R=(v-n-r)/n,A=R*Math.PI/2;_=h+t*Math.sin(A),E=t*Math.cos(A),S=t*Math.sin(A),M=u+f+R*u}let y=Math.max(0,Math.min(1,M/d)),b=0;v===0?b=.5/i:v===p&&(b=-.5/i);for(let R=0;R<=i;R++){let A=R/i,L=A*Math.PI*2,D=Math.sin(L),B=Math.cos(L);g.x=-E*B,g.y=_,g.z=E*D,a.push(g.x,g.y,g.z),m.set(-E*B,S,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,y)}if(v>0){let R=(v-1)*x;for(let A=0;A<i;A++){let L=R+A,D=R+A+1,B=v*x+A,P=v*x+A+1;o.push(L,D,B),o.push(D,P,B)}}}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ln=class s extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},At=class s extends ye{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function v(){let _=new I,E=new I,S=0,y=(e-t)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,L=A*(e-t)+t;for(let D=0;D<=i;D++){let B=D/i,P=B*l+a,k=Math.sin(P),W=Math.cos(P);E.x=L*k,E.y=-A*n+m,E.z=L*W,u.push(E.x,E.y,E.z),_.set(k,y,W).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-A),R.push(p++)}x.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let A=x[R][b],L=x[R+1][b],D=x[R+1][b+1],B=x[R][b+1];(t>0||R!==0)&&(h.push(A,L,B),S+=3),(e>0||R!==r-1)&&(h.push(L,D,B),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let E=p,S=new st,y=new I,b=0,R=_===!0?t:e,A=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=i;D++){let P=D/i*l+a,k=Math.cos(P),W=Math.sin(P);y.x=R*W,y.y=m*A,y.z=R*k,u.push(y.x,y.y,y.z),f.push(0,A,0),S.x=k*.5+.5,S.y=W*.5*A+.5,d.push(S.x,S.y),p++}for(let D=0;D<i;D++){let B=E+D,P=L+D;_===!0?h.push(P,P+1,B):h.push(P+1,P,B),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Le=class s extends At{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class s extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new I,_=new I,E=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],E),l(M,_,E,v)}function l(v,M,_,E){let S=E+1,y=[];for(let b=0;b<=S;b++){y[b]=[];let R=v.clone().lerp(_,b/S),A=M.clone().lerp(_,b/S),L=S-b;for(let D=0;D<=L;D++)D===0&&b===S?y[b][D]=R:y[b][D]=R.clone().lerp(A,D/L)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){let A=Math.floor(R/2);R%2===0?(f(y[b][A+1]),f(y[b+1][A]),f(y[b][A])):(f(y[b][A+1]),f(y[b+1][A+1]),f(y[b+1][A]))}}function c(v){let M=new I;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new I;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(_,1-E)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],E=o[v+4],S=Math.max(M,_,E),y=Math.min(M,_,E);S>.9&&y<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new I,M=new I,_=new I,E=new I,S=new st,y=new st,b=new st;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(v).add(M).add(_).divideScalar(3);let L=m(E);x(S,A+0,v,L),x(y,A+2,M,L),x(b,A+4,_,L)}}function x(v,M,_,E){E<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},ws=class s extends xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new st:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],o=[],a=new I,l=new fe;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends gr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Xd=new I,qd=new I,vh=new cu,yh=new cu,_h=new cu,xr=class extends zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(qd.subVectors(i[0],i[1]).add(i[0]),c=qd);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Xd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),vh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vh.calc(l),yh.calc(l),_h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function T0(s,t){let e=1-s;return e*e*t}function A0(s,t){return 2*(1-s)*s*t}function R0(s,t){return s*s*t}function Kr(s,t,e,n){return T0(s,t)+A0(s,e)+R0(s,n)}function C0(s,t){let e=1-s;return e*e*e*t}function P0(s,t){let e=1-s;return 3*e*e*s*t}function I0(s,t){return 3*(1-s)*s*s*t}function L0(s,t){return s*s*s*t}function Qr(s,t,e,n,i){return C0(s,t)+P0(s,e)+I0(s,n)+L0(s,i)}var vo=class extends zn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends zn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y),Qr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends zn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends zn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends zn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends zn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y),Kr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Yd(a,l.x,c.x,h.x,u.x),Yd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:xr,CubicBezierCurve:vo,CubicBezierCurve3:il,EllipseCurve:gr,LineCurve:yo,LineCurve3:sl,QuadraticBezierCurve:_o,QuadraticBezierCurve3:rl,SplineCurve:Mo}),ol=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ah[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},bo=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new _o(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new vo(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new gr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends bo{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new bo().fromJSON(i))}return this}};function D0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Vf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=B0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,e,a,l,c,0),o}function Vf(s,t,e,n,i){let r;if(i===Z0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=$d(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$d(o/n|0,s[o],s[o+1],r);return r&&vr(r,r.next)&&(wo(r),r=r.next),r}function Ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function So(s,t,e,n,i,r,o){if(!s)return;!o&&r&&V0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?U0(s,n,i,r):N0(s)){t.push(l.i,s.i,c.i),wo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=F0(Ts(s),t),So(s,t,e,n,i,r,2)):o===2&&O0(s,t,e,n,i,r):So(Ts(s),t,e,n,i,r,1);break}}}function N0(s){let t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Zr(i,a,r,l,o,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ye(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Rh(d,p,t,e,n),v=Rh(x,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Zr(a,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Zr(a,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function F0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!vr(n,i)&&Xf(n,e,e.next,i)&&Eo(n,i)&&Eo(i,n)&&(t.push(n.i,e.i,i.i),wo(e),wo(e.next),e=s=i),e=e.next}while(e!==s);return Ts(e)}function O0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q0(o,a)){let l=qf(o,a);o=Ts(o,o.next),l=Ts(l,l.next),So(o,t,e,n,i,r,0),So(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function B0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Vf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(X0(c))}i.sort(k0);for(let r=0;r<i.length;r++)e=z0(i[r],e);return e}function k0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function z0(s,t){let e=H0(s,t);if(!e)return t;let n=qf(e,s);return Ts(n,n.next),Ts(e,e.next)}function H0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(vr(s,e))return e;do{if(vr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Eo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&G0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function G0(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function V0(s,t,e,n){let i=s;do i.z===0&&(i.z=Rh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,W0(i)}function W0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Rh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function X0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Wf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Zr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Wf(s,t,e,n,i,r,o,a)}function q0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Y0(s,t)&&(Eo(s,t)&&Eo(t,s)&&$0(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||vr(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function vr(s,t){return s.x===t.x&&s.y===t.y}function Xf(s,t,e,n){let i=Na(Ye(s,t,e)),r=Na(Ye(s,t,n)),o=Na(Ye(e,n,s)),a=Na(Ye(e,n,t));return!!(i!==r&&o!==a||i===0&&Da(s,e,t)||r===0&&Da(s,n,t)||o===0&&Da(e,s,n)||a===0&&Da(e,t,n))}function Da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Na(s){return s>0?1:s<0?-1:0}function Y0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Eo(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function $0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function qf(s,t){let e=Ch(s.i,s.x,s.y),n=Ch(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $d(s,t,e,n){let i=Ch(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ch(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ph=class{static triangulate(t,e,n=2){return D0(t,e,n)}},Ms=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Zd(t),jd(n,t);let o=t.length;e.forEach(Zd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,jd(n,e[l]);let a=Ph.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var si=class s extends ye{constructor(t=new $n([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:j0,M,_=!1,E,S,y,b;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;let J=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,J),S=new I,y=new I,b=new I}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,L=R.holes;if(!Ms.isClockWise(A)){A=A.reverse();for(let J=0,dt=L.length;J<dt;J++){let ut=L[J];Ms.isClockWise(ut)&&(L[J]=ut.reverse())}}function B(J){let ut=10000000000000001e-36,Lt=J[0];for(let mt=1;mt<=J.length;mt++){let qt=mt%J.length,Ft=J[qt],Kt=Ft.x-Lt.x,ge=Ft.y-Lt.y,_e=Kt*Kt+ge*ge,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Lt.x),Math.abs(Lt.y)),Mt=ut*O*O;if(_e<=Mt){J.splice(qt,1),mt--;continue}Lt=Ft}}B(A),L.forEach(B);let P=L.length,k=A;for(let J=0;J<P;J++){let dt=L[J];A=A.concat(dt)}function W(J,dt,ut){return dt||ne("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(dt,ut)}let H=A.length;function rt(J,dt,ut){let Lt,mt,qt,Ft=J.x-dt.x,Kt=J.y-dt.y,ge=ut.x-J.x,_e=ut.y-J.y,O=Ft*Ft+Kt*Kt,Mt=Ft*_e-Kt*ge;if(Math.abs(Mt)>Number.EPSILON){let Nt=Math.sqrt(O),te=Math.sqrt(ge*ge+_e*_e),ct=dt.x-Kt/Nt,Ce=dt.y+Ft/Nt,Yt=ut.x-_e/te,Jt=ut.y+ge/te,C=((Yt-ct)*_e-(Jt-Ce)*ge)/(Ft*_e-Kt*ge);Lt=ct+Ft*C-J.x,mt=Ce+Kt*C-J.y;let w=Lt*Lt+mt*mt;if(w<=2)return new st(Lt,mt);qt=Math.sqrt(w/2)}else{let Nt=!1;Ft>Number.EPSILON?ge>Number.EPSILON&&(Nt=!0):Ft<-Number.EPSILON?ge<-Number.EPSILON&&(Nt=!0):Math.sign(Kt)===Math.sign(_e)&&(Nt=!0),Nt?(Lt=-Kt,mt=Ft,qt=Math.sqrt(O)):(Lt=Ft,mt=Kt,qt=Math.sqrt(O/2))}return new st(Lt/qt,mt/qt)}let X=[];for(let J=0,dt=k.length,ut=dt-1,Lt=J+1;J<dt;J++,ut++,Lt++)ut===dt&&(ut=0),Lt===dt&&(Lt=0),X[J]=rt(k[J],k[ut],k[Lt]);let Q=[],Z,Tt=X.concat();for(let J=0,dt=P;J<dt;J++){let ut=L[J];Z=[];for(let Lt=0,mt=ut.length,qt=mt-1,Ft=Lt+1;Lt<mt;Lt++,qt++,Ft++)qt===mt&&(qt=0),Ft===mt&&(Ft=0),Z[Lt]=rt(ut[Lt],ut[qt],ut[Ft]);Q.push(Z),Tt=Tt.concat(Z)}let kt;if(m===0)kt=Ms.triangulateShape(k,L);else{let J=[],dt=[];for(let ut=0;ut<m;ut++){let Lt=ut/m,mt=d*Math.cos(Lt*Math.PI/2),qt=p*Math.sin(Lt*Math.PI/2)+x;for(let Ft=0,Kt=k.length;Ft<Kt;Ft++){let ge=W(k[Ft],X[Ft],qt);Zt(ge.x,ge.y,-mt),Lt===0&&J.push(ge)}for(let Ft=0,Kt=P;Ft<Kt;Ft++){let ge=L[Ft];Z=Q[Ft];let _e=[];for(let O=0,Mt=ge.length;O<Mt;O++){let Nt=W(ge[O],Z[O],qt);Zt(Nt.x,Nt.y,-mt),Lt===0&&_e.push(Nt)}Lt===0&&dt.push(_e)}}kt=Ms.triangulateShape(J,dt)}let $=kt.length,_t=p+x;for(let J=0;J<H;J++){let dt=f?W(A[J],Tt[J],_t):A[J];_?(y.copy(E.normals[0]).multiplyScalar(dt.x),S.copy(E.binormals[0]).multiplyScalar(dt.y),b.copy(M[0]).add(y).add(S),Zt(b.x,b.y,b.z)):Zt(dt.x,dt.y,0)}for(let J=1;J<=h;J++)for(let dt=0;dt<H;dt++){let ut=f?W(A[dt],Tt[dt],_t):A[dt];_?(y.copy(E.normals[J]).multiplyScalar(ut.x),S.copy(E.binormals[J]).multiplyScalar(ut.y),b.copy(M[J]).add(y).add(S),Zt(b.x,b.y,b.z)):Zt(ut.x,ut.y,u/h*J)}for(let J=m-1;J>=0;J--){let dt=J/m,ut=d*Math.cos(dt*Math.PI/2),Lt=p*Math.sin(dt*Math.PI/2)+x;for(let mt=0,qt=k.length;mt<qt;mt++){let Ft=W(k[mt],X[mt],Lt);Zt(Ft.x,Ft.y,u+ut)}for(let mt=0,qt=L.length;mt<qt;mt++){let Ft=L[mt];Z=Q[mt];for(let Kt=0,ge=Ft.length;Kt<ge;Kt++){let _e=W(Ft[Kt],Z[Kt],Lt);_?Zt(_e.x,_e.y+M[h-1].y,M[h-1].x+ut):Zt(_e.x,_e.y,u+ut)}}}It(),Vt();function It(){let J=i.length/3;if(f){let dt=0,ut=H*dt;for(let Lt=0;Lt<$;Lt++){let mt=kt[Lt];me(mt[2]+ut,mt[1]+ut,mt[0]+ut)}dt=h+m*2,ut=H*dt;for(let Lt=0;Lt<$;Lt++){let mt=kt[Lt];me(mt[0]+ut,mt[1]+ut,mt[2]+ut)}}else{for(let dt=0;dt<$;dt++){let ut=kt[dt];me(ut[2],ut[1],ut[0])}for(let dt=0;dt<$;dt++){let ut=kt[dt];me(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function Vt(){let J=i.length/3,dt=0;ft(k,dt),dt+=k.length;for(let ut=0,Lt=L.length;ut<Lt;ut++){let mt=L[ut];ft(mt,dt),dt+=mt.length}n.addGroup(J,i.length/3-J,1)}function ft(J,dt){let ut=J.length;for(;--ut>=0;){let Lt=ut,mt=ut-1;mt<0&&(mt=J.length-1);for(let qt=0,Ft=h+m*2;qt<Ft;qt++){let Kt=H*qt,ge=H*(qt+1),_e=dt+Lt+Kt,O=dt+mt+Kt,Mt=dt+mt+ge,Nt=dt+Lt+ge;ot(_e,O,Mt,Nt)}}}function Zt(J,dt,ut){l.push(J),l.push(dt),l.push(ut)}function me(J,dt,ut){at(J),at(dt),at(ut);let Lt=i.length/3,mt=v.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);zt(mt[0]),zt(mt[1]),zt(mt[2])}function ot(J,dt,ut,Lt){at(J),at(dt),at(Lt),at(dt),at(ut),at(Lt);let mt=i.length/3,qt=v.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);zt(qt[0]),zt(qt[1]),zt(qt[3]),zt(qt[1]),zt(qt[2]),zt(qt[3])}function at(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function zt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return J0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ah[i.type]().fromJSON(i)),new s(n,t.options)}},j0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-p),new st(x,1-g)]:[new st(a,1-l),new st(h,1-u),new st(d,1-p),new st(m,1-g)]}};function J0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class s extends xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},To=class s extends ye{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,f=new st,d=new I,p=new I,x=new I,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let y=l[3*S+0]*_,b=l[3*S+1],R=l[3*S+0]*E;c.push(y,b,R)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,E=_,S=_+t.length,y=_+t.length+1,b=_+1;r.push(E,S,b),r.push(y,b,S)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var nn=class s extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;d.push(M,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ao=class s extends ye{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new I,p=new st;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,_=v+n+1,E=v+n+2,S=v+1;a.push(M,_,S),a.push(_,E,S)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ve=class s extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=o+M*a,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=i+R*r;u.x=-S*Math.cos(A),u.y=E,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&d.push(M,_,S),(g!==n-1||l<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class s extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Jd(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Jd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Sn(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function Jd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function K0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Er={clone:Fs,merge:Sn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ro=class extends Ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vi=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,a=2*e-n;break;case wh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=t,l=2*n-e;break;case wh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+v*o[c+E]+M*o[l+E]+_*o[u+E];return r}},ul=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},dl=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends ts{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],M=u[g+1],_=t*f+p*2,E=h[_],S=h[_+1],y=ng(n,e,v,E,i);r[p]=Yf(y,x,M,S,m)}return r}};function Yf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function eg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function ng(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Yf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=eg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ua(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ua(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ua(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Xm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ua(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Qd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=$a;var es=class extends Hn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=to;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="color";var ml=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};ml.prototype.ValueTypeName="number";var gl=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Hn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=to;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new vl,yl=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rs=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new fe,tf=new I,ef=new I,yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new I,Oa=new He,ui=new I,Po=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fa,Oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new I,nf=new st,sf=new st,qe=class extends Po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ih=class extends yr{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ss*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Io=class extends is{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Lh=class extends yr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Cs=class extends is{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ps=class extends Po{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends yr{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Lo=class extends is{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ar=-90,lr=1,_r=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(ar,lr,t,e);i.layers=this.layers,this.add(i);let r=new qe(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new qe(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new qe(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new qe(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new qe(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_l=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",ig=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",sg="[^"+uu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",du),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),cg=new RegExp("^"+rg+og+ag+lg+"$"),hg=["material","materials","bones","map"],Nh=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Nh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var vu=class vu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};vu.prototype.isMatrix2=!0;var Uh=vu;function fu(s,t,e,n){let i=ug(n);switch(e){case Kh:return s*t;case Cl:return s*t/i.components*i.byteLength;case Pl:return s*t/i.components*i.byteLength;case os:return s*t*2/i.components*i.byteLength;case Il:return s*t*2/i.components*i.byteLength;case Qh:return s*t*3/i.components*i.byteLength;case oi:return s*t*4/i.components*i.byteLength;case Ll:return s*t*4/i.components*i.byteLength;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(s,16)*Math.max(t,8)/4;case Dl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case Ol:case Bl:case zl:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kl:case ko:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ug(s){switch(s){case Dn:case $h:return{byteLength:1,components:1};case Sr:case Zh:case Nn:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case ri:case Tl:case Zn:return{byteLength:4,components:1};case jh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fg(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,ux=`uniform sampler2D dfgLUT;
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
}`,dx=`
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fx=`#ifdef USE_NORMALMAP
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
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,Qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform float backgroundBlurriness;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,bv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:yg,aomap_fragment:_g,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Sg,begin_vertex:Eg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:kg,displacementmap_vertex:zg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:rx,envmap_vertex:Zg,fog_vertex:jg,fog_pars_vertex:Jg,fog_fragment:Kg,fog_pars_fragment:Qg,gradientmap_pars_fragment:tx,lightmap_pars_fragment:ex,lights_lambert_fragment:nx,lights_lambert_pars_fragment:ix,lights_pars_begin:sx,lights_toon_fragment:ox,lights_toon_pars_fragment:ax,lights_phong_fragment:lx,lights_phong_pars_fragment:cx,lights_physical_fragment:hx,lights_physical_pars_fragment:ux,lights_fragment_begin:dx,lights_fragment_maps:fx,lights_fragment_end:px,lightprobes_pars_fragment:mx,logdepthbuf_fragment:gx,logdepthbuf_pars_fragment:xx,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:yx,map_fragment:_x,map_pars_fragment:Mx,map_particle_fragment:bx,map_particle_pars_fragment:Sx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:wx,morphinstance_vertex:Tx,morphcolor_vertex:Ax,morphnormal_vertex:Rx,morphtarget_pars_vertex:Cx,morphtarget_vertex:Px,normal_fragment_begin:Ix,normal_fragment_maps:Lx,normal_pars_fragment:Dx,normal_pars_vertex:Nx,normal_vertex:Ux,normalmap_pars_fragment:Fx,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:zx,opaque_fragment:Hx,packing:Gx,premultiplied_alpha_fragment:Vx,project_vertex:Wx,dithering_fragment:Xx,dithering_pars_fragment:qx,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:jx,shadowmap_vertex:Jx,shadowmask_pars_fragment:Kx,skinbase_vertex:Qx,skinning_pars_vertex:tv,skinning_vertex:ev,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:ov,transmission_fragment:av,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:hv,uv_vertex:uv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:xv,cube_frag:vv,depth_vert:yv,depth_frag:_v,distance_vert:Mv,distance_frag:bv,equirect_vert:Sv,equirect_frag:Ev,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Av,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Iv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Nv,meshphong_vert:Uv,meshphong_frag:Fv,meshphysical_vert:Ov,meshphysical_frag:Bv,meshtoon_vert:kv,meshtoon_frag:zv,points_vert:Hv,points_frag:Gv,shadow_vert:Vv,shadow_frag:Wv,sprite_vert:Xv,sprite_frag:qv},Rt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Sn([Rt.points,Rt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Sn([Rt.common,Rt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Sn([Rt.sprite,Rt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Sn([Rt.lights,Rt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var hc={r:0,b:0,g:0},Yv=new fe,xp=new ae;xp.set(-1,0,0,0,1,0,0,0,1);function $v(s,t,e,n,i,r){let o=new Ct(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1,_=d(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=d(M);_&&_.isCubeTexture?(c===void 0&&(c=new $t(new Fe(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Fs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=Se.getTransfer(_.colorSpace)!==Pe,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new nn(2,2),new De({name:"BackgroundMaterial",uniforms:Fs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(hc,hu(s)),e.buffers.color.setClear(hc.r,hc.g,hc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Zv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(L,D,B,P,k){let W=!1,H=u(L,P,B,D);r!==H&&(r=H,c(r.object)),W=d(L,P,B,k),W&&p(L,P,B,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(L,D,B,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,B,P){let k=P.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let H=L.isInstancedMesh===!0?L.id:0,rt=W[H];rt===void 0&&(rt={},W[H]=rt);let X=rt[B.id];X===void 0&&(X={},rt[B.id]=X);let Q=X[k];return Q===void 0&&(Q=f(l()),X[k]=Q),Q}function f(L){let D=[],B=[],P=[];for(let k=0;k<e;k++)D[k]=0,B[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:P,object:L,attributes:{},index:null}}function d(L,D,B,P){let k=r.attributes,W=D.attributes,H=0,rt=B.getAttributes();for(let X in rt)if(rt[X].location>=0){let Z=k[X],Tt=W[X];if(Tt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Tt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Tt=L.instanceColor)),Z===void 0||Z.attribute!==Tt||Tt&&Z.data!==Tt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(L,D,B,P){let k={},W=D.attributes,H=0,rt=B.getAttributes();for(let X in rt)if(rt[X].location>=0){let Z=W[X];Z===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let Tt={};Tt.attribute=Z,Z&&Z.data&&(Tt.data=Z.data),k[X]=Tt,H++}r.attributes=k,r.attributesNum=H,r.index=P}function x(){let L=r.newAttributes;for(let D=0,B=L.length;D<B;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){let B=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;B[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),k[L]!==D&&(s.vertexAttribDivisor(L,D),k[L]=D)}function v(){let L=r.newAttributes,D=r.enabledAttributes;for(let B=0,P=D.length;B<P;B++)D[B]!==L[B]&&(s.disableVertexAttribArray(B),D[B]=0)}function M(L,D,B,P,k,W,H){H===!0?s.vertexAttribIPointer(L,D,B,k,W):s.vertexAttribPointer(L,D,B,P,k,W)}function _(L,D,B,P){x();let k=P.attributes,W=B.getAttributes(),H=D.defaultAttributeValues;for(let rt in W){let X=W[rt];if(X.location>=0){let Q=k[rt];if(Q===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let Z=Q.normalized,Tt=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let $=kt.buffer,_t=kt.type,It=kt.bytesPerElement,Vt=_t===s.INT||_t===s.UNSIGNED_INT||Q.gpuType===Tl;if(Q.isInterleavedBufferAttribute){let ft=Q.data,Zt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,me=Q.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)g(X.location+ot,ft.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ot=0;ot<X.locationSize;ot++)M(X.location+ot,Tt/X.locationSize,_t,Z,Zt*It,(me+Tt/X.locationSize*ot)*It,Vt)}else{if(Q.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)g(X.location+ft,Q.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ft=0;ft<X.locationSize;ft++)m(X.location+ft);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ft=0;ft<X.locationSize;ft++)M(X.location+ft,Tt/X.locationSize,_t,Z,Tt*It,Tt/X.locationSize*ft*It,Vt)}}else if(H!==void 0){let Z=H[rt];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(X.location,Z);break;case 3:s.vertexAttrib3fv(X.location,Z);break;case 4:s.vertexAttrib4fv(X.location,Z);break;default:s.vertexAttrib1fv(X.location,Z)}}}}v()}function E(){R();for(let L in n){let D=n[L];for(let B in D){let P=D[B];for(let k in P){let W=P[k];for(let H in W)h(W[H].object),delete W[H];delete P[k]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let B in D){let P=D[B];for(let k in P){let W=P[k];for(let H in W)h(W[H].object),delete W[H];delete P[k]}}delete n[L.id]}function y(L){for(let D in n){let B=n[D];for(let P in B){let k=B[P];if(k[L.id]===void 0)continue;let W=k[L.id];for(let H in W)h(W[H].object),delete W[H];delete k[L.id]}}}function b(L){for(let D in n){let B=n[D],P=L.isInstancedMesh===!0?L.id:0,k=B[P];if(k!==void 0){for(let W in k){let H=k[W];for(let rt in H)h(H[rt].object),delete H[rt];delete k[W]}delete B[P],Object.keys(B).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function jv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==oi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==Zn&&!b&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Kv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ni,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Xo=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new po(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Ls});r.uniforms.tEquirect.value=e;let o=new $t(i,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=An),new _r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Zf=256,Qv=3,ty=20,vp=256,yp=16,ey=3,ny=new I,iy=new Ct,Tr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new $t(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=ny}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(iy));let m=new _r(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zf,ou(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===br?this._setSize(t.image.length===0?Zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jf(t,!1,!1),n=Math.log2(t)-Qv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ns||t.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sy(),this._integrationMaterial=ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-ey)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=oy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function jf(s,t,e){return new Xo(s,{minFilter:Gn,generateMipmaps:t,type:Nn,colorSpace:eo,depthBuffer:e})}function qo(s,t,e){return new De({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Ze,blending:Ls,depthTest:!1,depthWrite:!1})}function sy(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function ry(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function oy(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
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
	`)}function Jf(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ay(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sl||d===El)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Xo(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Sl||d===El,x=d===Ns||d===br;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Tr(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Tr(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Sl?f.mapping=Ns:d===El&&(f.mapping=br),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ly(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&bs("WebGLRenderer: "+n+" extension not supported."),i}}}function cy(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?co:lo,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,R=0;b<v;b+=3){let A=y[b+0],L=y[b+1],D=y[b+2];E[R++]=A,E[R++]=L,E[R++]=L,E[R++]=D,E[R++]=D,E[R++]=A}}else{g=m.version;for(let y=0,b=0;y<v;y+=3){let R=y+0,A=y+1,L=y+2;E[b++]=R,E[b++]=A,E[b++]=A,E[b++]=L,E[b++]=L,E[b++]=R}}_.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function hy(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dy(s,t,e){let n=new WeakMap,i=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),y=new ro(S,_,E,u);y.type=Zn,y.needsUpdate=!0;let b=M*4;for(let A=0;A<u;A++){let L=m[A],D=g[A],B=v[A],P=_*E*4*A;for(let k=0;k<L.count;k++){let W=k*b;d===!0&&(i.fromBufferAttribute(L,k),S[P+W+0]=i.x,S[P+W+1]=i.y,S[P+W+2]=i.z,S[P+W+3]=0),p===!0&&(i.fromBufferAttribute(D,k),S[P+W+4]=i.x,S[P+W+5]=i.y,S[P+W+6]=i.z,S[P+W+7]=0),x===!0&&(i.fromBufferAttribute(B,k),S[P+W+8]=i.x,S[P+W+9]=i.y,S[P+W+10]=i.z,S[P+W+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:y,size:new st(_,E)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function fy(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var py={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Do]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function my(s,t,e,n,i,r){let o=new fn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $t(h,u),d=new Ps(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<M.length;y++){let b=M[y];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new fn(S,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(S,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&M.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Oi(S,y),r===!0&&(c.format=Bi,c.type=Us)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(S,y),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===_i&&M.length===0)return!1;if(v=S,S!==null){let y=S.width,b=S.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return _===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return _},this.end=function(E,S){E.toneMapping=g,m=!0;let y=o,b=a;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(E,b,y,S),A.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},Se.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let R=py[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var _p=new dn,Mp=new Oi(1,1),bp=new mo(1),Sp=new ro,Ep=new Ja,wp=new po,Qf=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function Ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Qf[i];if(r===void 0&&(r=new Float32Array(i),Qf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function sn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function rn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fc(s,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2fv(this.addr,t),rn(e,t)}}function vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;s.uniform3fv(this.addr,t),rn(e,t)}}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4fv(this.addr,t),rn(e,t)}}function _y(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ip.set(n),s.uniformMatrix2fv(this.addr,!1,ip),rn(e,n)}}function My(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;np.set(n),s.uniformMatrix3fv(this.addr,!1,np),rn(e,n)}}function by(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ep.set(n),s.uniformMatrix4fv(this.addr,!1,ep),rn(e,n)}}function Sy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2iv(this.addr,t),rn(e,t)}}function wy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3iv(this.addr,t),rn(e,t)}}function Ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4iv(this.addr,t),rn(e,t)}}function Ay(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2uiv(this.addr,t),rn(e,t)}}function Cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3uiv(this.addr,t),rn(e,t)}}function Py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4uiv(this.addr,t),rn(e,t)}}function pc(s){return s.version===0&&(s.compareFunction=nu,s.needsUpdate=!0),s}function Iy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pc(Mp):r=_p,e.setTexture2D(t||r,i)}function Ly(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ep,i)}function Dy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pc(bp):r=wp,e.setTextureCube(t||r,i)}function Ny(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sp,i)}function Uy(s){switch(s){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return yy;case 35674:return _y;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return Ey;case 35668:case 35672:return wy;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Fy(s,t){s.uniform1fv(this.addr,t)}function Oy(s,t){let e=Ar(t,this.size,2);s.uniform2fv(this.addr,e)}function By(s,t){let e=Ar(t,this.size,3);s.uniform3fv(this.addr,e)}function ky(s,t){let e=Ar(t,this.size,4);s.uniform4fv(this.addr,e)}function zy(s,t){let e=Ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hy(s,t){let e=Ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gy(s,t){let e=Ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vy(s,t){s.uniform1iv(this.addr,t)}function Wy(s,t){s.uniform2iv(this.addr,t)}function Xy(s,t){s.uniform3iv(this.addr,t)}function qy(s,t){s.uniform4iv(this.addr,t)}function Yy(s,t){s.uniform1uiv(this.addr,t)}function $y(s,t){s.uniform2uiv(this.addr,t)}function Zy(s,t){s.uniform3uiv(this.addr,t)}function jy(s,t){s.uniform4uiv(this.addr,t)}function Jy(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=pc(Mp):o=_p;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Ky(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ep,r[o])}function Qy(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=pc(bp):o=wp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function t_(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Sp,r[o])}function e_(s){switch(s){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return $y;case 36295:return Zy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return t_}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uy(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function sp(s,t){s.seq.push(t),s.map[t.id]=t}function n_(s,t,e){let n=s.name,i=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sp(e,c===void 0?new Mu(a,s,t):new bu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Su(a),sp(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function rp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var i_=37297,s_=0;function r_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var op=new ae;function o_(s){Se._getMatrix(op,Se.workingColorSpace,s);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case no:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ap(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(s.getShaderSource(t),a)}else return r}function a_(s,t){let e=o_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Hh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[Wh]:"ACESFilmic",[qh]:"AgX",[Do]:"Neutral",[Xh]:"Custom"};function c_(s,t){let e=l_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uc=new I;function h_(){Se.getLuminanceCoefficients(uc);let s=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function d_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Wo(s){return s!==""}function lp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(s){return s.replace(p_,m_)}function m_(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(s){return s.replace(g_,x_)}function x_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function up(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var v_={[Is]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function y_(s){return v_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var __={[br]:"ENVMAP_MODE_REFRACTION"};function M_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":__[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function S_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":b_[s.combine]||"ENVMAP_BLENDING_NONE"}function E_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=y_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(e),u=S_(e),f=u_(e),d=d_(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(x=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?pe.tonemapping_pars_fragment:"",e.toneMapping!==_i?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Eu(o),o=lp(o,e),o=cp(o,e),a=Eu(a),a=lp(a,e),a=cp(a,e),o=hp(o),a=hp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,M=g+m+a,_=rp(i,i.VERTEX_SHADER,v),E=rp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(_)||"",B=i.getShaderInfoLog(E)||"",P=L.trim(),k=D.trim(),W=B.trim(),H=!0,rt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let X=ap(i,_,"vertex"),Q=ap(i,E,"fragment");ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+X+`
`+Q)}else P!==""?ee("WebGLProgram: Program Info Log:",P):(k===""||W==="")&&(rt=!1);rt&&(A.diagnostics={runnable:H,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}i.deleteShader(_),i.deleteShader(E),y=new wr(i,p),b=f_(i,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,i_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var w_=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function T_(s){return s===os||s===ko||s===zo}function A_(s,t,e,n,i,r){let o=new oo,a=new wu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,R,A,L,D){let B=A.fog,P=L.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||k,W),rt=f[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&ee("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=Q!==void 0?Q.length:0,Tt=0;P.morphAttributes.position!==void 0&&(Tt=1),P.morphAttributes.normal!==void 0&&(Tt=2),P.morphAttributes.color!==void 0&&(Tt=3);let kt,$,_t,It;if(rt){let Pt=bi[rt];kt=Pt.vertexShader,$=Pt.fragmentShader}else{kt=y.vertexShader,$=y.fragmentShader;let Pt=a.getVertexShaderStage(y),Ie=a.getFragmentShaderStage(y);a.update(y,Pt,Ie),_t=Pt.id,It=Ie.id}let Vt=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Zt=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,ot=!!y.map,at=!!y.matcap,zt=!!H,J=zt&&H.isPMREMTexture===!0,dt=!!y.aoMap,ut=!!y.lightMap,Lt=!!y.bumpMap&&y.wireframe===!1,mt=!!y.normalMap,qt=!!y.displacementMap,Ft=!!y.emissiveMap,Kt=!!y.metalnessMap,ge=!!y.roughnessMap,_e=y.anisotropy>0,O=y.clearcoat>0,Mt=y.diffuseRoughness>0,Nt=y.dispersion>0,te=y.retroreflectivity>0,ct=y.iridescence>0,Ce=y.sheen>0,Yt=y.transmission>0,Jt=_e&&!!y.anisotropyMap,C=O&&!!y.clearcoatMap,w=O&&!!y.clearcoatNormalMap,G=O&&!!y.clearcoatRoughnessMap,lt=Mt&&!!y.diffuseRoughnessMap,it=ct&&!!y.iridescenceMap,gt=ct&&!!y.iridescenceThicknessMap,St=Ce&&!!y.sheenColorMap,K=Ce&&!!y.sheenRoughnessMap,tt=!!y.specularMap,vt=!!y.specularColorMap,N=!!y.specularIntensityMap,et=Yt&&!!y.transmissionMap,Y=Yt&&!!y.thicknessMap,yt=!!y.gradientMap,pt=!!y.alphaMap,xt=y.alphaTest>0,jt=!!y.alphaHash,ue=!!y.extensions,ht=_i;y.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ht=s.toneMapping);let Qt=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,he={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:kt,fragmentShader:$,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:It,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&L.instanceColor!==null,instancingMorph:Zt&&L.morphTexture!==null,outputColorSpace:Vt===null?s.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ot,matcap:at,envMap:zt,envMapMode:zt&&H.mapping,envMapPMREM:J,envMapMaxLod:J?Qt.length-1:null,envMapSize:J?Qt[0].width:null,aoMap:dt,lightMap:ut,bumpMap:Lt,normalMap:mt,displacementMap:qt,emissiveMap:Ft,normalMapObjectSpace:mt&&y.normalMapType===Pf,normalMapTangentSpace:mt&&y.normalMapType===Ho,packedNormalMap:mt&&y.normalMapType===Ho&&T_(y.normalMap.format),metalnessMap:Kt,roughnessMap:ge,anisotropy:_e,anisotropyMap:Jt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Mt,diffuseRoughnessMap:lt,dispersion:Nt,retroreflection:te,iridescence:ct,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:Ce,sheenColorMap:St,sheenRoughnessMap:K,specularMap:tt,specularColorMap:vt,specularIntensityMap:N,transmission:Yt,transmissionMap:et,thicknessMap:Y,gradientMap:yt,opaque:y.transparent===!1&&y.blending===rs&&y.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:jt,combine:y.combine,mapUv:ot&&d(y.map.channel),aoMapUv:dt&&d(y.aoMap.channel),lightMapUv:ut&&d(y.lightMap.channel),bumpMapUv:Lt&&d(y.bumpMap.channel),normalMapUv:mt&&d(y.normalMap.channel),displacementMapUv:qt&&d(y.displacementMap.channel),emissiveMapUv:Ft&&d(y.emissiveMap.channel),metalnessMapUv:Kt&&d(y.metalnessMap.channel),roughnessMapUv:ge&&d(y.roughnessMap.channel),anisotropyMapUv:Jt&&d(y.anisotropyMap.channel),clearcoatMapUv:C&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:tt&&d(y.specularMap.channel),specularColorMapUv:vt&&d(y.specularColorMap.channel),specularIntensityMapUv:N&&d(y.specularIntensityMap.channel),transmissionMapUv:et&&d(y.transmissionMap.channel),thicknessMapUv:Y&&d(y.thicknessMap.channel),alphaMapUv:pt&&d(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(mt||_e),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(ot||pt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:ot&&y.map.isVideoTexture===!0&&Se.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&Se.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oe,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ue&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&y.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=f[y.type],R;if(b){let A=bi[b];R=Er.clone(A.uniforms)}else R=y.uniforms;return R}function M(y,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new E_(s,b,y,i),c.push(R),h.set(b,R)),R}function _(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function R_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function C_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function dp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(f,d,p,x,m,g){let v=a(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||C_),n.length>1&&n.sort(d||dp),i.length>1&&i.sort(d||dp)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function P_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new fp,s.set(n,[o])):i>=r.length?(o=new fp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function I_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function L_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var D_=0;function N_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function U_(s){let t=new I_,e=L_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,E=0,S=0,y=0,b=0,R=0,A=0;c.sort(N_);for(let D=0,B=c.length;D<B;D++){let P=c[D],k=P.color,W=P.intensity,H=P.distance,rt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===os?rt=P.shadow.map.texture:rt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*W,u+=k.g*W,f+=k.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],W);A++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=rt;let Tt=Q.getViewportCount();for(let kt=0;kt<Tt;kt++)n.sunShadowMatrix[x+kt]=Q.getMatrix(kt),n.sunShadowCascade[x+kt]=Q._cascadeData[kt];x+=Tt,p++}n.sun[d]=X,d++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=rt,y++}v++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=X,M++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let Q=P.shadow,Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[_]=X,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=A,n.version=D_++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function pp(s){let t=new U_(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new pp(s),t.set(i,[a])):r>=o.length?(a=new pp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`,k_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],z_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],mp=new fe,Vo=new I,_u=new I;function H_(s,t,e){let n=new Ki,i=new st,r=new st,o=new Ve,a=new ll,l=new cl,c={},h=e.maxTextureSize,u={[ss]:Ze,[Ze]:ss,[Oe]:Oe},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let g=this.type;this.render=function(S,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===af&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ls),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=S.length;P<k;P++){let W=S[P],H=W.shadow;if(H===void 0){ee("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let rt=H.getFrameExtents();i.multiply(rt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,H.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Mr){if(W.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(i.x,i.y,{format:os,type:Nn,minFilter:An,magFilter:An,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Oi(i.x,i.y,Zn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else W.isPointLight?(H.map=new Xo(i.x),H.map.depthTexture=new mo(i.x,ri)):(H.map=new fn(i.x,i.y),H.map.depthTexture=new Oi(i.x,i.y,ri)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ui,this.type===Is?(H.map.depthTexture.compareFunction=X?eu:tu,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Tt=0;Tt<Q;Tt++){let kt=H.getCamera(Tt);if(W.isPointLight){let $=H.camera,_t=H.matrix,It=W.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),Vo.setFromMatrixPosition(W.matrixWorld),$.position.copy(Vo),_u.copy($.position),_u.add(k_[Tt]),$.up.copy(z_[Tt]),$.lookAt(_u),$.updateMatrixWorld(),_t.makeTranslation(-Vo.x,-Vo.y,-Vo.z),mp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(mp,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(H.map),s.clear());let $=H.getViewport(Tt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(o)}n=H.getFrustum(Tt),_(y,b,kt,W,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Mr&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,L)};function v(S,y){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(i.x,i.y,{format:os,type:Nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,b,d,x,null)}function M(S,y,b,R){let A=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=A.uuid,B=y.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let k=P[B];k===void 0&&(k=A.clone(),P[B]=k,y.addEventListener("dispose",E)),A=k}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Mr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=b}return A}function _(S,y,b,R,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),k=S.material;if(Array.isArray(k)){let W=P.groups;for(let H=0,rt=W.length;H<rt;H++){let X=W[H],Q=k[X.materialIndex];if(Q&&Q.visible){let Z=M(S,Q,R,L);S.onBeforeShadow(s,S,y,b,P,Z,X),s.renderBufferDirect(b,null,P,Z,S,X),S.onAfterShadow(s,S,y,b,P,Z,X)}}}else if(k.visible){let W=M(S,k,R,L);S.onBeforeShadow(s,S,y,b,P,W,null),s.renderBufferDirect(b,null,P,W,S,null),S.onAfterShadow(s,S,y,b,P,W,null)}}let B=S.children;for(let P=0,k=B.length;P<k;P++)_(B[P],y,b,R,A,L)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function G_(s,t){function e(){let N=!1,et=new Ve,Y=null,yt=new Ve(0,0,0,0);return{setMask:function(pt){Y!==pt&&!N&&(s.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){N=pt},setClear:function(pt,xt,jt,ue,ht){ht===!0&&(pt*=ue,xt*=ue,jt*=ue),et.set(pt,xt,jt,ue),yt.equals(et)===!1&&(s.clearColor(pt,xt,jt,ue),yt.copy(et))},reset:function(){N=!1,Y=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,Y=null,yt=null,pt=null;return{setReversed:function(xt){if(et!==xt){let jt=t.get("EXT_clip_control");xt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),et=xt;let ue=pt;pt=null,this.setClear(ue)}},getReversed:function(){return et},setTest:function(xt){xt?ft(s.DEPTH_TEST):Zt(s.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!N&&(s.depthMask(xt),Y=xt)},setFunc:function(xt){if(et&&(xt=zf[xt]),yt!==xt){switch(xt){case za:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=xt}},setLocked:function(xt){N=xt},setClear:function(xt){pt!==xt&&(pt=xt,et&&(xt=1-xt),s.clearDepth(xt))},reset:function(){N=!1,Y=null,yt=null,pt=null,et=!1}}}function i(){let N=!1,et=null,Y=null,yt=null,pt=null,xt=null,jt=null,ue=null,ht=null;return{setTest:function(Qt){N||(Qt?ft(s.STENCIL_TEST):Zt(s.STENCIL_TEST))},setMask:function(Qt){et!==Qt&&!N&&(s.stencilMask(Qt),et=Qt)},setFunc:function(Qt,he,Pt){(Y!==Qt||yt!==he||pt!==Pt)&&(s.stencilFunc(Qt,he,Pt),Y=Qt,yt=he,pt=Pt)},setOp:function(Qt,he,Pt){(xt!==Qt||jt!==he||ue!==Pt)&&(s.stencilOp(Qt,he,Pt),xt=Qt,jt=he,ue=Pt)},setLocked:function(Qt){N=Qt},setClear:function(Qt){ht!==Qt&&(s.clearStencil(Qt),ht=Qt)},reset:function(){N=!1,et=null,Y=null,yt=null,pt=null,xt=null,jt=null,ue=null,ht=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,S=null,y=null,b=new Ct(0,0,0),R=0,A=!1,L=null,D=null,B=null,P=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,rt=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=rt>=1):X.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=rt>=2);let Q=null,Z={},Tt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),$=new Ve().fromArray(Tt),_t=new Ve().fromArray(kt);function It(N,et,Y,yt){let pt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(N,xt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<Y;jt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(et+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return xt}let Vt={};Vt[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),Vt[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Vt[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(s.DEPTH_TEST),o.setFunc(hr),Lt(!1),mt(Fh),ft(s.CULL_FACE),dt(Ls);function ft(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Zt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function me(N,et){return f[N]!==et?(s.bindFramebuffer(N,et),f[N]=et,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=et),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=et),!0):!1}function ot(N,et){let Y=p,yt=!1;if(N){Y=d.get(et),Y===void 0&&(Y=[],d.set(et,Y));let pt=N.textures;if(Y.length!==pt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,jt=pt.length;xt<jt;xt++)Y[xt]=s.COLOR_ATTACHMENT0+xt;Y.length=pt.length,yt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,yt=!0);yt&&s.drawBuffers(Y)}function at(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let zt={[Ds]:s.FUNC_ADD,[cf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};zt[uf]=s.MIN,zt[df]=s.MAX;let J={[ff]:s.ZERO,[pf]:s.ONE,[mf]:s.SRC_COLOR,[kh]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[xf]:s.DST_ALPHA,[gf]:s.ONE_MINUS_SRC_COLOR,[zh]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[vf]:s.ONE_MINUS_DST_ALPHA,[bf]:s.CONSTANT_COLOR,[Sf]:s.ONE_MINUS_CONSTANT_COLOR,[Ef]:s.CONSTANT_ALPHA,[wf]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(N,et,Y,yt,pt,xt,jt,ue,ht,Qt){if(N===Ls){m===!0&&(Zt(s.BLEND),m=!1);return}if(m===!1&&(ft(s.BLEND),m=!0),N!==lf){if(N!==g||Qt!==A){if((v!==Ds||E!==Ds)&&(s.blendEquation(s.FUNC_ADD),v=Ds,E=Ds),Qt)switch(N){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFunc(s.ONE,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}M=null,_=null,S=null,y=null,b.set(0,0,0),R=0,g=N,A=Qt}return}pt=pt||et,xt=xt||Y,jt=jt||yt,(et!==v||pt!==E)&&(s.blendEquationSeparate(zt[et],zt[pt]),v=et,E=pt),(Y!==M||yt!==_||xt!==S||jt!==y)&&(s.blendFuncSeparate(J[Y],J[yt],J[xt],J[jt]),M=Y,_=yt,S=xt,y=jt),(ue.equals(b)===!1||ht!==R)&&(s.blendColor(ue.r,ue.g,ue.b,ht),b.copy(ue),R=ht),g=N,A=!1}function ut(N,et){N.side===Oe?Zt(s.CULL_FACE):ft(s.CULL_FACE);let Y=N.side===Ze;et&&(Y=!Y),Lt(Y),N.blending===rs&&N.transparent===!1?dt(Ls):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){L!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),L=N)}function mt(N){N!==rf?(ft(s.CULL_FACE),N!==D&&(N===Fh?s.cullFace(s.BACK):N===of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Zt(s.CULL_FACE),D=N}function qt(N){N!==B&&(H&&s.lineWidth(N),B=N)}function Ft(N,et,Y){N?(ft(s.POLYGON_OFFSET_FILL),(P!==et||k!==Y)&&(P=et,k=Y,o.getReversed()&&(et=-et,Y=-Y),s.polygonOffset(et,Y))):Zt(s.POLYGON_OFFSET_FILL)}function Kt(N){N?ft(s.SCISSOR_TEST):Zt(s.SCISSOR_TEST)}function ge(N){N===void 0&&(N=s.TEXTURE0+W-1),Q!==N&&(s.activeTexture(N),Q=N)}function _e(N,et,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+W-1:Y=Q);let yt=Z[Y];yt===void 0&&(yt={type:void 0,texture:void 0},Z[Y]=yt),(yt.type!==N||yt.texture!==et)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(N,et||Vt[N]),yt.type=N,yt.texture=et)}function O(){let N=Z[Q];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function te(){try{s.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ct(){try{s.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Ce(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Jt(){try{s.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function C(){try{s.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function w(){try{s.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function G(){try{s.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function lt(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function it(N,et){u[N]!==et&&(s.pixelStorei(N,et),u[N]=et)}function gt(N){$.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function St(N){_t.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function K(N,et){let Y=c.get(et);Y===void 0&&(Y=new WeakMap,c.set(et,Y));let yt=Y.get(N);yt===void 0&&(yt=s.getUniformBlockIndex(et,N.name),s.uniformBlockBinding(et,yt,yt),Y.set(N,yt))}function tt(N,et,Y){let pt=c.get(et).get(N);l[pt]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,Y),l[pt]=Y)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,Z={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,S=null,y=null,b=new Ct(0,0,0),R=0,A=!1,L=null,D=null,B=null,P=null,k=null,$.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Zt,bindFramebuffer:me,drawBuffers:ot,useProgram:at,setBlending:dt,setMaterial:ut,setFlipSided:Lt,setCullFace:mt,setLineWidth:qt,setPolygonOffset:Ft,setScissorTest:Kt,activeTexture:ge,bindTexture:_e,unbindTexture:O,compressedTexImage2D:Mt,compressedTexImage3D:Nt,texImage2D:w,texImage3D:G,pixelStorei:it,getParameter:lt,updateUBOMapping:K,uniformBlockBinding:tt,texStorage2D:Jt,texStorage3D:C,texSubImage2D:te,texSubImage3D:ct,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Yt,scissor:gt,viewport:St,reset:vt}}function V_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):io("canvas")}function v(C,w,G){let lt=1,it=Jt(C);if((it.width>G||it.height>G)&&(lt=G/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let gt=Math.floor(lt*it.width),St=Math.floor(lt*it.height);f===void 0&&(f=g(gt,St));let K=w?g(gt,St):f;return K.width=gt,K.height=St,K.getContext("2d").drawImage(C,0,0,gt,St),ee("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+St+")."),K}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function M(C){return C.generateMipmaps}function _(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,w,G,lt,it,gt=!1){if(C!==null){if(s[C]!==void 0)return s[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;lt&&(St=t.get("EXT_texture_norm16"),St||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&St&&(K=St.R16_EXT),G===s.SHORT&&St&&(K=St.R16_SNORM_EXT)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),w===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&St&&(K=St.RG16_EXT),G===s.SHORT&&St&&(K=St.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(G===s.UNSIGNED_SHORT&&St&&(K=St.RGB16_EXT),G===s.SHORT&&St&&(K=St.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let tt=gt?no:Se.getTransfer(it);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=tt===Pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&St&&(K=St.RGBA16_EXT),G===s.SHORT&&St&&(K=St.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(C,w){let G;return C?w===null||w===ri||w===Us?G=s.DEPTH24_STENCIL8:w===Zn?G=s.DEPTH32F_STENCIL8:w===Sr&&(G=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ri||w===Us?G=s.DEPTH_COMPONENT24:w===Zn?G=s.DEPTH_COMPONENT32F:w===Sr&&(G=s.DEPTH_COMPONENT16),G}function b(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),x.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(C){B(C.target)}function D(C){P(C.target)}function B(C){C.removeEventListener("dispose",L),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",D),A(C),rt(C)}function k(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):B(w))}p.clear(),u.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,lt=d.get(G);if(lt){let it=lt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(C),Object.keys(lt).length===0&&d.delete(G)}n.remove(C)}function H(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let G=C.source,lt=d.get(G);delete lt[w.__cacheKey],o.memory.textures--}function rt(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&B(G),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let gt=0;gt<w.__webglFramebuffer[it].length;gt++)s.deleteFramebuffer(w.__webglFramebuffer[it][gt]);else s.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)s.deleteFramebuffer(w.__webglFramebuffer[it]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=C.textures;for(let it=0,gt=lt.length;it<gt;it++){let St=n.get(lt[it]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(lt[it])}n.remove(C)}let X=0;function Q(){X=0}function Z(){return X}function Tt(C){X=C}function kt(){let C=X;return C>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function $(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function _t(C,w){let G=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let lt=C.image;if(lt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function It(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ut(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Vt(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ut(G,C,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function ft(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Lt(G,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let Zt={[fi]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},me={[cn]:s.NEAREST,[Rf]:s.NEAREST_MIPMAP_NEAREST,[No]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[wl]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},ot={[Lf]:s.NEVER,[nu]:s.ALWAYS,[Df]:s.LESS,[tu]:s.LEQUAL,[Nf]:s.EQUAL,[eu]:s.GEQUAL,[Uf]:s.GREATER,[Ff]:s.NOTEQUAL};function at(C,w){if(w.type===Zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===wl||w.magFilter===No||w.magFilter===Gn||w.minFilter===An||w.minFilter===wl||w.minFilter===No||w.minFilter===Gn)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Zt[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Zt[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Zt[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,me[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,me[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==No&&w.minFilter!==Gn||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function zt(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),R(w));let lt=w.source,it=d.get(lt);it===void 0&&(it={},d.set(lt,it));let gt=$(w);if(gt!==C.__cacheKey){it[gt]===void 0&&(it[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[gt].usedTimes++;let St=it[C.__cacheKey];St!==void 0&&(it[C.__cacheKey].usedTimes--,St.usedTimes===0&&H(w)),C.__cacheKey=gt,C.__webglTexture=it[gt].texture}return G}function J(C,w,G){return Math.floor(Math.floor(C/G)/w)}function dt(C,w,G,lt){let gt=C.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,G,lt,w.data);else{gt.sort((N,et)=>N.start-et.start);let St=0;for(let N=1;N<gt.length;N++){let et=gt[St],Y=gt[N],yt=et.start+et.count,pt=J(Y.start,w.width,4),xt=J(et.start,w.width,4);Y.start<=yt+1&&pt===xt&&J(Y.start+Y.count-1,w.width,4)===pt?et.count=Math.max(et.count,Y.start+Y.count-et.start):(++St,gt[St]=Y)}gt.length=St+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let N=0,et=gt.length;N<et;N++){let Y=gt[N],yt=Math.floor(Y.start/4),pt=Math.ceil(Y.count/4),xt=yt%w.width,jt=Math.floor(yt/w.width),ue=pt,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(s.TEXTURE_2D,0,xt,jt,ue,ht,G,lt,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function ut(C,w,G){let lt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=s.TEXTURE_3D);let it=zt(C,w),gt=w.source;e.bindTexture(lt,C.__webglTexture,s.TEXTURE0+G);let St=n.get(gt);if(gt.version!==St.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ht=Se.getPrimaries(Se.workingColorSpace),Qt=w.colorSpace===ki?null:Se.getPrimaries(w.colorSpace),he=w.colorSpace===ki||ht===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=v(w.image,!1,i.maxTextureSize);tt=Yt(w,tt);let vt=r.convert(w.format,w.colorSpace),N=r.convert(w.type),et=S(w.internalFormat,vt,N,w.normalized,w.colorSpace,w.isVideoTexture);at(lt,w);let Y,yt=w.mipmaps,pt=w.isVideoTexture!==!0,xt=St.__version===void 0||it===!0,jt=gt.dataReady,ue=b(w,tt);if(w.isDepthTexture)et=y(w.format===Bi,w.type),xt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,vt,N,null));else if(w.isDataTexture)if(yt.length>0){pt&&xt&&e.texStorage2D(s.TEXTURE_2D,ue,et,yt[0].width,yt[0].height);for(let ht=0,Qt=yt.length;ht<Qt;ht++)Y=yt[ht],pt?jt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,Y.width,Y.height,vt,N,Y.data):e.texImage2D(s.TEXTURE_2D,ht,et,Y.width,Y.height,0,vt,N,Y.data);w.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(s.TEXTURE_2D,ue,et,tt.width,tt.height),jt&&dt(w,tt,vt,N)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,vt,N,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ue,et,yt[0].width,yt[0].height,tt.depth);for(let ht=0,Qt=yt.length;ht<Qt;ht++)if(Y=yt[ht],w.format!==oi)if(vt!==null)if(pt){if(jt)if(w.layerUpdates.size>0){let he=fu(Y.width,Y.height,w.format,w.type);for(let Pt of w.layerUpdates){let Ie=Y.data.subarray(Pt*he/Y.data.BYTES_PER_ELEMENT,(Pt+1)*he/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Pt,Y.width,Y.height,1,vt,Ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,Y.width,Y.height,tt.depth,vt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,et,Y.width,Y.height,tt.depth,0,Y.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?jt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,Y.width,Y.height,tt.depth,vt,N,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,et,Y.width,Y.height,tt.depth,0,vt,N,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(s.TEXTURE_2D,ue,et,yt[0].width,yt[0].height);for(let ht=0,Qt=yt.length;ht<Qt;ht++)Y=yt[ht],w.format!==oi?vt!==null?pt?jt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,Y.width,Y.height,vt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,et,Y.width,Y.height,0,Y.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?jt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,Y.width,Y.height,vt,N,Y.data):e.texImage2D(s.TEXTURE_2D,ht,et,Y.width,Y.height,0,vt,N,Y.data)}else if(w.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ue,et,tt.width,tt.height,tt.depth),jt)if(w.layerUpdates.size>0){let ht=fu(tt.width,tt.height,w.format,w.type);for(let Qt of w.layerUpdates){let he=tt.data.subarray(Qt*ht/tt.data.BYTES_PER_ELEMENT,(Qt+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,tt.width,tt.height,1,vt,N,he)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,N,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,vt,N,tt.data);else if(w.isData3DTexture)pt?(xt&&e.texStorage3D(s.TEXTURE_3D,ue,et,tt.width,tt.height,tt.depth),jt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,N,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,vt,N,tt.data);else if(w.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(s.TEXTURE_2D,ue,et,tt.width,tt.height);else{let ht=tt.width,Qt=tt.height;for(let he=0;he<ue;he++)e.texImage2D(s.TEXTURE_2D,he,et,ht,Qt,0,vt,N,null),ht>>=1,Qt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ht=s.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),tt.parentNode!==ht){ht.appendChild(tt),u.add(w),ht.onpaint=Qt=>{let he=Qt.changedElements;for(let Pt of u)he.includes(Pt.image)&&(Pt.needsUpdate=!0)},ht.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let he=s.RGBA,Pt=s.RGBA,Ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,he,Pt,Ie,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(pt&&xt){let ht=Jt(yt[0]);e.texStorage2D(s.TEXTURE_2D,ue,et,ht.width,ht.height)}for(let ht=0,Qt=yt.length;ht<Qt;ht++)Y=yt[ht],pt?jt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,vt,N,Y):e.texImage2D(s.TEXTURE_2D,ht,et,vt,N,Y);w.generateMipmaps=!1}else if(pt){if(xt){let ht=Jt(tt);e.texStorage2D(s.TEXTURE_2D,ue,et,ht.width,ht.height)}jt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,N,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,vt,N,tt);M(w)&&w.mipmapsAutoUpdate===!0&&_(lt),St.__version=gt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Lt(C,w,G){if(w.image.length!==6)return;let lt=zt(C,w),it=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let gt=n.get(it);if(it.version!==gt.__version||lt===!0){e.activeTexture(s.TEXTURE0+G);let St=Se.getPrimaries(Se.workingColorSpace),K=w.colorSpace===ki?null:Se.getPrimaries(w.colorSpace),tt=w.colorSpace===ki||St===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,et=[];for(let Pt=0;Pt<6;Pt++)!vt&&!N?et[Pt]=v(w.image[Pt],!0,i.maxCubemapSize):et[Pt]=N?w.image[Pt].image:w.image[Pt],et[Pt]=Yt(w,et[Pt]);let Y=et[0],yt=r.convert(w.format,w.colorSpace),pt=r.convert(w.type),xt=S(w.internalFormat,yt,pt,w.normalized,w.colorSpace),jt=w.isVideoTexture!==!0,ue=gt.__version===void 0||lt===!0,ht=it.dataReady,Qt=b(w,Y);at(s.TEXTURE_CUBE_MAP,w);let he;if(w.isDepthTexture){if(xt=y(w.format===Bi,w.type),ue)if(jt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,Y.width,Y.height,0,yt,pt,null)}else if(vt){jt&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,xt,Y.width,Y.height);for(let Pt=0;Pt<6;Pt++){he=et[Pt].mipmaps;for(let Ie=0;Ie<he.length;Ie++){let on=he[Ie];w.format!==oi?yt!==null?jt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie,0,0,on.width,on.height,yt,on.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie,xt,on.width,on.height,0,on.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie,0,0,on.width,on.height,yt,pt,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie,xt,on.width,on.height,0,yt,pt,on.data)}}}else{if(he=w.mipmaps,jt&&ue){he.length>0&&Qt++;let Pt=Jt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,xt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(N){jt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,et[Pt].width,et[Pt].height,yt,pt,et[Pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,et[Pt].width,et[Pt].height,0,yt,pt,et[Pt].data);for(let Ie=0;Ie<he.length;Ie++){let Xi=he[Ie].image[Pt].image;jt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie+1,0,0,Xi.width,Xi.height,yt,pt,Xi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie+1,xt,Xi.width,Xi.height,0,yt,pt,Xi.data)}}else{jt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,yt,pt,et[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,yt,pt,et[Pt]);for(let Ie=0;Ie<he.length;Ie++){let on=he[Ie];jt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie+1,0,0,yt,pt,on.image[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ie+1,xt,yt,pt,on.image[Pt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),gt.__version=it.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function mt(C,w,G,lt,it,gt){let St=r.convert(G.format,G.colorSpace),K=r.convert(G.type),tt=S(G.internalFormat,St,K,G.normalized,G.colorSpace),vt=n.get(w),N=n.get(G);if(N.__renderTarget=w,!vt.__hasExternalTextures){let et=Math.max(1,w.width>>gt),Y=Math.max(1,w.height>>gt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,gt,tt,et,Y,w.depth,0,St,K,null):e.texImage2D(it,gt,tt,et,Y,0,St,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,it,N.__webglTexture,0,te(w)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,it,N.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let lt=w.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,gt=y(w.stencilBuffer,it),St=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(w),gt,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(w),gt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,gt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,C)}else{let lt=w.textures;for(let it=0;it<lt.length;it++){let gt=lt[it],St=r.convert(gt.format,gt.colorSpace),K=r.convert(gt.type),tt=S(gt.internalFormat,St,K,gt.normalized,gt.colorSpace);ct(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(w),tt,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(w),tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,tt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(C,w,G){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let gt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),lt?ft(w.depthTexture,0):_t(w.depthTexture,0);let St=it.__webglTexture,K=te(w),tt=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,vt=w.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ui)ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,tt,St,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,vt,tt,St,0);else if(w.depthTexture.format===Bi)ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,tt,St,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,vt,tt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=lt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)Ft(w.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],C,0):Ft(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=s.createRenderbuffer(),qt(w.__webglDepthbuffer[lt],C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),qt(w.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(C,w,G){let lt=n.get(C);w!==void 0&&mt(lt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Kt(C)}function _e(C){let w=C.texture,G=n.get(C),lt=n.get(w);C.addEventListener("dispose",D),R(C);let it=C.textures,gt=C.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=w.version,o.memory.textures++),gt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let tt=0;tt<w.mipmaps.length;tt++)G.__webglFramebuffer[K][tt]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(St)for(let K=0,tt=it.length;K<tt;K++){let vt=n.get(it[K]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ct(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let tt=it[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let vt=r.convert(tt.format,tt.colorSpace),N=r.convert(tt.type),et=S(tt.internalFormat,vt,N,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),Y=te(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,et,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),at(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)mt(G.__webglFramebuffer[K][tt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt);else mt(G.__webglFramebuffer[K],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(St){for(let K=0,tt=it.length;K<tt;K++){let vt=it[K],N=n.get(vt),et=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),at(et,vt),mt(G.__webglFramebuffer,C,vt,s.COLOR_ATTACHMENT0+K,et,0),M(vt)&&_(et)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,lt.__webglTexture),at(K,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)mt(G.__webglFramebuffer[tt],C,w,s.COLOR_ATTACHMENT0,K,tt);else mt(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,K,0);M(w)?_(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kt(C)}function O(C){let w=C.textures;for(let G=0,lt=w.length;G<lt;G++){let it=w[G];if(M(it)&&it.mipmapsAutoUpdate===!0){let gt=E(C),St=n.get(it).__webglTexture;e.bindTexture(gt,St),_(gt),e.unbindTexture()}}}let Mt=[];function Nt(C){if(C.samples>0){if(ct(C)===!1){let w=C.textures,G=C.width,lt=C.height,it=s.COLOR_BUFFER_BIT,gt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(C),K=w.length>1;if(K)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let N=n.get(w[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,G,lt,0,0,G,lt,it,s.NEAREST),l===!0&&(Mt.length=0,Mt.push(s.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mt.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let N=n.get(w[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function te(C){return Math.min(i.maxSamples,C.samples)}function ct(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Yt(C,w){let G=C.colorSpace,lt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==eo&&G!==ki&&(Se.getTransfer(G)===Pe?(lt!==oi||it!==Dn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",G)),w}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=Z,this.setTextureUnits=Tt,this.setTexture2D=_t,this.setTexture2DArray=It,this.setTexture3D=Vt,this.setTextureCube=ft,this.rebindTextures=ge,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ct,this.dispose=k}function W_(s,t){function e(n,i=ki){let r,o=Se.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return s.BYTE;if(n===Zh)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Kh)return s.ALPHA;if(n===Qh)return s.RGB;if(n===oi)return s.RGBA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Pl)return s.RED_INTEGER;if(n===os)return s.RG;if(n===Il)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===Bo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===ko||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ko)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===jl||n===Jl||n===Kl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===zo||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends pi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Au,g={},v=e.getContextAttributes(),M=null,_=null,E=[],S=[],y=new st,b=null,R=null,A=new qe;A.viewport=new Ve;let L=new qe;L.viewport=new Ve;let D=[A,L],B=new _l,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=E[$];return _t===void 0&&(_t=new pr,E[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=E[$];return _t===void 0&&(_t=new pr,E[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=E[$];return _t===void 0&&(_t=new pr,E[$]=_t),_t.getHandSpace()};function W($){let _t=S.indexOf($.inputSource);if(_t===-1)return;let It=E[_t];It!==void 0&&(It.update($.inputSource,$.frame,c||o),It.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",rt);for(let $=0;$<E.length;$++){let _t=S[$];_t!==null&&(S[$]=null,E[$].disconnect(_t))}P=null,k=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",H),i.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Vt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?Bi:Ui,Vt=v.stencil?Us:ri);let Zt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new fn(f.textureWidth,f.textureHeight,{format:oi,type:Dn,depthTexture:new Oi(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,It),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt($){for(let _t=0;_t<$.removed.length;_t++){let It=$.removed[_t],Vt=S.indexOf(It);Vt>=0&&(S[Vt]=null,E[Vt].disconnect(It))}for(let _t=0;_t<$.added.length;_t++){let It=$.added[_t],Vt=S.indexOf(It);if(Vt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=S.length){S.push(It),Vt=Zt;break}else if(S[Zt]===null){S[Zt]=It,Vt=Zt;break}if(Vt===-1)break}let ft=E[Vt];ft&&ft.connect(It)}}function X($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let _t=$.near,It=$.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(It=m.depthFar)),B.near=L.near=A.near=_t,B.far=L.far=A.far=It,(P!==B.near||k!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,k=B.far),B.layers.mask=$.layers.mask|6,A.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let Vt=$.parent,ft=B.cameras;X(B,Vt);for(let Zt=0;Zt<ft.length;Zt++)X(ft[Zt],Vt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),Q($,B,Vt)};function Q($,_t,It){It===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ss*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let Z=null;function Tt($,_t){if(h=_t.getViewerPose(c||o),p=_t,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Vt=!1;It.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let ot=0;ot<It.length;ot++){let at=It[ot],zt=null;if(d!==null)zt=d.getViewport(at);else{let dt=u.getViewSubImage(f,at);zt=dt.viewport,ot===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let J=D[ot];J===void 0&&(J=new qe,J.layers.enable(ot),J.viewport=new Ve,D[ot]=J),J.matrix.fromArray(at.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(at.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(zt.x,zt.y,zt.width,zt.height),ot===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(J)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ot=u.getDepthInformation(It[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,i.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<It.length;ot++){let at=It[ot].camera;if(at){let zt=g[at];zt||(zt=new go,g[at]=zt);let J=u.getCameraImage(at);zt.sourceTexture=J}}}}for(let It=0;It<E.length;It++){let Vt=S[It],ft=E[It];Vt!==null&&ft!==void 0&&ft.update(Vt,_t,c||o)}Z&&Z($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let kt=new gp;kt.setAnimationLoop(Tt),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}},Y_=new fe,Tp=new ae;Tp.set(-1,0,0,0,1,0,0,0,1);function $_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Z_(s,t,e,n){let i={},r={};function o(v,M){let _=M.program;n.uniformBlockBinding(v,_,i[v.id])}function a(v,M){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=s.createBuffer(),_=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,y=_.length;S<y;S++){let b=_[S];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],S,R,E);else h(b,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(f(v,M,_,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let R=0;R<y.length;R++){let A=y[R],L=x(A,!0);u(A,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,E){let S=v.value,y=M+"_"+_;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let b=E[y],R=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(R=!0);return R}return d(S,E,y)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,E=16;for(let y=0,b=M.length;y<b;y++){let R=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,L=R.length;A<L;A++){let D=R[A],B=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[y])||Array.isArray(D.value),k=_;for(let H=0,rt=B.length;H<rt;H++){let X=B[H],Q=x(X,P),Z=_%E,Tt=Z%Q.boundary,kt=Z+Tt;_+=Tt,kt!==0&&E-kt<Q.storage&&(_+=E-kt),H===0&&(k=_),_+=Q.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((_-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function J_(){return Mi===null&&(Mi=new uo(j_,16,16,os,Nn),Mi.name="DFG_LUT",Mi.minFilter=An,Mi.magFilter=An,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var dc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ll,Il,Pl]),g=new Set([Dn,ri,Sr,Us,Al,Rl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,B=null,P=null,k=null;this._outputColorSpace=Ge;let W=0,H=0,rt=null,X=-1,Q=null,Z=new Ve,Tt=new Ve,kt=null,$=new Ct(0),_t=0,It=e.width,Vt=e.height,ft=1,Zt=null,me=null,ot=new Ve(0,0,It,Vt),at=new Ve(0,0,It,Vt),zt=!1,J=new Ki,dt=new Qa,ut=!1,Lt=!1,mt=new fe,qt=new I,Ft=new Ve,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return rt===null?ft:1}let O=n;function Mt(T,U){return e.getContext(T,U)}let Nt,te,ct,Ce,Yt,Jt,C,w,G,lt,it,gt,St,K,tt,vt,N,et,Y,yt,pt,xt,jt;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),O===null){let U="webgl2";if(O=Mt(U,T),O===null)throw Mt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ne("WebGLRenderer: "+T.message),T}function ue(){Nt=new ly(O),Nt.init(),pt=new W_(O,Nt),te=new Jv(O,Nt,t,pt),ct=new G_(O,Nt),te.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),B=O.createFramebuffer(),P=O.createFramebuffer(),k=O.createFramebuffer(),Ce=new uy(O),Yt=new R_,Jt=new V_(O,Nt,ct,Yt,te,pt,Ce),C=new ay(A),w=new fg(O),xt=new Zv(O,w),G=new cy(O,w,Ce,xt),lt=new fy(O,G,w,xt,Ce),et=new dy(O,te,Jt),tt=new Kv(Yt),it=new A_(A,C,Nt,te,xt,tt),gt=new $_(A,Yt),St=new P_,K=new F_(Nt),N=new $v(A,C,ct,lt,p,l),vt=new H_(A,lt,te),jt=new Z_(O,Ce,te,ct),Y=new jv(O,Nt,Ce),yt=new hy(O,Nt,Ce),Ce.programs=it.programs,A.capabilities=te,A.extensions=Nt,A.properties=Yt,A.renderLists=St,A.shadowMap=vt,A.state=ct,A.info=Ce}x!==Dn&&(R=new my(x,e.width,e.height,a,i,r));let ht=new Ru(A,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(T){T!==void 0&&(ft=T,this.setSize(It,Vt,!1))},this.getSize=function(T){return T.set(It,Vt)},this.setSize=function(T,U,q=!0){if(ht.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Vt=U,e.width=Math.floor(T*ft),e.height=Math.floor(U*ft),q===!0&&(e.style.width=T+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(It*ft,Vt*ft).floor()},this.setDrawingBufferSize=function(T,U,q){It=T,Vt=U,ft=q,e.width=Math.floor(T*q),e.height=Math.floor(U*q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Dn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,U,q,z){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,U,q,z),ct.viewport(Z.copy(ot).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,U,q,z){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,U,q,z),ct.scissor(Tt.copy(at).multiplyScalar(_e()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){ct.setScissorTest(zt=T)},this.setOpaqueSort=function(T){Zt=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let z=0;if(T){let V=!1;if(rt!==null){let Et=rt.texture.format;V=m.has(Et)}if(V){let Et=rt.texture.type,Bt=g.has(Et),bt=N.getClearColor(),Dt=N.getClearAlpha(),Wt=bt.r,ce=bt.g,Me=bt.b;Bt?(v[0]=Wt,v[1]=ce,v[2]=Me,v[3]=Dt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Wt,M[1]=ce,M[2]=Me,M[3]=Dt,O.clearBufferiv(O.COLOR,0,M))}else z|=O.COLOR_BUFFER_BIT}U&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),N.dispose(),St.dispose(),K.dispose(),Jt.dispose(),Yt.dispose(),C.dispose(),lt.dispose(),G.dispose(),xt.dispose(),jt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",cd),ht.removeEventListener("sessionend",hd),ps.stop()};function Qt(T){T.preventDefault(),so("WebGLRenderer: Context Lost."),L=!0}function he(){so("WebGLRenderer: Context Restored."),L=!1;let T=Ce.autoReset,U=vt.enabled,q=vt.autoUpdate,z=vt.needsUpdate,V=vt.type;ue(),Ce.autoReset=T,vt.enabled=U,vt.autoUpdate=q,vt.needsUpdate=z,vt.type=V}function Pt(T){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ie(T){let U=T.target;U.removeEventListener("dispose",Ie),on(U)}function on(T){Xi(T),Yt.remove(T)}function Xi(T){let U=Yt.get(T).programs;U!==void 0&&(U.forEach(function(q){it.releaseProgram(q)}),T.isShaderMaterial&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,z,V,Et){U===null&&(U=Kt);let Bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,bt=Hm(T,U,q,z,V);ct.setMaterial(z,Bt);let Dt=q.index,Wt=1;if(z.wireframe===!0){if(Dt=G.getWireframeAttribute(q),Dt===void 0)return;Wt=2}let ce=q.drawRange,Me=q.attributes.position,Ht=ce.start*Wt,be=(ce.start+ce.count)*Wt;Et!==null&&(Ht=Math.max(Ht,Et.start*Wt),be=Math.min(be,(Et.start+Et.count)*Wt)),Dt!==null?(Ht=Math.max(Ht,0),be=Math.min(be,Dt.count)):Me!=null&&(Ht=Math.max(Ht,0),be=Math.min(be,Me.count));let Ke=be-Ht;if(Ke<0||Ke===1/0)return;xt.setup(V,z,bt,q,Dt);let ke,Ne=Y;if(Dt!==null&&(ke=w.get(Dt),Ne=yt,Ne.setIndex(ke)),V.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*_e()),Ne.setMode(O.LINES)):Ne.setMode(O.TRIANGLES);else if(V.isLine){let xn=z.linewidth;xn===void 0&&(xn=1),ct.setLineWidth(xn*_e()),V.isLineSegments?Ne.setMode(O.LINES):V.isLineLoop?Ne.setMode(O.LINE_LOOP):Ne.setMode(O.LINE_STRIP)}else V.isPoints?Ne.setMode(O.POINTS):V.isSprite&&Ne.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let xn=V._multiDrawStarts,Gt=V._multiDrawCounts,wn=V._multiDrawCount,Ae=Dt?w.get(Dt).bytesPerElement:1,ms=Yt.get(z).currentProgram.getUniforms();for(let vn=0;vn<wn;vn++)ms.setValue(O,"_gl_DrawID",vn),Ne.render(xn[vn]/Ae,Gt[vn])}else if(V.isInstancedMesh)Ne.renderInstances(Ht,Ke,V.count);else if(q.isInstancedBufferGeometry){let xn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Gt=Math.min(q.instanceCount,xn);Ne.renderInstances(Ht,Ke,Gt)}else Ne.render(Ht,Ke)};function ld(T,U,q,z){D!==null&&T.isNodeMaterial&&D.setObject(z,T),ut===!0&&tt.setState(T,q,!1),T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Br(T,U,z),T.side=ss,T.needsUpdate=!0,Br(T,U,z),T.side=Oe):Br(T,U,z)}this.compile=function(T,U,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,U,q),S=K.get(q),S.init(U),b.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Lt=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,Lt),ut===!0&&tt.setGlobalState(this.clippingPlanes,U),D!==null&&vt.render(S.state.shadowsArray,q,U);let z=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Et=V.material;if(Et)if(Array.isArray(Et))for(let Bt=0;Bt<Et.length;Bt++){let bt=Et[Bt];ld(bt,q,U,V),z.add(bt)}else ld(Et,q,U,V),z.add(Et)}),S=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(T,U,q=null){let z=this.compile(T,U,q);return new Promise(V=>{function Et(){if(z.forEach(function(Bt){let Dt=Yt.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&z.delete(Bt)}),z.size===0){V(T);return}setTimeout(Et,10)}Nt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Zc=null;function km(T){Zc&&Zc(T)}function cd(){ps.stop()}function hd(){ps.start()}let ps=new gp;ps.setAnimationLoop(km),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(T){Zc=T,ht.setAnimationLoop(T),T===null?ps.stop():ps.start()},ht.addEventListener("sessionstart",cd),ht.addEventListener("sessionend",hd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,U);let q=ht.enabled===!0&&ht.isPresenting===!0,z=R!==null&&(rt===null||q)&&R.begin(A,rt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(U),U=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,rt),S=K.get(T,b.length),S.init(U),S.state.textureUnits=Jt.getTextureUnits(),b.push(S),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dt.setFromArrayCamera(U):J.setFromProjectionMatrix(mt,Xn,U.reversedDepth),Lt=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,Lt),E=St.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&jc(Bt,U,-1/0,A.sortObjects)}jc(T,U,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Zt,me),ge=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ge&&N.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&tt.beginShadows();let V=S.state.shadowsArray;if(vt.render(V,T,U),ut===!0&&tt.endShadows(),(z&&R.hasRenderPass())===!1){let Bt=E.opaque,bt=E.transmissive;if(S.setupLights(),U.isArrayCamera){let Dt=U.cameras;if(bt.length>0)for(let Wt=0,ce=Dt.length;Wt<ce;Wt++){let Me=Dt[Wt];dd(Bt,bt,T,Me)}ge&&N.render(T);for(let Wt=0,ce=Dt.length;Wt<ce;Wt++){let Me=Dt[Wt];ud(E,T,Me,Me.viewport)}}else bt.length>0&&dd(Bt,bt,T,U),ge&&N.render(T),ud(E,T,U)}rt!==null&&H===0&&(Jt.updateMultisampleRenderTarget(rt),Jt.updateRenderTargetMipmap(rt)),z&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),xt.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Jt.setTextureUnits(S.state.textureUnits),ut===!0&&tt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,D!==null&&D.renderEnd()};function jc(T,U,q,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Bt=U.isArrayCamera?dt:J;if(!T.frustumCulled||T.intersectsFrustum(Bt)){z&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let bt=lt.update(T),Dt=T.material;Dt.visible&&E.push(T,bt,Dt,q,Ft.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Bt=U.isArrayCamera?dt:J;if(!T.frustumCulled||T.intersectsFrustum(Bt)){let bt=lt.update(T),Dt=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(Dt)){let Wt=bt.groups;for(let ce=0,Me=Wt.length;ce<Me;ce++){let Ht=Wt[ce],be=Dt[Ht.materialIndex];be&&be.visible&&E.push(T,bt,be,q,Ft.z,Ht,U)}}else Dt.visible&&E.push(T,bt,Dt,q,Ft.z,null,U)}}}let Et=T.children;for(let Bt=0,bt=Et.length;Bt<bt;Bt++)jc(Et[Bt],U,q,z)}function ud(T,U,q,z){let{opaque:V,transmissive:Et,transparent:Bt}=T;S.setupLightsView(q),ut===!0&&tt.setGlobalState(A.clippingPlanes,q),z&&ct.viewport(Z.copy(z)),V.length>0&&oa(V,U,q),Et.length>0&&oa(Et,U,q),Bt.length>0&&oa(Bt,U,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function dd(T,U,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ht=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Ht?Nn:Dn,minFilter:Gn,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Et=S.state.transmissionRenderTarget[z.id],Bt=z.viewport||Z;Et.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Dt=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(Et),A.getClearColor($),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),ge&&N.render(q);let ce=A.toneMapping;A.toneMapping=_i;let Me=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ut===!0&&tt.setGlobalState(A.clippingPlanes,z),oa(T,q,z),Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let be=0,Ke=U.length;be<Ke;be++){let ke=U[be],{object:Ne,geometry:xn,material:Gt,group:wn}=ke;if(Gt.side===Oe&&Ne.layers.test(z.layers)){let Ae=Gt.side;Gt.side=Ze,Gt.needsUpdate=!0,fd(Ne,q,z,xn,Gt,wn),Gt.side=Ae,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et))}A.setRenderTarget(bt,Dt,Wt),A.setClearColor($,_t),Me!==void 0&&(z.viewport=Me),A.toneMapping=ce}function oa(T,U,q){let z=U.isScene===!0?U.overrideMaterial:null;for(let V=0,Et=T.length;V<Et;V++){let Bt=T[V],{object:bt,geometry:Dt,group:Wt}=Bt,ce=Bt.material;ce.allowOverride===!0&&z!==null&&(ce=z),bt.layers.test(q.layers)&&fd(bt,U,q,Dt,ce,Wt)}}function fd(T,U,q,z,V,Et){D!==null&&V.isNodeMaterial&&D.setObject(T,V),T.onBeforeRender(A,U,q,z,V,Et),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,U,q,z,T,Et),V.transparent===!0&&V.side===Oe&&V.forceSinglePass===!1?(V.side=Ze,V.needsUpdate=!0,A.renderBufferDirect(q,U,z,V,T,Et),V.side=ss,V.needsUpdate=!0,A.renderBufferDirect(q,U,z,V,T,Et),V.side=Oe):A.renderBufferDirect(q,U,z,V,T,Et),T.onAfterRender(A,U,q,z,V,Et)}function pd(T){let U=0;for(let q of T)q.texture!==null&&U++;return U}function Br(T,U,q){U.isScene!==!0&&(U=Kt);let z=Yt.get(T),V=S.state.lights,Et=S.state.shadowsArray,Bt=V.state.version,bt=it.getParameters(T,V.state,Et,U,q,S.state.lightProbeGridArray),Dt=it.getProgramCacheKey(bt),Wt=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let ce=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=C.get(T.envMap||z.environment,ce),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",Ie),Wt=new Map,z.programs=Wt,z.programVariants=new Map);let Me=Wt.get(Dt);if(Me!==void 0){if(z.currentProgram===Me&&z.lightsStateVersion===Bt)return gd(T,bt),Me}else bt.uniforms=it.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,bt),T.onBeforeCompile(bt,A),Me=it.acquireProgram(bt,Dt),Wt.set(Dt,Me),z.uniforms=bt.uniforms;let Ht=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),gd(T,bt),z.needsLights=Vm(T),z.lightsStateVersion=Bt,z.needsLights&&(Ht.ambientLightColor.value=V.state.ambient,Ht.lightProbe.value=V.state.probe,Ht.sunLights.value=V.state.sun,Ht.sunLightShadows.value=V.state.sunShadow,Ht.directionalLights.value=V.state.directional,Ht.directionalLightShadows.value=V.state.directionalShadow,Ht.spotLights.value=V.state.spot,Ht.spotLightShadows.value=V.state.spotShadow,Ht.rectAreaLights.value=V.state.rectArea,Ht.ltc_1.value=V.state.rectAreaLTC1,Ht.ltc_2.value=V.state.rectAreaLTC2,Ht.pointLights.value=V.state.point,Ht.pointLightShadows.value=V.state.pointShadow,Ht.hemisphereLights.value=V.state.hemi,Ht.sunShadowMatrix.value=V.state.sunShadowMatrix,Ht.sunShadowCascade.value=V.state.sunShadowCascade,Ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ht.spotLightMatrix.value=V.state.spotLightMatrix,Ht.spotLightMap.value=V.state.spotLightMap,Ht.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=pd(S.state.lightProbeGridArray),z.currentProgram=Me,z.uniformsList=null,Me}function zm(T,U,q,z,V){let Et=Yt.get(T),Bt=Et.currentProgram.id+","+z+","+V,bt=Et.programVariants.get(Bt);return bt===void 0?(bt=Br(T,U,q),Et.programVariants.set(Bt,bt)):(Et.currentProgram=bt,Et.uniformsList=null,Et.outputColorSpace=z,Et.toneMapping=V),bt}function md(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function gd(T,U){let q=Yt.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Hm(T,U,q,z,V){U.isScene!==!0&&(U=Kt),Jt.resetTextureUnits();let Et=U.fog,Bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,bt=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Se.workingColorSpace,Dt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Wt=C.get(z.envMap||Bt,Dt),ce=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Me=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ht=!!q.morphAttributes.position,be=!!q.morphAttributes.normal,Ke=!!q.morphAttributes.color,ke=_i;z.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xn=Ne!==void 0?Ne.length:0,Gt=Yt.get(z),wn=S.state.lights;if(ut===!0&&(Lt===!0||T!==Q)){let Xe=T===Q&&z.id===X;tt.setState(z,T,Xe)}let Ae=!1,ms=!1;z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==wn.state.version||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==Wt||z.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==tt.numPlanes||Gt.numIntersection!==tt.numIntersection)||Gt.vertexAlphas!==ce||Gt.vertexTangents!==Me||Gt.morphTargets!==Ht||Gt.morphNormals!==be||Gt.morphColors!==Ke||Gt.morphTargetsCount!==xn||Gt.numLightProbeGrids!==pd(S.state.lightProbeGridArray)?Ae=!0:(Gt.outputColorSpace!==bt||Gt.toneMapping!==ke)&&(ms=!0):(Ae=!0,Gt.__version=z.version);let vn=Gt.currentProgram;(Ae===!0||ms===!0)&&(vn=ms===!0?zm(z,U,V,bt,ke):Br(z,U,V),D&&z.isNodeMaterial&&D.onUpdateProgram(z,vn,Gt));let aa=!1,qi=!1,gs=!1,we=vn.getUniforms(),un=Gt.uniforms;if(ct.useProgram(vn.program)&&(aa=!0,qi=!0,gs=!0),z.id!==X&&(X=z.id,qi=!0),aa||Q!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",T.projectionMatrix),we.setValue(O,"viewMatrix",T.matrixWorldInverse);let an=we.map.cameraPosition;an!==void 0&&an.setValue(O,qt.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&we.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,qi=!0,gs=!0)}if(Gt.needsLights&&(wn.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",wn.state.sunShadowMap,Jt),wn.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,Jt),wn.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",wn.state.spotShadowMap,Jt),wn.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",wn.state.pointShadowMap,Jt)),V.isSkinnedMesh){we.setOptional(O,V,"bindMatrix"),we.setOptional(O,V,"bindMatrixInverse");let Xe=V.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),we.setValue(O,"boneTexture",Xe.boneTexture,Jt))}V.isBatchedMesh&&(we.setOptional(O,V,"batchingTexture"),we.setValue(O,"batchingTexture",V._matricesTexture,Jt),we.setOptional(O,V,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",V._indirectTexture,Jt),we.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",V._colorsTexture,Jt));let Kn=q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&et.update(V,q,vn),(qi||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,we.setValue(O,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=J_()),qi){if(we.setValue(O,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&Gm(un,gs),Et&&z.fog===!0&&gt.refreshFogUniforms(un,Et),gt.refreshMaterialUniforms(un,z,ft,Vt,S.state.transmissionRenderTarget[T.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Xe=_,an=0;for(let Ai of S.state.lightProbeGridArray)Ai.texture!==null&&(Xe.textures[an]=Ai.texture,Xe.min[an]=Ai.boundingBox.min,Xe.max[an]=Ai.boundingBox.max,Xe.resolution[an]=Ai.resolution,an++);for(let Ai in Xe)Xe[Ai].length=an;un.probesSH.value=Xe.textures,un.probesMin.value=Xe.min,un.probesMax.value=Xe.max,un.probesResolution.value=Xe.resolution}wr.upload(O,md(Gt),un,Jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(wr.upload(O,md(Gt),un,Jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&we.setValue(O,"center",V.center),we.setValue(O,"modelViewMatrix",V.modelViewMatrix),we.setValue(O,"normalMatrix",V.normalMatrix),we.setValue(O,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Xe=z.uniformsGroups;for(let an=0,Ai=Xe.length;an<Ai;an++){let vd=Xe[an];jt.update(vd,vn),jt.bind(vd,vn)}}return vn}function Gm(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Vm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(T,U,q){let z=Yt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Yt.get(T.texture).__webglTexture=U,Yt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let q=Yt.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){rt=T,W=U,H=q;let z=null,V=!1,Et=!1;if(T){let bt=Yt.get(T);if(bt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,bt.__webglFramebuffer),Z.copy(T.viewport),Tt.copy(T.scissor),kt=T.scissorTest,ct.viewport(Z),ct.scissor(Tt),ct.setScissorTest(kt),X=-1;return}else if(bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Jt.rebindTextures(T,Yt.get(T.texture).__webglTexture,Yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ce=T.depthTexture;if(bt.__boundDepthTexture!==ce){if(ce!==null&&Yt.has(ce)&&(T.width!==ce.image.width||T.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Et=!0);let Wt=Yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?z=Wt[U][q]:z=Wt[U],V=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?z=Yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[q]:z=Wt,Z.copy(T.viewport),Tt.copy(T.scissor),kt=T.scissorTest}else Z.copy(ot).multiplyScalar(ft).floor(),Tt.copy(at).multiplyScalar(ft).floor(),kt=zt;if(q!==0&&(z=B),ct.bindFramebuffer(O.FRAMEBUFFER,z)&&ct.drawBuffers(T,z),ct.viewport(Z),ct.scissor(Tt),ct.setScissorTest(kt),V){let bt=Yt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,q)}else if(Et){let bt=U;for(let Dt=0;Dt<T.textures.length;Dt++){let Wt=Yt.get(T.textures[Dt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Dt,Wt.__webglTexture,q,bt)}}else if(T!==null&&q!==0){let bt=Yt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,q)}X=-1};function xd(T){let U=Yt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=te.textureFormatReadable(T.format),U.__typeReadable=te.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,z,V,Et,Bt,bt=0){if(!(T&&T.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){ct.bindFramebuffer(O.FRAMEBUFFER,Dt);try{let Wt=T.textures[bt],ce=Wt.format,Me=Wt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let Ht=xd(Wt);if(Ht.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&q>=0&&q<=T.height-V&&O.readPixels(U,q,z,V,pt.convert(ce),pt.convert(Me),Et)}finally{let Wt=rt!==null?Yt.get(rt).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,z,V,Et,Bt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(U>=0&&U<=T.width-z&&q>=0&&q<=T.height-V){ct.bindFramebuffer(O.FRAMEBUFFER,Dt);let Wt=T.textures[bt],ce=Wt.format,Me=Wt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let Ht=xd(Wt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.bufferData(O.PIXEL_PACK_BUFFER,Et.byteLength,O.STREAM_READ),O.readPixels(U,q,z,V,pt.convert(ce),pt.convert(Me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ke=rt!==null?Yt.get(rt).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,Ke);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await kf(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Et),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(be),O.deleteSync(ke),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){let z=Math.pow(2,-q),V=Math.floor(T.image.width*z),Et=Math.floor(T.image.height*z),Bt=U!==null?U.x:0,bt=U!==null?U.y:0;Jt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Bt,bt,V,Et),ct.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,z=null,V=0,Et=0){let Bt,bt,Dt,Wt,ce,Me,Ht,be,Ke,ke=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(q!==null)Bt=q.max.x-q.min.x,bt=q.max.y-q.min.y,Dt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,ce=q.min.y,Me=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-V);Bt=Math.floor(ke.width*we),bt=Math.floor(ke.height*we),T.isDataArrayTexture?Dt=ke.depth:T.isData3DTexture?Dt=Math.floor(ke.depth*we):Dt=1,Wt=0,ce=0,Me=0}z!==null?(Ht=z.x,be=z.y,Ke=z.z):(Ht=0,be=0,Ke=0);let Ne=pt.convert(U.format),xn=pt.convert(U.type),Gt;U.isData3DTexture?(Jt.setTexture3D(U,0),Gt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Gt=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Gt=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let wn=ct.getParameter(O.UNPACK_ROW_LENGTH),Ae=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),ms=ct.getParameter(O.UNPACK_SKIP_PIXELS),vn=ct.getParameter(O.UNPACK_SKIP_ROWS),aa=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),ct.pixelStorei(O.UNPACK_SKIP_ROWS,ce),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Me);let qi=T.isDataArrayTexture||T.isData3DTexture,gs=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let we=Yt.get(T),un=Yt.get(U),Kn=Yt.get(we.__renderTarget),Xe=Yt.get(un.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let an=0;an<Dt;an++)qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(T).__webglTexture,V,Me+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(U).__webglTexture,Et,Ke+an)),O.blitFramebuffer(Wt,ce,Wt+Bt,ce+bt,Ht,be,Ht+Bt,be+bt,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Yt.has(T)){let we=Yt.get(T),un=Yt.get(U);ct.bindFramebuffer(O.READ_FRAMEBUFFER,P),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Kn=0;Kn<Dt;Kn++)qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,V,Me+Kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,V),gs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,Et,Ke+Kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,Et),V!==0?O.blitFramebuffer(Wt,ce,Wt+Bt,ce+bt,Ht,be,Ht+Bt,be+bt,O.COLOR_BUFFER_BIT,O.NEAREST):gs?O.copyTexSubImage3D(Gt,Et,Ht,be,Ke+Kn,Wt,ce,Bt,bt):O.copyTexSubImage2D(Gt,Et,Ht,be,Wt,ce,Bt,bt);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Gt,Et,Ht,be,Ke,Bt,bt,Dt,Ne,xn,ke.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,Et,Ht,be,Ke,Bt,bt,Dt,Ne,ke.data):O.texSubImage3D(Gt,Et,Ht,be,Ke,Bt,bt,Dt,Ne,xn,ke):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Et,Ht,be,Bt,bt,Ne,xn,ke.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Et,Ht,be,ke.width,ke.height,Ne,ke.data):O.texSubImage2D(O.TEXTURE_2D,Et,Ht,be,Bt,bt,Ne,xn,ke);ct.pixelStorei(O.UNPACK_ROW_LENGTH,wn),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,ms),ct.pixelStorei(O.UNPACK_SKIP_ROWS,vn),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,aa),Et===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Gt),ct.unbindTexture()},this.initRenderTarget=function(T){Yt.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){W=0,H=0,rt=null,ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Cn=[{id:"home",name:"Bunny Hometown",place:"Hudsonville, Michigan",flag:"\u{1F3E1}",lat:42.8709,lon:-85.865,loop:{dx:-120,dz:40,rx:900,rz:640,rot:8,wob:.18,seed:3},branches:[{at:.3,len:.16,side:-1,width:150,kind:"carrots"}],time:"morning",trees:{kind:"round",count:900},animals:["cow","sheep"],obstacles:2,signals:0,stations:3,goal:4,par:330,carrotGoal:40,music:{key:0,tempo:112,voice:"marimba"},intro:"Choo choo! Let\u2019s ride around our town!"},{id:"florida",name:"Rocket Coast",place:"Kennedy Space Center, Florida",flag:"\u{1F680}",lat:28.5863,lon:-80.651,loop:{dx:250,dz:-150,rx:1150,rz:560,rot:5,wob:.14,seed:43},branches:[],time:"noon",sea:!0,trees:{kind:"palm",count:800},props:["rocket"],animals:["gator","flamingo","turtle"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:7,tempo:118,voice:"steel"},intro:"Florida! This is where rockets blast off to space!"},{id:"hawaii",name:"Turtle Beach",place:"North Shore, Hawai\u02BBi",flag:"\u{1F33A}",lat:21.6155,lon:-158.0815,loop:{dx:0,dz:0,rx:1350,rz:330,rot:38,wob:.08,seed:7},branches:[{at:.58,len:.14,side:1,width:170,kind:"beach"}],time:"noon",sea:!0,trees:{kind:"palm",count:700},animals:["turtle","turtle","crab"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:5,tempo:104,voice:"steel"},intro:"Aloha! Sea turtles live here. Watch out for turtles on the track!"},{id:"giza",name:"Pyramid Express",place:"Giza, Egypt",flag:"\u{1F42A}",lat:29.9765,lon:31.1318,loop:{dx:0,dz:0,rx:880,rz:780,rot:30,wob:.12,seed:11},branches:[{at:.12,len:.14,side:1,width:210,kind:"oasis"}],time:"golden",exag:1.15,trees:{kind:"palm",count:220},props:["pyramids"],animals:["camel","camel"],obstacles:3,signals:2,stations:3,goal:6,par:430,carrotGoal:50,music:{key:2,tempo:100,voice:"pluck",minor:!0},intro:"The great pyramids! They are super old and super big."},{id:"monument",name:"Red Rock Valley",place:"Monument Valley, Arizona",flag:"\u{1F335}",lat:36.989,lon:-110.101,loop:{dx:-200,dz:380,rx:1100,rz:650,rot:-12,wob:.2,seed:19},branches:[{at:.22,len:.12,side:1,width:180,kind:"canyon"},{at:.68,len:.12,side:-1,width:180,kind:"carrots"}],time:"sunset",exag:1,trees:{kind:"cactus",count:420},animals:["goat","horse"],obstacles:4,signals:2,stations:4,goal:6,par:480,carrotGoal:55,music:{key:7,tempo:96,voice:"guitar"},intro:"Giant red rocks, as tall as skyscrapers!"},{id:"fuji",name:"Cherry Blossom Lake",place:"Lake Kawaguchi & Mt Fuji, Japan",flag:"\u{1F338}",lat:35.4995,lon:138.7655,outerZ:13,outerN:10,loop:{dx:0,dz:0,rx:1150,rz:520,rot:10,wob:.16,seed:23},branches:[{at:.45,len:.15,side:-1,width:160,kind:"blossom"}],time:"morning",trees:{kind:"blossom",count:1e3},animals:["deer","turtle"],obstacles:4,signals:3,stations:4,goal:7,par:520,carrotGoal:60,music:{key:9,tempo:108,voice:"koto",pentatonic:!0},intro:"Look! That big mountain is Mount Fuji!"},{id:"alps",name:"Waterfall Valley",place:"Lauterbrunnen, Switzerland",flag:"\u{1F3D4}\uFE0F",lat:46.5905,lon:7.9115,loop:{dx:0,dz:0,rx:1080,rz:220,rot:98,wob:.06,seed:29},branches:[{at:.2,len:.13,side:1,width:120,kind:"carrots"}],time:"noon",exag:1,trees:{kind:"pine",count:1400},animals:["cow","goat"],obstacles:5,signals:3,stations:4,goal:8,par:560,carrotGoal:65,music:{key:4,tempo:116,voice:"accordion"},intro:"Mountains and waterfalls! Moo say the cows with bells."},{id:"galapagos",name:"Giant Tortoise Island",place:"Santa Cruz, Gal\xE1pagos",flag:"\u{1F422}",lat:-.662,lon:-90.33,loop:{dx:0,dz:150,rx:1e3,rz:720,rot:0,wob:.22,seed:31},branches:[{at:.15,len:.13,side:1,width:170,kind:"carrots"},{at:.62,len:.13,side:-1,width:170,kind:"tortoise"}],time:"golden",trees:{kind:"round",count:1300,dark:!0},animals:["tortoise","tortoise","tortoise"],obstacles:6,signals:3,stations:4,goal:8,par:600,carrotGoal:70,music:{key:11,tempo:100,voice:"marimba"},intro:"Giant tortoises! They can be 100 years old!"},{id:"aurora",name:"Northern Lights",place:"Troms\xF8, Norway",flag:"\u2744\uFE0F",lat:69.66,lon:18.935,z:16,innerN:12,loop:{dx:0,dz:0,rx:820,rz:620,rot:20,wob:.18,seed:37},branches:[{at:.5,len:.14,side:1,width:150,kind:"lights"}],time:"night",snow:!0,trees:{kind:"snowpine",count:1100},animals:["reindeer","reindeer"],obstacles:6,signals:4,stations:5,goal:9,par:640,carrotGoal:75,music:{key:3,tempo:92,voice:"bell"},intro:"It\u2019s night time at the top of the world. Look at the magic lights in the sky!"}],Ap=[{lat:29.97917,lon:31.13417,base:230,h:139},{lat:29.97611,lon:31.13083,base:215,h:136},{lat:29.9725,lon:31.12806,base:103,h:65}];var Rr=class s extends $t{constructor(){let t=s.SkyShader,e=new De({name:t.name,uniforms:Er.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ze,depthWrite:!1});super(new Fe(1,1,1),e),this.isSky=!0}};Rr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ee(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Je=(s,t,e)=>s<t?t:s>e?e:s,Pn=(s,t,e)=>s+(t-s)*e,ai=(s,t,e)=>{let n=Je((e-s)/(t-s),0,1);return n*n*(3-2*n)},En=(s,t,e,n)=>Pn(s,t,1-Math.exp(-e*n));var as=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;function li(s=1){let t=Ee(s),e=new Uint8Array(512),n=[...Array(256).keys()];for(let o=255;o>0;o--){let a=Math.floor(t()*(o+1));[n[o],n[a]]=[n[a],n[o]]}for(let o=0;o<512;o++)e[o]=n[o&255];let i=new Float32Array(256);for(let o=0;o<256;o++)i[o]=t()*2-1;let r=o=>o*o*(3-2*o);return(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=i[e[(l&255)+e[c&255]]],d=i[e[(l+1&255)+e[c&255]]],p=i[e[(l&255)+e[c+1&255]]],x=i[e[(l+1&255)+e[c+1&255]]],m=r(h),g=r(u);return Pn(Pn(f,d,m),Pn(p,x,m),g)}}function Vn(s,t,e,n=4){let i=.5,r=0,o=1;for(let a=0;a<n;a++)r+=i*s(t*o,e*o),o*=2.03,i*=.5;return r}function ie(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function le(s,{repeat:t=!1,srgb:e=!0,aniso:n=4}={}){let i=new Fi(s);return e&&(i.colorSpace=Ge),t&&(i.wrapS=i.wrapT=fi),i.anisotropy=n,i}var mc;function In(){if(mc)return mc;let s=ie(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),mc=le(s,{srgb:!1}),mc}function se(s,t,e,n=.2,i=3){n=Math.min(n,s/2-.001,t/2-.001,e/2-.001);let r=new $n,o=-s/2+n,a=-t/2+n,l=s-2*n,c=t-2*n;r.moveTo(o,a-n),r.lineTo(o+l,a-n),r.quadraticCurveTo(o+l+n,a-n,o+l+n,a),r.lineTo(o+l+n,a+c),r.quadraticCurveTo(o+l+n,a+c+n,o+l,a+c+n),r.lineTo(o,a+c+n),r.quadraticCurveTo(o-n,a+c+n,o-n,a+c),r.lineTo(o-n,a),r.quadraticCurveTo(o-n,a-n,o,a-n);let h=new si(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.98,bevelSegments:i,curveSegments:i+1});return h.translate(0,0,-(e-2*n)/2),h.computeVertexNormals(),h}var Cu={lite:!1};function Os(s){if(!Cu.lite)return new Ro(s);let t={...s};for(let e of["sheen","sheenRoughness","sheenColor","clearcoat","clearcoatRoughness"])delete t[e];return new Ot(t)}var Rp=new Map;function Ut(s,{rough:t=.42,metal:e=0,emissive:n=0,flat:i=!1}={}){let r=`${s}|${t}|${e}|${n}|${i}`,o=Rp.get(r);return o||(o=new Ot({color:s,roughness:t,metalness:e,flatShading:i,emissive:n?s:0,emissiveIntensity:n}),Rp.set(r,o)),o}function Bs(s,t=.5,e=16777215){let n=s.onBeforeCompile,i=new Ct(e);s.onBeforeCompile=(o,a)=>{n&&n.call(s,o,a),o.uniforms.rimColor={value:i},o.uniforms.rimK={value:t},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor;
uniform float rimK;`).replace("#include <opaque_fragment>",`{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
           float rimA = smoothstep(0.45, 1.0, fr) * rimK;
           outgoingLight += (diffuseColor.rgb * 0.7 + rimColor * 0.3) * rimA; }
        #include <opaque_fragment>`)};let r=s.customProgramCacheKey.bind(s);return s.customProgramCacheKey=()=>r()+"|rim"+t,s}function F(s,t,{cast:e=!0,receive:n=!1}={}){let i=new $t(s,t);return i.castShadow=e,i.receiveShadow=n,i}var gc={red:16731486,blue:4164863,yellow:16763176,green:4181870,purple:10906623,orange:16747051,pink:16743107,teal:2279367},Pu=["red","blue","yellow","green","purple"];function ks(s){return"#"+s.toString(16).padStart(6,"0")}function Cr(s){return new Promise(t=>setTimeout(t,s))}var Lu=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,K_=(s,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${e}.png`,Q_=40075016686e-3;function Iu(s,t,e){let n=256*2**e,i=t*Math.PI/180;return{x:(s+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function t1(s,t){return Q_*Math.cos(s*Math.PI/180)/(256*2**t)}var xc=new Map;function Du(s,t=15e3){if(xc.has(s))return xc.get(s);let e=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous";let r=!1,o=setTimeout(()=>{r||(r=!0,n(null))},t);i.onload=()=>{r||(r=!0,clearTimeout(o),n(i))},i.onerror=()=>{r||(r=!0,clearTimeout(o),n(null))},i.src=s});return xc.set(s,e),e.then(n=>{n||xc.delete(s)}),e}async function Nu(s,t,e){let n=0,i=async()=>{for(;n<s.length;){let r=n++;await s[r](),e&&e()}};await Promise.all(Array.from({length:t},i))}var Yo=class{constructor(t,e,n,i){this.lat=t,this.lon=e,this.z=n,this.N=i;let r=Iu(e,t,n);this.cx=r.x,this.cy=r.y,this.mpp=t1(t,n),this.tx0=Math.floor(r.x/256-i/2+.5),this.ty0=Math.floor(r.y/256-i/2+.5),this.minX=(this.tx0*256-r.x)*this.mpp,this.minZ=(this.ty0*256-r.y)*this.mpp,this.size=i*256*this.mpp}world(t,e){let n=Iu(e,t,this.z);return{x:(n.x-this.cx)*this.mpp,z:(n.y-this.cy)*this.mpp}}};async function Uu(s,t,e){let{N:n,z:i,tx0:r,ty0:o}=s,a=ie(n*256),l=a.getContext("2d"),c=0,h=[];for(let u=0;u<n;u++)for(let f=0;f<n;f++)h.push(async()=>{let d=await Du(Lu(i,r+f,o+u));d?(l.drawImage(d,f*256,u*256),c++):e1(l,f*256,u*256,256,e,r+f,o+u)});return await Nu(h,10,t),s.online=c>n*n*.5,a}function e1(s,t,e,n,i={},r,o){let a=li(7),l=i.base||[92,140,70],c=s.createImageData(n,n);for(let h=0;h<n;h++)for(let u=0;u<n;u++){let f=Vn(a,(r*n+u)/90,(o*n+h)/90,4),d=(h*n+u)*4;c.data[d]=l[0]*(.8+f*.6),c.data[d+1]=l[1]*(.8+f*.6),c.data[d+2]=l[2]*(.8+f*.6),c.data[d+3]=255}s.putImageData(c,t,e)}async function Fu(s,t,e){t=Math.min(15,t);let n=2**(s.z-t),i=s.tx0*256/n,r=s.ty0*256/n,o=s.N*256/n,a=Math.floor(i/256)-1,l=Math.floor(r/256)-1,c=Math.floor((i+o)/256)+1,h=Math.floor((r+o)/256)+1,u=(c-a+1)*256,f=(h-l+1)*256,p=ie(u,f).getContext("2d",{willReadFrequently:!0}),x=0,m=0,g=[];for(let b=l;b<=h;b++)for(let R=a;R<=c;R++)m++,g.push(async()=>{let A=await Du(K_(t,R,b));A?(p.drawImage(A,(R-a)*256,(b-l)*256),x++):(p.fillStyle="rgb(128,0,0)",p.fillRect((R-a)*256,(b-l)*256,256,256))});await Nu(g,6,e);let v;try{v=p.getImageData(0,0,u,f).data}catch{v=null}let M=new Float32Array(u*f);if(v&&x>0)for(let b=0;b<u*f;b++)M[b]=v[b*4]*256+v[b*4+1]+v[b*4+2]/256-32768;let _=!!(v&&x>m*.5),E=s.mpp*n,S=li(s.z*13+5),y=(b,R)=>{if(!_)return 20+Vn(S,b/700,R/700,4)*40;let A=(s.cx+b/s.mpp)/n-a*256,L=(s.cy+R/s.mpp)/n-l*256,D=Math.max(0,Math.min(u-2,Math.floor(A))),B=Math.max(0,Math.min(f-2,Math.floor(L))),P=Math.max(0,Math.min(1,A-D)),k=Math.max(0,Math.min(1,L-B)),W=B*u+D,H=M[W],rt=M[W+1],X=M[W+u],Q=M[W+u+1];return(H*(1-P)+rt*P)*(1-k)+(X*(1-P)+Q*P)*k};return y.real=_,y.mpp=E,y}var vc=null;function yc(s){return vc||(vc=(async()=>{let n=ie(2048),i=n.getContext("2d");i.fillStyle="#1d4f86",i.fillRect(0,0,n.width,n.height);let r=0,o=[];for(let a=0;a<8;a++)for(let l=0;l<8;l++)o.push(async()=>{let c=await Du(Lu(3,l,a),12e3);c&&(i.drawImage(c,l*256,a*256),r++)});return await Nu(o,10,s),r||n1(n),n})(),vc)}function n1(s){let t=s.getContext("2d"),e=li(99),n=t.getImageData(0,0,s.width,s.height);for(let i=0;i<s.height;i+=1)for(let r=0;r<s.width;r+=1){let o=Vn(e,r/180,i/180,5),a=(i*s.width+r)*4;o>.08&&(n.data[a]=70+o*200,n.data[a+1]=120+o*120,n.data[a+2]=60)}t.putImageData(n,0,0)}function Ou(s,t,e=13){let n=Iu(t,s,e);return Lu(e,Math.floor(n.x/256),Math.floor(n.y/256))}function Cp(s,t=256){let n=ie(t).getContext("2d",{willReadFrequently:!0});n.drawImage(s,0,0,t,t);try{return n.getImageData(0,0,t,t).data}catch{return null}}var We=8,jn=256,Bu=19,Pp=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,_c=class{constructor(t,e){this.R=t,this.area=e;let n=2**(Bu-e.z);this.k=n,this.mpp=e.mpp,this.cx=e.cx,this.cy=e.cy;let i=document.createElement("canvas");i.width=i.height=We*jn;let r=i.getContext("2d");r.fillStyle="#6a7a5a",r.fillRect(0,0,i.width,i.height),this.tex=new Fi(i),this.tex.colorSpace=Ge,this.tex.flipY=!1,this.tex.wrapS=this.tex.wrapT=fi,this.tex.anisotropy=Math.min(16,t.capabilities.getMaxAnisotropy()),this.tex.minFilter=Gn,t.initTexture(this.tex),this.slots=Array.from({length:We*We},()=>new st(-1e6,-1e6)),this.want=new Map,this.loading=new Set,this.queue=[];let o=this.cx*n/jn,a=this.cy*n/jn;this.bx=Math.floor(o/8)*8,this.by=Math.floor(a/8)*8,this.ox=o,this.oy=a,this.uniforms={nearMap:{value:this.tex},nearSlots:{value:this.slots},nearOrigin:{value:new st(o-this.bx,a-this.by)},nearScale:{value:1/(this.mpp*jn/n)},nearCenter:{value:new st(0,0)},nearHalf:{value:3.2},nearOn:{value:0}},this.t=0,this.alive=!0,this.uploads=0}tileAt(t,e){let n=this.uniforms.nearScale.value;return{x:this.ox+t*n,y:this.oy+e*n}}update(t,e,n){if(this.t-=t,this.t>0)return;this.t=.2;let i=this.tileAt(e,n),r=Math.floor(i.x),o=Math.floor(i.y),a=r-We/2+(i.x-r<.5?0:1),l=o-We/2+(i.y-o<.5?0:1);this.uniforms.nearCenter.value.set(a+We/2-this.bx,l+We/2-this.by);let c=[];for(let h=0;h<We;h++)for(let u=0;u<We;u++)c.push({x:a+u,y:l+h,d:Math.hypot(a+u+.5-i.x,l+h+.5-i.y)});for(c.sort((h,u)=>h.d-u.d),this.queue=c.filter(h=>!this.has(h.x,h.y)&&!this.loading.has(h.x+","+h.y)),this.x0=a,this.y0=l;this.loading.size<6&&this.queue.length;)this.fetch(this.queue.shift())}has(t,e){let n=this.slots[this.slotIndex(t,e)];return n.x===t-this.bx&&n.y===e-this.by}slotIndex(t,e){return(e%We+We)%We*We+(t%We+We)%We}inWindow(t,e){return t>=this.x0&&t<this.x0+We&&e>=this.y0&&e<this.y0+We}async fetch(t){let e=t.x+","+t.y;if(this.loading.has(e)||this.has(t.x,t.y)){this.queue.length&&this.fetch(this.queue.shift());return}this.loading.add(e);let n=await Ip(Pp(Bu,t.x,t.y)),i=null;if(n&&Lp(n)&&(n=null),!n){let r=await Ip(Pp(Bu-1,t.x>>1,t.y>>1));r&&!Lp(r)&&(n=r,i={sx:(t.x&1)*128,sy:(t.y&1)*128})}if(this.loading.delete(e),!this.alive||!n||!this.inWindow(t.x,t.y)){this.alive&&this.queue.length&&this.fetch(this.queue.shift());return}this.put(t,n,i),this.queue.length&&this.fetch(this.queue.shift())}put(t,e,n){let i=e;if(n||e.width!==jn){let l=document.createElement("canvas");l.width=l.height=jn;let c=l.getContext("2d");n?c.drawImage(e,n.sx,n.sy,128,128,0,0,jn,jn):c.drawImage(e,0,0,jn,jn),i=l}let r=this.slotIndex(t.x,t.y),o=new dn(i);o.flipY=!1;let a=new st((t.x%We+We)%We*jn,(t.y%We+We)%We*jn);try{this.R.copyTextureToTexture(o,this.tex,null,a),this.slots[r].set(t.x-this.bx,t.y-this.by),this.uniforms.nearOn.value=1,this.uploads++}catch{}}dispose(){this.alive=!1,this.tex.dispose()}},Dp=`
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
`,zs=new Map;function Ip(s){if(zs.has(s))return zs.get(s);let t=new Promise(e=>{let n=new Image;n.crossOrigin="anonymous";let i=setTimeout(()=>e(null),12e3);n.onload=()=>{clearTimeout(i),e(n)},n.onerror=()=>{clearTimeout(i),e(null)},n.src=s});return zs.set(s,t),zs.size>400&&zs.delete(zs.keys().next().value),t.then(e=>{e||zs.delete(s)}),t}var $o=null;function Lp(s){try{$o||($o=document.createElement("canvas"),$o.width=$o.height=8);let t=$o.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0,8,8);let e=t.getImageData(0,0,8,8).data,n=255,i=0;for(let r=0;r<e.length;r+=4){let o=(e[r]+e[r+1]+e[r+2])/3;n=Math.min(n,o),i=Math.max(i,o)}return i-n<10}catch{return!1}}var jo=class{constructor(t,e,n){this.area=t,this.seg=n,this.n=n+1,this.h=new Float32Array(this.n*this.n),this.step=t.size/n;for(let i=0;i<this.n;i++)for(let r=0;r<this.n;r++)this.h[i*this.n+r]=e(t.minX+r*this.step,t.minZ+i*this.step);this.raw=e}inside(t,e){let n=this.area;return t>=n.minX&&e>=n.minZ&&t<=n.minX+n.size&&e<=n.minZ+n.size}heightAt(t,e){let n=this.area,i=(t-n.minX)/this.step,r=(e-n.minZ)/this.step;if(i<0||r<0||i>=this.seg||r>=this.seg)return this.raw(t,e);let o=Math.floor(i),a=Math.floor(r),l=i-o,c=r-a,h=this.n,u=a*h+o;return(this.h[u]*(1-l)+this.h[u+1]*l)*(1-c)+(this.h[u+h]*(1-l)+this.h[u+h+1]*l)*c}carve(t,e){let i=new Map,r=(h,u)=>h*73856093^u*19349663;for(let h of t)for(let u=0;u<h.n;u++){let f=r(Math.floor(h.x[u]/24),Math.floor(h.z[u]/24)),d=i.get(f);d||i.set(f,d=[]),d.push(h.x[u],h.z[u],h.y[u])}let o=this.area,a=this.n,l=6.5,c=34;for(let h=0;h<a;h++)for(let u=0;u<a;u++){let f=o.minX+u*this.step,d=o.minZ+h*this.step,p=Math.floor(f/24),x=Math.floor(d/24),m=1e9,g=0;for(let _=-2;_<=2;_++)for(let E=-2;E<=2;E++){let S=i.get(r(p+E,x+_));if(S)for(let y=0;y<S.length;y+=3){let b=(S[y]-f)**2+(S[y+1]-d)**2;b<m&&(m=b,g=S[y+2])}}let v=h*a+u,M=this.h[v];if(m<c*c){let _=Math.sqrt(m),E=g-1.4,S=ai(c,l,_);M>E||E-M<7?M=M+(E-M)*S:M=M+(E-M)*S*.15}for(let _ of e){let E=Math.hypot(f-_.x,d-_.z);if(E<_.r+30){let S=ai(_.r+30,_.r,E);M=M+(_.y-M)*S}}this.h[v]=M}}mesh(t,{skirt:e=0,yOffset:n=0}={}){let i=this.area,r=this.n,o=new nn(i.size,i.size,this.seg,this.seg);o.rotateX(-Math.PI/2),o.translate(i.minX+i.size/2,0,i.minZ+i.size/2);let a=o.attributes.position;for(let c=0;c<r;c++)for(let h=0;h<r;h++){let u=this.h[c*r+h]+n;e&&(h===0||c===0||h===r-1||c===r-1)&&(u-=e),a.setY(c*r+h,u)}o.computeVertexNormals();let l=new $t(o,t);return l.receiveShadow=!0,l}},Mc=null;function i1(){if(Mc)return Mc;let s=ie(256),t=s.getContext("2d"),e=t.createImageData(256,256),n=li(17);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let o=.5+.5*(Vn(n,r/18,i/18,3)*.6+Vn(n,r/5+40,i/5,2)*.4),a=(i*256+r)*4;e.data[a]=e.data[a+1]=e.data[a+2]=Math.max(0,Math.min(255,o*255)),e.data[a+3]=255}return t.putImageData(e,0,0),Mc=le(s,{repeat:!0,srgb:!1}),Mc}var Zo=null;function s1(){if(Zo)return Zo;let s=ie(256),t=s.getContext("2d"),e=t.createImageData(256,256),n=li(29),i=12345,r=()=>(i=i*1103515245+12345>>>0)/4294967296;for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=.5+.35*Vn(n,a/9,o/9,3)+(r()-.5)*.35,c=(o*256+a)*4;e.data[c]=e.data[c+1]=e.data[c+2]=Math.max(0,Math.min(255,l*255)),e.data[c+3]=255}return t.putImageData(e,0,0),Zo=le(s,{repeat:!0,srgb:!1,aniso:8}),Zo.minFilter=Gn,Zo}function ku(s,{snow:t=!1,sat:e=1.12,night:n=!1,near:i=null,paint:r=!1}={}){let o=new vi({map:s}),a=i1();return o.customProgramCacheKey=()=>(i?"ground-near":"ground")+(r?"-paint":""),o.onBeforeCompile=l=>{i&&Object.assign(l.uniforms,i.uniforms),l.uniforms.detailMap={value:a},l.uniforms.grainMap={value:s1()},l.uniforms.uPaint={value:r?1:0},l.uniforms.uSat={value:e},l.uniforms.uSnow={value:t?1:0},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed,1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;
uniform sampler2D detailMap;
uniform sampler2D grainMap;
uniform float uPaint;
uniform float uSat;
uniform float uSnow;`+(i?Dp:"")).replace("#include <map_fragment>",`float gLum = 0.0;
        #include <map_fragment>
        ${i?"{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }":""}
        if (uPaint > 0.5) {
          /* The painted ground. The photo only says WHAT is where (grass,
             trees, road, roofs, dirt, water); the colour and the detail are
             drawn here, at world scale, so they stay sharp at any distance.
             From high up (satellite view) the real photo comes back. */
          float hUp = cameraPosition.y - vWp.y;
          float paintK = 1.0 - smoothstep(110.0, 175.0, hUp);
          if (paintK > 0.001) {
            vec3 ph = sqrt(max(diffuseColor.rgb, 0.0)); /* perceptual */
            float L = dot(ph, vec3(0.299, 0.587, 0.114));
            float mx = max(ph.r, max(ph.g, ph.b)), mn = min(ph.r, min(ph.g, ph.b));
            float S = (mx - mn) / (mx + 0.02);
            float veg = smoothstep(-0.035, 0.015, ph.g - ph.r) * smoothstep(-0.05, 0.0, ph.g - ph.b);
            float wet = smoothstep(0.02, 0.07, ph.b - max(ph.r, ph.g)) * (1.0 - smoothstep(0.35, 0.55, L));
            float grey = (1.0 - smoothstep(0.05, 0.12, S)) * (1.0 - veg);
            float soil = max(0.0, 1.0 - veg - wet - grey);
            float n1 = texture2D(detailMap, vWp.xz / 13.0).r;
            float n2 = texture2D(detailMap, vWp.xz / 3.7 + 0.31).r;
            float gr = texture2D(grainMap, vWp.xz / 2.2).r;
            float gr2 = texture2D(grainMap, vWp.xz / 0.7 + 0.5).r;
            float shade = clamp((L - 0.12) / 0.45, 0.0, 1.0); /* tree crowns and shadows stay darker */
            /* lawns and meadows: two greens, mottled, with crisp blades */
            vec3 grass = mix(vec3(0.20, 0.40, 0.10), vec3(0.38, 0.56, 0.16), n1 * 0.7 + n2 * 0.3);
            grass = mix(vec3(0.07, 0.19, 0.05), grass, 0.4 + 0.7 * shade);
            grass *= 0.86 + 0.28 * gr * (0.6 + 0.4 * gr2);
            /* fields and dirt: keep the photo's hue, made warmer and cleaner */
            vec3 dirtHue = normalize(ph + 0.05) * length(vec3(0.62, 0.50, 0.34));
            vec3 dirt = mix(vec3(0.58, 0.48, 0.32), dirtHue, 0.6) * (0.6 + 0.5 * shade);
            dirt *= 0.9 + 0.2 * gr + 0.08 * (n2 - 0.5);
            /* roads, paths and roofs: clean, light pavement or darker slate */
            vec3 pave = mix(vec3(0.36, 0.37, 0.40), vec3(0.66, 0.65, 0.62), smoothstep(0.25, 0.65, L));
            pave *= 0.94 + 0.1 * gr2;
            vec3 water = mix(vec3(0.06, 0.32, 0.55), vec3(0.18, 0.55, 0.72), n1);
            vec3 painted = grass * veg + dirt * soil + pave * grey + water * wet;
            painted /= max(veg + soil + grey + wet, 0.001);
            diffuseColor.rgb = mix(diffuseColor.rgb, painted * painted, paintK);
          }
        }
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
        }`)},o}function Np(s,t,e,n,i){let r=new nn(t,t,1,1);r.rotateX(-Math.PI/2);let o=new De({transparent:!0,depthWrite:!1,fog:!0,uniforms:Er.merge([Rt.fog,{uTime:{value:0},uSun:{value:i.clone()},uDeep:{value:new Ct(744847)},uShallow:{value:new Ct(4182228)}}]),vertexShader:`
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
        vec3 col = mix(uShallow, uDeep, 0.5 + 0.5 * fres) + vec3(1.0, 0.95, 0.8) * spec;
        float a = 0.38 + 0.4 * fres + spec;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.92));
        #include <fog_fragment>
      }`}),a=new $t(r,o);return a.position.set(e,s,n),a.renderOrder=2,a}var ls=2,gn=5.4,Pr=[gn,0,-gn],r1=3,Jo=class{constructor(t,e,n){this.closed=n,this.n=t.length,this.x=Float32Array.from(t),this.z=Float32Array.from(e),this.y=new Float32Array(this.n),this.tx=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.L=n?this.n*ls:(this.n-1)*ls;for(let i=0;i<this.n;i++){let r=this.idx(i-1),o=this.idx(i+1),a=this.x[o]-this.x[r],l=this.z[o]-this.z[r],c=Math.hypot(a,l)||1;this.tx[i]=a/c,this.tz[i]=l/c}}idx(t){return this.closed?(t%this.n+this.n)%this.n:Math.max(0,Math.min(this.n-1,t))}wrap(t){return this.closed?(t%this.L+this.L)%this.L:Math.max(0,Math.min(this.L,t))}at(t,e={}){t=this.wrap(t);let n=t/ls,i=Math.floor(n),r=n-i,o=this.idx(i),a=this.idx(i+1);e.x=this.x[o]+(this.x[a]-this.x[o])*r,e.y=this.y[o]+(this.y[a]-this.y[o])*r,e.z=this.z[o]+(this.z[a]-this.z[o])*r;let l=this.tx[o]+(this.tx[a]-this.tx[o])*r,c=this.tz[o]+(this.tz[a]-this.tz[o])*r,h=Math.hypot(l,c)||1;return e.tx=l/h,e.tz=c/h,e.grade=(this.y[a]-this.y[o])/ls,e}curvature(t,e=30){let n=this.at(t-e),i=this.at(t+e),r=Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz);return Math.abs(r)/(2*e)}turn(t,e=25){let n=this.at(t-e),i=this.at(t+e);return Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz)/(2*e)}};function Up(s,t){let e=[],n=[],i=[],r=0,o=t?s.length:s.length-1;for(let u=0;u<o;u++){let f=s[u],d=s[(u+1)%s.length],p=Math.hypot(d.x-f.x,d.z-f.z);i.push(p),r+=p}let a=t?Math.round(r/ls):Math.round(r/ls)+1,l=t?r/a:r/(a-1),c=0,h=0;for(let u=0;u<a;u++){let f=u*l;for(;c<i.length-1&&h+i[c]<f;)h+=i[c],c++;let d=s[c],p=s[(c+1)%s.length],x=i[c]?(f-h)/i[c]:0;e.push(d.x+(p.x-d.x)*x),n.push(d.z+(p.z-d.z)*x)}return{xs:e,zs:n}}function zu(s,t,e){let n=s.length,i=Math.ceil(t*2.5),r=[],o=0;for(let l=-i;l<=i;l++){let c=Math.exp(-(l*l)/(2*t*t));r.push(c),o+=c}let a=new Float32Array(n);for(let l=0;l<n;l++){let c=0,h=0;for(let u=-i;u<=i;u++){let f=l+u;if(e)f=(f%n+n)%n;else if(f<0||f>=n)continue;c+=s[f]*r[u+i],h+=r[u+i]}a[l]=c/h}return a}function Fp(s,t,e){let n=s.length,i=t*ls;for(let r=0;r<3;r++){for(let o=1;o<n+(e?n:0);o++){let a=(o-1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}for(let o=n-2+(e?n:0);o>=0;o--){let a=(o+1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}}}function Op(s,t,e,n){let i=s.loop,r=Ee(i.seed),o=r()*6.28,a=r()*6.28,l=r()*6.28,c=i.rot*Math.PI/180,h=[],u=18;for(let v=0;v<u;v++){let M=v/u*Math.PI*2,_=1+i.wob*(.55*Math.sin(2*M+o)+.3*Math.sin(3*M+a)+.15*Math.sin(5*M+l)),E=Math.cos(M)*i.rx*_,S=Math.sin(M)*i.rz*_,y=E*Math.cos(c)-S*Math.sin(c),b=E*Math.sin(c)+S*Math.cos(c);h.push(new I(i.dx+y,0,i.dz-b))}if(n){let M=1;for(let _ of h){let E=_.x-i.dx,S=_.z-i.dz,y=(b,R,A,L)=>R>0?(L-b)/R:R<0?(A-b)/R:1/0;M=Math.min(M,y(i.dx,E,n.minX+320,n.minX+n.size-320),y(i.dz,S,n.minZ+320,n.minZ+n.size-320))}if(M<1)for(let _ of h)_.x=i.dx+(_.x-i.dx)*M,_.z=i.dz+(_.z-i.dz)*M}let f=new xr(h,!0,"centripetal",.5),d=f.getSpacedPoints(Math.round(f.getLength()/1));d.pop();let{xs:p,zs:x}=Up(d,!0),m=new Jo(p,x,!0);o1(m,t,e,!0);let g=[];for(let v of s.branches||[]){let M=m.L*v.at,_=m.L*(v.at+v.len),E=[],S={};for(let L=M;L<=_;L+=1){let D=(L-M)/(_-M),B=ai(0,.28,D)*ai(1,.72,D);m.at(L,S);let P=v.side*v.width*B;E.push({x:S.x-S.tz*P,z:S.z+S.tx*P})}let y=Up(E,!1),b=new Jo(y.xs,y.zs,!1),R=new Float32Array(b.n);for(let L=0;L<b.n;L++)R[L]=t(b.x[L],b.z[L]);let A=zu(R,18,!1);for(let L=0;L<b.n;L++){let D=L/(b.n-1),B=ai(0,.28,D)*ai(1,.72,D),P=m.at(M+D*(_-M)).y,k=A[L];e!==null&&(k=Math.max(k,e+3.5)),b.y[L]=P+(k-P)*B}Fp(b.y,.06,!1),b.y[0]=m.at(M).y,b.y[b.n-1]=m.at(_).y,g.push({path:b,sA:M,sB:_,kind:v.kind,side:v.side,choice:0})}return{main:m,branches:g}}function o1(s,t,e,n){let i=new Float32Array(s.n);for(let a=0;a<s.n;a++)i[a]=t(s.x[a],s.z[a]);let r=zu(i,26,n);for(let a=0;a<s.n;a++){let l=r[a]+.4;e!==null&&(l=Math.max(l,e+3.5)),s.y[a]=l}Fp(s.y,.05,n);let o=zu(s.y,6,n);s.y.set(o)}function a1(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#8b8378",t.fillRect(0,0,256,256);let e=Ee(5);for(let n=0;n<2600;n++){let i=90+e()*110;t.fillStyle=`rgb(${i},${i*.95},${i*.88})`,t.beginPath(),t.arc(e()*256,e()*256,1+e()*3,0,7),t.fill()}return le(s,{repeat:!0})}function l1(){let s=ie(64,256),t=s.getContext("2d");t.fillStyle="#7a4a2a",t.fillRect(0,0,64,256);let e=li(3);for(let n=0;n<256;n++)for(let i=0;i<64;i+=2){let r=Vn(e,i/30,n/4,3);t.fillStyle=`rgba(40,20,8,${.25+r*.4})`,t.fillRect(i,n,2,1)}return le(s,{repeat:!0})}function bc(s,t,e,n,{vScale:i=.25,closedLoop:r=!1}={}){let o=[],a=[],l=[],c=t.length,h={},u=[];for(let p=e;p<=n;p++)u.push(p);r&&u.push(e);let f=[0];for(let p=1;p<c;p++){let x=t[p][0]-t[p-1][0],m=t[p][1]-t[p-1][1];f.push(f[p-1]+Math.hypot(x,m))}u.forEach((p,x)=>{let m=s.idx(p),g=s.x[m],v=s.y[m],M=s.z[m],_=-s.tz[m],E=s.tx[m];for(let S=0;S<c;S++){let[y,b]=t[S];o.push(g+_*y,v+b,M+E*y),a.push(f[S]/f[c-1],x*ls*i)}});for(let p=0;p<u.length-1;p++)for(let x=0;x<c-1;x++){let m=p*c+x,g=m+1,v=m+c,M=v+1;l.push(m,g,v,g,M,v)}let d=new ye;return d.setAttribute("position",new oe(o,3)),d.setAttribute("uv",new oe(a,2)),d.setIndex(l),d.computeVertexNormals(),d}var Sc=null;function c1(){return Sc||(Sc={ballast:new Ot({map:a1(),roughness:1}),rail:new Ot({color:13225686,metalness:.85,roughness:.28}),railSide:new Ot({color:7035468,metalness:.4,roughness:.6}),sleeper:new Ot({map:l1(),roughness:.85}),pier:new Ot({color:14206888,roughness:.9}),girder:new Ot({color:13780283,roughness:.5,metalness:.3}),rainbow:null},Sc)}function Bp(s,t,e={}){let n=c1(),i=e.lanes||[0],r=Math.max(...i.map(Math.abs)),o=new wt,a=s.closed,l=s.n-1,c=new $t(bc(s,[[-4.2-r,-1.6],[-2.9-r,0],[2.9+r,0],[4.2+r,-1.6]],0,l,{closedLoop:a,vScale:.12}),n.ballast);c.receiveShadow=!0,o.add(c);for(let y of i)for(let b of[-1,1]){let R=y+b*r1/2,A=new $t(bc(s,[[R-.2,.3],[R-.2,.75],[R+.2,.75],[R+.2,.3]],0,l,{closedLoop:a}),n.rail);A.castShadow=!0,o.add(A)}let h=Math.floor(s.L/1.8),u=h*i.length,f=new Rn(new Fe(4.8,.36,.9),n.sleeper,u),d=new fe,p=new He,x=new hn,m=new I,g=new I(1,1,1),v={};for(let y=0;y<u;y++){s.at(y%h*1.8+.9,v);let b=i[Math.floor(y/h)];x.set(0,Math.atan2(v.tx,v.tz),0),p.setFromEuler(x),m.set(v.x+v.tz*b,v.y+.14,v.z-v.tx*b),d.compose(m,p,g),f.setMatrixAt(y,d)}f.receiveShadow=!0,o.add(f);let M=new Float32Array(s.n);for(let y=0;y<s.n;y++)M[y]=s.y[y]-t(s.x[y],s.z[y]);let _=[],E=-1;for(let y=0;y<=s.n;y++){let b=y<s.n&&M[y]>2.2;b&&E<0&&(E=y),!b&&E>=0&&(y-E>3&&_.push([Math.max(0,E-3),Math.min(s.n-1,y+2)]),E=-1)}let S=[];for(let[y,b]of _){let R=new $t(bc(s,[[-4.4-r,-1.4],[-4.4-r,-3.2],[4.4+r,-3.2],[4.4+r,-1.4]],y,b),n.girder);R.castShadow=!0,R.receiveShadow=!0,o.add(R);for(let A of[-1,1]){let L=new $t(bc(s,[[A*(4.3+r),1.6],[A*(4.3+r),2],[A*(4+r),2]],y,b),n.girder);o.add(L)}for(let A=y;A<=b;A+=8)M[A]>3&&S.push(A)}if(S.length){let y=new At(1.6,2.2,1,10);y.translate(0,-.5,0);let b=new Rn(y,n.pier,S.length*2),R=0;for(let A of S)for(let L of[-1,1]){let D=s.x[A]-s.tz[A]*L*(2.6+r),B=s.z[A]+s.tx[A]*L*(2.6+r),P=s.y[A]-3.1,k=Math.max(1,P-t(D,B)+3);d.compose(m.set(D,P,B),p.identity(),new I(1,k,1)),b.setMatrixAt(R++,d)}b.castShadow=!0,b.receiveShadow=!0,o.add(b)}return s.bridgeGap=M,o}function kp(s,t){let e=[],n=[];for(let r=0;r<s.n;r++)e.push(s.x[r]+s.tz[r]*t),n.push(s.z[r]-s.tx[r]*t);let i=new Jo(e,n,s.closed);return i.y.set(s.y),i}var Hu=new fe,zp=new fe;function Gu(s,t,e=0){if(!(!s||e>3)){if(s.isObject3D){t.add(s);return}if(Array.isArray(s)){for(let n of s)Gu(n,t,e+1);return}if(typeof s=="object"&&s.constructor===Object)for(let n in s)Gu(s[n],t,e+1)}}function h1(s){return s.isMesh&&s.children.length===0&&!s.isInstancedMesh&&!s.isSkinnedMesh&&!Array.isArray(s.material)&&s.visible&&s.geometry&&s.geometry.attributes.position&&!s.userData.noBake}function Un(s,t=[],e=.45){let n=new Set(t.filter(Boolean));s.traverse(a=>{for(let l in a.userData)Gu(a.userData[l],n);(a.userData.rig||a.userData.spin||a.userData.flop||a.userData.dyn)&&n.add(a)}),n.add(s);let i=new Map;s.updateMatrixWorld(!0),s.traverse(a=>{if(a===s||n.has(a)||!h1(a))return;let l=a.parent;for(;l&&!n.has(l);)l=l.parent;l&&(i.has(l)||i.set(l,[]),i.get(l).push(a))});let r=0;for(let[a,l]of i){let c=new Map;for(let h of l){let u=h.material.uuid+"|"+(h.castShadow?1:0)+"|"+(h.receiveShadow?1:0)+"|"+h.renderOrder;c.has(u)||c.set(u,[]),c.get(u).push(h)}zp.copy(a.matrixWorld).invert();for(let h of c.values()){if(h.length<2)continue;let u=h.map(d=>{Hu.multiplyMatrices(zp,d.matrixWorld);let p=d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone();for(let x of Object.keys(p.attributes))x!=="position"&&x!=="normal"&&x!=="uv"&&p.deleteAttribute(x);return p.attributes.normal||p.computeVertexNormals(),p.applyMatrix4(Hu),Hu.determinant()<0&&f1(p),p}),f=new $t(p1(u),h[0].material);f.castShadow=h[0].castShadow,f.receiveShadow=h[0].receiveShadow,f.renderOrder=h[0].renderOrder,f.userData.baked=!0,a.add(f);for(let d of h)d.parent.remove(d),r++;u.forEach(d=>d.dispose())}}s.updateMatrixWorld(!0);let o=new I;return s.traverse(a=>{if(!a.isMesh||!a.castShadow||!a.geometry)return;a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),a.matrixWorld.decompose(u1,d1,o),a.geometry.boundingSphere.radius*Math.max(o.x,o.y,o.z)<e&&(a.castShadow=!1)}),r}var u1=new I,d1=new He;function f1(s){for(let t of["position","normal","uv"]){let e=s.attributes[t];if(!e)continue;let n=e.itemSize,i=e.array;for(let r=0;r+3*n<=i.length;r+=3*n)for(let o=0;o<n;o++){let a=i[r+n+o];i[r+n+o]=i[r+2*n+o],i[r+2*n+o]=a}}}function p1(s){let t=0;for(let a of s)t+=a.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*2),r=0;for(let a of s){let l=a.attributes.position.count;e.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),a.attributes.uv&&i.set(a.attributes.uv.array,r*2),r+=l}let o=new ye;return o.setAttribute("position",new Te(e,3)),o.setAttribute("normal",new Te(n,3)),o.setAttribute("uv",new Te(i,2)),o.computeBoundingSphere(),o}function m1(s,t,e){let n=new As(s,t),i=n.attributes.position,r=new I;for(let o=0;o<i.count;o++){r.fromBufferAttribute(i,o);let a=r.clone().normalize(),l=1+.13*Math.sin(a.x*5.1+e)*Math.sin(a.y*4.3+e*1.7)*Math.sin(a.z*4.7+e*.6)+.06*Math.sin(a.x*11+a.z*9+e);r.multiplyScalar(l),r.y<-s*.35&&(r.y=-s*.35+(r.y+s*.35)*.4),i.setXYZ(o,r.x,r.y,r.z)}return n.computeVertexNormals(),n}function Ko(s,t,e,n=.5,i=1.12,r=1){let o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){let c=Math.min(1,Math.max(0,(o.getY(l)-t)/(e-t))),h=.94+.12*Math.abs(Math.sin(l*12.9898+r*78.233)*43758.5453%1),u=(n+(i-n)*Math.pow(c,.8))*h;a.push(u,u,u)}return s.setAttribute("color",new oe(a,3)),s}function g1(s){let t=new Ot({color:6044966,roughness:.95}),e=r=>Bs(new Ot({color:r,roughness:.9,vertexColors:!0}),.3,15269808),n=[],i=(r,o,a,l,c,h)=>{r.translate(a,l,c),n.push({geo:r,mat:o,tint:h})};if(s==="round"||s==="blossom"){let r=new At(.38,.7,6.4,8);r.translate(0,3.2,0);let o=new At(.18,.3,2.6,6);o.rotateZ(.8),o.translate(.9,5.6,0);let a=new At(.16,.28,2.4,6);a.rotateZ(-.75),a.rotateY(.6),a.translate(-.8,5.4,.4),i(Ko(cs([r,o,a]),0,7,.75,1.05),t,0,0,0),t.vertexColors=!0;let l=e(16777215),c=[[0,1.2,0,3.3],[1.9,.1,.8,2.4],[-1.8,0,-.5,2.5],[.4,-.3,-1.9,2.3],[-.6,.2,1.9,2.2],[.7,2.6,.3,2.1],[-1,2.2,-.6,1.8]].map(([u,f,d,p],x)=>{let m=m1(p,3,x*2.3+1);return m.translate(u,f,d),m}),h=cs(c);Ko(h,-2.2,4.8,.42,1.15,3),i(h,l,0,7.8,0,!0)}else if(s==="pine"||s==="snowpine"){i(new At(.4,.6,4,6),t,0,2,0);let r=e(16777215),o=[];if([[3.4,5,4.6],[2.7,4.4,7],[1.9,3.6,9.2]].forEach(([a,l,c])=>{let h=new Le(a,l,9);h.translate(0,c,0),o.push(h)}),i(Ko(cs(o),2,11,.45,1.1),r,0,0,0,!0),s==="snowpine"){let a=[];[[2,2.2,6.5],[1.5,2,8.6],[1,1.8,10.5]].forEach(([l,c,h])=>{let u=new Le(l,c,9);u.translate(0,h,0),a.push(u)}),i(cs(a),new Ot({color:16054527,roughness:.7}),0,0,0)}}else if(s==="palm"){let r=[];for(let l=0;l<6;l++){let c=new At(.42-l*.03,.5-l*.03,1.8,7);c.rotateZ(.06*l),c.translate(l*l*.05,.9+l*1.75,0),r.push(c)}i(cs(r),new Ot({color:10254930,roughness:.9}),0,0,0);let o=[];for(let l=0;l<8;l++){let c=new nn(1.6,6.5,1,6),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getY(u)+3.25;h.setZ(u,-.05*f*f),h.setY(u,f),h.setX(u,h.getX(u)*(1-f/8))}c.rotateX(-1.2),c.rotateY(l/8*Math.PI*2),c.translate(1.25,10.7,0),o.push(c)}let a=e(16777215);a.side=Oe,i(Ko(cs(o),8,12,.55,1.1),a,0,0,0,!0)}else if(s==="cactus"){let r=e(16777215),o=new mn(.8,6,4,10);o.translate(0,3.8,0);let a=new mn(.5,2.4,4,8);a.translate(1.5,4.8,0);let l=new At(.5,.5,1.2,8);l.rotateZ(Math.PI/2),l.translate(1,3.6,0);let c=new mn(.45,1.8,4,8);c.translate(-1.4,4,0);let h=new At(.45,.45,1,8);h.rotateZ(Math.PI/2),h.translate(-.9,3,0),i(Ko(cs([o,a,l,c,h]),0,8,.6,1.08),r,0,0,0,!0)}return n}function cs(s){let t=0,e=0,n=s.map(d=>d.index?d:d.toNonIndexed()),i=s.some(d=>!d.index),r=i?s.map(d=>d.index?d.toNonIndexed():d):n;for(let d of r)t+=d.attributes.position.count,i||(e+=d.index.count);let o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t*2),c=i?null:new Uint32Array(e),h=0,u=0;for(let d of r){let p=d.attributes.position.count;if(o.set(d.attributes.position.array,h*3),d.attributes.normal&&a.set(d.attributes.normal.array,h*3),d.attributes.uv&&l.set(d.attributes.uv.array,h*2),c){let x=d.index.array;for(let m=0;m<x.length;m++)c[u+m]=x[m]+h;u+=x.length}h+=p}let f=new ye;return f.setAttribute("position",new Te(o,3)),f.setAttribute("normal",new Te(a,3)),f.setAttribute("uv",new Te(l,2)),c&&f.setIndex(new Te(c,1)),f}var Hp={round:[4165434,3111476,5676092,3900482,6987840,4947758],rounddark:[3042100,3964218,2776622,4885052],blossom:[16758741,16763104,16752327,16773366,16755408],pine:[3107653,2382138,3833168],snowpine:[3104586,2773569],palm:[5221948,6537290,4037167],cactus:[5216842,5941330,4622912]};function Gp(s,t){let{kind:e,count:n,grid:i,area:r,heightAt:o,nearTrack:a,waterY:l,seed:c=1,dark:h=!1,avoid:u=[]}=t,f=Ee(c),d=[],p=n*30;for(let b=0;b<p&&d.length<n;b++){let R=f(),A=f(),L=r.minX+R*r.size,D=r.minZ+A*r.size,B=.25;if(i){let k=Math.floor(R*256),H=(Math.floor(A*256)*256+k)*4,rt=i[H],X=i[H+1],Q=i[H+2],Z=(rt+X+Q)/765;e==="cactus"?B=Z>.25&&Z<.75?.25:0:e==="palm"?B=X>rt*.95&&X>Q?.55:.05:B=X>=rt*.98&&X>Q*1.02&&Z<.45?.95:Z<.3?.15:.02}if(f()>B||a(L,D)<16||u.some(k=>Math.hypot(k.x-L,k.z-D)<k.r))continue;let P=o(L,D);l!==null&&P<l+1||d.push([L,P,D])}let x=g1(e),m=Hp[e==="round"&&h?"rounddark":e]||Hp.round,g=new wt,v=new fe,M=new He,_=new I,E=new I,S=new hn,y=new Ct;for(let b of x){let R=new Rn(b.geo,b.mat,d.length),A=Ee(c+7);d.forEach(([L,D,B],P)=>{let k=1.2+A()*.9;S.set((A()-.5)*.08,A()*6.28,(A()-.5)*.08),M.setFromEuler(S),v.compose(E.set(L,D-.3,B),M,_.set(k,k*(.85+A()*.3),k)),R.setMatrixAt(P,v),b.tint&&R.setColorAt(P,y.setHex(m[Math.floor(A()*m.length)]).offsetHSL(0,0,(A()-.5)*.06))}),R.castShadow=!0,R.receiveShadow=!0,g.add(R)}return s.add(g),{group:g,spots:d}}function Vp(s,t){let e=ie(512),n=e.getContext("2d");n.fillStyle="#d9b77c",n.fillRect(0,0,512,512);let i=Ee(4);for(let l=0;l<512;l+=8){n.fillStyle=`rgba(120,85,40,${.25+i()*.15})`,n.fillRect(0,l,512,2);for(let c=0;c<512;c+=14+i()*20)n.fillStyle=`rgba(90,60,30,${.15+i()*.2})`,n.fillRect(c,l,2,8)}let r=le(e);r.wrapS=r.wrapT=fi,r.repeat.set(3,6);let o=new Le(s/Math.SQRT2,t,4,1);o.rotateY(Math.PI/4),o.translate(0,t/2,0);let a=new $t(o,new Ot({map:r,roughness:.95,flatShading:!0}));return a.castShadow=!0,a.receiveShadow=!0,a}function x1(s,t){let e=ie(256),n=e.getContext("2d");return n.fillStyle="#ffffff",n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle=ks(s),n.beginPath(),n.arc(128,128,108,0,7),n.fill(),n.font='130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,138),le(e)}function Wp(s,t){let e=gc[s],n=new wt,i=Ut(15656148,{rough:.85}),r=F(se(8,2.6,46,.3),i,{receive:!0});r.position.set(7.6,0,0),n.add(r);let o=F(se(.8,.12,46,.05),Ut(16765503,{rough:.6}),{cast:!1});o.position.set(4.2,1.32,0),n.add(o);let a=Ut(e,{rough:.45}),l=Ut(16777215,{rough:.5});for(let S of[-10,-3.4,3.4,10])for(let y of[6,10.4]){let b=F(new At(.22,.22,6.2,8),l);b.position.set(y,4.3,S),n.add(b)}let c=F(se(7.6,.5,24,.2),a);c.position.set(8.2,7.6,0),c.rotation.z=-.08,n.add(c);for(let S=0;S<12;S++){let y=F(new ve(.55,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),S%2?l:a,{cast:!1});y.position.set(4.45,7.55,-11+S*2),y.scale.set(.3,.7,1.8),n.add(y)}let h=new wt,u=F(se(9,7,14,.3),Ut(16774108,{rough:.8}));u.position.y=3.5,h.add(u);let f=new $n;f.moveTo(-5.4,0),f.lineTo(5.4,0),f.lineTo(0,4.2),f.closePath();let d=new si(f,{depth:15.4,bevelEnabled:!1});d.translate(0,0,-7.7);let p=F(d,a);p.position.y=7,h.add(p);for(let S of[-3.6,3.6]){let y=F(se(.3,2.2,2.2,.1),Ut(10475775,{rough:.1,metal:.2}),{cast:!1});y.position.set(-4.55,4.2,S),h.add(y)}let x=F(se(.3,4,2.6,.12),Ut(9067068),{cast:!1});x.position.set(-4.55,2,0),h.add(x);let m=F(se(1.2,3,1.2,.1),Ut(12605502));m.position.set(2.2,10,4),h.add(m),h.position.set(17.5,0,8),n.add(h);let g=new $t(new Ln(2.6,32),new Ot({map:x1(e,t),roughness:.4,side:Oe}));g.position.set(8.2,10.6,0),g.rotation.y=Math.PI/2,n.add(g);let v=F(new At(.2,.2,3,8),l);v.position.set(8.2,8.6,0),n.add(v);let M=Ee(s.length);for(let S=0;S<26;S++){let y=F(new ve(.4,8,6),Ut([16740241,16765503,16777215,10906623,16747051][S%5],{rough:.7}),{cast:!1});y.position.set(11.2+M()*.6,1.6+M()*.3,-21+S*1.65),n.add(y)}for(let S of[-18,18]){let y=F(new At(.15,.2,5,8),Ut(2829622));y.position.set(5.5,3.8,S),n.add(y);let b=F(new ve(.5,12,8),new Ot({color:16773552,emissive:16769162,emissiveIntensity:1.5}),{cast:!1});b.position.set(5.5,6.5,S),n.add(b)}let _=new bn({color:e,transparent:!0,opacity:.85,depthWrite:!1}),E=new $t(new je(4.2,.35,8,40),_);return E.position.set(0,5,0),E.userData.mat=_,n.add(E),n.userData.ring=E,n.userData.color=e,Un(n),n}var Ec=class{constructor(t,e){this.max=e;let n=[],i=40;for(let d=0;d<=i;d++){let p=d/i,x=.95*Math.pow(Math.sin(p*Math.PI/2),.65)*(p>.9?1-Math.pow((p-.9)*10,2)*.35:1);n.push(new st(Math.max(.03,x),-1.7+p*3.2))}n.push(new st(.001,1.52));let r=new To(n,24);{let d=r.attributes.position,p=[],x=new Ct;for(let m=0;m<d.count;m++){let g=d.getY(m),v=(g+1.7)/3.2,M=Math.max(0,1-Math.abs((g+1.7)*1.25%1-.5)*9);x.setRGB(.95,.22+.1*v,.01).multiplyScalar(1-.45*M*(v<.92?1:0)),p.push(x.r,x.g,x.b)}r.setAttribute("color",new oe(p,3)),r.computeVertexNormals()}let o=[];for(let d=0;d<3;d++){let p=d/3*Math.PI*2,x=.42,m=new At(.11,.15,1.3,7);m.translate(0,.65,0),m.rotateZ(x),m.rotateY(p),m.translate(0,1.4,0),o.push(m);for(let[g,v,M]of[[1.3,.33,0],[.95,.26,.24],[1,.26,-.24]]){let _=new As(v,1);_.scale(1,1.25,.7),_.translate(M,g,0),_.rotateZ(x),_.rotateY(p),_.translate(0,1.4,0),o.push(_)}}let a=cs(o),l=(d,p)=>{let x=d.clone(),m=x.attributes.position,g=x.attributes.normal;for(let v=0;v<m.count;v++)m.setXYZ(v,m.getX(v)+g.getX(v)*p,m.getY(v)+g.getY(v)*p,m.getZ(v)+g.getZ(v)*p);return x.deleteAttribute("color"),x},c=Bs(Os({vertexColors:!0,roughness:.35,clearcoat:.5,clearcoatRoughness:.3,emissive:16730624,emissiveIntensity:.07}),.35,16765088),h=Bs(new Ot({color:2793006,roughness:.6,emissive:1001994,emissiveIntensity:.2,flatShading:!0}),.3,13696928),u=new bn({color:4856832,side:Ze}),f=new bn({color:735758,side:Ze});this.meshes=[new Rn(r,c,e),new Rn(a,h,e),new Rn(l(r,.11),u,e),new Rn(l(a,.09),f,e)],this.meshes.forEach((d,p)=>{d.castShadow=p<2,d.frustumCulled=!1,t.add(d)}),this.size=1.5,this.items=[],this.m4=new fe,this.q=new He,this.e=new hn,this.s=new I,this.p=new I}add(t,e,n,i={}){this.items.length>=this.max||this.items.push({x:t,y:e,z:n,on:!0,t:Math.random()*6,back:0,...i})}update(t){let e=0;for(let n of this.items){if(n.t+=t,!n.on){n.respawn&&(n.back-=t,n.back<=0&&(n.on=!0,n.pop=0));continue}n.pop=Math.min(1,(n.pop??1)+t*3);let i=this.size*n.pop*(1+Math.sin(n.t*5)*.05);this.e.set(.22,n.t*1.8,Math.sin(n.t*2.2)*.12),this.q.setFromEuler(this.e),this.m4.compose(this.p.set(n.x,n.y+.6+Math.sin(n.t*2.5)*.45,n.z),this.q,this.s.set(i,i,i));for(let r of this.meshes)r.setMatrixAt(e,this.m4);e++}for(let n of this.meshes)n.count=e,n.instanceMatrix.needsUpdate=!0}};function Xp(s){let t=Ee(s),e=new wt,n=7+t()*4,i=8+t()*4,r=5+t()*3,o=[16774108,16769512,14873343,16774852,15138792][Math.floor(t()*5)],a=[14701373,4157400,3122027,9133302,16747051][Math.floor(t()*5)],l=F(se(n,r,i,.3),Ut(o,{rough:.8}),{receive:!0});l.position.y=r/2,e.add(l);let c=new $n;c.moveTo(-n/2-.6,0),c.lineTo(n/2+.6,0),c.lineTo(0,r*.6),c.closePath();let h=new si(c,{depth:i+1,bevelEnabled:!1});h.translate(0,0,-(i+1)/2);let u=F(h,Ut(a,{rough:.5}));u.position.y=r,e.add(u);let f=Ut(10475775,{rough:.1});for(let p of[-i/4,i/4]){let x=F(se(1.6,1.6,.2,.08),f,{cast:!1});x.position.set(p,r*.55,i/2+.05),e.add(x)}let d=F(se(1.6,2.8,.2,.1),Ut(9067068),{cast:!1});return d.position.set(0,1.4,i/2+.05),e.add(d),Un(e),e}function qp(s,t,e,n,i=16777215,r=500){let o=ie(256,128),a=o.getContext("2d"),l=Ee(n);for(let u=0;u<26;u++){let f=40+l()*176,d=50+l()*40,p=18+l()*30,x=a.createRadialGradient(f,d,0,f,d,p);x.addColorStop(0,"rgba(255,255,255,0.95)"),x.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=x,a.beginPath(),a.arc(f,d,p,0,7),a.fill()}let c=le(o),h=new wt;for(let u=0;u<e;u++){let f=new Mn(new pn({map:c,color:i,transparent:!0,depthWrite:!1,fog:!1,opacity:.9})),d=l()*Math.PI*2,p=900+l()*3500;f.position.set(t.x+Math.cos(d)*p,r+l()*450,t.z+Math.sin(d)*p);let x=500+l()*700;f.scale.set(x,x*.45,1),h.add(f)}return s.add(h),h}function Yp(s,t=1500){let e=new Float32Array(t*3),n=Ee(77);for(let o=0;o<t;o++){let a=n()*Math.PI*2,l=Math.asin(n()*.98+.02),c=2e4;e[o*3]=Math.cos(a)*Math.cos(l)*c,e[o*3+1]=Math.sin(l)*c,e[o*3+2]=Math.sin(a)*Math.cos(l)*c}let i=new ye;i.setAttribute("position",new Te(e,3));let r=new ii(i,new xi({map:In(),size:3,sizeAttenuation:!1,color:16777215,transparent:!0,depthWrite:!1,fog:!1}));return s.add(r),r}function $p(s,t){let e=new De({transparent:!0,depthWrite:!1,blending:$e,side:Oe,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`}),n=new wt;for(let i=0;i<3;i++){let r=new nn(14e3,2600,160,1),o=new $t(r,e);o.position.set(t.x+(i-1)*1500,2600+i*300,t.z-5e3-i*1800),o.rotation.y=(i-1)*.35,n.add(o)}return n.userData.mat=e,s.add(n),n}function v1(s){let t=Ee(s*7+1),e=[],n=[],i=[],r=12,o=4;for(let c=0;c<r;c++){let h=t()*Math.PI*2,u=Math.pow(t(),.6)*.75,f=Math.cos(h)*u,d=Math.sin(h)*u,p=t()*Math.PI,x=Math.cos(p),m=Math.sin(p),g=.25+t()*.55,v=h+(t()-.5)*.8,M=1.3+t()*1.5,_=.13+t()*.06,E=e.length/3;for(let S=0;S<=o;S++){let y=S/o,b=_*(1-y*.92),R=g*y*y*M*.6,A=f+Math.cos(v)*R,L=d+Math.sin(v)*R,D=M*y*(1-.12*y);e.push(A-x*b,D,L-m*b,A+x*b,D,L+m*b);let B=.35+.75*y;if(n.push(B,B,B*.9,B,B,B*.9),S<o){let P=E+S*2;i.push(P,P+1,P+2,P+1,P+3,P+2)}}}let a=new ye;a.setAttribute("position",new oe(e,3)),a.setAttribute("color",new oe(n,3)),a.setIndex(i),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<l.count;c++){let h=new I(l.getX(c)*.4,1,l.getZ(c)*.4).normalize();l.setXYZ(c,h.x,h.y,h.z)}return a}function Zp(s,{paths:t,area:e,grid:n,heightAt:i,nearTrack:r,waterY:o,kind:a,count:l,avoid:c=[],seed:h=5}){let u=Ee(h),f=new wt,d=[],p=l*4,x={};for(let S=0;S<p&&d.length<l;S++){let y=t[Math.floor(u()*t.length)];y.at(u()*y.L,x);let b=u()<.5?-1:1,R=9+Math.pow(u(),1.3)*120,A=x.x-x.tz*R*b+(u()-.5)*6,L=x.z+x.tx*R*b+(u()-.5)*6;if(r(A,L)<6.5||c.some(P=>Math.hypot(P.x-A,P.z-L)<P.r*.6))continue;let D=i(A,L);if(o!==null&&D<o+.6)continue;let B=null;if(n){let P=(A-e.minX)/e.size,k=(L-e.minZ)/e.size;if(P>0&&k>0&&P<1&&k<1){let W=(Math.floor(k*256)*256+Math.floor(P*256))*4;B=[n[W]/255,n[W+1]/255,n[W+2]/255]}}d.push({x:A,y:D,z:L,col:B})}let m=new fe,g=new He,v=new hn,M=new I,_=new I,E=new Ct;if(a!=="rock"){let S=v1(h),y=new vi({vertexColors:!0,side:Oe});y.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},y.customProgramCacheKey=()=>"grass3d";let b=Bs(y,.3,16056272),R=new Rn(S,b,d.length);if(d.forEach((A,L)=>{let D=.55+u()*.7;v.set(0,u()*3.14,0),g.setFromEuler(v),m.compose(_.set(A.x,A.y-.15,A.z),g,M.set(D,D*(.8+u()*.5),D)),R.setMatrixAt(L,m),A.col?E.setRGB(A.col[0]*1,A.col[1]*1.12,A.col[2]*.8,Ge):E.setHex(7126858),E.lerp(new Ct(a==="dry"?12100202:4886328),.3),R.setColorAt(L,E)}),R.receiveShadow=!0,f.add(R),a==="grass"){let A=new Rn(new As(.38,0),new vi({color:16777215}),Math.floor(d.length*.6)),L=[16736143,16765503,16777215,11566079,16747051,6269183];for(let D=0;D<A.count;D++){let B=d[D];m.compose(_.set(B.x+(u()-.5)*2,B.y+.9+u()*.8,B.z+(u()-.5)*2),g.identity(),M.set(1,1,1)),A.setMatrixAt(D,m),A.setColorAt(D,E.setHex(L[D%L.length]))}f.add(A)}}if(a==="rock"||a==="dry"){let S=a==="rock"?d.length:Math.floor(d.length/3),y=new Rn(new ws(.9,0),new Ot({color:16777215,roughness:.95,flatShading:!0}),S);for(let b=0;b<S;b++){let R=d[b],A=.5+u()*1.6;v.set(u()*3,u()*3,u()*3),g.setFromEuler(v),m.compose(_.set(R.x,R.y+A*.2,R.z),g,M.set(A,A*.7,A)),y.setMatrixAt(b,m),R.col?E.setRGB(R.col[0],R.col[1],R.col[2],Ge).multiplyScalar(.9):E.setHex(11569760),y.setColorAt(b,E)}y.castShadow=!0,y.receiveShadow=!0,f.add(y)}return s.add(f),f}var jp={morning:{elev:24,az:115,turb:3.5,ray:1.4,sun:16773336,sunI:3,hemiS:13625087,hemiG:7110490,hemiI:.62,fog:11060964,density:7e-5,exposure:.96},noon:{elev:62,az:170,turb:2.5,ray:1,sun:16777215,sunI:3.3,hemiS:13822975,hemiG:8030816,hemiI:.58,fog:10798310,density:65e-6,exposure:.85},golden:{elev:13,az:245,turb:5,ray:2,sun:16764810,sunI:3.1,hemiS:16769732,hemiG:8020032,hemiI:.6,fog:14729112,density:8e-5,exposure:.96},sunset:{elev:5,az:262,turb:7,ray:2.6,sun:16752736,sunI:2.8,hemiS:16761510,hemiG:6965818,hemiI:.65,fog:14916214,density:8e-5,exposure:1.08},night:{elev:30,az:200,sun:11059455,sunI:.9,hemiS:3824296,hemiG:1712960,hemiI:.9,fog:858168,density:12e-5,exposure:1.47,night:!0}};async function Jp(s,t,e){let n=jp[s.time]||jp.noon,i=new qn,r=s.z||17,o=new Yo(s.lat,s.lon,r,s.innerN||12),a=new Yo(s.lat,s.lon,s.outerZ||r-3,s.outerN||8),l=o.N*o.N,c=a.N*a.N,h=0,u=l+c+20,f=()=>e&&e(Math.min(1,++h/u)),d={base:s.snow?[200,205,215]:s.time==="sunset"||s.id==="giza"?[200,150,100]:[92,140,70]},[p,x,m,g]=await Promise.all([Uu(o,f,d),Uu(a,f,d),Fu(o,r-2,f),Fu(a,a.z-2,f)]),v=s.exag||1,M=s.loop,_=m(M.dx,M.dz),E=(Mt,Nt)=>{let te=o.minX<Mt&&Mt<o.minX+o.size&&o.minZ<Nt&&Nt<o.minZ+o.size?m(Mt,Nt):g(Mt,Nt);return(Math.max(te,-12)-_)*v},S=(Mt,Nt)=>(Math.max(g(Mt,Nt),-12)-_)*v,y=s.sea?(0-_)*v+.3:null,b=Op({...s,branches:[]},E,y,o);b.lanes=Pr.map(Mt=>Mt===0?b.main:kp(b.main,Mt));let R=_1(s,b),A=R.map(Mt=>({x:Mt.px,z:Mt.pz,y:Mt.y+.3,r:16})),L=new jo(o,E,255);L.carve(b.lanes,A);let D=t.capabilities.getMaxAnisotropy(),B=le(p,{aniso:Math.min(16,D)}),P=le(x,{aniso:Math.min(16,D)}),k=s.time==="night"?1:1.15,W=o.online!==!1&&!/[?&]nonear/.test(location.search)?new _c(t,o):null,H=!s.snow&&o.online!==!1&&!/[?&]photo/.test(location.search),rt=L.mesh(ku(B,{snow:s.snow,sat:k,near:W,paint:H}),{skirt:5});i.add(rt);let X=new jo(a,S,160);{let Mt=X.n,Nt=X.step;for(let te=0;te<Mt;te++)for(let ct=0;ct<Mt;ct++){let Ce=a.minX+ct*Nt,Yt=a.minZ+te*Nt,Jt=Nt*1.5,C=Ce>o.minX+Jt&&Ce<o.minX+o.size-Jt&&Yt>o.minZ+Jt&&Yt<o.minZ+o.size-Jt;X.h[te*Mt+ct]+=C?-80:-3}}let Q=X.mesh(ku(P,{snow:s.snow,sat:k}));Q.receiveShadow=!1,i.add(Q);let Z=null;y!==null&&(Z=Np(y,a.size,a.minX+a.size/2,a.minZ+a.size/2,new I(0,1,0)),i.add(Z));let Tt=(Mt,Nt)=>L.heightAt(Mt,Nt);i.add(Bp(b.main,Tt,{lanes:Pr}));let kt=new I,$=Hi.degToRad(90-n.elev),_t=Hi.degToRad(n.az);kt.setFromSphericalCoords(1,$,_t);let It=null,Vt=null,ft=null;if(n.night)i.background=y1(),Vt=Yp(i),ft=$p(i,{x:0,z:0});else{It=new Rr,It.scale.setScalar(45e3);let Mt=It.material.uniforms;Mt.turbidity.value=n.turb,Mt.rayleigh.value=n.ray,Mt.mieCoefficient.value=.004,Mt.mieDirectionalG.value=.82,Mt.sunPosition.value.copy(kt),i.add(It)}i.fog=new ao(n.fog,n.density),Z&&Z.material.uniforms.uSun.value.copy(kt);let Zt=new Rs(n.hemiS,n.hemiG,n.hemiI);i.add(Zt);let me=new yi(n.sun,n.sunI);me.position.copy(kt).multiplyScalar(300),me.castShadow=!0;let ot=2048;me.shadow.mapSize.set(ot,ot);let at=me.shadow.camera;at.left=-75,at.right=75,at.top=75,at.bottom=-75,at.near=10,at.far=900,me.shadow.bias=-4e-4,me.shadow.normalBias=.06,i.add(me,me.target);let zt=new Tr(t),J=new qn;if(It){let Mt=new Rr;Mt.scale.setScalar(1e3),Mt.material.uniforms.turbidity.value=n.turb,Mt.material.uniforms.rayleigh.value=n.ray,Mt.material.uniforms.sunPosition.value.copy(kt),J.add(Mt)}else J.background=new Ct(1714773);let dt=zt.fromScene(J,.04).texture;i.environment=dt,i.environmentIntensity=n.night?.5:.32,zt.dispose();let ut=o.online!==!1?Cp(p):null,Lt=b.lanes,mt=M1(Lt),qt=R.map(Mt=>({x:Mt.px,z:Mt.pz,r:45})),Ft=[];if((s.props||[]).includes("pyramids"))for(let Mt of Ap){let Nt=o.world(Mt.lat,Mt.lon),te=Vp(Mt.base,Mt.h*v),ct=Math.min(Tt(Nt.x,Nt.z),Tt(Nt.x+Mt.base/3,Nt.z),Tt(Nt.x-Mt.base/3,Nt.z));te.position.set(Nt.x,ct-2,Nt.z),i.add(te),qt.push({x:Nt.x,z:Nt.z,r:Mt.base*.8}),Ft.push(te)}let Kt=Gp(i,{kind:s.trees.kind,count:t.userData?.quality==="low"?Math.round(s.trees.count*.6):s.trees.count,grid:ut,area:o,heightAt:Tt,nearTrack:mt,waterY:y,seed:s.loop.seed,dark:s.trees.dark,avoid:qt}),ge=s.snow?null:s.id==="giza"||s.id==="monument"?"rock":s.id==="galapagos"?"dry":"grass";ge&&Zp(i,{paths:Lt,area:o,grid:ut,heightAt:Tt,nearTrack:mt,waterY:y,kind:ge,avoid:qt,count:t.userData?.quality==="low"?1800:3600,seed:s.loop.seed+11});let _e=Ee(s.loop.seed+3);for(let Mt of R)for(let Nt=0;Nt<3;Nt++){let te=Xp(s.loop.seed*10+Nt+Mt.idx*3),ct=1,Ce=(Nt-1)*26+(_e()-.5)*6,Yt=42+_e()*18,Jt=Mt.px+Mt.tx*Ce+Mt.tz*Yt*ct,C=Mt.pz+Mt.tz*Ce-Mt.tx*Yt*ct;mt(Jt,C)<22||(te.position.set(Jt,Tt(Jt,C)-.2,C),te.rotation.y=Math.atan2(-Mt.tz,Mt.tx)+(_e()-.5)*.5,te.traverse(w=>{w.isMesh&&(w.castShadow=!0)}),i.add(te))}let O=n.night?null:qp(i,{x:0,z:0},22,s.loop.seed,s.time==="sunset"?16765888:16777215);return{scene:i,inner:o,outer:a,terrain:L,net:b,stations:R,waterY:y,water:Z,sky:It,stars:Vt,aurora:ft,sun:me,hemi:Zt,T:n,groundAt:Tt,nearTrack:mt,sunDir:kt,innerCanvas:p,near:W,trees:Kt,clouds:O,props:Ft,online:o.online,update(Mt,Nt,te){Z&&(Z.material.uniforms.uTime.value=Nt),ft&&(ft.userData.mat.uniforms.uTime.value=Nt),te&&(me.position.copy(te).addScaledVector(kt,300),me.target.position.copy(te),Vt&&Vt.position.copy(te)),O&&O.children.forEach((ct,Ce)=>{ct.position.x+=Mt*(4+Ce%3)})},dispose(){W&&W.dispose(),i.traverse(Mt=>{Mt.geometry&&Mt.geometry.dispose(),Mt.material&&(Array.isArray(Mt.material)?Mt.material:[Mt.material]).forEach(te=>{te.map&&te.map!==B&&te.map.dispose?.(),te.dispose()})}),B.dispose(),P.dispose(),dt.dispose()}}}function y1(){let s=document.createElement("canvas");s.width=4,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#03061a"),e.addColorStop(.55,"#0b1640"),e.addColorStop(1,"#1b2c66"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new Fi(s);return n.colorSpace=Ge,n}function _1(s,t){let e=t.main,n=s.stations,i=[],r=o=>t.branches.some(a=>{let l=a.sA-120,c=a.sB+120;return o>l&&o<c||o+e.L>l&&o+e.L<c});for(let o=0;o<n;o++){let a=e.L*(o+.15)/n,l=null,c=1e9;for(let u=-.3;u<=.3;u+=.01){let f=e.wrap(a+u*e.L/n);if(r(f))continue;let d=e.curvature(f,30)+e.curvature(f+25,30)+e.curvature(f-25,30),p=Math.abs(e.at(f+25).y-e.at(f-25).y)/50,x=d*400+p*20+Math.abs(u)*.4;x<c&&(c=x,l=f)}l===null&&(l=e.wrap(a));let h=e.at(l);i.push({idx:o,s:l,x:h.x,y:h.y,z:h.z,tx:h.tx,tz:h.tz,lx:h.x+h.tz*gn,lz:h.z-h.tx*gn,px:h.x+h.tz*(9+gn),pz:h.z-h.tx*(9+gn)})}return i}function M1(s){let e=new Map,n=(i,r)=>i*92821+r;for(let i of s)for(let r=0;r<i.n;r+=2){let o=n(Math.floor(i.x[r]/40),Math.floor(i.z[r]/40)),a=e.get(o);a||e.set(o,a=[]),a.push(i.x[r],i.z[r])}return(i,r)=>{let o=Math.floor(i/40),a=Math.floor(r/40),l=1e9;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=e.get(n(o+h,a+c));if(u)for(let f=0;f<u.length;f+=2){let d=(u[f]-i)**2+(u[f+1]-r)**2;d<l&&(l=d)}}return Math.sqrt(l)}}var Re=(s,t=32,e=24)=>new ve(Math.max(s,.001),Math.max(t,16),Math.max(e,12)),Kp=new Map;function xe(s,{rough:t=.42,metal:e=0,emissive:n=0}={}){let i=`${s}|${t}|${e}|${n}`,r=Kp.get(i);if(!r){let o=new Ct(s),a=t>.55,l=o.r*.3+o.g*.59+o.b*.11;a&&l>.8&&o.multiplyScalar(.86),r=Os({color:o,roughness:a?Math.min(.85,t):t,metalness:e,emissive:n?o:0,emissiveIntensity:n,sheen:a?.5:0,sheenRoughness:.5,sheenColor:o.clone().lerp(new Ct(16777215),.25),clearcoat:a?0:.5,clearcoatRoughness:.3}),Bs(r,a?.24:.16,16774374),Kp.set(i,r)}return r}var Qp={},Xt=(s,t)=>Qp[s]||(Qp[s]=t());function Lr(s,t,e,n,i=1){let r=new wt;r.position.set(t,e+.02,n-.02),r.scale.setScalar(i);let o=(l,c,h,u,f,d,p,x)=>{let m=F(Xt(l,()=>Re(c)),xe(h,u),{cast:!1});return m.position.set(f,d,p),x&&m.scale.set(1,1,x),r.add(m),m},a=o("sclera",.175,16777215,{rough:.2},0,0,0,.7);return a.scale.y=1.1,o("iris",.12,3809814,{rough:.15},0,-.012,.072,.5),o("pupil",.07,459786,{rough:.1},0,-.012,.1,.5),o("eyehl",.042,16777215,{emissive:1.2},.045,.045,.135,.6),o("eyehl2",.02,16777215,{emissive:1.2},-.04,-.055,.135,.6),s.add(r),r}var en={white:16447216,cream:15981752,brown:11565650,grey:12172486,pink:16762588,choc:8014643};function Si({fur:s=en.white,inner:t=16752575,hat:e=null,scarf:n=null,size:i=1,seed:r=1}={}){let o=Ee(r),a=new wt,l=new wt;a.add(l);let c=xe(s,{rough:.75}),h=xe(16777215,{rough:.8}),u=xe(t,{rough:.6}),f=F(Xt("torso",()=>Re(.75)),c);f.scale.set(1,1.1,.95),f.position.y=1,l.add(f);let d=F(Xt("belly",()=>Re(.55)),h);d.scale.set(1,1.05,.7),d.position.set(0,.95,.38),l.add(d);let p=new wt;p.position.y=2,l.add(p);let x=F(Xt("head",()=>Re(.7,24,18)),c);x.scale.set(1.05,.95,.95),p.add(x);for(let S of[-1,1]){let y=F(Xt("cheek",()=>Re(.28)),h);y.position.set(.22*S,-.18,.5),p.add(y);let b=F(Xt("blush",()=>Re(.12,10,8)),xe(16748465,{rough:.9}),{cast:!1});b.scale.set(1,.6,.3),b.position.set(.43*S,-.08,.5),p.add(b)}let m=[Lr(p,-.25,.1,.57),Lr(p,.25,.1,.57)],g=F(Xt("nose",()=>Re(.09,10,8)),xe(16740250,{rough:.4}),{cast:!1});g.position.set(0,-.08,.7),p.add(g);let v=[];for(let S of[-1,1]){let y=new wt;y.position.set(.26*S,.5,-.05),y.rotation.z=-.18*S;let b=F(Xt("ear",()=>new mn(.17,.95,6,12)),c);b.position.y=.62,b.scale.set(1,1,.6),y.add(b);let R=F(Xt("earin",()=>new mn(.1,.75,4,10)),u,{cast:!1});R.position.set(0,.62,.07),R.scale.set(1,1,.4),y.add(R),p.add(y),v.push(y)}o()<.3&&(v[0].userData.flop=!0);let M=[];for(let S of[-1,1]){let y=new wt;y.position.set(.62*S,1.35,.1);let b=F(Xt("arm",()=>new mn(.14,.42,4,8)),c);b.position.y=-.3,y.add(b),y.rotation.z=.35*S,l.add(y),M.push(y)}let _=[];for(let S of[-1,1]){let y=F(Xt("foot",()=>Re(.3)),c);y.scale.set(.9,.5,1.4),y.position.set(.32*S,.14,.22),l.add(y),_.push(y)}let E=F(Xt("tail",()=>Re(.27,12,10)),h);if(E.position.set(0,.7,-.72),l.add(E),e==="engineer"){let S=S1("#2e5fb7","#ffffff",8,!0),y=F(Xt("cap",()=>new At(.62,.66,.42,20)),new Ot({map:S,roughness:.8}));y.position.set(0,.62,0),p.add(y);let b=F(Xt("captop",()=>Re(.62,20,8)),new Ot({map:S,roughness:.8}));b.scale.set(1,.35,1),b.position.set(0,.83,0),p.add(b);let R=F(Xt("brim",()=>new At(.42,.42,.06,16,1,!1,-Math.PI/2,Math.PI)),xe(1916800));R.position.set(0,.45,.52),R.scale.set(1.3,1,1),p.add(R),v.forEach(A=>A.position.y=.62)}else if(e==="flower"){let S=b1(16740264);S.position.set(.35,.55,.15),p.add(S)}else if(e==="bow"){let S=new wt;for(let y of[-1,1]){let b=F(Xt("bow",()=>new Le(.22,.4,10)),xe(16732043));b.rotation.z=Math.PI/2*y,b.position.x=.2*y,S.add(b)}S.position.set(0,.62,.15),p.add(S)}if(n){let S=F(Xt("scarf",()=>new je(.5,.14,8,20)),xe(n,{rough:.9}));S.rotation.x=Math.PI/2,S.position.y=1.55,l.add(S)}return a.scale.setScalar(i),a.userData.rig={kind:"bunny",body:l,head:p,ears:v,arms:M,eyes:m,feet:_,t:o()*10,blink:2+o()*3,mood:"idle",moodT:0},Un(a),a}function b1(s){let t=new wt;for(let n=0;n<5;n++){let i=F(Xt("petal",()=>Re(.12,8,6)),xe(s,{rough:.7}),{cast:!1}),r=n/5*Math.PI*2;i.position.set(Math.cos(r)*.13,Math.sin(r)*.13,0),i.scale.set(1,1,.5),t.add(i)}let e=F(Xt("fcenter",()=>Re(.09,8,6)),xe(16765503),{cast:!1});return t.add(e),t}function S1(s,t,e,n=!1){let i=ie(128),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle=o%2?t:s,n?r.fillRect(o*128/e,0,128/e+1,128):r.fillRect(0,o*128/e,128,128/e+1);return le(i)}var Vu={};function tm(s,t){let e=s+t;if(Vu[e])return Vu[e];let n=ie(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=7,i.lineJoin="round";let r=30;for(let o=-1;o<7;o++)for(let a=-1;a<6;a++){let l=a*r*1.75+(o%2?r*.87:0),c=o*r*1.5;i.beginPath();for(let h=0;h<6;h++){let u=Math.PI/3*h+Math.PI/6,f=l+Math.cos(u)*r,d=c+Math.sin(u)*r;h?i.lineTo(f,d):i.moveTo(f,d)}i.closePath(),i.stroke(),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(l-6,c-6,r*.45,0,7),i.fill()}return Vu[e]=le(n)}var Ei=[["#3f9b4f","#23602f"],["#2fa39a","#166159"],["#8a6bd1","#4f3a8f"],["#d88b2e","#8a5414"],["#e0577b","#8d2643"]];function Qo({skin:s=9426027,shell:t=Ei[0],size:e=1,seed:n=1,hat:i=null}={}){let r=Ee(n),o=new wt,a=new wt;o.add(a);let l=xe(s,{rough:.6}),c=xe(16048794,{rough:.7}),h=F(Xt("ttorso",()=>Re(.7)),c);h.scale.set(1,1.12,.8),h.position.y=1,a.add(h);let u=new Ot({map:tm(t[0],t[1]),roughness:.4}),f=F(Xt("tshell",()=>new ve(.85,24,14,0,Math.PI*2,0,Math.PI/2)),u);f.rotation.x=-Math.PI/2,f.scale.set(1.05,.75,1.2),f.position.set(0,1.05,-.12),a.add(f);let d=F(Xt("trim",()=>new je(.86,.09,8,28)),xe(t[1]==="#23602f"?2783802:4473924,{rough:.5}));d.material=new Ot({color:new Ct(t[1]),roughness:.5}),d.scale.set(1.05,1.2,1),d.position.set(0,1.05,-.12),a.add(d);let p=new wt;p.position.y=2,a.add(p);let x=F(Xt("thead",()=>Re(.6,22,16)),l);x.scale.set(1.1,.95,1),p.add(x);let m=[Lr(p,-.24,.1,.48,1.15),Lr(p,.24,.1,.48,1.15)],g=F(Xt("smile",()=>new je(.16,.035,6,14,Math.PI)),xe(2767386),{cast:!1});g.rotation.z=Math.PI,g.position.set(0,-.16,.55),p.add(g);for(let _ of[-1,1]){let E=F(Xt("blush",()=>Re(.12,10,8)),xe(16748465,{rough:.9}),{cast:!1});E.scale.set(1,.6,.3),E.position.set(.38*_,-.08,.45),p.add(E)}let v=[];for(let _ of[-1,1]){let E=new wt;E.position.set(.66*_,1.35,.15);let S=F(Xt("tarm",()=>new mn(.15,.4,4,8)),l);S.position.y=-.28,E.add(S),E.rotation.z=.4*_,a.add(E),v.push(E)}let M=[];for(let _ of[-1,1]){let E=F(Xt("tfoot",()=>Re(.3)),l);E.scale.set(1,.55,1.25),E.position.set(.33*_,.15,.2),a.add(E),M.push(E)}if(i==="bow"){let _=new wt;for(let E of[-1,1]){let S=F(Xt("bow",()=>new Le(.22,.4,10)),xe(16732043));S.rotation.z=Math.PI/2*E,S.position.x=.2*E,_.add(S)}_.position.set(0,.55,.1),p.add(_)}else if(i==="sun"){let _=F(Xt("sunbrim",()=>new At(.95,.95,.06,20)),xe(15913850,{rough:.9}));_.position.y=.45,p.add(_);let E=F(Xt("suncrown",()=>new At(.45,.55,.4,16)),xe(15913850,{rough:.9}));E.position.y=.65,p.add(E);let S=F(Xt("sunband",()=>new At(.56,.56,.12,16)),xe(16740193));S.position.y=.5,p.add(S)}return o.scale.setScalar(e),o.userData.rig={kind:"turtle",body:a,head:p,ears:[],arms:v,eyes:m,feet:M,t:r()*10,blink:2+r()*3,mood:"idle",moodT:0},Un(o),o}function Hs(s,t){let e=s.userData.rig;if(!e)return;e.t+=t,e.moodT+=t;let n=e.t;e.blink-=t;let i=1;e.blink<.12&&(i=.15),e.blink<0&&(e.blink=2+Math.random()*3.5);for(let u of e.eyes)u.scale.y=i*(e.kind==="turtle"?1.15:1);let r=e.body,o=Math.sin(n*2.2)*.04,a=.35,l=.35,c=Math.sin(n*1.7)*.08;switch(r.position.y=0,r.rotation.z=0,r.scale.set(1,1,1),e.mood){case"wave":l=2.5+Math.sin(n*9)*.35,o=Math.sin(n*4)*.06;break;case"cheer":{let u=n*3.2%1,f=Math.sin(u*Math.PI);r.position.y=f*1.1;let d=u<.1?1-(.1-u)*2.5:1;r.scale.set(1/Math.sqrt(d),d,1/Math.sqrt(d)),a=2.6+f*.3,l=2.6+f*.3,c=f*.4;break}case"ride":o=Math.abs(Math.sin(n*6))*.08,r.rotation.z=Math.sin(n*1.3)*.05,a=.9+Math.sin(n*3)*.1,l=.9+Math.sin(n*3+1)*.1;break;case"drive":o=Math.abs(Math.sin(n*6))*.06,a=1.3,l=1.3+Math.sin(n*2)*.1;break;case"look":e.head.rotation.y=Math.sin(n*.8)*.6;break;default:break}e.mood!=="look"&&(e.head.rotation.y*=.9),r.position.y+=o,e.head.rotation.z=Math.sin(n*1.1)*.06;let h=Math.min(1,t*10);e.arms[0].rotation.z+=(-a-e.arms[0].rotation.z)*h,e.arms[1].rotation.z+=(l-e.arms[1].rotation.z)*h;for(let u=0;u<e.ears.length;u++){let f=e.ears[u],d=u?1:-1,p=f.userData.flop?-1.1*d:0;f.rotation.z=-.18*d+c*d+p,f.rotation.x=Math.sin(n*2.3+u)*.06}}function Wu(s){let t=new wt,e=new Ot({color:s,roughness:.18,metalness:0,emissive:s,emissiveIntensity:.12}),n=F(Xt("balloon",()=>Re(.6,18,14)),e);n.scale.set(1,1.18,1),n.position.y=1.6,t.add(n);let i=F(Xt("knot",()=>new Le(.12,.2,8)),e,{cast:!1});i.position.y=.9,t.add(i);let r=new Es(new ye().setFromPoints([new I(0,.85,0),new I(.05,.4,0),new I(0,0,0)]),new Qi({color:16777215}));return t.add(r),t.userData.ball=n,t}function E1(s,t,e=1){let n=ie(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);let r=Ee(e);i.fillStyle=t;for(let o=0;o<9;o++){i.beginPath();let a=r()*256,l=r()*256,c=18+r()*30;for(let h=0;h<9;h++){let u=h/9*Math.PI*2,f=c*(.7+r()*.5);h?i.lineTo(a+Math.cos(u)*f,l+Math.sin(u)*f):i.moveTo(a+f,l)}i.fill()}return le(n)}function Ir(s,t,e,n,i,r=.22){let o=[];for(let a of e)for(let l of n){let c=new wt;c.position.set(a,i,l);let h=F(Xt("leg"+i+r,()=>new mn(r,i-r*2,4,8)),t);h.position.y=-i/2,c.add(h),s.add(c),o.push(c)}return o}function Dr(s,t=1){let e=new wt,n=new wt;e.add(n);let i=[],r=new wt,o=0,a="moo",l=(c,h,u,f=1)=>{Lr(r,-c,h,u,f),Lr(r,c,h,u,f)};if(s==="cow"||s==="goat"||s==="horse"||s==="deer"||s==="reindeer"||s==="camel"){let c={cow:{c:"#fbfbf7",s:"#2b2622",w:1.9,h:1.6,l:3,leg:1.5,neck:.4,hs:.75,snout:16757688,sound:"moo"},goat:{c:"#f1ece0",s:"#c9b89a",w:1.2,h:1.1,l:2,leg:1.2,neck:.5,hs:.55,snout:14272692,sound:"baa"},horse:{c:"#a8643a",s:"#8c4f2a",w:1.4,h:1.5,l:3,leg:2,neck:1,hs:.65,snout:7027232,sound:"neigh"},deer:{c:"#c98a4f",s:"#f6e6cf",w:1.1,h:1.2,l:2.4,leg:1.8,neck:.9,hs:.55,snout:3877408,sound:"boing"},reindeer:{c:"#9a7656",s:"#e9dccb",w:1.4,h:1.4,l:2.7,leg:1.8,neck:.8,hs:.6,snout:16726843,sound:"boing"},camel:{c:"#d9b27a",s:"#c99d62",w:1.5,h:1.5,l:3,leg:2.6,neck:1.6,hs:.6,snout:12094293,sound:"boing"}}[s];a=c.sound;let h=E1(c.c,s==="cow"?c.s:c.c,t),u=new Ot({map:h,roughness:.8}),f=xe(s==="cow"?2827810:5913384,{rough:.8}),d=F(se(c.w,c.h,c.l,.5),u);if(d.position.y=c.leg+c.h/2-.2,n.add(d),i=Ir(n,s==="cow"?u:f,[-c.w*.32,c.w*.32],[-c.l*.32,c.l*.32],c.leg,.24),s==="camel"){let v=F(Xt("hump",()=>Re(.8)),u);v.scale.set(1,.9,1.2),v.position.set(0,c.leg+c.h+.2,-.1),n.add(v)}let p=F(Xt("neck"+s,()=>new mn(.32,c.neck,4,8)),u);p.position.set(0,c.leg+c.h*.8+c.neck*.4,c.l*.42),p.rotation.x=.5,n.add(p),r.position.set(0,c.leg+c.h*.85+c.neck*.85,c.l*.5+c.neck*.3),n.add(r);let x=F(se(c.hs*1.3,c.hs*1.2,c.hs*1.7,c.hs*.45),u);r.add(x);let m=F(se(c.hs*1.15,c.hs*.7,c.hs*.6,c.hs*.25),xe(c.snout,{rough:.6}));m.position.set(0,-c.hs*.25,c.hs*.85),r.add(m),l(c.hs*.42,c.hs*.2,c.hs*.7);for(let v of[-1,1]){let M=F(Xt("aear",()=>Re(.22,10,8)),u);M.scale.set(1.4,.5,.8),M.position.set(c.hs*.8*v,c.hs*.35,-c.hs*.2),r.add(M)}if(s==="cow"||s==="goat"){for(let M of[-1,1]){let _=F(Xt("horn",()=>new Le(.12,.5,8)),xe(15985362));_.position.set(.35*M*c.hs*1.4,c.hs*.7,-c.hs*.2),_.rotation.z=-.5*M,r.add(_)}let v=F(Xt("cowbell",()=>new At(.15,.3,.4,10)),xe(15909198,{metal:.8,rough:.3}));v.position.set(0,c.leg+c.h*.25,c.l*.5),n.add(v)}if(s==="deer"||s==="reindeer"){let v=xe(15326404,{rough:.7});for(let M of[-1,1]){let _=new wt;_.position.set(.3*M,c.hs*.6,-.1),_.rotation.z=-.4*M;let E=F(Xt("ant",()=>new At(.06,.09,1.3,6)),v);E.position.y=.6,_.add(E);for(let S=0;S<3;S++){let y=F(Xt("ant2",()=>new At(.04,.06,.6,6)),v);y.position.set(0,.4+S*.35,.2),y.rotation.x=.9,_.add(y)}r.add(_)}}if(s==="horse"){let v=F(se(.25,.5,c.neck+.8,.12),f);v.position.set(0,c.leg+c.h+c.neck*.45,c.l*.38),v.rotation.x=.5,n.add(v)}let g=F(Xt("atail",()=>new mn(.1,.8,4,6)),f);g.position.set(0,c.leg+c.h*.6,-c.l/2-.1),g.rotation.x=-.4,n.add(g)}else if(s==="sheep"){a="baa";let c=xe(16645367,{rough:1}),h=Ee(t);for(let d=0;d<14;d++){let p=F(Xt("wool",()=>Re(.6,12,10)),c);p.position.set((h()-.5)*1.3,1.9+(h()-.5)*.7,(h()-.5)*2),n.add(p)}i=Ir(n,xe(2762278),[-.45,.45],[-.7,.7],1.4,.16),r.position.set(0,2.3,1.35),n.add(r);let u=F(Xt("sheephead",()=>Re(.5,16,12)),xe(2762278,{rough:.7}));u.scale.set(.9,1,1.2),r.add(u);let f=F(Xt("wool",()=>Re(.6,12,10)),c);f.scale.setScalar(.6),f.position.set(0,.45,-.05),r.add(f),l(.22,.12,.45)}else if(s==="turtle"||s==="tortoise"){a="boing";let c=s==="tortoise",h=xe(c?10194802:8179594,{rough:.7}),u=new Ot({map:tm(c?"#7a6243":"#3fa86b",c?"#4a3a26":"#1f6b45"),roughness:.5}),f=c?1.5:1.1,d=F(Xt("dome",()=>new ve(1.3,24,14,0,Math.PI*2,0,Math.PI/2)),u);d.scale.set(f,f*(c?.95:.6),f*1.2),d.position.y=.6*f,n.add(d);let p=F(Xt("under",()=>new At(1.3,1.2,.3,24)),xe(15325082));p.scale.set(f,1,f*1.2),p.position.y=.55*f,n.add(p),i=Ir(n,h,[-.9*f,.9*f],[-.9*f,.9*f],.65*f,.28*f),r.position.set(0,1*f,1.7*f),n.add(r);let x=F(Xt("thd",()=>Re(.5,16,12)),h);x.scale.set(1,.9,1.2),x.scale.multiplyScalar(f),r.add(x),l(.22*f,.15*f,.45*f,f)}else if(s==="crab"){a="boing";let c=xe(16734780,{rough:.45}),h=F(Xt("crab",()=>Re(1)),c);h.scale.set(1.3,.55,.9),h.position.y=1,n.add(h),i=Ir(n,c,[-.9,.9],[-.4,0,.4],.9,.11),i.forEach((u,f)=>u.rotation.z=f<3?.9:-.9);for(let u of[-1,1]){let f=F(Xt("claw",()=>Re(.45,12,10)),c);f.scale.set(1,.7,1.3),f.position.set(1.4*u,1.3,.8),n.add(f);let d=F(Xt("stalk",()=>new At(.06,.06,.6,6)),c);d.position.set(.3*u,1.7,.45),n.add(d)}r.position.set(0,2,.45),n.add(r),l(.3,0,0,1.2)}else if(s==="gator"){a="boing";let c=xe(5212730,{rough:.75}),h=xe(14279584,{rough:.8}),u=F(se(1.7,.9,3.6,.42),c);u.position.y=.85,n.add(u);let f=F(se(1.5,.3,3.3,.14),h);f.position.y=.5,n.add(f);for(let g=0;g<6;g++){let v=F(Xt("gbump",()=>Re(.2,8,6)),c);v.position.set(g%2?.35:-.35,1.32,1.3-g*.5),n.add(v)}let d=F(Xt("gtail",()=>new Le(.5,3.2,10)),c);d.rotation.x=-Math.PI/2,d.position.set(0,.8,-3.2),n.add(d),i=Ir(n,c,[-.95,.95],[-1.1,1.1],.55,.22),r.position.set(0,1,1.9),n.add(r);let p=F(se(1.2,.7,1,.3),c);p.position.set(0,.1,.3),r.add(p);let x=F(se(.95,.42,1.5,.2),c);x.position.set(0,-.08,1.35),r.add(x);let m=F(se(.98,.06,1.45,.03),xe(16777215,{rough:.4}));m.position.set(0,-.2,1.36),r.add(m);for(let g of[-1,1]){let v=F(Xt("geyeb",()=>Re(.26,12,10)),c);v.position.set(g*.35,.48,.25),r.add(v)}l(.35,.58,.4,.9)}else if(s==="flamingo"){a="boing";let c=xe(16748472,{rough:.6}),h=xe(16740252,{rough:.6}),u=F(Xt("fbody",()=>Re(.9,16,12)),c);u.scale.set(.85,.75,1.3),u.position.y=3.2,n.add(u);let f=F(Xt("fwing",()=>Re(.6,12,10)),xe(16736147,{rough:.6}));f.scale.set(1.45,.7,1.6),f.position.set(0,3.35,-.25),n.add(f),i=Ir(n,h,[-.25,.25],[0],2.7,.07);let d=new wt;d.position.set(0,3.5,.8),n.add(d);for(let g=0;g<7;g++){let v=g/6,M=F(Xt("fneck",()=>Re(.18,10,8)),c);M.position.set(0,v*2,Math.sin(v*Math.PI*1.1)*.55),d.add(M)}r.position.set(0,5.6,.95),n.add(r);let p=F(Xt("fhead",()=>Re(.34,14,10)),c);r.add(p);let x=F(Xt("fbeak",()=>new Le(.16,.7,10)),xe(16773600,{rough:.5}));x.rotation.x=Math.PI/2+.7,x.position.set(0,-.2,.45),r.add(x);let m=F(Xt("ftip",()=>new Le(.1,.3,8)),xe(1774896));m.rotation.x=Math.PI/2+.7,m.position.set(0,-.42,.68),r.add(m),l(.2,.08,.22,.7)}return e.userData.rig={kind:s,body:n,head:r,legs:i,t:Ee(t)()*10,sound:a,mood:"idle"},Un(e),e}function ta(s,t,e){let n=s.userData.rig;n.t+=t;let i=n.t,r=e?7:0;n.legs.forEach((o,a)=>{let l=a%2?0:Math.PI;n.kind==="crab"?o.rotation.x=Math.sin(i*14+l)*(e?.4:.05):o.rotation.x=Math.sin(i*r+l+(a>1?Math.PI:0))*(e?.5:0)}),n.head.rotation.x=Math.sin(i*1.5)*.1+(n.mood==="look"?-.2:0),n.head.rotation.y=n.mood==="look"?Math.sin(i*2)*.3:Math.sin(i*.5)*.2,n.body.position.y=e?Math.abs(Math.sin(i*r))*.15:0}function em(){let s=ie(128),t=s.getContext("2d");t.fillStyle="#fff",t.beginPath(),t.arc(64,60,54,0,7),t.fill(),t.beginPath(),t.moveTo(50,105),t.lineTo(64,126),t.lineTo(78,105),t.fill(),t.fillStyle="#ff4d5e",t.font="bold 90px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("!",64,64);let e=new Mn(new pn({map:le(s),depthTest:!1}));return e.scale.set(3.6,3.6,1),e.renderOrder=10,e}var Gi={red:15087942,blue:3108836,green:2076251,yellow:16761370,pink:16736168,purple:9133302,orange:16743196,teal:1357990,black:2500142,gold:13934615},w1={red:16765503,blue:16765503,green:16765503,yellow:15087942,pink:16777215,purple:16765503,orange:3108836,teal:16765503,black:13934615,gold:2500142},Xu={},Be=(s,t)=>Xu[s]||(Xu[s]=t());function T1(s){let t=ie(256),e=t.getContext("2d");e.fillStyle="#222",e.fillRect(0,0,256,256),e.fillStyle=s,e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.fillStyle="#222",e.beginPath(),e.arc(128,128,96,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=16,e.lineCap="round";for(let n=0;n<10;n++){let i=n/10*Math.PI*2;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(i)*100,128+Math.sin(i)*100),e.stroke()}return e.fillStyle="#e8e8e8",e.beginPath(),e.arc(128,128,26,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(128,128,14,0,7),e.fill(),le(t)}function A1(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#4a4e5e",t.beginPath(),t.arc(128,128,120,0,7),t.fill();for(let e of[84,172])t.fillStyle="#fff",t.beginPath(),t.ellipse(e,104,26,32,0,0,7),t.fill(),t.fillStyle="#1b1420",t.beginPath(),t.ellipse(e+4,110,15,19,0,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(e+9,102,6,0,7),t.fill();t.fillStyle="rgba(255,120,150,0.55)";for(let e of[56,200])t.beginPath(),t.ellipse(e,160,20,12,0,0,7),t.fill();return t.strokeStyle="#1b1420",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.arc(128,150,40,.2*Math.PI,.8*Math.PI),t.stroke(),le(s)}function R1(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#555a6b",t.beginPath(),t.arc(128,128,118,0,7),t.fill(),t.fillStyle="#c9ccd6";for(let e=0;e<16;e++){let n=e/16*Math.PI*2;t.beginPath(),t.arc(128+Math.cos(n)*100,128+Math.sin(n)*100,6,0,7),t.fill()}return t.fillStyle="#ffd23f",t.beginPath(),t.arc(128,128,30,0,7),t.fill(),le(s)}function C1(s){let t=ie(256),e=t.getContext("2d"),n="#"+new Ct(s).getHexString();for(let i=0;i<8;i++)e.fillStyle=i%2?"#ffffff":n,e.fillRect(i*256/8,0,33,256);return le(t)}function wc(s,t,e,n=.4){let i=Be("wheel"+s,()=>{let o=new At(s,s,n,28);return o.rotateZ(Math.PI/2),o}),r=new $t(i,[e,t,t]);return r.castShadow=!0,r}function ea(){return{engine:"red",cars:"blue",chimney:"classic",count:2,face:!0,steam:"white",driver:"white"}}var hs=class{constructor(t=ea()){this.look={...ea(),...t},this.vehicles=[],this.wheels=[],this.rods=[],this.seats=[],this.group=new wt,this.build()}build(){let t=this.look,e=Gi[t.engine]??Gi.red,n=w1[t.engine]??16765503,i=Gi[t.cars]??Gi.blue,r=Os({color:e,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18}),o=new Ot({color:n,roughness:.4,metalness:.05}),a=new Ot({color:15909198,roughness:.22,metalness:.9}),l=new Ot({color:2829622,roughness:.55,metalness:.3}),c=new Ot({color:1842466,roughness:.5,metalness:.4}),h=new Ot({color:10133674,roughness:.3,metalness:.9}),u=new Ot({map:T1("#"+new Ct(n===2500142?15087942:e).getHexString()),roughness:.4}),f=Os({color:i,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18});this.mats={paint:r,carPaint:f};let d=new wt,p=F(se(3.4,.7,12.6,.2),l);p.position.set(0,1.55,0),d.add(p);let x=F(se(4.3,.26,9.4,.1),o);x.position.set(0,2.05,.9),d.add(x);let m=F(Be("boiler",()=>new At(1.65,1.65,7,32).rotateX(Math.PI/2)),r);m.position.set(0,3.75,1.8),d.add(m);for(let ot of[-.6,1.8,4.2]){let at=F(Be("band",()=>new At(1.7,1.7,.22,32).rotateX(Math.PI/2)),a);at.position.set(0,3.75,ot),d.add(at)}let g=F(Be("smokebox",()=>new At(1.72,1.72,1.3,32).rotateX(Math.PI/2)),c);g.position.set(0,3.75,5.75),d.add(g);let v=new $t(Be("front",()=>new Ln(1.72,32)),new Ot({map:t.face?A1():R1(),roughness:.5}));v.position.set(0,3.75,6.41),d.add(v);let M=new wt;M.position.set(0,5.2,5.4);let _=2;if(t.chimney==="funnel"){let ot=F(Be("funnel",()=>new At(1.15,.5,1.9,20)),c);ot.position.y=.95,M.add(ot);let at=F(Be("frim",()=>new je(1.15,.12,8,24).rotateX(Math.PI/2)),a);at.position.y=1.9,M.add(at),_=2}else if(t.chimney==="tall"){let ot=F(Be("tall",()=>new At(.5,.6,3,18)),c);ot.position.y=1.5,M.add(ot);let at=F(Be("tcap",()=>new At(.75,.55,.4,18)),a);at.position.y=3.1,M.add(at),_=3.3}else{let ot=F(Be("classic",()=>new At(.62,.72,1.7,18)),c);ot.position.y=.85,M.add(ot);let at=F(Be("ccap",()=>new At(.92,.65,.42,18)),t.chimney==="gold"?a:c);at.position.y=1.85,M.add(at);let zt=F(Be("crim",()=>new je(.9,.09,8,24).rotateX(Math.PI/2)),a);if(zt.position.y=2.05,M.add(zt),_=2.1,t.chimney==="star"){let J=F(P1(),a);J.position.y=3,J.userData.spin=!0,M.add(J),this.star=J}}d.add(M),this.chimneyTip=new Ue,this.chimneyTip.position.set(0,5.2+_,5.4),d.add(this.chimneyTip);let E=F(Be("dome",()=>new ve(.85,20,12,0,Math.PI*2,0,Math.PI/2)),a);E.position.set(0,5.25,2.3),E.scale.set(1,1.1,1.2),d.add(E);let S=F(Be("sand",()=>new ve(.6,16,10,0,Math.PI*2,0,Math.PI/2)),r);S.position.set(0,5.3,.4),d.add(S);let y=F(Be("whistle",()=>new At(.16,.22,.9,10)),a);y.position.set(0,5.6,-.9),d.add(y),this.whistleTip=new Ue,this.whistleTip.position.set(0,6.2,-.9),d.add(this.whistleTip);let b=F(Be("lamp",()=>new At(.42,.42,.6,16).rotateX(Math.PI/2)),a);b.position.set(0,5.55,6),d.add(b);let R=new $t(Be("lens",()=>new Ln(.34,16)),new Ot({color:16774064,emissive:16773280,emissiveIntensity:2.2}));R.position.set(0,5.55,6.31),d.add(R),this.lamp=R;let A=F(se(4,.7,.45,.1),o);A.position.set(0,1.65,6.45),d.add(A);for(let ot of[-1,1]){let at=F(Be("buffer",()=>new At(.22,.22,.5,10).rotateX(Math.PI/2)),l);at.position.set(1.4*ot,1.65,6.85),d.add(at)}let L=F(Be("cow",()=>{let ot=new $n;ot.moveTo(-1.9,0),ot.lineTo(1.9,0),ot.lineTo(1.2,1.1),ot.lineTo(-1.2,1.1),ot.closePath();let at=new si(ot,{depth:1.3,bevelEnabled:!1});return at.rotateX(-Math.PI/2),at.translate(0,0,0),at}),o);L.position.set(0,.35,7.9),L.rotation.x=-.15,L.scale.set(1,1,1),d.add(L);for(let ot of[-1,1]){let at=F(Be("cyl",()=>new At(.55,.55,1.8,16).rotateX(Math.PI/2)),r);at.position.set(1.95*ot,1.75,4.6),d.add(at)}let D=-6,B=-2.2,P=new wt,k=r,W=F(se(4.1,1.7,B-D,.25),k);W.position.set(0,2.95,(D+B)/2),P.add(W);let H=F(se(4.1,3.2,.35,.12),k);H.position.set(0,4.6,B),P.add(H);for(let ot of[-1,1]){let at=new $t(Be("cabwin",()=>new Ln(.5,18)),new Ot({color:12576511,roughness:.05,metalness:.3}));at.position.set(1.05*ot,5,B+.19),P.add(at)}for(let ot of[-1.85,1.85])for(let at of[D+.25,B-.2]){let zt=F(Be("post",()=>new At(.15,.15,3,8)),o);zt.position.set(ot,5.2,at),P.add(zt)}let rt=F(se(4.7,.45,B-D+1.2,.2),o);rt.position.set(0,6.8,(D+B)/2),P.add(rt),d.add(P);let X=Si({fur:en[t.driver]??en.white,hat:"engineer",seed:3,size:1});X.position.set(0,2.3,-4),X.userData.rig.mood="drive",d.add(X),this.driver=X;let Q=[-.9,2];for(let ot of Q)for(let at of[-1,1]){let zt=wc(1.3,u,h);zt.position.set(1.72*at,1.3,ot),d.add(zt),this.wheels.push({m:zt,r:1.3})}for(let ot of[4.6,-4.6])for(let at of[-1,1]){let zt=wc(.75,u,h,.35);zt.position.set(1.7*at,.75,ot),d.add(zt),this.wheels.push({m:zt,r:.75})}for(let ot of[-1,1]){let at=F(Be("rod",()=>new Fe(.2,.32,3.4)),new Ot({color:14278117,metalness:.9,roughness:.25}));at.position.set(2*ot,1.3,.55),d.add(at),this.rods.push({m:at,phase:ot>0?0:Math.PI/2,cy:1.3,cz:.55})}d.userData.len=14.5,this.loco=d,this.vehicles.push(d),this.group.add(d);let Z=new wt,Tt=F(se(3.2,.6,6.2,.15),l);Tt.position.y=1.4,Z.add(Tt);let kt=F(se(4,2.2,6,.35),r);kt.position.y=2.8,Z.add(kt);let $=F(se(4.08,.3,6.08,.12),o);$.position.y=3.3,Z.add($);let _t=new wt,It=Ut(16747036,{rough:.5}),Vt=Ut(4177743,{rough:.6}),ft=Ee(9);for(let ot=0;ot<16;ot++){let at=new wt,zt=F(Be("carrot",()=>new Le(.32,1.5,10).rotateX(Math.PI)),It);at.add(zt);let J=F(Be("leaf",()=>new Le(.22,.6,6)),Vt);J.position.y=1,at.add(J),at.position.set((ft()-.5)*3,4.1+ft()*.5,(ft()-.5)*4.8),at.rotation.set((ft()-.5)*2.5,ft()*6,(ft()-.5)*2.5),_t.add(at)}Z.add(_t);for(let ot of[-1.8,1.8])for(let at of[-1,1]){let zt=wc(.75,u,h,.35);zt.position.set(1.7*at,.75,ot),Z.add(zt),this.wheels.push({m:zt,r:.75})}Z.userData.len=7,this.vehicles.push(Z),this.group.add(Z);let Zt=new Ot({map:C1(i),roughness:.7});for(let ot=0;ot<t.count;ot++){let at=new wt,zt=F(se(3.2,.6,9.2,.15),l);zt.position.y=1.4,at.add(zt);let J=F(se(4.1,1.7,9,.45),f);J.position.y=2.55,at.add(J);let dt=F(se(4.25,.25,9.15,.12),o);dt.position.y=3.4,at.add(dt);let ut=F(se(3.5,.2,8.4,.08),Ut(8014378,{rough:.8}),{cast:!1});ut.position.y=3.3,at.add(ut);for(let qt of[-1.85,1.85])for(let Ft of[-4.1,4.1]){let Kt=F(Be("cpost",()=>new At(.12,.12,3.6,8)),Ut(16777215,{rough:.4}));Kt.position.set(qt,5.1,Ft),at.add(Kt)}let Lt=F(se(4.6,.35,9.6,.15),Zt);Lt.position.y=7,at.add(Lt);for(let qt=0;qt<9;qt++)for(let Ft of[-1,1]){let Kt=F(Be("scallop",()=>new ve(.5,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2)),qt%2?Ut(16777215,{rough:.7}):f,{cast:!1});Kt.position.set(2.28*Ft,6.85,-4.2+qt*1.05),Kt.scale.set(.25,.6,1),at.add(Kt)}let mt=[];for(let qt of[-2.2,2]){let Ft=F(se(3.4,.5,1,.15),o);Ft.position.set(0,3.55,qt-.9),at.add(Ft);let Kt=new Ue;Kt.position.set(0,2.85,qt),at.add(Kt),mt.push(Kt)}for(let qt of[-3,3])for(let Ft of[-1,1]){let Kt=wc(.75,u,h,.35);Kt.position.set(1.7*Ft,.75,qt),at.add(Kt),this.wheels.push({m:Kt,r:.75})}at.userData.len=10,this.vehicles.push(at),this.seats.push(...mt),this.group.add(at)}this.group.traverse(ot=>{ot.isMesh&&(ot.castShadow=!0)});let me=[...this.wheels.map(ot=>ot.m),...this.rods.map(ot=>ot.m),...this.seats,this.chimneyTip,this.whistleTip];for(let ot of this.vehicles)Un(ot,me)}offsets(){let t=[],e=0;for(let n of this.vehicles){let i=n.userData.len;t.push(e+i/2),e+=i+.6}return t}animate(t,e,n){for(let r of this.wheels)r.m.rotation.x+=e*t/r.r;let i=this.wheels[0]?this.wheels[0].m.rotation.x:0;for(let r of this.rods)r.m.position.y=r.cy+Math.sin(i+r.phase)*.55,r.m.position.z=r.cz+Math.cos(i+r.phase)*.55;this.star&&(this.star.rotation.y+=t*2)}dispose(){this.group.traverse(t=>{t.isMesh&&t.geometry&&!Object.values(Xu).includes(t.geometry)&&t.geometry.dispose?.()})}};function P1(){let s=new $n;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,i=e%2?.35:.8;e?s.lineTo(Math.cos(n)*i,Math.sin(n)*i):s.moveTo(Math.cos(n)*i,Math.sin(n)*i)}let t=new si(s,{depth:.25,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return t.center(),t}function I1(){let s=ie(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="#fff",t.beginPath();for(let n=0;n<8;n++){let i=n/8*Math.PI*2,r=n%2?10:62,o=64+Math.cos(i)*r,a=64+Math.sin(i)*r;n?t.lineTo(o,a):t.moveTo(o,a)}return t.fill(),le(s,{srgb:!1})}function L1(){let s=ie(32),t=s.getContext("2d");return t.fillStyle="#fff",t.fillRect(4,8,24,16),le(s,{srgb:!1})}function D1(){let s=ie(64),t=s.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.moveTo(32,56),t.bezierCurveTo(6,38,2,22,12,13),t.bezierCurveTo(21,5,30,10,32,18),t.bezierCurveTo(34,10,43,5,52,13),t.bezierCurveTo(62,22,58,38,32,56),t.fill(),le(s,{srgb:!1})}var Gs=class{constructor(t,{texture:e=In(),additive:n=!1,depthWrite:i=!1,nearFade:r=0}={}){this.max=t,this.n=0,this.p=[];let o=new ye;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),o.setAttribute("position",new Te(this.pos,3).setUsage(Go)),o.setAttribute("color",new Te(this.col,4).setUsage(Go)),o.setAttribute("size",new Te(this.size,1).setUsage(Go)),this.mat=new De({transparent:!0,depthWrite:i,blending:n?$e:rs,uniforms:{map:{value:e},scale:{value:600},nearFade:{value:r}},vertexShader:`
        attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; uniform float nearFade;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          /* puffs close to the camera thin out, so they never fill the screen */
          if (nearFade > 0.0) vC.a *= smoothstep(nearFade * 0.35, nearFade, -mv.z);
          gl_PointSize = min(size * scale / -mv.z, 420.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        uniform sampler2D map; varying vec4 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`}),this.points=new ii(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t){this.p.length>=this.max&&this.p.shift(),this.p.push({x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,life:t.life||1,age:0,s0:t.s0??1,s1:t.s1??t.s0??1,r:t.r??1,g:t.g??1,b:t.b??1,a:t.a??1,grav:t.grav||0,drag:t.drag??.5,fadeIn:t.fadeIn??.05,hue:t.hue})}update(t,e){this.mat.uniforms.scale.value=e*.9;let n=this.p,i=0;for(let a=0;a<n.length;a++){let l=n[a];if(l.age+=t,l.age>=l.life)continue;let c=Math.exp(-l.drag*t);l.vx*=c,l.vy=l.vy*c-l.grav*t,l.vz*=c,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,n[i++]=l}n.length=i;let r=Math.min(n.length,this.max);for(let a=0;a<r;a++){let l=n[a],c=l.age/l.life;this.pos[a*3]=l.x,this.pos[a*3+1]=l.y,this.pos[a*3+2]=l.z;let h=l.r,u=l.g,f=l.b;if(l.hue!==void 0){let p=N1.setHSL((l.hue+l.age*.4)%1,.9,.62);h=p.r,u=p.g,f=p.b}this.col[a*4]=h,this.col[a*4+1]=u,this.col[a*4+2]=f;let d=Math.min(1,l.age/l.fadeIn);this.col[a*4+3]=l.a*d*(1-c)*(1-c*.3),this.size[a]=l.s0+(l.s1-l.s0)*c}let o=this.points.geometry;o.setDrawRange(0,r),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0,o.attributes.size.needsUpdate=!0}},N1=new Ct,Tc=class{constructor(t){this.steam=new Gs(420,{nearFade:34}),this.spark=new Gs(500,{texture:I1(),additive:!0}),this.confetti=new Gs(600,{texture:L1()}),this.glow=new Gs(200,{additive:!0}),this.heart=new Gs(160,{texture:D1()});for(let e of[this.steam,this.spark,this.confetti,this.glow,this.heart])t.add(e.points)}puff(t,e,n,{vx:i=0,vy:r=6,vz:o=0,big:a=1,color:l=null,hue:c}={}){let h=l||{r:1,g:1,b:1};this.steam.emit({x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vx:i+(Math.random()-.5)*2,vy:r+Math.random()*2,vz:o+(Math.random()-.5)*2,life:2.2+Math.random()*1.2,s0:1.6*a,s1:9*a,r:h.r,g:h.g,b:h.b,a:.6,drag:1.3,grav:-1.2,fadeIn:.12,hue:c})}sparkle(t,e,n,i=18,r={r:1,g:.85,b:.3},o=10){for(let a=0;a<i;a++){let l=Math.random()*Math.PI*2,c=Math.random()*Math.PI-Math.PI/2,h=o*(.4+Math.random()*.8);this.spark.emit({x:t,y:e,z:n,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.sin(c)*h+4,vz:Math.sin(l)*Math.cos(c)*h,life:.7+Math.random()*.6,s0:2.4,s1:.4,r:r.r,g:r.g,b:r.b,a:1,drag:2.2,grav:6})}this.glow.emit({x:t,y:e,z:n,life:.45,s0:4,s1:16,r:r.r,g:r.g,b:r.b,a:.8,drag:0})}confettiBurst(t,e,n,i=80,r=14){let o=[[1,.3,.37],[.25,.55,1],[1,.79,.16],[.25,.81,.43],[.65,.42,1],[1,.48,.76]];for(let a=0;a<i;a++){let l=o[a%o.length],c=Math.random()*Math.PI*2,h=r*(.3+Math.random());this.confetti.emit({x:t,y:e,z:n,vx:Math.cos(c)*h,vy:10+Math.random()*14,vz:Math.sin(c)*h,life:2.2+Math.random()*1.5,s0:.9,s1:.7,r:l[0],g:l[1],b:l[2],a:1,drag:1.4,grav:9,fadeIn:.01})}}hearts(t,e,n,i=12){for(let r=0;r<i;r++){let o=Math.random()<.5;this.heart.emit({x:t+(Math.random()-.5)*3,y:e+Math.random()*2,z:n+(Math.random()-.5)*3,vx:(Math.random()-.5)*3,vy:4+Math.random()*4,vz:(Math.random()-.5)*3,life:1.6+Math.random()*.8,s0:1.4,s1:2.6,r:1,g:o?.45:.25,b:o?.7:.35,a:1,drag:.8,grav:-.5,fadeIn:.05})}}firework(t,e,n){let i=Math.random(),r=new Ct().setHSL(i,.9,.6);for(let o=0;o<70;o++){let a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=28+Math.random()*6;this.spark.emit({x:t,y:e,z:n,vx:Math.sin(l)*Math.cos(a)*c,vy:Math.cos(l)*c,vz:Math.sin(l)*Math.sin(a)*c,life:1.4+Math.random()*.6,s0:4,s1:1,r:r.r,g:r.g,b:r.b,a:1,drag:1.6,grav:5})}this.glow.emit({x:t,y:e,z:n,life:.6,s0:20,s1:70,r:r.r,g:r.g,b:r.b,a:.9,drag:0})}update(t,e){this.steam.update(t,e),this.spark.update(t,e),this.confetti.update(t,e),this.glow.update(t,e),this.heart.update(t,e)}};var Fn=s=>440*Math.pow(2,(s-69)/12),U1=[0,2,4,5,7,9,11],F1=[0,2,3,5,7,8,10],O1=[0,2,4,7,9],Zu=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.seq=null,this.chime=0,this.chimeT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=this.musicOn?.32:0,this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?.9:0,this.music.connect(this.master),this.sfx.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.6);let i=e.createGain();i.gain.value=.22,this.verb.connect(i).connect(this.master);let r=e.sampleRate;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<r;a++)o[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,3)}return i}get t(){return this.ctx?this.ctx.currentTime:0}setMusic(t){this.musicOn=t,this.music&&this.music.gain.setTargetAtTime(t?.32:0,this.t,.2)}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?.9:0,this.t,.1)}duck(t){this.music&&this.musicOn&&this.music.gain.setTargetAtTime(.32*t,this.t,.15)}env(t,e,n,i,r,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(i,e+n),t.gain.setValueAtTime(i,e+n+r),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r+o)}tone(t,{type:e="sine",t:n=this.t,a:i=.005,peak:r=.3,hold:o=.02,rel:a=.3,out:l=this.sfx,verb:c=.3,detune:h=0,slide:u=0}={}){if(!this.ctx)return;let f=this.ctx,d=f.createOscillator();d.type=e,d.frequency.setValueAtTime(t,n),u&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t*u),n+i+o+a),d.detune.value=h;let p=f.createGain();if(this.env(p,n,i,r,o,a),d.connect(p).connect(l),c){let x=f.createGain();x.gain.value=c,p.connect(x).connect(this.verb)}d.start(n),d.stop(n+i+o+a+.05)}noise({t=this.t,dur:e=.2,peak:n=.3,filter:i="bandpass",freq:r=1200,q:o=1,freqEnd:a=0,out:l=this.sfx,a:c=.005}={}){if(!this.ctx)return;let h=this.ctx,u=h.createBufferSource();u.buffer=this.noiseBuf;let f=h.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(r,t),a&&f.frequency.exponentialRampToValueAtTime(a,t+e),f.Q.value=o;let d=h.createGain();this.env(d,t,c,n,0,e),u.connect(f).connect(d).connect(l),u.start(t,Math.random()*.5),u.stop(t+e+c+.05)}whistle(t=!1){if(!this.ctx)return;let e=this.ctx,n=t?[[0,1.1]]:[[0,.32],[.45,.7]];for(let[i,r]of n){let o=this.t+i,a=e.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(.16,o+.06),a.gain.setValueAtTime(.16,o+r),a.gain.exponentialRampToValueAtTime(1e-4,o+r+.25),a.connect(this.sfx);let l=e.createGain();l.gain.value=.5,a.connect(l).connect(this.verb);let c=e.createOscillator();c.frequency.value=5.5;let h=e.createGain();h.gain.value=6,c.connect(h);for(let u of[523.25,659.25,783.99]){let f=e.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(u*.94,o),f.frequency.exponentialRampToValueAtTime(u,o+.08),h.connect(f.detune);let d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=u*2,d.Q.value=2,f.connect(d).connect(a),f.start(o),f.stop(o+r+.35)}c.start(o),c.stop(o+r+.35),this.noise({t:o,dur:r+.1,peak:.05,freq:3e3,q:.7,a:.05})}}chuff(t=1){this.ctx&&(this.noise({dur:.16,peak:.08*t,filter:"bandpass",freq:700,freqEnd:260,q:.8}),this.noise({dur:.06,peak:.03*t,filter:"highpass",freq:3500,q:.5}))}carrot(){let t=performance.now();t-this.chimeT>1600&&(this.chime=0),this.chimeT=t;let e=[0,2,4,7,9,12,14,16,19,21,24],n=76+e[Math.min(this.chime++,e.length-1)];this.tone(Fn(n),{type:"triangle",peak:.22,rel:.35}),this.tone(Fn(n+12),{type:"sine",peak:.1,rel:.25,t:this.t+.03})}pop(){this.noise({dur:.08,peak:.35,filter:"highpass",freq:1500}),this.tone(900,{type:"sine",peak:.2,rel:.12,slide:.4})}bell(){for(let[t,e]of[[0,1568],[.32,1318.5]]){let n=this.t+t;for(let[i,r]of[[1,.2],[2.76,.07],[5.4,.04]])this.tone(e*i,{t:n,peak:r,rel:1.2,verb:.5})}}boing(){this.tone(220,{type:"sine",peak:.3,hold:.05,rel:.25,slide:2.4})}hop(){this.tone(330,{type:"triangle",peak:.15,rel:.15,slide:1.8})}cheer(){let t=this.t;[72,76,79,84].forEach((e,n)=>this.tone(Fn(e),{type:"triangle",t:t+n*.07,peak:.18,rel:.4})),this.noise({t,dur:.6,peak:.06,freq:2500,q:.4,a:.05})}click(){this.tone(1200,{type:"sine",peak:.12,rel:.05,verb:0})}move(){this.tone(700,{type:"triangle",peak:.08,rel:.06,verb:0})}moo(){let t=this.t;this.tone(130,{type:"sawtooth",t,a:.15,peak:.12,hold:.5,rel:.4,slide:.75,verb:.2}),this.tone(196,{type:"sine",t,a:.15,peak:.08,hold:.5,rel:.4,slide:.75})}baa(){if(!this.ctx)return;let t=this.ctx,e=this.t,n=t.createOscillator();n.type="sawtooth",n.frequency.value=380;let i=t.createOscillator();i.frequency.value=22;let r=t.createGain();r.gain.value=40,i.connect(r).connect(n.frequency);let o=t.createGain();this.env(o,e,.05,.1,.4,.2);let a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1200,n.connect(a).connect(o).connect(this.sfx),n.start(e),i.start(e),n.stop(e+.8),i.stop(e+.8)}neigh(){this.tone(700,{type:"sawtooth",a:.05,peak:.08,hold:.3,rel:.3,slide:.5})}animal(t){({moo:()=>this.moo(),baa:()=>this.baa(),neigh:()=>this.neigh()}[t]||(()=>this.boing()))()}whoosh(){this.noise({dur:1,peak:.25,filter:"bandpass",freq:300,freqEnd:3e3,q:1.2,a:.2}),[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Fn(t),{type:"square",t:this.t+e*.05,peak:.05,rel:.2}))}satBeeps(){this.ctx&&([1320,1760,1480,2093,1760].forEach((t,e)=>this.tone(t,{t:this.t+e*.11,type:"square",peak:.05,hold:.04,rel:.06,verb:.4})),this.tone(220,{type:"sine",peak:.12,a:.3,hold:.4,rel:.6,slide:2.5,verb:.5}))}shutter(){this.ctx&&(this.noise({dur:.04,peak:.5,filter:"highpass",freq:2500}),this.noise({t:this.t+.09,dur:.06,peak:.4,filter:"bandpass",freq:1800,q:2}),this.tone(2600,{t:this.t+.02,type:"triangle",peak:.08,rel:.05,verb:0}),this.tone(3e3,{t:this.t+.15,peak:.04,a:.02,hold:.1,rel:.5,slide:1.6,verb:.2}))}oops(){this.tone(Fn(67),{type:"triangle",peak:.15,rel:.2}),this.tone(Fn(63),{type:"triangle",peak:.15,rel:.4,t:this.t+.18})}fanfare(){let t=this.t,e=[[67,0],[72,.15],[76,.3],[79,.45],[76,.75],[79,.9],[84,1.05]];for(let[n,i]of e)this.tone(Fn(n),{type:"square",t:t+i,peak:.06,hold:.1,rel:.25}),this.tone(Fn(n),{type:"triangle",t:t+i,peak:.15,hold:.1,rel:.35});this.tone(Fn(48),{type:"triangle",t:t+1.05,peak:.2,hold:.4,rel:.8})}star(t){this.tone(Fn(79+t*5),{type:"triangle",peak:.2,rel:.6}),this.tone(Fn(91+t*5),{type:"sine",peak:.08,rel:.6,t:this.t+.04})}firework(){this.noise({dur:.5,peak:.12,filter:"lowpass",freq:600,q:.5}),this.noise({t:this.t+.05,dur:1,peak:.05,filter:"highpass",freq:5e3,q:.5})}play(t){if(this.stopMusic(),!this.ctx)return;let e={key:0,tempo:110,voice:"marimba",minor:!1,pentatonic:!1,...t},n=Ee(e.key*31+e.tempo),i=e.pentatonic?O1:e.minor?F1:U1,r=60+e.key-(e.key>6?12:0),o=e.minor?[0,5,3,4]:[0,4,5,3],a=60/e.tempo/2,l=x=>{let m=i.length,g=Math.floor(x/m);return i[(x%m+m)%m]+g*12},c=[],h=4;for(let x=0;x<16;x++)n()<.25?c.push(null):(h+=Math.round((n()-.5)*3),h=Math.max(0,Math.min(10,h)),c.push(h));let u=[1,0,1,1,1,0,1,0],f={step:0,next:this.t+.1,timer:0,s:e},d=(x,m,g,v)=>{let M=Fn(x),_=this.music;switch(e.voice){case"steel":this.tone(M,{t:m,type:"sine",peak:v,rel:g*2.2,out:_,verb:.4}),this.tone(M*2.01,{t:m,type:"sine",peak:v*.4,rel:g,out:_,verb:.2});break;case"koto":this.tone(M,{t:m,type:"triangle",peak:v,rel:g*2.5,out:_,verb:.5,slide:.995}),this.tone(M*3,{t:m,type:"sine",peak:v*.2,rel:g*.6,out:_});break;case"accordion":this.tone(M,{t:m,type:"sawtooth",peak:v*.3,a:.03,hold:g*.6,rel:.12,out:_,detune:6,verb:.2}),this.tone(M,{t:m,type:"square",peak:v*.18,a:.03,hold:g*.6,rel:.12,out:_,detune:-6});break;case"guitar":this.tone(M,{t:m,type:"triangle",peak:v,rel:g*3,out:_,verb:.4}),this.tone(M*2,{t:m,type:"sawtooth",peak:v*.07,rel:g*1.2,out:_});break;case"bell":this.tone(M,{t:m,type:"sine",peak:v*.9,rel:g*4,out:_,verb:.8}),this.tone(M*2.76,{t:m,type:"sine",peak:v*.15,rel:g*2,out:_,verb:.8});break;case"pluck":this.tone(M,{t:m,type:"sawtooth",peak:v*.25,rel:g*1.4,out:_,verb:.5}),this.tone(M,{t:m,type:"sine",peak:v*.7,rel:g*1.8,out:_});break;default:this.tone(M,{t:m,type:"sine",peak:v,rel:g*1.6,out:_,verb:.35}),this.tone(M*4,{t:m,type:"sine",peak:v*.12,rel:g*.3,out:_})}},p=()=>{for(;f.next<this.t+.25;){let x=f.step,m=f.next,g=Math.floor(x/8)%4,v=o[g],M=x%8,_=Math.floor(x/32)%4;if(M===0||M===4||M===6&&n()<.5){let E=r-24+l(v+(M===4?4:0));this.tone(Fn(E),{t:m,type:"triangle",peak:.28,hold:a*.8,rel:.12,out:this.music,verb:0})}if(M%2===1&&_!==3)for(let E of[0,2,4]){let S=r-12+l(v+E);this.tone(Fn(S),{t:m,type:"triangle",peak:.035,hold:.04,rel:.12,out:this.music,verb:.1})}if(_!==1||M%2===0){let E=(g*8+M)%16+(g>=2,0),S=c[E];if(S!==null&&u[M]&&!(_===2&&g===3&&M>3)){let y=r+l(S+(_===2?2:0));d(y,m,a,.13)}}(M===0||M===4)&&this.tone(110,{t:m,type:"sine",peak:.25,rel:.12,slide:.4,out:this.music,verb:0}),(M===2||M===6)&&this.noise({t:m,dur:.1,peak:.07,filter:"bandpass",freq:1800,q:.7,out:this.music}),this.noise({t:m,dur:.03,peak:M%2?.02:.035,filter:"highpass",freq:7e3,q:.5,out:this.music}),f.step++,f.next+=a}};f.timer=setInterval(p,60),p(),this.seq=f}stopMusic(){this.seq&&clearInterval(this.seq.timer),this.seq=null}},nt=new Zu,Rc=null,qu=null,Nr=null,na=null,Yu=0,$u=new Map;function im(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim()}function ju(){return qu||(qu=fetch("voice/index.json").then(s=>s.ok?s.json():{}).catch(()=>({})).then(s=>Rc=s)),qu}ju();function sm(s){return $u.has(s)||$u.set(s,fetch(`voice/${s}.mp3`).then(t=>t.arrayBuffer()).then(t=>new Promise((e,n)=>nt.ctx.decodeAudioData(t,e,n))).catch(()=>null)),$u.get(s)}function rm(s){ju().then(()=>{if(nt.ctx)for(let t of s){let e=Rc[im(t)];e&&sm(e)}})}function B1(){if(Nr){try{Nr.stop()}catch{}Nr=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}function re(s,t){let e=++Yu;if(!Rc){ju().then(()=>{e===Yu&&re(s,t)});return}let n=Rc[im(s)];if(n&&nt.ctx){B1(),sm(n).then(i=>{if(e!==Yu)return;if(!i)return nm(s,t);let r=nt.ctx;na||(na=r.createGain(),na.gain.value=1.15,na.connect(nt.master));let o=r.createBufferSource();o.buffer=i,o.connect(na),o.start(),Nr=o,nt.duck(.4),o.onended=()=>{Nr===o&&(Nr=null,nt.duck(1))}});return}nm(s,t)}var Ac=null;function nm(s,{pitch:t=1.25,rate:e=.95}={}){try{if(window.BunnyNative&&window.BunnyNative.speak){window.BunnyNative.speak(s);return}let n=window.speechSynthesis;if(!n)return;if(!Ac){let r=n.getVoices();Ac=r.find(o=>/en[-_]US/i.test(o.lang)&&/female|samantha|google us/i.test(o.name))||r.find(o=>/^en/i.test(o.lang))||null}n.cancel();let i=new SpeechSynthesisUtterance(s);Ac&&(i.voice=Ac),i.pitch=t,i.rate=e,n.speak(i)}catch{}}var om={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",W:"up",S:"down",A:"left",D:"right",Enter:"ok"," ":"ok",NumpadEnter:"ok",z:"ok",Z:"ok",t:"turbo",T:"turbo",x:"turbo",X:"turbo",Shift:"turbo",c:"camera",C:"camera",y:"camera",Y:"camera",Escape:"back",Backspace:"back",BrowserBack:"back",GoBack:"back",p:"back",P:"back"},k1={19:"up",20:"down",21:"left",22:"right",23:"ok",66:"ok",160:"ok",96:"ok",4:"back",97:"back",111:"back",108:"back",99:"turbo",103:"turbo",105:"turbo",90:"turbo",100:"camera",102:"camera",104:"camera",89:"camera",82:"camera",109:"camera",106:"ok",107:"ok",85:"ok",126:"ok",127:"ok"},Ju=class{constructor(){this.down=new Set,this.listeners=[],this.lastDevice="touch",this.pads={},window.addEventListener("keydown",t=>{let e=om[t.key];e&&(t.preventDefault(),this.lastDevice="keys",!t.repeat&&this.press(e))}),window.addEventListener("keyup",t=>{let e=om[t.key];e&&this.release(e)}),window.nativeKey=(t,e)=>{let n=k1[t];return n?(this.lastDevice="remote",e?this.press(n):this.release(n),!0):!1},window.addEventListener("pointerdown",()=>{this.lastDevice="touch"},{capture:!0,passive:!0})}press(t){if(!this.down.has(t)){this.down.add(t);for(let e of this.listeners)e(t)}}emit(t){this.lastDevice="touch";for(let e of this.listeners)e(t)}release(t){this.down.delete(t)}held(t){return this.down.has(t)}on(t){return this.listeners.push(t),()=>this.listeners=this.listeners.filter(e=>e!==t)}poll(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=this.pads[e.index]||(this.pads[e.index]={}),i=a=>e.buttons[a]&&e.buttons[a].pressed,r=e.axes||[],o={ok:i(0),back:i(1)||i(9),turbo:i(2)||i(5)||i(7),camera:i(3)||i(4)||i(6),up:i(12)||r[1]<-.6,down:i(13)||r[1]>.6,left:i(14)||r[0]<-.6,right:i(15)||r[0]>.6};for(let a in o)o[a]&&!n[a]&&(this.lastDevice="pad",this.press(a)),!o[a]&&n[a]&&this.release(a),n[a]=o[a]}}bind(t,e){let n=r=>{r.preventDefault(),this.lastDevice="touch",this.press(e),t.classList.add("pressed")},i=r=>{r.preventDefault(),this.release(e),t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i)}},On=new Ju;var am="bunnyExpress.v1",Ku=[{id:"addison",name:"Addison",mode:"big",fur:"white",bow:!0,blurb:"Big Engineer"},{id:"sophie",name:"Sophie",mode:"little",fur:"cream",bow:!0,blurb:"Little Engineer"},{id:"grownup",name:"Grown-up",mode:"big",fur:"brown",bow:!1,blurb:"Expert Engineer",hard:!0}];function z1(){return{carrots:0,stars:{},best:{},owned:["engine:red","cars:blue","chimney:classic","count:2","face:on","steam:white","driver:white"],look:ea(),postcards:[]}}var wi;function Cc(){if(wi)return wi;try{wi=JSON.parse(localStorage.getItem(am))||{}}catch{wi={}}return wi.profiles=wi.profiles||{},wi.settings={music:!0,sfx:!0,...wi.settings||{}},wi}function Vi(){try{localStorage.setItem(am,JSON.stringify(wi))}catch{}}function us(s){let t=Cc();t.profiles[s]||(t.profiles[s]=z1());let e=t.profiles[s];return e.look={...ea(),...e.look},e}function Ur(){return Cc().settings}function lm(){return Cc().last||null}function cm(s){Cc().last=s,Vi()}function Qu(s){return Object.values(s.stars).reduce((t,e)=>t+e,0)}var Pc,Ic;function H1(){if(Pc)return Pc;let s=ie(256,128),t=s.getContext("2d");t.fillStyle="#0d2a6b",t.fillRect(0,0,256,128);for(let e=0;e<8;e++)for(let n=0;n<16;n++){let i=30+(n*7+e*13)%5*6;t.fillStyle=`rgb(${i*.4},${i*.9},${i*2.6+40})`,t.fillRect(n*16+1,e*16+1,14,14),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(n*16+2,e*16+2,5,2)}return t.strokeStyle="#c9b067",t.lineWidth=3,t.strokeRect(1,1,254,126),Pc=le(s),Pc}function hm(){if(Ic)return Ic;let s=ie(128,128),t=s.getContext("2d");t.fillStyle="#e0a82a",t.fillRect(0,0,128,128);for(let e=0;e<140;e++){let n=Math.random()*128,i=Math.random()*128,r=3+Math.random()*12;t.fillStyle=Math.random()<.5?"rgba(255,240,170,0.35)":"rgba(120,70,0,0.25)",t.beginPath(),t.moveTo(n,i),t.lineTo(n+r,i+r*.3),t.lineTo(n+r*.2,i+r),t.fill()}return Ic=le(s),Ic}function Lc(s,t){let e=new Ot({map:H1(),roughness:.3,metalness:.5,side:Oe,emissive:661568,emissiveIntensity:.6});return F(new Fe(s,.08,t),e)}function G1(s,t,e){let n=new Ot({map:hm(),roughness:.35,metalness:.75,color:16777215});return F(se(s,t,e,Math.min(s,t,e)*.12,2),n)}function td(s=16724804){let t=new wt,e=F(new ve(.16,10,8),new bn({color:s})),n=new Mn(new pn({map:In(),color:s,transparent:!0,depthWrite:!1,blending:$e}));return n.scale.setScalar(1.6),t.add(e,n),t.userData.halo=n,t}function V1(s,t,e=0,n=1){let i=Ut(16777215,{rough:.3}),r=Ut(1774896,{rough:.2});for(let a of[-1,1]){let l=F(new ve(.26*n,16,12),i);l.scale.z=.5,l.position.set(a*.42*n,e+.15*n,t);let c=F(new ve(.15*n,12,10),r);c.position.set(a*.42*n,e+.15*n,t+.1*n);let h=F(new ve(.05*n,8,6),i);h.position.set(a*.42*n+.05*n,e+.21*n,t+.22*n),s.add(l,c,h)}let o=F(new je(.22*n,.05*n,6,16,Math.PI),r);o.rotation.z=Math.PI,o.position.set(0,e-.18*n,t+.02),s.add(o);for(let a of[-1,1]){let l=F(new ve(.12*n,10,8),Ut(16748464,{rough:.6}));l.scale.z=.3,l.position.set(a*.7*n,e-.12*n,t),s.add(l)}}function Fr(s="camera",t=16736168){let e=new wt,n=new wt;e.add(n);let i=[],r=[],o=Ut(16052974,{rough:.45,metal:.1}),a=Ut(12041416,{rough:.35,metal:.6}),l=Ut(t,{rough:.35}),c=null;if(s==="station"){let h=F(new Fe(14,.45,.45),a);n.add(h);for(let p of[-1,1]){let x=new wt;x.position.x=p*6.2;for(let g of[-1,1])for(let v of[-.7,.7]){let M=Lc(1.2,5.2);M.position.set(v,0,g*3),x.add(M)}n.add(x),i.push(x);let m=F(new Fe(.1,1.6,2.6),Ut(16777215,{rough:.8}));m.position.set(p*3,-1.1,0),n.add(m)}let u=new At(.55,.55,1,16),f=[[0,0,0,4.2,"z",o],[0,0,2.6,2.2,"z",l],[0,0,-2.4,2.4,"z",o],[1.3,0,.6,2.2,"x",o],[-1.3,0,-.4,2,"x",o]];for(let[p,x,m,g,v,M]of f){let _=F(u,M);_.scale.y=g,_.position.set(p,x-.8,m),v==="z"?_.rotation.x=Math.PI/2:_.rotation.z=Math.PI/2,n.add(_)}let d=F(new ve(.5,14,10,0,Math.PI*2,0,Math.PI/2),new Ot({color:10477823,emissive:5814527,emissiveIntensity:.6,roughness:.1,metalness:.3}));d.position.set(0,-1.4,0),d.rotation.x=Math.PI,n.add(d);for(let[p,x]of[[-7,16724804],[7,4521847]]){let m=td(x);m.position.set(p,.3,0),n.add(m),r.push(m)}}else if(s==="telescope"){let h=F(new At(.95,.95,4.6,24),Ut(14278118,{rough:.25,metal:.85}));h.rotation.x=Math.PI/2,n.add(h);let u=F(new At(1,1,1.4,24),new Ot({map:hm(),roughness:.35,metalness:.75}));u.rotation.x=Math.PI/2,u.position.z=-2.9,n.add(u);let f=F(new At(1,1,.08,24),l);f.geometry.translate(0,0,1),f.position.set(0,0,2.3),f.rotation.x=Math.PI/2-1.1,n.add(f);let d=F(new Ln(.88,24),new bn({color:592664}));d.position.z=2.31,n.add(d);for(let x of[-1,1]){let m=Lc(3.6,1.3);m.position.set(x*2.9,0,-.6),n.add(m),i.push(m);let g=F(new At(.05,.05,1.2,6),a);g.rotation.z=Math.PI/2,g.position.set(x*1.2,0,-.6),n.add(g)}let p=td(16724804);p.position.set(0,1.05,-2),n.add(p),r.push(p)}else{let h=G1(2,2,2);n.add(h);let u=F(se(2.15,.25,2.15,.08,2),l);u.position.y=1.08,n.add(u);let f=F(se(1.7,1.5,.12,.1,2),o);if(f.position.set(0,0,1.02),n.add(f),V1(n,1.1,.05,1),s==="camera"){let x=F(new At(.55,.65,.9,20),Ut(2763320,{rough:.4,metal:.5}));x.position.y=-1.4,n.add(x),c=F(new ve(.48,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new Ot({color:7327999,emissive:2789375,emissiveIntensity:.8,roughness:.05,metalness:.4})),c.position.y=-1.82,n.add(c);for(let m of[-1,1]){let g=Lc(3.4,1.6);g.position.set(m*3,.2,0),n.add(g),i.push(g)}}else{let x=Lc(5.6,1.8);x.position.set(-4,.3,0),n.add(x),i.push(x);let m=F(new ve(.8,18,8,0,Math.PI*2,0,1),Ut(16777215,{rough:.5}));m.material.side=Oe,m.position.set(1.3,-.9,0),m.rotation.z=-2.3,n.add(m)}let d=F(new At(.04,.04,1.2,6),a);d.position.set(.6,1.7,-.4),n.add(d);let p=td(16724804);p.position.set(.6,2.35,-.4),n.add(p),r.push(p)}return e.traverse(h=>{h.isMesh&&(h.castShadow=!1)}),e.userData={spin:n,panels:i,blinks:r,lens:c,kind:s,seed:Math.random()*10},Un(e),e}function Or(s,t){let e=s.userData;e.panels.forEach((n,i)=>{n.rotation.x=Math.sin(t*.4+e.seed+i)*.25}),e.blinks.forEach((n,i)=>{let r=(t+e.seed+i*.5)%1.4<.18;n.visible=r}),e.kind!=="station"&&(e.spin.rotation.z=Math.sin(t*.7+e.seed)*.12),e.lens&&(e.lens.material.emissiveIntensity=.6+Math.sin(t*4)*.3)}var W1=398600.4418,ed=6378.137,X1=.00108263,Vs=Math.PI/180,Jn=[{id:25544,name:"Space Station",emoji:"\u{1F9D1}\u200D\u{1F680}",kind:"station",color:16765503,fact:"Astronauts live inside it!",tle:["1 25544U 98067A   26337.58623248  .00006631  00000+0  12531-3 0  9999","2 25544  51.6308 181.7467 0007407  91.4631 268.7206 15.49700788598014"]},{id:40115,name:"WorldView-3",emoji:"\u{1F4F8}",kind:"camera",color:16736168,fact:"A Vantor camera satellite, like the ones that took the pictures of our train tracks!",tle:["1 40115U 14048A   26337.55169951  .00000545  00000+0  70313-4 0  9991","2 40115  97.8606  49.9398 0001697  84.9169 275.2239 14.84941900667044"]},{id:20580,name:"Hubble Telescope",emoji:"\u{1F52D}",kind:"telescope",color:10147839,fact:"It takes pictures of faraway stars!",tle:["1 20580U 90037B   26337.23081484  .00005512  00000+0  16335-3 0  9998","2 20580  28.4752   3.7080 0001959 218.0980 141.9478 15.32486539814514"]},{id:49260,name:"Landsat 9",emoji:"\u{1F333}",kind:"camera",color:8314986,fact:"It takes pictures of forests and farms!",tle:["1 49260U 21088A   26337.46747871  .00000250  00000+0  65512-4 0  9994","2 49260  98.2109  45.4229 0001073  96.7656 263.3665 14.57104522275655"]},{id:43013,name:"NOAA-20",emoji:"\u26C5",kind:"weather",color:9097471,fact:"It watches clouds, rain and snow!",tle:["1 43013U 17073A   26337.58978000  .00000046  00000+0  42614-4 0  9997","2 43013  98.7373 275.5924 0001696 109.3368 250.7992 14.19552601468507"]},{id:48274,name:"Tiangong Station",emoji:"\u{1F3E0}",kind:"station",color:16747100,fact:"Another space house for astronauts!",tle:["1 48274U 21035A   26336.16761173  .00014622  00000+0  17984-3 0  9994","2 48274  41.4710  21.1219 0008952 336.0403  24.0018 15.59913831319400"]},{id:40697,name:"Sentinel-2A",emoji:"\u{1F5FA}\uFE0F",kind:"camera",color:12618751,fact:"It makes colorful maps of the whole world!",tle:["1 40697U 15028A   26337.58517751  .00000307  00000+0  13369-3 0  9996","2 40697  98.5652  49.9492 0001243  92.5867 267.5458 14.30822347597953"]}];function Dc(s,t){let e=+s.slice(18,20),n=parseFloat(s.slice(20,32)),i=e<57?2e3+e:1900+e,r=Date.UTC(i,0,1)+(n-1)*864e5,o=parseFloat(s.slice(33,43));return{epoch:r,i:parseFloat(t.slice(8,16))*Vs,raan:parseFloat(t.slice(17,25))*Vs,e:parseFloat("0."+t.slice(26,33).trim()),argp:parseFloat(t.slice(34,42))*Vs,M:parseFloat(t.slice(43,51))*Vs,n:parseFloat(t.slice(52,63)),ndot2:isFinite(o)?o:0}}function q1(s){return(280.46061837+360.98564736629*(s/864e5+24405875e-1-2451545))%360*Vs}function Ws(s,t,e={}){let n=(t-s.epoch)/864e5,i=s.n+2*s.ndot2*n,r=i*2*Math.PI/86400,o=Math.cbrt(W1/(r*r)),a=s.e,l=o*(1-a*a),c=1.5*X1*(ed/l)*(ed/l)*r,h=n*86400,u=s.raan-c*Math.cos(s.i)*h,f=s.argp+.5*c*(5*Math.cos(s.i)**2-1)*h,d=s.n*n+s.ndot2*n*n,p=(s.M+d*2*Math.PI)%(2*Math.PI),x=p;for(let k=0;k<8;k++)x-=(x-a*Math.sin(x)-p)/(1-a*Math.cos(x));let m=2*Math.atan2(Math.sqrt(1+a)*Math.sin(x/2),Math.sqrt(1-a)*Math.cos(x/2)),g=o*(1-a*Math.cos(x)),v=f+m,M=Math.cos(u),_=Math.sin(u),E=Math.cos(s.i),S=Math.sin(s.i),y=Math.cos(v),b=Math.sin(v),R=g*(M*y-_*b*E),A=g*(_*y+M*b*E),L=g*(b*S),D=q1(t),B=R*Math.cos(D)+A*Math.sin(D),P=-R*Math.sin(D)+A*Math.cos(D);return e.lat=Math.atan2(L,Math.hypot(B,P))/Vs,e.lon=Math.atan2(P,B)/Vs,e.alt=g-ed,e.period=1440/i,e}var um="bunnyExpress.tle";async function dm(){for(let e of Jn)e.el=e.el||Dc(e.tle[0],e.tle[1]);let s={};try{s=JSON.parse(localStorage.getItem(um))||{}}catch{}for(let e of Jn)s[e.id]&&(e.el=Dc(s[e.id][0],s[e.id][1]));if(s.at&&Date.now()-s.at<12*36e5)return!0;let t=await Promise.all(Jn.map(async e=>{try{let n=new AbortController;setTimeout(()=>n.abort(),8e3);let i=await fetch(`https://tle.ivanstanojevic.me/api/tle/${e.id}`,{signal:n.signal});if(!i.ok)return!1;let r=await i.json();return!r.line1||!r.line2?!1:(e.el=Dc(r.line1,r.line2),s[e.id]=[r.line1,r.line2],!0)}catch{return!1}}));if(t.some(Boolean)){s.at=Date.now();try{localStorage.setItem(um,JSON.stringify(s))}catch{}}return t.some(Boolean)}for(let s of Jn)s.el=Dc(s.tle[0],s.tle[1]);function Nc(s,t,e){if(s>66)return"the North Pole";if(s<-62)return"Antarctica";let n=e?e(s,t):null,i=()=>s>7&&s<18.5&&t>-92.5&&t<-77?"Central America":s>12&&t>-170&&t<-52?"North America":s<=12&&s>-57&&t>-82&&t<-34?"South America":s>35&&t>-25&&t<45?"Europe":s>-36&&s<=37&&t>-18&&t<52?"Africa":s<-10&&s>-45&&t>112&&t<155?"Australia":s>-10&&t>=45?"Asia":null,r=()=>s<-50?"the Southern Ocean":s>18&&s<31&&t>-98&&t<-80?"the Gulf of Mexico":s>9&&s<22&&t>=-90&&t<-60&&!(s<15&&t<-84)?"the Caribbean Sea":s>50&&t>-95&&t<-75?"Hudson Bay":t>-70&&t<20&&s>-50?"the Atlantic Ocean":t>=20&&t<120&&s<25?"the Indian Ocean":s>0&&t>=20&&t<45&&s<45?"the Mediterranean Sea":"the Pacific Ocean";if(n===!0)return r();let o=i();return n===!1?o||"an island":o||r()}var ia={rocks:{emoji:"\u{1FAA8}",say:"Rocks",hard:!0},log:{emoji:"\u{1FAB5}",say:"A log",hard:!0},hay:{emoji:"\u{1F33E}",say:"Hay bales",hard:!0},cones:{emoji:"\u{1F6A7}",say:"Cones",hard:!0},crates:{emoji:"\u{1F4E6}",say:"Boxes",hard:!0},mud:{emoji:"\u{1F4A9}",say:"Mud",hard:!1}},Uc={cow:"\u{1F404}",sheep:"\u{1F411}",turtle:"\u{1F422}",crab:"\u{1F980}",camel:"\u{1F42A}",goat:"\u{1F410}",horse:"\u{1F434}",deer:"\u{1F98C}",tortoise:"\u{1F422}",reindeer:"\u{1F98C}",gator:"\u{1F40A}",flamingo:"\u{1F9A9}"};function fm(s,t=1){let e=new wt,n=Ee(t*13+5);if(s==="rocks"){let i=Ut(10130828,{rough:.9,flat:!0}),r=Ut(8222573,{rough:.9,flat:!0});for(let o=0;o<5;o++){let a=.9+n()*.9,l=F(new ws(a,0),o%2?i:r);l.position.set((n()-.5)*3.2,a*.6,(n()-.5)*2),l.rotation.set(n()*3,n()*3,n()*3),e.add(l)}}else if(s==="log"){let i=Ut(9067059,{rough:.85}),r=Ut(15122570,{rough:.7}),o=F(new At(.85,.85,4.6,14),i);o.rotation.z=Math.PI/2,o.position.y=.85,e.add(o);for(let l of[-1,1]){let c=F(new At(.78,.78,.06,14),r);c.rotation.z=Math.PI/2,c.position.set(l*2.31,.85,0),e.add(c)}let a=F(new ve(.5,8,6),Ut(5226314));a.scale.set(1,.5,1.2),a.position.set(.8,1.7,.2),e.add(a)}else if(s==="hay"){let i=new Ot({map:Y1(),roughness:1});for(let[r,o]of[[-1.2,.8],[1.2,.8],[0,2.35]]){let a=F(new At(.95,.95,1.6,16),i);a.rotation.x=Math.PI/2,a.position.set(r,o,0),e.add(a)}}else if(s==="cones"){let i=Ut(16738842,{rough:.5}),r=Ut(16777215,{rough:.5});for(let a=0;a<3;a++){let l=(a-1)*1.6,c=F(new Le(.55,1.8,14),i);c.position.set(l,.95,0);let h=F(new At(.33,.4,.3,14),r);h.position.set(l,1.05,0);let u=F(new Fe(1.2,.15,1.2),i);u.position.set(l,.08,0),e.add(c,h,u)}let o=F(new Fe(4.4,.4,.15),new Ot({map:$1(),roughness:.5}));o.position.set(0,1.5,.45),e.add(o)}else if(s==="crates"){let i=new Ot({map:Z1(),roughness:.8});for(let[r,o,a,l]of[[-1.1,.8,0,1.6],[1,.75,.2,1.5],[-.1,2.3,.05,1.4]]){let c=F(new Fe(l,l,l),i);c.position.set(r,o,a),c.rotation.y=(n()-.5)*.4,e.add(c)}}else if(s==="mud"){let i=new Ot({color:7031338,roughness:.15,metalness:0}),r=F(new Ln(2.6,24),i,{cast:!1,receive:!0});r.rotation.x=-Math.PI/2,r.scale.set(1,1.3,1),r.position.y=.32,e.add(r);for(let o=0;o<4;o++){let a=F(new ve(.3+n()*.2,8,6),i,{cast:!1});a.scale.y=.35,a.position.set((n()-.5)*3,.35,(n()-.5)*3.5),e.add(a)}}return Un(e),e}function Y1(){let s=ie(64,64),t=s.getContext("2d");t.fillStyle="#e8c35a",t.fillRect(0,0,64,64);for(let e=0;e<120;e++){t.strokeStyle=Math.random()<.5?"#c99a32":"#f7dc84",t.beginPath();let n=Math.random()*64,i=Math.random()*64;t.moveTo(n,i),t.lineTo(n+8,i+(Math.random()-.5)*3),t.stroke()}return le(s)}function $1(){let s=ie(128,16),t=s.getContext("2d");for(let e=0;e<8;e++)t.fillStyle=e%2?"#ffffff":"#ff3b3b",t.beginPath(),t.moveTo(e*16,0),t.lineTo(e*16+16,0),t.lineTo(e*16+8,16),t.lineTo(e*16-8,16),t.fill();return le(s)}function Z1(){let s=ie(64,64),t=s.getContext("2d");return t.fillStyle="#c98b4a",t.fillRect(0,0,64,64),t.strokeStyle="#8a5526",t.lineWidth=6,t.strokeRect(3,3,58,58),t.beginPath(),t.moveTo(3,3),t.lineTo(61,61),t.stroke(),le(s)}function pm(){let s=new wt,t=Ut(16185074,{rough:.35}),e=Ut(16731486,{rough:.35}),n=Ut(2764090,{rough:.5,metal:.4}),i=Ut(13059631,{rough:.6,metal:.3}),r=F(new At(22,24,3,24),Ut(12170926,{rough:.9}),{receive:!0});r.position.y=1.5,s.add(r);let o=new wt;o.position.set(13,3,0);for(let[v,M]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]]){let _=F(new Fe(.6,66,.6),i);_.position.set(v,33,M),o.add(_)}for(let v=4;v<66;v+=5)for(let[M,_,E,S]of[[5.6,.4,0,-2.5],[5.6,.4,0,2.5],[.4,5.6,-2.5,0],[.4,5.6,2.5,0]]){let y=F(new Fe(M,.4,_),i);y.position.set(E,v,S),o.add(y)}for(let v of[20,40,55]){let M=F(new Fe(8,.8,1.6),i);M.position.set(-6,v,0),o.add(M)}let a=F(new Le(.4,6,6),i);a.position.y=69,o.add(a),s.add(o);let l=new wt;l.position.y=3;let c=F(new At(3.4,3.4,44,24),t);c.position.y=26,l.add(c);for(let v of[12,36]){let M=F(new At(3.45,3.45,2,24),n);M.position.y=v,l.add(M)}let h=F(new Le(3.4,11,24),e);h.position.y=53.5,l.add(h);for(let v=0;v<4;v++){let M=v/4*Math.PI*2+Math.PI/4,_=F(new Fe(.6,9,4.5),e);_.position.set(Math.cos(M)*4.2,7,Math.sin(M)*4.2),_.rotation.y=-M,l.add(_);let E=F(new At(1.2,1.2,22,14),t);E.position.set(Math.cos(M+Math.PI/4)*4.6,13,Math.sin(M+Math.PI/4)*4.6),l.add(E);let S=F(new Le(1.2,3.5,14),t);S.position.set(Math.cos(M+Math.PI/4)*4.6,25.7,Math.sin(M+Math.PI/4)*4.6),l.add(S)}let u=F(new Ln(1.5,20),new Ot({color:10477823,emissive:3842303,emissiveIntensity:.6,roughness:.1}));u.position.set(0,44,3.45),l.add(u);let f=F(new nn(4,2.6),new Ot({map:j1(),roughness:.6,side:Oe}));f.position.set(0,28,3.42),l.add(f);let d=new wt,p=new bn({color:16765803,transparent:!0,opacity:.9,blending:$e,depthWrite:!1}),x=new $t(new Le(3,16,16),p);x.rotation.x=Math.PI,x.position.y=-8;let m=new $t(new Le(1.8,10,16),new bn({color:16777215,transparent:!0,opacity:.95,blending:$e,depthWrite:!1}));m.rotation.x=Math.PI,m.position.y=-5,d.add(x,m),d.visible=!1,l.add(d);let g=new Cs(16756832,0,400,1.2);return g.position.y=-6,l.add(g),s.add(l),s.userData={rocket:l,flame:d,light:g,tower:o},Un(s,[l,d]),s}function j1(){let s=ie(64,40),t=s.getContext("2d");for(let e=0;e<7;e++)t.fillStyle=e%2?"#ffffff":"#d8303f",t.fillRect(0,e*40/7,64,40/7+1);return t.fillStyle="#28408f",t.fillRect(0,0,28,22),le(s)}var j=s=>document.getElementById(s);function ci(s){document.querySelectorAll(".screen").forEach(t=>{t.id===s?t.classList.add("on"):(!(s==="pause"||s==="results")||t.id!=="hud")&&t.classList.remove("on")})}function Wi(s){j(s).classList.remove("on")}var Fc=class{constructor(){this.items=[],this.i=0,this.active=!1,this.custom=null,On.on(t=>{if(this.active&&!(this.custom&&this.custom(t)===!0))if(t==="ok"){let e=this.items[this.i];e&&(nt.click(),e.click())}else t==="back"?this.onBack&&this.onBack():["up","down","left","right"].includes(t)&&this.move(t)})}set(t,e=0,{custom:n=null,onBack:i=null}={}){this.items=t.filter(Boolean),this.custom=n,this.onBack=i,this.active=!0,this.focus(Je(e,0,this.items.length-1))}off(){this.active=!1,this.items.forEach(t=>t.classList.remove("focus"))}focus(t){this.items.forEach(n=>n.classList.remove("focus")),this.i=t;let e=this.items[t];e&&On.lastDevice!=="touch"&&e.classList.add("focus"),e&&e.scrollIntoView&&e.closest(".shop")&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}move(t){let e=this.items[this.i];if(!e)return;let n=e.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2,o=-1,a=1e9;this.items.forEach((l,c)=>{if(c===this.i)return;let h=l.getBoundingClientRect(),u=h.left+h.width/2,f=h.top+h.height/2,d=u-i,p=f-r;if(!(t==="left"?d<-4:t==="right"?d>4:t==="up"?p<-4:p>4))return;let m=Math.abs(t==="left"||t==="right"?d:p),g=Math.abs(t==="left"||t==="right"?p:d),v=m+g*2.2;v<a&&(a=v,o=c)}),o>=0&&(nt.move(),On.lastDevice=On.lastDevice==="touch"?"keys":On.lastDevice,this.focus(o))}},Oc=class{constructor(){this.toastT=0;for(let[i,r]of[["btnUp","up"],["btnDown","down"],["btnToot","ok"],["btnTurbo","turbo"],["btnCam","camera"],["btnPause","back"],["jl","left"],["jr","right"]])On.bind(j(i),r);this.sc=j("scout").getContext("2d");let t=null,e=0,n=j("hud");window.addEventListener("pointerdown",i=>{!n.classList.contains("on")||i.target.closest("button,.lever,.jarrow,.panel")||(t=i.clientX,e=i.clientY)}),window.addEventListener("pointerup",i=>{if(t===null)return;let r=i.clientX-t,o=i.clientY-e;t=null,Math.abs(r)>30&&Math.abs(r)>Math.abs(o)&&On.emit(r<0?"left":"right")})}startLevel(t){this.g=t,document.body.classList.toggle("little",t.little);let e=j("goal");e.innerHTML="";for(let n=0;n<t.goal;n++)e.appendChild(document.createElement("i"));this.setCarrots(0,0),this.setThrottle(t.little?1:2),this.turbo(!1),this.lastPrompt=null,this.setHearts(t.hearts,t.maxHearts),j("hearts").style.display=t.little?"none":"",this.setLane(t.lane),j("btnToot").innerHTML=t.little?"\u{1F430}<span>JUMP!</span>":"\u{1F4EF}<span>TOOT!</span>",this.buildScout(t),j("nextStop").classList.remove("on"),t.mission&&this.mission(t.mission)}trip(t,e){let n=j("trip");if(!n)return;if(t==null){this.tripOn&&n.classList.remove("on"),this.tripOn=!1;return}this.tripOn||n.classList.add("on"),this.tripOn=!0,e!==this.tripIcon&&(this.tripIcon=e,j("tripPlace").textContent=e);let i=Math.round(t*1e3)/10;i!==this.tripPct&&(this.tripPct=i,j("tripFill").style.width=i+"%",j("tripLoco").style.left=`calc(${(i/100).toFixed(3)} * (100% - var(--u) * 5) + var(--u) * 2)`,n.classList.toggle("close",t>.8))}mission(t){let e=j("nextStop");if(!t){e.classList.remove("on");return}let n=t.kind==="turtle"?"\u{1F422}":"\u{1F430}",i=t.type==="baby"?"\u{1F37C}"+n:n.repeat(Math.min(4,t.members.length)),r=l=>l.place.name.replace(/^the /,""),o=l=>`<span class="dot" style="background:${ks(l.color)}">${l.place.icon}</span>`,a;t.done?a='<span class="mk">\u2B50</span><span class="mt">Mission complete!</span>':t.boarded<t.members.length?a=`<span class="mk">${t.type==="rescue"?"\u{1F198}":""}${i}</span><span class="mt">Pick up at</span>${o(t.from)}<span class="ar">\u279C</span>${o(t.dest)}`:a=`<span class="mk">${i}</span><span class="mt">Going to</span>${o(t.dest)}<b>${r(t.dest)}</b>`,e.innerHTML=a,e.classList.add("on"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}delivered(t,e,n){let i=j("goal").children[t-1];i&&(i.className="got",i.textContent=n==="turtle"?"\u{1F422}":"\u{1F430}")}setCarrots(t,e){if(j("carrotN").textContent=t,e){let n=j("carrotPlus");n.textContent=(e>0?"+":"")+e,n.className="",n.offsetWidth,n.className="show"+(e<0?" minus":"")}}setThrottle(t){document.querySelectorAll("#notches div").forEach(e=>e.classList.toggle("on",+e.dataset.n===t))}setHearts(t,e,n){let i=j("hearts"),r="";for(let o=0;o<e;o++)r+=`<span class="${o<t?"on":"off"}${n&&o===t-1?" pop":""}">${o<t?"\u2764\uFE0F":"\u{1F90D}"}</span>`;i.innerHTML=r,i.classList.remove("hurt"),i.offsetWidth,n||i.classList.add("hurt")}setLane(t){[...j("lanes").children].forEach((n,i)=>n.classList.toggle("on",i===t))}countdown(t){let e=j("countdown");e.textContent=t,e.className="countdown",e.offsetWidth,e.className="countdown on"}scoutSnap(){this.snapT=.35,(!this.g||!this.g.little)&&nt.tone(1760,{type:"sine",peak:.025,rel:.05})}turbo(t){j("speedlines").classList.toggle("on",t)}toast(t,e=""){let n=j("toast");n.textContent=`${e} ${t}`,n.classList.add("on"),this.toastT=2.6}combo(t){let e=j("combo");e.textContent=`x${t}`,e.className="combo",e.offsetWidth,e.className="combo on"+(t>=10?" party":t>=6?" hot":"")}hint(t){this.hintKind=t}prompt(t){if(t===this.lastPrompt)return;this.lastPrompt=t;let e=j("prompt"),n=document.body.classList.contains("tv"),i={station:["\u2B05\uFE0F","Left track for the station!"],left:["\u2B05\uFE0F","Go LEFT!"],right:["\u27A1\uFE0F","Go RIGHT!"],toot:["\u{1F4EF}","TOOT TOOT!"],jump:["\u2B06\uFE0F",n?"Press A to JUMP!":"Tap JUMP!"],steer:["\u2194\uFE0F",n?"Press \u25C0 \u25B6 to change tracks!":"Swipe or tap \u2B05 \u27A1 to change tracks!"],go:["\u{1F7E2}","Press \u25B2 to GO!"],cheese:["\u{1F4F8}","Say cheese! TOOT!"]};if(!t){e.classList.remove("on");return}let r=document.body.classList.contains("tv"),[o,a]=i[t];this.g&&this.g.little&&(a={toot:"Press the horn!",go:"Here we go!",station:"Station!",jump:n?"Press A to JUMP!":"Tap JUMP!",left:"Go left!",right:"Go right!",steer:"Left and right!",cheese:"Say cheese!"}[t]),!r&&t==="toot"&&(a="Tap TOOT!"),!r&&t==="cheese"&&!(this.g&&this.g.little)&&(a="Say cheese! Tap TOOT!"),e.innerHTML=`<span class="ic">${o}</span>${a}`,e.classList.add("on")}buildScout(t){let e=t.world,n=e.inner,i=t.main,r=2,o=16,a=2,l=o*2*r,c=Math.ceil(i.L/a),h=document.createElement("canvas");h.width=l,h.height=c;let u=h.getContext("2d"),f=null;try{f=e.innerCanvas.getContext("2d").getImageData(0,0,e.innerCanvas.width,e.innerCanvas.height)}catch{}let d=u.createImageData(l,c),p={},x=e.innerCanvas.width,m=e.innerCanvas.height;for(let g=0;g<c;g++){i.at(g*a,p);for(let v=0;v<l;v++){let M=o-(v+.5)/r,_=p.x+p.tz*M,E=p.z-p.tx*M,S=90,y=130,b=80;if(f){let A=Math.floor((_-n.minX)/n.size*x),L=Math.floor((E-n.minZ)/n.size*m);if(A>=0&&L>=0&&A<x&&L<m){let D=(L*x+A)*4;S=f.data[D],y=f.data[D+1],b=f.data[D+2]}}let R=((c-1-g)*l+v)*4;d.data[R]=S,d.data[R+1]=y,d.data[R+2]=b,d.data[R+3]=255}}u.putImageData(d,0,0);for(let g of[0,1,2]){let v=(o-(1-g)*gn)*r;u.fillStyle="rgba(120,90,60,0.85)",u.fillRect(v-4,0,8,c),u.fillStyle="rgba(230,230,240,0.95)",u.fillRect(v-3,0,1,c),u.fillRect(v+2,0,1,c)}this.scout={strip:h,rows:c,STEP:a,PXM:r,HALF:o,w:l}}drawScout(t){let e=this.sc,n=e.canvas.width,i=e.canvas.height,r=this.scout;if(!r)return;let o=320,a=30,l=o+a,c=i/l,h=n/r.w,u=t.cur.s-a;e.save(),e.fillStyle="#123",e.fillRect(0,0,n,i);let f=t.main.L,d=(D,B,P)=>{let k=r.rows-(D+B)/r.STEP;e.drawImage(r.strip,0,Math.max(0,k),r.w,B/r.STEP,0,P,n,B*c)},p=(u%f+f)%f,x=l,m=i;for(;x>0;){let D=Math.min(x,f-p);m-=D*c,d(p,D,m),x-=D,p=0}let g=D=>i-((D-u)%f+f)%f*c,v=D=>(r.HALF-D)*r.PXM*h;e.fillStyle="#ff9a1f";let M=t.carrotField,_=t.locoFwd.x,E=t.locoFwd.z;for(let D of M.items){if(!D.on)continue;let B=D.x-t.locoPos.x,P=D.z-t.locoPos.z,k=B*_+P*E;if(k<-20||k>o)continue;let W=B*E-P*_;Math.abs(W)>12||(e.beginPath(),e.arc(v(W+t.latCur),i-(k+a+7-t.offsets[0])*c,2.6,0,7),e.fill())}e.textAlign="center",e.textBaseline="middle";for(let D of t.stations){if(t.aheadMain(D.stopS)>o)continue;let P=g(D.stopS),k=t.hasBusiness(D);e.fillStyle=ks(D.color),e.globalAlpha=k?.9:.5,e.fillRect(0,P-14,v(gn)-10,28),e.globalAlpha=1,e.font="20px sans-serif",e.fillText("\u{1F689}",14,P)}let S=t.t;for(let D of t.rows){let B=t.aheadMain(D.s);if(!(B>o||!D.seen))for(let P of D.items){if(P.state!=="on")continue;let k=v(P.lat),W=g(D.s);P.lane===t.lane&&B<200&&!D.passed&&(e.fillStyle=`rgba(255,60,80,${.45+Math.sin(S*10)*.25})`,e.beginPath(),e.arc(k,W,17,0,7),e.fill()),e.font="22px sans-serif",e.fillText(P.animal?Uc[P.kind]||"\u2757":ia[P.kind].emoji,k,W)}}let y=t.satEvent;y&&(y.phase==="open"||y.phase==="coming")&&t.aheadMain(y.s)<o&&(e.fillStyle=`rgba(150,230,255,${.35+Math.sin(S*5)*.15})`,e.beginPath(),e.arc(n/2,g(y.s),28,0,7),e.fill());let b=i-a*c,R=v(t.latCur);e.fillStyle="#ff3d8f",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(R,b-14),e.lineTo(R-9,b+8),e.lineTo(R+9,b+8),e.closePath(),e.fill(),e.stroke();let A=S*.33%1*i,L=e.createLinearGradient(0,A-30,0,A);L.addColorStop(0,"rgba(120,230,255,0)"),L.addColorStop(1,"rgba(120,230,255,0.35)"),e.fillStyle=L,e.fillRect(0,A-30,n,30),this.snapT>0&&(e.fillStyle=`rgba(255,255,255,${this.snapT*1.6})`,e.fillRect(0,0,n,i)),e.restore()}update(t,e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&j("toast").classList.remove("on"));let n=j("powerArc");n.style.strokeDashoffset=String(119.4*(1-t.power)),j("powerRing").classList.toggle("ready",t.power>=1),j("btnTurbo").classList.toggle("ready",t.power>=1&&t.turboT<=0);let i=null;t.state==="play"&&(t.cheesePrompt?i="cheese":t.jumpPrompt?i="jump":t.dodgePrompt?i=t.dodgePrompt:t.stopPrompt?i=t.stopPrompt:t.tootPrompt?i="toot":this.hintKind==="steer"||this.hintKind==="jump"?i=this.hintKind:t.dwell&&t.dwell.phase==="ready"&&!t.little&&(i="go")),this.prompt(i),j("btnToot").classList.toggle("call",i==="toot"||i==="cheese"||i==="jump"),j("jl").classList.toggle("call",i==="left"||i==="station"),j("jr").classList.toggle("call",i==="right"),j("junction").classList.toggle("on",!t.little&&(t.state==="play"||t.state==="intro")),this.snapT>0&&(this.snapT-=e),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=1/20,this.drawScout(t))}};var mm="bunnyExpress.photos",J1=30;function gm(){try{return JSON.parse(localStorage.getItem(mm))||[]}catch{return[]}}function xm(s){let t=gm();for(t.unshift(s),t=t.slice(0,J1);t.length;)try{return localStorage.setItem(mm,JSON.stringify(t)),!0}catch{t.pop()}return!1}var Bc=class{constructor(t){this.app=t}open(t,e){this.app.mode="album",ci("album");let n=j("albumGrid"),i=gm().filter(a=>a.who===t.id);j("albumCount").textContent=i.length?`${i.length} photo${i.length>1?"s":""} from space`:"",n.innerHTML="",i.length||(n.innerHTML=`<div class="album-empty"><div>\u{1F6F0}\uFE0F</div>No space photos yet!<br><small>In a level, watch for the satellite's glowing light on the track. Drive into it and TOOT to say cheese!</small></div>`);let r=i.map((a,l)=>{let c=document.createElement("button");c.className="snap",c.style.setProperty("--tilt",`${l*37%9-4}deg`);let h=new Date(a.at);return c.innerHTML=`<img src="${a.data}" alt=""><span>${a.flag||""} ${a.name||""}<small>\u{1F6F0}\uFE0F ${a.sat||""} \xB7 ${h.toLocaleDateString()}</small></span>`,c.onclick=()=>{let u=!c.classList.contains("big");n.querySelectorAll(".snap.big").forEach(f=>f.classList.remove("big")),c.classList.toggle("big",u),nt.pop(),u&&re(`${t.name}'s train in ${a.name}, from space!`)},n.appendChild(c),c}),o=()=>{Wi("album"),e()};j("albumBack").onclick=o,this.app.nav.set([...r,j("albumBack")],0,{onBack:()=>{let a=n.querySelector(".snap.big");a?a.classList.remove("big"):o()}}),nt.whoosh()}};var sa=16,K1=170,vm=Jn.filter(s=>s.kind==="camera"),kc=class{constructor(t){this.g=t;let e=t.scene;this.pick=vm[(t.level.loop.seed||0)%vm.length],this.obj=Fr("camera",this.pick.color),this.obj.scale.setScalar(5),this.obj.visible=!1,e.add(this.obj),this.phase="idle",this.t=0,this.next=t.little?16:26,this.center=new I,this.from=new I,this.to=new I,this.taken=0,this.beamMat=new De({uniforms:{uT:{value:0},uOp:{value:0},uCol:{value:new Ct(12578815)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float a = uOp * (0.10 + 0.32 * pow(1.0 - vUv.y, 1.5)) * (0.7 + 0.3 * sin(vUv.y * 40.0 + uT * 7.0));
          a *= 0.6 + 0.4 * sin(vUv.x * 6.2832 * 6.0 - uT * 2.0) * 0.5 + 0.2;
          gl_FragColor = vec4(uCol, a);
        }`,transparent:!0,depthWrite:!1,side:Oe,blending:$e,fog:!1});let n=new At(1.4,sa,1,40,1,!0);if(n.translate(0,-.5,0),this.beam=new $t(n,this.beamMat),this.beam.visible=!1,this.beam.frustumCulled=!1,e.add(this.beam),this.spotMat=new De({uniforms:{uT:{value:0},uOp:{value:0},uIn:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform float uIn; varying vec2 vUv;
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
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),this.spot=new $t(new nn(2*sa+4,2*sa+4).rotateX(-Math.PI/2),this.spotMat),this.spot.visible=!1,this.spot.renderOrder=2,e.add(this.spot),this.skySats=[],t.world.T.night)for(let i=0;i<4;i++){let r=new Mn(new pn({map:In(),color:16774877,transparent:!0,depthWrite:!1,fog:!1,blending:$e}));r.scale.setScalar(55),e.add(r);let o=new I(Math.random()-.5,Math.random()*.3,Math.random()-.5).normalize(),a=new I().randomDirection().cross(o).normalize();this.skySats.push({sp:r,axis:o,start:a,speed:.025+Math.random()*.03,ph:Math.random()*6.28})}this.introSaid=!1}get open(){return this.phase==="open"}update(t){let e=this.g;this.t+=t,this.beamMat.uniforms.uT.value=this.t,this.spotMat.uniforms.uT.value=this.t,Or(this.obj,this.t);for(let n of this.skySats){let i=n.ph+this.t*n.speed,r=n.start.clone().applyAxisAngle(n.axis,i);n.sp.visible=r.y>.05,n.sp.position.copy(e.locoPos).addScaledVector(r,5e3)}if(e.state==="intro"){let n=e.locoPos,i=e.locoFwd,r=new I(i.z,0,-i.x);this.obj.visible=!0,this.obj.scale.setScalar(6),this.obj.position.copy(n).addScaledVector(i,-48).addScaledVector(r,26),this.obj.position.y+=1150+Math.sin(this.t)*3,this.obj.rotation.set(-1.1,Math.atan2(i.x,i.z),0),this.introSaid||(this.introSaid=!0,e.hud.toast("Zooming down from space!","\u{1F6F0}\uFE0F"),nt.satBeeps());return}if(this.introSaid===!0&&(this.introSaid="done",this.obj.visible=!1,this.obj.scale.setScalar(5),this.obj.rotation.set(0,0,0)),e.state!=="play"){e.cheesePrompt=!1;return}if(this.phase==="idle"){e.dwell||(this.next-=t),this.next<=0&&!e.dwell&&!e.cur.branch&&e.v>1&&this.begin();return}if(this.phase==="coming"){let n=as(Je(this.t0/4.5,0,1));this.t0+=t,this.obj.position.lerpVectors(this.from,this.to,n),this.obj.position.y+=Math.sin(n*Math.PI)*120,this.face(),this.t0>4.5&&(this.phase="open",this.t0=0,this.inT=0,this.wasIn=!1,nt.satBeeps(),this.beam.visible=this.spot.visible=!0);return}if(this.phase==="open"){this.t0+=t;let n=Je(this.t0/.8,0,1);this.beamMat.uniforms.uOp.value=n,this.spotMat.uniforms.uOp.value=n,this.obj.position.copy(this.to),this.obj.position.y+=Math.sin(this.t*1.3)*2,this.face(),this.placeBeam();let i=this.center,r=Math.hypot(e.midPos.x-i.x,e.midPos.z-i.z),o=Math.hypot(e.locoPos.x-i.x,e.locoPos.z-i.z),a=r<sa+3||o<sa-2;this.spotMat.uniforms.uIn.value=a?1:0,e.cheesePrompt=a,a?(this.wasIn=!0,this.inT+=t,e.little&&this.inT>.9&&this.snap()):this.wasIn?this.miss("Whoops, we zoomed past the light! It will come back soon."):this.t0>(e.little?70:50)&&this.miss("The satellite had to go. It will come back soon!");return}if(this.phase==="leaving"){this.t0+=t;let n=as(Je(this.t0/4,0,1)),i=Je(1-this.t0/.6,0,1);this.beamMat.uniforms.uOp.value=i,this.spotMat.uniforms.uOp.value=i,i<=0&&(this.beam.visible=this.spot.visible=!1),this.obj.position.lerpVectors(this.to,this.away,n),this.face(),this.t0>4&&(this.obj.visible=!1,this.phase="idle")}}begin(){let t=this.g,e=t.main,n=t.cur.s+(t.little?150:200);for(let a=0;a<4;a++){let l=!1;for(let c of t.stations)Math.abs(e.wrap(c.stopS-n+e.L/2)-e.L/2)<55&&(n+=70,l=!0);for(let c of t.rows||[])Math.abs(e.wrap(c.s-n+e.L/2)-e.L/2)<50&&(n+=60,l=!0);if(!l)break}n=e.wrap(n),this.s=n;let i=e.at(n);this.center.set(i.x,i.y,i.z),this.to.set(i.x,i.y+K1,i.z);let r=Math.random()*Math.PI*2;this.from.set(i.x+Math.cos(r)*1100,i.y+520,i.z+Math.sin(r)*1100),this.away=new I(i.x-Math.cos(r)*1300,i.y+700,i.z-Math.sin(r)*1300),this.obj.position.copy(this.from),this.obj.visible=!0,this.phase="coming",this.t0=0;let o=this.pick.name==="WorldView-3"?"World View 3":this.pick.name;t.hud.toast(`${this.pick.name} is coming to take our picture!`,"\u{1F6F0}\uFE0F"),re(t.little?"A satellite is coming! Drive into the light!":`${o} is coming to take our picture! Drive into the light and toot!`),nt.satBeeps()}face(){let t=this.g.cam.position,e=this.obj.position;this.obj.rotation.set(0,Math.atan2(t.x-e.x,t.z-e.z),0)}placeBeam(){let t=this.obj.position,e=this.center,n=t.y-1.8*5-(e.y+.3);this.beam.position.set(e.x,t.y-1.8*5,e.z),this.beam.scale.set(1,n,1),this.spot.position.set(e.x,e.y+.45,e.z)}miss(t){let e=this.g;e.cheesePrompt=!1,e.hud.toast(t,"\u{1F6F0}\uFE0F"),e.little||re(t),nt.oops(),this.leave(e.little?18:24)}leave(t){this.phase="leaving",this.t0=0,this.next=t}toot(){return this.phase!=="open"||!this.g.cheesePrompt?!1:(this.snap(),!0)}snap(){let t=this.g;t.cheesePrompt=!1;let e=this.capture();nt.shutter(),j("flash").classList.remove("on"),j("flash").offsetWidth,j("flash").classList.add("on"),this.taken++,t.addCarrots(10,"Say cheese!"),t.fx.confettiBurst(t.midPos.x,t.midPos.y+4,t.midPos.z,60,12),t.fx.sparkle(t.midPos.x,t.midPos.y+6,t.midPos.z,40,{r:.7,g:.95,b:1},16);for(let n of t.riders)n.obj&&n.obj.userData.rig&&(n.obj.userData.rig.mood="cheer");if(setTimeout(()=>{nt.cheer(),re(t.little?"Click! Say cheese!":"Click! A picture from space! Great job!")},350),e){let n=t.level;j("polImg").src=e.big,j("polText").innerHTML=`\u{1F4F8} ${n.flag} ${n.name}<small>taken by \u{1F6F0}\uFE0F ${this.pick.name}</small>`;let i=j("polaroid");i.classList.remove("in"),i.offsetWidth,i.classList.add("in"),xm({who:t.prof.id,level:n.id,name:n.name,flag:n.flag,sat:this.pick.name,data:e.small,at:Date.now()})}this.leave(t.little?40:60)}capture(){let t=this.g,e=t.app.renderer,n=e.domElement,i=n.width,r=n.height,o=t.midPos,a=new qe(30,i/r,20,4e3);a.position.set(o.x,o.y+150,o.z),a.up.copy(t.locoFwd),a.lookAt(o.x,o.y,o.z);let l=[this.beam,this.spot,this.obj],c=l.map(d=>d.visible);l.forEach(d=>{d.visible=!1});let h=t.scene.fog,u=h&&h.density;h&&(h.density=u*.2);let f=null;try{e.render(t.scene,a);let d=Math.min(i,r)*.86,p=ie(560),x=p.getContext("2d");x.drawImage(n,(i-d)/2,(r-d)/2,d,d,0,0,560,560),Q1(x,560,t,this.pick);let m=ie(320);m.getContext("2d").drawImage(p,0,0,320,320),f={big:p.toDataURL("image/jpeg",.88),small:m.toDataURL("image/jpeg",.8)}}catch{f=null}return h&&(h.density=u),l.forEach((d,p)=>{d.visible=c[p]}),f}dispose(){for(let t of[this.obj,this.beam,this.spot,...this.skySats.map(e=>e.sp)])t.parent&&t.parent.remove(t);this.g.cheesePrompt=!1}};function Q1(s,t,e,n){let i=e.level,r=i.lat-e.midPos.z/111320,o=i.lon+e.midPos.x/(111320*Math.cos(i.lat*Math.PI/180));s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let a=18,l=46;for(let[f,d,p,x]of[[a,a,1,1],[t-a,a,-1,1],[a,t-a,1,-1],[t-a,t-a,-1,-1]])s.beginPath(),s.moveTo(f,d+x*l),s.lineTo(f,d),s.lineTo(f+p*l,d),s.stroke();let c=s.createLinearGradient(0,t-90,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=c,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.textBaseline="alphabetic",s.fillText(`\u{1F6F0}\uFE0F ${n.name}`,30,t-46),s.font="500 17px Fredoka, sans-serif";let h=r>=0?"N":"S",u=o>=0?"E":"W";s.fillText(`${Math.abs(r).toFixed(4)}\xB0${h}  ${Math.abs(o).toFixed(4)}\xB0${u}`,30,t-24),s.textAlign="right",s.fillText(new Date().toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),t-30,t-24),s.textAlign="left",s.fillStyle="#ff3b5c",s.beginPath(),s.arc(t-40,40,8,0,7),s.fill()}var Mm={"Space Station":"the Space Station","WorldView-3":"Vantor's WorldView 3 satellite","Hubble Telescope":"the Hubble Telescope","Landsat 9":"Landsat 9","NOAA-20":"the NOAA weather satellite","Tiangong Station":"the Tiangong space station","Sentinel-2A":"Sentinel 2"},bm=Object.values(Mm).map(s=>`Look up! ${s[0].toUpperCase()+s.slice(1)} is flying over us! Toot to wave hello!`),tM=["the North Pole","Antarctica","Central America","North America","South America","Europe","Africa","Australia","Asia","an island","the Southern Ocean","the Gulf of Mexico","the Caribbean Sea","Hudson Bay","the Atlantic Ocean","the Indian Ocean","the Mediterranean Sea","the Pacific Ocean"],Sm=s=>`Right now it is really over ${s}!`,Em=tM.map(Sm),zc=["The astronauts wave back! Hello!","Hello up there! The satellite saw you wave!"],eM=["Space Station","WorldView-3","Tiangong Station","Hubble Telescope","Landsat 9","Sentinel-2A","NOAA-20"],ym=16,nM=new I,_m=34;function iM(s){let t=Mm[s.name]||s.name;return`Look up! ${t[0].toUpperCase()+t.slice(1)} is flying over us! Toot to wave hello!`}var Hc=class{constructor(t){this.g=t,this.list=eM.map(e=>Jn.find(n=>n.name===e)).filter(Boolean),this.k=0,this.next=t.little?40:34,this.cur=null,this.from=new I,this.to=new I}info(t){let e=Ws(t.el,Date.now()),n=2*Math.PI*(6378+e.alt)/(e.period/60);return{lat:e.lat,lon:e.lon,alt:e.alt,kmh:n,place:Nc(e.lat,e.lon,null)}}start(){let t=this.g,e=this.list[this.k++%this.list.length],n=Fr(e.kind,e.color);n.scale.setScalar(e.kind==="station"?11:13),t.scene.add(n),n.traverse(a=>{a.isMesh&&(a.material=a.material.clone(),a.material.fog=!1)});let i=new Mn(new pn({map:In(),color:e.color,transparent:!0,depthWrite:!1,blending:$e,opacity:.35}));i.scale.setScalar(3),n.add(i),n.position.copy(t.locoPos).addScaledVector(t.locoFwd,260),n.position.y+=_m,this.cur={S:e,obj:n,t:0,waved:!1,info:this.info(e)};let r=this.cur.info,o=j("skyCard");o&&(o.innerHTML=`<div class="se">${e.emoji}</div><canvas width="240" height="150"></canvas><div class="live">\u25CF LIVE</div>`,this.map=o.querySelector("canvas"),this.drawMap(),o.classList.add("on")),nt.satBeeps&&nt.satBeeps(),re(iM(e)),setTimeout(()=>{this.cur&&this.cur.S===e&&re(Sm(r.place))},5200)}drawMap(){let t=this.map,e=this.cur;if(!t||!e)return;let n=t.getContext("2d"),i=t.width,r=t.height,o=p=>{let x=Math.max(-80,Math.min(80,p))*Math.PI/180;return .5-Math.log(Math.tan(Math.PI/4+x/2))/(2*Math.PI)},a=o(70),l=o(-60),c=p=>(p+180)/360*i,h=p=>(o(p)-a)/(l-a)*r;n.fillStyle="#123a6b",n.fillRect(0,0,i,r),nd.img?n.drawImage(nd.img,0,a*256,256,(l-a)*256,0,0,i,r):nd.load(()=>this.drawMap());let u=this.g.level;n.font='22px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u{1F682}",c(u.lon),h(u.lat));let f=e.info,d=Math.floor(this.g.t*3)%2===0;n.beginPath(),n.arc(c(f.lon),h(f.lat),d?9:6,0,7),n.fillStyle="#ffd23f",n.fill(),n.lineWidth=3,n.strokeStyle="#ff3b6b",n.stroke()}toot(){let t=this.cur;if(!t||t.waved||t.t>ym-2)return;t.waved=!0;let e=this.g,n=t.obj.position;e.fx.sparkle(n.x,n.y,n.z,30,{r:1,g:.9,b:.4},30),e.fx.hearts(n.x,n.y-10,n.z,12),e.addCarrots(5),nt.cheer(),e.hud.toast(t.S.kind==="station"?"The astronauts waved back!":"The satellite saw you wave!",t.S.emoji),re(t.S.kind==="station"?zc[0]:zc[1])}update(t){let e=this.g;if(e.state!=="play")return;let n=this.cur;if(!n){this.next-=t;let c=e.dwell||e.satEvent&&e.satEvent.phase!=="idle"||e.rocket&&(e.rocket.state==="count"||e.rocket.state==="fly");this.next<=0&&!c&&(this.start(),this.next=60+Math.random()*25);return}n.t+=t,n.mapT=(n.mapT||0)-t,n.mapT<=0&&(n.mapT=.33,n.info=this.info(n.S),this.drawMap());let i=Math.min(1,n.t/ym),r=e.locoPos,o=e.locoFwd,a=nM.set(o.z,0,-o.x),l=as(i)*.3+i*.7;if(this.from.copy(n.obj.position),n.obj.position.copy(r).addScaledVector(o,330-30*l).addScaledVector(a,-300+430*l),n.obj.position.y=r.y+_m+Math.sin(l*Math.PI)*12,this.to.copy(n.obj.position).multiplyScalar(2).sub(this.from),n.obj.lookAt(this.to),Or(n.obj,e.t),i>=1){n.obj.parent&&n.obj.parent.remove(n.obj),this.cur=null;let c=j("skyCard");c&&c.classList.remove("on")}}lookAt(){return null}dispose(){this.cur&&this.cur.obj.parent&&this.cur.obj.parent.remove(this.cur.obj);let t=j("skyCard");t&&t.classList.remove("on")}},nd={img:null,loading:!1,load(s){if(this.loading)return;this.loading=!0;let t=new Image;t.crossOrigin="anonymous",t.onload=()=>{this.img=t,s()},t.onerror=()=>{this.loading=!1},t.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0"}};var sM={id:"home",name:"Home",icon:"\u{1F3E0}",home:!0},rM=[{id:"beach",name:"the Beach",icon:"\u{1F3D6}\uFE0F"},{id:"grandma",name:"Grandma's House",icon:"\u{1F475}"},{id:"playground",name:"the Playground",icon:"\u{1F6DD}"},{id:"farm",name:"the Farm",icon:"\u{1F69C}"},{id:"icecream",name:"the Ice Cream Shop",icon:"\u{1F366}"},{id:"zoo",name:"the Zoo",icon:"\u{1F9A9}"}];function Tm(s,t){let e=rM.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return[sM,...e].slice(0,s)}function Am(s,t){return(t?["baby","trip","baby","trip"]:["trip","rescue","baby","trip","rescue","baby"]).slice(0,s)}function Rm(s,t){let e=new wt,n=[],i=(r,o,a,l=0)=>(r.position.set(o,1.3,a),r.rotation.y=l,e.add(r),r);if(s.id==="home"){let r=F(new At(.15,.15,2.2,8),Ut(9067068)),o=F(se(.9,.7,1.3,.2),Ut(16736143,{rough:.4}));o.position.y=1.2,r.add(o),r.position.y=1.1,i(new wt().add(r),11,-14);let a=F(se(2.4,.08,1.6,.05),Ut(16765503,{rough:.9}),{cast:!1});i(a,12.6,8).position.y=.05}else if(s.id==="beach"){let r=F(new At(.1,.1,4.2,8),Ut(16777215));r.position.y=2.1;let o=F(new Le(2.6,1.1,12,1,!0),wm(16731486,16777215));o.position.y=4.1;let a=new wt().add(r,o);i(a,12,-14).position.y=0;let l=F(new ve(.6,20,14),wm(4164863,16765503,6,!0));i(l,10.4,-11).position.y=1.9;let c=F(se(1.6,1,1.6,.2),Ut(15914906,{rough:.95}));i(c,13.6,-10.5).position.y=1.8;let h=F(new At(4.2,4.6,.4,24),Ut(16113576,{rough:1}),{cast:!1});i(h,12,-12.5).position.y=1.1}else if(s.id==="grandma"){let r=Si({fur:en.grey,hat:"flower",size:1.15,seed:t+900});r.userData.rig.mood="wave",n.push(i(r,10.5,-12,-Math.PI/2));let o=F(new At(.7,.6,.35,18),Ut(14260814,{rough:.7})),a=F(se(1.8,.2,1.8,.08),Ut(16777215));a.position.y=1.2,o.position.y=1.5;let l=F(new At(.12,.12,1.2,8),Ut(9067068));l.position.y=.6,i(new wt().add(a,o,l),12.8,-15)}else if(s.id==="playground"){let r=new wt,o=F(se(1.4,.2,5,.08),Ut(16765503,{rough:.35}));o.position.set(0,1.6,0),o.rotation.x=-.55;let a=F(se(1.8,3.2,1.8,.15),Ut(4164863,{rough:.5}));a.position.set(0,1.6,-2.6);let l=F(new Le(1.5,1.2,4),Ut(16731486,{rough:.5}));l.position.set(0,3.8,-2.6),l.rotation.y=Math.PI/4,r.add(o,a,l),i(r,12.5,-12,Math.PI/2).position.y=1.3;let c=F(new je(1.6,.14,8,20,Math.PI),Ut(10906623));c.position.y=1.6,i(new wt().add(c),12.5,-17)}else if(s.id==="farm"){let r=Dr("cow",t+50);r.scale.setScalar(.8),n.push(i(r,12.5,-13,-Math.PI/2));let o=F(new At(.9,.9,1.3,16),Ut(15254106,{rough:1}));o.rotation.z=Math.PI/2,i(o,10.6,-17.5).position.y=2.2}else if(s.id==="icecream"){let r=F(new Le(.9,2.6,16),Ut(14260814,{rough:.7}));r.rotation.x=Math.PI,r.position.y=1.3;let o=F(new ve(1,20,14),Ut(16752580,{rough:.35}));o.position.y=3;let a=F(new ve(.85,20,14),Ut(16774108,{rough:.35}));a.position.y=4.3;let l=F(new ve(.28,12,8),Ut(14688314,{rough:.2}));l.position.y=5.2;let c=i(new wt().add(r,o,a,l),12,-13);c.scale.setScalar(1.3),c.position.y=1.4}else if(s.id==="zoo"){for(let o=0;o<2;o++){let a=Dr("flamingo",t+70+o);n.push(i(a,11+o*2.6,-13-o*2.5,-Math.PI/2))}let r=F(new At(3,3,.15,24),Ut(6277119,{rough:.1}),{cast:!1});i(r,12.2,-14).position.y=1.32}return{group:e,critters:n}}function wm(s,t,e=8,n=!1){let i=ie(128,64),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle="#"+new Ct(o%2?t:s).getHexString(),n?r.fillRect(0,o*64/e,128,64/e+1):r.fillRect(o*128/e,0,128/e+1,64);return new Ot({map:le(i),roughness:.45,side:Oe})}function Cm(){let s=new wt,t=Ut(10134453,{rough:.9}),e=[[0,0,0,1.6],[1.5,-.2,.3,1.2],[-1.5,-.1,-.2,1.3],[.4,.6,-.5,1.1],[-.6,.4,.8,1]];for(let[o,a,l,c]of e){let h=F(new ve(c,16,12),t,{cast:!1});h.position.set(o,a,l),s.add(h)}let n=[],i=Ut(7321855,{rough:.1}),r=new mn(.06,.4,2,6);for(let o=0;o<16;o++){let a=F(r,i,{cast:!1});a.position.set((Math.random()-.5)*3.6,-Math.random()*5,(Math.random()-.5)*3),s.add(a),n.push(a)}return s.userData.drops=n,s}function Pm(s,t){for(let e of s.userData.drops)e.position.y-=t*9,e.position.y<-5.5&&(e.position.y=-.8)}function Im(){let s=ie(256,128),t=s.getContext("2d");t.fillStyle="#fff8e6",t.fillRect(0,0,256,128),t.strokeStyle="#e63946",t.lineWidth=12,t.strokeRect(6,6,244,116),t.fillStyle="#e63946",t.font='bold 78px "Fredoka Variable","Fredoka",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("HELP!",128,68);let e=new $t(new nn(2.4,1.2),new Ot({map:le(s),roughness:.6,side:Oe}));e.position.y=3.2;let n=F(new At(.07,.07,3,6),Ut(9067068));return n.position.y=1.5,new wt().add(e,n)}function Lm(s){let t=new wt,e=F(se(.9,.7,.35,.1),Ut(s,{rough:.5}));e.position.y=.35;let n=F(new je(.16,.04,6,12,Math.PI),Ut(2829622));return n.position.y=.72,t.add(e,n),t}var oM=["Chase camera","Sky camera","Side camera","Satellite view","Driver view"],aM=["\u{1F3A5}","\u{1F985}","\u{1F440}","\u{1F6F0}\uFE0F","\u{1F682}"],id=[0,4,1,2,3],Dm={0:0,1:15,2:24,3:31},lM=45,cM=["rocks","log","hay","cones","crates","mud"];var hi=1024,Ti=.5,ds={red:"Red",blue:"Blue",yellow:"Yellow",green:"Green",purple:"Purple"},Gc=class{constructor(t,e,n,i){this.app=t,this.level=e,this.prof=n,this.save=us(n.id),this.little=n.mode==="little",this.hard=!!n.hard,this.world=i,this.scene=i.scene,this.hud=t.hud,this.r=Ee(e.loop.seed*7+1),this.t=0,this.time=0,this.paused=!1,this.state="intro",this.introT=0,this.delivered=0,this.deliveredKinds=[],this.carrots=0,this.carrotsGot=0,this.power=0,this.turboT=0,this.goal=this.little?3:Je(Math.round(e.goal/2),3,5),this.fx=new Tc(this.scene),this.levelIdx=Math.max(0,Cn.findIndex(a=>a.id===e.id)),this.diff=Je(this.levelIdx/(Cn.length-1)+(this.hard?.3:0),0,1.3),this.speedMul=this.little?.8:1+this.diff*.28,this.lane=i.stations.length?0:1,this.latCur=Pr[this.lane],this.roll=0,this.maxHearts=this.hard?3:4,this.hearts=this.maxHearts,this.bonks=0,this.dodged=0,this.dodgeRun=0,this.slowT=0,this.shake=0,this.scanT=1.5,this.train=new hs(this.save.look),this.scene.add(this.train.group),this.offsets=this.train.offsets(),this.main=i.net.main,this.branches=i.net.branches;let r=i.stations.length?i.stations[0].s+20-130:0;this.cur={path:this.main,branch:null,s:this.main.wrap(r)},this.v=0,this.throttle=0,this.od=2e3,this.trail=new Float32Array(hi*3),this.trailMax=this.od;let o={};for(let a=0;a<hi;a++){let l=this.od-a*Ti;this.main.at(this.cur.s-a*Ti,o),this.setTrail(l,o.x,o.y,o.z)}if(this.lastPos=new I(o.x,o.y,o.z),this.main.at(this.cur.s,o),this.lastPos.set(o.x,o.y,o.z),this.chuffAcc=0,this.idlePuff=0,this.locoPos=new I,this.locoFwd=new I(0,0,1),this.front=new I,this.midPos=new I,i.T.night){let a=new Io(16773312,900,260,.5,.6,1.4);a.position.set(0,5.5,6.5),a.target.position.set(0,0,60),this.train.loco.add(a,a.target);let l=new Cs(16767392,60,40,1.6);l.position.set(0,6,-4),this.train.loco.add(l)}this.setupStations(),this.signals=[],this.obstacles=[],this.setupHazards(),this.setupCarrots(),this.setupDecor(),this.satEvent=new kc(this),this.skyWatch=new Hc(this),this.cam=t.camera,this.camMode=0,this.camPos=new I,this.camLook=new I,this.fov=58;{let a=[...Object.values(ia).map(c=>c.say),...e.animals.map(c=>`A ${c}`)],l=this.little?["Here we go! Press the button to jump!","Jump! Press the button!","Yay! Baby is home with Mommy and Daddy!","Mommy and Daddy give baby a big hug!","Hello baby bunnies!","Hello baby turtles!"]:["Here we go! Press left and right to change tracks!","Bonk! Watch out!","Bonk! Oopsie!","Great driving!","Splash! Muddy wheels!"];for(let c of a)l.push(`${c} ahead! Go left!`,`${c} ahead! Go right!`);for(let c of this.stations)l.push(`${ds[c.colorName]} station! Go to the left track!`,`${ds[c.colorName]} station! All aboard!`,`${ds[c.colorName]} station! Everybody off!`);this.rocket&&l.push("Rocket launch! Five! Four! Three! Two! One! Blast off!");for(let c of this.stations){let h=c.place.name;l.push(`Pick them up at the ${ds[c.colorName]} station!`,`All aboard! Next stop, ${h}!`,`Mission complete! Have fun at ${h}!`);for(let u of["bunny","turtle"])l.push(`New mission! The ${u} family wants to go to ${h}!`)}for(let c of["bunny","turtle"])l.push(`Rescue mission! The ${c} family is stuck in the rain! Go save them!`,`Mission! Baby ${c} is lost! Let's take baby home to Mommy and Daddy!`);l.push("Animals on every track! Toot toot!","Almost there! Hold on, we are coming!","Almost there! Keep going!"),l.push("You saved them! Now let's take them home!","Home sweet home! Mission complete!",...bm,...zc,...Em),rm(l)}this.unsub=On.on(a=>this.onAction(a)),this.hud.startLevel(this),this.placeTrain(0),this.camLook.copy(this.locoPos),this.camPos.copy(this.locoPos).add(new I(0,1400,10))}setTrail(t,e,n,i){let r=(Math.round(t/Ti)%hi+hi)%hi;this.trail[r*3]=e,this.trail[r*3+1]=n,this.trail[r*3+2]=i}trailAt(t,e){if(t>=this.od)return e.copy(this.lastPos);let n=t/Ti,i=Math.floor(n),r=n-i,o=(i%hi+hi)%hi,a=((i+1)%hi+hi)%hi,l=this.trail;return i+1>this.trailMax/Ti?(e.set(l[o*3],l[o*3+1],l[o*3+2]),e.lerp(this.lastPos,Je((t-i*Ti)/Math.max(.01,this.od-i*Ti),0,1))):e.set(Pn(l[o*3],l[a*3],r),Pn(l[o*3+1],l[a*3+1],r),Pn(l[o*3+2],l[a*3+2],r))}setupStations(){let t=this.world,e=Tm(t.stations.length,Ee(this.level.loop.seed*3+5));this.placeCritters=[],this.stations=t.stations.map((n,i)=>{let r=Pu[i%Pu.length],o=e[i]||e[0],a=Wp(r,o.icon),l=Rm(o,i*31+7);return a.add(l.group),this.placeCritters.push(...l.critters),a.position.set(n.lx,n.y+.2,n.lz),a.rotation.y=Math.atan2(n.tx,n.tz),a.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)}),this.scene.add(a),{...n,i,colorName:r,place:o,color:gc[r],group:a,waiting:[],stopS:this.main.wrap(n.s+20)}}),this.riders=[],this.seatFree=this.train.seats.map(()=>!0),this.passengers=[],this.fading=[],this.pseed=1,this.plan=Am(this.goal,this.little),this.mission=null,this.missionN=0,this.startMission(null,!0)}startMission(t,e=!1){let n=this.plan[this.missionN%this.plan.length],i=this.missionN%2===0?"bunny":"turtle",r=this.stations,o=r.find(v=>v.place.home)||r[0],a=(v,M)=>r.filter(_=>_!==M).sort((_,E)=>this.main.wrap(_.stopS-v)-this.main.wrap(E.stopS-v)),l=t||a(this.cur.s-30)[0];n==="rescue"&&r.length<2&&(n="trip");let c;n==="rescue"&&(c=a(l.stopS,l).find(v=>v!==o)||a(l.stopS,l)[0],c===o&&(n="trip")),n!=="rescue"&&(c=l);let h;n==="rescue"?h=o:h=a(c.stopS,c)[0]||c;let u={n:this.missionN++,type:n,kind:i,from:c,dest:h,members:[],arrived:0,boarded:0,done:!1};this.mission=u;let f=this.train.seats.length,d=this.pseed;if(this.pseed+=5,n==="baby")u.members.push(this.spawnPassenger(c.i,{dest:h,kind:i,role:"baby",seed:d}));else{let v=Math.max(0,Math.min(f-2,1+(this.r()<.5?1:0))),M=f>=2?["mom","dad"]:["mom"];for(let _=0;_<v;_++)M.push("kid");if(M.forEach((_,E)=>u.members.push(this.spawnPassenger(c.i,{dest:h,kind:i,role:_,seed:d+E}))),n==="trip"){let _=Lm([16731486,4164863,16763176][u.n%3]);_.position.set(.9,-1.3,-.5),u.members[1%u.members.length].obj.add(_),u.props=[_]}else{let _=Cm();_.position.set(6.8,9.5,-6+(u.members.length-1)*1.8),c.group.add(_);let E=Im();E.position.set(5.6,1.3,-9.2),E.rotation.y=-Math.PI/2,c.group.add(E),u.cloud=_,u.sign=E}}this.hud.mission(u);let p=i,x=h.place.name,m=c===t?null:`Pick them up at the ${ds[c.colorName]} station!`,g=n==="trip"?`New mission! The ${p} family wants to go to ${x}!`:n==="rescue"?`Rescue mission! The ${p} family is stuck in the rain! Go save them!`:`Mission! Baby ${p} is lost! Let's take baby home to Mommy and Daddy!`;this.hud.toast(n==="rescue"?"Rescue mission!":"New mission!",n==="rescue"?"\u{1F198}":n==="baby"?"\u{1F37C}":h.place.icon),setTimeout(()=>{this.state==="finish"||this.state==="results"||(re(g),m&&setTimeout(()=>re(m),3800))},e?5200:400)}missionBoarded(t){t.cloud&&(t.cloud.parent&&t.cloud.parent.remove(t.cloud),t.sign.parent&&t.sign.parent.remove(t.sign),t.cloud=null),this.hud.mission(t);let e=t.dest.place.name;setTimeout(()=>re(t.type==="trip"?`All aboard! Next stop, ${e}!`:t.type==="rescue"?"You saved them! Now let's take them home!":"Let\u2019s take baby home to Mommy and Daddy!"),1200)}missionDone(t,e){t.done=!0,this.delivered++,this.deliveredKinds.push(t.kind),this.addCarrots(10),!this.little&&this.hearts<this.maxHearts&&(this.hearts++,this.hud.setHearts(this.hearts,this.maxHearts,!0));let n=e.obj.getWorldPosition(new I);this.fx.confettiBurst(n.x,n.y+3,n.z,110,12),this.fx.sparkle(n.x,n.y+3,n.z,30),this.fx.hearts(n.x,n.y+3,n.z,14),nt.cheer(),this.hud.delivered(this.delivered,this.goal,t.kind),this.hud.mission(t);let i=t.dest.place.name,r=t.type==="trip"?`Mission complete! Have fun at ${i}!`:t.type==="rescue"?"Home sweet home! Mission complete!":this.r()<.5?"Yay! Baby is home with Mommy and Daddy!":"Mommy and Daddy give baby a big hug!";setTimeout(()=>re(r),500)}spawnPassenger(t,{dest:e,kind:n="bunny",role:i="kid",seed:r=1}={}){let o=this.stations[t],a=n==="turtle",l=[en.white,en.cream,en.brown,en.grey,en.pink,en.choc],c=Math.floor(r/5),h=i==="mom"?"bow":i==="dad"?a?"sun":null:["flower",null][r%2],u=a?Qo({shell:Ei[(c+(i==="dad"?1:0))%Ei.length],seed:r,hat:h}):Si({fur:l[(c+(i==="dad"?2:0))%l.length],seed:r,hat:h,scarf:i==="dad"?4164863:null}),f=i==="baby"||i==="kid",d=Wu(e.color);d.position.set(.75,1.3,.25),u.add(d),u.traverse(x=>{x.isMesh&&(x.castShadow=!0)});let p={obj:u,balloon:d,kind:a?"turtle":"bunny",dest:e,from:o,state:"waiting",seat:-1,role:i,size:f?.6:1};if(i==="baby"){p.baby=!0,p.size=.6;let x=e.parentSlot=((e.parentSlot||0)+1)%3,m=a?Qo({shell:Ei[(r+1)%Ei.length],seed:r+100,hat:"bow",size:1.15}):Si({fur:l[r%l.length],seed:r+100,hat:"bow",size:1.15}),g=a?Qo({shell:Ei[(r+2)%Ei.length],seed:r+200,hat:"sun",size:1.25}):Si({fur:l[(r+2)%l.length],seed:r+200,scarf:4164863,size:1.25});p.parents=[m,g],[m,g].forEach((v,M)=>{v.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),v.position.set(8.2,1.3,9+x*7+M*2.6),v.rotation.y=-Math.PI/2,e.group.add(v)})}return o.waiting.push(p),this.passengers.push(p),o.group.add(u),this.layoutWaiting(o),u.scale.setScalar(.01),p.grow=0,p.mission=this.mission,p}updateMissionFx(t){let e=this.mission;e&&e.cloud&&Pm(e.cloud,t);for(let n of this.placeCritters){let i=n.userData.rig;i&&(i.eyes?Hs(n,t):ta(n,t,!1))}}updateParents(t){for(let e of this.passengers){if(!e.parents)continue;let n=this.locoPos.distanceTo(e.dest.group.position)<170&&e.state==="riding";for(let i of e.parents){let r=i.userData.rig;r&&r.mood!=="cheer"&&(r.mood=n?"wave":"look"),Hs(i,t)}}}layoutWaiting(t){t.waiting.forEach((e,n)=>{e.state==="waiting"&&(e.home=new I(6.6,1.3,-6+n*3.6),e.hopping||(e.obj.position.copy(e.home),e.obj.rotation.y=-Math.PI/2))})}setupCarrots(){let t=this.main.L;this.carrotField=new Ec(this.scene,700);let e={},n=this.r,i=this.rows,r=l=>this.stations.some(c=>this.main.wrap(l-c.s+120)<200),o=(l,c,h=0)=>{this.main.at(l,e),this.carrotField.add(e.x+e.tz*c,e.y+3.4+h,e.z-e.tx*c,{respawn:!0})};for(let l=0;l<i.length;l++){let c=i[l],h=i[(l+1)%i.length],u=this.main.wrap(h.s-c.s);if(u<60||u>400)continue;let f=[0,1,2].filter(v=>!h.items.some(M=>M.lane===v)),d=f.length?f[Math.floor(n()*f.length)]:1,p=[0,1,2][Math.floor(n()*3)],x=Math.min(9,Math.floor((u-50)/8)),m=c.s+25,g=n();for(let v=0;v<x;v++){let M=m+v*8;if(r(M))continue;let _=x>1?v/(x-1):1,E;g<.45?E=d:E=Pn(p,d,ai(.3,.75,_));let S=(1-E)*gn;o(M,S,g>.8?Math.sin(_*Math.PI)*4:0)}}this.bunches=[];let a=Math.floor(t/420);for(let l=0;l<a;l++){let c=(l+.25)*(t/a);this.main.at(c,e);let h=l%2?1:-1,u=26,f=e.x-e.tz*u*h,d=e.z+e.tx*u*h,p=new wt;for(let x=0;x<4;x++){let m=Wu([16731486,4164863,16763176,10906623,4181870][(l+x)%5]);m.position.set((x-1.5)*1.4,x%2*1.2,0),m.scale.setScalar(1.6),p.add(m)}p.position.set(f,this.world.groundAt(f,d)+9,d),this.scene.add(p),this.bunches.push({g:p,s:c,on:!0,back:0,x:f,z:d})}}setupHazards(){this.rows=[],this.pool={},this.spawnS=this.main.wrap(this.cur.s+330),this.herdN=0,this.legLen=1}legStart(){let t=this.mission,e=t&&!t.done?t.boarded<t.members.length?t.from:t.dest:null;this.legTo=e,this.legLen=e?Math.max(200,this.aheadMain(e.stopS)):1,this.almostSaid=!1}legK(){return this.legTo?Je(1-this.aheadMain(this.legTo.stopS)/this.legLen,0,1):0}clearAt(t){for(let e of this.stations)if(this.main.wrap(t-e.stopS+210)<270)return!1;for(let e of this.branches)if(this.main.wrap(t-e.sA+60)<120)return!1;return!0}spawnRows(){if(this.state!=="play"||this.cur.branch)return;let t=this.aheadMain(this.spawnS);t>this.main.L-150&&(this.spawnS=this.main.wrap(this.cur.s+160),t=160);for(let e=0;t<300&&e<6;e++){let n=this.clearAt(this.spawnS)?this.spawnPattern(this.spawnS):30;this.spawnS=this.main.wrap(this.spawnS+n),t=this.aheadMain(this.spawnS)}}spawnPattern(t){let e=this.r,n=this.legK(),i=Je(this.diff+n*.35+Math.max(0,this.missionN-1)*.07,0,1.2),r=Math.max(this.v,Dm[2]*this.speedMul);if(this.little)return this.addRow(t,[1],{animal:!1,kinds:["log","hay","rocks","cones","crates"]}),this.littleCarrots(t),Math.max(60,r*Pn(3.4,2.6,Math.min(1,i)));let o=Pn(1.8,1.1,Math.min(1,i)),a=Math.max(28,r*o),l=e();if(l<.1+i*.06&&this.missionN>=1&&this.herdN<this.missionN*2){this.herdN++;let h=this.level.animals[Math.floor(e()*this.level.animals.length)];return this.addRow(t,[0,1,2],{animal:!0,kind:h,herd:!0}),a*1.5}if(l<.3+i*.15){let h=[[0,2,0],[2,0,2],[1,0,2],[1,2,0],[0,1,2],[2,1,0],[1,0,1],[1,2,1]],u=h[Math.floor(e()*h.length)].slice(0,i>.5?3:2),f=Math.max(a*.85,r*1.15);return u.forEach((d,p)=>this.addRow(t+p*f,[0,1,2].filter(x=>x!==d),{animal:!1,carrots:!0})),f*u.length+a*.4}if(l<.55+i*.15){let h=Math.floor(e()*3);return this.addRow(t,[0,1,2].filter(u=>u!==h),{carrots:!0}),a}let c=Math.floor(e()*3);return this.addRow(t,[c],{carrots:e()<.5,walker:e()<.25+i*.3}),a*.85}addRow(t,e,{animal:n=null,kind:i=null,kinds:r=cM,herd:o=!1,carrots:a=!1,walker:l=!1}={}){let c=this.r,h={s:this.main.wrap(t),items:[],passed:!1,hit:!1,warned:!1,seen:!0,herd:o},u=this.main.at(h.s,{}),f=e.length;for(let d of e){let p=n===!0||n===null&&c()<.3,x=i;if(!x)if(p)x=this.level.animals[Math.floor(c()*this.level.animals.length)];else{let v=r.filter(M=>M!=="mud"||f===1);x=v[Math.floor(c()*v.length)]}let m=this.takeObj(x,p),g={kind:x,animal:p,lane:d,lat:(1-d)*gn,obj:m,row:h,state:"on",t:c()*6};p&&l&&f===1&&(g.moving=!0,g.phase=c()*6.28,g.speed=.7+Math.min(1,this.diff)*.5),p&&(g.alert||(g.alert=em(),this.scene.add(g.alert)),g.alert.visible=!1,m.userData.rig.mood="look"),m.rotation.set(0,Math.atan2(u.tx,u.tz)+(p?Math.PI:0)+(x==="rocks"?c()*6:0),0),h.items.push(g),this.placeHazard(g)}if(this.rows.push(h),a&&f<3&&c()<.55){let d=[0,1,2].filter(m=>!e.includes(m)),x=(1-d[Math.floor(c()*d.length)])*gn;for(let m=0;m<3;m++){let g=this.main.wrap(h.s-13+m*6);this.main.at(g,u),this.carrotField.add(u.x+u.tz*x,u.y+3.4,u.z-u.tx*x,{temp:!0,s:g})}}return h}littleCarrots(t){let e={};for(let n=0;n<5;n++){let i=this.main.wrap(t-9+n*4.5);this.main.at(i,e),this.carrotField.add(e.x,e.y+3.4+5.2+Math.sin(n/4*Math.PI)*1.6,e.z,{temp:!0,high:!0,s:i,group:-1})}}takeObj(t,e){let i=(this.pool[t]||(this.pool[t]=[])).pop();return i||(i=e?Dr(t,7+Math.floor(this.r()*50)):fm(t,Math.floor(this.r()*99)),i.traverse(r=>{r.isMesh&&r.castShadow!==!1&&(r.castShadow=!0)}),this.scene.add(i)),i.visible=!0,i.userData.hidden=!1,i}dropObj(t){t.obj.visible=!1,t.obj.userData.hidden=!0,(this.pool[t.kind]||(this.pool[t.kind]=[])).push(t.obj),t.alert&&(t.alert.visible=!1)}placeHazard(t){let e=this.main.at(t.row.s,sd),n=e.x+e.tz*t.lat,i=e.z-e.tx*t.lat;t.obj.position.set(n,e.y+(t.animal?.75:.28),i),t.alert&&t.alert.visible&&t.alert.position.set(n,e.y+8+Math.sin(this.t*5)*.4,i)}laneAt(){return Je(Math.round(1-this.latCur/gn),0,2)}steer(t){if(this.dwell||this.state!=="play")return;let e=Je(this.lane+t,0,2);if(e===this.lane){nt.tone(220,{type:"square",peak:.05,rel:.08}),this.roll+=t*-.04;return}this.lane=e,this.steerT=this.t,nt.tone(t<0?660:880,{type:"triangle",peak:.09,rel:.12}),nt.tone(t<0?520:1040,{type:"triangle",peak:.07,rel:.12,t:nt.t+.06}),this.hud.setLane(this.lane)}setupDecor(){if((this.level.props||[]).includes("rocket")){let n=this.main.L,i=this.main.wrap(this.cur.s+n*.33),r=this.main.at(i),o=pm(),a=110,l=r.x-r.tz*a,c=r.z+r.tx*a;o.position.set(l,this.world.groundAt(l,c)-.5,c),o.rotation.y=Math.atan2(r.tx,r.tz),this.scene.add(o),this.rocket={g:o,s:i,state:"wait",t:0}}if(this.families=[],this.little){let n=this.main.L,i={},r=7;for(let o=0;o<r;o++){let a=this.main.wrap(this.cur.s+(o+.6)/r*n);this.stations.some(x=>Math.abs(this.main.wrap(a-x.s+n/2)-n/2)<140)&&(a=this.main.wrap(a+170)),this.main.at(a,i);let l=o%2===1,c=new wt,h=15,u=i.x-i.tz*h,f=i.z+i.tx*h;c.position.set(u,this.world.groundAt(u,f),f),c.rotation.y=Math.atan2(i.tz,-i.tx);let d=(x,m)=>l?Qo({shell:Ei[(o+x)%Ei.length],seed:300+o*5+x,hat:x===0?"bow":x===1?"sun":null,size:m}):Si({fur:[en.white,en.brown,en.cream][x],seed:300+o*5+x,hat:x===0?"bow":null,scarf:x===1?4164863:null,size:m}),p=[d(0,1.1),d(1,1.2),d(2,.55),d(2,.5)];p.forEach((x,m)=>{x.position.set((m-1.5)*2.4,0,m>=2?1.4:0),x.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),c.add(x)}),this.scene.add(c),this.families.push({g:c,members:p,turtle:l,s:a,said:!1,jumpT:-1})}}this.critters=[];let t=this.r,e={};for(let n=0;n<10;n++){let i=t()*this.main.L;this.main.at(i,e);let r=t()<.5?-1:1,o=30+t()*40,a=e.x-e.tz*o*r,l=e.z+e.tx*o*r;if(this.world.waterY!==null&&this.world.groundAt(a,l)<this.world.waterY+1)continue;let c=n%3!==2,h=c?Si({fur:[en.white,en.brown,en.grey,en.cream][n%4],seed:50+n,size:.9}):Dr(this.level.animals[n%this.level.animals.length],60+n);h.position.set(a,this.world.groundAt(a,l),l),h.rotation.y=t()*6.28,h.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),this.scene.add(h),this.critters.push({obj:h,bunny:c,home:h.position.clone(),hopT:t()*3,jump:0,vy:0})}}onAction(t){if(!(this.paused||this.state==="results")){if(t==="back"){this.app.pause(this);return}if(this.state==="intro"){t==="ok"&&(this.introT=Math.max(this.introT,3.2));return}if(this.state!=="finish"){if(this.dwell&&this.dwell.phase==="ready"&&(t==="up"||t==="ok")){this.depart();return}if(t==="ok")this.little&&this.jump(),this.toot();else if(t==="turbo")this.tryTurbo();else if(t==="camera")this.camMode=id[(id.indexOf(this.camMode)+1)%id.length],nt.click(),this.hud.toast(oM[this.camMode],aM[this.camMode]),this.camMode===3&&(nt.satBeeps(),re("Satellite view!"));else if(t==="up"){if(this.dwell)return;this.throttle=Math.min(this.little?2:3,this.throttle+1),this.hud.setThrottle(this.throttle),nt.move()}else if(t==="down"){if(this.dwell)return;this.throttle=Math.max(1,this.throttle-1),this.hud.setThrottle(this.throttle),nt.move()}else(t==="left"||t==="right")&&(this.little?this.waveHi(t):this.steer(t==="left"?-1:1))}}}jump(){if(this.state!=="play"||this.dwell||this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<.55)return;this.jumpT=0,nt.boing(),nt.tone(520,{type:"triangle",peak:.1,rel:.25,slide:500});let t=this.locoPos;this.fx.sparkle(t.x,t.y+1,t.z,10,{r:1,g:.9,b:.5},6);for(let e of this.riders)e.obj.userData.rig&&(e.obj.userData.rig.mood="cheer")}waveHi(t){if((this.waveT||0)>this.t)return;this.waveT=this.t+.8;let e=this.train.driver.userData.rig;e.mood="wave",e.moodT=0,setTimeout(()=>{e.mood==="wave"&&(e.mood="drive")},1600);for(let i of this.riders){let r=i.obj.userData.rig;r&&(r.mood="cheer",r.moodT=0,setTimeout(()=>{r.mood==="cheer"&&(r.mood="ride")},1500))}nt.tone(t==="left"?784:988,{type:"square",peak:.07,rel:.12,verb:.1}),nt.tone(t==="left"?988:1175,{type:"square",peak:.07,rel:.12,verb:.1,t:nt.t+.13});let n=this.train.loco.getWorldPosition(Nm);this.fx.sparkle(n.x,n.y+8,n.z,10,{r:1,g:.8,b:.95},8);for(let i of this.critters)i.obj.visible&&i.obj.position.distanceTo(this.locoPos)<90&&(i.jump=.01);this.hud.toast(t==="left"?"Beep beep! \u{1F44B}":"Hello! \u{1F44B}",t==="left"?"\u{1F430}":"\u{1F422}")}toot(){nt.whistle(),this.satEvent.toot(),this.skyWatch.toot(),this.tootT=1.2;let t=this.train.whistleTip.getWorldPosition(new I);for(let e=0;e<6;e++)this.fx.puff(t.x,t.y,t.z,{vy:9,big:.5});for(let e of this.rows)if(!(this.aheadMain(e.s)>220))for(let i of e.items)i.animal&&i.state==="on"&&this.shoo(i);for(let e of this.bunches)e.on&&Math.hypot(e.x-this.locoPos.x,e.z-this.locoPos.z)<85&&(e.on=!1,e.back=60,e.g.visible=!1,nt.pop(),setTimeout(()=>nt.pop(),90),this.fx.sparkle(e.x,e.g.position.y+2,e.z,30,{r:1,g:.6,b:.9},14),this.fx.confettiBurst(e.x,e.g.position.y,e.z,40,10),this.addCarrots(4,"Pop!"));for(let e of this.critters)e.obj.position.distanceTo(this.locoPos)<120&&(e.jump=.01);for(let e of this.families)e.g.position.distanceTo(this.locoPos)<75&&e.jumpT<0&&(e.jumpT=0,this.fx.hearts(e.g.position.x,e.g.position.y+4,e.g.position.z,18),this.addCarrots(2),this.t-(this.famSaidT||-99)>6&&(this.famSaidT=this.t,re(e.turtle?"Hello baby turtles!":"Hello baby bunnies!")))}tryTurbo(){this.power>=1&&this.turboT<=0&&!this.dwell?(this.turboT=7,this.power=0,nt.whoosh(),re("Super speed!"),this.hud.turbo(!0),this.throttle<2&&(this.throttle=2),this.hud.setThrottle(this.throttle)):this.power<1&&(nt.oops(),this.hud.toast("Collect more carrots for Super Speed!","\u{1F955}"))}addCarrots(t,e){this.carrots=Math.max(0,this.carrots+t),t>0&&(this.carrotsGot+=t),this.hud.setCarrots(this.carrots,t)}shoo(t){t.state="leaving",t.t=0,t.from=t.obj.position.clone(),t.side=t.lane===0?1:t.lane===2?-1:this.r()<.5?1:-1,t.alert&&(t.alert.visible=!1),nt.animal(t.obj.userData.rig.sound),this.addCarrots(3),(!this.shooSaid||this.t-this.shooSaid>6)&&(this.shooSaid=this.t,this.hud.toast(`Bye bye, ${t.kind}! Thank you!`,Uc[t.kind]||"\u{1F49B}")),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,24)}aheadMain(t){return this.main.wrap(t-this.cur.s)}upcomingJunction(){if(this.cur.branch||!this.branches.length)return null;let t=null;for(let e of this.branches){let n=this.main.wrap(e.sA-this.cur.s);n<260&&(!t||n<t.d)&&(t={b:e,d:n})}return t}update(t){if(!this.paused){if(this.t+=t,On.poll(),this.state==="intro"&&(this.introT+=t),this.state==="intro"&&this.introT>4.2&&(this.state="play",this.throttle=2,this.hud.setThrottle(this.throttle),re(this.little?"Here we go! Press the button to jump!":"Here we go! Press left and right to change tracks!"),this.hud.hint(this.little?"jump":"steer"),setTimeout(()=>this.hud.hint(null),6e3)),this.state==="play"&&(this.time+=t),this.drive(t),this.updateStations(t),this.spawnRows(),this.updateHazards(t),this.updateTrip(),this.updateRocket(t),this.updateCarrots(t),this.updateDecor(t),this.satEvent.update(t),this.skyWatch.update(t),this.cullFar(t),this.updateCamera(t),this.fx.update(t,this.app.viewH),this.world.update(t,this.t,this.locoPos),this.world.near){let e=this.camMode===3?10:70;this.world.near.update(t,this.locoPos.x+this.locoFwd.x*e,this.locoPos.z+this.locoFwd.z*e)}for(let e of this.passengers)if(e.grow!==void 0&&e.grow<1&&(e.grow=Math.min(1,e.grow+t*2.5),e.obj.scale.setScalar(Math.max(.01,hM(e.grow))*(e.size||1))),Hs(e.obj,t),e.balloon){let n=e.balloon.userData.ball;n.position.x=Math.sin(this.t*1.7+e.obj.id)*.15,e.balloon.rotation.x=e.state==="riding"?-Math.min(.6,Math.abs(this.v)*.025):Math.sin(this.t+e.obj.id)*.06}Hs(this.train.driver,t),this.little&&this.updateParents(t),this.updateMissionFx(t),this.hud.update(this,t),this.state==="finish"&&this.updateFinish(t),this.tootT>0&&(this.tootT-=t)}}targetSpeed(){if(this.state!=="play"||this.dwell)return 0;let t=Dm[Math.max(1,this.throttle)]*this.speedMul;if(this.turboT>0&&(t=lM),this.slowT>0&&(t*=.45),this.laneAt()===0&&this.lane===0){let e=n=>Math.sqrt(6.4*Math.max(0,n));for(let n of this.stations){if(!this.hasBusiness(n))continue;let i=this.aheadMain(n.stopS);i<230&&(t=Math.min(t,e(i-2)+.6))}}return t}drive(t){let e=this.targetSpeed(),n=this.turboT>0?12:7,i=9;this.v<e?this.v=Math.min(e,this.v+(this.v<0?i:n)*t):this.v>e&&(this.v=Math.max(e,this.v-(this.v>0?i:n)*t)),Math.abs(this.v)<.02&&e===0&&(this.v=0),this.turboT>0&&(this.turboT-=t,this.turboT<=0&&this.hud.turbo(!1)),this.slowT>0&&(this.slowT-=t),this.jumpT!==null&&this.jumpT!==void 0&&(this.jumpT+=t,this.jumpT>2&&(this.jumpT=null));let r=Pr[this.lane],o=this.latCur;this.latCur=En(this.latCur,r,6.5,t),Math.abs(this.latCur-r)<.01&&(this.latCur=r),this.roll=En(this.roll,Je((this.latCur-o)/Math.max(t,.001)*.02,-.16,.16),8,t);let a=this.v*t,l=this.cur.s,c=this.cur.s+a;if(this.cur.branch){let M=this.cur.branch;c>=M.path.L?this.cur={path:this.main,branch:null,s:this.main.wrap(M.sB+(c-M.path.L))}:c<0?this.cur={path:this.main,branch:null,s:this.main.wrap(M.sA+c)}:this.cur.s=c}else{if(a>0)for(let M of this.branches){let _=this.main.wrap(M.sA-l);if(_<=a&&_>=0&&M.choice===1){this.cur={path:M.path,branch:M,s:a-_},this.hud.toast(uM(M.kind),"\u{1F308}"),nt.cheer(),c=this.cur.s;break}}this.cur.branch||(this.cur.s=this.main.wrap(c))}if(!this.cur.branch&&a>0)for(let M of this.signals)this.main.wrap(M.s-l)<=a&&M.state==="red"&&(M.state="green",M.g.userData.set("green"),M.armed=!1,nt.oops(),this.addCarrots(-3),this.hud.toast("Oops! Red light means STOP!","\u{1F6A6}"),re("Oops! Red means stop!"));this.od+=a,a>0&&this.state==="play"&&this.checkHazards(l,a),a>0&&this.cur.s<l&&(this.lap=(this.lap||0)+1);let h=this.cur.path.at(this.cur.s),u=h.x+h.tz*this.latCur,f=h.y,d=h.z-h.tx*this.latCur;if(this.od>this.trailMax){let M=this.trailMax,_=this.od;for(let E=Math.ceil((M+1e-6)/Ti)*Ti;E<=_;E+=Ti){let S=(E-(_-a))/(a||1);this.setTrail(E,Pn(this.lastPos.x,u,S),Pn(this.lastPos.y,f,S),Pn(this.lastPos.z,d,S))}this.trailMax=this.od}this.lastPos.set(u,f,d),this.placeTrain(t);let p=Math.abs(this.v);this.chuffAcc+=Math.abs(a);let x=this.train.chimneyTip.getWorldPosition(rd),m=this.save.look.steam,g=m==="pink"?{r:1,g:.75,b:.88}:m==="blue"?{r:.7,g:.85,b:1}:null,v=m==="rainbow"||this.turboT>0?this.t*.3%1:void 0;if(this.chuffAcc>2.1){this.chuffAcc=0,nt.chuff(Je(.5+p/25,.5,1.4));let M=this.locoFwd;this.fx.puff(x.x,x.y,x.z,{vx:-M.x*p*.75,vy:9+p*.3,vz:-M.z*p*.75,big:.65+p/70,color:g,hue:v})}this.idlePuff-=t,p<1&&this.idlePuff<0&&(this.idlePuff=.9,this.fx.puff(x.x,x.y,x.z,{vy:4,big:.7,color:g,hue:v})),this.train.animate(t,this.v,this.t)}placeTrain(){let t=this.train,e=Nm,n=fs;for(let r=0;r<t.vehicles.length;r++){let o=t.vehicles[r],a=o.userData.len,l=this.od-this.offsets[r];this.trailAt(l+a*.32,e),this.trailAt(l-a*.32,n),o.position.set((e.x+n.x)/2,(e.y+n.y)/2+.75,(e.z+n.z)/2);let c=0;if(this.jumpT!==null&&this.jumpT!==void 0){let h=(this.jumpT-r*.09)/.95;h>0&&h<1&&(c=Math.sin(h*Math.PI)*6.5)}o.position.y+=c,ra.set(e.x,e.y+.75+c,e.z),e.distanceToSquared(n)>.01&&o.lookAt(ra),this.roll&&o.rotateZ(this.roll*(r===0?1:.7)),r===0&&(this.locoPos.copy(o.position),this.locoFwd.set(e.x-n.x,0,e.z-n.z).normalize(),this.front.copy(o.position).addScaledVector(this.locoFwd,7))}let i=t.vehicles[t.vehicles.length-1];this.midPos.copy(this.locoPos).lerp(i.position,.5)}hasBusiness(t){return this.state!=="play"?!1:this.riders.some(e=>e.dest===t)?!0:t.waiting.some(e=>e.state==="waiting")&&this.seatFree.some(e=>e)}updateStations(t){let e=null;for(let n of this.stations){let i=this.hasBusiness(n),r=n.group.userData.ring;if(r.visible=i&&!this.dwell,r.visible){r.rotation.y+=t*1.5,r.material.opacity=.55+Math.sin(this.t*6)*.3;let c=1+Math.sin(this.t*4)*.06;r.scale.set(c,c,c),r.position.z=20}let o=this.locoPos.distanceTo(n.group.position)<160;for(let c of n.waiting)c.state==="waiting"&&(c.obj.userData.rig.mood=o?"wave":"look");if(!i||this.dwell||this.state!=="play")continue;let a=this.aheadMain(n.stopS),l=this.main.L-a;if((a<3&&Math.abs(this.v)<3.5||l<2)&&this.laneAt()===0&&this.lane===0){this.beginDwell(n);continue}a<340&&a>8&&this.lane!==0&&(e="station",n.said||(n.said=!0,re(`${ds[n.colorName]} station! Go to the left track!`)),a<(this.little?240:170)&&this.t-(this.steerT||0)>.25&&this.steer(-1)),a>500&&l>60&&(n.said=n.missed=!1),l>6&&l<60&&!n.missed&&(n.missed=!0,nt.oops(),this.hud.toast("We missed the station! Next time, the left track!","\u{1F501}"),re("Oops! We missed it. We will come around again!"))}this.dwell&&this.updateDwell(t),this.stopPrompt=e,this.little&&this.state==="play"&&!this.dwell&&!this.stations.some(i=>this.hasBusiness(i)&&this.aheadMain(i.stopS)<260)&&this.lane!==1&&this.t-(this.steerT||0)>2&&this.steer(this.lane<1?1:-1)}beginDwell(t){this.v=0,this.dwell={st:t,t:0,queue:[],phase:"arrive"},this.throttle<0&&(this.throttle=0),this.throttle=0,this.hud.setThrottle(0),nt.bell();let e=this.riders.filter(o=>o.dest===t),n=this.dwell.queue;e.forEach(o=>n.push({type:"off",p:o}));let i=t.waiting.filter(o=>o.state==="waiting"),r=this.seatFree.filter(o=>o).length+e.length;for(let o of i){if(r<=0)break;n.push({type:"on",p:o}),r--}re(e.length?`${ds[t.colorName]} station! Everybody off!`:`${ds[t.colorName]} station! All aboard!`),this.hud.hint(null)}updateDwell(t){let e=this.dwell;if(e.t+=t,e.busy)return;if(e.wait>0){e.wait-=t;return}if(e.t<.5)return;let n=e.queue.shift();if(n){e.busy=!0,n.type==="off"?this.hopOff(n.p,e.st,()=>{e.busy=!1,e.wait=.05}):this.hopOn(n.p,e.st,()=>{e.busy=!1,e.wait=.05});return}if(e.phase!=="ready"){if(this.delivered>=this.goal){this.finish(),this.dwell=null;return}if((!this.mission||this.mission.done)&&!e.started){e.started=!0,this.startMission(e.st);let i=e.st.waiting.filter(r=>r.state==="waiting");if(i.length){for(let r of i)e.queue.push({type:"on",p:r});e.wait=1.2;return}}e.phase="ready",e.readyT=0,nt.whistle(!0),this.hud.toast("All aboard! Go go go!","\u{1F682}")}e.readyT+=t,e.readyT>(this.little?1:.9)&&this.depart()}depart(){if(!this.dwell)return;let t=this.dwell.st;t.said=!0,t.missed=!0,this.dwell=null,this.throttle=2,this.v=Math.max(this.v,8),this.legStart(),this.hud.setThrottle(this.throttle),this.hud.hint(null)}hopOn(t,e,n){let i=this.seatFree.findIndex(o=>o);if(i<0)return n();this.seatFree[i]=!1,t.state="boarding",e.waiting=e.waiting.filter(o=>o!==t);let r=this.train.seats[i];t.seat=i,t.obj.userData.rig.mood="cheer",this.tween(t.obj,r,.5,5,()=>{t.state="riding",t.obj.userData.rig.mood="ride",t.obj.rotation.set(0,0,0),t.obj.scale.setScalar(t.size||1);let o=t.mission;o&&++o.boarded===o.members.length&&this.missionBoarded(o),t.balloon.position.set(2.3*(t.seat%2?1:-1),1.4,-.6),this.riders.push(t),nt.hop(),n()}),nt.boing()}hopOff(t,e,n){this.seatFree[t.seat]=!0,this.riders=this.riders.filter(r=>r!==t),t.state="leaving";let i=new Ue;if(t.parents){let r=t.parents[0].position,o=t.parents[1].position;i.position.set((r.x+o.x)/2-1.2,1.3,(r.z+o.z)/2)}else i.position.set(7.4+(this.r()-.5)*2,1.3,-14+this.r()*10);e.group.add(i),t.balloon.position.set(.75,1.3,.25),this.tween(t.obj,i,.5,5,()=>{if(t.obj.userData.rig.mood="cheer",t.obj.rotation.y=-Math.PI/2,t.obj.scale.setScalar(t.size||1),t.parents){for(let l of t.parents)l.userData.rig.mood="cheer",l.rotation.y=Math.PI;let a=t.parents[0].getWorldPosition(new I);this.fx.hearts(a.x,a.y+3,a.z,24),setTimeout(()=>this.fx.hearts(a.x,a.y+3,a.z,16),600),setTimeout(()=>{for(let l of t.parents)this.fading.push({o:l,t:0})},2600)}let r=t.mission;r&&++r.arrived===r.members.length?this.missionDone(r,t):(this.addCarrots(2),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,12),nt.hop());let o=t.balloon;this.scene.attach(o),this.floaters=this.floaters||[],this.floaters.push({o,t:0}),t.balloon=null,setTimeout(()=>{t.leaveT=0},1800),n()}),nt.boing()}tween(t,e,n,i,r){this.scene.attach(t);let o=t.position.clone(),a=t.quaternion.clone();this.tweens=this.tweens||[],this.tweens.push({obj:t,target:e,from:o,q0:a,t:0,dur:n,arc:i,cb:r})}updateTweens(t){if(!this.tweens)return;let e=new I,n=new He;this.tweens=this.tweens.filter(i=>{i.t+=t/i.dur;let r=Math.min(1,i.t);return i.target.getWorldPosition(e),i.target.getWorldQuaternion(n),i.obj.position.lerpVectors(i.from,e,as(r)),i.obj.position.y+=Math.sin(r*Math.PI)*i.arc,i.obj.quaternion.slerpQuaternions(i.q0,n,r),r>=1?(i.target.attach(i.obj),i.obj.position.set(0,0,0),i.obj.quaternion.identity(),i.cb&&i.cb(),!1):!0})}checkHazards(t,e){if(this.cur.branch)return;let n=7-this.offsets[0];for(let i of this.rows){if(i.passed||this.main.wrap(i.s-(t+n))>e)continue;i.passed=!0;let o=!1,a=this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<1.3;for(let l of i.items)if(l.state==="on"&&Math.abs(this.latCur-l.lat)<3.1){if(this.little&&a){let c=l.obj.position;this.fx.sparkle(c.x,c.y+4,c.z,18,{r:1,g:.9,b:.4},10),this.addCarrots(1),nt.tone(1046,{type:"triangle",peak:.08,rel:.2}),this.t-(this.wheeT||-99)>8&&(this.wheeT=this.t,this.hud.toast("Wheee! Over it!","\u{1F998}"));continue}if(this.t<(this.safeT||0))continue;o=!0,this.hitHazard(l)}!o&&i.items.some(l=>l.state==="on"&&!this.little)&&(this.dodged++,this.dodgeRun++,this.dodgeRun%5===0?(this.addCarrots(5),nt.fanfare(),this.hud.toast(`${this.dodgeRun} dodges in a row! +5`,"\u2B50"),re(this.dodgeRun>=10?"Wow! Super driver!":"Great driving!")):Math.abs(this.latCur-i.items[0].lat)<6.5&&nt.tone(1320,{type:"triangle",peak:.06,rel:.1}))}}hitHazard(t){let e=t.obj.position;if(this.turboT>0){t.state="fly",t.t=0,t.vel=new I((this.r()-.5)*18,22,0).addScaledVector(this.locoFwd,30),this.fx.confettiBurst(e.x,e.y+2,e.z,50,10),this.fx.sparkle(e.x,e.y+2,e.z,30,{r:1,g:.9,b:.3},12),nt.pop(),this.addCarrots(2),this.hud.toast("SMASH! Super speed!","\u{1F4A5}"),this.shake=.5;return}if(t.kind==="mud"){this.slowT=2.2;for(let i=0;i<10;i++)this.fx.puff(e.x+(this.r()-.5)*4,e.y+1,e.z+(this.r()-.5)*4,{vy:6,big:.8,color:{r:.45,g:.3,b:.15}});nt.boing(),this.hud.toast("Splash! Muddy!","\u{1F4A6}"),re("Splash! Muddy wheels!"),this.shake=.35;return}this.bonks++,this.dodgeRun=0,this.safeT=this.t+1.4,this.v*=.35,this.slowT=1.6,this.shake=1,t.state="fly",t.t=0,t.vel=new I(0,16,0).addScaledVector(this.locoFwd,14).add(new I((this.r()-.5)*16,0,(this.r()-.5)*16)),t.alert&&(t.alert.visible=!1),nt.oops(),nt.boing(),t.animal&&nt.animal(t.obj.userData.rig.sound),this.fx.sparkle(e.x,e.y+3,e.z,30,{r:1,g:1,b:.6},10);for(let i=0;i<6;i++)this.fx.puff(e.x,e.y+1,e.z,{vy:5,big:.9});let n=this.train.driver.userData.rig;if(n.mood="cheer",this.little){this.hud.toast("Bonk! Oopsie!","\u{1F648}"),re("Bonk! Oopsie!");return}if(this.addCarrots(-3),this.hearts--,this.hud.setHearts(this.hearts,this.maxHearts),this.hearts<=0){this.fail();return}this.hud.toast(this.hearts===1?"Bonk! Last heart, be careful!":"Bonk! Watch out!","\u{1F4A5}"),re(this.hearts===1?"Bonk! Last heart! Be careful!":"Bonk! Watch out!")}updateHazards(t){let e=null,n=!1,i=Math.max(95,Math.abs(this.v)*4.6);if(this.scanT-=t,this.scanT<=0&&this.state==="play"){this.scanT=3,this.hud.scoutSnap();for(let l of this.rows)this.aheadMain(l.s)<460&&(l.seen=!0)}for(let l of this.rows){let c=this.aheadMain(l.s),h=this.main.L-c;if(h<400&&h>0&&(l.passed=!0),l.passed&&h>90){for(let u of l.items)this.dropObj(u);l.dead=!0;continue}for(let u of l.items)if(u.t+=t,u.state==="on"){if(u.animal){let f=!!u.moving;if(ta(u.obj,t,f),u.moving&&c<420){let p=Math.sin(u.t*u.speed+u.phase);u.lat=Je(p*1.25,-1,1)*gn,u.lane=Je(Math.round(1-u.lat/gn),0,2),this.placeHazard(u);let x=this.main.at(l.s,sd);u.obj.rotation.y=Math.atan2(x.tz,-x.tx)*(Math.cos(u.t*u.speed+u.phase)>0?1:-1)}let d=c<260&&!l.passed;u.alert&&(u.alert.visible=d,d&&u.alert.position.set(u.obj.position.x,u.obj.position.y+7+Math.sin(this.t*5)*.4,u.obj.position.z)),d&&c<200&&(n=!0)}}else if(u.state==="fly")u.vel.y-=40*t,u.obj.position.addScaledVector(u.vel,t),u.obj.rotation.x+=t*6,u.obj.rotation.z+=t*4,u.t>1.6&&(u.state="gone",u.obj.visible=!1);else if(u.state==="leaving"){let f=Math.min(1,u.t/1.2),d=this.main.at(l.s,sd),p=(2+26*f)*u.side;u.obj.position.set(u.from.x+d.tz*p,Pn(u.from.y,this.world.groundAt(u.from.x+d.tz*p,u.from.z-d.tx*p),f)+Math.sin(f*Math.PI)*5,u.from.z-d.tx*p),u.obj.rotation.y=Math.atan2(d.tz*u.side,-d.tx*u.side),ta(u.obj,t,!0),f>=1&&(u.state="gone")}if(!l.passed&&c<i&&c>12&&!e){let u=l.items.filter(f=>f.state==="on"&&f.lane===this.lane);u.length&&(e={row:l,h:u[0],d:c})}}this.rows.some(l=>l.dead)&&(this.rows=this.rows.filter(l=>!l.dead));let r=!1;for(let l of this.rows){if(!l.herd||l.passed||!l.items.some(h=>h.state==="on"))continue;this.aheadMain(l.s)<230&&(r=!0,!l.warned&&this.state==="play"&&(l.warned=!0,re("Animals on every track! Toot toot!"),this.hud.toast("Toot the whistle!","\u{1F4EF}"),nt.satBeeps()))}let o=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let l of this.rows){if(l.passed)continue;let c=this.aheadMain(l.s);c>8&&c<50&&(o=!0,!l.warned&&this.t-(this.jumpSaidT||-99)>7&&(l.warned=!0,this.jumpSaidT=this.t,re("Jump! Press the button!")))}this.hazJump=o,this.tootPrompt=n||r;let a=null;if(e&&this.state==="play"&&!this.dwell){let l=new Set(e.row.items.filter(u=>u.state==="on").map(u=>u.lane)),c=[0,1,2].filter(u=>!l.has(u)).sort((u,f)=>Math.abs(u-this.lane)-Math.abs(f-this.lane)),h=c.length?c[0]:this.lane;if(a=h<this.lane?"left":h>this.lane?"right":null,!e.row.warned&&a){e.row.warned=!0;let u=e.h,f=u.animal?`A ${u.kind}`:ia[u.kind].say;u.animal&&u.moving?re(`${f} is walking on the tracks! Watch out!`):re(`${f} ahead! Go ${a}!`),nt.satBeeps()}}this.dodgePrompt=a}updateTrip(){let t=this.mission;if(!t||t.done||this.dwell||this.state!=="play"){this.hud.trip(null);return}(!this.legTo||this.legTo!==(t.boarded<t.members.length?t.from:t.dest))&&this.legStart();let e=this.aheadMain(this.legTo.stopS);this.hud.trip(this.legK(),this.legTo.place.icon),!this.almostSaid&&e<420&&this.legLen>600&&(this.almostSaid=!0,re(t.boarded<t.members.length?"Almost there! Hold on, we are coming!":"Almost there! Keep going!"))}updateRocket(t){let e=this.rocket;if(!e)return;let n=this.aheadMain(e.s),i=e.g.userData;if(e.t+=t,e.state==="wait")this.state==="play"&&n<520&&n>120&&(e.state="count",e.t=0,re("Rocket launch! Five! Four! Three! Two! One! Blast off!"),this.hud.toast("Rocket launch! Look!","\u{1F680}"));else if(e.state==="count"){let r=5-Math.floor(e.t*.95);if(r!==e.shown&&r>=1&&(e.shown=r,this.hud.countdown(String(r)),nt.tone(660,{type:"square",peak:.08,rel:.15})),e.t>5.3){e.state="fly",e.t=0,e.vy=0,i.flame.visible=!0,this.hud.countdown("BLAST OFF! \u{1F680}"),nt.whoosh(),nt.firework(),this.shake=.8,this.addCarrots(5);for(let o of this.riders)o.obj.userData.rig&&(o.obj.userData.rig.mood="cheer")}}else if(e.state==="fly"){e.vy+=t*(6+e.t*6),i.rocket.position.y+=e.vy*t,i.rocket.rotation.z=Math.min(.5,e.t*.02),i.flame.scale.set(1+Math.sin(this.t*40)*.12,1+Math.sin(this.t*33)*.2+Math.min(1.5,e.t*.1),1),i.light.intensity=3e5;let r=i.rocket.getWorldPosition(fs);e.smoke=(e.smoke||0)-t,e.smoke<=0&&(e.smoke=.05,this.fx.puff(r.x+(this.r()-.5)*6,r.y-6,r.z+(this.r()-.5)*6,{vy:-4,vx:(this.r()-.5)*20,vz:(this.r()-.5)*20,big:3+Math.min(3,e.t*.4)})),e.t<3&&this.r()<.3&&nt.chuff(.4),e.t>26&&(e.state="gone",i.rocket.visible=!1,i.light.intensity=0)}else e.state==="gone"&&n>900&&this.main.L-n>700&&(e.state="wait",e.shown=0,i.rocket.position.y=3,i.rocket.rotation.z=0,i.rocket.visible=!0,i.flame.visible=!1)}updateCarrots(t){let e=this.carrotField,n=this.front;for(let r of e.items){if(!r.on)continue;let o=r.x-n.x,a=r.z-n.z,l=r.y-(n.y+2);o*o+a*a<12&&Math.abs(l)<(this.little?3.4:8)&&(r.on=!1,r.back=45,this.addCarrots(1),this.power=Math.min(1,this.power+.07),nt.carrot(),this.combo=this.t-(this.comboT||-9)<1.6?(this.combo||0)+1:1,this.comboT=this.t,this.combo>=3&&this.hud.combo(this.combo),this.combo===10&&(this.addCarrots(5,"Carrot party!"),this.hud.toast("CARROT PARTY! +5","\u{1F955}"),re("Carrot party!"),nt.fanfare(),this.fx.confettiBurst(r.x,r.y+2,r.z,80,12)),this.fx.sparkle(r.x,r.y,r.z,12,{r:1,g:.6,b:.15},8),this.power>=1&&!this.powerSaid&&(this.powerSaid=!0,re("Super speed is ready!"),this.hud.toast("Super Speed ready!","\u26A1")))}this.power<1&&(this.powerSaid=!1);let i=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let r of e.items){if(!r.on||!r.high)continue;let o=this.aheadMain(r.s);if(o>14&&o<60){i=!0,this.jumpSaidG!==r.group&&this.t-(this.jumpSaidT||-99)>14&&(this.jumpSaidG=r.group,this.jumpSaidT=this.t,re("Jump! Press the button!"));break}}this.jumpPrompt=i||this.hazJump,this.pruneT=(this.pruneT||0)-t,this.pruneT<=0&&(this.pruneT=1,e.items=e.items.filter(r=>!r.temp||r.on&&this.aheadMain(r.s)<this.main.L-40)),e.update(t);for(let r of this.bunches)r.on?(r.g.position.y+=Math.sin(this.t*1.3+r.s)*.01,r.g.rotation.y=Math.sin(this.t*.5+r.s)*.3):(r.back-=t,r.back<=0&&(r.on=!0,r.g.visible=!0))}updateDecor(t){this.updateTweens(t);for(let e of this.families){let n=e.g.position.distanceTo(this.locoPos);if(e.g.visible=n<320,!e.g.visible)continue;let i=this.aheadMain(e.s);!e.said&&i<150&&i>40&&this.state==="play"&&(e.said=!0,re(e.turtle?"Look! A turtle family! Press the button to say hi!":"Look! A bunny family! Press the button to say hi!")),i>600&&this.main.L-i>200&&(e.said=!1),e.members.forEach((r,o)=>{let a=r.userData.rig;if(a&&(a.mood=n<90?e.jumpT>=0?"cheer":"wave":"look"),Hs(r,t),e.jumpT>=0){let l=(e.jumpT-o*.12)/.6;r.position.y=l>0&&l<1?Math.sin(l*Math.PI)*(o>=2?2.2:1.4):0}}),e.jumpT>=0&&(e.jumpT+=t,e.jumpT>1.6&&(e.jumpT=-1))}for(let e of this.critters)if(e.obj.visible&&(e.bunny?(Hs(e.obj,t),e.hopT-=t,e.hopT<0&&e.jump<=0&&(e.hopT=1.5+Math.random()*3,e.jump=.01,e.obj.rotation.y+=(Math.random()-.5)*2)):ta(e.obj,t,!1),e.jump>0)){e.jump+=t/.55;let n=Math.min(1,e.jump),i=rd.set(Math.sin(e.obj.rotation.y),0,Math.cos(e.obj.rotation.y));e.bunny&&e.obj.position.addScaledVector(i,t*6),e.obj.position.distanceTo(e.home)>25&&(e.obj.rotation.y+=Math.PI);let r=this.world.groundAt(e.obj.position.x,e.obj.position.z);e.obj.position.y=r+Math.sin(n*Math.PI)*2.2,n>=1&&(e.jump=0)}for(let e of this.passengers)if(e.leaveT!==void 0){e.leaveT+=t;let n=e.leaveT/.6;e.obj.scale.setScalar(Math.max(.001,1-n)),n>=1&&(e.obj.parent&&e.obj.parent.remove(e.obj),e.leaveT=void 0,e.state="gone")}this.passengers=this.passengers.filter(e=>e.state!=="gone"),this.fading=(this.fading||[]).filter(e=>{e.t+=t;let n=e.t/.7;return e.o.position.y+=t*2,e.o.scale.setScalar(Math.max(.001,(e.s0||(e.s0=e.o.scale.x))*(1-n))),n>=1?(e.o.parent&&e.o.parent.remove(e.o),!1):!0}),this.floaters&&(this.floaters=this.floaters.filter(e=>(e.t+=t,e.o.position.y+=t*6,e.o.position.x+=Math.sin(e.t*2)*t*2,e.t>8?(e.o.parent&&e.o.parent.remove(e.o),!1):!0)))}cullFar(t){if(this.cullT=(this.cullT||0)-t,this.cullT>0)return;this.cullT=.2;let e=this.cam.position,n=this.camMode===3?380:this.app.renderer.userData.quality==="low"?230:300,i=n*n,r=o=>o.getWorldPosition(fs).distanceToSquared(e)<i;for(let o of this.critters)o.obj.visible=r(o.obj);for(let o of this.passengers)o.state!=="riding"&&(o.obj.visible=r(o.obj));for(let o of this.rows){let a=this.aheadMain(o.s),l=a<600||this.main.L-a<120;for(let c of o.items)(c.state==="on"||c.state==="leaving")&&(c.obj.visible=l&&r(c.obj))}}updateCamera(t){let e=this.locoPos,n=this.locoFwd,i=rd.set(n.z,0,-n.x),r=Math.abs(this.v),o=new I,a=new I,l=3.2;if(this.state==="finish"){let d=this.t*.25;o.set(this.midPos.x+Math.cos(d)*55,this.midPos.y+22,this.midPos.z+Math.sin(d)*55),a.copy(this.midPos).y+=4,l=2}else if(this.dwell)o.copy(this.midPos).addScaledVector(i,-30).addScaledVector(n,-2),o.y+=24,a.copy(this.midPos).addScaledVector(i,7),a.y+=1,l=2.2;else if(this.camMode===1)o.copy(e).addScaledVector(n,-62),o.y+=48,a.copy(e).addScaledVector(n,30);else if(this.camMode===3)o.copy(this.midPos).addScaledVector(n,6+r*.6),o.y+=190+r*2,a.copy(this.midPos).addScaledVector(n,6+r*.6),l=2.4;else if(this.camMode===4)this.train.vehicles[0].localToWorld(o.set(-2.2,7.2,-.4)),a.copy(o).addScaledVector(n,70).addScaledVector(i,1.6),a.y-=7,l=30;else if(this.camMode===2)o.copy(e).addScaledVector(i,-26).addScaledVector(n,10),o.y+=5,a.copy(this.midPos),a.y+=3;else{let d=ra.copy(e).addScaledVector(i,-this.latCur*.55);o.copy(d).addScaledVector(n,-(30+r*.45)),o.y+=17+r*.16,a.copy(d).addScaledVector(n,28+r*1),a.y+=1.5;let p=this.skyWatch&&this.skyWatch.lookAt();p&&(fs.copy(p),fs.y=Math.min(fs.y,e.y+60),a.lerp(fs,.3));let x=this.rocket;if(x&&(x.state==="count"||x.state==="fly"&&x.t<9)){let m=x.g.userData.rocket.getWorldPosition(fs);m.y=Math.min(m.y+30,e.y+70),a.lerp(m,.22)}}if(this.state==="intro"){let d=as(Je((this.introT-.6)/3.4,0,1)),p=ra.copy(e);p.y+=1300,p.addScaledVector(n,-60),this.camPos.lerpVectors(p,o,d),this.camLook.copy(a)}else this.camPos.x=En(this.camPos.x,o.x,l,t),this.camPos.y=En(this.camPos.y,o.y,l,t),this.camPos.z=En(this.camPos.z,o.z,l,t),this.camLook.x=En(this.camLook.x,a.x,l*1.6,t),this.camLook.y=En(this.camLook.y,a.y,l*1.6,t),this.camLook.z=En(this.camLook.z,a.z,l*1.6,t);let c=this.world.groundAt(this.camPos.x,this.camPos.z);this.camPos.y<c+3&&(this.camPos.y=c+3);let h=this.camMode===4&&!this.dwell&&this.state==="play"?.35:2;if(this.cam.near!==h&&(this.cam.near=h,this.cam.updateProjectionMatrix()),this.cam.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let d=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*d,this.cam.position.y+=(Math.random()-.5)*d,this.cam.position.z+=(Math.random()-.5)*d}let u=this.camMode===3&&this.state==="play"&&!this.dwell;if(this.satK=En(this.satK||0,u?1:0,3,t),u!==this.satOn&&(this.satOn=u,document.body.classList.toggle("satcam",u)),this.cam.up.set(0,1,0).lerp(ra.copy(n).setY(0).normalize(),this.satK).normalize(),this.cam.lookAt(this.camLook),u&&(this.satAltT=(this.satAltT||0)-t,this.satAltT<=0)){this.satAltT=.25;let d=this.level,p=d.lat-e.z/111320,x=d.lon+e.x/(111320*Math.cos(d.lat*Math.PI/180));dM().textContent=`${p.toFixed(4)}\xB0${p>=0?"N":"S"}  ${Math.abs(x).toFixed(4)}\xB0${x>=0?"E":"W"}  \xB7  ${Math.round(this.camPos.y-e.y)} m up`}let f=u?44:56+(this.turboT>0?16:r*.12);this.fov=En(this.fov,f,3,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}finish(){this.state="finish",this.finishT=0,this.throttle=1,this.hud.hint(null),nt.fanfare(),re("Hooray! Every mission complete! You are a super train driver!"),this.hud.toast("You did it!","\u{1F3C6}")}fail(){this.state="finish",this.failed=!0,this.finishT=0,this.hud.hint(null),nt.oops(),re("Oh no! Out of hearts! Let\u2019s try again!"),this.hud.toast("Out of hearts!","\u{1F494}")}updateFinish(t){if(this.finishT+=t,this.failed){this.finishT>3.2&&this.state==="finish"&&(this.state="results",this.app.results(this,{fail:!0,stars:0,carrots:0,carrotsGot:this.carrotsGot,time:this.time,par:0,bonks:this.bonks,delivered:this.delivered}));return}if(this.fwT=(this.fwT||0)-t,this.fwT<0){this.fwT=.35+Math.random()*.4;let e=Math.random()*6.28,n=this.midPos;this.fx.firework(n.x+Math.cos(e)*60,n.y+50+Math.random()*30,n.z+Math.sin(e)*60),nt.firework()}if(this.finishT>6&&this.state==="finish"){this.state="results";let e=this.level,n=e.par*1.35*(this.hard?.85:1)*(this.little?1.4:1),i=1+(this.carrotsGot>=e.carrotGoal?1:0)+(this.bonks<=(this.little?99:3)?1:0),r=this.save,o=r.stars[e.id]||0;r.stars[e.id]=Math.max(o,i),r.carrots+=this.carrots,(!r.best[e.id]||this.time<r.best[e.id])&&(r.best[e.id]=Math.round(this.time)),r.postcards.includes(e.id)||r.postcards.push(e.id),Vi(),this.app.results(this,{stars:i,carrots:this.carrots,carrotsGot:this.carrotsGot,time:this.time,par:n,newBest:i>o,bonks:this.bonks,dodged:this.dodged})}}dispose(){this.unsub&&this.unsub(),this.satEvent.dispose(),this.skyWatch.dispose(),document.body.classList.remove("satcam"),this.cam.up.set(0,1,0),this.train.dispose()}};function hM(s){return 1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2)}function uM(s){return{carrots:"Carrot Lane!",beach:"Beach Run!",oasis:"Oasis Loop!",canyon:"Canyon Cutoff!",blossom:"Blossom Lane!",tortoise:"Tortoise Trail!",lights:"Starlight Loop!"}[s]||"Secret path!"}var sd={},rd=new I,Nm=new I,fs=new I,ra=new I,dM=()=>document.getElementById("satAlt");var Um=45,Fm={station:.36,telescope:.6,camera:.5,weather:.5},od=s=>106+s*.022;function Vc(s,t,e=1){let n=Hi.degToRad(s),i=Hi.degToRad(t);return new I(Math.cos(n)*Math.sin(i)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(i)*e)}var Wc=class{constructor(t){this.renderer=t,this.scene=new qn,this.scene.background=new Ct(329752),this.camera=new qe(40,1,1,5e4),this.camera.position.set(0,0,330),this.earth=new wt,this.scene.add(this.earth),this.q=new He,this.qWant=new He,this.spin=0,this.camDist=330,this.camWant=330,this.offsetX=0,this.offsetXWant=0,this.t=0;let e=new I(-.5,.45,.75).normalize();this.mat=new De({uniforms:{map:{value:null},uSun:{value:e},uHas:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vObj; varying vec3 vView;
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
        }`}),this.sphere=new $t(new ve(100,96,64),this.mat),this.earth.add(this.sphere);let n=ie(1024,512),i=n.getContext("2d"),r=i.createImageData(1024,512),o=li(5);for(let p=0;p<512;p++)for(let x=0;x<1024;x++){let m=x/1024,g=Vn(o,x/70,p/50,5)*(1-m)+Vn(o,(x-1024)/70,p/50,5)*m,v=(p*1024+x)*4,M=Math.max(0,Math.min(1,(g-.04)*3.2));r.data[v]=r.data[v+1]=r.data[v+2]=255,r.data[v+3]=M*200}i.putImageData(r,0,0),this.clouds=new $t(new ve(101.6,64,48),new vi({map:le(n),transparent:!0,depthWrite:!1,opacity:.85})),this.earth.add(this.clouds);let a=new Lo(16777215,.6),l=new yi(16777215,2.2);l.position.copy(e).multiplyScalar(500),this.scene.add(a,l);let c=new $t(new ve(112,64,48),new De({side:Ze,transparent:!0,depthWrite:!1,blending:$e,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN; varying vec3 vV; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vV)), 2.2) * 2.6; gl_FragColor = vec4(vec3(0.3,0.6,1.0)*i, i); }"}));this.scene.add(c);let h=new Float32Array(3e3*3),u=Ee(3);for(let p=0;p<3e3;p++){let x=new I(u()-.5,u()-.5,u()-.5).normalize().multiplyScalar(8e3+u()*4e3);h.set([x.x,x.y,x.z],p*3)}let f=new ye;f.setAttribute("position",new Te(h,3)),this.scene.add(new ii(f,new xi({map:In(),size:2.2,sizeAttenuation:!1,transparent:!0,depthWrite:!1}))),this.ringGroup=new wt,this.ringGroup.rotation.set(.35,0,.18),this.scene.add(this.ringGroup);let d=new $t(new je(132,.5,8,200),new Ot({color:16765503,emissive:16752640,emissiveIntensity:.5,metalness:.6,roughness:.3}));d.rotation.x=Math.PI/2,this.ringGroup.add(d),this.pins=[],this.pinGroup=new wt,this.earth.add(this.pinGroup),this.setLook({}),this.simBase=Date.now(),this.simT0=0,this.simRate=Um,this.follow=-1,this.satGroup=new wt,this.earth.add(this.satGroup),this.sats=Jn.map(p=>{let x=Fr(p.kind,p.color);x.scale.setScalar(Fm[p.kind]);let m=180,g=new ye;g.setAttribute("position",new Te(new Float32Array(m*3),3)),g.setAttribute("color",new Te(new Float32Array(m*4),4));let v=new Es(g,new Qi({vertexColors:!0,transparent:!0,depthWrite:!1,blending:$e}));v.frustumCulled=!1;let M=fM(p);return this.satGroup.add(x,v,M),{S:p,obj:x,line:v,N:m,tag:M,pos:{}}}),this.lineT=0,yc().then(p=>{try{this.earthPix={d:p.getContext("2d").getImageData(0,0,p.width,p.height).data,w:p.width,h:p.height}}catch{}let x=le(p,{aniso:8});x.generateMipmaps=!0,this.mat.uniforms.map.value=x,this.mat.uniforms.uHas.value=1})}setLook(t){this.orbitTrain&&(this.ringGroup.remove(this.orbitTrain.group),this.orbitTrain.dispose());let e=new hs({...t,count:Math.min(2,t.count||2)});e.group.scale.setScalar(.42),this.ringGroup.add(e.group),this.orbitTrain=e}setPins(t,e){this.pinGroup.clear(),this.pins=t.map((n,i)=>{let r=new wt,o=Vc(n.lat,n.lon,100);r.position.copy(o),r.lookAt(o.clone().multiplyScalar(2));let a=e[i],l=a.locked?9081766:a.stars?16763176:16736168,c=new $t(new At(.25,.25,6,8).rotateX(Math.PI/2),new Ot({color:16777215}));c.position.z=3;let h=new $t(new ve(1.8,20,14),new Ot({color:l,emissive:l,emissiveIntensity:.6,roughness:.3}));h.position.z=6.5;let u=new Mn(new pn({map:In(),color:l,transparent:!0,depthWrite:!1,blending:$e}));u.scale.set(9,9,1),u.position.z=6.5;let f=new $t(new Ao(2.4,3,32),new bn({color:l,transparent:!0,opacity:.8,side:Oe,depthWrite:!1}));return f.position.z=.3,r.add(c,h,u,f),r.userData={head:h,ring:f,halo:u,i},this.pinGroup.add(r),r})}focus(t,e,{offsetX:n=0,dist:i=330}={}){let r=Hi.degToRad(t),o=Hi.degToRad(e),a=new He().setFromAxisAngle(new I(0,1,0),-o),l=new He().setFromAxisAngle(new I(1,0,0),r);this.qWant.copy(l).multiply(a),this.camWant=i,this.offsetXWant=n,this.idle=!1}idleSpin(){this.idle=!0,this.camWant=380,this.offsetXWant=0}update(t,e=-1){if(this.t+=t,this.idle&&(this.spin+=t*.12,this.qWant.setFromEuler(new hn(.35,this.spin,0))),this.follow>=0){let i=this.sats[this.follow].pos;i.lat!==void 0&&this.focus(i.lat,i.lon,{offsetX:this.followOffset||0,dist:270})}this.q.slerp(this.qWant,1-Math.exp(-t*3.2)),this.earth.quaternion.copy(this.q),this.clouds.rotation.y+=t*.01,this.camDist=En(this.camDist,this.camWant,2.6,t),this.offsetX=En(this.offsetX,this.offsetXWant,3,t),this.camera.position.set(this.offsetX,0,this.camDist),this.camera.lookAt(this.offsetX,0,0),this.pins.forEach((i,r)=>{let o=r===e,a=o?1.6+Math.sin(this.t*5)*.15:1;i.scale.setScalar(En(i.scale.x,a,8,t)),i.userData.head.position.z=6.5+(o?Math.abs(Math.sin(this.t*4))*2.5:0),i.userData.halo.position.z=i.userData.head.position.z,i.userData.ring.scale.setScalar(1+(this.t*.8+r*.3)%1*1.5),i.userData.ring.material.opacity=.8*(1-(this.t*.8+r*.3)%1)}),this.updateSats(t);let n=this.orbitTrain;if(n){let i=this.t*.18,r=132,o=n.offsets();n.vehicles.forEach((a,l)=>{let c=i-o[l]*.42/r;a.position.set(Math.cos(c)*r,.5/.42,-Math.sin(c)*r).divideScalar(.42);let h=c+.01;a.lookAt(new I(Math.cos(h)*r,.5/.42,-Math.sin(h)*r).divideScalar(.42))}),n.animate(t,12,this.t)}}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}simTime(){return this.simBase+(this.t-this.simT0)*1e3*this.simRate}realTime(t){t!==(this.simRate===1)&&(this.simBase=t?Date.now():this.simTime(),this.simT0=this.t,this.simRate=t?1:Um,this.lineT=0)}isWater(t,e){let n=this.earthPix;if(!n)return null;let i=Math.max(-85,Math.min(85,t))*Math.PI/180,r=Math.floor((e+180)/360*n.w)%n.w,o=Math.floor((.5-Math.log(Math.tan(Math.PI/4+i/2))/(2*Math.PI))*n.h),a=0;for(let[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3]]){let h=(Math.min(n.h-1,Math.max(0,o+c))*n.w+(r+l+n.w)%n.w)*4,u=n.d[h],f=n.d[h+1],d=n.d[h+2];d>u+6&&d>=f-12&&u+f+d<420&&a++}return a>=3}satInfo(t){let e=this.sats[t],n=Ws(e.S.el,Date.now());return{...e.S,lat:n.lat,lon:n.lon,alt:n.alt,period:n.period,place:Nc(n.lat,n.lon,(i,r)=>this.isWater(i,r))}}updateSats(t){let e=this.simTime(),n={},i=this.earth.quaternion;for(let[r,o]of this.sats.entries()){Ws(o.S.el,e,o.pos);let a=Vc(o.pos.lat,o.pos.lon,od(o.pos.alt));Ws(o.S.el,e+2e4,n);let l=Vc(n.lat,n.lon,od(n.alt));o.obj.position.copy(a);let c=a.clone().applyQuaternion(i),h=l.clone().applyQuaternion(i);o.obj.up.copy(c).normalize(),o.obj.lookAt(h);let u=r===this.follow,f=Fm[o.S.kind]*(u?1.7:1);o.obj.scale.setScalar(En(o.obj.scale.x,f,6,t)),Or(o.obj,this.t),o.tag.position.copy(a).multiplyScalar(1+6/a.length()*(u?1.6:1)),o.tag.scale.set(u?15:7,u?3.75:1.75,1),o.tag.material.opacity=this.follow<0||u?1:.45,o.line.material.opacity=this.follow<0?.55:u?1:.18}if(this.lineT-=t,!(this.lineT>0)){this.lineT=.5;for(let r of this.sats){let o=r.pos.period*6e4,a=r.line.geometry.attributes.position,l=r.line.geometry.attributes.color,c=new Ct(r.S.color);for(let h=0;h<r.N;h++){let u=h/(r.N-1);Ws(r.S.el,e+(u-.35)*o,n);let f=Vc(n.lat,n.lon,od(n.alt));a.setXYZ(h,f.x,f.y,f.z);let d=u<.35?Math.pow(u/.35,2):1-Math.pow((u-.35)/.65,.7);l.setXYZW(h,c.r,c.g,c.b,d)}a.needsUpdate=l.needsUpdate=!0}}}pinWorld(t){return this.pins[t].userData.head.getWorldPosition(new I)}};function fM(s){let t=ie(512,128),e=t.getContext("2d");e.font="600 56px Fredoka, sans-serif";let n=`${s.emoji} ${s.name}`,i=Math.min(500,e.measureText(n).width+50);e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.roundRect((512-i)/2,20,i,88,44),e.fill(),e.fillStyle="#"+new Ct(s.color).getHexString(),e.fillRect((512-i)/2+30,98,i-60,6),e.fillStyle="#2a1f5c",e.textAlign="center",e.textBaseline="middle",e.fillText(n,256,66);let r=new Mn(new pn({map:le(t),transparent:!0,depthWrite:!1}));return r.center.set(.5,0),r.renderOrder=5,r}var Om=[{cat:"engine",label:"Engine",items:Object.keys(Gi).map((s,t)=>({v:s,cost:t<2?0:s==="gold"?120:25+t*5,swatch:Gi[s]}))},{cat:"cars",label:"Cars",items:Object.keys(Gi).map((s,t)=>({v:s,cost:s==="blue"||s==="red"?0:s==="gold"?100:20+t*4,swatch:Gi[s]}))},{cat:"chimney",label:"Chimney",items:[{v:"classic",cost:0,icon:"\u{1F3A9}"},{v:"funnel",cost:30,icon:"\u{1F366}"},{v:"tall",cost:30,icon:"\u{1F56F}\uFE0F"},{v:"star",cost:80,icon:"\u2B50"},{v:"gold",cost:60,icon:"\u{1F451}"}]},{cat:"count",label:"Cars",items:[{v:1,cost:0,icon:"1\uFE0F\u20E3"},{v:2,cost:0,icon:"2\uFE0F\u20E3"},{v:3,cost:60,icon:"3\uFE0F\u20E3"},{v:4,cost:150,icon:"4\uFE0F\u20E3"}]},{cat:"steam",label:"Steam",items:[{v:"white",cost:0,icon:"\u2601\uFE0F"},{v:"pink",cost:40,icon:"\u{1FA77}"},{v:"blue",cost:40,icon:"\u{1F499}"},{v:"rainbow",cost:120,icon:"\u{1F308}"}]},{cat:"face",label:"Face",items:[{v:!0,cost:0,icon:"\u{1F60A}"},{v:!1,cost:0,icon:"\u2699\uFE0F"}]},{cat:"driver",label:"Driver",items:[{v:"white",cost:0,icon:"\u{1F430}"},{v:"brown",cost:20,icon:"\u{1F90E}"},{v:"grey",cost:20,icon:"\u{1FA76}"},{v:"pink",cost:30,icon:"\u{1F338}"},{v:"choc",cost:30,icon:"\u{1F36B}"}]}],Xc=class{constructor(){this.scene=new qn;let t=ie(4,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fd3ff"),n.addColorStop(.6,"#d7f0ff"),n.addColorStop(1,"#fff4e0"),e.fillStyle=n,e.fillRect(0,0,4,256),this.scene.background=le(t),this.camera=new qe(36,1,1,2e3),this.scene.add(new Rs(16777215,11584734,1.2));let i=new yi(16777215,2.6);i.position.set(40,60,30),i.castShadow=!0,i.shadow.mapSize.set(1024,1024);let r=i.shadow.camera;r.left=r.bottom=-40,r.right=r.top=40,this.scene.add(i);let o=new yi(16767472,1.2);o.position.set(-40,20,-40),this.scene.add(o),this.table=new wt;let a=new $t(new At(34,35,2,64),new Ot({color:16777215,roughness:.4}));a.position.y=-1,a.receiveShadow=!0,this.table.add(a);let l=new $t(new je(34.2,.6,8,64),new Ot({color:16743107,emissive:16743107,emissiveIntensity:.3}));l.rotation.x=Math.PI/2,l.position.y=-.4,this.table.add(l);let c=new Ot({color:13225686,metalness:.8,roughness:.3});for(let u of[-1.5,1.5]){let f=new $t(new Fe(.4,.5,66),c);f.position.set(u,.5,0),this.table.add(f)}for(let u=-32;u<=32;u+=1.8){let f=new $t(new Fe(4.8,.36,.9),new Ot({color:8014378}));f.position.set(0,.18,u),this.table.add(f)}this.scene.add(this.table),this.sparkles=new ii(new ye,new xi({map:In(),size:3,transparent:!0,depthWrite:!1,blending:$e,color:16773800}));let h=new Float32Array(360);for(let u=0;u<120;u++)h.set([(Math.random()-.5)*120,Math.random()*50,(Math.random()-.5)*120-20],u*3);this.sparkles.geometry.setAttribute("position",new Te(h,3)),this.scene.add(this.sparkles),this.t=0,this.pop=1}setLook(t){this.train&&(this.table.remove(this.train.group),this.train.dispose()),this.train=new hs(t);let e=this.train.offsets(),n=e[e.length-1]+this.train.vehicles[this.train.vehicles.length-1].userData.len/2;this.train.vehicles.forEach((i,r)=>{i.position.set(0,.75,n/2-e[r])}),this.table.add(this.train.group),this.pop=0}update(t){this.t+=t,this.table.rotation.y+=t*.35,this.pop=Math.min(1,this.pop+t*3);let e=1+Math.sin(this.pop*Math.PI)*.06;this.train&&(this.train.group.scale.set(e,e,e),this.train.animate(t,4,this.t)),this.sparkles.rotation.y+=t*.05,this.camera.position.set(-18,28,78),this.camera.lookAt(-14,4,0)}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var qc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Yc=class{constructor(t,{samples:e=4}={}){this.R=t,this.on=!0,this.bloom=!0,this.strength=.55,this.threshold=.82,this.vignette=.28;let n={type:Nn,depthBuffer:!1,stencilBuffer:!1};this.rt=new fn(4,4,{type:Nn,samples:e,depthBuffer:!0,stencilBuffer:!1}),this.mips=[0,1,2].map(()=>new fn(4,4,n)),this.ups=[0,1].map(()=>new fn(4,4,n)),this.cam=new Ps(-1,1,1,-1,0,1),this.quad=new $t(new nn(2,2)),this.quad.frustumCulled=!1,this.scene=new qn,this.scene.add(this.quad),this.bright=new De({uniforms:{tSrc:{value:null},uTexel:{value:new st},uThr:{value:1},uExp:{value:1}},vertexShader:qc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uExp; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
                 + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          c = min(c * 0.25 * uExp, vec3(16.0));
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float k = smoothstep(uThr, uThr * 1.6, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.down=new De({uniforms:{tSrc:{value:null},uTexel:{value:new st}},vertexShader:qc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          gl_FragColor = vec4(c / 8.0, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.up=new De({uniforms:{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new st}},vertexShader:qc,fragmentShader:`uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec2 t = uTexel;
          vec3 c = texture2D(tSrc, vUv + vec2(-2.0, 0.0) * t).rgb + texture2D(tSrc, vUv + vec2(2.0, 0.0) * t).rgb
                 + texture2D(tSrc, vUv + vec2(0.0, -2.0) * t).rgb + texture2D(tSrc, vUv + vec2(0.0, 2.0) * t).rgb;
          c += (texture2D(tSrc, vUv + vec2(-1.0, -1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * t).rgb
              + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * t).rgb) * 2.0;
          gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.final=new De({uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:.5},uVig:{value:.3},uSat:{value:1.08},uAspect:{value:1},uTexel:{value:new st},uSharp:{value:.45},uPop:{value:1}},vertexShader:qc,fragmentShader:`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; uniform float uVig; uniform float uSat; uniform float uAspect;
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
            gl_FragColor.rgb = g * g;
          }
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1})}setSize(t,e){t=Math.max(4,Math.floor(t)),e=Math.max(4,Math.floor(e)),this.w=t,this.h=e,this.rt.setSize(t,e);let n=t,i=e;for(let r=0;r<3;r++)n=Math.max(2,Math.floor(n/(r===0?4:2))),i=Math.max(2,Math.floor(i/(r===0?4:2))),this.mips[r].setSize(n,i),r<2&&this.ups[r].setSize(n,i);this.final.uniforms.uAspect.value=t/e,this.final.uniforms.uTexel.value.set(1/t,1/e)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e){let n=this.R,i=n.getDrawingBufferSize(pM);(i.x!==this.w||i.y!==this.h)&&this.setSize(i.x,i.y);let r=n.autoClear;n.setRenderTarget(this.rt),n.render(t,e);let o=this.final.uniforms;if(!this.bloom){o.tScene.value=this.rt.texture,o.tBloom.value=this.mips[0].texture,o.uStrength.value=0,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r;return}let a=this.bright.uniforms;a.tSrc.value=this.rt.texture,a.uTexel.value.set(1/this.w,1/this.h),a.uThr.value=this.threshold,a.uExp.value=n.toneMappingExposure,this.pass(this.bright,this.mips[0]);for(let l=1;l<3;l++){let c=this.mips[l-1];this.down.uniforms.tSrc.value=c.texture,this.down.uniforms.uTexel.value.set(1/c.width,1/c.height),this.pass(this.down,this.mips[l])}this.up.uniforms.tSrc.value=this.mips[2].texture,this.up.uniforms.tAdd.value=this.mips[1].texture,this.up.uniforms.uTexel.value.set(1/this.mips[2].width,1/this.mips[2].height),this.pass(this.up,this.ups[1]),this.up.uniforms.tSrc.value=this.ups[1].texture,this.up.uniforms.tAdd.value=this.mips[0].texture,this.up.uniforms.uTexel.value.set(1/this.ups[1].width,1/this.ups[1].height),this.pass(this.up,this.ups[0]),o.tScene.value=this.rt.texture,o.tBloom.value=this.ups[0].texture,o.uStrength.value=this.strength,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r}dispose(){for(let t of[this.rt,...this.mips,...this.ups])t.dispose()}},pM=new st;var Bm=["Tip: press \u25BC near a glowing ring to stop at the station.","Tip: toot the horn to say hi to animals on the track!","Tip: collect carrots to fill up SUPER SPEED \u26A1","Tip: at a fork, pick \u25C0 or \u25B6 \u2014 rainbow paths have extra carrots!","Tip: balloons near the track pop when you toot!","Tip: red light? Stop and wait for green!","Every place is a real place on Earth, from a satellite!"],$c=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent),ad=class{constructor(){let t=j("gl");this.renderer=new dc({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});let e=this.renderer;e.outputColorSpace=Ge,e.toneMapping=Do,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Is;let n=$c||/Mali|Adreno \(TM\) [1-5]/i.test(this.gpuName());e.userData={quality:n?"low":"high"},Cu.lite=n||/[?&]lite/.test(location.search),this.minScale=n?.8:.6,this.maxDpr=$c?1:Math.min(window.devicePixelRatio||1,2),this.scale=1,this.camera=new qe(58,1,2,6e4),this.post=new Yc(e,{samples:$c||n?2:4}),this.post.on=!/[?&]nopost/.test(location.search),this.hud=new Oc,this.nav=new Fc,this.globe=new Wc(e),this.garage=null,this.album=new Bc(this),dm(),this.mode="boot",this.level=-1,this.sel=0,this.who=null,this.frames=[],$c&&document.body.classList.add("tv");let i=Ur();nt.musicOn=i.music,nt.sfxOn=i.sfx,window.addEventListener("resize",()=>this.resize()),this.resize(),On.on(()=>nt.unlock()),window.addEventListener("pointerdown",()=>nt.unlock(),{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.state==="play"&&this.pause(this.game),nt.ctx&&(document.hidden?nt.ctx.suspend():nt.ctx.resume())}),window.onHidden=()=>this.game&&this.game.state==="play"&&!this.game.paused&&this.pause(this.game),this.last=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),this.boot(),window.BX=this}gpuName(){try{let t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{return""}}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.maxDpr*this.scale),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.globe.setSize(t,e),this.garage&&this.garage.setSize(t,e),this.viewH=e*this.maxDpr*this.scale}async boot(){ci("loading"),j("loadTip").textContent="Every place in this game is a real place on Earth, seen from space!",j("loadPlace").textContent="Getting the train ready\u2026";let t=0;await Promise.race([yc(()=>this.progress(++t/64)),Cr(9e3)]),this.progress(1),await Cr(250),this.title()}progress(t){j("loadFill").style.width=`${Math.round(t*100)}%`,j("loadTrain").style.left=`calc(${Math.round(t*100)}% - 2.5em)`}title(){this.mode="title",this.globe.idleSpin(),this.globe.setPins(Cn,Cn.map(()=>({}))),ci("title");let t=j("profileCards");t.innerHTML="";let e={addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"},n=Ku.map(l=>{let c=us(l.id),h=document.createElement("button");return h.className="card",h.innerHTML=`<div class="face">${e[l.id]||"\u{1F430}"}</div><div class="nm">${l.name}</div><div class="bl">${l.blurb}</div><div class="st">\u2B50 ${Qu(c)} &nbsp; \u{1F955} ${c.carrots}</div>`,h.onclick=()=>{nt.unlock(),nt.cheer(),this.who=l,cm(l.id),re(`Hi ${l.name}! Where should we go?`),this.map()},t.appendChild(h),h}),i=l=>j("btnMusic").classList.toggle("off",!l),r=l=>j("btnSfx").classList.toggle("off",!l);i(nt.musicOn),r(nt.sfxOn),j("btnMusic").onclick=()=>{nt.unlock(),nt.setMusic(!nt.musicOn),Ur().music=nt.musicOn,Vi(),i(nt.musicOn),nt.musicOn&&this.menuMusic(!0)},j("btnSfx").onclick=()=>{nt.setSfx(!nt.sfxOn),Ur().sfx=nt.sfxOn,Vi(),r(nt.sfxOn)};let o=lm(),a=Math.max(0,Ku.findIndex(l=>l.id===o));this.nav.set([...n,j("btnMusic"),j("btnSfx")],a,{onBack:()=>window.BunnyNative&&window.BunnyNative.exit&&window.BunnyNative.exit()}),this.menuMusic()}menuMusic(t){nt.ctx&&(this.musicFor==="menu"&&!t||(this.musicFor="menu",nt.play({key:0,tempo:118,voice:"marimba"})))}levelState(){let t=us(this.who.id);return Cn.map((e,n)=>({stars:t.stars[e.id]||0,locked:this.who.mode!=="little"&&n>0&&!t.stars[Cn[n-1].id]}))}map(){this.mode="map",this.disposeLevel(),ci("map");let t=us(this.who.id);this.globe.setLook(t.look);let e=this.levelState();if(this.globe.setPins(Cn,e),j("mapWho").textContent=`${{addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"}[this.who.id]||"\u{1F430}"} ${this.who.name}`,j("mapCarrots").textContent=t.carrots,j("mapStars").textContent=Qu(t),this.sel<0||this.sel>=Cn.length||e[this.sel].locked){let i=e.findIndex(r=>!r.locked&&!r.stars);i<0&&(i=e.map(r=>!r.locked).lastIndexOf(!0)),this.sel=Math.max(0,i)}this.select(this.sel,!0),j("mapPrev").onclick=()=>this.select(this.sel-1),j("mapNext").onclick=()=>this.select(this.sel+1),j("mapGo").onclick=()=>this.go(),j("mapBack").onclick=()=>this.title(),j("mapGarage").onclick=()=>this.openGarage(),j("mapSat").onclick=()=>this.nextSat(),j("mapAlbum").onclick=()=>this.album.open(this.who,()=>this.map()),this.satOff();let n=[6,3,4,5];this.mapTop=this.mapTop??1,this.nav.set([j("mapGo"),j("mapPrev"),j("mapNext"),j("mapSat"),j("mapAlbum"),j("mapGarage"),j("mapBack")],0,{custom:i=>{let r=this.nav,o=r.i>=3;if(!["up","down","left","right"].includes(i))return!1;if(!o)return i==="left"||i==="right"?(this.select(this.sel+(i==="left"?-1:1)),r.focus(0)):i==="up"&&(nt.move(),r.focus(n[this.mapTop])),!0;if(i==="down")nt.move(),r.focus(0);else if(i==="left"||i==="right"){let a=n.indexOf(r.i),l=Math.max(0,Math.min(n.length-1,a+(i==="left"?-1:1)));l!==a&&(nt.move(),this.mapTop=l,r.focus(n[l]))}return!0},onBack:()=>this.title()}),this.menuMusic()}nextSat(){let t=this.globe,e=(t.follow+1)%Jn.length;t.follow=e,t.realTime(!0);let n=window.innerHeight>window.innerWidth;t.followOffset=n?0:-60;let i=t.satInfo(e);j("map").classList.add("sat");let r=j("satCard");r.classList.remove("on"),r.offsetWidth,r.classList.add("on"),j("scEmoji").textContent=i.emoji,j("scName").textContent=i.name,j("scWhere").textContent=`Right now it's over ${i.place}!`,j("scFact").textContent=i.fact;let o=Math.round(2*Math.PI*(6371+i.alt)/(i.period/60)*.621);j("scMeta").textContent=`${Math.round(i.alt*.621)} miles up \xB7 ${o.toLocaleString()} mph \xB7 once around the Earth every ${Math.round(i.period)} minutes`,nt.whoosh(),re(`This is ${i.name==="WorldView-3"?"World View 3":i.name}! Right now it's over ${i.place}! ${i.fact}`)}satOff(){this.globe.follow=-1,this.globe.realTime(!1),j("map").classList.remove("sat"),j("satCard").classList.remove("on")}select(t,e){this.globe.follow>=0&&this.satOff();let n=Cn.length;this.sel=(t%n+n)%n;let i=Cn[this.sel],r=this.levelState()[this.sel],o=window.innerHeight>window.innerWidth;this.globe.focus(i.lat,i.lon,{offsetX:o?0:-75,dist:o?420:300});let a=j("placeCard");a.classList.remove("pop"),a.offsetWidth,a.classList.add("pop"),a.classList.toggle("locked",r.locked),j("pcImg").src=Ou(i.lat,i.lon,15),j("pcFlag").textContent=i.flag,j("pcName").textContent=i.name,j("pcPlace").textContent=i.place,j("pcStars").innerHTML=[0,1,2].map(c=>`<span class="${c<r.stars?"":"no"}">\u2B50</span>`).join("");let l=us(this.who.id).best[i.id];j("pcMeta").textContent=`${Math.min(5,Math.max(3,Math.round(i.goal/2)))} family missions \xB7 ${i.stations} stations${l?` \xB7 best ${mM(l)}`:""}`,j("mapGo").disabled=r.locked,e||(nt.move(),re(i.name))}async go(){if(this.levelState()[this.sel].locked){nt.oops();return}this.nav.off(),this.satOff(),nt.whistle(!0);let e=Cn[this.sel];this.globe.camWant=150,this.globe.offsetXWant=0,await Cr(700),j("fade").classList.add("on"),await Cr(600),await this.startLevel(this.sel)}async startLevel(t){this.nav.off(),this.disposeLevel();let e=Cn[t];this.level=t,this.mode="loading",ci("loading"),j("fade").classList.remove("on"),j("loadPlace").textContent=`Flying to ${e.place}\u2026 ${e.flag}`,j("loadTip").textContent=Bm[Math.floor(Math.random()*Bm.length)],this.progress(0),nt.stopMusic(),this.musicFor=null,re(`Let's go to ${e.name}!`);let n=performance.now(),i=await Jp(e,this.renderer,o=>this.progress(o*.9));this.world=i,this.renderer.toneMappingExposure=i.T.exposure,this.game=new Gc(this,e,this.who,i),this.progress(.95),await this.precompile(i.scene),this.progress(1);let r=1400-(performance.now()-n);r>0&&await Cr(r),this.mode="level",ci("hud"),nt.play(e.music),this.musicFor=e.id,setTimeout(()=>re(e.intro),900),i.online||this.hud.toast("No internet: using a pretend map","\u{1F4E1}")}async precompile(t){let e=[];t.traverse(n=>{n.visible||(e.push(n),n.visible=!0)});try{this.renderer.compileAsync?await this.renderer.compileAsync(t,this.camera):this.renderer.compile(t,this.camera),this.renderFrame(t,this.camera)}catch{}for(let n of e)n.visible=!1}disposeLevel(){this.game&&(this.game.dispose(),this.game=null),this.world&&(this.world.dispose(),this.world=null),this.renderer.toneMappingExposure=1}pause(t){t.paused=!0,nt.duck(.3),ci("pause");let e=()=>{j("pMusic").classList.toggle("off",!nt.musicOn),j("pSfx").classList.toggle("off",!nt.sfxOn)};e();let n=()=>{Wi("pause"),this.nav.off(),setTimeout(()=>{t.paused=!1,this.last=performance.now()},0),nt.duck(1)};j("pResume").onclick=n,j("pRestart").onclick=()=>{Wi("pause"),this.nav.off(),this.startLevel(this.level)},j("pMap").onclick=()=>{Wi("pause"),this.map()},j("pMusic").onclick=()=>{nt.setMusic(!nt.musicOn),Ur().music=nt.musicOn,Vi(),e()},j("pSfx").onclick=()=>{nt.setSfx(!nt.sfxOn),Ur().sfx=nt.sfxOn,Vi(),e()},this.nav.set([j("pResume"),j("pRestart"),j("pMap"),j("pMusic"),j("pSfx")],0,{onBack:n})}results(t,e){ci("results");let n=t.level;j("rTitle").textContent=e.fail?"Oh no! Out of hearts":["Hooray!","Amazing!","Super Star Engineer!"][e.stars-1];let i=j("rStars").children;for(let a=0;a<3;a++)i[a].className="",setTimeout(()=>{i[a].className="in"+(a<e.stars?" got":""),a<e.stars&&nt.star(a)},500+a*450);let r=t.little||e.bonks<=3;j("rGoals").innerHTML=e.fail?`<div>\u2B50 ${e.delivered}/${t.goal} missions</div><div>\u{1F4A5} ${e.bonks} bumps</div><div class="ok">\u{1F4A1} Watch the Satellite Scout!</div>`:`<div class="ok">\u2705 Every mission complete</div><div class="${e.carrotsGot>=n.carrotGoal?"ok":""}">\u{1F955} ${e.carrotsGot}/${n.carrotGoal} carrots</div><div class="${r?"ok":""}">\u{1F4A5} ${t.little?"Bumps are OK!":`${e.bonks} bump${e.bonks===1?"":"s"} (3 or less)`}</div>`,j("rStats").textContent=e.fail?"Try again: dodge with \u25C0 \u25B6":`+${e.carrots} carrots for the Train Shed!${e.dodged?`  \xB7  ${e.dodged} dodges`:""}`,j("rPostcard").style.backgroundImage=`url(${Ou(n.lat,n.lon,14)})`,j("rPostcard").textContent=`${n.flag} Postcard from ${n.name}`;let o=this.level+1<Cn.length&&!e.fail;j("rNext").style.display=o?"":"none",j("rNext").onclick=()=>{Wi("results"),this.sel=this.level+1,this.startLevel(this.level+1)},j("rAgain").onclick=()=>{Wi("results"),this.startLevel(this.level)},j("rMap").onclick=()=>{Wi("results"),!o&&!e.fail&&(this.sel=0),this.map()},this.nav.set(o?[j("rNext"),j("rAgain"),j("rMap")]:[j("rAgain"),j("rMap")],0,{onBack:()=>j("rMap").click()}),!e.fail&&setTimeout(()=>re(e.stars===3?"Three stars! You are a super star engineer!":`You got ${e.stars} star${e.stars>1?"s":""}! Great driving!`),1800)}openGarage(){this.mode="garage",this.garage||(this.garage=new Xc,this.garage.setSize(window.innerWidth,window.innerHeight));let t=us(this.who.id);this.garage.setLook(t.look),ci("garage"),re("The train shed! Make your train fancy!");let e=()=>{j("garCarrots").textContent=t.carrots;let r=j("shop");r.innerHTML="";let o=[];for(let a of Om){let l=document.createElement("div");l.className="shoprow",l.innerHTML=`<h3>${a.label}</h3>`;let c=document.createElement("div");c.className="items";for(let h of a.items){let u=`${a.cat}:${h.v}`,f=h.cost===0||t.owned.includes(u),d=t.look[a.cat]===h.v,p=document.createElement("button");p.className="item"+(d?" on":"")+(!f&&t.carrots<h.cost?" cant":""),p.innerHTML=(h.swatch!==void 0?`<div class="sw" style="background:${ks(h.swatch)}"></div>`:h.icon)+(f?"":`<span class="price">\u{1F955}${h.cost}</span>`),p.onclick=()=>{if(f)nt.click();else{if(t.carrots<h.cost){nt.oops(),re("You need more carrots!");return}t.carrots-=h.cost,t.owned.push(u),nt.cheer()}t.look[a.cat]=h.v,Vi(),this.garage.setLook(t.look);let x=o.indexOf(p);e(),this.nav.set(this.shopItems,x,i)},c.appendChild(p),o.push(p)}l.appendChild(c),r.appendChild(l)}this.shopItems=[...o,j("garBack")]},n=()=>{this.globe.setLook(t.look),this.map()},i={onBack:n};e(),j("garBack").onclick=n,this.nav.set(this.shopItems,0,i)}loop(t){requestAnimationFrame(this.loop);let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),e<=0)return;e*=this.timeScale||1,On.poll();let n=this.renderer;this.mode==="level"&&this.game?(this.game.update(e),this.looks(this.world.T.night?"night":"day"),this.renderFrame(this.world.scene,this.camera)):this.mode==="garage"?(this.garage.update(e),this.looks("menu"),this.renderFrame(this.garage.scene,this.garage.camera)):(this.mode==="title"||this.mode==="map"||this.mode==="boot"||this.mode==="album")&&(this.globe.update(e,this.mode==="map"?this.sel:-1),this.looks("globe"),this.renderFrame(this.globe.scene,this.globe.camera)),this.adapt(e)}looks(t){if(this.lookKind===t)return;this.lookKind=t;let e=this.post,n={globe:[.5,.9,.3],menu:[.35,1.2,.2],day:[.35,1.7,.2],night:[.7,1.25,.3]}[t];[e.strength,e.threshold,e.vignette]=n}renderFrame(t,e){this.post&&this.post.on?this.post.render(t,e):this.renderer.render(t,e)}adapt(t){if(this.frames.push(t),this.frames.length<45)return;let e=this.frames.reduce((r,o)=>r+o,0)/this.frames.length;this.frames.length=0;let n=this.post,i=this.scale;if(e>1/45&&this.mode==="level"){if(n.on&&n.bloom){n.bloom=!1;return}if(i>this.minScale)i=Math.max(this.minScale,i-.1);else if(n.on&&e>1/32){n.on=!1;return}}else e<1/58&&i<1&&(i=Math.min(1,i+.05));i!==this.scale&&(this.scale=i,this.resize())}};function mM(s){return s=Math.round(s),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}new ad;})();
