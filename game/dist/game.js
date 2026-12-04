(()=>{var jd=0,Ph=1,Jd=2;var Rs=1,Kd=2,xr=3,ss=0,tn=1,Oe=2,Cs=0,rs=1,Ze=2,Ih=3,Lh=4,Qd=5;var Ps=100,tf=101,ef=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,Dh=204,Nh=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,xf=214,Na=0,Ua=1,Fa=2,rr=3,Oa=4,Ba=5,ka=6,za=7,gl=0,vf=1,yf=2,vi=0,Uh=1,Fh=2,Oh=3,Bh=4,kh=5,zh=6,Ao=7;var Hh=300,Is=301,vr=302,xl=303,vl=304,ui=1e3,hi=1001,Ha=1002,cn=1003,_f=1004;var Ro=1005;var En=1006,yl=1007;var ii=1008;var Pn=1009,Gh=1010,Vh=1011,yr=1012,_l=1013,si=1014,Yn=1015,In=1016,Ml=1017,bl=1018,Ls=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,ri=1023,Ui=1026,Bi=1027,Sl=1028,El=1029,os=1030,wl=1031;var Tl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Do=37490,Fl=37491,Ol=37808,Bl=37809,kl=37810,zl=37811,Hl=37812,Gl=37813,Vl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Zl=37820,jl=37821,Jl=36492,Kl=36494,Ql=36495,tc=36283,ec=36284,No=36285,nc=36286;var Zr=2300,Ga=2301,La=2302,gh=2303,xh=2400,vh=2401,yh=2402;var Mf=3200;var Uo=0,bf=1,ki="",Ge="srgb",jr="srgb-linear",Jr="linear",Ce="srgb";var Da=7680;var Sf=519,Ef=512,wf=513,Tf=514,$h=515,Af=516,Rf=517,Zh=518,jh=519,Jh=35044,Fo=35048;var Kh="300 es",Vn=2e3,or=2001;function Pm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Im(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cf(){let s=Kr("canvas");return s.style.display="block",s}var ud={},ar=null;function Qr(...s){let t="THREE."+s.shift();ar?ar("log",t,...s):console.log(t,...s)}function Pf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=Pf(s);let t="THREE."+s.shift();if(ar)ar("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Pf(s);let t="THREE."+s.shift();if(ar)ar("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ys(...s){let t=s.join(" ");t in ud||(ud[t]=!0,te(...s))}function If(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lf={[Na]:Na,[Fa]:ka,[Oa]:Oa,[rr]:Ba,[Ua]:Ua,[ka]:Fa,[za]:za,[Ba]:rr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Xr=Math.PI/180,_s=180/Math.PI;function zi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function Qh(s,t){return(s%t+t)%t}function Lm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Dm(s,t,e){return s!==t?(e-s)/(t-s):0}function qr(s,t,e){return(1-e)*s+e*t}function Nm(s,t,e,n){return qr(s,t,1-Math.exp(-e*n))}function Um(s,t=1){return t-Math.abs(Qh(s,t*2)-t)}function Fm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Om(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function km(s,t){return s+Math.random()*(t-s)}function zm(s){return s*(.5-Math.random())}function Hm(s){s!==void 0&&(dd=s);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(s){return s*Xr}function Vm(s){return s*_s}function Wm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Xm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qm(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eu(s,t){if(t.constructor===Float32Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function nu(s,t){if(t.constructor===Float32Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Hi={DEG2RAD:Xr,RAD2DEG:_s,generateUUID:zi,clamp:de,euclideanModulo:Qh,mapLinear:Lm,inverseLerp:Dm,lerp:qr,damp:Nm,pingpong:Um,smoothstep:Fm,smootherstep:Om,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Hm,degToRad:Gm,radToDeg:Vm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:tu,setQuaternionFromProperEuler:qm,normalize:nu,denormalize:eu},lu=class lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var rt=lu,He=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var L=cu,Xc=new L,fd=new He,hu=class hu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],_=i[4],M=i[7],E=i[2],S=i[5],x=i[8];return r[0]=o*v+a*y+l*E,r[3]=o*m+a*_+l*S,r[6]=o*g+a*M+l*x,r[1]=c*v+h*y+u*E,r[4]=c*m+h*_+u*S,r[7]=c*g+h*M+u*x,r[2]=d*v+f*y+p*E,r[5]=d*m+f*_+p*S,r[8]=d*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var re=hu,qc=new re,pd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let s={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var be=Ym();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=Kr("canvas")),zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yc(i[o].image)):r.push(Yc(i[o]))}else r=Yc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Zm=0,$c=new L,fn=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=hi,i=hi,r=En,o=ii,a=ri,l=Pn,c=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=zi(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ui:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ui:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Hh;fn.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,E=(g+1)/2,S=(h+d)/4,x=(u+v)/4,b=(p+m)/4;return _>M&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=x/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=x/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var Ve=uu,Wa=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Jm)}lookAt(t,e,n){let i=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(n,Fn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(n,Fn)),Yi.normalize(),na.crossVectors(Fn,Yi),i[0]=Yi.x,i[4]=na.x,i[8]=Fn.x,i[1]=Yi.y,i[5]=na.y,i[9]=Fn.y,i[2]=Yi.z,i[6]=na.z,i[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],_=n[7],M=n[11],E=n[15],S=i[0],x=i[4],b=i[8],R=i[12],A=i[1],I=i[5],N=i[9],B=i[13],P=i[2],k=i[6],W=i[10],H=i[14],st=i[3],X=i[7],j=i[11],Z=i[15];return r[0]=o*S+a*A+l*P+c*st,r[4]=o*x+a*I+l*k+c*X,r[8]=o*b+a*N+l*W+c*j,r[12]=o*R+a*B+l*H+c*Z,r[1]=h*S+u*A+d*P+f*st,r[5]=h*x+u*I+d*k+f*X,r[9]=h*b+u*N+d*W+f*j,r[13]=h*R+u*B+d*H+f*Z,r[2]=p*S+v*A+m*P+g*st,r[6]=p*x+v*I+m*k+g*X,r[10]=p*b+v*N+m*W+g*j,r[14]=p*R+v*B+m*H+g*Z,r[3]=y*S+_*A+M*P+E*st,r[7]=y*x+_*I+M*k+E*X,r[11]=y*b+_*N+M*W+E*j,r[15]=y*R+_*B+M*H+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*d,_=a*f-c*u,M=a*d-l*u,E=o*f-c*h,S=o*d-l*h,x=o*u-a*h;return e*(v*y-m*_+g*M)-n*(p*y-m*E+g*S)+i*(p*_-v*E+g*x)-r*(p*M-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-n*o,_=e*l-i*o,M=e*c-r*o,E=n*l-i*a,S=n*c-r*a,x=i*c-r*l,b=h*v-u*p,R=h*m-d*p,A=h*g-f*p,I=u*m-d*v,N=u*g-f*v,B=d*g-f*m,P=y*B-_*N+M*I+E*A-S*R+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*B-l*N+c*I)*k,t[1]=(i*N-n*B-r*I)*k,t[2]=(v*x-m*S+g*E)*k,t[3]=(d*S-u*x-f*E)*k,t[4]=(l*A-o*B-c*R)*k,t[5]=(e*B-i*A+r*R)*k,t[6]=(m*M-p*x-g*_)*k,t[7]=(h*x-d*M+f*_)*k,t[8]=(o*N-a*A+c*b)*k,t[9]=(n*A-e*N-r*b)*k,t[10]=(p*S-v*M+g*y)*k,t[11]=(u*M-h*S-f*y)*k,t[12]=(a*R-o*I-l*b)*k,t[13]=(e*I-n*R+i*b)*k,t[14]=(v*_-p*E-m*y)*k,t[15]=(h*E-u*_+d*y)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,y=l*c,_=l*h,M=l*u,E=n.x,S=n.y,x=n.z;return i[0]=(1-(v+g))*E,i[1]=(f+M)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+_)*x,i[9]=(m-y)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(i[0],i[1],i[2]).length(),a=Hs.set(i[4],i[5],i[6]).length(),l=Hs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,h=1/a,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Vn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===or)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Vn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===or)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ml.prototype.isMatrix4=!0;var fe=ml,Hs=new L,Jn=new fe,jm=new L(0,0,0),Jm=new L(1,1,1),Yi=new L,na=new L,Fn=new L,gd=new fe,xd=new He,hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,vd=new L,Gs=new He,Ri=new fe,ia=new L,Nr=new L,Qm=new L,t0=new He,yd=new L(1,0,0),_d=new L(0,1,0),Md=new L(0,0,1),bd={type:"added"},e0={type:"removed"},Vs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Ue=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new hn,n=new He,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new re}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Nr,ia,this.up):Ri.lookAt(ia,Nr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e0),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new L(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},sa={h:0,s:0,l:0};function jc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=Qh(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return be.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return be.workingToColorSpace(vn.copy(this),t),Math.round(de(vn.r*255,0,255))*65536+Math.round(de(vn.g*255,0,255))*256+Math.round(de(vn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(vn.copy(this),e);let n=vn.r,i=vn.g,r=vn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ge){be.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,i=vn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(sa);let n=qr($i.h,sa.h,e),i=qr($i.s,sa.s,e),r=qr($i.l,sa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Rt;Rt.NAMES=Df;var no=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wn=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new L,Ci=new L,Jc=new L,Pi=new L,Ws=new L,Xs=new L,Sd=new L,Kc=new L,Qc=new L,th=new L,eh=new Ve,nh=new Ve,ih=new Ve,Di=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),Ci.subVectors(n,e),Jc.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ci),l=Kn.dot(Jc),c=Ci.dot(Ci),h=Ci.dot(Jc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,n),ih.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(eh,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),Ci.subVectors(t,e),Kn.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Kn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ws.subVectors(i,n),Xs.subVectors(r,n),Kc.subVectors(t,n);let l=Ws.dot(Kc),c=Xs.dot(Kc);if(l<=0&&c<=0)return e.copy(n);Qc.subVectors(t,i);let h=Ws.dot(Qc),u=Xs.dot(Qc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ws,o);th.subVectors(t,r);let f=Ws.dot(th),p=Xs.dot(th);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Xs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Sd.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Sd,a);let g=1/(m+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),oa.subVectors(this.max,Ur),qs.subVectors(t.a,Ur),Ys.subVectors(t.b,Ur),$s.subVectors(t.c,Ur),Zi.subVectors(Ys,qs),ji.subVectors($s,Ys),ps.subVectors(qs,$s);let e=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-ps.z,ps.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!sh(e,qs,Ys,$s,oa)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,qs,Ys,$s,oa))?!1:(aa.crossVectors(Zi,ji),e=[aa.x,aa.y,aa.z],sh(e,qs,Ys,$s,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,ra=new fi,qs=new L,Ys=new L,$s=new L,Zi=new L,ji=new L,ps=new L,Ur=new L,oa=new L,aa=new L,ms=new L;function sh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Je=new L,la=new rt,i0=0,we=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nu(t,this.array)}};var io=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=new fi,Fr=new L,rh=new L,pi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(rh)),this.expandByPoint(Fr.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r0=0,Gn=new fe,oh=new Ue,Zs=new L,On=new fi,Or=new fi,ln=new L,ve=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pm(t)?so:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,Or.min),On.expandByPoint(ln),ln.addVectors(On.max,Or.max),On.expandByPoint(ln)):(On.expandByPoint(Or.min),On.expandByPoint(Or.max))}On.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),ln.add(Zs)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let h=new L,u=new L,d=new L,f=new rt,p=new rt,v=new rt,m=new L,g=new L;function y(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),a[R].add(m),a[A].add(m),a[I].add(m),l[R].add(g),l[A].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,A=_.length;R<A;++R){let I=_[R],N=I.start,B=I.count;for(let P=N,k=N+B;P<k;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new L,E=new L,S=new L,x=new L;function b(R){S.fromBufferAttribute(i,R),x.copy(S);let A=a[R];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(x,A);let N=E.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new we(d,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Sn=new L,ro=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nu(t,this.data.array)}},ah=new L,o0=new L,a0=new re,ti=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ah.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ah),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),i=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l0=0,Xn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=rs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wn=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Br=new L,Js=new L,Ks=new L,Qs=new rt,kr=new rt,Nf=new fe,ca=new L,zr=new L,ha=new L,wd=new rt,lh=new rt,Td=new rt,An=class extends Ue{constructor(t=new wn){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qa(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new ro(n,3,0,!1)),js.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ua(ca.set(-.5,-.5,0),Ks,o,Js,i,r),ua(zr.set(.5,-.5,0),Ks,o,Js,i,r),ua(ha.set(.5,.5,0),Ks,o,Js,i,r),wd.set(0,0),lh.set(1,0),Td.set(1,1);let a=t.ray.intersectTriangle(ca,zr,ha,!1,Br);if(a===null&&(ua(zr.set(-.5,.5,0),Ks,o,Js,i,r),lh.set(0,1),a=t.ray.intersectTriangle(ca,ha,zr,!1,Br),a===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:Di.getInterpolation(Br,ca,zr,ha,wd,lh,Td,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ua(s,t,e,n,i,r){Qs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(kr.x=r*Qs.x-i*Qs.y,kr.y=i*Qs.x+r*Qs.y):kr.copy(Qs),s.copy(t),s.x+=kr.x,s.y+=kr.y,s.applyMatrix4(Nf)}var Li=new L,ch=new L,da=new L,fa=new L,hr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ch.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ch).addScaledVector(da,d),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,_=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,b,R,A,I,N,B,P,k,W,H,st;if(M>=E&&M>=S?(R=l,N=u,k=p,st=g,l>=0?(x=c,b=h,A=d,I=f,B=v,P=m,W=y,H=_):(x=h,b=c,A=f,I=d,B=m,P=v,W=_,H=y)):E>=S?(R=c,N=d,k=v,st=y,c>=0?(x=h,b=l,A=f,I=u,B=m,P=p,W=_,H=g):(x=l,b=h,A=u,I=f,B=p,P=m,W=g,H=_)):(R=h,N=f,k=m,st=_,h>=0?(x=l,b=c,A=u,I=d,B=p,P=v,W=g,H=y):(x=c,b=l,A=d,I=u,B=v,P=p,W=y,H=g)),R===0)return null;let X=x/R,j=b/R,Z=1/R,Tt=A-X*N,$t=I-j*N,$=B-X*k,pt=P-j*k,Lt=W-X*st,Vt=H-j*st,mt=Lt*pt-Vt*$,Ft=Tt*Vt-$t*Lt,Re=$*$t-pt*Tt;if(i){if(mt<0||Ft<0||Re<0)return null}else if((mt<0||Ft<0||Re<0)&&(mt>0||Ft>0||Re>0))return null;let ot=mt+Ft+Re;if(ot===0)return null;let at=Z*(mt*N+Ft*k+Re*st);return(ot>0?at<0:at>0)?null:this.at(at/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new fe,gs=new hr,pa=new pi,Rd=new L,ma=new L,ga=new L,xa=new L,hh=new L,va=new L,Cd=new L,ya=new L,qt=class extends Ue{constructor(t=new ve,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hh.fromBufferAttribute(u,t),o?va.addScaledVector(hh,h):va.addScaledVector(hh.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(pa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(pa,Rd)===null||gs.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=_;M<E;M+=3){let S=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);i=_a(this,g,t,n,c,h,u,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=_a(this,o,t,n,c,h,u,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=_;M<E;M+=3){let S=M,x=M+1,b=M+2;i=_a(this,g,t,n,c,h,u,S,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,_=m+1,M=m+2;i=_a(this,o,t,n,c,h,u,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function c0(s,t,e,n,i,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ss,a),l===null)return null;ya.copy(a),ya.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:s}}function _a(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ma),s.getVertexPosition(l,ga),s.getVertexPosition(c,xa);let h=c0(s,t,e,n,ma,ga,xa,Cd);if(h){let u=new L;Di.getBarycoord(Cd,ma,ga,xa,u),i&&(h.uv=Di.getInterpolatedAttribute(i,a,l,c,u,new rt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Di.getNormal(ma,ga,xa,d.normal),h.face=d,h.barycoord=u}return h}var oo=class extends fn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=cn,h=cn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new fe,Pd=new fe,Ma=[],Id=new fi,h0=new fe,Hr=new qt,Gr=new pi,Bn=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Id.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Gr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,tr),Pd.multiplyMatrices(n,tr),Hr.matrixWorld=Pd,Hr.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let l=Ma[o];l.instanceId=r,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(i*this.count),i,this.count,Sl,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new pi,u0=new rt(.5,.5),ba=new L,Ki=class{constructor(t=new ti,e=new ti,n=new ti,i=new ti,r=new ti,o=new ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-o,f-h,g-p,E-y).normalize(),i[1].setComponents(c+o,f+h,g+p,E+y).normalize(),i[2].setComponents(c+a,f+u,g+v,E+_).normalize(),i[3].setComponents(c-a,f-u,g-v,E-_).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,g-m,E-M).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-M).normalize(),e===Vn)i[5].setComponents(c+l,f+d,g+m,E+M).normalize();else if(e===or)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=u0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new fe,Ya=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Qi=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new L,Za=new L,Dd=new fe,Vr=new hr,Sa=new pi,uh=new L,Nd=new L,Ms=class extends Ue{constructor(t=new ve,e=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$a.fromBufferAttribute(e,i-1),Za.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$a.distanceTo(Za);t.setAttribute("lineDistance",new se(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Dd.copy(i).invert(),Vr.copy(t.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=h.getX(v),y=h.getX(v+1),_=Ea(this,t,Vr,l,g,y,v);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(f),g=Ea(this,t,Vr,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=Ea(this,t,Vr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Ea(this,t,Vr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if($a.fromBufferAttribute(a,i),Za.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Za,uh,Nd)>n)return;uh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(uh);if(!(c<t.near||c>t.far))return{distance:c,point:Nd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var mi=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new fe,_h=new hr,wa=new pi,Ta=new L,ei=class extends Ue{constructor(t=new ve,e=new mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(i),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Ud.copy(i).invert(),_h.copy(t.ray).applyMatrix4(Ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Ta.fromBufferAttribute(u,m),Fd(Ta,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Ta.fromBufferAttribute(u,p),Fd(Ta,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(s,t,e,n,i,r,o){let a=_h.distanceSqToPoint(s);if(a<e){let l=new L;_h.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lo=class extends fn{constructor(t=[],e=Is,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends fn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends fn{constructor(t,e,n=si,i,r,o,a=cn,l=cn,c,h=Ui,u=1){if(h!==Ui&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends Oi{constructor(t,e=si,n=Is,i,r,o=cn,a=cn,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class s extends ve{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(v,m,g,y,_,M,E,S,x,b,R){let A=M/x,I=E/b,N=M/2,B=E/2,P=S/2,k=x+1,W=b+1,H=0,st=0,X=new L;for(let j=0;j<W;j++){let Z=j*I-B;for(let Tt=0;Tt<k;Tt++){let $t=Tt*A-N;X[v]=$t*y,X[m]=Z*_,X[g]=P,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Tt/x),u.push(1-j/b),H+=1}}for(let j=0;j<b;j++)for(let Z=0;Z<x;Z++){let Tt=d+Z+k*j,$t=d+Z+k*(j+1),$=d+(Z+1)+k*(j+1),pt=d+(Z+1)+k*j;l.push(Tt,$t,pt),l.push($t,$,pt),st+=6}a.addGroup(f,st,R),f+=st,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},un=class s extends ve{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,v=i+1,m=new L,g=new L;for(let y=0;y<=p;y++){let _=0,M=0,E=0,S=0;if(y<=n){let R=y/n,A=R*Math.PI/2;M=-h-t*Math.cos(A),E=t*Math.sin(A),S=-t*Math.cos(A),_=R*u}else if(y<=n+r){let R=(y-n)/r;M=-h+R*e,E=t,S=0,_=u+R*d}else{let R=(y-n-r)/n,A=R*Math.PI/2;M=h+t*Math.sin(A),E=t*Math.cos(A),S=t*Math.sin(A),_=u+d+R*u}let x=Math.max(0,Math.min(1,_/f)),b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let R=0;R<=i;R++){let A=R/i,I=A*Math.PI*2,N=Math.sin(I),B=Math.cos(I);g.x=-E*B,g.y=M,g.z=E*N,a.push(g.x,g.y,g.z),m.set(-E*B,S,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,x)}if(y>0){let R=(y-1)*v;for(let A=0;A<i;A++){let I=R+A,N=R+A+1,B=y*v+A,P=y*v+A+1;o.push(I,N,B),o.push(N,P,B)}}}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cn=class s extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pt=class s extends ve{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function y(){let M=new L,E=new L,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,I=A*(e-t)+t;for(let N=0;N<=i;N++){let B=N/i,P=B*l+a,k=Math.sin(P),W=Math.cos(P);E.x=I*k,E.y=-A*n+m,E.z=I*W,u.push(E.x,E.y,E.z),M.set(k,x,W).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-A),R.push(p++)}v.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let A=v[R][b],I=v[R+1][b],N=v[R+1][b+1],B=v[R][b+1];(t>0||R!==0)&&(h.push(A,I,B),S+=3),(e>0||R!==r-1)&&(h.push(I,N,B),S+=3)}c.addGroup(g,S,0),g+=S}function _(M){let E=p,S=new rt,x=new L,b=0,R=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let P=N/i*l+a,k=Math.cos(P),W=Math.sin(P);x.x=R*W,x.y=m*A,x.z=R*k,u.push(x.x,x.y,x.z),d.push(0,A,0),S.x=k*.5+.5,S.y=W*.5*A+.5,f.push(S.x,S.y),p++}for(let N=0;N<i;N++){let B=E+N,P=I+N;M===!0?h.push(P,P+1,B):h.push(P+1,P,B),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ie=class s extends Pt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uo=class s extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new L,M=new L,E=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],M),f(e[S+2],E),l(_,M,E,y)}function l(y,_,M,E){let S=E+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let R=y.clone().lerp(M,b/S),A=_.clone().lerp(M,b/S),I=S-b;for(let N=0;N<=I;N++)N===0&&b===S?x[b][N]=R:x[b][N]=R.clone().lerp(A,N/I)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[b][A+1]),d(x[b+1][A]),d(x[b][A])):(d(x[b][A+1]),d(x[b+1][A+1]),d(x[b+1][A]))}}function c(y){let _=new L;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],E=o[y+4],S=Math.max(_,M,E),x=Math.min(_,M,E);S>.9&&x<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let y=new L,_=new L,M=new L,E=new L,S=new rt,x=new rt,b=new rt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(y).add(_).add(M).divideScalar(3);let I=m(E);v(S,A+0,y,I),v(x,A+2,_,I),v(b,A+4,M,I)}}function v(y,_,M,E){E<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},bs=class s extends uo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new rt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new fe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends kn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends ur{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Od=new L,Bd=new L,dh=new iu,fh=new iu,ph=new iu,dr=class extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Bd.subVectors(i[0],i[1]).add(i[0]),c=Bd);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Od.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),dh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),fh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),ph.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ph.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dh.calc(l),fh.calc(l),ph.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function d0(s,t){let e=1-s;return e*e*t}function f0(s,t){return 2*(1-s)*s*t}function p0(s,t){return s*s*t}function Yr(s,t,e,n){return d0(s,t)+f0(s,e)+p0(s,n)}function m0(s,t){let e=1-s;return e*e*e*t}function g0(s,t){let e=1-s;return 3*e*e*s*t}function x0(s,t){return 3*(1-s)*s*s*t}function v0(s,t){return s*s*s*t}function $r(s,t,e,n,i){return m0(s,t)+g0(s,e)+x0(s,n)+v0(s,i)}var fo=class extends kn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends kn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y),$r(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends kn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends kn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,i.x,r.x,o.x),Yr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,i.x,r.x,o.x),Yr(t,i.y,r.y,o.y),Yr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(kd(a,l.x,c.x,h.x,u.x),kd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},Mh=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:dr,CubicBezierCurve:fo,CubicBezierCurve3:Ja,EllipseCurve:ur,LineCurve:po,LineCurve3:Ka,QuadraticBezierCurve:mo,QuadraticBezierCurve3:Qa,SplineCurve:go}),tl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Mh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},xo=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new po(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new mo(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new fo(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ur(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qn=class extends xo{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new xo().fromJSON(i))}return this}};function y0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Uf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=E0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vo(r,o,e,a,l,c,0),o}function Uf(s,t,e,n,i){let r;if(i===U0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=zd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zd(o/n|0,s[o],s[o+1],r);return r&&fr(r,r.next)&&(_o(r),r=r.next),r}function Ss(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&C0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?M0(s,n,i,r):_0(s)){t.push(l.i,s.i,c.i),_o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=b0(Ss(s),t),vo(s,t,e,n,i,r,2)):o===2&&S0(s,t,e,n,i,r):vo(Ss(s),t,e,n,i,r,1);break}}}function _0(s){let t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Wr(i,a,r,l,o,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ye(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),g=bh(f,p,t,e,n),y=bh(v,m,t,e,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=g&&M&&M.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Wr(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Wr(a,h,l,u,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Wr(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function b0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!fr(n,i)&&Of(n,e,e.next,i)&&yo(n,i)&&yo(i,n)&&(t.push(n.i,e.i,i.i),_o(e),_o(e.next),e=s=i),e=e.next}while(e!==s);return Ss(e)}function S0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L0(o,a)){let l=Bf(o,a);o=Ss(o,o.next),l=Ss(l,l.next),vo(o,t,e,n,i,r,0),vo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function E0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Uf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(I0(c))}i.sort(w0);for(let r=0;r<i.length;r++)e=T0(i[r],e);return e}function w0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function T0(s,t){let e=A0(s,t);if(!e)return t;let n=Bf(e,s);return Ss(n,n.next),Ss(e,e.next)}function A0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(fr(s,e))return e;do{if(fr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);yo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&R0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function R0(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function C0(s,t,e,n){let i=s;do i.z===0&&(i.z=bh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,P0(i)}function P0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function bh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function I0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ff(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Wr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ff(s,t,e,n,i,r,o,a)}function L0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!D0(s,t)&&(yo(s,t)&&yo(t,s)&&N0(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||fr(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function fr(s,t){return s.x===t.x&&s.y===t.y}function Of(s,t,e,n){let i=Ra(Ye(s,t,e)),r=Ra(Ye(s,t,n)),o=Ra(Ye(e,n,s)),a=Ra(Ye(e,n,t));return!!(i!==r&&o!==a||i===0&&Aa(s,e,t)||r===0&&Aa(s,n,t)||o===0&&Aa(e,s,n)||a===0&&Aa(e,t,n))}function Aa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ra(s){return s>0?1:s<0?-1:0}function D0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function yo(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function N0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Bf(s,t){let e=Sh(s.i,s.x,s.y),n=Sh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zd(s,t,e,n){let i=Sh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Eh=class{static triangulate(t,e,n=2){return y0(t,e,n)}},vs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Hd(t),Gd(n,t);let o=t.length;e.forEach(Hd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Gd(n,e[l]);let a=Eh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ni=class s extends ve{constructor(t=new qn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:F0,_,M=!1,E,S,x,b;if(g){_=g.getSpacedPoints(h),M=!0,d=!1;let J=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,J),S=new L,x=new L,b=new L}d||(m=0,f=0,p=0,v=0);let R=a.extractPoints(c),A=R.shape,I=R.holes;if(!vs.isClockWise(A)){A=A.reverse();for(let J=0,ut=I.length;J<ut;J++){let ht=I[J];vs.isClockWise(ht)&&(I[J]=ht.reverse())}}function B(J){let ht=10000000000000001e-36,At=J[0];for(let gt=1;gt<=J.length;gt++){let Yt=gt%J.length,Ut=J[Yt],jt=Ut.x-At.x,he=Ut.y-At.y,ye=jt*jt+he*he,D=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(At.x),Math.abs(At.y)),Kt=ht*D*D;if(ye<=Kt){J.splice(Yt,1),gt--;continue}At=Ut}}B(A),I.forEach(B);let P=I.length,k=A;for(let J=0;J<P;J++){let ut=I[J];A=A.concat(ut)}function W(J,ut,ht){return ut||ee("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ut,ht)}let H=A.length;function st(J,ut,ht){let At,gt,Yt,Ut=J.x-ut.x,jt=J.y-ut.y,he=ht.x-J.x,ye=ht.y-J.y,D=Ut*Ut+jt*jt,Kt=Ut*ye-jt*he;if(Math.abs(Kt)>Number.EPSILON){let Bt=Math.sqrt(D),me=Math.sqrt(he*he+ye*ye),dt=ut.x-jt/Bt,De=ut.y+Ut/Bt,Gt=ht.x-ye/me,Qt=ht.y+he/me,C=((Gt-dt)*ye-(Qt-De)*he)/(Ut*ye-jt*he);At=dt+Ut*C-J.x,gt=De+jt*C-J.y;let w=At*At+gt*gt;if(w<=2)return new rt(At,gt);Yt=Math.sqrt(w/2)}else{let Bt=!1;Ut>Number.EPSILON?he>Number.EPSILON&&(Bt=!0):Ut<-Number.EPSILON?he<-Number.EPSILON&&(Bt=!0):Math.sign(jt)===Math.sign(ye)&&(Bt=!0),Bt?(At=-jt,gt=Ut,Yt=Math.sqrt(D)):(At=Ut,gt=jt,Yt=Math.sqrt(D/2))}return new rt(At/Yt,gt/Yt)}let X=[];for(let J=0,ut=k.length,ht=ut-1,At=J+1;J<ut;J++,ht++,At++)ht===ut&&(ht=0),At===ut&&(At=0),X[J]=st(k[J],k[ht],k[At]);let j=[],Z,Tt=X.concat();for(let J=0,ut=P;J<ut;J++){let ht=I[J];Z=[];for(let At=0,gt=ht.length,Yt=gt-1,Ut=At+1;At<gt;At++,Yt++,Ut++)Yt===gt&&(Yt=0),Ut===gt&&(Ut=0),Z[At]=st(ht[At],ht[Yt],ht[Ut]);j.push(Z),Tt=Tt.concat(Z)}let $t;if(m===0)$t=vs.triangulateShape(k,I);else{let J=[],ut=[];for(let ht=0;ht<m;ht++){let At=ht/m,gt=f*Math.cos(At*Math.PI/2),Yt=p*Math.sin(At*Math.PI/2)+v;for(let Ut=0,jt=k.length;Ut<jt;Ut++){let he=W(k[Ut],X[Ut],Yt);Ft(he.x,he.y,-gt),At===0&&J.push(he)}for(let Ut=0,jt=P;Ut<jt;Ut++){let he=I[Ut];Z=j[Ut];let ye=[];for(let D=0,Kt=he.length;D<Kt;D++){let Bt=W(he[D],Z[D],Yt);Ft(Bt.x,Bt.y,-gt),At===0&&ye.push(Bt)}At===0&&ut.push(ye)}}$t=vs.triangulateShape(J,ut)}let $=$t.length,pt=p+v;for(let J=0;J<H;J++){let ut=d?W(A[J],Tt[J],pt):A[J];M?(x.copy(E.normals[0]).multiplyScalar(ut.x),S.copy(E.binormals[0]).multiplyScalar(ut.y),b.copy(_[0]).add(x).add(S),Ft(b.x,b.y,b.z)):Ft(ut.x,ut.y,0)}for(let J=1;J<=h;J++)for(let ut=0;ut<H;ut++){let ht=d?W(A[ut],Tt[ut],pt):A[ut];M?(x.copy(E.normals[J]).multiplyScalar(ht.x),S.copy(E.binormals[J]).multiplyScalar(ht.y),b.copy(_[J]).add(x).add(S),Ft(b.x,b.y,b.z)):Ft(ht.x,ht.y,u/h*J)}for(let J=m-1;J>=0;J--){let ut=J/m,ht=f*Math.cos(ut*Math.PI/2),At=p*Math.sin(ut*Math.PI/2)+v;for(let gt=0,Yt=k.length;gt<Yt;gt++){let Ut=W(k[gt],X[gt],At);Ft(Ut.x,Ut.y,u+ht)}for(let gt=0,Yt=I.length;gt<Yt;gt++){let Ut=I[gt];Z=j[gt];for(let jt=0,he=Ut.length;jt<he;jt++){let ye=W(Ut[jt],Z[jt],At);M?Ft(ye.x,ye.y+_[h-1].y,_[h-1].x+ht):Ft(ye.x,ye.y,u+ht)}}}Lt(),Vt();function Lt(){let J=i.length/3;if(d){let ut=0,ht=H*ut;for(let At=0;At<$;At++){let gt=$t[At];Re(gt[2]+ht,gt[1]+ht,gt[0]+ht)}ut=h+m*2,ht=H*ut;for(let At=0;At<$;At++){let gt=$t[At];Re(gt[0]+ht,gt[1]+ht,gt[2]+ht)}}else{for(let ut=0;ut<$;ut++){let ht=$t[ut];Re(ht[2],ht[1],ht[0])}for(let ut=0;ut<$;ut++){let ht=$t[ut];Re(ht[0]+H*h,ht[1]+H*h,ht[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function Vt(){let J=i.length/3,ut=0;mt(k,ut),ut+=k.length;for(let ht=0,At=I.length;ht<At;ht++){let gt=I[ht];mt(gt,ut),ut+=gt.length}n.addGroup(J,i.length/3-J,1)}function mt(J,ut){let ht=J.length;for(;--ht>=0;){let At=ht,gt=ht-1;gt<0&&(gt=J.length-1);for(let Yt=0,Ut=h+m*2;Yt<Ut;Yt++){let jt=H*Yt,he=H*(Yt+1),ye=ut+At+jt,D=ut+gt+jt,Kt=ut+gt+he,Bt=ut+At+he;ot(ye,D,Kt,Bt)}}}function Ft(J,ut,ht){l.push(J),l.push(ut),l.push(ht)}function Re(J,ut,ht){at(J),at(ut),at(ht);let At=i.length/3,gt=y.generateTopUV(n,i,At-3,At-2,At-1);Ot(gt[0]),Ot(gt[1]),Ot(gt[2])}function ot(J,ut,ht,At){at(J),at(ut),at(At),at(ut),at(ht),at(At);let gt=i.length/3,Yt=y.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);Ot(Yt[0]),Ot(Yt[1]),Ot(Yt[3]),Ot(Yt[1]),Ot(Yt[2]),Ot(Yt[3])}function at(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function Ot(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return O0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Mh[i.type]().fromJSON(i)),new s(n,t.options)}},F0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-p),new rt(v,1-g)]:[new rt(a,1-l),new rt(h,1-u),new rt(f,1-p),new rt(m,1-g)]}};function O0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pr=class s extends uo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Mo=class s extends ve{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new rt,f=new L,p=new L,v=new L,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*i,M=Math.sin(_),E=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*E,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let x=l[3*S+0]*M,b=l[3*S+1],R=l[3*S+0]*E;c.push(x,b,R)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,E=M,S=M+t.length,x=M+t.length+1,b=M+1;r.push(E,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class s extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let _=0;_<c;_++){let M=_*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;f.push(_,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},bo=class s extends ve{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new L,p=new rt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let y=g+m,_=y,M=y+n+1,E=y+n+2,S=y+1;a.push(_,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xe=class s extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,M=o+_*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=i+R*r;u.x=-S*Math.cos(A),u.y=E,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+x,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=h[g][y+1],M=h[g][y],E=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&f.push(_,M,S),(g!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $e=class s extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,_=(i+1)*(v-1)+m,M=(i+1)*v+m;l.push(g,y,M),l.push(y,_,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Vd(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Vd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Vd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function B0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function su(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var _r={clone:Ds,merge:yn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Es=class extends Nt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var gi=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nl=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=t,a=2*e-n;break;case yh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=t,l=2*n-e;break;case yh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+y*o[c+E]+_*o[l+E]+M*o[u+E];return r}},rl=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ol=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends ts{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],_=u[g+1],M=t*d+p*2,E=h[M],S=h[M+1],x=G0(n,e,y,E,i);r[p]=kf(x,v,_,S,m)}return r}};function kf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function H0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function G0(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=kf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=H0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ca(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ca(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ca(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Im(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ca(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Xd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ga;var es=class extends zn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Zr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};ll.prototype.ValueTypeName="color";var cl=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};cl.prototype.ValueTypeName="number";var hl=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends zn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Zr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new dl,fl=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ws=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mh=new fe,qd=new L,Yd=new L,mr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new L,Ia=new He,ci=new L,Eo=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pa,Ia,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new L,$d=new rt,Zd=new rt,qe=class extends Eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,$d,Zd),e.subVectors(Zd,$d)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wh=class extends mr{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=_s*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},wo=class extends is{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Th=class extends mr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends is{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends Eo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ah=class extends mr{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},To=class extends is{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var nr=-90,ir=1,gr=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(nr,ir,t,e);i.layers=this.layers,this.add(i);let r=new qe(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new qe(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new qe(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new qe(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new qe(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",V0=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",W0="[^"+ru.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",ou),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Z0=new RegExp("^"+X0+q0+Y0+$0+"$"),j0=["material","materials","bones","map"],Rh=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);j0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Rh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var du=class du{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};du.prototype.isMatrix2=!0;var Ch=du;function au(s,t,e,n){let i=J0(n);switch(e){case qh:return s*t;case Sl:return s*t/i.components*i.byteLength;case El:return s*t/i.components*i.byteLength;case os:return s*t*2/i.components*i.byteLength;case wl:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case ri:return s*t*4/i.components*i.byteLength;case Tl:return s*t*4/i.components*i.byteLength;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Pl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(s,8)*Math.max(t,8)/2;case Il:case Ll:case Nl:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Do:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case No:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J0(s){switch(s){case Pn:case Gh:return{byteLength:1,components:1};case yr:case Vh:case In:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case si:case _l:case Yn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Q0(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:yg,color_pars_fragment:_g,color_pars_vertex:Mg,color_vertex:bg,common:Sg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Ig,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Xg,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:kg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:$g,lights_phong_pars_fragment:Zg,lights_physical_fragment:jg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:Qg,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:dx,morphcolor_vertex:fx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:vx,normal_pars_fragment:yx,normal_pars_vertex:_x,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:kx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:$x,uv_pars_fragment:Zx,uv_pars_vertex:jx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:Qx,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distance_vert:av,distance_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:dv,meshbasic_vert:fv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:vv,meshnormal_vert:yv,meshnormal_frag:_v,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:Ev,meshtoon_vert:wv,meshtoon_frag:Tv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},wt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},_i={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};_i.physical={uniforms:yn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var sc={r:0,b:0,g:0},Dv=new fe,cp=new re;cp.set(-1,0,0,0,1,0,0,0,1);function Nv(s,t,e,n,i,r){let o=new Rt(0),a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let M=y.backgroundBlurriness>0;_=t.get(_,M)}return _}function p(y){let _=!1,M=f(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,_){let M=f(_);M&&M.isCubeTexture?(c===void 0&&(c=new qt(new Fe(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Ds(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=be.getTransfer(M.colorSpace)!==Ce,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qt(new Qe(2,2),new Le({name:"BackgroundMaterial",uniforms:Ds(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=be.getTransfer(M.colorSpace)!==Ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(sc,su(s)),e.buffers.color.setClear(sc.r,sc.g,sc.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function Uv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(I,N,B,P,k){let W=!1,H=u(I,P,B,N);r!==H&&(r=H,c(r.object)),W=f(I,P,B,k),W&&p(I,P,B,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(I,N,B,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,N,B,P){let k=P.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let H=I.isInstancedMesh===!0?I.id:0,st=W[H];st===void 0&&(st={},W[H]=st);let X=st[B.id];X===void 0&&(X={},st[B.id]=X);let j=X[k];return j===void 0&&(j=d(l()),X[k]=j),j}function d(I){let N=[],B=[],P=[];for(let k=0;k<e;k++)N[k]=0,B[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,N,B,P){let k=r.attributes,W=N.attributes,H=0,st=B.getAttributes();for(let X in st)if(st[X].location>=0){let Z=k[X],Tt=W[X];if(Tt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),Z===void 0||Z.attribute!==Tt||Tt&&Z.data!==Tt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(I,N,B,P){let k={},W=N.attributes,H=0,st=B.getAttributes();for(let X in st)if(st[X].location>=0){let Z=W[X];Z===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let Tt={};Tt.attribute=Z,Z&&Z.data&&(Tt.data=Z.data),k[X]=Tt,H++}r.attributes=k,r.attributesNum=H,r.index=P}function v(){let I=r.newAttributes;for(let N=0,B=I.length;N<B;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let B=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;B[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),k[I]!==N&&(s.vertexAttribDivisor(I,N),k[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let B=0,P=N.length;B<P;B++)N[B]!==I[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function _(I,N,B,P,k,W,H){H===!0?s.vertexAttribIPointer(I,N,B,k,W):s.vertexAttribPointer(I,N,B,P,k,W)}function M(I,N,B,P){v();let k=P.attributes,W=B.getAttributes(),H=N.defaultAttributeValues;for(let st in W){let X=W[st];if(X.location>=0){let j=k[st];if(j===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let Z=j.normalized,Tt=j.itemSize,$t=t.get(j);if($t===void 0)continue;let $=$t.buffer,pt=$t.type,Lt=$t.bytesPerElement,Vt=pt===s.INT||pt===s.UNSIGNED_INT||j.gpuType===_l;if(j.isInterleavedBufferAttribute){let mt=j.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Re=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)g(X.location+ot,mt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ot=0;ot<X.locationSize;ot++)_(X.location+ot,Tt/X.locationSize,pt,Z,Ft*Lt,(Re+Tt/X.locationSize*ot)*Lt,Vt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt,j.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let mt=0;mt<X.locationSize;mt++)_(X.location+mt,Tt/X.locationSize,pt,Z,Tt*Lt,Tt/X.locationSize*mt*Lt,Vt)}}else if(H!==void 0){let Z=H[st];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(X.location,Z);break;case 3:s.vertexAttrib3fv(X.location,Z);break;case 4:s.vertexAttrib4fv(X.location,Z);break;default:s.vertexAttrib1fv(X.location,Z)}}}}y()}function E(){R();for(let I in n){let N=n[I];for(let B in N){let P=N[B];for(let k in P){let W=P[k];for(let H in W)h(W[H].object),delete W[H];delete P[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let B in N){let P=N[B];for(let k in P){let W=P[k];for(let H in W)h(W[H].object),delete W[H];delete P[k]}}delete n[I.id]}function x(I){for(let N in n){let B=n[N];for(let P in B){let k=B[P];if(k[I.id]===void 0)continue;let W=k[I.id];for(let H in W)h(W[H].object),delete W[H];delete k[I.id]}}}function b(I){for(let N in n){let B=n[N],P=I.isInstancedMesh===!0?I.id:0,k=B[P];if(k!==void 0){for(let W in k){let H=k[W];for(let st in H)h(H[st].object),delete H[st];delete k[W]}delete B[P],Object.keys(B).length===0&&delete n[N]}}}function R(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Fv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ov(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ri&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Yn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Bv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ti,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,M=g.clippingState||null;l.value=M,M=h(p,d,_,f);for(let E=0;E!==_;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=f;_!==v;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var ko=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new lo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new qt(i,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=En),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Hf=256,kv=3,zv=20,hp=256,up=16,Hv=3,Gv=new L,Vv=new Rt,br=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new qt(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Gv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Vv));let m=new gr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hf,tu(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===vr?this._setSize(t.image.length===0?Hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gf(t,!1,!1),n=Math.log2(t)-kv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wv(),this._integrationMaterial=Xv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Hv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gf(s,t,e){return new ko(s,{minFilter:ii,generateMipmaps:t,type:In,colorSpace:jr,depthBuffer:e})}function zo(s,t,e){return new Le({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:tn,blending:Cs,depthTest:!1,depthWrite:!1})}function Wv(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function Xv(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function qv(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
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
	`)}function Vf(){return zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(){return zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xl||f===vl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ko(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xl||f===vl,v=f===Is||f===vr;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new br(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new br(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===xl?d.mapping=Is:f===vl&&(d.mapping=vr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function $v(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ys("WebGLRenderer: "+n+" extension not supported."),i}}}function Zv(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,_=m.count>=65535?so:io,M=new _(Math.ceil(y/3)*6,1),E=M.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,R=0;b<y;b+=3){let A=x[b+0],I=x[b+1],N=x[b+2];E[R++]=A,E[R++]=I,E[R++]=I,E[R++]=N,E[R++]=N,E[R++]=A}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let R=x+0,A=x+1,I=x+2;E[b++]=R,E[b++]=A,E[b++]=A,E[b++]=I,E[b++]=I,E[b++]=R}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function jv(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Kv(s,t,e){let n=new WeakMap,i=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*u),x=new to(S,M,E,u);x.type=Yn,x.needsUpdate=!0;let b=_*4;for(let A=0;A<u;A++){let I=m[A],N=g[A],B=y[A],P=M*E*4*A;for(let k=0;k<I.count;k++){let W=k*b;f===!0&&(i.fromBufferAttribute(I,k),S[P+W+0]=i.x,S[P+W+1]=i.y,S[P+W+2]=i.z,S[P+W+3]=0),p===!0&&(i.fromBufferAttribute(N,k),S[P+W+4]=i.x,S[P+W+5]=i.y,S[P+W+6]=i.z,S[P+W+7]=0),v===!0&&(i.fromBufferAttribute(B,k),S[P+W+8]=i.x,S[P+W+9]=i.y,S[P+W+10]=i.z,S[P+W+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new rt(M,E)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qv(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ty={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function ey(s,t,e,n,i,r){let o=new pn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new As(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,_=[],M=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let x=0;x<_.length;x++){let b=_[x];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){_=E,M=_.length>0&&_[0].isRenderPass===!0;let S=o.width,x=o.height;_.length>0&&a===null&&(a=new pn(S,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new pn(S,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&_.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Oi(S,x),r===!0&&(c.format=Bi,c.type=Ls)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<_.length;R++){let A=_[R];A.setSize&&A.setSize(S,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===vi&&_.length===0)return!1;if(y=S,S!==null){let x=S.width,b=S.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=vi,!0},this.hasRenderPass=function(){return M},this.end=function(E,S){E.toneMapping=g,m=!0;let x=o,b=a;for(let R=0;R<_.length;R++){let A=_[R];A.enabled!==!1&&(A.render(E,b,x,S),A.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,u.defines={},be.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let R=ty[v];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(y),E.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var dp=new fn,fp=new Oi(1,1),pp=new co(1),mp=new to,gp=new Xa,xp=new lo,Xf=[],qf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Zf=new Float32Array(4);function Sr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xf[i];if(r===void 0&&(r=new Float32Array(i),Xf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function en(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ac(s,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ny(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2fv(this.addr,t),nn(e,t)}}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;s.uniform3fv(this.addr,t),nn(e,t)}}function ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4fv(this.addr,t),nn(e,t)}}function oy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Zf.set(n),s.uniformMatrix2fv(this.addr,!1,Zf),nn(e,n)}}function ay(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$f.set(n),s.uniformMatrix3fv(this.addr,!1,$f),nn(e,n)}}function ly(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Yf.set(n),s.uniformMatrix4fv(this.addr,!1,Yf),nn(e,n)}}function cy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2iv(this.addr,t),nn(e,t)}}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3iv(this.addr,t),nn(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4iv(this.addr,t),nn(e,t)}}function fy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2uiv(this.addr,t),nn(e,t)}}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3uiv(this.addr,t),nn(e,t)}}function gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4uiv(this.addr,t),nn(e,t)}}function lc(s){return s.version===0&&(s.compareFunction=jh,s.needsUpdate=!0),s}function xy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lc(fp):r=dp,e.setTexture2D(t||r,i)}function vy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gp,i)}function yy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lc(pp):r=xp,e.setTextureCube(t||r,i)}function _y(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mp,i)}function My(s){switch(s){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}function by(s,t){s.uniform1fv(this.addr,t)}function Sy(s,t){let e=Sr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ey(s,t){let e=Sr(t,this.size,3);s.uniform3fv(this.addr,e)}function wy(s,t){let e=Sr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ty(s,t){let e=Sr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ay(s,t){let e=Sr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ry(s,t){let e=Sr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Cy(s,t){s.uniform1iv(this.addr,t)}function Py(s,t){s.uniform2iv(this.addr,t)}function Iy(s,t){s.uniform3iv(this.addr,t)}function Ly(s,t){s.uniform4iv(this.addr,t)}function Dy(s,t){s.uniform1uiv(this.addr,t)}function Ny(s,t){s.uniform2uiv(this.addr,t)}function Uy(s,t){s.uniform3uiv(this.addr,t)}function Fy(s,t){s.uniform4uiv(this.addr,t)}function Oy(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=lc(fp):o=dp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function By(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gp,r[o])}function ky(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=lc(pp):o=xp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function zy(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mp,r[o])}function Hy(s){switch(s){case 5126:return by;case 35664:return Sy;case 35665:return Ey;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return zy}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hy(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function jf(s,t){s.seq.push(t),s.map[t.id]=t}function Gy(s,t,e){let n=s.name,i=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),o=fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){jf(e,c===void 0?new mu(a,s,t):new gu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new xu(a),jf(e,u)),e=u}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Gy(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Jf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Vy=37297,Wy=0;function Xy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kf=new re;function qy(s){be._getMatrix(Kf,be.workingColorSpace,s);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(s)){case Jr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xy(s.getShaderSource(t),a)}else return r}function Yy(s,t){let e=qy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $y={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[Ao]:"Neutral",[kh]:"Custom"};function Zy(s,t){let e=$y[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new L;function jy(){be.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Ky(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Bo(s){return s!==""}function tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(s){return s.replace(t_,e_)}function e_(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(s){return s.replace(n_,i_)}function i_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ip(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var s_={[Rs]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function r_(s){return s_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[vr]:"ENVMAP_MODE_REFRACTION"};function a_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":o_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l_={[gl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function c_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":l_[s.combine]||"ENVMAP_BLENDING_NONE"}function h_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=r_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a_(e),u=c_(e),d=Jy(e),f=Ky(r),p=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(v=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?pe.tonemapping_pars_fragment:"",e.toneMapping!==vi?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Yy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=vu(o),o=tp(o,e),o=ep(o,e),a=vu(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,_=g+m+a,M=Jf(i,i.VERTEX_SHADER,y),E=Jf(i,i.FRAGMENT_SHADER,_);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(E)||"",P=I.trim(),k=N.trim(),W=B.trim(),H=!0,st=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let X=Qf(i,M,"vertex"),j=Qf(i,E,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+X+`
`+j)}else P!==""?te("WebGLProgram: Program Info Log:",P):(k===""||W==="")&&(st=!1);st&&(A.diagnostics={runnable:H,programLog:P,vertexShader:{log:k,prefix:v},fragmentShader:{log:W,prefix:m}})}i.deleteShader(M),i.deleteShader(E),x=new Mr(i,p),b=Qy(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,Vy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var u_=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function d_(s){return s===os||s===Do||s===No}function f_(s,t,e,n,i,r){let o=new eo,a=new yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,A,I,N){let B=A.fog,P=I.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||k,W),st=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=j!==void 0?j.length:0,Tt=0;P.morphAttributes.position!==void 0&&(Tt=1),P.morphAttributes.normal!==void 0&&(Tt=2),P.morphAttributes.color!==void 0&&(Tt=3);let $t,$,pt,Lt;if(st){let Ct=_i[st];$t=Ct.vertexShader,$=Ct.fragmentShader}else{$t=x.vertexShader,$=x.fragmentShader;let Ct=a.getVertexShaderStage(x),Pe=a.getFragmentShaderStage(x);a.update(x,Ct,Pe),pt=Ct.id,Lt=Pe.id}let Vt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,ot=!!x.map,at=!!x.matcap,Ot=!!H,J=Ot&&H.isPMREMTexture===!0,ut=!!x.aoMap,ht=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Yt=!!x.displacementMap,Ut=!!x.emissiveMap,jt=!!x.metalnessMap,he=!!x.roughnessMap,ye=x.anisotropy>0,D=x.clearcoat>0,Kt=x.diffuseRoughness>0,Bt=x.dispersion>0,me=x.retroreflectivity>0,dt=x.iridescence>0,De=x.sheen>0,Gt=x.transmission>0,Qt=ye&&!!x.anisotropyMap,C=D&&!!x.clearcoatMap,w=D&&!!x.clearcoatNormalMap,G=D&&!!x.clearcoatRoughnessMap,lt=Kt&&!!x.diffuseRoughnessMap,nt=dt&&!!x.iridescenceMap,xt=dt&&!!x.iridescenceThicknessMap,bt=De&&!!x.sheenColorMap,K=De&&!!x.sheenRoughnessMap,Q=!!x.specularMap,yt=!!x.specularColorMap,U=!!x.specularIntensityMap,tt=Gt&&!!x.transmissionMap,Y=Gt&&!!x.thicknessMap,_t=!!x.gradientMap,ft=!!x.alphaMap,vt=x.alphaTest>0,Zt=!!x.alphaHash,ue=!!x.extensions,ct=vi;x.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ct=s.toneMapping);let Jt=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ce={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:$,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:Vt===null?s.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:at,envMap:Ot,envMapMode:Ot&&H.mapping,envMapPMREM:J,envMapMaxLod:J?Jt.length-1:null,envMapSize:J?Jt[0].width:null,aoMap:ut,lightMap:ht,bumpMap:At,normalMap:gt,displacementMap:Yt,emissiveMap:Ut,normalMapObjectSpace:gt&&x.normalMapType===bf,normalMapTangentSpace:gt&&x.normalMapType===Uo,packedNormalMap:gt&&x.normalMapType===Uo&&d_(x.normalMap.format),metalnessMap:jt,roughnessMap:he,anisotropy:ye,anisotropyMap:Qt,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Kt,diffuseRoughnessMap:lt,dispersion:Bt,retroreflection:me,iridescence:dt,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:De,sheenColorMap:bt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:yt,specularIntensityMap:U,transmission:Gt,transmissionMap:tt,thicknessMap:Y,gradientMap:_t,opaque:x.transparent===!1&&x.blending===rs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:vt,alphaHash:Zt,combine:x.combine,mapUv:ot&&f(x.map.channel),aoMapUv:ut&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:At&&f(x.bumpMap.channel),normalMapUv:gt&&f(x.normalMap.channel),displacementMapUv:Yt&&f(x.displacementMap.channel),emissiveMapUv:Ut&&f(x.emissiveMap.channel),metalnessMapUv:jt&&f(x.metalnessMap.channel),roughnessMapUv:he&&f(x.roughnessMap.channel),anisotropyMapUv:Qt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:yt&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:tt&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||ye),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(ot||ft),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Oe,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ue&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=d[x.type],R;if(b){let A=_i[b];R=_r.clone(A.uniforms)}else R=x.uniforms;return R}function _(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new h_(s,b,x,i),c.push(R),h.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function p_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function m_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let _=a(d,f,p,v,m,g);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function c(d,f,p,v,m,g){let y=a(d,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||m_),n.length>1&&n.sort(f||sp),i.length>1&&i.sort(f||sp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function g_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new rp,s.set(n,[o])):i>=r.length?(o=new rp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function x_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Rt};break;case"SpotLight":e={position:new L,direction:new L,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function v_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var y_=0;function __(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function M_(s){let t=new x_,e=v_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,y=0,_=0,M=0,E=0,S=0,x=0,b=0,R=0,A=0;c.sort(__);for(let N=0,B=c.length;N<B;N++){let P=c[N],k=P.color,W=P.intensity,H=P.distance,st=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===os?st=P.shadow.map.texture:st=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*W,u+=k.g*W,d+=k.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],W);A++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Z=e.get(P);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=st;let Tt=j.getViewportCount();for(let $t=0;$t<Tt;$t++)n.sunShadowMatrix[v+$t]=j.getMatrix($t),n.sunShadowCascade[v+$t]=j._cascadeData[$t];v+=Tt,p++}n.sun[f]=X,f++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Z=e.get(P);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[y]=X;let j=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=st,x++}y++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=X,_++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let j=P.shadow,Z=e.get(P);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[M]=X,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==b||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=b,I.numLightProbes=A,n.version=y_++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let M=c[y];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function op(s){let t=new M_(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function b_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new op(s),t.set(i,[a])):r>=o.length?(a=new op(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,w_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],T_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ap=new fe,Oo=new L,pu=new L;function A_(s,t,e){let n=new Ki,i=new rt,r=new rt,o=new Ve,a=new nl,l=new il,c={},h=e.maxTextureSize,u={[ss]:tn,[tn]:ss,[Oe]:Oe},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:S_,fragmentShader:E_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Kd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=S.length;P<k;P++){let W=S[P],H=W.shadow;if(H===void 0){te("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let st=H.getFrameExtents();i.multiply(st),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,H.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xr){if(W.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pn(i.x,i.y,{format:os,type:In,minFilter:En,magFilter:En,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Oi(i.x,i.y,Yn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else W.isPointLight?(H.map=new ko(i.x),H.map.depthTexture=new co(i.x,si)):(H.map=new pn(i.x,i.y),H.map.depthTexture=new Oi(i.x,i.y,si)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ui,this.type===Rs?(H.map.depthTexture.compareFunction=X?Zh:$h,H.map.depthTexture.minFilter=En,H.map.depthTexture.magFilter=En):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Tt=0;Tt<j;Tt++){let $t=H.getCamera(Tt);if(W.isPointLight){let $=H.camera,pt=H.matrix,Lt=W.distance||$.far;Lt!==$.far&&($.far=Lt,$.updateProjectionMatrix()),Oo.setFromMatrixPosition(W.matrixWorld),$.position.copy(Oo),pu.copy($.position),pu.add(w_[Tt]),$.up.copy(T_[Tt]),$.lookAt(pu),$.updateMatrixWorld(),pt.makeTranslation(-Oo.x,-Oo.y,-Oo.z),ap.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ap,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(H.map),s.clear());let $=H.getViewport(Tt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}n=H.getFrustum(Tt),M(x,b,$t,W,Z,this.type)}H.isPointLightShadow!==!0&&this.type===xr&&y(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,I)};function y(S,x){let b=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(i.x,i.y,{format:os,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,f,v,null)}function _(S,x,b,R){let A=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,B=x.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let k=P[B];k===void 0&&(k=A.clone(),P[B]=k,x.addEventListener("dispose",E)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,R===xr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=b}return A}function M(S,x,b,R,A,I){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===xr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),k=S.material;if(Array.isArray(k)){let W=P.groups;for(let H=0,st=W.length;H<st;H++){let X=W[H],j=k[X.materialIndex];if(j&&j.visible){let Z=_(S,j,R,I);S.onBeforeShadow(s,S,x,b,P,Z,X),s.renderBufferDirect(b,null,P,Z,S,X),S.onAfterShadow(s,S,x,b,P,Z,X)}}}else if(k.visible){let W=_(S,k,R,I);S.onBeforeShadow(s,S,x,b,P,W,null),s.renderBufferDirect(b,null,P,W,S,null),S.onAfterShadow(s,S,x,b,P,W,null)}}let B=S.children;for(let P=0,k=B.length;P<k;P++)M(B[P],x,b,R,A,I)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function R_(s,t){function e(){let U=!1,tt=new Ve,Y=null,_t=new Ve(0,0,0,0);return{setMask:function(ft){Y!==ft&&!U&&(s.colorMask(ft,ft,ft,ft),Y=ft)},setLocked:function(ft){U=ft},setClear:function(ft,vt,Zt,ue,ct){ct===!0&&(ft*=ue,vt*=ue,Zt*=ue),tt.set(ft,vt,Zt,ue),_t.equals(tt)===!1&&(s.clearColor(ft,vt,Zt,ue),_t.copy(tt))},reset:function(){U=!1,Y=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,Y=null,_t=null,ft=null;return{setReversed:function(vt){if(tt!==vt){let Zt=t.get("EXT_clip_control");vt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),tt=vt;let ue=ft;ft=null,this.setClear(ue)}},getReversed:function(){return tt},setTest:function(vt){vt?mt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(vt){Y!==vt&&!U&&(s.depthMask(vt),Y=vt)},setFunc:function(vt){if(tt&&(vt=Lf[vt]),_t!==vt){switch(vt){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=vt}},setLocked:function(vt){U=vt},setClear:function(vt){ft!==vt&&(ft=vt,tt&&(vt=1-vt),s.clearDepth(vt))},reset:function(){U=!1,Y=null,_t=null,ft=null,tt=!1}}}function i(){let U=!1,tt=null,Y=null,_t=null,ft=null,vt=null,Zt=null,ue=null,ct=null;return{setTest:function(Jt){U||(Jt?mt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Jt){tt!==Jt&&!U&&(s.stencilMask(Jt),tt=Jt)},setFunc:function(Jt,ce,Ct){(Y!==Jt||_t!==ce||ft!==Ct)&&(s.stencilFunc(Jt,ce,Ct),Y=Jt,_t=ce,ft=Ct)},setOp:function(Jt,ce,Ct){(vt!==Jt||Zt!==ce||ue!==Ct)&&(s.stencilOp(Jt,ce,Ct),vt=Jt,Zt=ce,ue=Ct)},setLocked:function(Jt){U=Jt},setClear:function(Jt){ct!==Jt&&(s.clearStencil(Jt),ct=Jt)},reset:function(){U=!1,tt=null,Y=null,_t=null,ft=null,vt=null,Zt=null,ue=null,ct=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,M=null,E=null,S=null,x=null,b=new Rt(0,0,0),R=0,A=!1,I=null,N=null,B=null,P=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,st=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=st>=1):X.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=st>=2);let j=null,Z={},Tt=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),$=new Ve().fromArray(Tt),pt=new Ve().fromArray($t);function Lt(U,tt,Y,_t){let ft=new Uint8Array(4),vt=s.createTexture();s.bindTexture(U,vt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<Y;Zt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(tt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return vt}let Vt={};Vt[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Vt[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Vt[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),o.setFunc(rr),At(!1),gt(Ph),mt(s.CULL_FACE),ut(Cs);function mt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ft(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Re(U,tt){return d[U]!==tt?(s.bindFramebuffer(U,tt),d[U]=tt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=tt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function ot(U,tt){let Y=p,_t=!1;if(U){Y=f.get(tt),Y===void 0&&(Y=[],f.set(tt,Y));let ft=U.textures;if(Y.length!==ft.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Zt=ft.length;vt<Zt;vt++)Y[vt]=s.COLOR_ATTACHMENT0+vt;Y.length=ft.length,_t=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,_t=!0);_t&&s.drawBuffers(Y)}function at(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Ot={[Ps]:s.FUNC_ADD,[tf]:s.FUNC_SUBTRACT,[ef]:s.FUNC_REVERSE_SUBTRACT};Ot[nf]=s.MIN,Ot[sf]=s.MAX;let J={[rf]:s.ZERO,[of]:s.ONE,[af]:s.SRC_COLOR,[Dh]:s.SRC_ALPHA,[ff]:s.SRC_ALPHA_SATURATE,[uf]:s.DST_COLOR,[cf]:s.DST_ALPHA,[lf]:s.ONE_MINUS_SRC_COLOR,[Nh]:s.ONE_MINUS_SRC_ALPHA,[df]:s.ONE_MINUS_DST_COLOR,[hf]:s.ONE_MINUS_DST_ALPHA,[pf]:s.CONSTANT_COLOR,[mf]:s.ONE_MINUS_CONSTANT_COLOR,[gf]:s.CONSTANT_ALPHA,[xf]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(U,tt,Y,_t,ft,vt,Zt,ue,ct,Jt){if(U===Cs){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),U!==Qd){if(U!==g||Jt!==A){if((y!==Ps||E!==Ps)&&(s.blendEquation(s.FUNC_ADD),y=Ps,E=Ps),Jt)switch(U){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ze:s.blendFunc(s.ONE,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ze:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ih:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}_=null,M=null,S=null,x=null,b.set(0,0,0),R=0,g=U,A=Jt}return}ft=ft||tt,vt=vt||Y,Zt=Zt||_t,(tt!==y||ft!==E)&&(s.blendEquationSeparate(Ot[tt],Ot[ft]),y=tt,E=ft),(Y!==_||_t!==M||vt!==S||Zt!==x)&&(s.blendFuncSeparate(J[Y],J[_t],J[vt],J[Zt]),_=Y,M=_t,S=vt,x=Zt),(ue.equals(b)===!1||ct!==R)&&(s.blendColor(ue.r,ue.g,ue.b,ct),b.copy(ue),R=ct),g=U,A=!1}function ht(U,tt){U.side===Oe?Ft(s.CULL_FACE):mt(s.CULL_FACE);let Y=U.side===tn;tt&&(Y=!Y),At(Y),U.blending===rs&&U.transparent===!1?ut(Cs):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;a.setTest(_t),_t&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function At(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function gt(U){U!==jd?(mt(s.CULL_FACE),U!==N&&(U===Ph?s.cullFace(s.BACK):U===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),N=U}function Yt(U){U!==B&&(H&&s.lineWidth(U),B=U)}function Ut(U,tt,Y){U?(mt(s.POLYGON_OFFSET_FILL),(P!==tt||k!==Y)&&(P=tt,k=Y,o.getReversed()&&(tt=-tt,Y=-Y),s.polygonOffset(tt,Y))):Ft(s.POLYGON_OFFSET_FILL)}function jt(U){U?mt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function he(U){U===void 0&&(U=s.TEXTURE0+W-1),j!==U&&(s.activeTexture(U),j=U)}function ye(U,tt,Y){Y===void 0&&(j===null?Y=s.TEXTURE0+W-1:Y=j);let _t=Z[Y];_t===void 0&&(_t={type:void 0,texture:void 0},Z[Y]=_t),(_t.type!==U||_t.texture!==tt)&&(j!==Y&&(s.activeTexture(Y),j=Y),s.bindTexture(U,tt||Vt[U]),_t.type=U,_t.texture=tt)}function D(){let U=Z[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Kt(){try{s.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Bt(){try{s.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function me(){try{s.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function dt(){try{s.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function De(){try{s.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Qt(){try{s.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function C(){try{s.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function w(){try{s.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function G(){try{s.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function lt(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function nt(U,tt){u[U]!==tt&&(s.pixelStorei(U,tt),u[U]=tt)}function xt(U){$.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function bt(U){pt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),pt.copy(U))}function K(U,tt){let Y=c.get(tt);Y===void 0&&(Y=new WeakMap,c.set(tt,Y));let _t=Y.get(U);_t===void 0&&(_t=s.getUniformBlockIndex(tt,U.name),s.uniformBlockBinding(tt,_t,_t),Y.set(U,_t))}function Q(U,tt,Y){let ft=c.get(tt).get(U);l[ft]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,Y),l[ft]=Y)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,Z={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,M=null,E=null,S=null,x=null,b=new Rt(0,0,0),R=0,A=!1,I=null,N=null,B=null,P=null,k=null,$.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ft,bindFramebuffer:Re,drawBuffers:ot,useProgram:at,setBlending:ut,setMaterial:ht,setFlipSided:At,setCullFace:gt,setLineWidth:Yt,setPolygonOffset:Ut,setScissorTest:jt,activeTexture:he,bindTexture:ye,unbindTexture:D,compressedTexImage2D:Kt,compressedTexImage3D:Bt,texImage2D:w,texImage3D:G,pixelStorei:nt,getParameter:lt,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Qt,texStorage3D:C,texSubImage2D:me,texSubImage3D:dt,compressedTexSubImage2D:De,compressedTexSubImage3D:Gt,scissor:xt,viewport:bt,reset:yt}}function C_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Kr("canvas")}function y(C,w,G){let lt=1,nt=Qt(C);if((nt.width>G||nt.height>G)&&(lt=G/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xt=Math.floor(lt*nt.width),bt=Math.floor(lt*nt.height);d===void 0&&(d=g(xt,bt));let K=w?g(xt,bt):d;return K.width=xt,K.height=bt,K.getContext("2d").drawImage(C,0,0,xt,bt),te("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+bt+")."),K}else return"data"in C&&te("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function _(C){return C.generateMipmaps}function M(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,w,G,lt,nt,xt=!1){if(C!==null){if(s[C]!==void 0)return s[C];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;lt&&(bt=t.get("EXT_texture_norm16"),bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&bt&&(K=bt.R16_EXT),G===s.SHORT&&bt&&(K=bt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),w===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&bt&&(K=bt.RG16_EXT),G===s.SHORT&&bt&&(K=bt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(G===s.UNSIGNED_SHORT&&bt&&(K=bt.RGB16_EXT),G===s.SHORT&&bt&&(K=bt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let Q=xt?Jr:be.getTransfer(nt);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=Q===Ce?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&bt&&(K=bt.RGBA16_EXT),G===s.SHORT&&bt&&(K=bt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(C,w){let G;return C?w===null||w===si||w===Ls?G=s.DEPTH24_STENCIL8:w===Yn?G=s.DEPTH32F_STENCIL8:w===yr&&(G=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===si||w===Ls?G=s.DEPTH_COMPONENT24:w===Yn?G=s.DEPTH_COMPONENT32F:w===yr&&(G=s.DEPTH_COMPONENT16),G}function b(C,w){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),v.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function I(C){B(C.target)}function N(C){P(C.target)}function B(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",N),A(C),st(C)}function k(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):B(w))}p.clear(),u.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,lt=f.get(G);if(lt){let nt=lt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(C),Object.keys(lt).length===0&&f.delete(G)}n.remove(C)}function H(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let G=C.source,lt=f.get(G);delete lt[w.__cacheKey],o.memory.textures--}function st(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&B(G),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let xt=0;xt<w.__webglFramebuffer[nt].length;xt++)s.deleteFramebuffer(w.__webglFramebuffer[nt][xt]);else s.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[nt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=C.textures;for(let nt=0,xt=lt.length;nt<xt;nt++){let bt=n.get(lt[nt]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(lt[nt])}n.remove(C)}let X=0;function j(){X=0}function Z(){return X}function Tt(C){X=C}function $t(){let C=X;return C>=i.maxTextures&&te("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function $(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function pt(C,w){let G=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let lt=C.image;if(lt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function Lt(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ht(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Vt(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ht(G,C,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function mt(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){At(G,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let Ft={[ui]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},Re={[cn]:s.NEAREST,[_f]:s.NEAREST_MIPMAP_NEAREST,[Ro]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[yl]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},ot={[Ef]:s.NEVER,[jh]:s.ALWAYS,[wf]:s.LESS,[$h]:s.LEQUAL,[Tf]:s.EQUAL,[Zh]:s.GEQUAL,[Af]:s.GREATER,[Rf]:s.NOTEQUAL};function at(C,w){if(w.type===Yn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===En||w.magFilter===yl||w.magFilter===Ro||w.magFilter===ii||w.minFilter===En||w.minFilter===yl||w.minFilter===Ro||w.minFilter===ii)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Ft[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ft[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ft[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Re[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ro&&w.minFilter!==ii||w.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),R(w));let lt=w.source,nt=f.get(lt);nt===void 0&&(nt={},f.set(lt,nt));let xt=$(w);if(xt!==C.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[xt].usedTimes++;let bt=nt[C.__cacheKey];bt!==void 0&&(nt[C.__cacheKey].usedTimes--,bt.usedTimes===0&&H(w)),C.__cacheKey=xt,C.__webglTexture=nt[xt].texture}return G}function J(C,w,G){return Math.floor(Math.floor(C/G)/w)}function ut(C,w,G,lt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,G,lt,w.data);else{xt.sort((U,tt)=>U.start-tt.start);let bt=0;for(let U=1;U<xt.length;U++){let tt=xt[bt],Y=xt[U],_t=tt.start+tt.count,ft=J(Y.start,w.width,4),vt=J(tt.start,w.width,4);Y.start<=_t+1&&ft===vt&&J(Y.start+Y.count-1,w.width,4)===ft?tt.count=Math.max(tt.count,Y.start+Y.count-tt.start):(++bt,xt[bt]=Y)}xt.length=bt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let U=0,tt=xt.length;U<tt;U++){let Y=xt[U],_t=Math.floor(Y.start/4),ft=Math.ceil(Y.count/4),vt=_t%w.width,Zt=Math.floor(_t/w.width),ue=ft,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(s.TEXTURE_2D,0,vt,Zt,ue,ct,G,lt,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function ht(C,w,G){let lt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=s.TEXTURE_3D);let nt=Ot(C,w),xt=w.source;e.bindTexture(lt,C.__webglTexture,s.TEXTURE0+G);let bt=n.get(xt);if(xt.version!==bt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=be.getPrimaries(be.workingColorSpace),Jt=w.colorSpace===ki?null:be.getPrimaries(w.colorSpace),ce=w.colorSpace===ki||ct===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=y(w.image,!1,i.maxTextureSize);Q=Gt(w,Q);let yt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),tt=S(w.internalFormat,yt,U,w.normalized,w.colorSpace,w.isVideoTexture);at(lt,w);let Y,_t=w.mipmaps,ft=w.isVideoTexture!==!0,vt=bt.__version===void 0||nt===!0,Zt=xt.dataReady,ue=b(w,Q);if(w.isDepthTexture)tt=x(w.format===Bi,w.type),vt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,yt,U,null));else if(w.isDataTexture)if(_t.length>0){ft&&vt&&e.texStorage2D(s.TEXTURE_2D,ue,tt,_t[0].width,_t[0].height);for(let ct=0,Jt=_t.length;ct<Jt;ct++)Y=_t[ct],ft?Zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Y.width,Y.height,yt,U,Y.data):e.texImage2D(s.TEXTURE_2D,ct,tt,Y.width,Y.height,0,yt,U,Y.data);w.generateMipmaps=!1}else ft?(vt&&e.texStorage2D(s.TEXTURE_2D,ue,tt,Q.width,Q.height),Zt&&ut(w,Q,yt,U)):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,yt,U,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ue,tt,_t[0].width,_t[0].height,Q.depth);for(let ct=0,Jt=_t.length;ct<Jt;ct++)if(Y=_t[ct],w.format!==ri)if(yt!==null)if(ft){if(Zt)if(w.layerUpdates.size>0){let ce=au(Y.width,Y.height,w.format,w.type);for(let Ct of w.layerUpdates){let Pe=Y.data.subarray(Ct*ce/Y.data.BYTES_PER_ELEMENT,(Ct+1)*ce/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Ct,Y.width,Y.height,1,yt,Pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Y.width,Y.height,Q.depth,yt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,tt,Y.width,Y.height,Q.depth,0,Y.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Y.width,Y.height,Q.depth,yt,U,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,tt,Y.width,Y.height,Q.depth,0,yt,U,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&vt&&e.texStorage2D(s.TEXTURE_2D,ue,tt,_t[0].width,_t[0].height);for(let ct=0,Jt=_t.length;ct<Jt;ct++)Y=_t[ct],w.format!==ri?yt!==null?ft?Zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Y.width,Y.height,yt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,tt,Y.width,Y.height,0,Y.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Y.width,Y.height,yt,U,Y.data):e.texImage2D(s.TEXTURE_2D,ct,tt,Y.width,Y.height,0,yt,U,Y.data)}else if(w.isDataArrayTexture)if(ft){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ue,tt,Q.width,Q.height,Q.depth),Zt)if(w.layerUpdates.size>0){let ct=au(Q.width,Q.height,w.format,w.type);for(let Jt of w.layerUpdates){let ce=Q.data.subarray(Jt*ct/Q.data.BYTES_PER_ELEMENT,(Jt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,Q.width,Q.height,1,yt,U,ce)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,yt,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,yt,U,Q.data);else if(w.isData3DTexture)ft?(vt&&e.texStorage3D(s.TEXTURE_3D,ue,tt,Q.width,Q.height,Q.depth),Zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,yt,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,yt,U,Q.data);else if(w.isFramebufferTexture){if(vt)if(ft)e.texStorage2D(s.TEXTURE_2D,ue,tt,Q.width,Q.height);else{let ct=Q.width,Jt=Q.height;for(let ce=0;ce<ue;ce++)e.texImage2D(s.TEXTURE_2D,ce,tt,ct,Jt,0,yt,U,null),ct>>=1,Jt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ct=s.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),u.add(w),ct.onpaint=Jt=>{let ce=Jt.changedElements;for(let Ct of u)ce.includes(Ct.image)&&(Ct.needsUpdate=!0)},ct.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let ce=s.RGBA,Ct=s.RGBA,Pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ce,Ct,Pe,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ft&&vt){let ct=Qt(_t[0]);e.texStorage2D(s.TEXTURE_2D,ue,tt,ct.width,ct.height)}for(let ct=0,Jt=_t.length;ct<Jt;ct++)Y=_t[ct],ft?Zt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,yt,U,Y):e.texImage2D(s.TEXTURE_2D,ct,tt,yt,U,Y);w.generateMipmaps=!1}else if(ft){if(vt){let ct=Qt(Q);e.texStorage2D(s.TEXTURE_2D,ue,tt,ct.width,ct.height)}Zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,tt,yt,U,Q);_(w)&&w.mipmapsAutoUpdate===!0&&M(lt),bt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function At(C,w,G){if(w.image.length!==6)return;let lt=Ot(C,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let xt=n.get(nt);if(nt.version!==xt.__version||lt===!0){e.activeTexture(s.TEXTURE0+G);let bt=be.getPrimaries(be.workingColorSpace),K=w.colorSpace===ki?null:be.getPrimaries(w.colorSpace),Q=w.colorSpace===ki||bt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let Ct=0;Ct<6;Ct++)!yt&&!U?tt[Ct]=y(w.image[Ct],!0,i.maxCubemapSize):tt[Ct]=U?w.image[Ct].image:w.image[Ct],tt[Ct]=Gt(w,tt[Ct]);let Y=tt[0],_t=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),vt=S(w.internalFormat,_t,ft,w.normalized,w.colorSpace),Zt=w.isVideoTexture!==!0,ue=xt.__version===void 0||lt===!0,ct=nt.dataReady,Jt=b(w,Y);at(s.TEXTURE_CUBE_MAP,w);let ce;if(w.isDepthTexture){if(vt=x(w.format===Bi,w.type),ue)if(Zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,Y.width,Y.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Y.width,Y.height,0,_t,ft,null)}else if(yt){Zt&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,vt,Y.width,Y.height);for(let Ct=0;Ct<6;Ct++){ce=tt[Ct].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let on=ce[Pe];w.format!==ri?_t!==null?Zt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,0,0,on.width,on.height,_t,on.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,vt,on.width,on.height,0,on.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,0,0,on.width,on.height,_t,ft,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,vt,on.width,on.height,0,_t,ft,on.data)}}}else{if(ce=w.mipmaps,Zt&&ue){ce.length>0&&Jt++;let Ct=Qt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){Zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,tt[Ct].width,tt[Ct].height,_t,ft,tt[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,tt[Ct].width,tt[Ct].height,0,_t,ft,tt[Ct].data);for(let Pe=0;Pe<ce.length;Pe++){let Xi=ce[Pe].image[Ct].image;Zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,0,0,Xi.width,Xi.height,_t,ft,Xi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,vt,Xi.width,Xi.height,0,_t,ft,Xi.data)}}else{Zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,_t,ft,tt[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,_t,ft,tt[Ct]);for(let Pe=0;Pe<ce.length;Pe++){let on=ce[Pe];Zt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,0,0,_t,ft,on.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,vt,_t,ft,on.image[Ct])}}}_(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),xt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function gt(C,w,G,lt,nt,xt){let bt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=S(G.internalFormat,bt,K,G.normalized,G.colorSpace),yt=n.get(w),U=n.get(G);if(U.__renderTarget=w,!yt.__hasExternalTextures){let tt=Math.max(1,w.width>>xt),Y=Math.max(1,w.height>>xt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,Q,tt,Y,w.depth,0,bt,K,null):e.texImage2D(nt,xt,Q,tt,Y,0,bt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),dt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,nt,U.__webglTexture,0,me(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,nt,U.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let lt=w.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,xt=x(w.stencilBuffer,nt),bt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(w),xt,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(w),xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,C)}else{let lt=w.textures;for(let nt=0;nt<lt.length;nt++){let xt=lt[nt],bt=r.convert(xt.format,xt.colorSpace),K=r.convert(xt.type),Q=S(xt.internalFormat,bt,K,xt.normalized,xt.colorSpace);dt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(w),Q,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(w),Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(C,w,G){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let xt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),lt?mt(w.depthTexture,0):pt(w.depthTexture,0);let bt=nt.__webglTexture,K=me(w),Q=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,yt=w.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ui)dt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,Q,bt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,yt,Q,bt,0);else if(w.depthTexture.format===Bi)dt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,Q,bt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,yt,Q,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=lt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)Ut(w.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Ut(w.__webglFramebuffer[0],C,0):Ut(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=s.createRenderbuffer(),Yt(w.__webglDepthbuffer[lt],C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Yt(w.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function he(C,w,G){let lt=n.get(C);w!==void 0&&gt(lt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&jt(C)}function ye(C){let w=C.texture,G=n.get(C),lt=n.get(w);C.addEventListener("dispose",N),R(C);let nt=C.textures,xt=C.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=w.version,o.memory.textures++),xt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(bt)for(let K=0,Q=nt.length;K<Q;K++){let yt=n.get(nt[K]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&dt(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let Q=nt[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let yt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),tt=S(Q.internalFormat,yt,U,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Y=me(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,tt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Yt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),at(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)gt(G.__webglFramebuffer[K][Q],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else gt(G.__webglFramebuffer[K],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let K=0,Q=nt.length;K<Q;K++){let yt=nt[K],U=n.get(yt),tt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),at(tt,yt),gt(G.__webglFramebuffer,C,yt,s.COLOR_ATTACHMENT0+K,tt,0),_(yt)&&M(tt)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,lt.__webglTexture),at(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)gt(G.__webglFramebuffer[Q],C,w,s.COLOR_ATTACHMENT0,K,Q);else gt(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,K,0);_(w)?M(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&jt(C)}function D(C){let w=C.textures;for(let G=0,lt=w.length;G<lt;G++){let nt=w[G];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let xt=E(C),bt=n.get(nt).__webglTexture;e.bindTexture(xt,bt),M(xt),e.unbindTexture()}}}let Kt=[];function Bt(C){if(C.samples>0){if(dt(C)===!1){let w=C.textures,G=C.width,lt=C.height,nt=s.COLOR_BUFFER_BIT,xt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(C),K=w.length>1;if(K)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let U=n.get(w[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,G,lt,0,0,G,lt,nt,s.NEAREST),l===!0&&(Kt.length=0,Kt.push(s.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Kt.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let U=n.get(w[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function me(C){return Math.min(i.maxSamples,C.samples)}function dt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Gt(C,w){let G=C.colorSpace,lt=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==jr&&G!==ki&&(be.getTransfer(G)===Ce?(lt!==ri||nt!==Pn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",G)),w}function Qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=j,this.getTextureUnits=Z,this.setTextureUnits=Tt,this.setTexture2D=pt,this.setTexture2DArray=Lt,this.setTexture3D=Vt,this.setTextureCube=mt,this.rebindTextures=he,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=dt,this.dispose=k}function P_(s,t){function e(n,i=ki){let r,o=be.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===ri)return s.RGBA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===El)return s.RED_INTEGER;if(n===os)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Do||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===ec||n===No||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:I_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends di{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Mu,g={},y=e.getContextAttributes(),_=null,M=null,E=[],S=[],x=new rt,b=null,R=null,A=new qe;A.viewport=new Ve;let I=new qe;I.viewport=new Ve;let N=[A,I],B=new pl,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pt=E[$];return pt===void 0&&(pt=new cr,E[$]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function($){let pt=E[$];return pt===void 0&&(pt=new cr,E[$]=pt),pt.getGripSpace()},this.getHand=function($){let pt=E[$];return pt===void 0&&(pt=new cr,E[$]=pt),pt.getHandSpace()};function W($){let pt=S.indexOf($.inputSource);if(pt===-1)return;let Lt=E[pt];Lt!==void 0&&(Lt.update($.inputSource,$.frame,c||o),Lt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",st);for(let $=0;$<E.length;$++){let pt=S[$];pt!==null&&(S[$]=null,E[$].disconnect(pt))}P=null,k=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(_),f=null,d=null,u=null,i=null,M=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",H),i.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Vt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?Bi:Ui,Vt=y.stencil?Ls:si);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new pn(d.textureWidth,d.textureHeight,{format:ri,type:Pn,depthTexture:new Oi(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st($){for(let pt=0;pt<$.removed.length;pt++){let Lt=$.removed[pt],Vt=S.indexOf(Lt);Vt>=0&&(S[Vt]=null,E[Vt].disconnect(Lt))}for(let pt=0;pt<$.added.length;pt++){let Lt=$.added[pt],Vt=S.indexOf(Lt);if(Vt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=S.length){S.push(Lt),Vt=Ft;break}else if(S[Ft]===null){S[Ft]=Lt,Vt=Ft;break}if(Vt===-1)break}let mt=E[Vt];mt&&mt.connect(Lt)}}function X($,pt){pt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let pt=$.near,Lt=$.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),B.near=I.near=A.near=pt,B.far=I.far=A.far=Lt,(P!==B.near||k!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,k=B.far),B.layers.mask=$.layers.mask|6,A.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let Vt=$.parent,mt=B.cameras;X(B,Vt);for(let Ft=0;Ft<mt.length;Ft++)X(mt[Ft],Vt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),j($,B,Vt)};function j($,pt,Lt){Lt===null?$.matrix.copy(pt.matrixWorld):($.matrix.copy(Lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(pt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pt.projectionMatrix),$.projectionMatrixInverse.copy(pt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_s*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let Z=null;function Tt($,pt){if(h=pt.getViewerPose(c||o),p=pt,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Vt=!1;Lt.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let ot=0;ot<Lt.length;ot++){let at=Lt[ot],Ot=null;if(f!==null)Ot=f.getViewport(at);else{let ut=u.getViewSubImage(d,at);Ot=ut.viewport,ot===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let J=N[ot];J===void 0&&(J=new qe,J.layers.enable(ot),J.viewport=new Ve,N[ot]=J),J.matrix.fromArray(at.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(at.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ot===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(J)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ot=u.getDepthInformation(Lt[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,i.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let ot=0;ot<Lt.length;ot++){let at=Lt[ot].camera;if(at){let Ot=g[at];Ot||(Ot=new ho,g[at]=Ot);let J=u.getCameraImage(at);Ot.sourceTexture=J}}}}for(let Lt=0;Lt<E.length;Lt++){let Vt=S[Lt],mt=E[Lt];Vt!==null&&mt!==void 0&&mt.update(Vt,pt,c||o)}Z&&Z($,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let $t=new lp;$t.setAnimationLoop(Tt),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}},D_=new fe,vp=new re;vp.set(-1,0,0,0,1,0,0,0,1);function N_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,su(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function U_(s,t,e,n){let i={},r={};function o(y,_){let M=_.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,_){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let _=s.createBuffer(),M=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=i[y.id],M=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],S,R,E);else h(b,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,M,E){if(d(y,_,M,E)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],I=v(A,!0);u(A,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function d(y,_,M,E){let S=y.value,x=_+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let b=E[x],R=!1;for(let A=0;A<S.length;A++)f(S[A],b,A)===!0&&(R=!0);return R}return f(S,E,x)}function f(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let E=_[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let _=y.uniforms,M=0,E=16;for(let x=0,b=_.length;x<b;x++){let R=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,I=R.length;A<I;A++){let N=R[A],B=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(_[x])||Array.isArray(N.value),k=M;for(let H=0,st=B.length;H<st;H++){let X=B[H],j=v(X,P),Z=M%E,Tt=Z%j.boundary,$t=Z+Tt;M+=Tt,$t!==0&&E-$t<j.storage&&(M+=E-$t),H===0&&(k=M),M+=j.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let S=M%E;return S>0&&(M+=E-S),y.__size=M,y.__cache={},this}function v(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function O_(){return yi===null&&(yi=new oo(F_,16,16,os,In),yi.name="DFG_LUT",yi.minFilter=En,yi.magFilter=En,yi.wrapS=hi,yi.wrapT=hi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var oc=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Tl,wl,El]),g=new Set([Pn,si,yr,Ls,Ml,bl]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,S=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,B=null,P=null,k=null;this._outputColorSpace=Ge;let W=0,H=0,st=null,X=-1,j=null,Z=new Ve,Tt=new Ve,$t=null,$=new Rt(0),pt=0,Lt=e.width,Vt=e.height,mt=1,Ft=null,Re=null,ot=new Ve(0,0,Lt,Vt),at=new Ve(0,0,Lt,Vt),Ot=!1,J=new Ki,ut=new Ya,ht=!1,At=!1,gt=new fe,Yt=new L,Ut=new Ve,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ye(){return st===null?mt:1}let D=n;function Kt(T,F){return e.getContext(T,F)}let Bt,me,dt,De,Gt,Qt,C,w,G,lt,nt,xt,bt,K,Q,yt,U,tt,Y,_t,ft,vt,Zt;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let F="webgl2";if(D=Kt(F,T),D===null)throw Kt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(T){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ee("WebGLRenderer: "+T.message),T}function ue(){Bt=new $v(D),Bt.init(),ft=new P_(D,Bt),me=new Ov(D,Bt,t,ft),dt=new R_(D,Bt),me.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),B=D.createFramebuffer(),P=D.createFramebuffer(),k=D.createFramebuffer(),De=new Jv(D),Gt=new p_,Qt=new C_(D,Bt,dt,Gt,me,ft,De),C=new Yv(A),w=new Q0(D),vt=new Uv(D,w),G=new Zv(D,w,De,vt),lt=new Qv(D,G,w,vt,De),tt=new Kv(D,me,Qt),Q=new Bv(Gt),nt=new f_(A,C,Bt,me,vt,Q),xt=new N_(A,Gt),bt=new g_,K=new b_(Bt),U=new Nv(A,C,dt,lt,p,l),yt=new A_(A,lt,me),Zt=new U_(D,De,me,dt),Y=new Fv(D,Bt,De),_t=new jv(D,Bt,De),De.programs=nt.programs,A.capabilities=me,A.extensions=Bt,A.properties=Gt,A.renderLists=bt,A.shadowMap=yt,A.state=dt,A.info=De}v!==Pn&&(R=new ey(v,e.width,e.height,a,i,r));let ct=new bu(A,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T!==void 0&&(mt=T,this.setSize(Lt,Vt,!1))},this.getSize=function(T){return T.set(Lt,Vt)},this.setSize=function(T,F,q=!0){if(ct.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=T,Vt=F,e.width=Math.floor(T*mt),e.height=Math.floor(F*mt),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Lt*mt,Vt*mt).floor()},this.setDrawingBufferSize=function(T,F,q){Lt=T,Vt=F,mt=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===Pn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,F,q,z){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,F,q,z),dt.viewport(Z.copy(ot).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,F,q,z){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,F,q,z),dt.scissor(Tt.copy(at).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){dt.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let z=0;if(T){let V=!1;if(st!==null){let St=st.texture.format;V=m.has(St)}if(V){let St=st.texture.type,kt=g.has(St),Mt=U.getClearColor(),It=U.getClearAlpha(),Wt=Mt.r,oe=Mt.g,_e=Mt.b;kt?(y[0]=Wt,y[1]=oe,y[2]=_e,y[3]=It,D.clearBufferuiv(D.COLOR,0,y)):(_[0]=Wt,_[1]=oe,_[2]=_e,_[3]=It,D.clearBufferiv(D.COLOR,0,_))}else z|=D.COLOR_BUFFER_BIT}F&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),bt.dispose(),K.dispose(),Qt.dispose(),Gt.dispose(),C.dispose(),lt.dispose(),G.dispose(),vt.dispose(),Zt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ed),ct.removeEventListener("sessionend",nd),us.stop()};function Jt(T){T.preventDefault(),Qr("WebGLRenderer: Context Lost."),I=!0}function ce(){Qr("WebGLRenderer: Context Restored."),I=!1;let T=De.autoReset,F=yt.enabled,q=yt.autoUpdate,z=yt.needsUpdate,V=yt.type;ue(),De.autoReset=T,yt.enabled=F,yt.autoUpdate=q,yt.needsUpdate=z,yt.type=V}function Ct(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pe(T){let F=T.target;F.removeEventListener("dispose",Pe),on(F)}function on(T){Xi(T),Gt.remove(T)}function Xi(T){let F=Gt.get(T).programs;F!==void 0&&(F.forEach(function(q){nt.releaseProgram(q)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,z,V,St){F===null&&(F=jt);let kt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Mt=Am(T,F,q,z,V);dt.setMaterial(z,kt);let It=q.index,Wt=1;if(z.wireframe===!0){if(It=G.getWireframeAttribute(q),It===void 0)return;Wt=2}let oe=q.drawRange,_e=q.attributes.position,zt=oe.start*Wt,Me=(oe.start+oe.count)*Wt;St!==null&&(zt=Math.max(zt,St.start*Wt),Me=Math.min(Me,(St.start+St.count)*Wt)),It!==null?(zt=Math.max(zt,0),Me=Math.min(Me,It.count)):_e!=null&&(zt=Math.max(zt,0),Me=Math.min(Me,_e.count));let je=Me-zt;if(je<0||je===1/0)return;vt.setup(V,z,Mt,q,It);let ke,Ne=Y;if(It!==null&&(ke=w.get(It),Ne=_t,Ne.setIndex(ke)),V.isMesh)z.wireframe===!0?(dt.setLineWidth(z.wireframeLinewidth*ye()),Ne.setMode(D.LINES)):Ne.setMode(D.TRIANGLES);else if(V.isLine){let mn=z.linewidth;mn===void 0&&(mn=1),dt.setLineWidth(mn*ye()),V.isLineSegments?Ne.setMode(D.LINES):V.isLineLoop?Ne.setMode(D.LINE_LOOP):Ne.setMode(D.LINE_STRIP)}else V.isPoints?Ne.setMode(D.POINTS):V.isSprite&&Ne.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let mn=V._multiDrawStarts,Ht=V._multiDrawCounts,bn=V._multiDrawCount,Te=It?w.get(It).bytesPerElement:1,ds=Gt.get(z).currentProgram.getUniforms();for(let gn=0;gn<bn;gn++)ds.setValue(D,"_gl_DrawID",gn),Ne.render(mn[gn]/Te,Ht[gn])}else if(V.isInstancedMesh)Ne.renderInstances(zt,je,V.count);else if(q.isInstancedBufferGeometry){let mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ht=Math.min(q.instanceCount,mn);Ne.renderInstances(zt,je,Ht)}else Ne.render(zt,je)};function td(T,F,q,z){N!==null&&T.isNodeMaterial&&N.setObject(z,T),ht===!0&&Q.setState(T,q,!1),T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Dr(T,F,z),T.side=ss,T.needsUpdate=!0,Dr(T,F,z),T.side=Oe):Dr(T,F,z)}this.compile=function(T,F,q=null){q===null&&(q=T),N!==null&&N.renderStart(T,F,q),S=K.get(q),S.init(F),b.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),At=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,At),ht===!0&&Q.setGlobalState(this.clippingPlanes,F),N!==null&&yt.render(S.state.shadowsArray,q,F);let z=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let St=V.material;if(St)if(Array.isArray(St))for(let kt=0;kt<St.length;kt++){let Mt=St[kt];td(Mt,q,F,V),z.add(Mt)}else td(St,q,F,V),z.add(St)}),S=b.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(T,F,q=null){let z=this.compile(T,F,q);return new Promise(V=>{function St(){if(z.forEach(function(kt){let It=Gt.get(kt).currentProgram;(It===void 0||It.isReady())&&z.delete(kt)}),z.size===0){V(T);return}setTimeout(St,10)}Bt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Vc=null;function wm(T){Vc&&Vc(T)}function ed(){us.stop()}function nd(){us.start()}let us=new lp;us.setAnimationLoop(wm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){Vc=T,ct.setAnimationLoop(T),T===null?us.stop():us.start()},ct.addEventListener("sessionstart",ed),ct.addEventListener("sessionend",nd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,F);let q=ct.enabled===!0&&ct.isPresenting===!0,z=R!==null&&(st===null||q)&&R.begin(A,st);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,st),S=K.get(T,b.length),S.init(F),S.state.textureUnits=Qt.getTextureUnits(),b.push(S),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):J.setFromProjectionMatrix(gt,Vn,F.reversedDepth),At=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,At),E=bt.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let kt=A.xr.getDepthSensingMesh();kt!==null&&Wc(kt,F,-1/0,A.sortObjects)}Wc(T,F,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Ft,Re),he=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,he&&U.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Q.beginShadows();let V=S.state.shadowsArray;if(yt.render(V,T,F),ht===!0&&Q.endShadows(),(z&&R.hasRenderPass())===!1){let kt=E.opaque,Mt=E.transmissive;if(S.setupLights(),F.isArrayCamera){let It=F.cameras;if(Mt.length>0)for(let Wt=0,oe=It.length;Wt<oe;Wt++){let _e=It[Wt];sd(kt,Mt,T,_e)}he&&U.render(T);for(let Wt=0,oe=It.length;Wt<oe;Wt++){let _e=It[Wt];id(E,T,_e,_e.viewport)}}else Mt.length>0&&sd(kt,Mt,T,F),he&&U.render(T),id(E,T,F)}st!==null&&H===0&&(Qt.updateMultisampleRenderTarget(st),Qt.updateRenderTargetMipmap(st)),z&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),vt.resetDefaultState(),X=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],Qt.setTextureUnits(S.state.textureUnits),ht===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function Wc(T,F,q,z){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let kt=F.isArrayCamera?ut:J;if(!T.frustumCulled||T.intersectsFrustum(kt)){z&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Mt=lt.update(T),It=T.material;It.visible&&E.push(T,Mt,It,q,Ut.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let kt=F.isArrayCamera?ut:J;if(!T.frustumCulled||T.intersectsFrustum(kt)){let Mt=lt.update(T),It=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(It)){let Wt=Mt.groups;for(let oe=0,_e=Wt.length;oe<_e;oe++){let zt=Wt[oe],Me=It[zt.materialIndex];Me&&Me.visible&&E.push(T,Mt,Me,q,Ut.z,zt,F)}}else It.visible&&E.push(T,Mt,It,q,Ut.z,null,F)}}}let St=T.children;for(let kt=0,Mt=St.length;kt<Mt;kt++)Wc(St[kt],F,q,z)}function id(T,F,q,z){let{opaque:V,transmissive:St,transparent:kt}=T;S.setupLightsView(q),ht===!0&&Q.setGlobalState(A.clippingPlanes,q),z&&dt.viewport(Z.copy(z)),V.length>0&&ta(V,F,q),St.length>0&&ta(St,F,q),kt.length>0&&ta(kt,F,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function sd(T,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let zt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new pn(1,1,{generateMipmaps:!0,type:zt?In:Pn,minFilter:ii,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let St=S.state.transmissionRenderTarget[z.id],kt=z.viewport||Z;St.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),It=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor($),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),he&&U.render(q);let oe=A.toneMapping;A.toneMapping=vi;let _e=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ht===!0&&Q.setGlobalState(A.clippingPlanes,z),ta(T,q,z),Qt.updateMultisampleRenderTarget(St),Qt.updateRenderTargetMipmap(St),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Me=0,je=F.length;Me<je;Me++){let ke=F[Me],{object:Ne,geometry:mn,material:Ht,group:bn}=ke;if(Ht.side===Oe&&Ne.layers.test(z.layers)){let Te=Ht.side;Ht.side=tn,Ht.needsUpdate=!0,rd(Ne,q,z,mn,Ht,bn),Ht.side=Te,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(St),Qt.updateRenderTargetMipmap(St))}A.setRenderTarget(Mt,It,Wt),A.setClearColor($,pt),_e!==void 0&&(z.viewport=_e),A.toneMapping=oe}function ta(T,F,q){let z=F.isScene===!0?F.overrideMaterial:null;for(let V=0,St=T.length;V<St;V++){let kt=T[V],{object:Mt,geometry:It,group:Wt}=kt,oe=kt.material;oe.allowOverride===!0&&z!==null&&(oe=z),Mt.layers.test(q.layers)&&rd(Mt,F,q,It,oe,Wt)}}function rd(T,F,q,z,V,St){N!==null&&V.isNodeMaterial&&N.setObject(T,V),T.onBeforeRender(A,F,q,z,V,St),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,F,q,z,T,St),V.transparent===!0&&V.side===Oe&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,A.renderBufferDirect(q,F,z,V,T,St),V.side=ss,V.needsUpdate=!0,A.renderBufferDirect(q,F,z,V,T,St),V.side=Oe):A.renderBufferDirect(q,F,z,V,T,St),T.onAfterRender(A,F,q,z,V,St)}function od(T){let F=0;for(let q of T)q.texture!==null&&F++;return F}function Dr(T,F,q){F.isScene!==!0&&(F=jt);let z=Gt.get(T),V=S.state.lights,St=S.state.shadowsArray,kt=V.state.version,Mt=nt.getParameters(T,V.state,St,F,q,S.state.lightProbeGridArray),It=nt.getProgramCacheKey(Mt),Wt=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=C.get(T.envMap||z.environment,oe),z.envMapRotation=z.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",Pe),Wt=new Map,z.programs=Wt,z.programVariants=new Map);let _e=Wt.get(It);if(_e!==void 0){if(z.currentProgram===_e&&z.lightsStateVersion===kt)return ld(T,Mt),_e}else Mt.uniforms=nt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,q,Mt),T.onBeforeCompile(Mt,A),_e=nt.acquireProgram(Mt,It),Wt.set(It,_e),z.uniforms=Mt.uniforms;let zt=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=Q.uniform),ld(T,Mt),z.needsLights=Cm(T),z.lightsStateVersion=kt,z.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.sunLights.value=V.state.sun,zt.sunLightShadows.value=V.state.sunShadow,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.sunShadowMatrix.value=V.state.sunShadowMatrix,zt.sunShadowCascade.value=V.state.sunShadowCascade,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=od(S.state.lightProbeGridArray),z.currentProgram=_e,z.uniformsList=null,_e}function Tm(T,F,q,z,V){let St=Gt.get(T),kt=St.currentProgram.id+","+z+","+V,Mt=St.programVariants.get(kt);return Mt===void 0?(Mt=Dr(T,F,q),St.programVariants.set(kt,Mt)):(St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=z,St.toneMapping=V),Mt}function ad(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Mr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ld(T,F){let q=Gt.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Am(T,F,q,z,V){F.isScene!==!0&&(F=jt),Qt.resetTextureUnits();let St=F.fog,kt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Mt=st===null?A.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:be.workingColorSpace,It=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Wt=C.get(z.envMap||kt,It),oe=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),zt=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,je=!!q.morphAttributes.color,ke=vi;z.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mn=Ne!==void 0?Ne.length:0,Ht=Gt.get(z),bn=S.state.lights;if(ht===!0&&(At===!0||T!==j)){let Xe=T===j&&z.id===X;Q.setState(z,T,Xe)}let Te=!1,ds=!1;z.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==bn.state.version||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==Wt||z.fog===!0&&Ht.fog!==St||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Q.numPlanes||Ht.numIntersection!==Q.numIntersection)||Ht.vertexAlphas!==oe||Ht.vertexTangents!==_e||Ht.morphTargets!==zt||Ht.morphNormals!==Me||Ht.morphColors!==je||Ht.morphTargetsCount!==mn||Ht.numLightProbeGrids!==od(S.state.lightProbeGridArray)?Te=!0:(Ht.outputColorSpace!==Mt||Ht.toneMapping!==ke)&&(ds=!0):(Te=!0,Ht.__version=z.version);let gn=Ht.currentProgram;(Te===!0||ds===!0)&&(gn=ds===!0?Tm(z,F,V,Mt,ke):Dr(z,F,V),N&&z.isNodeMaterial&&N.onUpdateProgram(z,gn,Ht));let ea=!1,qi=!1,fs=!1,Ee=gn.getUniforms(),dn=Ht.uniforms;if(dt.useProgram(gn.program)&&(ea=!0,qi=!0,fs=!0),z.id!==X&&(X=z.id,qi=!0),ea||j!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(D,"projectionMatrix",T.projectionMatrix),Ee.setValue(D,"viewMatrix",T.matrixWorldInverse);let an=Ee.map.cameraPosition;an!==void 0&&an.setValue(D,Yt.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,qi=!0,fs=!0)}if(Ht.needsLights&&(bn.state.sunShadowMap.length>0&&Ee.setValue(D,"sunShadowMap",bn.state.sunShadowMap,Qt),bn.state.directionalShadowMap.length>0&&Ee.setValue(D,"directionalShadowMap",bn.state.directionalShadowMap,Qt),bn.state.spotShadowMap.length>0&&Ee.setValue(D,"spotShadowMap",bn.state.spotShadowMap,Qt),bn.state.pointShadowMap.length>0&&Ee.setValue(D,"pointShadowMap",bn.state.pointShadowMap,Qt)),V.isSkinnedMesh){Ee.setOptional(D,V,"bindMatrix"),Ee.setOptional(D,V,"bindMatrixInverse");let Xe=V.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ee.setValue(D,"boneTexture",Xe.boneTexture,Qt))}V.isBatchedMesh&&(Ee.setOptional(D,V,"batchingTexture"),Ee.setValue(D,"batchingTexture",V._matricesTexture,Qt),Ee.setOptional(D,V,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",V._indirectTexture,Qt),Ee.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",V._colorsTexture,Qt));let jn=q.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&tt.update(V,q,gn),(qi||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,Ee.setValue(D,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(dn.envMapIntensity.value=F.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=O_()),qi){if(Ee.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&Rm(dn,fs),St&&z.fog===!0&&xt.refreshFogUniforms(dn,St),xt.refreshMaterialUniforms(dn,z,mt,Vt,S.state.transmissionRenderTarget[T.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Xe=M,an=0;for(let Ai of S.state.lightProbeGridArray)Ai.texture!==null&&(Xe.textures[an]=Ai.texture,Xe.min[an]=Ai.boundingBox.min,Xe.max[an]=Ai.boundingBox.max,Xe.resolution[an]=Ai.resolution,an++);for(let Ai in Xe)Xe[Ai].length=an;dn.probesSH.value=Xe.textures,dn.probesMin.value=Xe.min,dn.probesMax.value=Xe.max,dn.probesResolution.value=Xe.resolution}Mr.upload(D,ad(Ht),dn,Qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Mr.upload(D,ad(Ht),dn,Qt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ee.setValue(D,"center",V.center),Ee.setValue(D,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(D,"normalMatrix",V.normalMatrix),Ee.setValue(D,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Xe=z.uniformsGroups;for(let an=0,Ai=Xe.length;an<Ai;an++){let hd=Xe[an];Zt.update(hd,gn),Zt.bind(hd,gn)}}return gn}function Rm(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Cm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(T,F,q){let z=Gt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=F,Gt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=Gt.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){st=T,W=F,H=q;let z=null,V=!1,St=!1;if(T){let Mt=Gt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(D.FRAMEBUFFER,Mt.__webglFramebuffer),Z.copy(T.viewport),Tt.copy(T.scissor),$t=T.scissorTest,dt.viewport(Z),dt.scissor(Tt),dt.setScissorTest($t),X=-1;return}else if(Mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Qt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let oe=T.depthTexture;if(Mt.__boundDepthTexture!==oe){if(oe!==null&&Gt.has(oe)&&(T.width!==oe.image.width||T.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(St=!0);let Wt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?z=Wt[F][q]:z=Wt[F],V=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?z=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[q]:z=Wt,Z.copy(T.viewport),Tt.copy(T.scissor),$t=T.scissorTest}else Z.copy(ot).multiplyScalar(mt).floor(),Tt.copy(at).multiplyScalar(mt).floor(),$t=Ot;if(q!==0&&(z=B),dt.bindFramebuffer(D.FRAMEBUFFER,z)&&dt.drawBuffers(T,z),dt.viewport(Z),dt.scissor(Tt),dt.setScissorTest($t),V){let Mt=Gt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,q)}else if(St){let Mt=F;for(let It=0;It<T.textures.length;It++){let Wt=Gt.get(T.textures[It]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+It,Wt.__webglTexture,q,Mt)}}else if(T!==null&&q!==0){let Mt=Gt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,q)}X=-1};function cd(T){let F=Gt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=me.textureFormatReadable(T.format),F.__typeReadable=me.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,z,V,St,kt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(It=It[kt],Array.isArray(It)&&(It=It[0])),It){dt.bindFramebuffer(D.FRAMEBUFFER,It);try{let Wt=T.textures[Mt],oe=Wt.format,_e=Wt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);let zt=cd(Wt);if(zt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-z&&q>=0&&q<=T.height-V&&D.readPixels(F,q,z,V,ft.convert(oe),ft.convert(_e),St)}finally{let Wt=st!==null?Gt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,z,V,St,kt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(It=It[kt],Array.isArray(It)&&(It=It[0])),It)if(F>=0&&F<=T.width-z&&q>=0&&q<=T.height-V){dt.bindFramebuffer(D.FRAMEBUFFER,It);let Wt=T.textures[Mt],oe=Wt.format,_e=Wt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);let zt=cd(Wt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),D.readPixels(F,q,z,V,ft.convert(oe),ft.convert(_e),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let je=st!==null?Gt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,je);let ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await If(D,ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Me),D.deleteSync(ke),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let z=Math.pow(2,-q),V=Math.floor(T.image.width*z),St=Math.floor(T.image.height*z),kt=F!==null?F.x:0,Mt=F!==null?F.y:0;Qt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,kt,Mt,V,St),dt.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,z=null,V=0,St=0){let kt,Mt,It,Wt,oe,_e,zt,Me,je,ke=T.isCompressedTexture?T.mipmaps[St]:T.image;if(q!==null)kt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,It=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,oe=q.min.y,_e=q.isBox3?q.min.z:0;else{let Ee=Math.pow(2,-V);kt=Math.floor(ke.width*Ee),Mt=Math.floor(ke.height*Ee),T.isDataArrayTexture?It=ke.depth:T.isData3DTexture?It=Math.floor(ke.depth*Ee):It=1,Wt=0,oe=0,_e=0}z!==null?(zt=z.x,Me=z.y,je=z.z):(zt=0,Me=0,je=0);let Ne=ft.convert(F.format),mn=ft.convert(F.type),Ht;F.isData3DTexture?(Qt.setTexture3D(F,0),Ht=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Qt.setTexture2DArray(F,0),Ht=D.TEXTURE_2D_ARRAY):(Qt.setTexture2D(F,0),Ht=D.TEXTURE_2D),dt.activeTexture(D.TEXTURE0),dt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),dt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),dt.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let bn=dt.getParameter(D.UNPACK_ROW_LENGTH),Te=dt.getParameter(D.UNPACK_IMAGE_HEIGHT),ds=dt.getParameter(D.UNPACK_SKIP_PIXELS),gn=dt.getParameter(D.UNPACK_SKIP_ROWS),ea=dt.getParameter(D.UNPACK_SKIP_IMAGES);dt.pixelStorei(D.UNPACK_ROW_LENGTH,ke.width),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ke.height),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),dt.pixelStorei(D.UNPACK_SKIP_ROWS,oe),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,_e);let qi=T.isDataArrayTexture||T.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ee=Gt.get(T),dn=Gt.get(F),jn=Gt.get(Ee.__renderTarget),Xe=Gt.get(dn.__renderTarget);dt.bindFramebuffer(D.READ_FRAMEBUFFER,jn.__webglFramebuffer),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let an=0;an<It;an++)qi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,V,_e+an),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,St,je+an)),D.blitFramebuffer(Wt,oe,Wt+kt,oe+Mt,zt,Me,zt+kt,Me+Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Gt.has(T)){let Ee=Gt.get(T),dn=Gt.get(F);dt.bindFramebuffer(D.READ_FRAMEBUFFER,P),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let jn=0;jn<It;jn++)qi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,V,_e+jn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,V),fs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,St,je+jn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,St),V!==0?D.blitFramebuffer(Wt,oe,Wt+kt,oe+Mt,zt,Me,zt+kt,Me+Mt,D.COLOR_BUFFER_BIT,D.NEAREST):fs?D.copyTexSubImage3D(Ht,St,zt,Me,je+jn,Wt,oe,kt,Mt):D.copyTexSubImage2D(Ht,St,zt,Me,Wt,oe,kt,Mt);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fs?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ht,St,zt,Me,je,kt,Mt,It,Ne,mn,ke.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ht,St,zt,Me,je,kt,Mt,It,Ne,ke.data):D.texSubImage3D(Ht,St,zt,Me,je,kt,Mt,It,Ne,mn,ke):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,zt,Me,kt,Mt,Ne,mn,ke.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,zt,Me,ke.width,ke.height,Ne,ke.data):D.texSubImage2D(D.TEXTURE_2D,St,zt,Me,kt,Mt,Ne,mn,ke);dt.pixelStorei(D.UNPACK_ROW_LENGTH,bn),dt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),dt.pixelStorei(D.UNPACK_SKIP_PIXELS,ds),dt.pixelStorei(D.UNPACK_SKIP_ROWS,gn),dt.pixelStorei(D.UNPACK_SKIP_IMAGES,ea),St===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Ht),dt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){W=0,H=0,st=null,dt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Tn=[{id:"home",name:"Bunny Hometown",place:"Hudsonville, Michigan",flag:"\u{1F3E1}",lat:42.8709,lon:-85.865,loop:{dx:-120,dz:40,rx:900,rz:640,rot:8,wob:.18,seed:3},branches:[{at:.3,len:.16,side:-1,width:150,kind:"carrots"}],time:"morning",trees:{kind:"round",count:900},animals:["cow","sheep"],obstacles:2,signals:0,stations:3,goal:4,par:330,carrotGoal:40,music:{key:0,tempo:112,voice:"marimba"},intro:"Choo choo! Let\u2019s ride around our town!"},{id:"florida",name:"Rocket Coast",place:"Kennedy Space Center, Florida",flag:"\u{1F680}",lat:28.5863,lon:-80.651,loop:{dx:250,dz:-150,rx:1150,rz:560,rot:5,wob:.14,seed:43},branches:[],time:"noon",sea:!0,trees:{kind:"palm",count:800},props:["rocket"],animals:["gator","flamingo","turtle"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:7,tempo:118,voice:"steel"},intro:"Florida! This is where rockets blast off to space!"},{id:"hawaii",name:"Turtle Beach",place:"North Shore, Hawai\u02BBi",flag:"\u{1F33A}",lat:21.6155,lon:-158.0815,loop:{dx:0,dz:0,rx:1350,rz:330,rot:38,wob:.08,seed:7},branches:[{at:.58,len:.14,side:1,width:170,kind:"beach"}],time:"noon",sea:!0,trees:{kind:"palm",count:700},animals:["turtle","turtle","crab"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:5,tempo:104,voice:"steel"},intro:"Aloha! Sea turtles live here. Watch out for turtles on the track!"},{id:"giza",name:"Pyramid Express",place:"Giza, Egypt",flag:"\u{1F42A}",lat:29.9765,lon:31.1318,loop:{dx:0,dz:0,rx:880,rz:780,rot:30,wob:.12,seed:11},branches:[{at:.12,len:.14,side:1,width:210,kind:"oasis"}],time:"golden",exag:1.15,trees:{kind:"palm",count:220},props:["pyramids"],animals:["camel","camel"],obstacles:3,signals:2,stations:3,goal:6,par:430,carrotGoal:50,music:{key:2,tempo:100,voice:"pluck",minor:!0},intro:"The great pyramids! They are super old and super big."},{id:"monument",name:"Red Rock Valley",place:"Monument Valley, Arizona",flag:"\u{1F335}",lat:36.989,lon:-110.101,loop:{dx:-200,dz:380,rx:1100,rz:650,rot:-12,wob:.2,seed:19},branches:[{at:.22,len:.12,side:1,width:180,kind:"canyon"},{at:.68,len:.12,side:-1,width:180,kind:"carrots"}],time:"sunset",exag:1,trees:{kind:"cactus",count:420},animals:["goat","horse"],obstacles:4,signals:2,stations:4,goal:6,par:480,carrotGoal:55,music:{key:7,tempo:96,voice:"guitar"},intro:"Giant red rocks, as tall as skyscrapers!"},{id:"fuji",name:"Cherry Blossom Lake",place:"Lake Kawaguchi & Mt Fuji, Japan",flag:"\u{1F338}",lat:35.4995,lon:138.7655,outerZ:13,outerN:10,loop:{dx:0,dz:0,rx:1150,rz:520,rot:10,wob:.16,seed:23},branches:[{at:.45,len:.15,side:-1,width:160,kind:"blossom"}],time:"morning",trees:{kind:"blossom",count:1e3},animals:["deer","turtle"],obstacles:4,signals:3,stations:4,goal:7,par:520,carrotGoal:60,music:{key:9,tempo:108,voice:"koto",pentatonic:!0},intro:"Look! That big mountain is Mount Fuji!"},{id:"alps",name:"Waterfall Valley",place:"Lauterbrunnen, Switzerland",flag:"\u{1F3D4}\uFE0F",lat:46.5905,lon:7.9115,loop:{dx:0,dz:0,rx:1080,rz:220,rot:98,wob:.06,seed:29},branches:[{at:.2,len:.13,side:1,width:120,kind:"carrots"}],time:"noon",exag:1,trees:{kind:"pine",count:1400},animals:["cow","goat"],obstacles:5,signals:3,stations:4,goal:8,par:560,carrotGoal:65,music:{key:4,tempo:116,voice:"accordion"},intro:"Mountains and waterfalls! Moo say the cows with bells."},{id:"galapagos",name:"Giant Tortoise Island",place:"Santa Cruz, Gal\xE1pagos",flag:"\u{1F422}",lat:-.662,lon:-90.33,loop:{dx:0,dz:150,rx:1e3,rz:720,rot:0,wob:.22,seed:31},branches:[{at:.15,len:.13,side:1,width:170,kind:"carrots"},{at:.62,len:.13,side:-1,width:170,kind:"tortoise"}],time:"golden",trees:{kind:"round",count:1300,dark:!0},animals:["tortoise","tortoise","tortoise"],obstacles:6,signals:3,stations:4,goal:8,par:600,carrotGoal:70,music:{key:11,tempo:100,voice:"marimba"},intro:"Giant tortoises! They can be 100 years old!"},{id:"aurora",name:"Northern Lights",place:"Troms\xF8, Norway",flag:"\u2744\uFE0F",lat:69.66,lon:18.935,z:16,innerN:12,loop:{dx:0,dz:0,rx:820,rz:620,rot:20,wob:.18,seed:37},branches:[{at:.5,len:.14,side:1,width:150,kind:"lights"}],time:"night",snow:!0,trees:{kind:"snowpine",count:1100},animals:["reindeer","reindeer"],obstacles:6,signals:4,stations:5,goal:9,par:640,carrotGoal:75,music:{key:3,tempo:92,voice:"bell"},intro:"It\u2019s night time at the top of the world. Look at the magic lights in the sky!"}],yp=[{lat:29.97917,lon:31.13417,base:230,h:139},{lat:29.97611,lon:31.13083,base:215,h:136},{lat:29.9725,lon:31.12806,base:103,h:65}];var Er=class s extends qt{constructor(){let t=s.SkyShader,e=new Le({name:t.name,uniforms:_r.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:tn,depthWrite:!1});super(new Fe(1,1,1),e),this.isSky=!0}};Er.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Se(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var rn=(s,t,e)=>s<t?t:s>e?e:s,Ln=(s,t,e)=>s+(t-s)*e,oi=(s,t,e)=>{let n=rn((e-s)/(t-s),0,1);return n*n*(3-2*n)},_n=(s,t,e,n)=>Ln(s,t,1-Math.exp(-e*n));var wr=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;function Mi(s=1){let t=Se(s),e=new Uint8Array(512),n=[...Array(256).keys()];for(let o=255;o>0;o--){let a=Math.floor(t()*(o+1));[n[o],n[a]]=[n[a],n[o]]}for(let o=0;o<512;o++)e[o]=n[o&255];let i=new Float32Array(256);for(let o=0;o<256;o++)i[o]=t()*2-1;let r=o=>o*o*(3-2*o);return(o,a)=>{let l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,d=i[e[(l&255)+e[c&255]]],f=i[e[(l+1&255)+e[c&255]]],p=i[e[(l&255)+e[c+1&255]]],v=i[e[(l+1&255)+e[c+1&255]]],m=r(h),g=r(u);return Ln(Ln(d,f,m),Ln(p,v,m),g)}}function $n(s,t,e,n=4){let i=.5,r=0,o=1;for(let a=0;a<n;a++)r+=i*s(t*o,e*o),o*=2.03,i*=.5;return r}function ie(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ae(s,{repeat:t=!1,srgb:e=!0,aniso:n=4}={}){let i=new Fi(s);return e&&(i.colorSpace=Ge),t&&(i.wrapS=i.wrapT=ui),i.anisotropy=n,i}var cc;function Hn(){if(cc)return cc;let s=ie(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),cc=ae(s,{srgb:!1}),cc}function ne(s,t,e,n=.2,i=3){n=Math.min(n,s/2-.001,t/2-.001,e/2-.001);let r=new qn,o=-s/2+n,a=-t/2+n,l=s-2*n,c=t-2*n;r.moveTo(o,a-n),r.lineTo(o+l,a-n),r.quadraticCurveTo(o+l+n,a-n,o+l+n,a),r.lineTo(o+l+n,a+c),r.quadraticCurveTo(o+l+n,a+c+n,o+l,a+c+n),r.lineTo(o,a+c+n),r.quadraticCurveTo(o-n,a+c+n,o-n,a+c),r.lineTo(o-n,a),r.quadraticCurveTo(o-n,a-n,o,a-n);let h=new ni(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.98,bevelSegments:i,curveSegments:i+1});return h.translate(0,0,-(e-2*n)/2),h.computeVertexNormals(),h}var _p=new Map;function Dt(s,{rough:t=.42,metal:e=0,emissive:n=0,flat:i=!1}={}){let r=`${s}|${t}|${e}|${n}|${i}`,o=_p.get(r);return o||(o=new Nt({color:s,roughness:t,metalness:e,flatShading:i,emissive:n?s:0,emissiveIntensity:n}),_p.set(r,o)),o}function Tr(s,t=.5,e=16777215){let n=s.onBeforeCompile,i=new Rt(e);s.onBeforeCompile=(o,a)=>{n&&n.call(s,o,a),o.uniforms.rimColor={value:i},o.uniforms.rimK={value:t},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor;
uniform float rimK;`).replace("#include <opaque_fragment>",`{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
           float rimA = smoothstep(0.45, 1.0, fr) * rimK;
           outgoingLight += (diffuseColor.rgb * 0.7 + rimColor * 0.3) * rimA; }
        #include <opaque_fragment>`)};let r=s.customProgramCacheKey.bind(s);return s.customProgramCacheKey=()=>r()+"|rim"+t,s}function O(s,t,{cast:e=!0,receive:n=!1}={}){let i=new qt(s,t);return i.castShadow=e,i.receiveShadow=n,i}var hc={red:16731486,blue:4164863,yellow:16763176,green:4181870,purple:10906623,orange:16747051,pink:16743107,teal:2279367},Su=["red","blue","yellow","green","purple"];function Ns(s){return"#"+s.toString(16).padStart(6,"0")}function Ar(s){return new Promise(t=>setTimeout(t,s))}var wu=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,B_=(s,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${e}.png`,k_=40075016686e-3;function Eu(s,t,e){let n=256*2**e,i=t*Math.PI/180;return{x:(s+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function z_(s,t){return k_*Math.cos(s*Math.PI/180)/(256*2**t)}var uc=new Map;function Tu(s,t=15e3){if(uc.has(s))return uc.get(s);let e=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous";let r=!1,o=setTimeout(()=>{r||(r=!0,n(null))},t);i.onload=()=>{r||(r=!0,clearTimeout(o),n(i))},i.onerror=()=>{r||(r=!0,clearTimeout(o),n(null))},i.src=s});return uc.set(s,e),e.then(n=>{n||uc.delete(s)}),e}async function Au(s,t,e){let n=0,i=async()=>{for(;n<s.length;){let r=n++;await s[r](),e&&e()}};await Promise.all(Array.from({length:t},i))}var Ho=class{constructor(t,e,n,i){this.lat=t,this.lon=e,this.z=n,this.N=i;let r=Eu(e,t,n);this.cx=r.x,this.cy=r.y,this.mpp=z_(t,n),this.tx0=Math.floor(r.x/256-i/2+.5),this.ty0=Math.floor(r.y/256-i/2+.5),this.minX=(this.tx0*256-r.x)*this.mpp,this.minZ=(this.ty0*256-r.y)*this.mpp,this.size=i*256*this.mpp}world(t,e){let n=Eu(e,t,this.z);return{x:(n.x-this.cx)*this.mpp,z:(n.y-this.cy)*this.mpp}}};async function Ru(s,t,e){let{N:n,z:i,tx0:r,ty0:o}=s,a=ie(n*256),l=a.getContext("2d"),c=0,h=[];for(let u=0;u<n;u++)for(let d=0;d<n;d++)h.push(async()=>{let f=await Tu(wu(i,r+d,o+u));f?(l.drawImage(f,d*256,u*256),c++):H_(l,d*256,u*256,256,e,r+d,o+u)});return await Au(h,10,t),s.online=c>n*n*.5,a}function H_(s,t,e,n,i={},r,o){let a=Mi(7),l=i.base||[92,140,70],c=s.createImageData(n,n);for(let h=0;h<n;h++)for(let u=0;u<n;u++){let d=$n(a,(r*n+u)/90,(o*n+h)/90,4),f=(h*n+u)*4;c.data[f]=l[0]*(.8+d*.6),c.data[f+1]=l[1]*(.8+d*.6),c.data[f+2]=l[2]*(.8+d*.6),c.data[f+3]=255}s.putImageData(c,t,e)}async function Cu(s,t,e){t=Math.min(15,t);let n=2**(s.z-t),i=s.tx0*256/n,r=s.ty0*256/n,o=s.N*256/n,a=Math.floor(i/256)-1,l=Math.floor(r/256)-1,c=Math.floor((i+o)/256)+1,h=Math.floor((r+o)/256)+1,u=(c-a+1)*256,d=(h-l+1)*256,p=ie(u,d).getContext("2d",{willReadFrequently:!0}),v=0,m=0,g=[];for(let b=l;b<=h;b++)for(let R=a;R<=c;R++)m++,g.push(async()=>{let A=await Tu(B_(t,R,b));A?(p.drawImage(A,(R-a)*256,(b-l)*256),v++):(p.fillStyle="rgb(128,0,0)",p.fillRect((R-a)*256,(b-l)*256,256,256))});await Au(g,6,e);let y;try{y=p.getImageData(0,0,u,d).data}catch{y=null}let _=new Float32Array(u*d);if(y&&v>0)for(let b=0;b<u*d;b++)_[b]=y[b*4]*256+y[b*4+1]+y[b*4+2]/256-32768;let M=!!(y&&v>m*.5),E=s.mpp*n,S=Mi(s.z*13+5),x=(b,R)=>{if(!M)return 20+$n(S,b/700,R/700,4)*40;let A=(s.cx+b/s.mpp)/n-a*256,I=(s.cy+R/s.mpp)/n-l*256,N=Math.max(0,Math.min(u-2,Math.floor(A))),B=Math.max(0,Math.min(d-2,Math.floor(I))),P=Math.max(0,Math.min(1,A-N)),k=Math.max(0,Math.min(1,I-B)),W=B*u+N,H=_[W],st=_[W+1],X=_[W+u],j=_[W+u+1];return(H*(1-P)+st*P)*(1-k)+(X*(1-P)+j*P)*k};return x.real=M,x.mpp=E,x}var dc=null;function fc(s){return dc||(dc=(async()=>{let n=ie(2048),i=n.getContext("2d");i.fillStyle="#1d4f86",i.fillRect(0,0,n.width,n.height);let r=0,o=[];for(let a=0;a<8;a++)for(let l=0;l<8;l++)o.push(async()=>{let c=await Tu(wu(3,l,a),12e3);c&&(i.drawImage(c,l*256,a*256),r++)});return await Au(o,10,s),r||G_(n),n})(),dc)}function G_(s){let t=s.getContext("2d"),e=Mi(99),n=t.getImageData(0,0,s.width,s.height);for(let i=0;i<s.height;i+=1)for(let r=0;r<s.width;r+=1){let o=$n(e,r/180,i/180,5),a=(i*s.width+r)*4;o>.08&&(n.data[a]=70+o*200,n.data[a+1]=120+o*120,n.data[a+2]=60)}t.putImageData(n,0,0)}function Pu(s,t,e=13){let n=Eu(t,s,e);return wu(e,Math.floor(n.x/256),Math.floor(n.y/256))}function Mp(s,t=256){let n=ie(t).getContext("2d",{willReadFrequently:!0});n.drawImage(s,0,0,t,t);try{return n.getImageData(0,0,t,t).data}catch{return null}}var We=8,Zn=256,Iu=19,bp=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,pc=class{constructor(t,e){this.R=t,this.area=e;let n=2**(Iu-e.z);this.k=n,this.mpp=e.mpp,this.cx=e.cx,this.cy=e.cy;let i=document.createElement("canvas");i.width=i.height=We*Zn;let r=i.getContext("2d");r.fillStyle="#6a7a5a",r.fillRect(0,0,i.width,i.height),this.tex=new Fi(i),this.tex.colorSpace=Ge,this.tex.flipY=!1,this.tex.wrapS=this.tex.wrapT=ui,this.tex.anisotropy=Math.min(16,t.capabilities.getMaxAnisotropy()),this.tex.minFilter=ii,t.initTexture(this.tex),this.slots=Array.from({length:We*We},()=>new rt(-1e6,-1e6)),this.want=new Map,this.loading=new Set,this.queue=[];let o=this.cx*n/Zn,a=this.cy*n/Zn;this.bx=Math.floor(o/8)*8,this.by=Math.floor(a/8)*8,this.ox=o,this.oy=a,this.uniforms={nearMap:{value:this.tex},nearSlots:{value:this.slots},nearOrigin:{value:new rt(o-this.bx,a-this.by)},nearScale:{value:1/(this.mpp*Zn/n)},nearCenter:{value:new rt(0,0)},nearHalf:{value:3.2},nearOn:{value:0}},this.t=0,this.alive=!0,this.uploads=0}tileAt(t,e){let n=this.uniforms.nearScale.value;return{x:this.ox+t*n,y:this.oy+e*n}}update(t,e,n){if(this.t-=t,this.t>0)return;this.t=.2;let i=this.tileAt(e,n),r=Math.floor(i.x),o=Math.floor(i.y),a=r-We/2+(i.x-r<.5?0:1),l=o-We/2+(i.y-o<.5?0:1);this.uniforms.nearCenter.value.set(a+We/2-this.bx,l+We/2-this.by);let c=[];for(let h=0;h<We;h++)for(let u=0;u<We;u++)c.push({x:a+u,y:l+h,d:Math.hypot(a+u+.5-i.x,l+h+.5-i.y)});for(c.sort((h,u)=>h.d-u.d),this.queue=c.filter(h=>!this.has(h.x,h.y)&&!this.loading.has(h.x+","+h.y)),this.x0=a,this.y0=l;this.loading.size<6&&this.queue.length;)this.fetch(this.queue.shift())}has(t,e){let n=this.slots[this.slotIndex(t,e)];return n.x===t-this.bx&&n.y===e-this.by}slotIndex(t,e){return(e%We+We)%We*We+(t%We+We)%We}inWindow(t,e){return t>=this.x0&&t<this.x0+We&&e>=this.y0&&e<this.y0+We}async fetch(t){let e=t.x+","+t.y;if(this.loading.has(e)||this.has(t.x,t.y)){this.queue.length&&this.fetch(this.queue.shift());return}this.loading.add(e);let n=await Sp(bp(Iu,t.x,t.y)),i=null;if(n&&Ep(n)&&(n=null),!n){let r=await Sp(bp(Iu-1,t.x>>1,t.y>>1));r&&!Ep(r)&&(n=r,i={sx:(t.x&1)*128,sy:(t.y&1)*128})}if(this.loading.delete(e),!this.alive||!n||!this.inWindow(t.x,t.y)){this.alive&&this.queue.length&&this.fetch(this.queue.shift());return}this.put(t,n,i),this.queue.length&&this.fetch(this.queue.shift())}put(t,e,n){let i=e;if(n||e.width!==Zn){let l=document.createElement("canvas");l.width=l.height=Zn;let c=l.getContext("2d");n?c.drawImage(e,n.sx,n.sy,128,128,0,0,Zn,Zn):c.drawImage(e,0,0,Zn,Zn),i=l}let r=this.slotIndex(t.x,t.y),o=new fn(i);o.flipY=!1;let a=new rt((t.x%We+We)%We*Zn,(t.y%We+We)%We*Zn);try{this.R.copyTextureToTexture(o,this.tex,null,a),this.slots[r].set(t.x-this.bx,t.y-this.by),this.uniforms.nearOn.value=1,this.uploads++}catch{}}dispose(){this.alive=!1,this.tex.dispose()}},wp=`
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
`,Us=new Map;function Sp(s){if(Us.has(s))return Us.get(s);let t=new Promise(e=>{let n=new Image;n.crossOrigin="anonymous";let i=setTimeout(()=>e(null),12e3);n.onload=()=>{clearTimeout(i),e(n)},n.onerror=()=>{clearTimeout(i),e(null)},n.src=s});return Us.set(s,t),Us.size>400&&Us.delete(Us.keys().next().value),t.then(e=>{e||Us.delete(s)}),t}var Go=null;function Ep(s){try{Go||(Go=document.createElement("canvas"),Go.width=Go.height=8);let t=Go.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0,8,8);let e=t.getImageData(0,0,8,8).data,n=255,i=0;for(let r=0;r<e.length;r+=4){let o=(e[r]+e[r+1]+e[r+2])/3;n=Math.min(n,o),i=Math.max(i,o)}return i-n<10}catch{return!1}}var Vo=class{constructor(t,e,n){this.area=t,this.seg=n,this.n=n+1,this.h=new Float32Array(this.n*this.n),this.step=t.size/n;for(let i=0;i<this.n;i++)for(let r=0;r<this.n;r++)this.h[i*this.n+r]=e(t.minX+r*this.step,t.minZ+i*this.step);this.raw=e}inside(t,e){let n=this.area;return t>=n.minX&&e>=n.minZ&&t<=n.minX+n.size&&e<=n.minZ+n.size}heightAt(t,e){let n=this.area,i=(t-n.minX)/this.step,r=(e-n.minZ)/this.step;if(i<0||r<0||i>=this.seg||r>=this.seg)return this.raw(t,e);let o=Math.floor(i),a=Math.floor(r),l=i-o,c=r-a,h=this.n,u=a*h+o;return(this.h[u]*(1-l)+this.h[u+1]*l)*(1-c)+(this.h[u+h]*(1-l)+this.h[u+h+1]*l)*c}carve(t,e){let i=new Map,r=(h,u)=>h*73856093^u*19349663;for(let h of t)for(let u=0;u<h.n;u++){let d=r(Math.floor(h.x[u]/24),Math.floor(h.z[u]/24)),f=i.get(d);f||i.set(d,f=[]),f.push(h.x[u],h.z[u],h.y[u])}let o=this.area,a=this.n,l=6.5,c=34;for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=o.minX+u*this.step,f=o.minZ+h*this.step,p=Math.floor(d/24),v=Math.floor(f/24),m=1e9,g=0;for(let M=-2;M<=2;M++)for(let E=-2;E<=2;E++){let S=i.get(r(p+E,v+M));if(S)for(let x=0;x<S.length;x+=3){let b=(S[x]-d)**2+(S[x+1]-f)**2;b<m&&(m=b,g=S[x+2])}}let y=h*a+u,_=this.h[y];if(m<c*c){let M=Math.sqrt(m),E=g-1.4,S=oi(c,l,M);_>E||E-_<7?_=_+(E-_)*S:_=_+(E-_)*S*.15}for(let M of e){let E=Math.hypot(d-M.x,f-M.z);if(E<M.r+30){let S=oi(M.r+30,M.r,E);_=_+(M.y-_)*S}}this.h[y]=_}}mesh(t,{skirt:e=0,yOffset:n=0}={}){let i=this.area,r=this.n,o=new Qe(i.size,i.size,this.seg,this.seg);o.rotateX(-Math.PI/2),o.translate(i.minX+i.size/2,0,i.minZ+i.size/2);let a=o.attributes.position;for(let c=0;c<r;c++)for(let h=0;h<r;h++){let u=this.h[c*r+h]+n;e&&(h===0||c===0||h===r-1||c===r-1)&&(u-=e),a.setY(c*r+h,u)}o.computeVertexNormals();let l=new qt(o,t);return l.receiveShadow=!0,l}},mc=null;function V_(){if(mc)return mc;let s=ie(256),t=s.getContext("2d"),e=t.createImageData(256,256),n=Mi(17);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let o=.5+.5*($n(n,r/18,i/18,3)*.6+$n(n,r/5+40,i/5,2)*.4),a=(i*256+r)*4;e.data[a]=e.data[a+1]=e.data[a+2]=Math.max(0,Math.min(255,o*255)),e.data[a+3]=255}return t.putImageData(e,0,0),mc=ae(s,{repeat:!0,srgb:!1}),mc}function Lu(s,{snow:t=!1,sat:e=1.12,night:n=!1,near:i=null}={}){let r=new gi({map:s}),o=V_();return r.customProgramCacheKey=()=>i?"ground-near":"ground",r.onBeforeCompile=a=>{i&&Object.assign(a.uniforms,i.uniforms),a.uniforms.detailMap={value:o},a.uniforms.uSat={value:e},a.uniforms.uSnow={value:t?1:0},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed,1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;
uniform sampler2D detailMap;
uniform float uSat;
uniform float uSnow;`+(i?wp:"")).replace("#include <map_fragment>",`float gLum = 0.0;
        #include <map_fragment>
        ${i?"{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }":""}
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
        }`)},r}function Tp(s,t,e,n,i){let r=new Qe(t,t,1,1);r.rotateX(-Math.PI/2);let o=new Le({transparent:!0,depthWrite:!1,fog:!0,uniforms:_r.merge([wt.fog,{uTime:{value:0},uSun:{value:i.clone()},uDeep:{value:new Rt(744847)},uShallow:{value:new Rt(4182228)}}]),vertexShader:`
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
      }`}),a=new qt(r,o);return a.position.set(e,s,n),a.renderOrder=2,a}var as=2,Mn=5.4,Xo=[Mn,0,-Mn],W_=3,Wo=class{constructor(t,e,n){this.closed=n,this.n=t.length,this.x=Float32Array.from(t),this.z=Float32Array.from(e),this.y=new Float32Array(this.n),this.tx=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.L=n?this.n*as:(this.n-1)*as;for(let i=0;i<this.n;i++){let r=this.idx(i-1),o=this.idx(i+1),a=this.x[o]-this.x[r],l=this.z[o]-this.z[r],c=Math.hypot(a,l)||1;this.tx[i]=a/c,this.tz[i]=l/c}}idx(t){return this.closed?(t%this.n+this.n)%this.n:Math.max(0,Math.min(this.n-1,t))}wrap(t){return this.closed?(t%this.L+this.L)%this.L:Math.max(0,Math.min(this.L,t))}at(t,e={}){t=this.wrap(t);let n=t/as,i=Math.floor(n),r=n-i,o=this.idx(i),a=this.idx(i+1);e.x=this.x[o]+(this.x[a]-this.x[o])*r,e.y=this.y[o]+(this.y[a]-this.y[o])*r,e.z=this.z[o]+(this.z[a]-this.z[o])*r;let l=this.tx[o]+(this.tx[a]-this.tx[o])*r,c=this.tz[o]+(this.tz[a]-this.tz[o])*r,h=Math.hypot(l,c)||1;return e.tx=l/h,e.tz=c/h,e.grade=(this.y[a]-this.y[o])/as,e}curvature(t,e=30){let n=this.at(t-e),i=this.at(t+e),r=Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz);return Math.abs(r)/(2*e)}turn(t,e=25){let n=this.at(t-e),i=this.at(t+e);return Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz)/(2*e)}};function Ap(s,t){let e=[],n=[],i=[],r=0,o=t?s.length:s.length-1;for(let u=0;u<o;u++){let d=s[u],f=s[(u+1)%s.length],p=Math.hypot(f.x-d.x,f.z-d.z);i.push(p),r+=p}let a=t?Math.round(r/as):Math.round(r/as)+1,l=t?r/a:r/(a-1),c=0,h=0;for(let u=0;u<a;u++){let d=u*l;for(;c<i.length-1&&h+i[c]<d;)h+=i[c],c++;let f=s[c],p=s[(c+1)%s.length],v=i[c]?(d-h)/i[c]:0;e.push(f.x+(p.x-f.x)*v),n.push(f.z+(p.z-f.z)*v)}return{xs:e,zs:n}}function Du(s,t,e){let n=s.length,i=Math.ceil(t*2.5),r=[],o=0;for(let l=-i;l<=i;l++){let c=Math.exp(-(l*l)/(2*t*t));r.push(c),o+=c}let a=new Float32Array(n);for(let l=0;l<n;l++){let c=0,h=0;for(let u=-i;u<=i;u++){let d=l+u;if(e)d=(d%n+n)%n;else if(d<0||d>=n)continue;c+=s[d]*r[u+i],h+=r[u+i]}a[l]=c/h}return a}function Rp(s,t,e){let n=s.length,i=t*as;for(let r=0;r<3;r++){for(let o=1;o<n+(e?n:0);o++){let a=(o-1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}for(let o=n-2+(e?n:0);o>=0;o--){let a=(o+1)%n,l=o%n;s[l]>s[a]+i&&(s[l]=s[a]+i),s[l]<s[a]-i&&(s[l]=s[a]-i)}}}function Cp(s,t,e,n){let i=s.loop,r=Se(i.seed),o=r()*6.28,a=r()*6.28,l=r()*6.28,c=i.rot*Math.PI/180,h=[],u=18;for(let y=0;y<u;y++){let _=y/u*Math.PI*2,M=1+i.wob*(.55*Math.sin(2*_+o)+.3*Math.sin(3*_+a)+.15*Math.sin(5*_+l)),E=Math.cos(_)*i.rx*M,S=Math.sin(_)*i.rz*M,x=E*Math.cos(c)-S*Math.sin(c),b=E*Math.sin(c)+S*Math.cos(c);h.push(new L(i.dx+x,0,i.dz-b))}if(n){let _=1;for(let M of h){let E=M.x-i.dx,S=M.z-i.dz,x=(b,R,A,I)=>R>0?(I-b)/R:R<0?(A-b)/R:1/0;_=Math.min(_,x(i.dx,E,n.minX+320,n.minX+n.size-320),x(i.dz,S,n.minZ+320,n.minZ+n.size-320))}if(_<1)for(let M of h)M.x=i.dx+(M.x-i.dx)*_,M.z=i.dz+(M.z-i.dz)*_}let d=new dr(h,!0,"centripetal",.5),f=d.getSpacedPoints(Math.round(d.getLength()/1));f.pop();let{xs:p,zs:v}=Ap(f,!0),m=new Wo(p,v,!0);X_(m,t,e,!0);let g=[];for(let y of s.branches||[]){let _=m.L*y.at,M=m.L*(y.at+y.len),E=[],S={};for(let I=_;I<=M;I+=1){let N=(I-_)/(M-_),B=oi(0,.28,N)*oi(1,.72,N);m.at(I,S);let P=y.side*y.width*B;E.push({x:S.x-S.tz*P,z:S.z+S.tx*P})}let x=Ap(E,!1),b=new Wo(x.xs,x.zs,!1),R=new Float32Array(b.n);for(let I=0;I<b.n;I++)R[I]=t(b.x[I],b.z[I]);let A=Du(R,18,!1);for(let I=0;I<b.n;I++){let N=I/(b.n-1),B=oi(0,.28,N)*oi(1,.72,N),P=m.at(_+N*(M-_)).y,k=A[I];e!==null&&(k=Math.max(k,e+3.5)),b.y[I]=P+(k-P)*B}Rp(b.y,.06,!1),b.y[0]=m.at(_).y,b.y[b.n-1]=m.at(M).y,g.push({path:b,sA:_,sB:M,kind:y.kind,side:y.side,choice:0})}return{main:m,branches:g}}function X_(s,t,e,n){let i=new Float32Array(s.n);for(let a=0;a<s.n;a++)i[a]=t(s.x[a],s.z[a]);let r=Du(i,26,n);for(let a=0;a<s.n;a++){let l=r[a]+.4;e!==null&&(l=Math.max(l,e+3.5)),s.y[a]=l}Rp(s.y,.05,n);let o=Du(s.y,6,n);s.y.set(o)}function q_(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#8b8378",t.fillRect(0,0,256,256);let e=Se(5);for(let n=0;n<2600;n++){let i=90+e()*110;t.fillStyle=`rgb(${i},${i*.95},${i*.88})`,t.beginPath(),t.arc(e()*256,e()*256,1+e()*3,0,7),t.fill()}return ae(s,{repeat:!0})}function Y_(){let s=ie(64,256),t=s.getContext("2d");t.fillStyle="#7a4a2a",t.fillRect(0,0,64,256);let e=Mi(3);for(let n=0;n<256;n++)for(let i=0;i<64;i+=2){let r=$n(e,i/30,n/4,3);t.fillStyle=`rgba(40,20,8,${.25+r*.4})`,t.fillRect(i,n,2,1)}return ae(s,{repeat:!0})}function gc(s,t,e,n,{vScale:i=.25,closedLoop:r=!1}={}){let o=[],a=[],l=[],c=t.length,h={},u=[];for(let p=e;p<=n;p++)u.push(p);r&&u.push(e);let d=[0];for(let p=1;p<c;p++){let v=t[p][0]-t[p-1][0],m=t[p][1]-t[p-1][1];d.push(d[p-1]+Math.hypot(v,m))}u.forEach((p,v)=>{let m=s.idx(p),g=s.x[m],y=s.y[m],_=s.z[m],M=-s.tz[m],E=s.tx[m];for(let S=0;S<c;S++){let[x,b]=t[S];o.push(g+M*x,y+b,_+E*x),a.push(d[S]/d[c-1],v*as*i)}});for(let p=0;p<u.length-1;p++)for(let v=0;v<c-1;v++){let m=p*c+v,g=m+1,y=m+c,_=y+1;l.push(m,g,y,g,_,y)}let f=new ve;return f.setAttribute("position",new se(o,3)),f.setAttribute("uv",new se(a,2)),f.setIndex(l),f.computeVertexNormals(),f}var xc=null;function $_(){return xc||(xc={ballast:new Nt({map:q_(),roughness:1}),rail:new Nt({color:13225686,metalness:.85,roughness:.28}),railSide:new Nt({color:7035468,metalness:.4,roughness:.6}),sleeper:new Nt({map:Y_(),roughness:.85}),pier:new Nt({color:14206888,roughness:.9}),girder:new Nt({color:13780283,roughness:.5,metalness:.3}),rainbow:null},xc)}function Pp(s,t,e={}){let n=$_(),i=e.lanes||[0],r=Math.max(...i.map(Math.abs)),o=new Et,a=s.closed,l=s.n-1,c=new qt(gc(s,[[-4.2-r,-1.6],[-2.9-r,0],[2.9+r,0],[4.2+r,-1.6]],0,l,{closedLoop:a,vScale:.12}),n.ballast);c.receiveShadow=!0,o.add(c);for(let x of i)for(let b of[-1,1]){let R=x+b*W_/2,A=new qt(gc(s,[[R-.2,.3],[R-.2,.75],[R+.2,.75],[R+.2,.3]],0,l,{closedLoop:a}),n.rail);A.castShadow=!0,o.add(A)}let h=Math.floor(s.L/1.8),u=h*i.length,d=new Bn(new Fe(4.8,.36,.9),n.sleeper,u),f=new fe,p=new He,v=new hn,m=new L,g=new L(1,1,1),y={};for(let x=0;x<u;x++){s.at(x%h*1.8+.9,y);let b=i[Math.floor(x/h)];v.set(0,Math.atan2(y.tx,y.tz),0),p.setFromEuler(v),m.set(y.x+y.tz*b,y.y+.14,y.z-y.tx*b),f.compose(m,p,g),d.setMatrixAt(x,f)}d.receiveShadow=!0,o.add(d);let _=new Float32Array(s.n);for(let x=0;x<s.n;x++)_[x]=s.y[x]-t(s.x[x],s.z[x]);let M=[],E=-1;for(let x=0;x<=s.n;x++){let b=x<s.n&&_[x]>2.2;b&&E<0&&(E=x),!b&&E>=0&&(x-E>3&&M.push([Math.max(0,E-3),Math.min(s.n-1,x+2)]),E=-1)}let S=[];for(let[x,b]of M){let R=new qt(gc(s,[[-4.4-r,-1.4],[-4.4-r,-3.2],[4.4+r,-3.2],[4.4+r,-1.4]],x,b),n.girder);R.castShadow=!0,R.receiveShadow=!0,o.add(R);for(let A of[-1,1]){let I=new qt(gc(s,[[A*(4.3+r),1.6],[A*(4.3+r),2],[A*(4+r),2]],x,b),n.girder);o.add(I)}for(let A=x;A<=b;A+=8)_[A]>3&&S.push(A)}if(S.length){let x=new Pt(1.6,2.2,1,10);x.translate(0,-.5,0);let b=new Bn(x,n.pier,S.length*2),R=0;for(let A of S)for(let I of[-1,1]){let N=s.x[A]-s.tz[A]*I*(2.6+r),B=s.z[A]+s.tx[A]*I*(2.6+r),P=s.y[A]-3.1,k=Math.max(1,P-t(N,B)+3);f.compose(m.set(N,P,B),p.identity(),new L(1,k,1)),b.setMatrixAt(R++,f)}b.castShadow=!0,b.receiveShadow=!0,o.add(b)}return s.bridgeGap=_,o}function Ip(s,t){let e=[],n=[];for(let r=0;r<s.n;r++)e.push(s.x[r]+s.tz[r]*t),n.push(s.z[r]-s.tx[r]*t);let i=new Wo(e,n,s.closed);return i.y.set(s.y),i}var Nu=new fe,Lp=new fe;function Uu(s,t,e=0){if(!(!s||e>3)){if(s.isObject3D){t.add(s);return}if(Array.isArray(s)){for(let n of s)Uu(n,t,e+1);return}if(typeof s=="object"&&s.constructor===Object)for(let n in s)Uu(s[n],t,e+1)}}function Z_(s){return s.isMesh&&s.children.length===0&&!s.isInstancedMesh&&!s.isSkinnedMesh&&!Array.isArray(s.material)&&s.visible&&s.geometry&&s.geometry.attributes.position&&!s.userData.noBake}function Dn(s,t=[],e=.45){let n=new Set(t.filter(Boolean));s.traverse(a=>{for(let l in a.userData)Uu(a.userData[l],n);(a.userData.rig||a.userData.spin||a.userData.flop||a.userData.dyn)&&n.add(a)}),n.add(s);let i=new Map;s.updateMatrixWorld(!0),s.traverse(a=>{if(a===s||n.has(a)||!Z_(a))return;let l=a.parent;for(;l&&!n.has(l);)l=l.parent;l&&(i.has(l)||i.set(l,[]),i.get(l).push(a))});let r=0;for(let[a,l]of i){let c=new Map;for(let h of l){let u=h.material.uuid+"|"+(h.castShadow?1:0)+"|"+(h.receiveShadow?1:0)+"|"+h.renderOrder;c.has(u)||c.set(u,[]),c.get(u).push(h)}Lp.copy(a.matrixWorld).invert();for(let h of c.values()){if(h.length<2)continue;let u=h.map(f=>{Nu.multiplyMatrices(Lp,f.matrixWorld);let p=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();for(let v of Object.keys(p.attributes))v!=="position"&&v!=="normal"&&v!=="uv"&&p.deleteAttribute(v);return p.attributes.normal||p.computeVertexNormals(),p.applyMatrix4(Nu),Nu.determinant()<0&&K_(p),p}),d=new qt(Q_(u),h[0].material);d.castShadow=h[0].castShadow,d.receiveShadow=h[0].receiveShadow,d.renderOrder=h[0].renderOrder,d.userData.baked=!0,a.add(d);for(let f of h)f.parent.remove(f),r++;u.forEach(f=>f.dispose())}}s.updateMatrixWorld(!0);let o=new L;return s.traverse(a=>{if(!a.isMesh||!a.castShadow||!a.geometry)return;a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),a.matrixWorld.decompose(j_,J_,o),a.geometry.boundingSphere.radius*Math.max(o.x,o.y,o.z)<e&&(a.castShadow=!1)}),r}var j_=new L,J_=new He;function K_(s){for(let t of["position","normal","uv"]){let e=s.attributes[t];if(!e)continue;let n=e.itemSize,i=e.array;for(let r=0;r+3*n<=i.length;r+=3*n)for(let o=0;o<n;o++){let a=i[r+n+o];i[r+n+o]=i[r+2*n+o],i[r+2*n+o]=a}}}function Q_(s){let t=0;for(let a of s)t+=a.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*2),r=0;for(let a of s){let l=a.attributes.position.count;e.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),a.attributes.uv&&i.set(a.attributes.uv.array,r*2),r+=l}let o=new ve;return o.setAttribute("position",new we(e,3)),o.setAttribute("normal",new we(n,3)),o.setAttribute("uv",new we(i,2)),o.computeBoundingSphere(),o}function tM(s){let t=new Nt({color:8016438,roughness:.9}),e=r=>new Nt({color:r,roughness:.85,flatShading:!1}),n=[],i=(r,o,a,l,c,h)=>{r.translate(a,l,c),n.push({geo:r,mat:o,tint:h})};if(s==="round"||s==="blossom"){i(new Pt(.5,.75,6,7),t,0,3,0);let r=e(16777215),o=new pr(3.6,2);o.translate(.4,0,0);let a=o.clone();a.scale(.75,.75,.75),a.translate(1.4,-.9,.9);let l=o.clone();l.scale(.7,.7,.7),l.translate(-1.6,-.6,-.6);let c=Fs([o,a,l]);i(c,r,0,7.6,0,!0)}else if(s==="pine"||s==="snowpine"){i(new Pt(.4,.6,4,6),t,0,2,0);let r=e(16777215),o=[];if([[3.4,5,4.6],[2.7,4.4,7],[1.9,3.6,9.2]].forEach(([a,l,c])=>{let h=new Ie(a,l,9);h.translate(0,c,0),o.push(h)}),i(Fs(o),r,0,0,0,!0),s==="snowpine"){let a=[];[[2,2.2,6.5],[1.5,2,8.6],[1,1.8,10.5]].forEach(([l,c,h])=>{let u=new Ie(l,c,9);u.translate(0,h,0),a.push(u)}),i(Fs(a),new Nt({color:16054527,roughness:.7}),0,0,0)}}else if(s==="palm"){let r=[];for(let l=0;l<6;l++){let c=new Pt(.42-l*.03,.5-l*.03,1.8,7);c.rotateZ(.06*l),c.translate(l*l*.05,.9+l*1.75,0),r.push(c)}i(Fs(r),new Nt({color:10254930,roughness:.9}),0,0,0);let o=[];for(let l=0;l<8;l++){let c=new Qe(1.6,6.5,1,6),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getY(u)+3.25;h.setZ(u,-.05*d*d),h.setY(u,d),h.setX(u,h.getX(u)*(1-d/8))}c.rotateX(-1.2),c.rotateY(l/8*Math.PI*2),c.translate(1.25,10.7,0),o.push(c)}let a=e(16777215);a.side=Oe,i(Fs(o),a,0,0,0,!0)}else if(s==="cactus"){let r=e(16777215),o=new un(.8,6,4,10);o.translate(0,3.8,0);let a=new un(.5,2.4,4,8);a.translate(1.5,4.8,0);let l=new Pt(.5,.5,1.2,8);l.rotateZ(Math.PI/2),l.translate(1,3.6,0);let c=new un(.45,1.8,4,8);c.translate(-1.4,4,0);let h=new Pt(.45,.45,1,8);h.rotateZ(Math.PI/2),h.translate(-.9,3,0),i(Fs([o,a,l,c,h]),r,0,0,0,!0)}return n}function Fs(s){let t=0,e=0,n=s.map(f=>f.index?f:f.toNonIndexed()),i=s.some(f=>!f.index),r=i?s.map(f=>f.index?f.toNonIndexed():f):n;for(let f of r)t+=f.attributes.position.count,i||(e+=f.index.count);let o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t*2),c=i?null:new Uint32Array(e),h=0,u=0;for(let f of r){let p=f.attributes.position.count;if(o.set(f.attributes.position.array,h*3),f.attributes.normal&&a.set(f.attributes.normal.array,h*3),f.attributes.uv&&l.set(f.attributes.uv.array,h*2),c){let v=f.index.array;for(let m=0;m<v.length;m++)c[u+m]=v[m]+h;u+=v.length}h+=p}let d=new ve;return d.setAttribute("position",new we(o,3)),d.setAttribute("normal",new we(a,3)),d.setAttribute("uv",new we(l,2)),c&&d.setIndex(new we(c,1)),d}var Dp={round:[5025616,3050302,7127114,4037192,9159498],rounddark:[3042100,3964218,2776622,4885052],blossom:[16758741,16763104,16752327,16773366,16755408],pine:[3107653,2382138,3833168],snowpine:[3104586,2773569],palm:[5221948,6537290,4037167],cactus:[5216842,5941330,4622912]};function Np(s,t){let{kind:e,count:n,grid:i,area:r,heightAt:o,nearTrack:a,waterY:l,seed:c=1,dark:h=!1,avoid:u=[]}=t,d=Se(c),f=[],p=n*30;for(let b=0;b<p&&f.length<n;b++){let R=d(),A=d(),I=r.minX+R*r.size,N=r.minZ+A*r.size,B=.25;if(i){let k=Math.floor(R*256),H=(Math.floor(A*256)*256+k)*4,st=i[H],X=i[H+1],j=i[H+2],Z=(st+X+j)/765;e==="cactus"?B=Z>.25&&Z<.75?.25:0:e==="palm"?B=X>st*.95&&X>j?.55:.05:B=X>=st*.98&&X>j*1.02&&Z<.45?.95:Z<.3?.15:.02}if(d()>B||a(I,N)<16||u.some(k=>Math.hypot(k.x-I,k.z-N)<k.r))continue;let P=o(I,N);l!==null&&P<l+1||f.push([I,P,N])}let v=tM(e),m=Dp[e==="round"&&h?"rounddark":e]||Dp.round,g=new Et,y=new fe,_=new He,M=new L,E=new L,S=new hn,x=new Rt;for(let b of v){let R=new Bn(b.geo,b.mat,f.length),A=Se(c+7);f.forEach(([I,N,B],P)=>{let k=1.2+A()*.9;S.set((A()-.5)*.08,A()*6.28,(A()-.5)*.08),_.setFromEuler(S),y.compose(E.set(I,N-.3,B),_,M.set(k,k*(.85+A()*.3),k)),R.setMatrixAt(P,y),b.tint&&R.setColorAt(P,x.setHex(m[Math.floor(A()*m.length)]).offsetHSL(0,0,(A()-.5)*.06))}),R.castShadow=!0,R.receiveShadow=!0,g.add(R)}return s.add(g),{group:g,spots:f}}function Up(s,t){let e=ie(512),n=e.getContext("2d");n.fillStyle="#d9b77c",n.fillRect(0,0,512,512);let i=Se(4);for(let l=0;l<512;l+=8){n.fillStyle=`rgba(120,85,40,${.25+i()*.15})`,n.fillRect(0,l,512,2);for(let c=0;c<512;c+=14+i()*20)n.fillStyle=`rgba(90,60,30,${.15+i()*.2})`,n.fillRect(c,l,2,8)}let r=ae(e);r.wrapS=r.wrapT=ui,r.repeat.set(3,6);let o=new Ie(s/Math.SQRT2,t,4,1);o.rotateY(Math.PI/4),o.translate(0,t/2,0);let a=new qt(o,new Nt({map:r,roughness:.95,flatShading:!0}));return a.castShadow=!0,a.receiveShadow=!0,a}function eM(s,t){let e=ie(256),n=e.getContext("2d");return n.fillStyle="#ffffff",n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle=Ns(s),n.beginPath(),n.arc(128,128,108,0,7),n.fill(),n.font='130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,138),ae(e)}function Fp(s,t){let e=hc[s],n=new Et,i=Dt(15656148,{rough:.85}),r=O(ne(8,2.6,46,.3),i,{receive:!0});r.position.set(7.6,0,0),n.add(r);let o=O(ne(.8,.12,46,.05),Dt(16765503,{rough:.6}),{cast:!1});o.position.set(4.2,1.32,0),n.add(o);let a=Dt(e,{rough:.45}),l=Dt(16777215,{rough:.5});for(let S of[-10,-3.4,3.4,10])for(let x of[6,10.4]){let b=O(new Pt(.22,.22,6.2,8),l);b.position.set(x,4.3,S),n.add(b)}let c=O(ne(7.6,.5,24,.2),a);c.position.set(8.2,7.6,0),c.rotation.z=-.08,n.add(c);for(let S=0;S<12;S++){let x=O(new xe(.55,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),S%2?l:a,{cast:!1});x.position.set(4.45,7.55,-11+S*2),x.scale.set(.3,.7,1.8),n.add(x)}let h=new Et,u=O(ne(9,7,14,.3),Dt(16774108,{rough:.8}));u.position.y=3.5,h.add(u);let d=new qn;d.moveTo(-5.4,0),d.lineTo(5.4,0),d.lineTo(0,4.2),d.closePath();let f=new ni(d,{depth:15.4,bevelEnabled:!1});f.translate(0,0,-7.7);let p=O(f,a);p.position.y=7,h.add(p);for(let S of[-3.6,3.6]){let x=O(ne(.3,2.2,2.2,.1),Dt(10475775,{rough:.1,metal:.2}),{cast:!1});x.position.set(-4.55,4.2,S),h.add(x)}let v=O(ne(.3,4,2.6,.12),Dt(9067068),{cast:!1});v.position.set(-4.55,2,0),h.add(v);let m=O(ne(1.2,3,1.2,.1),Dt(12605502));m.position.set(2.2,10,4),h.add(m),h.position.set(17.5,0,8),n.add(h);let g=new qt(new Cn(2.6,32),new Nt({map:eM(e,t),roughness:.4,side:Oe}));g.position.set(8.2,10.6,0),g.rotation.y=Math.PI/2,n.add(g);let y=O(new Pt(.2,.2,3,8),l);y.position.set(8.2,8.6,0),n.add(y);let _=Se(s.length);for(let S=0;S<26;S++){let x=O(new xe(.4,8,6),Dt([16740241,16765503,16777215,10906623,16747051][S%5],{rough:.7}),{cast:!1});x.position.set(11.2+_()*.6,1.6+_()*.3,-21+S*1.65),n.add(x)}for(let S of[-18,18]){let x=O(new Pt(.15,.2,5,8),Dt(2829622));x.position.set(5.5,3.8,S),n.add(x);let b=O(new xe(.5,12,8),new Nt({color:16773552,emissive:16769162,emissiveIntensity:1.5}),{cast:!1});b.position.set(5.5,6.5,S),n.add(b)}let M=new Rn({color:e,transparent:!0,opacity:.85,depthWrite:!1}),E=new qt(new $e(4.2,.35,8,40),M);return E.position.set(0,5,0),E.userData.mat=M,n.add(E),n.userData.ring=E,n.userData.color=e,Dn(n),n}var vc=class{constructor(t,e){this.max=e;let n=[],i=14;for(let u=0;u<=i;u++){let d=u/i,f=.82*Math.pow(Math.sin(d*Math.PI/2),.75)*(d>.92?1-(d-.92)*4:1);n.push(new rt(Math.max(.02,f),-1.6+d*3.1))}n.push(new rt(.001,1.55));let r=new Mo(n,28);{let u=r.attributes.position,d=[],f=new Rt;for(let p=0;p<u.count;p++){let v=u.getY(p),m=u.getX(p),g=u.getZ(p),y=1-.07*Math.pow(Math.abs(Math.sin(v*5.3+Math.atan2(g,m)*.5)),6);u.setX(p,m*y),u.setZ(p,g*y);let _=(v+1.6)/3.1;f.setRGB(1,.36+.16*_,.04+.03*_).multiplyScalar(.92+.08*y),d.push(f.r,f.g,f.b)}r.setAttribute("color",new se(d,3)),r.computeVertexNormals()}let o=[];for(let u=0;u<5;u++){let d=new un(.16,1.1,4,8);d.scale(1.4,1,.45),d.translate(0,.75,0),d.rotateZ(.35+u%2*.15),d.rotateY(u/5*Math.PI*2),d.translate(0,1.45,0),o.push(d)}let a=new Pt(.12,.18,.5,8);a.translate(0,1.6,0),o.push(a);let l=Fs(o),c=Tr(new Es({vertexColors:!0,roughness:.32,clearcoat:.6,clearcoatRoughness:.25,emissive:16734720,emissiveIntensity:.12}),.6,16769712),h=Tr(new Nt({color:3523655,roughness:.45}),.5,14221232);this.bodyM=new Bn(r,c,e),this.leafM=new Bn(l,h,e),this.bodyM.castShadow=!0,this.leafM.castShadow=!0,t.add(this.bodyM,this.leafM),this.items=[],this.m4=new fe,this.q=new He,this.e=new hn,this.s=new L,this.p=new L}add(t,e,n,i={}){this.items.length>=this.max||this.items.push({x:t,y:e,z:n,on:!0,t:Math.random()*6,back:0,...i})}update(t){let e=0;for(let n of this.items){if(n.t+=t,!n.on){n.respawn&&(n.back-=t,n.back<=0&&(n.on=!0,n.pop=0));continue}n.pop=Math.min(1,(n.pop??1)+t*3);let i=n.pop*(1+Math.sin(n.t*5)*.06);this.e.set(.35,n.t*2.2,0),this.q.setFromEuler(this.e),this.m4.compose(this.p.set(n.x,n.y+Math.sin(n.t*2.5)*.5,n.z),this.q,this.s.set(i,i,i)),this.bodyM.setMatrixAt(e,this.m4),this.leafM.setMatrixAt(e,this.m4),e++}this.bodyM.count=e,this.leafM.count=e,this.bodyM.instanceMatrix.needsUpdate=!0,this.leafM.instanceMatrix.needsUpdate=!0}};function Op(s){let t=Se(s),e=new Et,n=7+t()*4,i=8+t()*4,r=5+t()*3,o=[16774108,16769512,14873343,16774852,15138792][Math.floor(t()*5)],a=[14701373,4157400,3122027,9133302,16747051][Math.floor(t()*5)],l=O(ne(n,r,i,.3),Dt(o,{rough:.8}),{receive:!0});l.position.y=r/2,e.add(l);let c=new qn;c.moveTo(-n/2-.6,0),c.lineTo(n/2+.6,0),c.lineTo(0,r*.6),c.closePath();let h=new ni(c,{depth:i+1,bevelEnabled:!1});h.translate(0,0,-(i+1)/2);let u=O(h,Dt(a,{rough:.5}));u.position.y=r,e.add(u);let d=Dt(10475775,{rough:.1});for(let p of[-i/4,i/4]){let v=O(ne(1.6,1.6,.2,.08),d,{cast:!1});v.position.set(p,r*.55,i/2+.05),e.add(v)}let f=O(ne(1.6,2.8,.2,.1),Dt(9067068),{cast:!1});return f.position.set(0,1.4,i/2+.05),e.add(f),Dn(e),e}function Bp(s,t,e,n,i=16777215,r=500){let o=ie(256,128),a=o.getContext("2d"),l=Se(n);for(let u=0;u<26;u++){let d=40+l()*176,f=50+l()*40,p=18+l()*30,v=a.createRadialGradient(d,f,0,d,f,p);v.addColorStop(0,"rgba(255,255,255,0.95)"),v.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=v,a.beginPath(),a.arc(d,f,p,0,7),a.fill()}let c=ae(o),h=new Et;for(let u=0;u<e;u++){let d=new An(new wn({map:c,color:i,transparent:!0,depthWrite:!1,fog:!1,opacity:.9})),f=l()*Math.PI*2,p=900+l()*3500;d.position.set(t.x+Math.cos(f)*p,r+l()*450,t.z+Math.sin(f)*p);let v=500+l()*700;d.scale.set(v,v*.45,1),h.add(d)}return s.add(h),h}function kp(s,t=1500){let e=new Float32Array(t*3),n=Se(77);for(let o=0;o<t;o++){let a=n()*Math.PI*2,l=Math.asin(n()*.98+.02),c=2e4;e[o*3]=Math.cos(a)*Math.cos(l)*c,e[o*3+1]=Math.sin(l)*c,e[o*3+2]=Math.sin(a)*Math.cos(l)*c}let i=new ve;i.setAttribute("position",new we(e,3));let r=new ei(i,new mi({map:Hn(),size:3,sizeAttenuation:!1,color:16777215,transparent:!0,depthWrite:!1,fog:!1}));return s.add(r),r}function zp(s,t){let e=new Le({transparent:!0,depthWrite:!1,blending:Ze,side:Oe,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`}),n=new Et;for(let i=0;i<3;i++){let r=new Qe(14e3,2600,160,1),o=new qt(r,e);o.position.set(t.x+(i-1)*1500,2600+i*300,t.z-5e3-i*1800),o.rotation.y=(i-1)*.35,n.add(o)}return n.userData.mat=e,s.add(n),n}function nM(s){let t=Se(s*7+1),e=[],n=[],i=[],r=12,o=4;for(let c=0;c<r;c++){let h=t()*Math.PI*2,u=Math.pow(t(),.6)*.75,d=Math.cos(h)*u,f=Math.sin(h)*u,p=t()*Math.PI,v=Math.cos(p),m=Math.sin(p),g=.25+t()*.55,y=h+(t()-.5)*.8,_=1.3+t()*1.5,M=.13+t()*.06,E=e.length/3;for(let S=0;S<=o;S++){let x=S/o,b=M*(1-x*.92),R=g*x*x*_*.6,A=d+Math.cos(y)*R,I=f+Math.sin(y)*R,N=_*x*(1-.12*x);e.push(A-v*b,N,I-m*b,A+v*b,N,I+m*b);let B=.35+.75*x;if(n.push(B,B,B*.9,B,B,B*.9),S<o){let P=E+S*2;i.push(P,P+1,P+2,P+1,P+3,P+2)}}}let a=new ve;a.setAttribute("position",new se(e,3)),a.setAttribute("color",new se(n,3)),a.setIndex(i),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<l.count;c++){let h=new L(l.getX(c)*.4,1,l.getZ(c)*.4).normalize();l.setXYZ(c,h.x,h.y,h.z)}return a}function Hp(s,{paths:t,area:e,grid:n,heightAt:i,nearTrack:r,waterY:o,kind:a,count:l,avoid:c=[],seed:h=5}){let u=Se(h),d=new Et,f=[],p=l*4,v={};for(let S=0;S<p&&f.length<l;S++){let x=t[Math.floor(u()*t.length)];x.at(u()*x.L,v);let b=u()<.5?-1:1,R=9+Math.pow(u(),1.3)*120,A=v.x-v.tz*R*b+(u()-.5)*6,I=v.z+v.tx*R*b+(u()-.5)*6;if(r(A,I)<6.5||c.some(P=>Math.hypot(P.x-A,P.z-I)<P.r*.6))continue;let N=i(A,I);if(o!==null&&N<o+.6)continue;let B=null;if(n){let P=(A-e.minX)/e.size,k=(I-e.minZ)/e.size;if(P>0&&k>0&&P<1&&k<1){let W=(Math.floor(k*256)*256+Math.floor(P*256))*4;B=[n[W]/255,n[W+1]/255,n[W+2]/255]}}f.push({x:A,y:N,z:I,col:B})}let m=new fe,g=new He,y=new hn,_=new L,M=new L,E=new Rt;if(a!=="rock"){let S=nM(h),x=new gi({vertexColors:!0,side:Oe});x.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},x.customProgramCacheKey=()=>"grass3d";let b=Tr(x,.3,16056272),R=new Bn(S,b,f.length);if(f.forEach((A,I)=>{let N=.55+u()*.7;y.set(0,u()*3.14,0),g.setFromEuler(y),m.compose(M.set(A.x,A.y-.15,A.z),g,_.set(N,N*(.8+u()*.5),N)),R.setMatrixAt(I,m),A.col?E.setRGB(A.col[0]*1,A.col[1]*1.12,A.col[2]*.8,Ge):E.setHex(7126858),E.lerp(new Rt(a==="dry"?12100202:4886328),.3),R.setColorAt(I,E)}),R.receiveShadow=!0,d.add(R),a==="grass"){let A=new Bn(new pr(.38,0),new gi({color:16777215}),Math.floor(f.length*.6)),I=[16736143,16765503,16777215,11566079,16747051,6269183];for(let N=0;N<A.count;N++){let B=f[N];m.compose(M.set(B.x+(u()-.5)*2,B.y+.9+u()*.8,B.z+(u()-.5)*2),g.identity(),_.set(1,1,1)),A.setMatrixAt(N,m),A.setColorAt(N,E.setHex(I[N%I.length]))}d.add(A)}}if(a==="rock"||a==="dry"){let S=a==="rock"?f.length:Math.floor(f.length/3),x=new Bn(new bs(.9,0),new Nt({color:16777215,roughness:.95,flatShading:!0}),S);for(let b=0;b<S;b++){let R=f[b],A=.5+u()*1.6;y.set(u()*3,u()*3,u()*3),g.setFromEuler(y),m.compose(M.set(R.x,R.y+A*.2,R.z),g,_.set(A,A*.7,A)),x.setMatrixAt(b,m),R.col?E.setRGB(R.col[0],R.col[1],R.col[2],Ge).multiplyScalar(.9):E.setHex(11569760),x.setColorAt(b,E)}x.castShadow=!0,x.receiveShadow=!0,d.add(x)}return s.add(d),d}var Gp={morning:{elev:24,az:115,turb:3.5,ray:1.4,sun:16773336,sunI:3,hemiS:13625087,hemiG:7110490,hemiI:.9,fog:13229292,density:11e-5,exposure:.96},noon:{elev:62,az:170,turb:2.5,ray:1,sun:16777215,sunI:3.3,hemiS:13822975,hemiG:8030816,hemiI:.85,fog:13032688,density:1e-4,exposure:.85},golden:{elev:13,az:245,turb:5,ray:2,sun:16764810,sunI:3.1,hemiS:16769732,hemiG:8020032,hemiI:.8,fog:15323054,density:12e-5,exposure:.96},sunset:{elev:5,az:262,turb:7,ray:2.6,sun:16752736,sunI:2.8,hemiS:16761510,hemiG:6965818,hemiI:.85,fog:15247752,density:12e-5,exposure:1.08},night:{elev:30,az:200,sun:11059455,sunI:.9,hemiS:3824296,hemiG:1712960,hemiI:.9,fog:858168,density:12e-5,exposure:1.47,night:!0}};async function Vp(s,t,e){let n=Gp[s.time]||Gp.noon,i=new Wn,r=s.z||17,o=new Ho(s.lat,s.lon,r,s.innerN||12),a=new Ho(s.lat,s.lon,s.outerZ||r-3,s.outerN||8),l=o.N*o.N,c=a.N*a.N,h=0,u=l+c+20,d=()=>e&&e(Math.min(1,++h/u)),f={base:s.snow?[200,205,215]:s.time==="sunset"||s.id==="giza"?[200,150,100]:[92,140,70]},[p,v,m,g]=await Promise.all([Ru(o,d,f),Ru(a,d,f),Cu(o,r-2,d),Cu(a,a.z-2,d)]),y=s.exag||1,_=s.loop,M=m(_.dx,_.dz),E=(D,Kt)=>{let Bt=o.minX<D&&D<o.minX+o.size&&o.minZ<Kt&&Kt<o.minZ+o.size?m(D,Kt):g(D,Kt);return(Math.max(Bt,-12)-M)*y},S=(D,Kt)=>(Math.max(g(D,Kt),-12)-M)*y,x=s.sea?(0-M)*y+.3:null,b=Cp({...s,branches:[]},E,x,o);b.lanes=Xo.map(D=>D===0?b.main:Ip(b.main,D));let R=sM(s,b),A=R.map(D=>({x:D.px,z:D.pz,y:D.y+.3,r:16})),I=new Vo(o,E,255);I.carve(b.lanes,A);let N=t.capabilities.getMaxAnisotropy(),B=ae(p,{aniso:Math.min(16,N)}),P=ae(v,{aniso:Math.min(16,N)}),k=s.time==="night"?1:1.15,W=o.online!==!1&&!/[?&]nonear/.test(location.search)?new pc(t,o):null,H=I.mesh(Lu(B,{snow:s.snow,sat:k,near:W}),{skirt:5});i.add(H);let st=new Vo(a,S,160);{let D=st.n,Kt=st.step;for(let Bt=0;Bt<D;Bt++)for(let me=0;me<D;me++){let dt=a.minX+me*Kt,De=a.minZ+Bt*Kt,Gt=Kt*1.5,Qt=dt>o.minX+Gt&&dt<o.minX+o.size-Gt&&De>o.minZ+Gt&&De<o.minZ+o.size-Gt;st.h[Bt*D+me]+=Qt?-80:-3}}let X=st.mesh(Lu(P,{snow:s.snow,sat:k}));X.receiveShadow=!1,i.add(X);let j=null;x!==null&&(j=Tp(x,a.size,a.minX+a.size/2,a.minZ+a.size/2,new L(0,1,0)),i.add(j));let Z=(D,Kt)=>I.heightAt(D,Kt);i.add(Pp(b.main,Z,{lanes:Xo}));let Tt=new L,$t=Hi.degToRad(90-n.elev),$=Hi.degToRad(n.az);Tt.setFromSphericalCoords(1,$t,$);let pt=null,Lt=null,Vt=null;if(n.night)i.background=iM(),Lt=kp(i),Vt=zp(i,{x:0,z:0});else{pt=new Er,pt.scale.setScalar(45e3);let D=pt.material.uniforms;D.turbidity.value=n.turb,D.rayleigh.value=n.ray,D.mieCoefficient.value=.004,D.mieDirectionalG.value=.82,D.sunPosition.value.copy(Tt),i.add(pt)}i.fog=new no(n.fog,n.density),j&&j.material.uniforms.uSun.value.copy(Tt);let mt=new ws(n.hemiS,n.hemiG,n.hemiI);i.add(mt);let Ft=new xi(n.sun,n.sunI);Ft.position.copy(Tt).multiplyScalar(300),Ft.castShadow=!0;let Re=2048;Ft.shadow.mapSize.set(Re,Re);let ot=Ft.shadow.camera;ot.left=-75,ot.right=75,ot.top=75,ot.bottom=-75,ot.near=10,ot.far=900,Ft.shadow.bias=-4e-4,Ft.shadow.normalBias=.06,i.add(Ft,Ft.target);let at=new br(t),Ot=new Wn;if(pt){let D=new Er;D.scale.setScalar(1e3),D.material.uniforms.turbidity.value=n.turb,D.material.uniforms.rayleigh.value=n.ray,D.material.uniforms.sunPosition.value.copy(Tt),Ot.add(D)}else Ot.background=new Rt(1714773);let J=at.fromScene(Ot,.04).texture;i.environment=J,i.environmentIntensity=n.night?.5:.55,at.dispose();let ut=o.online!==!1?Mp(p):null,ht=b.lanes,At=rM(ht),gt=R.map(D=>({x:D.px,z:D.pz,r:45})),Yt=[];if((s.props||[]).includes("pyramids"))for(let D of yp){let Kt=o.world(D.lat,D.lon),Bt=Up(D.base,D.h*y),me=Math.min(Z(Kt.x,Kt.z),Z(Kt.x+D.base/3,Kt.z),Z(Kt.x-D.base/3,Kt.z));Bt.position.set(Kt.x,me-2,Kt.z),i.add(Bt),gt.push({x:Kt.x,z:Kt.z,r:D.base*.8}),Yt.push(Bt)}let Ut=Np(i,{kind:s.trees.kind,count:t.userData?.quality==="low"?Math.round(s.trees.count*.6):s.trees.count,grid:ut,area:o,heightAt:Z,nearTrack:At,waterY:x,seed:s.loop.seed,dark:s.trees.dark,avoid:gt}),jt=s.snow?null:s.id==="giza"||s.id==="monument"?"rock":s.id==="galapagos"?"dry":"grass";jt&&Hp(i,{paths:ht,area:o,grid:ut,heightAt:Z,nearTrack:At,waterY:x,kind:jt,avoid:gt,count:t.userData?.quality==="low"?1800:3600,seed:s.loop.seed+11});let he=Se(s.loop.seed+3);for(let D of R)for(let Kt=0;Kt<3;Kt++){let Bt=Op(s.loop.seed*10+Kt+D.idx*3),me=1,dt=(Kt-1)*26+(he()-.5)*6,De=42+he()*18,Gt=D.px+D.tx*dt+D.tz*De*me,Qt=D.pz+D.tz*dt-D.tx*De*me;At(Gt,Qt)<22||(Bt.position.set(Gt,Z(Gt,Qt)-.2,Qt),Bt.rotation.y=Math.atan2(-D.tz,D.tx)+(he()-.5)*.5,Bt.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),i.add(Bt))}let ye=n.night?null:Bp(i,{x:0,z:0},22,s.loop.seed,s.time==="sunset"?16765888:16777215);return{scene:i,inner:o,outer:a,terrain:I,net:b,stations:R,waterY:x,water:j,sky:pt,stars:Lt,aurora:Vt,sun:Ft,hemi:mt,T:n,groundAt:Z,nearTrack:At,sunDir:Tt,innerCanvas:p,near:W,trees:Ut,clouds:ye,props:Yt,online:o.online,update(D,Kt,Bt){j&&(j.material.uniforms.uTime.value=Kt),Vt&&(Vt.userData.mat.uniforms.uTime.value=Kt),Bt&&(Ft.position.copy(Bt).addScaledVector(Tt,300),Ft.target.position.copy(Bt),Lt&&Lt.position.copy(Bt)),ye&&ye.children.forEach((me,dt)=>{me.position.x+=D*(4+dt%3)})},dispose(){W&&W.dispose(),i.traverse(D=>{D.geometry&&D.geometry.dispose(),D.material&&(Array.isArray(D.material)?D.material:[D.material]).forEach(Bt=>{Bt.map&&Bt.map!==B&&Bt.map.dispose?.(),Bt.dispose()})}),B.dispose(),P.dispose(),J.dispose()}}}function iM(){let s=document.createElement("canvas");s.width=4,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#03061a"),e.addColorStop(.55,"#0b1640"),e.addColorStop(1,"#1b2c66"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new Fi(s);return n.colorSpace=Ge,n}function sM(s,t){let e=t.main,n=s.stations,i=[],r=o=>t.branches.some(a=>{let l=a.sA-120,c=a.sB+120;return o>l&&o<c||o+e.L>l&&o+e.L<c});for(let o=0;o<n;o++){let a=e.L*(o+.15)/n,l=null,c=1e9;for(let u=-.3;u<=.3;u+=.01){let d=e.wrap(a+u*e.L/n);if(r(d))continue;let f=e.curvature(d,30)+e.curvature(d+25,30)+e.curvature(d-25,30),p=Math.abs(e.at(d+25).y-e.at(d-25).y)/50,v=f*400+p*20+Math.abs(u)*.4;v<c&&(c=v,l=d)}l===null&&(l=e.wrap(a));let h=e.at(l);i.push({idx:o,s:l,x:h.x,y:h.y,z:h.z,tx:h.tx,tz:h.tz,lx:h.x+h.tz*Mn,lz:h.z-h.tx*Mn,px:h.x+h.tz*(9+Mn),pz:h.z-h.tx*(9+Mn)})}return i}function rM(s){let e=new Map,n=(i,r)=>i*92821+r;for(let i of s)for(let r=0;r<i.n;r+=2){let o=n(Math.floor(i.x[r]/40),Math.floor(i.z[r]/40)),a=e.get(o);a||e.set(o,a=[]),a.push(i.x[r],i.z[r])}return(i,r)=>{let o=Math.floor(i/40),a=Math.floor(r/40),l=1e9;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=e.get(n(o+h,a+c));if(u)for(let d=0;d<u.length;d+=2){let f=(u[d]-i)**2+(u[d+1]-r)**2;f<l&&(l=f)}}return Math.sqrt(l)}}var Ae=(s,t=32,e=24)=>new xe(Math.max(s,.001),Math.max(t,16),Math.max(e,12)),Wp=new Map;function ge(s,{rough:t=.42,metal:e=0,emissive:n=0}={}){let i=`${s}|${t}|${e}|${n}`,r=Wp.get(i);if(!r){let o=new Rt(s),a=t>.55,l=o.r*.3+o.g*.59+o.b*.11;a&&l>.8&&o.multiplyScalar(.86),r=new Es({color:o,roughness:a?Math.min(.85,t):t,metalness:e,emissive:n?o:0,emissiveIntensity:n,sheen:a?.5:0,sheenRoughness:.5,sheenColor:o.clone().lerp(new Rt(16777215),.25),clearcoat:a?0:.5,clearcoatRoughness:.3}),Tr(r,a?.24:.16,16774374),Wp.set(i,r)}return r}var Xp={},Xt=(s,t)=>Xp[s]||(Xp[s]=t());function Cr(s,t,e,n,i=1){let r=new Et;r.position.set(t,e+.02,n-.02),r.scale.setScalar(i);let o=(l,c,h,u,d,f,p,v)=>{let m=O(Xt(l,()=>Ae(c)),ge(h,u),{cast:!1});return m.position.set(d,f,p),v&&m.scale.set(1,1,v),r.add(m),m},a=o("sclera",.175,16777215,{rough:.2},0,0,0,.7);return a.scale.y=1.1,o("iris",.12,3809814,{rough:.15},0,-.012,.072,.5),o("pupil",.07,459786,{rough:.1},0,-.012,.1,.5),o("eyehl",.042,16777215,{emissive:1.2},.045,.045,.135,.6),o("eyehl2",.02,16777215,{emissive:1.2},-.04,-.055,.135,.6),s.add(r),r}var Ke={white:16447216,cream:15981752,brown:11565650,grey:12172486,pink:16762588,choc:8014643};function bi({fur:s=Ke.white,inner:t=16752575,hat:e=null,scarf:n=null,size:i=1,seed:r=1}={}){let o=Se(r),a=new Et,l=new Et;a.add(l);let c=ge(s,{rough:.75}),h=ge(16777215,{rough:.8}),u=ge(t,{rough:.6}),d=O(Xt("torso",()=>Ae(.75)),c);d.scale.set(1,1.1,.95),d.position.y=1,l.add(d);let f=O(Xt("belly",()=>Ae(.55)),h);f.scale.set(1,1.05,.7),f.position.set(0,.95,.38),l.add(f);let p=new Et;p.position.y=2,l.add(p);let v=O(Xt("head",()=>Ae(.7,24,18)),c);v.scale.set(1.05,.95,.95),p.add(v);for(let S of[-1,1]){let x=O(Xt("cheek",()=>Ae(.28)),h);x.position.set(.22*S,-.18,.5),p.add(x);let b=O(Xt("blush",()=>Ae(.12,10,8)),ge(16748465,{rough:.9}),{cast:!1});b.scale.set(1,.6,.3),b.position.set(.43*S,-.08,.5),p.add(b)}let m=[Cr(p,-.25,.1,.57),Cr(p,.25,.1,.57)],g=O(Xt("nose",()=>Ae(.09,10,8)),ge(16740250,{rough:.4}),{cast:!1});g.position.set(0,-.08,.7),p.add(g);let y=[];for(let S of[-1,1]){let x=new Et;x.position.set(.26*S,.5,-.05),x.rotation.z=-.18*S;let b=O(Xt("ear",()=>new un(.17,.95,6,12)),c);b.position.y=.62,b.scale.set(1,1,.6),x.add(b);let R=O(Xt("earin",()=>new un(.1,.75,4,10)),u,{cast:!1});R.position.set(0,.62,.07),R.scale.set(1,1,.4),x.add(R),p.add(x),y.push(x)}o()<.3&&(y[0].userData.flop=!0);let _=[];for(let S of[-1,1]){let x=new Et;x.position.set(.62*S,1.35,.1);let b=O(Xt("arm",()=>new un(.14,.42,4,8)),c);b.position.y=-.3,x.add(b),x.rotation.z=.35*S,l.add(x),_.push(x)}let M=[];for(let S of[-1,1]){let x=O(Xt("foot",()=>Ae(.3)),c);x.scale.set(.9,.5,1.4),x.position.set(.32*S,.14,.22),l.add(x),M.push(x)}let E=O(Xt("tail",()=>Ae(.27,12,10)),h);if(E.position.set(0,.7,-.72),l.add(E),e==="engineer"){let S=aM("#2e5fb7","#ffffff",8,!0),x=O(Xt("cap",()=>new Pt(.62,.66,.42,20)),new Nt({map:S,roughness:.8}));x.position.set(0,.62,0),p.add(x);let b=O(Xt("captop",()=>Ae(.62,20,8)),new Nt({map:S,roughness:.8}));b.scale.set(1,.35,1),b.position.set(0,.83,0),p.add(b);let R=O(Xt("brim",()=>new Pt(.42,.42,.06,16,1,!1,-Math.PI/2,Math.PI)),ge(1916800));R.position.set(0,.45,.52),R.scale.set(1.3,1,1),p.add(R),y.forEach(A=>A.position.y=.62)}else if(e==="flower"){let S=oM(16740264);S.position.set(.35,.55,.15),p.add(S)}else if(e==="bow"){let S=new Et;for(let x of[-1,1]){let b=O(Xt("bow",()=>new Ie(.22,.4,10)),ge(16732043));b.rotation.z=Math.PI/2*x,b.position.x=.2*x,S.add(b)}S.position.set(0,.62,.15),p.add(S)}if(n){let S=O(Xt("scarf",()=>new $e(.5,.14,8,20)),ge(n,{rough:.9}));S.rotation.x=Math.PI/2,S.position.y=1.55,l.add(S)}return a.scale.setScalar(i),a.userData.rig={kind:"bunny",body:l,head:p,ears:y,arms:_,eyes:m,feet:M,t:o()*10,blink:2+o()*3,mood:"idle",moodT:0},Dn(a),a}function oM(s){let t=new Et;for(let n=0;n<5;n++){let i=O(Xt("petal",()=>Ae(.12,8,6)),ge(s,{rough:.7}),{cast:!1}),r=n/5*Math.PI*2;i.position.set(Math.cos(r)*.13,Math.sin(r)*.13,0),i.scale.set(1,1,.5),t.add(i)}let e=O(Xt("fcenter",()=>Ae(.09,8,6)),ge(16765503),{cast:!1});return t.add(e),t}function aM(s,t,e,n=!1){let i=ie(128),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle=o%2?t:s,n?r.fillRect(o*128/e,0,128/e+1,128):r.fillRect(0,o*128/e,128,128/e+1);return ae(i)}var Fu={};function qp(s,t){let e=s+t;if(Fu[e])return Fu[e];let n=ie(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=7,i.lineJoin="round";let r=30;for(let o=-1;o<7;o++)for(let a=-1;a<6;a++){let l=a*r*1.75+(o%2?r*.87:0),c=o*r*1.5;i.beginPath();for(let h=0;h<6;h++){let u=Math.PI/3*h+Math.PI/6,d=l+Math.cos(u)*r,f=c+Math.sin(u)*r;h?i.lineTo(d,f):i.moveTo(d,f)}i.closePath(),i.stroke(),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(l-6,c-6,r*.45,0,7),i.fill()}return Fu[e]=ae(n)}var Si=[["#3f9b4f","#23602f"],["#2fa39a","#166159"],["#8a6bd1","#4f3a8f"],["#d88b2e","#8a5414"],["#e0577b","#8d2643"]];function qo({skin:s=9426027,shell:t=Si[0],size:e=1,seed:n=1,hat:i=null}={}){let r=Se(n),o=new Et,a=new Et;o.add(a);let l=ge(s,{rough:.6}),c=ge(16048794,{rough:.7}),h=O(Xt("ttorso",()=>Ae(.7)),c);h.scale.set(1,1.12,.8),h.position.y=1,a.add(h);let u=new Nt({map:qp(t[0],t[1]),roughness:.4}),d=O(Xt("tshell",()=>new xe(.85,24,14,0,Math.PI*2,0,Math.PI/2)),u);d.rotation.x=-Math.PI/2,d.scale.set(1.05,.75,1.2),d.position.set(0,1.05,-.12),a.add(d);let f=O(Xt("trim",()=>new $e(.86,.09,8,28)),ge(t[1]==="#23602f"?2783802:4473924,{rough:.5}));f.material=new Nt({color:new Rt(t[1]),roughness:.5}),f.scale.set(1.05,1.2,1),f.position.set(0,1.05,-.12),a.add(f);let p=new Et;p.position.y=2,a.add(p);let v=O(Xt("thead",()=>Ae(.6,22,16)),l);v.scale.set(1.1,.95,1),p.add(v);let m=[Cr(p,-.24,.1,.48,1.15),Cr(p,.24,.1,.48,1.15)],g=O(Xt("smile",()=>new $e(.16,.035,6,14,Math.PI)),ge(2767386),{cast:!1});g.rotation.z=Math.PI,g.position.set(0,-.16,.55),p.add(g);for(let M of[-1,1]){let E=O(Xt("blush",()=>Ae(.12,10,8)),ge(16748465,{rough:.9}),{cast:!1});E.scale.set(1,.6,.3),E.position.set(.38*M,-.08,.45),p.add(E)}let y=[];for(let M of[-1,1]){let E=new Et;E.position.set(.66*M,1.35,.15);let S=O(Xt("tarm",()=>new un(.15,.4,4,8)),l);S.position.y=-.28,E.add(S),E.rotation.z=.4*M,a.add(E),y.push(E)}let _=[];for(let M of[-1,1]){let E=O(Xt("tfoot",()=>Ae(.3)),l);E.scale.set(1,.55,1.25),E.position.set(.33*M,.15,.2),a.add(E),_.push(E)}if(i==="bow"){let M=new Et;for(let E of[-1,1]){let S=O(Xt("bow",()=>new Ie(.22,.4,10)),ge(16732043));S.rotation.z=Math.PI/2*E,S.position.x=.2*E,M.add(S)}M.position.set(0,.55,.1),p.add(M)}else if(i==="sun"){let M=O(Xt("sunbrim",()=>new Pt(.95,.95,.06,20)),ge(15913850,{rough:.9}));M.position.y=.45,p.add(M);let E=O(Xt("suncrown",()=>new Pt(.45,.55,.4,16)),ge(15913850,{rough:.9}));E.position.y=.65,p.add(E);let S=O(Xt("sunband",()=>new Pt(.56,.56,.12,16)),ge(16740193));S.position.y=.5,p.add(S)}return o.scale.setScalar(e),o.userData.rig={kind:"turtle",body:a,head:p,ears:[],arms:y,eyes:m,feet:_,t:r()*10,blink:2+r()*3,mood:"idle",moodT:0},Dn(o),o}function Os(s,t){let e=s.userData.rig;if(!e)return;e.t+=t,e.moodT+=t;let n=e.t;e.blink-=t;let i=1;e.blink<.12&&(i=.15),e.blink<0&&(e.blink=2+Math.random()*3.5);for(let u of e.eyes)u.scale.y=i*(e.kind==="turtle"?1.15:1);let r=e.body,o=Math.sin(n*2.2)*.04,a=.35,l=.35,c=Math.sin(n*1.7)*.08;switch(r.position.y=0,r.rotation.z=0,r.scale.set(1,1,1),e.mood){case"wave":l=2.5+Math.sin(n*9)*.35,o=Math.sin(n*4)*.06;break;case"cheer":{let u=n*3.2%1,d=Math.sin(u*Math.PI);r.position.y=d*1.1;let f=u<.1?1-(.1-u)*2.5:1;r.scale.set(1/Math.sqrt(f),f,1/Math.sqrt(f)),a=2.6+d*.3,l=2.6+d*.3,c=d*.4;break}case"ride":o=Math.abs(Math.sin(n*6))*.08,r.rotation.z=Math.sin(n*1.3)*.05,a=.9+Math.sin(n*3)*.1,l=.9+Math.sin(n*3+1)*.1;break;case"drive":o=Math.abs(Math.sin(n*6))*.06,a=1.3,l=1.3+Math.sin(n*2)*.1;break;case"look":e.head.rotation.y=Math.sin(n*.8)*.6;break;default:break}e.mood!=="look"&&(e.head.rotation.y*=.9),r.position.y+=o,e.head.rotation.z=Math.sin(n*1.1)*.06;let h=Math.min(1,t*10);e.arms[0].rotation.z+=(-a-e.arms[0].rotation.z)*h,e.arms[1].rotation.z+=(l-e.arms[1].rotation.z)*h;for(let u=0;u<e.ears.length;u++){let d=e.ears[u],f=u?1:-1,p=d.userData.flop?-1.1*f:0;d.rotation.z=-.18*f+c*f+p,d.rotation.x=Math.sin(n*2.3+u)*.06}}function Ou(s){let t=new Et,e=new Nt({color:s,roughness:.18,metalness:0,emissive:s,emissiveIntensity:.12}),n=O(Xt("balloon",()=>Ae(.6,18,14)),e);n.scale.set(1,1.18,1),n.position.y=1.6,t.add(n);let i=O(Xt("knot",()=>new Ie(.12,.2,8)),e,{cast:!1});i.position.y=.9,t.add(i);let r=new Ms(new ve().setFromPoints([new L(0,.85,0),new L(.05,.4,0),new L(0,0,0)]),new Qi({color:16777215}));return t.add(r),t.userData.ball=n,t}function lM(s,t,e=1){let n=ie(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);let r=Se(e);i.fillStyle=t;for(let o=0;o<9;o++){i.beginPath();let a=r()*256,l=r()*256,c=18+r()*30;for(let h=0;h<9;h++){let u=h/9*Math.PI*2,d=c*(.7+r()*.5);h?i.lineTo(a+Math.cos(u)*d,l+Math.sin(u)*d):i.moveTo(a+d,l)}i.fill()}return ae(n)}function Rr(s,t,e,n,i,r=.22){let o=[];for(let a of e)for(let l of n){let c=new Et;c.position.set(a,i,l);let h=O(Xt("leg"+i+r,()=>new un(r,i-r*2,4,8)),t);h.position.y=-i/2,c.add(h),s.add(c),o.push(c)}return o}function Pr(s,t=1){let e=new Et,n=new Et;e.add(n);let i=[],r=new Et,o=0,a="moo",l=(c,h,u,d=1)=>{Cr(r,-c,h,u,d),Cr(r,c,h,u,d)};if(s==="cow"||s==="goat"||s==="horse"||s==="deer"||s==="reindeer"||s==="camel"){let c={cow:{c:"#fbfbf7",s:"#2b2622",w:1.9,h:1.6,l:3,leg:1.5,neck:.4,hs:.75,snout:16757688,sound:"moo"},goat:{c:"#f1ece0",s:"#c9b89a",w:1.2,h:1.1,l:2,leg:1.2,neck:.5,hs:.55,snout:14272692,sound:"baa"},horse:{c:"#a8643a",s:"#8c4f2a",w:1.4,h:1.5,l:3,leg:2,neck:1,hs:.65,snout:7027232,sound:"neigh"},deer:{c:"#c98a4f",s:"#f6e6cf",w:1.1,h:1.2,l:2.4,leg:1.8,neck:.9,hs:.55,snout:3877408,sound:"boing"},reindeer:{c:"#9a7656",s:"#e9dccb",w:1.4,h:1.4,l:2.7,leg:1.8,neck:.8,hs:.6,snout:16726843,sound:"boing"},camel:{c:"#d9b27a",s:"#c99d62",w:1.5,h:1.5,l:3,leg:2.6,neck:1.6,hs:.6,snout:12094293,sound:"boing"}}[s];a=c.sound;let h=lM(c.c,s==="cow"?c.s:c.c,t),u=new Nt({map:h,roughness:.8}),d=ge(s==="cow"?2827810:5913384,{rough:.8}),f=O(ne(c.w,c.h,c.l,.5),u);if(f.position.y=c.leg+c.h/2-.2,n.add(f),i=Rr(n,s==="cow"?u:d,[-c.w*.32,c.w*.32],[-c.l*.32,c.l*.32],c.leg,.24),s==="camel"){let y=O(Xt("hump",()=>Ae(.8)),u);y.scale.set(1,.9,1.2),y.position.set(0,c.leg+c.h+.2,-.1),n.add(y)}let p=O(Xt("neck"+s,()=>new un(.32,c.neck,4,8)),u);p.position.set(0,c.leg+c.h*.8+c.neck*.4,c.l*.42),p.rotation.x=.5,n.add(p),r.position.set(0,c.leg+c.h*.85+c.neck*.85,c.l*.5+c.neck*.3),n.add(r);let v=O(ne(c.hs*1.3,c.hs*1.2,c.hs*1.7,c.hs*.45),u);r.add(v);let m=O(ne(c.hs*1.15,c.hs*.7,c.hs*.6,c.hs*.25),ge(c.snout,{rough:.6}));m.position.set(0,-c.hs*.25,c.hs*.85),r.add(m),l(c.hs*.42,c.hs*.2,c.hs*.7);for(let y of[-1,1]){let _=O(Xt("aear",()=>Ae(.22,10,8)),u);_.scale.set(1.4,.5,.8),_.position.set(c.hs*.8*y,c.hs*.35,-c.hs*.2),r.add(_)}if(s==="cow"||s==="goat"){for(let _ of[-1,1]){let M=O(Xt("horn",()=>new Ie(.12,.5,8)),ge(15985362));M.position.set(.35*_*c.hs*1.4,c.hs*.7,-c.hs*.2),M.rotation.z=-.5*_,r.add(M)}let y=O(Xt("cowbell",()=>new Pt(.15,.3,.4,10)),ge(15909198,{metal:.8,rough:.3}));y.position.set(0,c.leg+c.h*.25,c.l*.5),n.add(y)}if(s==="deer"||s==="reindeer"){let y=ge(15326404,{rough:.7});for(let _ of[-1,1]){let M=new Et;M.position.set(.3*_,c.hs*.6,-.1),M.rotation.z=-.4*_;let E=O(Xt("ant",()=>new Pt(.06,.09,1.3,6)),y);E.position.y=.6,M.add(E);for(let S=0;S<3;S++){let x=O(Xt("ant2",()=>new Pt(.04,.06,.6,6)),y);x.position.set(0,.4+S*.35,.2),x.rotation.x=.9,M.add(x)}r.add(M)}}if(s==="horse"){let y=O(ne(.25,.5,c.neck+.8,.12),d);y.position.set(0,c.leg+c.h+c.neck*.45,c.l*.38),y.rotation.x=.5,n.add(y)}let g=O(Xt("atail",()=>new un(.1,.8,4,6)),d);g.position.set(0,c.leg+c.h*.6,-c.l/2-.1),g.rotation.x=-.4,n.add(g)}else if(s==="sheep"){a="baa";let c=ge(16645367,{rough:1}),h=Se(t);for(let f=0;f<14;f++){let p=O(Xt("wool",()=>Ae(.6,12,10)),c);p.position.set((h()-.5)*1.3,1.9+(h()-.5)*.7,(h()-.5)*2),n.add(p)}i=Rr(n,ge(2762278),[-.45,.45],[-.7,.7],1.4,.16),r.position.set(0,2.3,1.35),n.add(r);let u=O(Xt("sheephead",()=>Ae(.5,16,12)),ge(2762278,{rough:.7}));u.scale.set(.9,1,1.2),r.add(u);let d=O(Xt("wool",()=>Ae(.6,12,10)),c);d.scale.setScalar(.6),d.position.set(0,.45,-.05),r.add(d),l(.22,.12,.45)}else if(s==="turtle"||s==="tortoise"){a="boing";let c=s==="tortoise",h=ge(c?10194802:8179594,{rough:.7}),u=new Nt({map:qp(c?"#7a6243":"#3fa86b",c?"#4a3a26":"#1f6b45"),roughness:.5}),d=c?1.5:1.1,f=O(Xt("dome",()=>new xe(1.3,24,14,0,Math.PI*2,0,Math.PI/2)),u);f.scale.set(d,d*(c?.95:.6),d*1.2),f.position.y=.6*d,n.add(f);let p=O(Xt("under",()=>new Pt(1.3,1.2,.3,24)),ge(15325082));p.scale.set(d,1,d*1.2),p.position.y=.55*d,n.add(p),i=Rr(n,h,[-.9*d,.9*d],[-.9*d,.9*d],.65*d,.28*d),r.position.set(0,1*d,1.7*d),n.add(r);let v=O(Xt("thd",()=>Ae(.5,16,12)),h);v.scale.set(1,.9,1.2),v.scale.multiplyScalar(d),r.add(v),l(.22*d,.15*d,.45*d,d)}else if(s==="crab"){a="boing";let c=ge(16734780,{rough:.45}),h=O(Xt("crab",()=>Ae(1)),c);h.scale.set(1.3,.55,.9),h.position.y=1,n.add(h),i=Rr(n,c,[-.9,.9],[-.4,0,.4],.9,.11),i.forEach((u,d)=>u.rotation.z=d<3?.9:-.9);for(let u of[-1,1]){let d=O(Xt("claw",()=>Ae(.45,12,10)),c);d.scale.set(1,.7,1.3),d.position.set(1.4*u,1.3,.8),n.add(d);let f=O(Xt("stalk",()=>new Pt(.06,.06,.6,6)),c);f.position.set(.3*u,1.7,.45),n.add(f)}r.position.set(0,2,.45),n.add(r),l(.3,0,0,1.2)}else if(s==="gator"){a="boing";let c=ge(5212730,{rough:.75}),h=ge(14279584,{rough:.8}),u=O(ne(1.7,.9,3.6,.42),c);u.position.y=.85,n.add(u);let d=O(ne(1.5,.3,3.3,.14),h);d.position.y=.5,n.add(d);for(let g=0;g<6;g++){let y=O(Xt("gbump",()=>Ae(.2,8,6)),c);y.position.set(g%2?.35:-.35,1.32,1.3-g*.5),n.add(y)}let f=O(Xt("gtail",()=>new Ie(.5,3.2,10)),c);f.rotation.x=-Math.PI/2,f.position.set(0,.8,-3.2),n.add(f),i=Rr(n,c,[-.95,.95],[-1.1,1.1],.55,.22),r.position.set(0,1,1.9),n.add(r);let p=O(ne(1.2,.7,1,.3),c);p.position.set(0,.1,.3),r.add(p);let v=O(ne(.95,.42,1.5,.2),c);v.position.set(0,-.08,1.35),r.add(v);let m=O(ne(.98,.06,1.45,.03),ge(16777215,{rough:.4}));m.position.set(0,-.2,1.36),r.add(m);for(let g of[-1,1]){let y=O(Xt("geyeb",()=>Ae(.26,12,10)),c);y.position.set(g*.35,.48,.25),r.add(y)}l(.35,.58,.4,.9)}else if(s==="flamingo"){a="boing";let c=ge(16748472,{rough:.6}),h=ge(16740252,{rough:.6}),u=O(Xt("fbody",()=>Ae(.9,16,12)),c);u.scale.set(.85,.75,1.3),u.position.y=3.2,n.add(u);let d=O(Xt("fwing",()=>Ae(.6,12,10)),ge(16736147,{rough:.6}));d.scale.set(1.45,.7,1.6),d.position.set(0,3.35,-.25),n.add(d),i=Rr(n,h,[-.25,.25],[0],2.7,.07);let f=new Et;f.position.set(0,3.5,.8),n.add(f);for(let g=0;g<7;g++){let y=g/6,_=O(Xt("fneck",()=>Ae(.18,10,8)),c);_.position.set(0,y*2,Math.sin(y*Math.PI*1.1)*.55),f.add(_)}r.position.set(0,5.6,.95),n.add(r);let p=O(Xt("fhead",()=>Ae(.34,14,10)),c);r.add(p);let v=O(Xt("fbeak",()=>new Ie(.16,.7,10)),ge(16773600,{rough:.5}));v.rotation.x=Math.PI/2+.7,v.position.set(0,-.2,.45),r.add(v);let m=O(Xt("ftip",()=>new Ie(.1,.3,8)),ge(1774896));m.rotation.x=Math.PI/2+.7,m.position.set(0,-.42,.68),r.add(m),l(.2,.08,.22,.7)}return e.userData.rig={kind:s,body:n,head:r,legs:i,t:Se(t)()*10,sound:a,mood:"idle"},Dn(e),e}function Yo(s,t,e){let n=s.userData.rig;n.t+=t;let i=n.t,r=e?7:0;n.legs.forEach((o,a)=>{let l=a%2?0:Math.PI;n.kind==="crab"?o.rotation.x=Math.sin(i*14+l)*(e?.4:.05):o.rotation.x=Math.sin(i*r+l+(a>1?Math.PI:0))*(e?.5:0)}),n.head.rotation.x=Math.sin(i*1.5)*.1+(n.mood==="look"?-.2:0),n.head.rotation.y=n.mood==="look"?Math.sin(i*2)*.3:Math.sin(i*.5)*.2,n.body.position.y=e?Math.abs(Math.sin(i*r))*.15:0}function Yp(){let s=ie(128),t=s.getContext("2d");t.fillStyle="#fff",t.beginPath(),t.arc(64,60,54,0,7),t.fill(),t.beginPath(),t.moveTo(50,105),t.lineTo(64,126),t.lineTo(78,105),t.fill(),t.fillStyle="#ff4d5e",t.font="bold 90px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("!",64,64);let e=new An(new wn({map:ae(s),depthTest:!1}));return e.scale.set(3.6,3.6,1),e.renderOrder=10,e}var Gi={red:15087942,blue:3108836,green:2076251,yellow:16761370,pink:16736168,purple:9133302,orange:16743196,teal:1357990,black:2500142,gold:13934615},cM={red:16765503,blue:16765503,green:16765503,yellow:15087942,pink:16777215,purple:16765503,orange:3108836,teal:16765503,black:13934615,gold:2500142},Bu={},Be=(s,t)=>Bu[s]||(Bu[s]=t());function hM(s){let t=ie(256),e=t.getContext("2d");e.fillStyle="#222",e.fillRect(0,0,256,256),e.fillStyle=s,e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.fillStyle="#222",e.beginPath(),e.arc(128,128,96,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=16,e.lineCap="round";for(let n=0;n<10;n++){let i=n/10*Math.PI*2;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(i)*100,128+Math.sin(i)*100),e.stroke()}return e.fillStyle="#e8e8e8",e.beginPath(),e.arc(128,128,26,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(128,128,14,0,7),e.fill(),ae(t)}function uM(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#4a4e5e",t.beginPath(),t.arc(128,128,120,0,7),t.fill();for(let e of[84,172])t.fillStyle="#fff",t.beginPath(),t.ellipse(e,104,26,32,0,0,7),t.fill(),t.fillStyle="#1b1420",t.beginPath(),t.ellipse(e+4,110,15,19,0,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(e+9,102,6,0,7),t.fill();t.fillStyle="rgba(255,120,150,0.55)";for(let e of[56,200])t.beginPath(),t.ellipse(e,160,20,12,0,0,7),t.fill();return t.strokeStyle="#1b1420",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.arc(128,150,40,.2*Math.PI,.8*Math.PI),t.stroke(),ae(s)}function dM(){let s=ie(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#555a6b",t.beginPath(),t.arc(128,128,118,0,7),t.fill(),t.fillStyle="#c9ccd6";for(let e=0;e<16;e++){let n=e/16*Math.PI*2;t.beginPath(),t.arc(128+Math.cos(n)*100,128+Math.sin(n)*100,6,0,7),t.fill()}return t.fillStyle="#ffd23f",t.beginPath(),t.arc(128,128,30,0,7),t.fill(),ae(s)}function fM(s){let t=ie(256),e=t.getContext("2d"),n="#"+new Rt(s).getHexString();for(let i=0;i<8;i++)e.fillStyle=i%2?"#ffffff":n,e.fillRect(i*256/8,0,33,256);return ae(t)}function yc(s,t,e,n=.4){let i=Be("wheel"+s,()=>{let o=new Pt(s,s,n,28);return o.rotateZ(Math.PI/2),o}),r=new qt(i,[e,t,t]);return r.castShadow=!0,r}function $o(){return{engine:"red",cars:"blue",chimney:"classic",count:2,face:!0,steam:"white",driver:"white"}}var ls=class{constructor(t=$o()){this.look={...$o(),...t},this.vehicles=[],this.wheels=[],this.rods=[],this.seats=[],this.group=new Et,this.build()}build(){let t=this.look,e=Gi[t.engine]??Gi.red,n=cM[t.engine]??16765503,i=Gi[t.cars]??Gi.blue,r=new Nt({color:e,roughness:.28,metalness:.15}),o=new Nt({color:n,roughness:.3,metalness:.2}),a=new Nt({color:15909198,roughness:.22,metalness:.9}),l=new Nt({color:2829622,roughness:.55,metalness:.3}),c=new Nt({color:1842466,roughness:.5,metalness:.4}),h=new Nt({color:10133674,roughness:.3,metalness:.9}),u=new Nt({map:hM("#"+new Rt(n===2500142?15087942:e).getHexString()),roughness:.4}),d=new Nt({color:i,roughness:.3,metalness:.1});this.mats={paint:r,carPaint:d};let f=new Et,p=O(ne(3.4,.7,12.6,.2),l);p.position.set(0,1.55,0),f.add(p);let v=O(ne(4.3,.26,9.4,.1),o);v.position.set(0,2.05,.9),f.add(v);let m=O(Be("boiler",()=>new Pt(1.65,1.65,7,32).rotateX(Math.PI/2)),r);m.position.set(0,3.75,1.8),f.add(m);for(let ot of[-.6,1.8,4.2]){let at=O(Be("band",()=>new Pt(1.7,1.7,.22,32).rotateX(Math.PI/2)),a);at.position.set(0,3.75,ot),f.add(at)}let g=O(Be("smokebox",()=>new Pt(1.72,1.72,1.3,32).rotateX(Math.PI/2)),c);g.position.set(0,3.75,5.75),f.add(g);let y=new qt(Be("front",()=>new Cn(1.72,32)),new Nt({map:t.face?uM():dM(),roughness:.5}));y.position.set(0,3.75,6.41),f.add(y);let _=new Et;_.position.set(0,5.2,5.4);let M=2;if(t.chimney==="funnel"){let ot=O(Be("funnel",()=>new Pt(1.15,.5,1.9,20)),c);ot.position.y=.95,_.add(ot);let at=O(Be("frim",()=>new $e(1.15,.12,8,24).rotateX(Math.PI/2)),a);at.position.y=1.9,_.add(at),M=2}else if(t.chimney==="tall"){let ot=O(Be("tall",()=>new Pt(.5,.6,3,18)),c);ot.position.y=1.5,_.add(ot);let at=O(Be("tcap",()=>new Pt(.75,.55,.4,18)),a);at.position.y=3.1,_.add(at),M=3.3}else{let ot=O(Be("classic",()=>new Pt(.62,.72,1.7,18)),c);ot.position.y=.85,_.add(ot);let at=O(Be("ccap",()=>new Pt(.92,.65,.42,18)),t.chimney==="gold"?a:c);at.position.y=1.85,_.add(at);let Ot=O(Be("crim",()=>new $e(.9,.09,8,24).rotateX(Math.PI/2)),a);if(Ot.position.y=2.05,_.add(Ot),M=2.1,t.chimney==="star"){let J=O(pM(),a);J.position.y=3,J.userData.spin=!0,_.add(J),this.star=J}}f.add(_),this.chimneyTip=new Ue,this.chimneyTip.position.set(0,5.2+M,5.4),f.add(this.chimneyTip);let E=O(Be("dome",()=>new xe(.85,20,12,0,Math.PI*2,0,Math.PI/2)),a);E.position.set(0,5.25,2.3),E.scale.set(1,1.1,1.2),f.add(E);let S=O(Be("sand",()=>new xe(.6,16,10,0,Math.PI*2,0,Math.PI/2)),r);S.position.set(0,5.3,.4),f.add(S);let x=O(Be("whistle",()=>new Pt(.16,.22,.9,10)),a);x.position.set(0,5.6,-.9),f.add(x),this.whistleTip=new Ue,this.whistleTip.position.set(0,6.2,-.9),f.add(this.whistleTip);let b=O(Be("lamp",()=>new Pt(.42,.42,.6,16).rotateX(Math.PI/2)),a);b.position.set(0,5.55,6),f.add(b);let R=new qt(Be("lens",()=>new Cn(.34,16)),new Nt({color:16774064,emissive:16773280,emissiveIntensity:2.2}));R.position.set(0,5.55,6.31),f.add(R),this.lamp=R;let A=O(ne(4,.7,.45,.1),o);A.position.set(0,1.65,6.45),f.add(A);for(let ot of[-1,1]){let at=O(Be("buffer",()=>new Pt(.22,.22,.5,10).rotateX(Math.PI/2)),l);at.position.set(1.4*ot,1.65,6.85),f.add(at)}let I=O(Be("cow",()=>{let ot=new qn;ot.moveTo(-1.9,0),ot.lineTo(1.9,0),ot.lineTo(1.2,1.1),ot.lineTo(-1.2,1.1),ot.closePath();let at=new ni(ot,{depth:1.3,bevelEnabled:!1});return at.rotateX(-Math.PI/2),at.translate(0,0,0),at}),o);I.position.set(0,.35,7.9),I.rotation.x=-.15,I.scale.set(1,1,1),f.add(I);for(let ot of[-1,1]){let at=O(Be("cyl",()=>new Pt(.55,.55,1.8,16).rotateX(Math.PI/2)),r);at.position.set(1.95*ot,1.75,4.6),f.add(at)}let N=-6,B=-2.2,P=new Et,k=r,W=O(ne(4.1,1.7,B-N,.25),k);W.position.set(0,2.95,(N+B)/2),P.add(W);let H=O(ne(4.1,3.2,.35,.12),k);H.position.set(0,4.6,B),P.add(H);for(let ot of[-1,1]){let at=new qt(Be("cabwin",()=>new Cn(.5,18)),new Nt({color:12576511,roughness:.05,metalness:.3}));at.position.set(1.05*ot,5,B+.19),P.add(at)}for(let ot of[-1.85,1.85])for(let at of[N+.25,B-.2]){let Ot=O(Be("post",()=>new Pt(.15,.15,3,8)),o);Ot.position.set(ot,5.2,at),P.add(Ot)}let st=O(ne(4.7,.45,B-N+1.2,.2),o);st.position.set(0,6.8,(N+B)/2),P.add(st),f.add(P);let X=bi({fur:Ke[t.driver]??Ke.white,hat:"engineer",seed:3,size:1});X.position.set(0,2.3,-4),X.userData.rig.mood="drive",f.add(X),this.driver=X;let j=[-.9,2];for(let ot of j)for(let at of[-1,1]){let Ot=yc(1.3,u,h);Ot.position.set(1.72*at,1.3,ot),f.add(Ot),this.wheels.push({m:Ot,r:1.3})}for(let ot of[4.6,-4.6])for(let at of[-1,1]){let Ot=yc(.75,u,h,.35);Ot.position.set(1.7*at,.75,ot),f.add(Ot),this.wheels.push({m:Ot,r:.75})}for(let ot of[-1,1]){let at=O(Be("rod",()=>new Fe(.2,.32,3.4)),new Nt({color:14278117,metalness:.9,roughness:.25}));at.position.set(2*ot,1.3,.55),f.add(at),this.rods.push({m:at,phase:ot>0?0:Math.PI/2,cy:1.3,cz:.55})}f.userData.len=14.5,this.loco=f,this.vehicles.push(f),this.group.add(f);let Z=new Et,Tt=O(ne(3.2,.6,6.2,.15),l);Tt.position.y=1.4,Z.add(Tt);let $t=O(ne(4,2.2,6,.35),r);$t.position.y=2.8,Z.add($t);let $=O(ne(4.08,.3,6.08,.12),o);$.position.y=3.3,Z.add($);let pt=new Et,Lt=Dt(16747036,{rough:.5}),Vt=Dt(4177743,{rough:.6}),mt=Se(9);for(let ot=0;ot<16;ot++){let at=new Et,Ot=O(Be("carrot",()=>new Ie(.32,1.5,10).rotateX(Math.PI)),Lt);at.add(Ot);let J=O(Be("leaf",()=>new Ie(.22,.6,6)),Vt);J.position.y=1,at.add(J),at.position.set((mt()-.5)*3,4.1+mt()*.5,(mt()-.5)*4.8),at.rotation.set((mt()-.5)*2.5,mt()*6,(mt()-.5)*2.5),pt.add(at)}Z.add(pt);for(let ot of[-1.8,1.8])for(let at of[-1,1]){let Ot=yc(.75,u,h,.35);Ot.position.set(1.7*at,.75,ot),Z.add(Ot),this.wheels.push({m:Ot,r:.75})}Z.userData.len=7,this.vehicles.push(Z),this.group.add(Z);let Ft=new Nt({map:fM(i),roughness:.7});for(let ot=0;ot<t.count;ot++){let at=new Et,Ot=O(ne(3.2,.6,9.2,.15),l);Ot.position.y=1.4,at.add(Ot);let J=O(ne(4.1,1.7,9,.45),d);J.position.y=2.55,at.add(J);let ut=O(ne(4.25,.25,9.15,.12),o);ut.position.y=3.4,at.add(ut);let ht=O(ne(3.5,.2,8.4,.08),Dt(8014378,{rough:.8}),{cast:!1});ht.position.y=3.3,at.add(ht);for(let Yt of[-1.85,1.85])for(let Ut of[-4.1,4.1]){let jt=O(Be("cpost",()=>new Pt(.12,.12,3.6,8)),Dt(16777215,{rough:.4}));jt.position.set(Yt,5.1,Ut),at.add(jt)}let At=O(ne(4.6,.35,9.6,.15),Ft);At.position.y=7,at.add(At);for(let Yt=0;Yt<9;Yt++)for(let Ut of[-1,1]){let jt=O(Be("scallop",()=>new xe(.5,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2)),Yt%2?Dt(16777215,{rough:.7}):d,{cast:!1});jt.position.set(2.28*Ut,6.85,-4.2+Yt*1.05),jt.scale.set(.25,.6,1),at.add(jt)}let gt=[];for(let Yt of[-2.2,2]){let Ut=O(ne(3.4,.5,1,.15),o);Ut.position.set(0,3.55,Yt-.9),at.add(Ut);let jt=new Ue;jt.position.set(0,2.85,Yt),at.add(jt),gt.push(jt)}for(let Yt of[-3,3])for(let Ut of[-1,1]){let jt=yc(.75,u,h,.35);jt.position.set(1.7*Ut,.75,Yt),at.add(jt),this.wheels.push({m:jt,r:.75})}at.userData.len=10,this.vehicles.push(at),this.seats.push(...gt),this.group.add(at)}this.group.traverse(ot=>{ot.isMesh&&(ot.castShadow=!0)});let Re=[...this.wheels.map(ot=>ot.m),...this.rods.map(ot=>ot.m),...this.seats,this.chimneyTip,this.whistleTip];for(let ot of this.vehicles)Dn(ot,Re)}offsets(){let t=[],e=0;for(let n of this.vehicles){let i=n.userData.len;t.push(e+i/2),e+=i+.6}return t}animate(t,e,n){for(let r of this.wheels)r.m.rotation.x+=e*t/r.r;let i=this.wheels[0]?this.wheels[0].m.rotation.x:0;for(let r of this.rods)r.m.position.y=r.cy+Math.sin(i+r.phase)*.55,r.m.position.z=r.cz+Math.cos(i+r.phase)*.55;this.star&&(this.star.rotation.y+=t*2)}dispose(){this.group.traverse(t=>{t.isMesh&&t.geometry&&!Object.values(Bu).includes(t.geometry)&&t.geometry.dispose?.()})}};function pM(){let s=new qn;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,i=e%2?.35:.8;e?s.lineTo(Math.cos(n)*i,Math.sin(n)*i):s.moveTo(Math.cos(n)*i,Math.sin(n)*i)}let t=new ni(s,{depth:.25,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return t.center(),t}function mM(){let s=ie(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="#fff",t.beginPath();for(let n=0;n<8;n++){let i=n/8*Math.PI*2,r=n%2?10:62,o=64+Math.cos(i)*r,a=64+Math.sin(i)*r;n?t.lineTo(o,a):t.moveTo(o,a)}return t.fill(),ae(s,{srgb:!1})}function gM(){let s=ie(32),t=s.getContext("2d");return t.fillStyle="#fff",t.fillRect(4,8,24,16),ae(s,{srgb:!1})}function xM(){let s=ie(64),t=s.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.moveTo(32,56),t.bezierCurveTo(6,38,2,22,12,13),t.bezierCurveTo(21,5,30,10,32,18),t.bezierCurveTo(34,10,43,5,52,13),t.bezierCurveTo(62,22,58,38,32,56),t.fill(),ae(s,{srgb:!1})}var Bs=class{constructor(t,{texture:e=Hn(),additive:n=!1,depthWrite:i=!1,nearFade:r=0}={}){this.max=t,this.n=0,this.p=[];let o=new ve;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),o.setAttribute("position",new we(this.pos,3).setUsage(Fo)),o.setAttribute("color",new we(this.col,4).setUsage(Fo)),o.setAttribute("size",new we(this.size,1).setUsage(Fo)),this.mat=new Le({transparent:!0,depthWrite:i,blending:n?Ze:rs,uniforms:{map:{value:e},scale:{value:600},nearFade:{value:r}},vertexShader:`
        attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; uniform float nearFade;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          /* puffs close to the camera thin out, so they never fill the screen */
          if (nearFade > 0.0) vC.a *= smoothstep(nearFade * 0.35, nearFade, -mv.z);
          gl_PointSize = min(size * scale / -mv.z, 420.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        uniform sampler2D map; varying vec4 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`}),this.points=new ei(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t){this.p.length>=this.max&&this.p.shift(),this.p.push({x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,life:t.life||1,age:0,s0:t.s0??1,s1:t.s1??t.s0??1,r:t.r??1,g:t.g??1,b:t.b??1,a:t.a??1,grav:t.grav||0,drag:t.drag??.5,fadeIn:t.fadeIn??.05,hue:t.hue})}update(t,e){this.mat.uniforms.scale.value=e*.9;let n=this.p,i=0;for(let a=0;a<n.length;a++){let l=n[a];if(l.age+=t,l.age>=l.life)continue;let c=Math.exp(-l.drag*t);l.vx*=c,l.vy=l.vy*c-l.grav*t,l.vz*=c,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,n[i++]=l}n.length=i;let r=Math.min(n.length,this.max);for(let a=0;a<r;a++){let l=n[a],c=l.age/l.life;this.pos[a*3]=l.x,this.pos[a*3+1]=l.y,this.pos[a*3+2]=l.z;let h=l.r,u=l.g,d=l.b;if(l.hue!==void 0){let p=vM.setHSL((l.hue+l.age*.4)%1,.9,.62);h=p.r,u=p.g,d=p.b}this.col[a*4]=h,this.col[a*4+1]=u,this.col[a*4+2]=d;let f=Math.min(1,l.age/l.fadeIn);this.col[a*4+3]=l.a*f*(1-c)*(1-c*.3),this.size[a]=l.s0+(l.s1-l.s0)*c}let o=this.points.geometry;o.setDrawRange(0,r),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0,o.attributes.size.needsUpdate=!0}},vM=new Rt,_c=class{constructor(t){this.steam=new Bs(420,{nearFade:34}),this.spark=new Bs(500,{texture:mM(),additive:!0}),this.confetti=new Bs(600,{texture:gM()}),this.glow=new Bs(200,{additive:!0}),this.heart=new Bs(160,{texture:xM()});for(let e of[this.steam,this.spark,this.confetti,this.glow,this.heart])t.add(e.points)}puff(t,e,n,{vx:i=0,vy:r=6,vz:o=0,big:a=1,color:l=null,hue:c}={}){let h=l||{r:1,g:1,b:1};this.steam.emit({x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vx:i+(Math.random()-.5)*2,vy:r+Math.random()*2,vz:o+(Math.random()-.5)*2,life:2.2+Math.random()*1.2,s0:1.6*a,s1:9*a,r:h.r,g:h.g,b:h.b,a:.6,drag:1.3,grav:-1.2,fadeIn:.12,hue:c})}sparkle(t,e,n,i=18,r={r:1,g:.85,b:.3},o=10){for(let a=0;a<i;a++){let l=Math.random()*Math.PI*2,c=Math.random()*Math.PI-Math.PI/2,h=o*(.4+Math.random()*.8);this.spark.emit({x:t,y:e,z:n,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.sin(c)*h+4,vz:Math.sin(l)*Math.cos(c)*h,life:.7+Math.random()*.6,s0:2.4,s1:.4,r:r.r,g:r.g,b:r.b,a:1,drag:2.2,grav:6})}this.glow.emit({x:t,y:e,z:n,life:.45,s0:4,s1:16,r:r.r,g:r.g,b:r.b,a:.8,drag:0})}confettiBurst(t,e,n,i=80,r=14){let o=[[1,.3,.37],[.25,.55,1],[1,.79,.16],[.25,.81,.43],[.65,.42,1],[1,.48,.76]];for(let a=0;a<i;a++){let l=o[a%o.length],c=Math.random()*Math.PI*2,h=r*(.3+Math.random());this.confetti.emit({x:t,y:e,z:n,vx:Math.cos(c)*h,vy:10+Math.random()*14,vz:Math.sin(c)*h,life:2.2+Math.random()*1.5,s0:.9,s1:.7,r:l[0],g:l[1],b:l[2],a:1,drag:1.4,grav:9,fadeIn:.01})}}hearts(t,e,n,i=12){for(let r=0;r<i;r++){let o=Math.random()<.5;this.heart.emit({x:t+(Math.random()-.5)*3,y:e+Math.random()*2,z:n+(Math.random()-.5)*3,vx:(Math.random()-.5)*3,vy:4+Math.random()*4,vz:(Math.random()-.5)*3,life:1.6+Math.random()*.8,s0:1.4,s1:2.6,r:1,g:o?.45:.25,b:o?.7:.35,a:1,drag:.8,grav:-.5,fadeIn:.05})}}firework(t,e,n){let i=Math.random(),r=new Rt().setHSL(i,.9,.6);for(let o=0;o<70;o++){let a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=28+Math.random()*6;this.spark.emit({x:t,y:e,z:n,vx:Math.sin(l)*Math.cos(a)*c,vy:Math.cos(l)*c,vz:Math.sin(l)*Math.sin(a)*c,life:1.4+Math.random()*.6,s0:4,s1:1,r:r.r,g:r.g,b:r.b,a:1,drag:1.6,grav:5})}this.glow.emit({x:t,y:e,z:n,life:.6,s0:20,s1:70,r:r.r,g:r.g,b:r.b,a:.9,drag:0})}update(t,e){this.steam.update(t,e),this.spark.update(t,e),this.confetti.update(t,e),this.glow.update(t,e),this.heart.update(t,e)}};var Nn=s=>440*Math.pow(2,(s-69)/12),yM=[0,2,4,5,7,9,11],_M=[0,2,3,5,7,8,10],MM=[0,2,4,7,9],Gu=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.seq=null,this.chime=0,this.chimeT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=this.musicOn?.32:0,this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?.9:0,this.music.connect(this.master),this.sfx.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.6);let i=e.createGain();i.gain.value=.22,this.verb.connect(i).connect(this.master);let r=e.sampleRate;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<r;a++)o[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,3)}return i}get t(){return this.ctx?this.ctx.currentTime:0}setMusic(t){this.musicOn=t,this.music&&this.music.gain.setTargetAtTime(t?.32:0,this.t,.2)}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?.9:0,this.t,.1)}duck(t){this.music&&this.musicOn&&this.music.gain.setTargetAtTime(.32*t,this.t,.15)}env(t,e,n,i,r,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(i,e+n),t.gain.setValueAtTime(i,e+n+r),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r+o)}tone(t,{type:e="sine",t:n=this.t,a:i=.005,peak:r=.3,hold:o=.02,rel:a=.3,out:l=this.sfx,verb:c=.3,detune:h=0,slide:u=0}={}){if(!this.ctx)return;let d=this.ctx,f=d.createOscillator();f.type=e,f.frequency.setValueAtTime(t,n),u&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t*u),n+i+o+a),f.detune.value=h;let p=d.createGain();if(this.env(p,n,i,r,o,a),f.connect(p).connect(l),c){let v=d.createGain();v.gain.value=c,p.connect(v).connect(this.verb)}f.start(n),f.stop(n+i+o+a+.05)}noise({t=this.t,dur:e=.2,peak:n=.3,filter:i="bandpass",freq:r=1200,q:o=1,freqEnd:a=0,out:l=this.sfx,a:c=.005}={}){if(!this.ctx)return;let h=this.ctx,u=h.createBufferSource();u.buffer=this.noiseBuf;let d=h.createBiquadFilter();d.type=i,d.frequency.setValueAtTime(r,t),a&&d.frequency.exponentialRampToValueAtTime(a,t+e),d.Q.value=o;let f=h.createGain();this.env(f,t,c,n,0,e),u.connect(d).connect(f).connect(l),u.start(t,Math.random()*.5),u.stop(t+e+c+.05)}whistle(t=!1){if(!this.ctx)return;let e=this.ctx,n=t?[[0,1.1]]:[[0,.32],[.45,.7]];for(let[i,r]of n){let o=this.t+i,a=e.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(.16,o+.06),a.gain.setValueAtTime(.16,o+r),a.gain.exponentialRampToValueAtTime(1e-4,o+r+.25),a.connect(this.sfx);let l=e.createGain();l.gain.value=.5,a.connect(l).connect(this.verb);let c=e.createOscillator();c.frequency.value=5.5;let h=e.createGain();h.gain.value=6,c.connect(h);for(let u of[523.25,659.25,783.99]){let d=e.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(u*.94,o),d.frequency.exponentialRampToValueAtTime(u,o+.08),h.connect(d.detune);let f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=u*2,f.Q.value=2,d.connect(f).connect(a),d.start(o),d.stop(o+r+.35)}c.start(o),c.stop(o+r+.35),this.noise({t:o,dur:r+.1,peak:.05,freq:3e3,q:.7,a:.05})}}chuff(t=1){this.ctx&&(this.noise({dur:.16,peak:.08*t,filter:"bandpass",freq:700,freqEnd:260,q:.8}),this.noise({dur:.06,peak:.03*t,filter:"highpass",freq:3500,q:.5}))}carrot(){let t=performance.now();t-this.chimeT>1600&&(this.chime=0),this.chimeT=t;let e=[0,2,4,7,9,12,14,16,19,21,24],n=76+e[Math.min(this.chime++,e.length-1)];this.tone(Nn(n),{type:"triangle",peak:.22,rel:.35}),this.tone(Nn(n+12),{type:"sine",peak:.1,rel:.25,t:this.t+.03})}pop(){this.noise({dur:.08,peak:.35,filter:"highpass",freq:1500}),this.tone(900,{type:"sine",peak:.2,rel:.12,slide:.4})}bell(){for(let[t,e]of[[0,1568],[.32,1318.5]]){let n=this.t+t;for(let[i,r]of[[1,.2],[2.76,.07],[5.4,.04]])this.tone(e*i,{t:n,peak:r,rel:1.2,verb:.5})}}boing(){this.tone(220,{type:"sine",peak:.3,hold:.05,rel:.25,slide:2.4})}hop(){this.tone(330,{type:"triangle",peak:.15,rel:.15,slide:1.8})}cheer(){let t=this.t;[72,76,79,84].forEach((e,n)=>this.tone(Nn(e),{type:"triangle",t:t+n*.07,peak:.18,rel:.4})),this.noise({t,dur:.6,peak:.06,freq:2500,q:.4,a:.05})}click(){this.tone(1200,{type:"sine",peak:.12,rel:.05,verb:0})}move(){this.tone(700,{type:"triangle",peak:.08,rel:.06,verb:0})}moo(){let t=this.t;this.tone(130,{type:"sawtooth",t,a:.15,peak:.12,hold:.5,rel:.4,slide:.75,verb:.2}),this.tone(196,{type:"sine",t,a:.15,peak:.08,hold:.5,rel:.4,slide:.75})}baa(){if(!this.ctx)return;let t=this.ctx,e=this.t,n=t.createOscillator();n.type="sawtooth",n.frequency.value=380;let i=t.createOscillator();i.frequency.value=22;let r=t.createGain();r.gain.value=40,i.connect(r).connect(n.frequency);let o=t.createGain();this.env(o,e,.05,.1,.4,.2);let a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1200,n.connect(a).connect(o).connect(this.sfx),n.start(e),i.start(e),n.stop(e+.8),i.stop(e+.8)}neigh(){this.tone(700,{type:"sawtooth",a:.05,peak:.08,hold:.3,rel:.3,slide:.5})}animal(t){({moo:()=>this.moo(),baa:()=>this.baa(),neigh:()=>this.neigh()}[t]||(()=>this.boing()))()}whoosh(){this.noise({dur:1,peak:.25,filter:"bandpass",freq:300,freqEnd:3e3,q:1.2,a:.2}),[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Nn(t),{type:"square",t:this.t+e*.05,peak:.05,rel:.2}))}satBeeps(){this.ctx&&([1320,1760,1480,2093,1760].forEach((t,e)=>this.tone(t,{t:this.t+e*.11,type:"square",peak:.05,hold:.04,rel:.06,verb:.4})),this.tone(220,{type:"sine",peak:.12,a:.3,hold:.4,rel:.6,slide:2.5,verb:.5}))}shutter(){this.ctx&&(this.noise({dur:.04,peak:.5,filter:"highpass",freq:2500}),this.noise({t:this.t+.09,dur:.06,peak:.4,filter:"bandpass",freq:1800,q:2}),this.tone(2600,{t:this.t+.02,type:"triangle",peak:.08,rel:.05,verb:0}),this.tone(3e3,{t:this.t+.15,peak:.04,a:.02,hold:.1,rel:.5,slide:1.6,verb:.2}))}oops(){this.tone(Nn(67),{type:"triangle",peak:.15,rel:.2}),this.tone(Nn(63),{type:"triangle",peak:.15,rel:.4,t:this.t+.18})}fanfare(){let t=this.t,e=[[67,0],[72,.15],[76,.3],[79,.45],[76,.75],[79,.9],[84,1.05]];for(let[n,i]of e)this.tone(Nn(n),{type:"square",t:t+i,peak:.06,hold:.1,rel:.25}),this.tone(Nn(n),{type:"triangle",t:t+i,peak:.15,hold:.1,rel:.35});this.tone(Nn(48),{type:"triangle",t:t+1.05,peak:.2,hold:.4,rel:.8})}star(t){this.tone(Nn(79+t*5),{type:"triangle",peak:.2,rel:.6}),this.tone(Nn(91+t*5),{type:"sine",peak:.08,rel:.6,t:this.t+.04})}firework(){this.noise({dur:.5,peak:.12,filter:"lowpass",freq:600,q:.5}),this.noise({t:this.t+.05,dur:1,peak:.05,filter:"highpass",freq:5e3,q:.5})}play(t){if(this.stopMusic(),!this.ctx)return;let e={key:0,tempo:110,voice:"marimba",minor:!1,pentatonic:!1,...t},n=Se(e.key*31+e.tempo),i=e.pentatonic?MM:e.minor?_M:yM,r=60+e.key-(e.key>6?12:0),o=e.minor?[0,5,3,4]:[0,4,5,3],a=60/e.tempo/2,l=v=>{let m=i.length,g=Math.floor(v/m);return i[(v%m+m)%m]+g*12},c=[],h=4;for(let v=0;v<16;v++)n()<.25?c.push(null):(h+=Math.round((n()-.5)*3),h=Math.max(0,Math.min(10,h)),c.push(h));let u=[1,0,1,1,1,0,1,0],d={step:0,next:this.t+.1,timer:0,s:e},f=(v,m,g,y)=>{let _=Nn(v),M=this.music;switch(e.voice){case"steel":this.tone(_,{t:m,type:"sine",peak:y,rel:g*2.2,out:M,verb:.4}),this.tone(_*2.01,{t:m,type:"sine",peak:y*.4,rel:g,out:M,verb:.2});break;case"koto":this.tone(_,{t:m,type:"triangle",peak:y,rel:g*2.5,out:M,verb:.5,slide:.995}),this.tone(_*3,{t:m,type:"sine",peak:y*.2,rel:g*.6,out:M});break;case"accordion":this.tone(_,{t:m,type:"sawtooth",peak:y*.3,a:.03,hold:g*.6,rel:.12,out:M,detune:6,verb:.2}),this.tone(_,{t:m,type:"square",peak:y*.18,a:.03,hold:g*.6,rel:.12,out:M,detune:-6});break;case"guitar":this.tone(_,{t:m,type:"triangle",peak:y,rel:g*3,out:M,verb:.4}),this.tone(_*2,{t:m,type:"sawtooth",peak:y*.07,rel:g*1.2,out:M});break;case"bell":this.tone(_,{t:m,type:"sine",peak:y*.9,rel:g*4,out:M,verb:.8}),this.tone(_*2.76,{t:m,type:"sine",peak:y*.15,rel:g*2,out:M,verb:.8});break;case"pluck":this.tone(_,{t:m,type:"sawtooth",peak:y*.25,rel:g*1.4,out:M,verb:.5}),this.tone(_,{t:m,type:"sine",peak:y*.7,rel:g*1.8,out:M});break;default:this.tone(_,{t:m,type:"sine",peak:y,rel:g*1.6,out:M,verb:.35}),this.tone(_*4,{t:m,type:"sine",peak:y*.12,rel:g*.3,out:M})}},p=()=>{for(;d.next<this.t+.25;){let v=d.step,m=d.next,g=Math.floor(v/8)%4,y=o[g],_=v%8,M=Math.floor(v/32)%4;if(_===0||_===4||_===6&&n()<.5){let E=r-24+l(y+(_===4?4:0));this.tone(Nn(E),{t:m,type:"triangle",peak:.28,hold:a*.8,rel:.12,out:this.music,verb:0})}if(_%2===1&&M!==3)for(let E of[0,2,4]){let S=r-12+l(y+E);this.tone(Nn(S),{t:m,type:"triangle",peak:.035,hold:.04,rel:.12,out:this.music,verb:.1})}if(M!==1||_%2===0){let E=(g*8+_)%16+(g>=2,0),S=c[E];if(S!==null&&u[_]&&!(M===2&&g===3&&_>3)){let x=r+l(S+(M===2?2:0));f(x,m,a,.13)}}(_===0||_===4)&&this.tone(110,{t:m,type:"sine",peak:.25,rel:.12,slide:.4,out:this.music,verb:0}),(_===2||_===6)&&this.noise({t:m,dur:.1,peak:.07,filter:"bandpass",freq:1800,q:.7,out:this.music}),this.noise({t:m,dur:.03,peak:_%2?.02:.035,filter:"highpass",freq:7e3,q:.5,out:this.music}),d.step++,d.next+=a}};d.timer=setInterval(p,60),p(),this.seq=d}stopMusic(){this.seq&&clearInterval(this.seq.timer),this.seq=null}},it=new Gu,bc=null,ku=null,Ir=null,Zo=null,zu=0,Hu=new Map;function Zp(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim()}function Vu(){return ku||(ku=fetch("voice/index.json").then(s=>s.ok?s.json():{}).catch(()=>({})).then(s=>bc=s)),ku}Vu();function jp(s){return Hu.has(s)||Hu.set(s,fetch(`voice/${s}.mp3`).then(t=>t.arrayBuffer()).then(t=>new Promise((e,n)=>it.ctx.decodeAudioData(t,e,n))).catch(()=>null)),Hu.get(s)}function Jp(s){Vu().then(()=>{if(it.ctx)for(let t of s){let e=bc[Zp(t)];e&&jp(e)}})}function bM(){if(Ir){try{Ir.stop()}catch{}Ir=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}function le(s,t){let e=++zu;if(!bc){Vu().then(()=>{e===zu&&le(s,t)});return}let n=bc[Zp(s)];if(n&&it.ctx){bM(),jp(n).then(i=>{if(e!==zu)return;if(!i)return $p(s,t);let r=it.ctx;Zo||(Zo=r.createGain(),Zo.gain.value=1.15,Zo.connect(it.master));let o=r.createBufferSource();o.buffer=i,o.connect(Zo),o.start(),Ir=o,it.duck(.4),o.onended=()=>{Ir===o&&(Ir=null,it.duck(1))}});return}$p(s,t)}var Mc=null;function $p(s,{pitch:t=1.25,rate:e=.95}={}){try{if(window.BunnyNative&&window.BunnyNative.speak){window.BunnyNative.speak(s);return}let n=window.speechSynthesis;if(!n)return;if(!Mc){let r=n.getVoices();Mc=r.find(o=>/en[-_]US/i.test(o.lang)&&/female|samantha|google us/i.test(o.name))||r.find(o=>/^en/i.test(o.lang))||null}n.cancel();let i=new SpeechSynthesisUtterance(s);Mc&&(i.voice=Mc),i.pitch=t,i.rate=e,n.speak(i)}catch{}}var Kp={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",W:"up",S:"down",A:"left",D:"right",Enter:"ok"," ":"ok",NumpadEnter:"ok",z:"ok",Z:"ok",t:"turbo",T:"turbo",x:"turbo",X:"turbo",Shift:"turbo",c:"camera",C:"camera",y:"camera",Y:"camera",Escape:"back",Backspace:"back",BrowserBack:"back",GoBack:"back",p:"back",P:"back"},SM={19:"up",20:"down",21:"left",22:"right",23:"ok",66:"ok",160:"ok",96:"ok",4:"back",97:"back",111:"back",108:"back",99:"turbo",103:"turbo",105:"turbo",90:"turbo",100:"camera",102:"camera",104:"camera",89:"camera",82:"camera",109:"camera",106:"ok",107:"ok",85:"ok",126:"ok",127:"ok"},Wu=class{constructor(){this.down=new Set,this.listeners=[],this.lastDevice="touch",this.pads={},window.addEventListener("keydown",t=>{let e=Kp[t.key];e&&(t.preventDefault(),this.lastDevice="keys",!t.repeat&&this.press(e))}),window.addEventListener("keyup",t=>{let e=Kp[t.key];e&&this.release(e)}),window.nativeKey=(t,e)=>{let n=SM[t];return n?(this.lastDevice="remote",e?this.press(n):this.release(n),!0):!1},window.addEventListener("pointerdown",()=>{this.lastDevice="touch"},{capture:!0,passive:!0})}press(t){if(!this.down.has(t)){this.down.add(t);for(let e of this.listeners)e(t)}}emit(t){this.lastDevice="touch";for(let e of this.listeners)e(t)}release(t){this.down.delete(t)}held(t){return this.down.has(t)}on(t){return this.listeners.push(t),()=>this.listeners=this.listeners.filter(e=>e!==t)}poll(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=this.pads[e.index]||(this.pads[e.index]={}),i=a=>e.buttons[a]&&e.buttons[a].pressed,r=e.axes||[],o={ok:i(0),back:i(1)||i(9),turbo:i(2)||i(5)||i(7),camera:i(3)||i(4)||i(6),up:i(12)||r[1]<-.6,down:i(13)||r[1]>.6,left:i(14)||r[0]<-.6,right:i(15)||r[0]>.6};for(let a in o)o[a]&&!n[a]&&(this.lastDevice="pad",this.press(a)),!o[a]&&n[a]&&this.release(a),n[a]=o[a]}}bind(t,e){let n=r=>{r.preventDefault(),this.lastDevice="touch",this.press(e),t.classList.add("pressed")},i=r=>{r.preventDefault(),this.release(e),t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i)}},Un=new Wu;var Qp="bunnyExpress.v1",Xu=[{id:"addison",name:"Addison",mode:"big",fur:"white",bow:!0,blurb:"Big Engineer"},{id:"sophie",name:"Sophie",mode:"little",fur:"cream",bow:!0,blurb:"Little Engineer"},{id:"grownup",name:"Grown-up",mode:"big",fur:"brown",bow:!1,blurb:"Expert Engineer",hard:!0}];function EM(){return{carrots:0,stars:{},best:{},owned:["engine:red","cars:blue","chimney:classic","count:2","face:on","steam:white","driver:white"],look:$o(),postcards:[]}}var Ei;function Sc(){if(Ei)return Ei;try{Ei=JSON.parse(localStorage.getItem(Qp))||{}}catch{Ei={}}return Ei.profiles=Ei.profiles||{},Ei.settings={music:!0,sfx:!0,...Ei.settings||{}},Ei}function Vi(){try{localStorage.setItem(Qp,JSON.stringify(Ei))}catch{}}function cs(s){let t=Sc();t.profiles[s]||(t.profiles[s]=EM());let e=t.profiles[s];return e.look={...$o(),...e.look},e}function Lr(){return Sc().settings}function tm(){return Sc().last||null}function em(s){Sc().last=s,Vi()}function qu(s){return Object.values(s.stars).reduce((t,e)=>t+e,0)}var Ec,wc;function wM(){if(Ec)return Ec;let s=ie(256,128),t=s.getContext("2d");t.fillStyle="#0d2a6b",t.fillRect(0,0,256,128);for(let e=0;e<8;e++)for(let n=0;n<16;n++){let i=30+(n*7+e*13)%5*6;t.fillStyle=`rgb(${i*.4},${i*.9},${i*2.6+40})`,t.fillRect(n*16+1,e*16+1,14,14),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(n*16+2,e*16+2,5,2)}return t.strokeStyle="#c9b067",t.lineWidth=3,t.strokeRect(1,1,254,126),Ec=ae(s),Ec}function nm(){if(wc)return wc;let s=ie(128,128),t=s.getContext("2d");t.fillStyle="#e0a82a",t.fillRect(0,0,128,128);for(let e=0;e<140;e++){let n=Math.random()*128,i=Math.random()*128,r=3+Math.random()*12;t.fillStyle=Math.random()<.5?"rgba(255,240,170,0.35)":"rgba(120,70,0,0.25)",t.beginPath(),t.moveTo(n,i),t.lineTo(n+r,i+r*.3),t.lineTo(n+r*.2,i+r),t.fill()}return wc=ae(s),wc}function Tc(s,t){let e=new Nt({map:wM(),roughness:.3,metalness:.5,side:Oe,emissive:661568,emissiveIntensity:.6});return O(new Fe(s,.08,t),e)}function TM(s,t,e){let n=new Nt({map:nm(),roughness:.35,metalness:.75,color:16777215});return O(ne(s,t,e,Math.min(s,t,e)*.12,2),n)}function Yu(s=16724804){let t=new Et,e=O(new xe(.16,10,8),new Rn({color:s})),n=new An(new wn({map:Hn(),color:s,transparent:!0,depthWrite:!1,blending:Ze}));return n.scale.setScalar(1.6),t.add(e,n),t.userData.halo=n,t}function AM(s,t,e=0,n=1){let i=Dt(16777215,{rough:.3}),r=Dt(1774896,{rough:.2});for(let a of[-1,1]){let l=O(new xe(.26*n,16,12),i);l.scale.z=.5,l.position.set(a*.42*n,e+.15*n,t);let c=O(new xe(.15*n,12,10),r);c.position.set(a*.42*n,e+.15*n,t+.1*n);let h=O(new xe(.05*n,8,6),i);h.position.set(a*.42*n+.05*n,e+.21*n,t+.22*n),s.add(l,c,h)}let o=O(new $e(.22*n,.05*n,6,16,Math.PI),r);o.rotation.z=Math.PI,o.position.set(0,e-.18*n,t+.02),s.add(o);for(let a of[-1,1]){let l=O(new xe(.12*n,10,8),Dt(16748464,{rough:.6}));l.scale.z=.3,l.position.set(a*.7*n,e-.12*n,t),s.add(l)}}function Ac(s="camera",t=16736168){let e=new Et,n=new Et;e.add(n);let i=[],r=[],o=Dt(16052974,{rough:.45,metal:.1}),a=Dt(12041416,{rough:.35,metal:.6}),l=Dt(t,{rough:.35}),c=null;if(s==="station"){let h=O(new Fe(14,.45,.45),a);n.add(h);for(let p of[-1,1]){let v=new Et;v.position.x=p*6.2;for(let g of[-1,1])for(let y of[-.7,.7]){let _=Tc(1.2,5.2);_.position.set(y,0,g*3),v.add(_)}n.add(v),i.push(v);let m=O(new Fe(.1,1.6,2.6),Dt(16777215,{rough:.8}));m.position.set(p*3,-1.1,0),n.add(m)}let u=new Pt(.55,.55,1,16),d=[[0,0,0,4.2,"z",o],[0,0,2.6,2.2,"z",l],[0,0,-2.4,2.4,"z",o],[1.3,0,.6,2.2,"x",o],[-1.3,0,-.4,2,"x",o]];for(let[p,v,m,g,y,_]of d){let M=O(u,_);M.scale.y=g,M.position.set(p,v-.8,m),y==="z"?M.rotation.x=Math.PI/2:M.rotation.z=Math.PI/2,n.add(M)}let f=O(new xe(.5,14,10,0,Math.PI*2,0,Math.PI/2),new Nt({color:10477823,emissive:5814527,emissiveIntensity:.6,roughness:.1,metalness:.3}));f.position.set(0,-1.4,0),f.rotation.x=Math.PI,n.add(f);for(let[p,v]of[[-7,16724804],[7,4521847]]){let m=Yu(v);m.position.set(p,.3,0),n.add(m),r.push(m)}}else if(s==="telescope"){let h=O(new Pt(.95,.95,4.6,24),Dt(14278118,{rough:.25,metal:.85}));h.rotation.x=Math.PI/2,n.add(h);let u=O(new Pt(1,1,1.4,24),new Nt({map:nm(),roughness:.35,metalness:.75}));u.rotation.x=Math.PI/2,u.position.z=-2.9,n.add(u);let d=O(new Pt(1,1,.08,24),l);d.geometry.translate(0,0,1),d.position.set(0,0,2.3),d.rotation.x=Math.PI/2-1.1,n.add(d);let f=O(new Cn(.88,24),new Rn({color:592664}));f.position.z=2.31,n.add(f);for(let v of[-1,1]){let m=Tc(3.6,1.3);m.position.set(v*2.9,0,-.6),n.add(m),i.push(m);let g=O(new Pt(.05,.05,1.2,6),a);g.rotation.z=Math.PI/2,g.position.set(v*1.2,0,-.6),n.add(g)}let p=Yu(16724804);p.position.set(0,1.05,-2),n.add(p),r.push(p)}else{let h=TM(2,2,2);n.add(h);let u=O(ne(2.15,.25,2.15,.08,2),l);u.position.y=1.08,n.add(u);let d=O(ne(1.7,1.5,.12,.1,2),o);if(d.position.set(0,0,1.02),n.add(d),AM(n,1.1,.05,1),s==="camera"){let v=O(new Pt(.55,.65,.9,20),Dt(2763320,{rough:.4,metal:.5}));v.position.y=-1.4,n.add(v),c=O(new xe(.48,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new Nt({color:7327999,emissive:2789375,emissiveIntensity:.8,roughness:.05,metalness:.4})),c.position.y=-1.82,n.add(c);for(let m of[-1,1]){let g=Tc(3.4,1.6);g.position.set(m*3,.2,0),n.add(g),i.push(g)}}else{let v=Tc(5.6,1.8);v.position.set(-4,.3,0),n.add(v),i.push(v);let m=O(new xe(.8,18,8,0,Math.PI*2,0,1),Dt(16777215,{rough:.5}));m.material.side=Oe,m.position.set(1.3,-.9,0),m.rotation.z=-2.3,n.add(m)}let f=O(new Pt(.04,.04,1.2,6),a);f.position.set(.6,1.7,-.4),n.add(f);let p=Yu(16724804);p.position.set(.6,2.35,-.4),n.add(p),r.push(p)}return e.traverse(h=>{h.isMesh&&(h.castShadow=!1)}),e.userData={spin:n,panels:i,blinks:r,lens:c,kind:s,seed:Math.random()*10},Dn(e),e}function Rc(s,t){let e=s.userData;e.panels.forEach((n,i)=>{n.rotation.x=Math.sin(t*.4+e.seed+i)*.25}),e.blinks.forEach((n,i)=>{let r=(t+e.seed+i*.5)%1.4<.18;n.visible=r}),e.kind!=="station"&&(e.spin.rotation.z=Math.sin(t*.7+e.seed)*.12),e.lens&&(e.lens.material.emissiveIntensity=.6+Math.sin(t*4)*.3)}var RM=398600.4418,$u=6378.137,CM=.00108263,ks=Math.PI/180,wi=[{id:25544,name:"Space Station",emoji:"\u{1F9D1}\u200D\u{1F680}",kind:"station",color:16765503,fact:"Astronauts live inside it!",tle:["1 25544U 98067A   26337.58623248  .00006631  00000+0  12531-3 0  9999","2 25544  51.6308 181.7467 0007407  91.4631 268.7206 15.49700788598014"]},{id:40115,name:"WorldView-3",emoji:"\u{1F4F8}",kind:"camera",color:16736168,fact:"A camera satellite, like the ones that took the pictures of our train tracks!",tle:["1 40115U 14048A   26337.55169951  .00000545  00000+0  70313-4 0  9991","2 40115  97.8606  49.9398 0001697  84.9169 275.2239 14.84941900667044"]},{id:20580,name:"Hubble Telescope",emoji:"\u{1F52D}",kind:"telescope",color:10147839,fact:"It takes pictures of faraway stars!",tle:["1 20580U 90037B   26337.23081484  .00005512  00000+0  16335-3 0  9998","2 20580  28.4752   3.7080 0001959 218.0980 141.9478 15.32486539814514"]},{id:49260,name:"Landsat 9",emoji:"\u{1F333}",kind:"camera",color:8314986,fact:"It takes pictures of forests and farms!",tle:["1 49260U 21088A   26337.46747871  .00000250  00000+0  65512-4 0  9994","2 49260  98.2109  45.4229 0001073  96.7656 263.3665 14.57104522275655"]},{id:43013,name:"NOAA-20",emoji:"\u26C5",kind:"weather",color:9097471,fact:"It watches clouds, rain and snow!",tle:["1 43013U 17073A   26337.58978000  .00000046  00000+0  42614-4 0  9997","2 43013  98.7373 275.5924 0001696 109.3368 250.7992 14.19552601468507"]},{id:48274,name:"Tiangong Station",emoji:"\u{1F3E0}",kind:"station",color:16747100,fact:"Another space house for astronauts!",tle:["1 48274U 21035A   26336.16761173  .00014622  00000+0  17984-3 0  9994","2 48274  41.4710  21.1219 0008952 336.0403  24.0018 15.59913831319400"]},{id:40697,name:"Sentinel-2A",emoji:"\u{1F5FA}\uFE0F",kind:"camera",color:12618751,fact:"It makes colorful maps of the whole world!",tle:["1 40697U 15028A   26337.58517751  .00000307  00000+0  13369-3 0  9996","2 40697  98.5652  49.9492 0001243  92.5867 267.5458 14.30822347597953"]}];function Cc(s,t){let e=+s.slice(18,20),n=parseFloat(s.slice(20,32)),i=e<57?2e3+e:1900+e,r=Date.UTC(i,0,1)+(n-1)*864e5,o=parseFloat(s.slice(33,43));return{epoch:r,i:parseFloat(t.slice(8,16))*ks,raan:parseFloat(t.slice(17,25))*ks,e:parseFloat("0."+t.slice(26,33).trim()),argp:parseFloat(t.slice(34,42))*ks,M:parseFloat(t.slice(43,51))*ks,n:parseFloat(t.slice(52,63)),ndot2:isFinite(o)?o:0}}function PM(s){return(280.46061837+360.98564736629*(s/864e5+24405875e-1-2451545))%360*ks}function jo(s,t,e={}){let n=(t-s.epoch)/864e5,i=s.n+2*s.ndot2*n,r=i*2*Math.PI/86400,o=Math.cbrt(RM/(r*r)),a=s.e,l=o*(1-a*a),c=1.5*CM*($u/l)*($u/l)*r,h=n*86400,u=s.raan-c*Math.cos(s.i)*h,d=s.argp+.5*c*(5*Math.cos(s.i)**2-1)*h,f=s.n*n+s.ndot2*n*n,p=(s.M+f*2*Math.PI)%(2*Math.PI),v=p;for(let k=0;k<8;k++)v-=(v-a*Math.sin(v)-p)/(1-a*Math.cos(v));let m=2*Math.atan2(Math.sqrt(1+a)*Math.sin(v/2),Math.sqrt(1-a)*Math.cos(v/2)),g=o*(1-a*Math.cos(v)),y=d+m,_=Math.cos(u),M=Math.sin(u),E=Math.cos(s.i),S=Math.sin(s.i),x=Math.cos(y),b=Math.sin(y),R=g*(_*x-M*b*E),A=g*(M*x+_*b*E),I=g*(b*S),N=PM(t),B=R*Math.cos(N)+A*Math.sin(N),P=-R*Math.sin(N)+A*Math.cos(N);return e.lat=Math.atan2(I,Math.hypot(B,P))/ks,e.lon=Math.atan2(P,B)/ks,e.alt=g-$u,e.period=1440/i,e}var im="bunnyExpress.tle";async function sm(){for(let e of wi)e.el=e.el||Cc(e.tle[0],e.tle[1]);let s={};try{s=JSON.parse(localStorage.getItem(im))||{}}catch{}for(let e of wi)s[e.id]&&(e.el=Cc(s[e.id][0],s[e.id][1]));if(s.at&&Date.now()-s.at<12*36e5)return!0;let t=await Promise.all(wi.map(async e=>{try{let n=new AbortController;setTimeout(()=>n.abort(),8e3);let i=await fetch(`https://tle.ivanstanojevic.me/api/tle/${e.id}`,{signal:n.signal});if(!i.ok)return!1;let r=await i.json();return!r.line1||!r.line2?!1:(e.el=Cc(r.line1,r.line2),s[e.id]=[r.line1,r.line2],!0)}catch{return!1}}));if(t.some(Boolean)){s.at=Date.now();try{localStorage.setItem(im,JSON.stringify(s))}catch{}}return t.some(Boolean)}for(let s of wi)s.el=Cc(s.tle[0],s.tle[1]);function rm(s,t,e){if(s>66)return"the North Pole";if(s<-62)return"Antarctica";let n=e?e(s,t):null,i=()=>s>7&&s<18.5&&t>-92.5&&t<-77?"Central America":s>12&&t>-170&&t<-52?"North America":s<=12&&s>-57&&t>-82&&t<-34?"South America":s>35&&t>-25&&t<45?"Europe":s>-36&&s<=37&&t>-18&&t<52?"Africa":s<-10&&s>-45&&t>112&&t<155?"Australia":s>-10&&t>=45?"Asia":null,r=()=>s<-50?"the Southern Ocean":s>18&&s<31&&t>-98&&t<-80?"the Gulf of Mexico":s>9&&s<22&&t>=-90&&t<-60&&!(s<15&&t<-84)?"the Caribbean Sea":s>50&&t>-95&&t<-75?"Hudson Bay":t>-70&&t<20&&s>-50?"the Atlantic Ocean":t>=20&&t<120&&s<25?"the Indian Ocean":s>0&&t>=20&&t<45&&s<45?"the Mediterranean Sea":"the Pacific Ocean";if(n===!0)return r();let o=i();return n===!1?o||"an island":o||r()}var Jo={rocks:{emoji:"\u{1FAA8}",say:"Rocks",hard:!0},log:{emoji:"\u{1FAB5}",say:"A log",hard:!0},hay:{emoji:"\u{1F33E}",say:"Hay bales",hard:!0},cones:{emoji:"\u{1F6A7}",say:"Cones",hard:!0},crates:{emoji:"\u{1F4E6}",say:"Boxes",hard:!0},mud:{emoji:"\u{1F4A9}",say:"Mud",hard:!1}},Pc={cow:"\u{1F404}",sheep:"\u{1F411}",turtle:"\u{1F422}",crab:"\u{1F980}",camel:"\u{1F42A}",goat:"\u{1F410}",horse:"\u{1F434}",deer:"\u{1F98C}",tortoise:"\u{1F422}",reindeer:"\u{1F98C}",gator:"\u{1F40A}",flamingo:"\u{1F9A9}"};function om(s,t=1){let e=new Et,n=Se(t*13+5);if(s==="rocks"){let i=Dt(10130828,{rough:.9,flat:!0}),r=Dt(8222573,{rough:.9,flat:!0});for(let o=0;o<5;o++){let a=.9+n()*.9,l=O(new bs(a,0),o%2?i:r);l.position.set((n()-.5)*3.2,a*.6,(n()-.5)*2),l.rotation.set(n()*3,n()*3,n()*3),e.add(l)}}else if(s==="log"){let i=Dt(9067059,{rough:.85}),r=Dt(15122570,{rough:.7}),o=O(new Pt(.85,.85,4.6,14),i);o.rotation.z=Math.PI/2,o.position.y=.85,e.add(o);for(let l of[-1,1]){let c=O(new Pt(.78,.78,.06,14),r);c.rotation.z=Math.PI/2,c.position.set(l*2.31,.85,0),e.add(c)}let a=O(new xe(.5,8,6),Dt(5226314));a.scale.set(1,.5,1.2),a.position.set(.8,1.7,.2),e.add(a)}else if(s==="hay"){let i=new Nt({map:IM(),roughness:1});for(let[r,o]of[[-1.2,.8],[1.2,.8],[0,2.35]]){let a=O(new Pt(.95,.95,1.6,16),i);a.rotation.x=Math.PI/2,a.position.set(r,o,0),e.add(a)}}else if(s==="cones"){let i=Dt(16738842,{rough:.5}),r=Dt(16777215,{rough:.5});for(let a=0;a<3;a++){let l=(a-1)*1.6,c=O(new Ie(.55,1.8,14),i);c.position.set(l,.95,0);let h=O(new Pt(.33,.4,.3,14),r);h.position.set(l,1.05,0);let u=O(new Fe(1.2,.15,1.2),i);u.position.set(l,.08,0),e.add(c,h,u)}let o=O(new Fe(4.4,.4,.15),new Nt({map:LM(),roughness:.5}));o.position.set(0,1.5,.45),e.add(o)}else if(s==="crates"){let i=new Nt({map:DM(),roughness:.8});for(let[r,o,a,l]of[[-1.1,.8,0,1.6],[1,.75,.2,1.5],[-.1,2.3,.05,1.4]]){let c=O(new Fe(l,l,l),i);c.position.set(r,o,a),c.rotation.y=(n()-.5)*.4,e.add(c)}}else if(s==="mud"){let i=new Nt({color:7031338,roughness:.15,metalness:0}),r=O(new Cn(2.6,24),i,{cast:!1,receive:!0});r.rotation.x=-Math.PI/2,r.scale.set(1,1.3,1),r.position.y=.32,e.add(r);for(let o=0;o<4;o++){let a=O(new xe(.3+n()*.2,8,6),i,{cast:!1});a.scale.y=.35,a.position.set((n()-.5)*3,.35,(n()-.5)*3.5),e.add(a)}}return Dn(e),e}function IM(){let s=ie(64,64),t=s.getContext("2d");t.fillStyle="#e8c35a",t.fillRect(0,0,64,64);for(let e=0;e<120;e++){t.strokeStyle=Math.random()<.5?"#c99a32":"#f7dc84",t.beginPath();let n=Math.random()*64,i=Math.random()*64;t.moveTo(n,i),t.lineTo(n+8,i+(Math.random()-.5)*3),t.stroke()}return ae(s)}function LM(){let s=ie(128,16),t=s.getContext("2d");for(let e=0;e<8;e++)t.fillStyle=e%2?"#ffffff":"#ff3b3b",t.beginPath(),t.moveTo(e*16,0),t.lineTo(e*16+16,0),t.lineTo(e*16+8,16),t.lineTo(e*16-8,16),t.fill();return ae(s)}function DM(){let s=ie(64,64),t=s.getContext("2d");return t.fillStyle="#c98b4a",t.fillRect(0,0,64,64),t.strokeStyle="#8a5526",t.lineWidth=6,t.strokeRect(3,3,58,58),t.beginPath(),t.moveTo(3,3),t.lineTo(61,61),t.stroke(),ae(s)}function am(){let s=new Et,t=Dt(16185074,{rough:.35}),e=Dt(16731486,{rough:.35}),n=Dt(2764090,{rough:.5,metal:.4}),i=Dt(13059631,{rough:.6,metal:.3}),r=O(new Pt(22,24,3,24),Dt(12170926,{rough:.9}),{receive:!0});r.position.y=1.5,s.add(r);let o=new Et;o.position.set(13,3,0);for(let[y,_]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]]){let M=O(new Fe(.6,66,.6),i);M.position.set(y,33,_),o.add(M)}for(let y=4;y<66;y+=5)for(let[_,M,E,S]of[[5.6,.4,0,-2.5],[5.6,.4,0,2.5],[.4,5.6,-2.5,0],[.4,5.6,2.5,0]]){let x=O(new Fe(_,.4,M),i);x.position.set(E,y,S),o.add(x)}for(let y of[20,40,55]){let _=O(new Fe(8,.8,1.6),i);_.position.set(-6,y,0),o.add(_)}let a=O(new Ie(.4,6,6),i);a.position.y=69,o.add(a),s.add(o);let l=new Et;l.position.y=3;let c=O(new Pt(3.4,3.4,44,24),t);c.position.y=26,l.add(c);for(let y of[12,36]){let _=O(new Pt(3.45,3.45,2,24),n);_.position.y=y,l.add(_)}let h=O(new Ie(3.4,11,24),e);h.position.y=53.5,l.add(h);for(let y=0;y<4;y++){let _=y/4*Math.PI*2+Math.PI/4,M=O(new Fe(.6,9,4.5),e);M.position.set(Math.cos(_)*4.2,7,Math.sin(_)*4.2),M.rotation.y=-_,l.add(M);let E=O(new Pt(1.2,1.2,22,14),t);E.position.set(Math.cos(_+Math.PI/4)*4.6,13,Math.sin(_+Math.PI/4)*4.6),l.add(E);let S=O(new Ie(1.2,3.5,14),t);S.position.set(Math.cos(_+Math.PI/4)*4.6,25.7,Math.sin(_+Math.PI/4)*4.6),l.add(S)}let u=O(new Cn(1.5,20),new Nt({color:10477823,emissive:3842303,emissiveIntensity:.6,roughness:.1}));u.position.set(0,44,3.45),l.add(u);let d=O(new Qe(4,2.6),new Nt({map:NM(),roughness:.6,side:Oe}));d.position.set(0,28,3.42),l.add(d);let f=new Et,p=new Rn({color:16765803,transparent:!0,opacity:.9,blending:Ze,depthWrite:!1}),v=new qt(new Ie(3,16,16),p);v.rotation.x=Math.PI,v.position.y=-8;let m=new qt(new Ie(1.8,10,16),new Rn({color:16777215,transparent:!0,opacity:.95,blending:Ze,depthWrite:!1}));m.rotation.x=Math.PI,m.position.y=-5,f.add(v,m),f.visible=!1,l.add(f);let g=new Ts(16756832,0,400,1.2);return g.position.y=-6,l.add(g),s.add(l),s.userData={rocket:l,flame:f,light:g,tower:o},Dn(s,[l,f]),s}function NM(){let s=ie(64,40),t=s.getContext("2d");for(let e=0;e<7;e++)t.fillStyle=e%2?"#ffffff":"#d8303f",t.fillRect(0,e*40/7,64,40/7+1);return t.fillStyle="#28408f",t.fillRect(0,0,28,22),ae(s)}var et=s=>document.getElementById(s);function ai(s){document.querySelectorAll(".screen").forEach(t=>{t.id===s?t.classList.add("on"):(!(s==="pause"||s==="results")||t.id!=="hud")&&t.classList.remove("on")})}function Wi(s){et(s).classList.remove("on")}var Ic=class{constructor(){this.items=[],this.i=0,this.active=!1,this.custom=null,Un.on(t=>{if(this.active&&!(this.custom&&this.custom(t)===!0))if(t==="ok"){let e=this.items[this.i];e&&(it.click(),e.click())}else t==="back"?this.onBack&&this.onBack():["up","down","left","right"].includes(t)&&this.move(t)})}set(t,e=0,{custom:n=null,onBack:i=null}={}){this.items=t.filter(Boolean),this.custom=n,this.onBack=i,this.active=!0,this.focus(rn(e,0,this.items.length-1))}off(){this.active=!1,this.items.forEach(t=>t.classList.remove("focus"))}focus(t){this.items.forEach(n=>n.classList.remove("focus")),this.i=t;let e=this.items[t];e&&Un.lastDevice!=="touch"&&e.classList.add("focus"),e&&e.scrollIntoView&&e.closest(".shop")&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}move(t){let e=this.items[this.i];if(!e)return;let n=e.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2,o=-1,a=1e9;this.items.forEach((l,c)=>{if(c===this.i)return;let h=l.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2,f=u-i,p=d-r;if(!(t==="left"?f<-4:t==="right"?f>4:t==="up"?p<-4:p>4))return;let m=Math.abs(t==="left"||t==="right"?f:p),g=Math.abs(t==="left"||t==="right"?p:f),y=m+g*2.2;y<a&&(a=y,o=c)}),o>=0&&(it.move(),Un.lastDevice=Un.lastDevice==="touch"?"keys":Un.lastDevice,this.focus(o))}},Lc=class{constructor(){this.toastT=0;for(let[i,r]of[["btnUp","up"],["btnDown","down"],["btnToot","ok"],["btnTurbo","turbo"],["btnCam","camera"],["btnPause","back"],["jl","left"],["jr","right"]])Un.bind(et(i),r);this.sc=et("scout").getContext("2d");let t=null,e=0,n=et("hud");window.addEventListener("pointerdown",i=>{!n.classList.contains("on")||i.target.closest("button,.lever,.jarrow,.panel")||(t=i.clientX,e=i.clientY)}),window.addEventListener("pointerup",i=>{if(t===null)return;let r=i.clientX-t,o=i.clientY-e;t=null,Math.abs(r)>30&&Math.abs(r)>Math.abs(o)&&Un.emit(r<0?"left":"right")})}startLevel(t){this.g=t,document.body.classList.toggle("little",t.little);let e=et("goal");e.innerHTML="";for(let n=0;n<t.goal;n++)e.appendChild(document.createElement("i"));this.setCarrots(0,0),this.setThrottle(t.little?1:2),this.turbo(!1),this.lastPrompt=null,this.setHearts(t.hearts,t.maxHearts),et("hearts").style.display=t.little?"none":"",this.setLane(t.lane),et("btnToot").innerHTML=t.little?"\u{1F430}<span>JUMP!</span>":"\u{1F4EF}<span>TOOT!</span>",this.buildScout(t),et("nextStop").classList.remove("on"),t.mission&&this.mission(t.mission)}mission(t){let e=et("nextStop");if(!t){e.classList.remove("on");return}let n=t.kind==="turtle"?"\u{1F422}":"\u{1F430}",i=t.type==="baby"?"\u{1F37C}"+n:n.repeat(Math.min(4,t.members.length)),r=l=>l.place.name.replace(/^the /,""),o=l=>`<span class="dot" style="background:${Ns(l.color)}">${l.place.icon}</span>`,a;t.done?a='<span class="mk">\u2B50</span><span class="mt">Mission complete!</span>':t.boarded<t.members.length?a=`<span class="mk">${t.type==="rescue"?"\u{1F198}":""}${i}</span><span class="mt">Pick up at</span>${o(t.from)}<span class="ar">\u279C</span>${o(t.dest)}`:a=`<span class="mk">${i}</span><span class="mt">Going to</span>${o(t.dest)}<b>${r(t.dest)}</b>`,e.innerHTML=a,e.classList.add("on"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}delivered(t,e,n){let i=et("goal").children[t-1];i&&(i.className="got",i.textContent=n==="turtle"?"\u{1F422}":"\u{1F430}")}setCarrots(t,e){if(et("carrotN").textContent=t,e){let n=et("carrotPlus");n.textContent=(e>0?"+":"")+e,n.className="",n.offsetWidth,n.className="show"+(e<0?" minus":"")}}setThrottle(t){document.querySelectorAll("#notches div").forEach(e=>e.classList.toggle("on",+e.dataset.n===t))}setHearts(t,e,n){let i=et("hearts"),r="";for(let o=0;o<e;o++)r+=`<span class="${o<t?"on":"off"}${n&&o===t-1?" pop":""}">${o<t?"\u2764\uFE0F":"\u{1F90D}"}</span>`;i.innerHTML=r,i.classList.remove("hurt"),i.offsetWidth,n||i.classList.add("hurt")}setLane(t){[...et("lanes").children].forEach((n,i)=>n.classList.toggle("on",i===t))}countdown(t){let e=et("countdown");e.textContent=t,e.className="countdown",e.offsetWidth,e.className="countdown on"}scoutSnap(){this.snapT=.35,(!this.g||!this.g.little)&&it.tone(1760,{type:"sine",peak:.025,rel:.05})}turbo(t){et("speedlines").classList.toggle("on",t)}toast(t,e=""){let n=et("toast");n.textContent=`${e} ${t}`,n.classList.add("on"),this.toastT=2.6}combo(t){let e=et("combo");e.textContent=`x${t}`,e.className="combo",e.offsetWidth,e.className="combo on"+(t>=10?" party":t>=6?" hot":"")}hint(t){this.hintKind=t}prompt(t){if(t===this.lastPrompt)return;this.lastPrompt=t;let e=et("prompt"),n=document.body.classList.contains("tv"),i={station:["\u2B05\uFE0F","Left track for the station!"],left:["\u2B05\uFE0F","Go LEFT!"],right:["\u27A1\uFE0F","Go RIGHT!"],toot:["\u{1F4EF}","TOOT TOOT!"],jump:["\u2B06\uFE0F",n?"Press A to JUMP!":"Tap JUMP!"],steer:["\u2194\uFE0F",n?"Press \u25C0 \u25B6 to change tracks!":"Swipe or tap \u2B05 \u27A1 to change tracks!"],go:["\u{1F7E2}","Press \u25B2 to GO!"],cheese:["\u{1F4F8}","Say cheese! TOOT!"]};if(!t){e.classList.remove("on");return}let r=document.body.classList.contains("tv"),[o,a]=i[t];this.g&&this.g.little&&(a={toot:"Press the horn!",go:"Here we go!",station:"Station!",jump:n?"Press A to JUMP!":"Tap JUMP!",left:"Go left!",right:"Go right!",steer:"Left and right!",cheese:"Say cheese!"}[t]),!r&&t==="toot"&&(a="Tap TOOT!"),!r&&t==="cheese"&&!(this.g&&this.g.little)&&(a="Say cheese! Tap TOOT!"),e.innerHTML=`<span class="ic">${o}</span>${a}`,e.classList.add("on")}buildScout(t){let e=t.world,n=e.inner,i=t.main,r=2,o=16,a=2,l=o*2*r,c=Math.ceil(i.L/a),h=document.createElement("canvas");h.width=l,h.height=c;let u=h.getContext("2d"),d=null;try{d=e.innerCanvas.getContext("2d").getImageData(0,0,e.innerCanvas.width,e.innerCanvas.height)}catch{}let f=u.createImageData(l,c),p={},v=e.innerCanvas.width,m=e.innerCanvas.height;for(let g=0;g<c;g++){i.at(g*a,p);for(let y=0;y<l;y++){let _=o-(y+.5)/r,M=p.x+p.tz*_,E=p.z-p.tx*_,S=90,x=130,b=80;if(d){let A=Math.floor((M-n.minX)/n.size*v),I=Math.floor((E-n.minZ)/n.size*m);if(A>=0&&I>=0&&A<v&&I<m){let N=(I*v+A)*4;S=d.data[N],x=d.data[N+1],b=d.data[N+2]}}let R=((c-1-g)*l+y)*4;f.data[R]=S,f.data[R+1]=x,f.data[R+2]=b,f.data[R+3]=255}}u.putImageData(f,0,0);for(let g of[0,1,2]){let y=(o-(1-g)*Mn)*r;u.fillStyle="rgba(120,90,60,0.85)",u.fillRect(y-4,0,8,c),u.fillStyle="rgba(230,230,240,0.95)",u.fillRect(y-3,0,1,c),u.fillRect(y+2,0,1,c)}this.scout={strip:h,rows:c,STEP:a,PXM:r,HALF:o,w:l}}drawScout(t){let e=this.sc,n=e.canvas.width,i=e.canvas.height,r=this.scout;if(!r)return;let o=320,a=30,l=o+a,c=i/l,h=n/r.w,u=t.cur.s-a;e.save(),e.fillStyle="#123",e.fillRect(0,0,n,i);let d=t.main.L,f=(N,B,P)=>{let k=r.rows-(N+B)/r.STEP;e.drawImage(r.strip,0,Math.max(0,k),r.w,B/r.STEP,0,P,n,B*c)},p=(u%d+d)%d,v=l,m=i;for(;v>0;){let N=Math.min(v,d-p);m-=N*c,f(p,N,m),v-=N,p=0}let g=N=>i-((N-u)%d+d)%d*c,y=N=>(r.HALF-N)*r.PXM*h;e.fillStyle="#ff9a1f";let _=t.carrotField,M=t.locoFwd.x,E=t.locoFwd.z;for(let N of _.items){if(!N.on)continue;let B=N.x-t.locoPos.x,P=N.z-t.locoPos.z,k=B*M+P*E;if(k<-20||k>o)continue;let W=B*E-P*M;Math.abs(W)>12||(e.beginPath(),e.arc(y(W+t.latCur),i-(k+a+7-t.offsets[0])*c,2.6,0,7),e.fill())}e.textAlign="center",e.textBaseline="middle";for(let N of t.stations){if(t.aheadMain(N.stopS)>o)continue;let P=g(N.stopS),k=t.hasBusiness(N);e.fillStyle=Ns(N.color),e.globalAlpha=k?.9:.5,e.fillRect(0,P-14,y(Mn)-10,28),e.globalAlpha=1,e.font="20px sans-serif",e.fillText("\u{1F689}",14,P)}let S=t.t;for(let N of t.rows){let B=t.aheadMain(N.s);if(!(B>o||!N.seen))for(let P of N.items){if(P.state!=="on")continue;let k=y(P.lat),W=g(N.s);P.lane===t.lane&&B<200&&!N.passed&&(e.fillStyle=`rgba(255,60,80,${.45+Math.sin(S*10)*.25})`,e.beginPath(),e.arc(k,W,17,0,7),e.fill()),e.font="22px sans-serif",e.fillText(P.animal?Pc[P.kind]||"\u2757":Jo[P.kind].emoji,k,W)}}let x=t.satEvent;x&&(x.phase==="open"||x.phase==="coming")&&t.aheadMain(x.s)<o&&(e.fillStyle=`rgba(150,230,255,${.35+Math.sin(S*5)*.15})`,e.beginPath(),e.arc(n/2,g(x.s),28,0,7),e.fill());let b=i-a*c,R=y(t.latCur);e.fillStyle="#ff3d8f",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(R,b-14),e.lineTo(R-9,b+8),e.lineTo(R+9,b+8),e.closePath(),e.fill(),e.stroke();let A=S*.33%1*i,I=e.createLinearGradient(0,A-30,0,A);I.addColorStop(0,"rgba(120,230,255,0)"),I.addColorStop(1,"rgba(120,230,255,0.35)"),e.fillStyle=I,e.fillRect(0,A-30,n,30),this.snapT>0&&(e.fillStyle=`rgba(255,255,255,${this.snapT*1.6})`,e.fillRect(0,0,n,i)),e.restore()}update(t,e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&et("toast").classList.remove("on"));let n=et("powerArc");n.style.strokeDashoffset=String(119.4*(1-t.power)),et("powerRing").classList.toggle("ready",t.power>=1),et("btnTurbo").classList.toggle("ready",t.power>=1&&t.turboT<=0);let i=null;t.state==="play"&&(t.cheesePrompt?i="cheese":t.jumpPrompt?i="jump":t.dodgePrompt?i=t.dodgePrompt:t.stopPrompt?i=t.stopPrompt:t.tootPrompt?i="toot":this.hintKind==="steer"||this.hintKind==="jump"?i=this.hintKind:t.dwell&&t.dwell.phase==="ready"&&!t.little&&(i="go")),this.prompt(i),et("btnToot").classList.toggle("call",i==="toot"||i==="cheese"||i==="jump"),et("jl").classList.toggle("call",i==="left"||i==="station"),et("jr").classList.toggle("call",i==="right"),et("junction").classList.toggle("on",!t.little&&(t.state==="play"||t.state==="intro")),this.snapT>0&&(this.snapT-=e),this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=1/20,this.drawScout(t))}};var lm="bunnyExpress.photos",UM=30;function cm(){try{return JSON.parse(localStorage.getItem(lm))||[]}catch{return[]}}function hm(s){let t=cm();for(t.unshift(s),t=t.slice(0,UM);t.length;)try{return localStorage.setItem(lm,JSON.stringify(t)),!0}catch{t.pop()}return!1}var Dc=class{constructor(t){this.app=t}open(t,e){this.app.mode="album",ai("album");let n=et("albumGrid"),i=cm().filter(a=>a.who===t.id);et("albumCount").textContent=i.length?`${i.length} photo${i.length>1?"s":""} from space`:"",n.innerHTML="",i.length||(n.innerHTML=`<div class="album-empty"><div>\u{1F6F0}\uFE0F</div>No space photos yet!<br><small>In a level, watch for the satellite's glowing light on the track. Drive into it and TOOT to say cheese!</small></div>`);let r=i.map((a,l)=>{let c=document.createElement("button");c.className="snap",c.style.setProperty("--tilt",`${l*37%9-4}deg`);let h=new Date(a.at);return c.innerHTML=`<img src="${a.data}" alt=""><span>${a.flag||""} ${a.name||""}<small>\u{1F6F0}\uFE0F ${a.sat||""} \xB7 ${h.toLocaleDateString()}</small></span>`,c.onclick=()=>{let u=!c.classList.contains("big");n.querySelectorAll(".snap.big").forEach(d=>d.classList.remove("big")),c.classList.toggle("big",u),it.pop(),u&&le(`${t.name}'s train in ${a.name}, from space!`)},n.appendChild(c),c}),o=()=>{Wi("album"),e()};et("albumBack").onclick=o,this.app.nav.set([...r,et("albumBack")],0,{onBack:()=>{let a=n.querySelector(".snap.big");a?a.classList.remove("big"):o()}}),it.whoosh()}};var Ko=16,FM=170,um=wi.filter(s=>s.kind==="camera"),Nc=class{constructor(t){this.g=t;let e=t.scene;this.pick=um[(t.level.loop.seed||0)%um.length],this.obj=Ac("camera",this.pick.color),this.obj.scale.setScalar(5),this.obj.visible=!1,e.add(this.obj),this.phase="idle",this.t=0,this.next=t.little?16:26,this.center=new L,this.from=new L,this.to=new L,this.taken=0,this.beamMat=new Le({uniforms:{uT:{value:0},uOp:{value:0},uCol:{value:new Rt(12578815)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float a = uOp * (0.10 + 0.32 * pow(1.0 - vUv.y, 1.5)) * (0.7 + 0.3 * sin(vUv.y * 40.0 + uT * 7.0));
          a *= 0.6 + 0.4 * sin(vUv.x * 6.2832 * 6.0 - uT * 2.0) * 0.5 + 0.2;
          gl_FragColor = vec4(uCol, a);
        }`,transparent:!0,depthWrite:!1,side:Oe,blending:Ze,fog:!1});let n=new Pt(1.4,Ko,1,40,1,!0);if(n.translate(0,-.5,0),this.beam=new qt(n,this.beamMat),this.beam.visible=!1,this.beam.frustumCulled=!1,e.add(this.beam),this.spotMat=new Le({uniforms:{uT:{value:0},uOp:{value:0},uIn:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform float uIn; varying vec2 vUv;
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
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),this.spot=new qt(new Qe(2*Ko+4,2*Ko+4).rotateX(-Math.PI/2),this.spotMat),this.spot.visible=!1,this.spot.renderOrder=2,e.add(this.spot),this.skySats=[],t.world.T.night)for(let i=0;i<4;i++){let r=new An(new wn({map:Hn(),color:16774877,transparent:!0,depthWrite:!1,fog:!1,blending:Ze}));r.scale.setScalar(55),e.add(r);let o=new L(Math.random()-.5,Math.random()*.3,Math.random()-.5).normalize(),a=new L().randomDirection().cross(o).normalize();this.skySats.push({sp:r,axis:o,start:a,speed:.025+Math.random()*.03,ph:Math.random()*6.28})}this.introSaid=!1}get open(){return this.phase==="open"}update(t){let e=this.g;this.t+=t,this.beamMat.uniforms.uT.value=this.t,this.spotMat.uniforms.uT.value=this.t,Rc(this.obj,this.t);for(let n of this.skySats){let i=n.ph+this.t*n.speed,r=n.start.clone().applyAxisAngle(n.axis,i);n.sp.visible=r.y>.05,n.sp.position.copy(e.locoPos).addScaledVector(r,5e3)}if(e.state==="intro"){let n=e.locoPos,i=e.locoFwd,r=new L(i.z,0,-i.x);this.obj.visible=!0,this.obj.scale.setScalar(6),this.obj.position.copy(n).addScaledVector(i,-48).addScaledVector(r,26),this.obj.position.y+=1150+Math.sin(this.t)*3,this.obj.rotation.set(-1.1,Math.atan2(i.x,i.z),0),this.introSaid||(this.introSaid=!0,e.hud.toast("Zooming down from space!","\u{1F6F0}\uFE0F"),it.satBeeps());return}if(this.introSaid===!0&&(this.introSaid="done",this.obj.visible=!1,this.obj.scale.setScalar(5),this.obj.rotation.set(0,0,0)),e.state!=="play"){e.cheesePrompt=!1;return}if(this.phase==="idle"){e.dwell||(this.next-=t),this.next<=0&&!e.dwell&&!e.cur.branch&&e.v>1&&this.begin();return}if(this.phase==="coming"){let n=wr(rn(this.t0/4.5,0,1));this.t0+=t,this.obj.position.lerpVectors(this.from,this.to,n),this.obj.position.y+=Math.sin(n*Math.PI)*120,this.face(),this.t0>4.5&&(this.phase="open",this.t0=0,this.inT=0,this.wasIn=!1,it.satBeeps(),this.beam.visible=this.spot.visible=!0);return}if(this.phase==="open"){this.t0+=t;let n=rn(this.t0/.8,0,1);this.beamMat.uniforms.uOp.value=n,this.spotMat.uniforms.uOp.value=n,this.obj.position.copy(this.to),this.obj.position.y+=Math.sin(this.t*1.3)*2,this.face(),this.placeBeam();let i=this.center,r=Math.hypot(e.midPos.x-i.x,e.midPos.z-i.z),o=Math.hypot(e.locoPos.x-i.x,e.locoPos.z-i.z),a=r<Ko+3||o<Ko-2;this.spotMat.uniforms.uIn.value=a?1:0,e.cheesePrompt=a,a?(this.wasIn=!0,this.inT+=t,e.little&&this.inT>.9&&this.snap()):this.wasIn?this.miss("Whoops, we zoomed past the light! It will come back soon."):this.t0>(e.little?70:50)&&this.miss("The satellite had to go. It will come back soon!");return}if(this.phase==="leaving"){this.t0+=t;let n=wr(rn(this.t0/4,0,1)),i=rn(1-this.t0/.6,0,1);this.beamMat.uniforms.uOp.value=i,this.spotMat.uniforms.uOp.value=i,i<=0&&(this.beam.visible=this.spot.visible=!1),this.obj.position.lerpVectors(this.to,this.away,n),this.face(),this.t0>4&&(this.obj.visible=!1,this.phase="idle")}}begin(){let t=this.g,e=t.main,n=t.cur.s+(t.little?150:200);for(let a=0;a<4;a++){let l=!1;for(let c of t.stations)Math.abs(e.wrap(c.stopS-n+e.L/2)-e.L/2)<55&&(n+=70,l=!0);for(let c of t.rows||[])Math.abs(e.wrap(c.s-n+e.L/2)-e.L/2)<50&&(n+=60,l=!0);if(!l)break}n=e.wrap(n),this.s=n;let i=e.at(n);this.center.set(i.x,i.y,i.z),this.to.set(i.x,i.y+FM,i.z);let r=Math.random()*Math.PI*2;this.from.set(i.x+Math.cos(r)*1100,i.y+520,i.z+Math.sin(r)*1100),this.away=new L(i.x-Math.cos(r)*1300,i.y+700,i.z-Math.sin(r)*1300),this.obj.position.copy(this.from),this.obj.visible=!0,this.phase="coming",this.t0=0;let o=this.pick.name==="WorldView-3"?"World View 3":this.pick.name;t.hud.toast(`${this.pick.name} is coming to take our picture!`,"\u{1F6F0}\uFE0F"),le(t.little?"A satellite is coming! Drive into the light!":`${o} is coming to take our picture! Drive into the light and toot!`),it.satBeeps()}face(){let t=this.g.cam.position,e=this.obj.position;this.obj.rotation.set(0,Math.atan2(t.x-e.x,t.z-e.z),0)}placeBeam(){let t=this.obj.position,e=this.center,n=t.y-1.8*5-(e.y+.3);this.beam.position.set(e.x,t.y-1.8*5,e.z),this.beam.scale.set(1,n,1),this.spot.position.set(e.x,e.y+.45,e.z)}miss(t){let e=this.g;e.cheesePrompt=!1,e.hud.toast(t,"\u{1F6F0}\uFE0F"),e.little||le(t),it.oops(),this.leave(e.little?18:24)}leave(t){this.phase="leaving",this.t0=0,this.next=t}toot(){return this.phase!=="open"||!this.g.cheesePrompt?!1:(this.snap(),!0)}snap(){let t=this.g;t.cheesePrompt=!1;let e=this.capture();it.shutter(),et("flash").classList.remove("on"),et("flash").offsetWidth,et("flash").classList.add("on"),this.taken++,t.addCarrots(10,"Say cheese!"),t.fx.confettiBurst(t.midPos.x,t.midPos.y+4,t.midPos.z,60,12),t.fx.sparkle(t.midPos.x,t.midPos.y+6,t.midPos.z,40,{r:.7,g:.95,b:1},16);for(let n of t.riders)n.obj&&n.obj.userData.rig&&(n.obj.userData.rig.mood="cheer");if(setTimeout(()=>{it.cheer(),le(t.little?"Click! Say cheese!":"Click! A picture from space! Great job!")},350),e){let n=t.level;et("polImg").src=e.big,et("polText").innerHTML=`\u{1F4F8} ${n.flag} ${n.name}<small>taken by \u{1F6F0}\uFE0F ${this.pick.name}</small>`;let i=et("polaroid");i.classList.remove("in"),i.offsetWidth,i.classList.add("in"),hm({who:t.prof.id,level:n.id,name:n.name,flag:n.flag,sat:this.pick.name,data:e.small,at:Date.now()})}this.leave(t.little?40:60)}capture(){let t=this.g,e=t.app.renderer,n=e.domElement,i=n.width,r=n.height,o=t.midPos,a=new qe(30,i/r,20,4e3);a.position.set(o.x,o.y+150,o.z),a.up.copy(t.locoFwd),a.lookAt(o.x,o.y,o.z);let l=[this.beam,this.spot,this.obj],c=l.map(f=>f.visible);l.forEach(f=>{f.visible=!1});let h=t.scene.fog,u=h&&h.density;h&&(h.density=u*.2);let d=null;try{e.render(t.scene,a);let f=Math.min(i,r)*.86,p=ie(560),v=p.getContext("2d");v.drawImage(n,(i-f)/2,(r-f)/2,f,f,0,0,560,560),OM(v,560,t,this.pick);let m=ie(320);m.getContext("2d").drawImage(p,0,0,320,320),d={big:p.toDataURL("image/jpeg",.88),small:m.toDataURL("image/jpeg",.8)}}catch{d=null}return h&&(h.density=u),l.forEach((f,p)=>{f.visible=c[p]}),d}dispose(){for(let t of[this.obj,this.beam,this.spot,...this.skySats.map(e=>e.sp)])t.parent&&t.parent.remove(t);this.g.cheesePrompt=!1}};function OM(s,t,e,n){let i=e.level,r=i.lat-e.midPos.z/111320,o=i.lon+e.midPos.x/(111320*Math.cos(i.lat*Math.PI/180));s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let a=18,l=46;for(let[d,f,p,v]of[[a,a,1,1],[t-a,a,-1,1],[a,t-a,1,-1],[t-a,t-a,-1,-1]])s.beginPath(),s.moveTo(d,f+v*l),s.lineTo(d,f),s.lineTo(d+p*l,f),s.stroke();let c=s.createLinearGradient(0,t-90,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=c,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.textBaseline="alphabetic",s.fillText(`\u{1F6F0}\uFE0F ${n.name}`,30,t-46),s.font="500 17px Fredoka, sans-serif";let h=r>=0?"N":"S",u=o>=0?"E":"W";s.fillText(`${Math.abs(r).toFixed(4)}\xB0${h}  ${Math.abs(o).toFixed(4)}\xB0${u}`,30,t-24),s.textAlign="right",s.fillText(new Date().toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),t-30,t-24),s.textAlign="left",s.fillStyle="#ff3b5c",s.beginPath(),s.arc(t-40,40,8,0,7),s.fill()}var BM={id:"home",name:"Home",icon:"\u{1F3E0}",home:!0},kM=[{id:"beach",name:"the Beach",icon:"\u{1F3D6}\uFE0F"},{id:"grandma",name:"Grandma's House",icon:"\u{1F475}"},{id:"playground",name:"the Playground",icon:"\u{1F6DD}"},{id:"farm",name:"the Farm",icon:"\u{1F69C}"},{id:"icecream",name:"the Ice Cream Shop",icon:"\u{1F366}"},{id:"zoo",name:"the Zoo",icon:"\u{1F9A9}"}];function fm(s,t){let e=kM.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return[BM,...e].slice(0,s)}function pm(s,t){return(t?["baby","trip","baby","trip"]:["trip","rescue","baby","trip","rescue","baby"]).slice(0,s)}function mm(s,t){let e=new Et,n=[],i=(r,o,a,l=0)=>(r.position.set(o,1.3,a),r.rotation.y=l,e.add(r),r);if(s.id==="home"){let r=O(new Pt(.15,.15,2.2,8),Dt(9067068)),o=O(ne(.9,.7,1.3,.2),Dt(16736143,{rough:.4}));o.position.y=1.2,r.add(o),r.position.y=1.1,i(new Et().add(r),11,-14);let a=O(ne(2.4,.08,1.6,.05),Dt(16765503,{rough:.9}),{cast:!1});i(a,12.6,8).position.y=.05}else if(s.id==="beach"){let r=O(new Pt(.1,.1,4.2,8),Dt(16777215));r.position.y=2.1;let o=O(new Ie(2.6,1.1,12,1,!0),dm(16731486,16777215));o.position.y=4.1;let a=new Et().add(r,o);i(a,12,-14).position.y=0;let l=O(new xe(.6,20,14),dm(4164863,16765503,6,!0));i(l,10.4,-11).position.y=1.9;let c=O(ne(1.6,1,1.6,.2),Dt(15914906,{rough:.95}));i(c,13.6,-10.5).position.y=1.8;let h=O(new Pt(4.2,4.6,.4,24),Dt(16113576,{rough:1}),{cast:!1});i(h,12,-12.5).position.y=1.1}else if(s.id==="grandma"){let r=bi({fur:Ke.grey,hat:"flower",size:1.15,seed:t+900});r.userData.rig.mood="wave",n.push(i(r,10.5,-12,-Math.PI/2));let o=O(new Pt(.7,.6,.35,18),Dt(14260814,{rough:.7})),a=O(ne(1.8,.2,1.8,.08),Dt(16777215));a.position.y=1.2,o.position.y=1.5;let l=O(new Pt(.12,.12,1.2,8),Dt(9067068));l.position.y=.6,i(new Et().add(a,o,l),12.8,-15)}else if(s.id==="playground"){let r=new Et,o=O(ne(1.4,.2,5,.08),Dt(16765503,{rough:.35}));o.position.set(0,1.6,0),o.rotation.x=-.55;let a=O(ne(1.8,3.2,1.8,.15),Dt(4164863,{rough:.5}));a.position.set(0,1.6,-2.6);let l=O(new Ie(1.5,1.2,4),Dt(16731486,{rough:.5}));l.position.set(0,3.8,-2.6),l.rotation.y=Math.PI/4,r.add(o,a,l),i(r,12.5,-12,Math.PI/2).position.y=1.3;let c=O(new $e(1.6,.14,8,20,Math.PI),Dt(10906623));c.position.y=1.6,i(new Et().add(c),12.5,-17)}else if(s.id==="farm"){let r=Pr("cow",t+50);r.scale.setScalar(.8),n.push(i(r,12.5,-13,-Math.PI/2));let o=O(new Pt(.9,.9,1.3,16),Dt(15254106,{rough:1}));o.rotation.z=Math.PI/2,i(o,10.6,-17.5).position.y=2.2}else if(s.id==="icecream"){let r=O(new Ie(.9,2.6,16),Dt(14260814,{rough:.7}));r.rotation.x=Math.PI,r.position.y=1.3;let o=O(new xe(1,20,14),Dt(16752580,{rough:.35}));o.position.y=3;let a=O(new xe(.85,20,14),Dt(16774108,{rough:.35}));a.position.y=4.3;let l=O(new xe(.28,12,8),Dt(14688314,{rough:.2}));l.position.y=5.2;let c=i(new Et().add(r,o,a,l),12,-13);c.scale.setScalar(1.3),c.position.y=1.4}else if(s.id==="zoo"){for(let o=0;o<2;o++){let a=Pr("flamingo",t+70+o);n.push(i(a,11+o*2.6,-13-o*2.5,-Math.PI/2))}let r=O(new Pt(3,3,.15,24),Dt(6277119,{rough:.1}),{cast:!1});i(r,12.2,-14).position.y=1.32}return{group:e,critters:n}}function dm(s,t,e=8,n=!1){let i=ie(128,64),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle="#"+new Rt(o%2?t:s).getHexString(),n?r.fillRect(0,o*64/e,128,64/e+1):r.fillRect(o*128/e,0,128/e+1,64);return new Nt({map:ae(i),roughness:.45,side:Oe})}function gm(){let s=new Et,t=Dt(10134453,{rough:.9}),e=[[0,0,0,1.6],[1.5,-.2,.3,1.2],[-1.5,-.1,-.2,1.3],[.4,.6,-.5,1.1],[-.6,.4,.8,1]];for(let[o,a,l,c]of e){let h=O(new xe(c,16,12),t,{cast:!1});h.position.set(o,a,l),s.add(h)}let n=[],i=Dt(7321855,{rough:.1}),r=new un(.06,.4,2,6);for(let o=0;o<16;o++){let a=O(r,i,{cast:!1});a.position.set((Math.random()-.5)*3.6,-Math.random()*5,(Math.random()-.5)*3),s.add(a),n.push(a)}return s.userData.drops=n,s}function xm(s,t){for(let e of s.userData.drops)e.position.y-=t*9,e.position.y<-5.5&&(e.position.y=-.8)}function vm(){let s=ie(256,128),t=s.getContext("2d");t.fillStyle="#fff8e6",t.fillRect(0,0,256,128),t.strokeStyle="#e63946",t.lineWidth=12,t.strokeRect(6,6,244,116),t.fillStyle="#e63946",t.font='bold 78px "Fredoka Variable","Fredoka",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("HELP!",128,68);let e=new qt(new Qe(2.4,1.2),new Nt({map:ae(s),roughness:.6,side:Oe}));e.position.y=3.2;let n=O(new Pt(.07,.07,3,6),Dt(9067068));return n.position.y=1.5,new Et().add(e,n)}function ym(s){let t=new Et,e=O(ne(.9,.7,.35,.1),Dt(s,{rough:.5}));e.position.y=.35;let n=O(new $e(.16,.04,6,12,Math.PI),Dt(2829622));return n.position.y=.72,t.add(e,n),t}var zM=["Chase camera","Sky camera","Side camera","Satellite view","Driver view"],HM=["\u{1F3A5}","\u{1F985}","\u{1F440}","\u{1F6F0}\uFE0F","\u{1F682}"],Zu=[0,4,1,2,3],GM={0:0,1:10,2:16,3:23},VM=36,WM=["rocks","log","hay","cones","crates","mud"];var li=1024,Ti=.5,hs={red:"Red",blue:"Blue",yellow:"Yellow",green:"Green",purple:"Purple"},Fc=class{constructor(t,e,n,i){this.app=t,this.level=e,this.prof=n,this.save=cs(n.id),this.little=n.mode==="little",this.hard=!!n.hard,this.world=i,this.scene=i.scene,this.hud=t.hud,this.r=Se(e.loop.seed*7+1),this.t=0,this.time=0,this.paused=!1,this.state="intro",this.introT=0,this.delivered=0,this.deliveredKinds=[],this.carrots=0,this.carrotsGot=0,this.power=0,this.turboT=0,this.goal=this.little?3:rn(Math.round(e.goal/2),3,5),this.fx=new _c(this.scene),this.levelIdx=Math.max(0,Tn.findIndex(a=>a.id===e.id)),this.diff=rn(this.levelIdx/(Tn.length-1)+(this.hard?.3:0),0,1.3),this.speedMul=this.little?.8:1+this.diff*.28,this.lane=1,this.latCur=0,this.roll=0,this.maxHearts=this.hard?3:4,this.hearts=this.maxHearts,this.bonks=0,this.dodged=0,this.dodgeRun=0,this.slowT=0,this.shake=0,this.scanT=1.5,this.train=new ls(this.save.look),this.scene.add(this.train.group),this.offsets=this.train.offsets(),this.main=i.net.main,this.branches=i.net.branches;let r=i.stations.length?i.stations[0].s+20+150:0;this.cur={path:this.main,branch:null,s:this.main.wrap(r)},this.v=0,this.throttle=0,this.od=2e3,this.trail=new Float32Array(li*3),this.trailMax=this.od;let o={};for(let a=0;a<li;a++){let l=this.od-a*Ti;this.main.at(this.cur.s-a*Ti,o),this.setTrail(l,o.x,o.y,o.z)}if(this.lastPos=new L(o.x,o.y,o.z),this.main.at(this.cur.s,o),this.lastPos.set(o.x,o.y,o.z),this.chuffAcc=0,this.idlePuff=0,this.locoPos=new L,this.locoFwd=new L(0,0,1),this.front=new L,this.midPos=new L,i.T.night){let a=new wo(16773312,900,260,.5,.6,1.4);a.position.set(0,5.5,6.5),a.target.position.set(0,0,60),this.train.loco.add(a,a.target);let l=new Ts(16767392,60,40,1.6);l.position.set(0,6,-4),this.train.loco.add(l)}this.setupStations(),this.signals=[],this.obstacles=[],this.setupHazards(),this.setupCarrots(),this.setupDecor(),this.satEvent=new Nc(this),this.cam=t.camera,this.camMode=0,this.camPos=new L,this.camLook=new L,this.fov=58;{let a=[...Object.values(Jo).map(c=>c.say),...e.animals.map(c=>`A ${c}`)],l=this.little?["Here we go! Press the button to jump!","Jump! Press the button!","Yay! Baby is home with Mommy and Daddy!","Mommy and Daddy give baby a big hug!","Hello baby bunnies!","Hello baby turtles!"]:["Here we go! Press left and right to change tracks!","Bonk! Watch out!","Bonk! Oopsie!","Great driving!","Splash! Muddy wheels!"];for(let c of a)l.push(`${c} ahead! Go left!`,`${c} ahead! Go right!`);for(let c of this.stations)l.push(`${hs[c.colorName]} station! Go to the left track!`,`${hs[c.colorName]} station! All aboard!`,`${hs[c.colorName]} station! Everybody off!`);this.rocket&&l.push("Rocket launch! Five! Four! Three! Two! One! Blast off!");for(let c of this.stations){let h=c.place.name;l.push(`Pick them up at the ${hs[c.colorName]} station!`,`All aboard! Next stop, ${h}!`,`Mission complete! Have fun at ${h}!`);for(let u of["bunny","turtle"])l.push(`New mission! The ${u} family wants to go to ${h}!`)}for(let c of["bunny","turtle"])l.push(`Rescue mission! The ${c} family is stuck in the rain! Go save them!`,`Mission! Baby ${c} is lost! Let's take baby home to Mommy and Daddy!`);l.push("You saved them! Now let's take them home!","Home sweet home! Mission complete!"),Jp(l)}this.unsub=Un.on(a=>this.onAction(a)),this.hud.startLevel(this),this.placeTrain(0),this.camLook.copy(this.locoPos),this.camPos.copy(this.locoPos).add(new L(0,1400,10))}setTrail(t,e,n,i){let r=(Math.round(t/Ti)%li+li)%li;this.trail[r*3]=e,this.trail[r*3+1]=n,this.trail[r*3+2]=i}trailAt(t,e){if(t>=this.od)return e.copy(this.lastPos);let n=t/Ti,i=Math.floor(n),r=n-i,o=(i%li+li)%li,a=((i+1)%li+li)%li,l=this.trail;return i+1>this.trailMax/Ti?(e.set(l[o*3],l[o*3+1],l[o*3+2]),e.lerp(this.lastPos,rn((t-i*Ti)/Math.max(.01,this.od-i*Ti),0,1))):e.set(Ln(l[o*3],l[a*3],r),Ln(l[o*3+1],l[a*3+1],r),Ln(l[o*3+2],l[a*3+2],r))}setupStations(){let t=this.world,e=fm(t.stations.length,Se(this.level.loop.seed*3+5));this.placeCritters=[],this.stations=t.stations.map((n,i)=>{let r=Su[i%Su.length],o=e[i]||e[0],a=Fp(r,o.icon),l=mm(o,i*31+7);return a.add(l.group),this.placeCritters.push(...l.critters),a.position.set(n.lx,n.y+.2,n.lz),a.rotation.y=Math.atan2(n.tx,n.tz),a.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)}),this.scene.add(a),{...n,i,colorName:r,place:o,color:hc[r],group:a,waiting:[],stopS:this.main.wrap(n.s+20)}}),this.riders=[],this.seatFree=this.train.seats.map(()=>!0),this.passengers=[],this.fading=[],this.pseed=1,this.plan=pm(this.goal,this.little),this.mission=null,this.missionN=0,this.startMission(null,!0)}startMission(t,e=!1){let n=this.plan[this.missionN%this.plan.length],i=this.missionN%2===0?"bunny":"turtle",r=this.stations,o=r.find(g=>g.place.home)||r[0],a=r.filter(g=>g!==t&&(n!=="rescue"||g!==o));a.length||(a=r.filter(g=>g!==t));let l=e?a[0]:a[Math.floor(this.r()*a.length)],c;if(n==="rescue")c=o;else{let g=r.filter(y=>y!==l&&(n!=="trip"||!y.place.home||r.length<3));c=g[Math.floor(this.r()*g.length)]}let h={n:this.missionN++,type:n,kind:i,from:l,dest:c,members:[],arrived:0,boarded:0,done:!1};this.mission=h;let u=this.train.seats.length,d=this.pseed;if(this.pseed+=5,n==="baby")h.members.push(this.spawnPassenger(l.i,{dest:c,kind:i,role:"baby",seed:d}));else{let g=Math.max(0,Math.min(u-2,1+(this.r()<.5?1:0))),y=u>=2?["mom","dad"]:["mom"];for(let _=0;_<g;_++)y.push("kid");if(y.forEach((_,M)=>h.members.push(this.spawnPassenger(l.i,{dest:c,kind:i,role:_,seed:d+M}))),n==="trip"){let _=ym([16731486,4164863,16763176][h.n%3]);_.position.set(.9,-1.3,-.5),h.members[1%h.members.length].obj.add(_),h.props=[_]}else{let _=gm();_.position.set(6.8,9.5,-6+(h.members.length-1)*1.8),l.group.add(_);let M=vm();M.position.set(5.6,1.3,-9.2),M.rotation.y=-Math.PI/2,l.group.add(M),h.cloud=_,h.sign=M}}this.hud.mission(h);let f=i,p=c.place.name,v=`Pick them up at the ${hs[l.colorName]} station!`,m=n==="trip"?`New mission! The ${f} family wants to go to ${p}!`:n==="rescue"?`Rescue mission! The ${f} family is stuck in the rain! Go save them!`:`Mission! Baby ${f} is lost! Let's take baby home to Mommy and Daddy!`;this.hud.toast(n==="rescue"?"Rescue mission!":"New mission!",n==="rescue"?"\u{1F198}":n==="baby"?"\u{1F37C}":c.place.icon),setTimeout(()=>{this.state==="finish"||this.state==="results"||(le(m),setTimeout(()=>le(v),3800))},e?5200:2600)}missionBoarded(t){t.cloud&&(t.cloud.parent&&t.cloud.parent.remove(t.cloud),t.sign.parent&&t.sign.parent.remove(t.sign),t.cloud=null),this.hud.mission(t);let e=t.dest.place.name;setTimeout(()=>le(t.type==="trip"?`All aboard! Next stop, ${e}!`:t.type==="rescue"?"You saved them! Now let's take them home!":"Let\u2019s take baby home to Mommy and Daddy!"),1200)}missionDone(t,e){t.done=!0,this.delivered++,this.deliveredKinds.push(t.kind),this.addCarrots(10),!this.little&&this.hearts<this.maxHearts&&(this.hearts++,this.hud.setHearts(this.hearts,this.maxHearts,!0));let n=e.obj.getWorldPosition(new L);this.fx.confettiBurst(n.x,n.y+3,n.z,110,12),this.fx.sparkle(n.x,n.y+3,n.z,30),this.fx.hearts(n.x,n.y+3,n.z,14),it.cheer(),this.hud.delivered(this.delivered,this.goal,t.kind),this.hud.mission(t);let i=t.dest.place.name,r=t.type==="trip"?`Mission complete! Have fun at ${i}!`:t.type==="rescue"?"Home sweet home! Mission complete!":this.r()<.5?"Yay! Baby is home with Mommy and Daddy!":"Mommy and Daddy give baby a big hug!";setTimeout(()=>le(r),500)}spawnPassenger(t,{dest:e,kind:n="bunny",role:i="kid",seed:r=1}={}){let o=this.stations[t],a=n==="turtle",l=[Ke.white,Ke.cream,Ke.brown,Ke.grey,Ke.pink,Ke.choc],c=Math.floor(r/5),h=i==="mom"?"bow":i==="dad"?a?"sun":null:["flower",null][r%2],u=a?qo({shell:Si[(c+(i==="dad"?1:0))%Si.length],seed:r,hat:h}):bi({fur:l[(c+(i==="dad"?2:0))%l.length],seed:r,hat:h,scarf:i==="dad"?4164863:null}),d=i==="baby"||i==="kid",f=Ou(e.color);f.position.set(.75,1.3,.25),u.add(f),u.traverse(v=>{v.isMesh&&(v.castShadow=!0)});let p={obj:u,balloon:f,kind:a?"turtle":"bunny",dest:e,from:o,state:"waiting",seat:-1,role:i,size:d?.6:1};if(i==="baby"){p.baby=!0,p.size=.6;let v=e.parentSlot=((e.parentSlot||0)+1)%3,m=a?qo({shell:Si[(r+1)%Si.length],seed:r+100,hat:"bow",size:1.15}):bi({fur:l[r%l.length],seed:r+100,hat:"bow",size:1.15}),g=a?qo({shell:Si[(r+2)%Si.length],seed:r+200,hat:"sun",size:1.25}):bi({fur:l[(r+2)%l.length],seed:r+200,scarf:4164863,size:1.25});p.parents=[m,g],[m,g].forEach((y,_)=>{y.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),y.position.set(8.2,1.3,9+v*7+_*2.6),y.rotation.y=-Math.PI/2,e.group.add(y)})}return o.waiting.push(p),this.passengers.push(p),o.group.add(u),this.layoutWaiting(o),u.scale.setScalar(.01),p.grow=0,p.mission=this.mission,p}updateMissionFx(t){let e=this.mission;e&&e.cloud&&xm(e.cloud,t);for(let n of this.placeCritters)n.userData.rig?Os(n,t):Yo(n,t,!1)}updateParents(t){for(let e of this.passengers){if(!e.parents)continue;let n=this.locoPos.distanceTo(e.dest.group.position)<170&&e.state==="riding";for(let i of e.parents){let r=i.userData.rig;r&&r.mood!=="cheer"&&(r.mood=n?"wave":"look"),Os(i,t)}}}layoutWaiting(t){t.waiting.forEach((e,n)=>{e.state==="waiting"&&(e.home=new L(6.6,1.3,-6+n*3.6),e.hopping||(e.obj.position.copy(e.home),e.obj.rotation.y=-Math.PI/2))})}setupCarrots(){let t=this.main.L;this.carrotField=new vc(this.scene,700);let e={},n=this.r,i=this.rows;if(this.little){let l=h=>this.stations.some(u=>this.main.wrap(h-u.s+160)<230),c=0;for(let h=this.cur.s+120;h<this.cur.s+t-60;h+=85+n()*30,c++){if(l(h)||l(h+30))continue;let u=c%3!==2;for(let d=0;d<6;d++){let f=h+d*4.5;this.main.at(f,e);let p=u?5.2+Math.sin(d/5*Math.PI)*1.6:0;this.carrotField.add(e.x,e.y+3.4+p,e.z,{respawn:!0,high:u,group:c,s:this.main.wrap(f)})}}}let r=l=>this.stations.some(c=>this.main.wrap(l-c.s+120)<200),o=(l,c,h=0)=>{this.main.at(l,e),this.carrotField.add(e.x+e.tz*c,e.y+3.4+h,e.z-e.tx*c,{respawn:!0})};for(let l=0;l<i.length;l++){let c=i[l],h=i[(l+1)%i.length],u=this.main.wrap(h.s-c.s);if(u<60||u>400)continue;let d=[0,1,2].filter(y=>!h.items.some(_=>_.lane===y)),f=d.length?d[Math.floor(n()*d.length)]:1,p=[0,1,2][Math.floor(n()*3)],v=Math.min(9,Math.floor((u-50)/8)),m=c.s+25,g=n();for(let y=0;y<v;y++){let _=m+y*8;if(r(_))continue;let M=v>1?y/(v-1):1,E;g<.45?E=f:E=Ln(p,f,oi(.3,.75,M));let S=(1-E)*Mn;o(_,S,g>.8?Math.sin(M*Math.PI)*4:0)}}this.bunches=[];let a=Math.floor(t/420);for(let l=0;l<a;l++){let c=(l+.25)*(t/a);this.main.at(c,e);let h=l%2?1:-1,u=26,d=e.x-e.tz*u*h,f=e.z+e.tx*u*h,p=new Et;for(let v=0;v<4;v++){let m=Ou([16731486,4164863,16763176,10906623,4181870][(l+v)%5]);m.position.set((v-1.5)*1.4,v%2*1.2,0),m.scale.setScalar(1.6),p.add(m)}p.position.set(d,this.world.groundAt(d,f)+9,f),this.scene.add(p),this.bunches.push({g:p,s:c,on:!0,back:0,x:d,z:f})}}setupHazards(){if(this.rows=[],this.pool={},this.little)return;let t=this.main.L,e=this.r,n=Math.min(1,this.diff),i=this.little?240:Ln(170,92,n),r=o=>this.stations.some(a=>this.main.wrap(o-a.s+300)<400);for(let o=80;o<t-60;o+=i*(.8+e()*.45)){let a=this.main.wrap(o+this.cur.s);if(r(a))continue;let l={s:a,items:[],passed:!1,hit:!1};this.rows.push(l)}this.rows.sort((o,a)=>o.s-a.s);for(let o of this.rows){if(this.aheadMain(o.s)<260){o.passed=!0;continue}this.fillRow(o)}}takeObj(t,e){let i=(this.pool[t]||(this.pool[t]=[])).pop();return i||(i=e?Pr(t,7+Math.floor(this.r()*50)):om(t,Math.floor(this.r()*99)),i.traverse(r=>{r.isMesh&&r.castShadow!==!1&&(r.castShadow=!0)}),this.scene.add(i)),i.visible=!0,i.userData.hidden=!1,i}dropObj(t){t.obj.visible=!1,t.obj.userData.hidden=!0,(this.pool[t.kind]||(this.pool[t.kind]=[])).push(t.obj),t.alert&&(t.alert.visible=!1)}fillRow(t){for(let l of t.items)this.dropObj(l);t.items=[],t.passed=!1,t.hit=!1,t.warned=!1;let e=this.r,n=Math.min(1,this.diff+(this.lap||0)*.08),i=this.little?0:.1+n*.45,r=e()<i?2:1,o=[0,1,2].sort(()=>e()-.5).slice(0,r),a=this.main.at(t.s);for(let l of o){let c=this.little?.45:.3,h=e()<c,u;if(h)u=this.level.animals[Math.floor(e()*this.level.animals.length)];else{let p=WM.filter(v=>v!=="mud"||r===1);u=p[Math.floor(e()*p.length)]}let d=this.takeObj(u,h),f={kind:u,animal:h,lane:l,lat:(1-l)*Mn,obj:d,row:t,state:"on",t:e()*6};h&&r===1&&!this.little&&e()<n*.55&&(f.moving=!0,f.phase=e()*6.28,f.speed=.5+n*.5),h&&(f.alert||(f.alert=Yp(),this.scene.add(f.alert)),f.alert.visible=!1,d.userData.rig.mood="look"),d.rotation.set(0,Math.atan2(a.tx,a.tz)+(h?Math.PI:0)+(u==="rocks"?e()*6:0),0),t.items.push(f),this.placeHazard(f)}}placeHazard(t){let e=this.main.at(t.row.s,ju),n=e.x+e.tz*t.lat,i=e.z-e.tx*t.lat;t.obj.position.set(n,e.y+(t.animal?.75:.28),i),t.alert&&t.alert.visible&&t.alert.position.set(n,e.y+8+Math.sin(this.t*5)*.4,i)}laneAt(){return rn(Math.round(1-this.latCur/Mn),0,2)}steer(t){if(this.dwell||this.state!=="play")return;let e=rn(this.lane+t,0,2);if(e===this.lane){it.tone(220,{type:"square",peak:.05,rel:.08}),this.roll+=t*-.04;return}this.lane=e,this.steerT=this.t,it.tone(t<0?660:880,{type:"triangle",peak:.09,rel:.12}),it.tone(t<0?520:1040,{type:"triangle",peak:.07,rel:.12,t:it.t+.06}),this.hud.setLane(this.lane)}setupDecor(){if((this.level.props||[]).includes("rocket")){let n=this.main.L,i=this.main.wrap(this.cur.s+n*.33),r=this.main.at(i),o=am(),a=110,l=r.x-r.tz*a,c=r.z+r.tx*a;o.position.set(l,this.world.groundAt(l,c)-.5,c),o.rotation.y=Math.atan2(r.tx,r.tz),this.scene.add(o),this.rocket={g:o,s:i,state:"wait",t:0}}if(this.families=[],this.little){let n=this.main.L,i={},r=7;for(let o=0;o<r;o++){let a=this.main.wrap(this.cur.s+(o+.6)/r*n);this.stations.some(v=>Math.abs(this.main.wrap(a-v.s+n/2)-n/2)<140)&&(a=this.main.wrap(a+170)),this.main.at(a,i);let l=o%2===1,c=new Et,h=15,u=i.x-i.tz*h,d=i.z+i.tx*h;c.position.set(u,this.world.groundAt(u,d),d),c.rotation.y=Math.atan2(i.tz,-i.tx);let f=(v,m)=>l?qo({shell:Si[(o+v)%Si.length],seed:300+o*5+v,hat:v===0?"bow":v===1?"sun":null,size:m}):bi({fur:[Ke.white,Ke.brown,Ke.cream][v],seed:300+o*5+v,hat:v===0?"bow":null,scarf:v===1?4164863:null,size:m}),p=[f(0,1.1),f(1,1.2),f(2,.55),f(2,.5)];p.forEach((v,m)=>{v.position.set((m-1.5)*2.4,0,m>=2?1.4:0),v.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),c.add(v)}),this.scene.add(c),this.families.push({g:c,members:p,turtle:l,s:a,said:!1,jumpT:-1})}}this.critters=[];let t=this.r,e={};for(let n=0;n<10;n++){let i=t()*this.main.L;this.main.at(i,e);let r=t()<.5?-1:1,o=30+t()*40,a=e.x-e.tz*o*r,l=e.z+e.tx*o*r;if(this.world.waterY!==null&&this.world.groundAt(a,l)<this.world.waterY+1)continue;let c=n%3!==2,h=c?bi({fur:[Ke.white,Ke.brown,Ke.grey,Ke.cream][n%4],seed:50+n,size:.9}):Pr(this.level.animals[n%this.level.animals.length],60+n);h.position.set(a,this.world.groundAt(a,l),l),h.rotation.y=t()*6.28,h.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),this.scene.add(h),this.critters.push({obj:h,bunny:c,home:h.position.clone(),hopT:t()*3,jump:0,vy:0})}}onAction(t){if(!(this.paused||this.state==="results")){if(t==="back"){this.app.pause(this);return}if(this.state==="intro"){t==="ok"&&(this.introT=Math.max(this.introT,3.2));return}if(this.state!=="finish"){if(this.dwell&&this.dwell.phase==="ready"&&(t==="up"||t==="ok")){this.depart();return}if(t==="ok")this.little&&this.jump(),this.toot();else if(t==="turbo")this.tryTurbo();else if(t==="camera")this.camMode=Zu[(Zu.indexOf(this.camMode)+1)%Zu.length],it.click(),this.hud.toast(zM[this.camMode],HM[this.camMode]),this.camMode===3&&(it.satBeeps(),le("Satellite view!"));else if(t==="up"){if(this.dwell)return;this.throttle=Math.min(this.little?2:3,this.throttle+1),this.hud.setThrottle(this.throttle),it.move()}else if(t==="down"){if(this.dwell)return;this.throttle=Math.max(1,this.throttle-1),this.hud.setThrottle(this.throttle),it.move()}else(t==="left"||t==="right")&&(this.little?this.waveHi(t):this.steer(t==="left"?-1:1))}}}jump(){if(this.state!=="play"||this.dwell||this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<.55)return;this.jumpT=0,it.boing(),it.tone(520,{type:"triangle",peak:.1,rel:.25,slide:500});let t=this.locoPos;this.fx.sparkle(t.x,t.y+1,t.z,10,{r:1,g:.9,b:.5},6);for(let e of this.riders)e.obj.userData.rig&&(e.obj.userData.rig.mood="cheer")}waveHi(t){if((this.waveT||0)>this.t)return;this.waveT=this.t+.8;let e=this.train.driver.userData.rig;e.mood="wave",e.moodT=0,setTimeout(()=>{e.mood==="wave"&&(e.mood="drive")},1600);for(let i of this.riders){let r=i.obj.userData.rig;r&&(r.mood="cheer",r.moodT=0,setTimeout(()=>{r.mood==="cheer"&&(r.mood="ride")},1500))}it.tone(t==="left"?784:988,{type:"square",peak:.07,rel:.12,verb:.1}),it.tone(t==="left"?988:1175,{type:"square",peak:.07,rel:.12,verb:.1,t:it.t+.13});let n=this.train.loco.getWorldPosition(_m);this.fx.sparkle(n.x,n.y+8,n.z,10,{r:1,g:.8,b:.95},8);for(let i of this.critters)i.obj.visible&&i.obj.position.distanceTo(this.locoPos)<90&&(i.jump=.01);this.hud.toast(t==="left"?"Beep beep! \u{1F44B}":"Hello! \u{1F44B}",t==="left"?"\u{1F430}":"\u{1F422}")}toot(){it.whistle(),this.satEvent.toot(),this.tootT=1.2;let t=this.train.whistleTip.getWorldPosition(new L);for(let e=0;e<6;e++)this.fx.puff(t.x,t.y,t.z,{vy:9,big:.5});for(let e of this.rows)if(!(this.aheadMain(e.s)>220))for(let i of e.items)i.animal&&i.state==="on"&&this.shoo(i);for(let e of this.bunches)e.on&&Math.hypot(e.x-this.locoPos.x,e.z-this.locoPos.z)<85&&(e.on=!1,e.back=60,e.g.visible=!1,it.pop(),setTimeout(()=>it.pop(),90),this.fx.sparkle(e.x,e.g.position.y+2,e.z,30,{r:1,g:.6,b:.9},14),this.fx.confettiBurst(e.x,e.g.position.y,e.z,40,10),this.addCarrots(4,"Pop!"));for(let e of this.critters)e.obj.position.distanceTo(this.locoPos)<120&&(e.jump=.01);for(let e of this.families)e.g.position.distanceTo(this.locoPos)<75&&e.jumpT<0&&(e.jumpT=0,this.fx.hearts(e.g.position.x,e.g.position.y+4,e.g.position.z,18),this.addCarrots(2),this.t-(this.famSaidT||-99)>6&&(this.famSaidT=this.t,le(e.turtle?"Hello baby turtles!":"Hello baby bunnies!")))}tryTurbo(){this.power>=1&&this.turboT<=0&&!this.dwell?(this.turboT=7,this.power=0,it.whoosh(),le("Super speed!"),this.hud.turbo(!0),this.throttle<2&&(this.throttle=2),this.hud.setThrottle(this.throttle)):this.power<1&&(it.oops(),this.hud.toast("Collect more carrots for Super Speed!","\u{1F955}"))}addCarrots(t,e){this.carrots=Math.max(0,this.carrots+t),t>0&&(this.carrotsGot+=t),this.hud.setCarrots(this.carrots,t)}shoo(t){t.state="leaving",t.t=0,t.from=t.obj.position.clone(),t.side=t.lane===0?1:t.lane===2?-1:this.r()<.5?1:-1,t.alert&&(t.alert.visible=!1),it.animal(t.obj.userData.rig.sound),this.addCarrots(3),(!this.shooSaid||this.t-this.shooSaid>6)&&(this.shooSaid=this.t,this.hud.toast(`Bye bye, ${t.kind}! Thank you!`,Pc[t.kind]||"\u{1F49B}")),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,24)}aheadMain(t){return this.main.wrap(t-this.cur.s)}upcomingJunction(){if(this.cur.branch||!this.branches.length)return null;let t=null;for(let e of this.branches){let n=this.main.wrap(e.sA-this.cur.s);n<260&&(!t||n<t.d)&&(t={b:e,d:n})}return t}update(t){if(!this.paused){if(this.t+=t,Un.poll(),this.state==="intro"&&(this.introT+=t),this.state==="intro"&&this.introT>4.2&&(this.state="play",this.throttle=this.little?1:2,this.hud.setThrottle(this.throttle),le(this.little?"Here we go! Press the button to jump!":"Here we go! Press left and right to change tracks!"),this.hud.hint(this.little?"jump":"steer"),setTimeout(()=>this.hud.hint(null),6e3)),this.state==="play"&&(this.time+=t),this.drive(t),this.updateStations(t),this.updateHazards(t),this.updateRocket(t),this.updateCarrots(t),this.updateDecor(t),this.satEvent.update(t),this.cullFar(t),this.updateCamera(t),this.fx.update(t,this.app.viewH),this.world.update(t,this.t,this.locoPos),this.world.near){let e=this.camMode===3?10:70;this.world.near.update(t,this.locoPos.x+this.locoFwd.x*e,this.locoPos.z+this.locoFwd.z*e)}for(let e of this.passengers)if(e.grow!==void 0&&e.grow<1&&(e.grow=Math.min(1,e.grow+t*2.5),e.obj.scale.setScalar(Math.max(.01,XM(e.grow))*(e.size||1))),Os(e.obj,t),e.balloon){let n=e.balloon.userData.ball;n.position.x=Math.sin(this.t*1.7+e.obj.id)*.15,e.balloon.rotation.x=e.state==="riding"?-Math.min(.6,Math.abs(this.v)*.025):Math.sin(this.t+e.obj.id)*.06}Os(this.train.driver,t),this.little&&this.updateParents(t),this.updateMissionFx(t),this.hud.update(this,t),this.state==="finish"&&this.updateFinish(t),this.tootT>0&&(this.tootT-=t)}}targetSpeed(){if(this.state!=="play"||this.dwell)return 0;let t=GM[Math.max(1,this.throttle)]*this.speedMul;if(this.turboT>0&&(t=VM),this.slowT>0&&(t*=.45),this.laneAt()===0&&this.lane===0){let e=n=>Math.sqrt(6.4*Math.max(0,n));for(let n of this.stations){if(!this.hasBusiness(n))continue;let i=this.aheadMain(n.stopS);i<230&&(t=Math.min(t,e(i-2)+.6))}}return t}drive(t){let e=this.targetSpeed(),n=this.turboT>0?10:5,i=9;this.v<e?this.v=Math.min(e,this.v+(this.v<0?i:n)*t):this.v>e&&(this.v=Math.max(e,this.v-(this.v>0?i:n)*t)),Math.abs(this.v)<.02&&e===0&&(this.v=0),this.turboT>0&&(this.turboT-=t,this.turboT<=0&&this.hud.turbo(!1)),this.slowT>0&&(this.slowT-=t),this.jumpT!==null&&this.jumpT!==void 0&&(this.jumpT+=t,this.jumpT>2&&(this.jumpT=null));let r=Xo[this.lane],o=this.latCur;this.latCur=_n(this.latCur,r,6.5,t),Math.abs(this.latCur-r)<.01&&(this.latCur=r),this.roll=_n(this.roll,rn((this.latCur-o)/Math.max(t,.001)*.02,-.16,.16),8,t);let a=this.v*t,l=this.cur.s,c=this.cur.s+a;if(this.cur.branch){let _=this.cur.branch;c>=_.path.L?this.cur={path:this.main,branch:null,s:this.main.wrap(_.sB+(c-_.path.L))}:c<0?this.cur={path:this.main,branch:null,s:this.main.wrap(_.sA+c)}:this.cur.s=c}else{if(a>0)for(let _ of this.branches){let M=this.main.wrap(_.sA-l);if(M<=a&&M>=0&&_.choice===1){this.cur={path:_.path,branch:_,s:a-M},this.hud.toast(qM(_.kind),"\u{1F308}"),it.cheer(),c=this.cur.s;break}}this.cur.branch||(this.cur.s=this.main.wrap(c))}if(!this.cur.branch&&a>0)for(let _ of this.signals)this.main.wrap(_.s-l)<=a&&_.state==="red"&&(_.state="green",_.g.userData.set("green"),_.armed=!1,it.oops(),this.addCarrots(-3),this.hud.toast("Oops! Red light means STOP!","\u{1F6A6}"),le("Oops! Red means stop!"));this.od+=a,a>0&&this.state==="play"&&this.checkHazards(l,a),a>0&&this.cur.s<l&&(this.lap=(this.lap||0)+1);let h=this.cur.path.at(this.cur.s),u=h.x+h.tz*this.latCur,d=h.y,f=h.z-h.tx*this.latCur;if(this.od>this.trailMax){let _=this.trailMax,M=this.od;for(let E=Math.ceil((_+1e-6)/Ti)*Ti;E<=M;E+=Ti){let S=(E-(M-a))/(a||1);this.setTrail(E,Ln(this.lastPos.x,u,S),Ln(this.lastPos.y,d,S),Ln(this.lastPos.z,f,S))}this.trailMax=this.od}this.lastPos.set(u,d,f),this.placeTrain(t);let p=Math.abs(this.v);this.chuffAcc+=Math.abs(a);let v=this.train.chimneyTip.getWorldPosition(Ju),m=this.save.look.steam,g=m==="pink"?{r:1,g:.75,b:.88}:m==="blue"?{r:.7,g:.85,b:1}:null,y=m==="rainbow"||this.turboT>0?this.t*.3%1:void 0;if(this.chuffAcc>2.1){this.chuffAcc=0,it.chuff(rn(.5+p/25,.5,1.4));let _=this.locoFwd;this.fx.puff(v.x,v.y,v.z,{vx:-_.x*p*.75,vy:9+p*.3,vz:-_.z*p*.75,big:.65+p/70,color:g,hue:y})}this.idlePuff-=t,p<1&&this.idlePuff<0&&(this.idlePuff=.9,this.fx.puff(v.x,v.y,v.z,{vy:4,big:.7,color:g,hue:y})),this.train.animate(t,this.v,this.t)}placeTrain(){let t=this.train,e=_m,n=Uc;for(let r=0;r<t.vehicles.length;r++){let o=t.vehicles[r],a=o.userData.len,l=this.od-this.offsets[r];this.trailAt(l+a*.32,e),this.trailAt(l-a*.32,n),o.position.set((e.x+n.x)/2,(e.y+n.y)/2+.75,(e.z+n.z)/2);let c=0;if(this.jumpT!==null&&this.jumpT!==void 0){let h=(this.jumpT-r*.09)/.95;h>0&&h<1&&(c=Math.sin(h*Math.PI)*6.5)}o.position.y+=c,Qo.set(e.x,e.y+.75+c,e.z),e.distanceToSquared(n)>.01&&o.lookAt(Qo),this.roll&&o.rotateZ(this.roll*(r===0?1:.7)),r===0&&(this.locoPos.copy(o.position),this.locoFwd.set(e.x-n.x,0,e.z-n.z).normalize(),this.front.copy(o.position).addScaledVector(this.locoFwd,7))}let i=t.vehicles[t.vehicles.length-1];this.midPos.copy(this.locoPos).lerp(i.position,.5)}hasBusiness(t){return this.state!=="play"?!1:this.riders.some(e=>e.dest===t)?!0:t.waiting.some(e=>e.state==="waiting")&&this.seatFree.some(e=>e)}updateStations(t){let e=null;for(let n of this.stations){let i=this.hasBusiness(n),r=n.group.userData.ring;if(r.visible=i&&!this.dwell,r.visible){r.rotation.y+=t*1.5,r.material.opacity=.55+Math.sin(this.t*6)*.3;let c=1+Math.sin(this.t*4)*.06;r.scale.set(c,c,c),r.position.z=20}let o=this.locoPos.distanceTo(n.group.position)<160;for(let c of n.waiting)c.state==="waiting"&&(c.obj.userData.rig.mood=o?"wave":"look");if(!i||this.dwell||this.state!=="play")continue;let a=this.aheadMain(n.stopS),l=this.main.L-a;if((a<3&&Math.abs(this.v)<3.5||l<2)&&this.laneAt()===0&&this.lane===0){this.beginDwell(n);continue}a<340&&a>8&&this.lane!==0&&(e="station",n.said||(n.said=!0,le(`${hs[n.colorName]} station! Go to the left track!`)),this.little&&a<240&&this.steer(-1)),a>500&&l>60&&(n.said=n.missed=!1),l>6&&l<60&&!n.missed&&(n.missed=!0,it.oops(),this.hud.toast("We missed the station! Next time, the left track!","\u{1F501}"),le("Oops! We missed it. We will come around again!"))}this.dwell&&this.updateDwell(t),this.stopPrompt=e,this.little&&this.state==="play"&&!this.dwell&&!this.stations.some(i=>this.hasBusiness(i)&&this.aheadMain(i.stopS)<260)&&this.lane!==1&&this.t-(this.steerT||0)>2&&this.steer(this.lane<1?1:-1)}beginDwell(t){this.v=0,this.dwell={st:t,t:0,queue:[],phase:"arrive"},this.throttle<0&&(this.throttle=0),this.throttle=0,this.hud.setThrottle(0),it.bell();let e=this.riders.filter(o=>o.dest===t),n=this.dwell.queue;e.forEach(o=>n.push({type:"off",p:o}));let i=t.waiting.filter(o=>o.state==="waiting"),r=this.seatFree.filter(o=>o).length+e.length;for(let o of i){if(r<=0)break;n.push({type:"on",p:o}),r--}le(e.length?`${hs[t.colorName]} station! Everybody off!`:`${hs[t.colorName]} station! All aboard!`),this.hud.hint(null)}updateDwell(t){let e=this.dwell;if(e.t+=t,e.busy)return;if(e.wait>0){e.wait-=t;return}if(e.t<.8)return;let n=e.queue.shift();if(n){e.busy=!0,n.type==="off"?this.hopOff(n.p,e.st,()=>{e.busy=!1,e.wait=.15}):this.hopOn(n.p,e.st,()=>{e.busy=!1,e.wait=.15});return}if(e.phase!=="ready"){if(e.phase="ready",e.readyT=0,it.whistle(!0),this.hud.toast("All aboard!","\u{1F682}"),this.delivered>=this.goal){this.finish(),this.dwell=null;return}(!this.mission||this.mission.done)&&this.startMission(e.st)}e.readyT+=t,e.readyT>(this.little?1.4:2.2)&&this.depart()}depart(){if(!this.dwell)return;let t=this.dwell.st;t.said=!0,t.missed=!0,this.dwell=null,this.throttle=this.little?1:2,this.hud.setThrottle(this.throttle),this.hud.hint(null)}hopOn(t,e,n){let i=this.seatFree.findIndex(o=>o);if(i<0)return n();this.seatFree[i]=!1,t.state="boarding",e.waiting=e.waiting.filter(o=>o!==t);let r=this.train.seats[i];t.seat=i,t.obj.userData.rig.mood="cheer",this.tween(t.obj,r,.75,5,()=>{t.state="riding",t.obj.userData.rig.mood="ride",t.obj.rotation.set(0,0,0),t.obj.scale.setScalar(t.size||1);let o=t.mission;o&&++o.boarded===o.members.length&&this.missionBoarded(o),t.balloon.position.set(2.3*(t.seat%2?1:-1),1.4,-.6),this.riders.push(t),it.hop(),n()}),it.boing()}hopOff(t,e,n){this.seatFree[t.seat]=!0,this.riders=this.riders.filter(r=>r!==t),t.state="leaving";let i=new Ue;if(t.parents){let r=t.parents[0].position,o=t.parents[1].position;i.position.set((r.x+o.x)/2-1.2,1.3,(r.z+o.z)/2)}else i.position.set(7.4+(this.r()-.5)*2,1.3,-14+this.r()*10);e.group.add(i),t.balloon.position.set(.75,1.3,.25),this.tween(t.obj,i,.75,5,()=>{if(t.obj.userData.rig.mood="cheer",t.obj.rotation.y=-Math.PI/2,t.obj.scale.setScalar(t.size||1),t.parents){for(let l of t.parents)l.userData.rig.mood="cheer",l.rotation.y=Math.PI;let a=t.parents[0].getWorldPosition(new L);this.fx.hearts(a.x,a.y+3,a.z,24),setTimeout(()=>this.fx.hearts(a.x,a.y+3,a.z,16),600),setTimeout(()=>{for(let l of t.parents)this.fading.push({o:l,t:0})},2600)}let r=t.mission;r&&++r.arrived===r.members.length?this.missionDone(r,t):(this.addCarrots(2),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,12),it.hop());let o=t.balloon;this.scene.attach(o),this.floaters=this.floaters||[],this.floaters.push({o,t:0}),t.balloon=null,setTimeout(()=>{t.leaveT=0},1800),n()}),it.boing()}tween(t,e,n,i,r){this.scene.attach(t);let o=t.position.clone(),a=t.quaternion.clone();this.tweens=this.tweens||[],this.tweens.push({obj:t,target:e,from:o,q0:a,t:0,dur:n,arc:i,cb:r})}updateTweens(t){if(!this.tweens)return;let e=new L,n=new He;this.tweens=this.tweens.filter(i=>{i.t+=t/i.dur;let r=Math.min(1,i.t);return i.target.getWorldPosition(e),i.target.getWorldQuaternion(n),i.obj.position.lerpVectors(i.from,e,wr(r)),i.obj.position.y+=Math.sin(r*Math.PI)*i.arc,i.obj.quaternion.slerpQuaternions(i.q0,n,r),r>=1?(i.target.attach(i.obj),i.obj.position.set(0,0,0),i.obj.quaternion.identity(),i.cb&&i.cb(),!1):!0})}checkHazards(t,e){let n=7-this.offsets[0];for(let i of this.rows){if(i.passed||this.main.wrap(i.s-(t+n))>e)continue;i.passed=!0;let o=!1;for(let a of i.items)a.state==="on"&&Math.abs(this.latCur-a.lat)<3.1&&(o=!0,this.hitHazard(a));!o&&i.items.some(a=>a.state==="on"&&!this.little)&&(this.dodged++,this.dodgeRun++,this.dodgeRun%5===0?(this.addCarrots(5),it.fanfare(),this.hud.toast(`${this.dodgeRun} dodges in a row! +5`,"\u2B50"),le(this.dodgeRun>=10?"Wow! Super driver!":"Great driving!")):Math.abs(this.latCur-i.items[0].lat)<6.5&&it.tone(1320,{type:"triangle",peak:.06,rel:.1}))}}hitHazard(t){let e=t.obj.position;if(this.turboT>0){t.state="fly",t.t=0,t.vel=new L((this.r()-.5)*18,22,0).addScaledVector(this.locoFwd,30),this.fx.confettiBurst(e.x,e.y+2,e.z,50,10),this.fx.sparkle(e.x,e.y+2,e.z,30,{r:1,g:.9,b:.3},12),it.pop(),this.addCarrots(2),this.hud.toast("SMASH! Super speed!","\u{1F4A5}"),this.shake=.5;return}if(t.kind==="mud"){this.slowT=2.2;for(let i=0;i<10;i++)this.fx.puff(e.x+(this.r()-.5)*4,e.y+1,e.z+(this.r()-.5)*4,{vy:6,big:.8,color:{r:.45,g:.3,b:.15}});it.boing(),this.hud.toast("Splash! Muddy!","\u{1F4A6}"),le("Splash! Muddy wheels!"),this.shake=.35;return}this.bonks++,this.dodgeRun=0,this.v*=.35,this.slowT=1.6,this.shake=1,t.state="fly",t.t=0,t.vel=new L(0,16,0).addScaledVector(this.locoFwd,14).add(new L((this.r()-.5)*16,0,(this.r()-.5)*16)),t.alert&&(t.alert.visible=!1),it.oops(),it.boing(),t.animal&&it.animal(t.obj.userData.rig.sound),this.fx.sparkle(e.x,e.y+3,e.z,30,{r:1,g:1,b:.6},10);for(let i=0;i<6;i++)this.fx.puff(e.x,e.y+1,e.z,{vy:5,big:.9});let n=this.train.driver.userData.rig;if(n.mood="cheer",this.little){this.hud.toast("Bonk! Oopsie!","\u{1F648}"),le("Bonk! Oopsie!");return}if(this.addCarrots(-3),this.hearts--,this.hud.setHearts(this.hearts,this.maxHearts),this.hearts<=0){this.fail();return}this.hud.toast(this.hearts===1?"Bonk! Last heart, be careful!":"Bonk! Watch out!","\u{1F4A5}"),le(this.hearts===1?"Bonk! Last heart! Be careful!":"Bonk! Watch out!")}updateHazards(t){let e=null,n=!1,i=Math.max(95,Math.abs(this.v)*4.6);if(this.scanT-=t,this.scanT<=0&&this.state==="play"){this.scanT=3,this.hud.scoutSnap();for(let o of this.rows)this.aheadMain(o.s)<460&&(o.seen=!0)}for(let o of this.rows){let a=this.aheadMain(o.s),l=this.main.L-a;if(o.passed&&l>120&&a>420&&this.state==="play"){this.fillRow(o),o.seen=!1;continue}for(let c of o.items)if(c.t+=t,c.state==="on"){if(c.animal){let h=!!c.moving;if(Yo(c.obj,t,h),c.moving&&a<420){let d=Math.sin(c.t*c.speed+c.phase);c.lat=rn(d*1.25,-1,1)*Mn,c.lane=rn(Math.round(1-c.lat/Mn),0,2),this.placeHazard(c);let f=this.main.at(o.s,ju);c.obj.rotation.y=Math.atan2(f.tz,-f.tx)*(Math.cos(c.t*c.speed+c.phase)>0?1:-1)}let u=a<260&&!o.passed;c.alert&&(c.alert.visible=u,u&&c.alert.position.set(c.obj.position.x,c.obj.position.y+7+Math.sin(this.t*5)*.4,c.obj.position.z)),u&&a<200&&(n=!0)}}else if(c.state==="fly")c.vel.y-=40*t,c.obj.position.addScaledVector(c.vel,t),c.obj.rotation.x+=t*6,c.obj.rotation.z+=t*4,c.t>1.6&&(c.state="gone",c.obj.visible=!1);else if(c.state==="leaving"){let h=Math.min(1,c.t/1.2),u=this.main.at(o.s,ju),d=(2+26*h)*c.side;c.obj.position.set(c.from.x+u.tz*d,Ln(c.from.y,this.world.groundAt(c.from.x+u.tz*d,c.from.z-u.tx*d),h)+Math.sin(h*Math.PI)*5,c.from.z-u.tx*d),c.obj.rotation.y=Math.atan2(u.tz*c.side,-u.tx*c.side),Yo(c.obj,t,!0),h>=1&&(c.state="gone")}if(!o.passed&&a<i&&a>12&&!e){let c=o.items.filter(h=>h.state==="on"&&h.lane===this.lane);c.length&&(e={row:o,h:c[0],d:a})}}this.tootPrompt=n;let r=null;if(e&&this.state==="play"&&!this.dwell){let o=new Set(e.row.items.filter(c=>c.state==="on").map(c=>c.lane)),a=[0,1,2].filter(c=>!o.has(c)).sort((c,h)=>Math.abs(c-this.lane)-Math.abs(h-this.lane)),l=a.length?a[0]:this.lane;if(r=l<this.lane?"left":l>this.lane?"right":null,!e.row.warned&&r){e.row.warned=!0;let c=e.h,h=c.animal?`A ${c.kind}`:Jo[c.kind].say;c.animal&&c.moving?le(`${h} is walking on the tracks! Watch out!`):le(`${h} ahead! Go ${r}!`),it.satBeeps()}}this.dodgePrompt=r}updateRocket(t){let e=this.rocket;if(!e)return;let n=this.aheadMain(e.s),i=e.g.userData;if(e.t+=t,e.state==="wait")this.state==="play"&&n<520&&n>120&&(e.state="count",e.t=0,le("Rocket launch! Five! Four! Three! Two! One! Blast off!"),this.hud.toast("Rocket launch! Look!","\u{1F680}"));else if(e.state==="count"){let r=5-Math.floor(e.t*.95);if(r!==e.shown&&r>=1&&(e.shown=r,this.hud.countdown(String(r)),it.tone(660,{type:"square",peak:.08,rel:.15})),e.t>5.3){e.state="fly",e.t=0,e.vy=0,i.flame.visible=!0,this.hud.countdown("BLAST OFF! \u{1F680}"),it.whoosh(),it.firework(),this.shake=.8,this.addCarrots(5);for(let o of this.riders)o.obj.userData.rig&&(o.obj.userData.rig.mood="cheer")}}else if(e.state==="fly"){e.vy+=t*(6+e.t*6),i.rocket.position.y+=e.vy*t,i.rocket.rotation.z=Math.min(.5,e.t*.02),i.flame.scale.set(1+Math.sin(this.t*40)*.12,1+Math.sin(this.t*33)*.2+Math.min(1.5,e.t*.1),1),i.light.intensity=3e5;let r=i.rocket.getWorldPosition(Uc);e.smoke=(e.smoke||0)-t,e.smoke<=0&&(e.smoke=.05,this.fx.puff(r.x+(this.r()-.5)*6,r.y-6,r.z+(this.r()-.5)*6,{vy:-4,vx:(this.r()-.5)*20,vz:(this.r()-.5)*20,big:3+Math.min(3,e.t*.4)})),e.t<3&&this.r()<.3&&it.chuff(.4),e.t>26&&(e.state="gone",i.rocket.visible=!1,i.light.intensity=0)}else e.state==="gone"&&n>900&&this.main.L-n>700&&(e.state="wait",e.shown=0,i.rocket.position.y=3,i.rocket.rotation.z=0,i.rocket.visible=!0,i.flame.visible=!1)}updateCarrots(t){let e=this.carrotField,n=this.front;for(let r of e.items){if(!r.on)continue;let o=r.x-n.x,a=r.z-n.z,l=r.y-(n.y+2);o*o+a*a<12&&Math.abs(l)<(this.little?3.4:8)&&(r.on=!1,r.back=45,this.addCarrots(1),this.power=Math.min(1,this.power+.07),it.carrot(),this.combo=this.t-(this.comboT||-9)<1.6?(this.combo||0)+1:1,this.comboT=this.t,this.combo>=3&&this.hud.combo(this.combo),this.combo===10&&(this.addCarrots(5,"Carrot party!"),this.hud.toast("CARROT PARTY! +5","\u{1F955}"),le("Carrot party!"),it.fanfare(),this.fx.confettiBurst(r.x,r.y+2,r.z,80,12)),this.fx.sparkle(r.x,r.y,r.z,12,{r:1,g:.6,b:.15},8),this.power>=1&&!this.powerSaid&&(this.powerSaid=!0,le("Super speed is ready!"),this.hud.toast("Super Speed ready!","\u26A1")))}this.power<1&&(this.powerSaid=!1);let i=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let r of e.items){if(!r.on||!r.high)continue;let o=this.aheadMain(r.s);if(o>14&&o<60){i=!0,this.jumpSaidG!==r.group&&this.t-(this.jumpSaidT||-99)>14&&(this.jumpSaidG=r.group,this.jumpSaidT=this.t,le("Jump! Press the button!"));break}}this.jumpPrompt=i,e.update(t);for(let r of this.bunches)r.on?(r.g.position.y+=Math.sin(this.t*1.3+r.s)*.01,r.g.rotation.y=Math.sin(this.t*.5+r.s)*.3):(r.back-=t,r.back<=0&&(r.on=!0,r.g.visible=!0))}updateDecor(t){this.updateTweens(t);for(let e of this.families){let n=e.g.position.distanceTo(this.locoPos);if(e.g.visible=n<320,!e.g.visible)continue;let i=this.aheadMain(e.s);!e.said&&i<150&&i>40&&this.state==="play"&&(e.said=!0,le(e.turtle?"Look! A turtle family! Press the button to say hi!":"Look! A bunny family! Press the button to say hi!")),i>600&&this.main.L-i>200&&(e.said=!1),e.members.forEach((r,o)=>{let a=r.userData.rig;if(a&&(a.mood=n<90?e.jumpT>=0?"cheer":"wave":"look"),Os(r,t),e.jumpT>=0){let l=(e.jumpT-o*.12)/.6;r.position.y=l>0&&l<1?Math.sin(l*Math.PI)*(o>=2?2.2:1.4):0}}),e.jumpT>=0&&(e.jumpT+=t,e.jumpT>1.6&&(e.jumpT=-1))}for(let e of this.critters)if(e.obj.visible&&(e.bunny?(Os(e.obj,t),e.hopT-=t,e.hopT<0&&e.jump<=0&&(e.hopT=1.5+Math.random()*3,e.jump=.01,e.obj.rotation.y+=(Math.random()-.5)*2)):Yo(e.obj,t,!1),e.jump>0)){e.jump+=t/.55;let n=Math.min(1,e.jump),i=Ju.set(Math.sin(e.obj.rotation.y),0,Math.cos(e.obj.rotation.y));e.bunny&&e.obj.position.addScaledVector(i,t*6),e.obj.position.distanceTo(e.home)>25&&(e.obj.rotation.y+=Math.PI);let r=this.world.groundAt(e.obj.position.x,e.obj.position.z);e.obj.position.y=r+Math.sin(n*Math.PI)*2.2,n>=1&&(e.jump=0)}for(let e of this.passengers)if(e.leaveT!==void 0){e.leaveT+=t;let n=e.leaveT/.6;e.obj.scale.setScalar(Math.max(.001,1-n)),n>=1&&(e.obj.parent&&e.obj.parent.remove(e.obj),e.leaveT=void 0,e.state="gone")}this.passengers=this.passengers.filter(e=>e.state!=="gone"),this.fading=(this.fading||[]).filter(e=>{e.t+=t;let n=e.t/.7;return e.o.position.y+=t*2,e.o.scale.setScalar(Math.max(.001,(e.s0||(e.s0=e.o.scale.x))*(1-n))),n>=1?(e.o.parent&&e.o.parent.remove(e.o),!1):!0}),this.floaters&&(this.floaters=this.floaters.filter(e=>(e.t+=t,e.o.position.y+=t*6,e.o.position.x+=Math.sin(e.t*2)*t*2,e.t>8?(e.o.parent&&e.o.parent.remove(e.o),!1):!0)))}cullFar(t){if(this.cullT=(this.cullT||0)-t,this.cullT>0)return;this.cullT=.2;let e=this.cam.position,n=this.camMode===3?380:this.app.renderer.userData.quality==="low"?230:300,i=n*n,r=o=>o.getWorldPosition(Uc).distanceToSquared(e)<i;for(let o of this.critters)o.obj.visible=r(o.obj);for(let o of this.passengers)o.state!=="riding"&&(o.obj.visible=r(o.obj));for(let o of this.rows){let a=this.aheadMain(o.s),l=a<600||this.main.L-a<120;for(let c of o.items)(c.state==="on"||c.state==="leaving")&&(c.obj.visible=l&&r(c.obj))}}updateCamera(t){let e=this.locoPos,n=this.locoFwd,i=Ju.set(n.z,0,-n.x),r=Math.abs(this.v),o=new L,a=new L,l=3.2;if(this.state==="finish"){let f=this.t*.25;o.set(this.midPos.x+Math.cos(f)*55,this.midPos.y+22,this.midPos.z+Math.sin(f)*55),a.copy(this.midPos).y+=4,l=2}else if(this.dwell)o.copy(this.midPos).addScaledVector(i,-30).addScaledVector(n,-2),o.y+=24,a.copy(this.midPos).addScaledVector(i,7),a.y+=1,l=2.2;else if(this.camMode===1)o.copy(e).addScaledVector(n,-62),o.y+=48,a.copy(e).addScaledVector(n,30);else if(this.camMode===3)o.copy(this.midPos).addScaledVector(n,6+r*.6),o.y+=190+r*2,a.copy(this.midPos).addScaledVector(n,6+r*.6),l=2.4;else if(this.camMode===4)this.train.vehicles[0].localToWorld(o.set(-2.3,7.7,-3)),a.copy(o).addScaledVector(n,70).addScaledVector(i,1.6),a.y-=7,l=30;else if(this.camMode===2)o.copy(e).addScaledVector(i,-26).addScaledVector(n,10),o.y+=5,a.copy(this.midPos),a.y+=3;else{let f=Qo.copy(e).addScaledVector(i,-this.latCur*.55);o.copy(f).addScaledVector(n,-(30+r*.45)),o.y+=17+r*.16,a.copy(f).addScaledVector(n,28+r*1),a.y+=1.5;let p=this.rocket;if(p&&(p.state==="count"||p.state==="fly"&&p.t<9)){let v=p.g.userData.rocket.getWorldPosition(Uc);v.y=Math.min(v.y+30,e.y+70),a.lerp(v,.22)}}if(this.state==="intro"){let f=wr(rn((this.introT-.6)/3.4,0,1)),p=Qo.copy(e);p.y+=1300,p.addScaledVector(n,-60),this.camPos.lerpVectors(p,o,f),this.camLook.copy(a)}else this.camPos.x=_n(this.camPos.x,o.x,l,t),this.camPos.y=_n(this.camPos.y,o.y,l,t),this.camPos.z=_n(this.camPos.z,o.z,l,t),this.camLook.x=_n(this.camLook.x,a.x,l*1.6,t),this.camLook.y=_n(this.camLook.y,a.y,l*1.6,t),this.camLook.z=_n(this.camLook.z,a.z,l*1.6,t);let c=this.world.groundAt(this.camPos.x,this.camPos.z);this.camPos.y<c+3&&(this.camPos.y=c+3);let h=this.camMode===4&&!this.dwell&&this.state==="play"?.35:2;if(this.cam.near!==h&&(this.cam.near=h,this.cam.updateProjectionMatrix()),this.cam.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let f=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*f,this.cam.position.y+=(Math.random()-.5)*f,this.cam.position.z+=(Math.random()-.5)*f}let u=this.camMode===3&&this.state==="play"&&!this.dwell;if(this.satK=_n(this.satK||0,u?1:0,3,t),u!==this.satOn&&(this.satOn=u,document.body.classList.toggle("satcam",u)),this.cam.up.set(0,1,0).lerp(Qo.copy(n).setY(0).normalize(),this.satK).normalize(),this.cam.lookAt(this.camLook),u&&(this.satAltT=(this.satAltT||0)-t,this.satAltT<=0)){this.satAltT=.25;let f=this.level,p=f.lat-e.z/111320,v=f.lon+e.x/(111320*Math.cos(f.lat*Math.PI/180));YM().textContent=`${p.toFixed(4)}\xB0${p>=0?"N":"S"}  ${Math.abs(v).toFixed(4)}\xB0${v>=0?"E":"W"}  \xB7  ${Math.round(this.camPos.y-e.y)} m up`}let d=u?44:56+(this.turboT>0?16:r*.12);this.fov=_n(this.fov,d,3,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}finish(){this.state="finish",this.finishT=0,this.throttle=1,this.hud.hint(null),it.fanfare(),le("Hooray! Every mission complete! You are a super train driver!"),this.hud.toast("You did it!","\u{1F3C6}")}fail(){this.state="finish",this.failed=!0,this.finishT=0,this.hud.hint(null),it.oops(),le("Oh no! Out of hearts! Let\u2019s try again!"),this.hud.toast("Out of hearts!","\u{1F494}")}updateFinish(t){if(this.finishT+=t,this.failed){this.finishT>3.2&&this.state==="finish"&&(this.state="results",this.app.results(this,{fail:!0,stars:0,carrots:0,carrotsGot:this.carrotsGot,time:this.time,par:0,bonks:this.bonks,delivered:this.delivered}));return}if(this.fwT=(this.fwT||0)-t,this.fwT<0){this.fwT=.35+Math.random()*.4;let e=Math.random()*6.28,n=this.midPos;this.fx.firework(n.x+Math.cos(e)*60,n.y+50+Math.random()*30,n.z+Math.sin(e)*60),it.firework()}if(this.finishT>6&&this.state==="finish"){this.state="results";let e=this.level,n=e.par*1.35*(this.hard?.85:1)*(this.little?1.4:1),i=1+(this.carrotsGot>=e.carrotGoal?1:0)+(this.bonks<=(this.little?99:1)?1:0),r=this.save,o=r.stars[e.id]||0;r.stars[e.id]=Math.max(o,i),r.carrots+=this.carrots,(!r.best[e.id]||this.time<r.best[e.id])&&(r.best[e.id]=Math.round(this.time)),r.postcards.includes(e.id)||r.postcards.push(e.id),Vi(),this.app.results(this,{stars:i,carrots:this.carrots,carrotsGot:this.carrotsGot,time:this.time,par:n,newBest:i>o,bonks:this.bonks,dodged:this.dodged})}}dispose(){this.unsub&&this.unsub(),this.satEvent.dispose(),document.body.classList.remove("satcam"),this.cam.up.set(0,1,0),this.train.dispose()}};function XM(s){return 1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2)}function qM(s){return{carrots:"Carrot Lane!",beach:"Beach Run!",oasis:"Oasis Loop!",canyon:"Canyon Cutoff!",blossom:"Blossom Lane!",tortoise:"Tortoise Trail!",lights:"Starlight Loop!"}[s]||"Secret path!"}var ju={},Ju=new L,_m=new L,Uc=new L,Qo=new L,YM=()=>document.getElementById("satAlt");var Mm=45,bm={station:.36,telescope:.6,camera:.5,weather:.5},Ku=s=>106+s*.022;function Oc(s,t,e=1){let n=Hi.degToRad(s),i=Hi.degToRad(t);return new L(Math.cos(n)*Math.sin(i)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(i)*e)}var Bc=class{constructor(t){this.renderer=t,this.scene=new Wn,this.scene.background=new Rt(329752),this.camera=new qe(40,1,1,5e4),this.camera.position.set(0,0,330),this.earth=new Et,this.scene.add(this.earth),this.q=new He,this.qWant=new He,this.spin=0,this.camDist=330,this.camWant=330,this.offsetX=0,this.offsetXWant=0,this.t=0;let e=new L(-.5,.45,.75).normalize();this.mat=new Le({uniforms:{map:{value:null},uSun:{value:e},uHas:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vObj; varying vec3 vView;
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
        }`}),this.sphere=new qt(new xe(100,96,64),this.mat),this.earth.add(this.sphere);let n=ie(1024,512),i=n.getContext("2d"),r=i.createImageData(1024,512),o=Mi(5);for(let p=0;p<512;p++)for(let v=0;v<1024;v++){let m=v/1024,g=$n(o,v/70,p/50,5)*(1-m)+$n(o,(v-1024)/70,p/50,5)*m,y=(p*1024+v)*4,_=Math.max(0,Math.min(1,(g-.04)*3.2));r.data[y]=r.data[y+1]=r.data[y+2]=255,r.data[y+3]=_*200}i.putImageData(r,0,0),this.clouds=new qt(new xe(101.6,64,48),new gi({map:ae(n),transparent:!0,depthWrite:!1,opacity:.85})),this.earth.add(this.clouds);let a=new To(16777215,.6),l=new xi(16777215,2.2);l.position.copy(e).multiplyScalar(500),this.scene.add(a,l);let c=new qt(new xe(112,64,48),new Le({side:tn,transparent:!0,depthWrite:!1,blending:Ze,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN; varying vec3 vV; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vV)), 2.2) * 2.6; gl_FragColor = vec4(vec3(0.3,0.6,1.0)*i, i); }"}));this.scene.add(c);let h=new Float32Array(3e3*3),u=Se(3);for(let p=0;p<3e3;p++){let v=new L(u()-.5,u()-.5,u()-.5).normalize().multiplyScalar(8e3+u()*4e3);h.set([v.x,v.y,v.z],p*3)}let d=new ve;d.setAttribute("position",new we(h,3)),this.scene.add(new ei(d,new mi({map:Hn(),size:2.2,sizeAttenuation:!1,transparent:!0,depthWrite:!1}))),this.ringGroup=new Et,this.ringGroup.rotation.set(.35,0,.18),this.scene.add(this.ringGroup);let f=new qt(new $e(132,.5,8,200),new Nt({color:16765503,emissive:16752640,emissiveIntensity:.5,metalness:.6,roughness:.3}));f.rotation.x=Math.PI/2,this.ringGroup.add(f),this.pins=[],this.pinGroup=new Et,this.earth.add(this.pinGroup),this.setLook({}),this.simBase=Date.now(),this.simT0=0,this.simRate=Mm,this.follow=-1,this.satGroup=new Et,this.earth.add(this.satGroup),this.sats=wi.map(p=>{let v=Ac(p.kind,p.color);v.scale.setScalar(bm[p.kind]);let m=180,g=new ve;g.setAttribute("position",new we(new Float32Array(m*3),3)),g.setAttribute("color",new we(new Float32Array(m*4),4));let y=new Ms(g,new Qi({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ze}));y.frustumCulled=!1;let _=$M(p);return this.satGroup.add(v,y,_),{S:p,obj:v,line:y,N:m,tag:_,pos:{}}}),this.lineT=0,fc().then(p=>{try{this.earthPix={d:p.getContext("2d").getImageData(0,0,p.width,p.height).data,w:p.width,h:p.height}}catch{}let v=ae(p,{aniso:8});v.generateMipmaps=!0,this.mat.uniforms.map.value=v,this.mat.uniforms.uHas.value=1})}setLook(t){this.orbitTrain&&(this.ringGroup.remove(this.orbitTrain.group),this.orbitTrain.dispose());let e=new ls({...t,count:Math.min(2,t.count||2)});e.group.scale.setScalar(.42),this.ringGroup.add(e.group),this.orbitTrain=e}setPins(t,e){this.pinGroup.clear(),this.pins=t.map((n,i)=>{let r=new Et,o=Oc(n.lat,n.lon,100);r.position.copy(o),r.lookAt(o.clone().multiplyScalar(2));let a=e[i],l=a.locked?9081766:a.stars?16763176:16736168,c=new qt(new Pt(.25,.25,6,8).rotateX(Math.PI/2),new Nt({color:16777215}));c.position.z=3;let h=new qt(new xe(1.8,20,14),new Nt({color:l,emissive:l,emissiveIntensity:.6,roughness:.3}));h.position.z=6.5;let u=new An(new wn({map:Hn(),color:l,transparent:!0,depthWrite:!1,blending:Ze}));u.scale.set(9,9,1),u.position.z=6.5;let d=new qt(new bo(2.4,3,32),new Rn({color:l,transparent:!0,opacity:.8,side:Oe,depthWrite:!1}));return d.position.z=.3,r.add(c,h,u,d),r.userData={head:h,ring:d,halo:u,i},this.pinGroup.add(r),r})}focus(t,e,{offsetX:n=0,dist:i=330}={}){let r=Hi.degToRad(t),o=Hi.degToRad(e),a=new He().setFromAxisAngle(new L(0,1,0),-o),l=new He().setFromAxisAngle(new L(1,0,0),r);this.qWant.copy(l).multiply(a),this.camWant=i,this.offsetXWant=n,this.idle=!1}idleSpin(){this.idle=!0,this.camWant=380,this.offsetXWant=0}update(t,e=-1){if(this.t+=t,this.idle&&(this.spin+=t*.12,this.qWant.setFromEuler(new hn(.35,this.spin,0))),this.follow>=0){let i=this.sats[this.follow].pos;i.lat!==void 0&&this.focus(i.lat,i.lon,{offsetX:this.followOffset||0,dist:270})}this.q.slerp(this.qWant,1-Math.exp(-t*3.2)),this.earth.quaternion.copy(this.q),this.clouds.rotation.y+=t*.01,this.camDist=_n(this.camDist,this.camWant,2.6,t),this.offsetX=_n(this.offsetX,this.offsetXWant,3,t),this.camera.position.set(this.offsetX,0,this.camDist),this.camera.lookAt(this.offsetX,0,0),this.pins.forEach((i,r)=>{let o=r===e,a=o?1.6+Math.sin(this.t*5)*.15:1;i.scale.setScalar(_n(i.scale.x,a,8,t)),i.userData.head.position.z=6.5+(o?Math.abs(Math.sin(this.t*4))*2.5:0),i.userData.halo.position.z=i.userData.head.position.z,i.userData.ring.scale.setScalar(1+(this.t*.8+r*.3)%1*1.5),i.userData.ring.material.opacity=.8*(1-(this.t*.8+r*.3)%1)}),this.updateSats(t);let n=this.orbitTrain;if(n){let i=this.t*.18,r=132,o=n.offsets();n.vehicles.forEach((a,l)=>{let c=i-o[l]*.42/r;a.position.set(Math.cos(c)*r,.5/.42,-Math.sin(c)*r).divideScalar(.42);let h=c+.01;a.lookAt(new L(Math.cos(h)*r,.5/.42,-Math.sin(h)*r).divideScalar(.42))}),n.animate(t,12,this.t)}}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}simTime(){return this.simBase+(this.t-this.simT0)*1e3*this.simRate}realTime(t){t!==(this.simRate===1)&&(this.simBase=t?Date.now():this.simTime(),this.simT0=this.t,this.simRate=t?1:Mm,this.lineT=0)}isWater(t,e){let n=this.earthPix;if(!n)return null;let i=Math.max(-85,Math.min(85,t))*Math.PI/180,r=Math.floor((e+180)/360*n.w)%n.w,o=Math.floor((.5-Math.log(Math.tan(Math.PI/4+i/2))/(2*Math.PI))*n.h),a=0;for(let[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3]]){let h=(Math.min(n.h-1,Math.max(0,o+c))*n.w+(r+l+n.w)%n.w)*4,u=n.d[h],d=n.d[h+1],f=n.d[h+2];f>u+6&&f>=d-12&&u+d+f<420&&a++}return a>=3}satInfo(t){let e=this.sats[t],n=jo(e.S.el,Date.now());return{...e.S,lat:n.lat,lon:n.lon,alt:n.alt,period:n.period,place:rm(n.lat,n.lon,(i,r)=>this.isWater(i,r))}}updateSats(t){let e=this.simTime(),n={},i=this.earth.quaternion;for(let[r,o]of this.sats.entries()){jo(o.S.el,e,o.pos);let a=Oc(o.pos.lat,o.pos.lon,Ku(o.pos.alt));jo(o.S.el,e+2e4,n);let l=Oc(n.lat,n.lon,Ku(n.alt));o.obj.position.copy(a);let c=a.clone().applyQuaternion(i),h=l.clone().applyQuaternion(i);o.obj.up.copy(c).normalize(),o.obj.lookAt(h);let u=r===this.follow,d=bm[o.S.kind]*(u?1.7:1);o.obj.scale.setScalar(_n(o.obj.scale.x,d,6,t)),Rc(o.obj,this.t),o.tag.position.copy(a).multiplyScalar(1+6/a.length()*(u?1.6:1)),o.tag.scale.set(u?15:7,u?3.75:1.75,1),o.tag.material.opacity=this.follow<0||u?1:.45,o.line.material.opacity=this.follow<0?.55:u?1:.18}if(this.lineT-=t,!(this.lineT>0)){this.lineT=.5;for(let r of this.sats){let o=r.pos.period*6e4,a=r.line.geometry.attributes.position,l=r.line.geometry.attributes.color,c=new Rt(r.S.color);for(let h=0;h<r.N;h++){let u=h/(r.N-1);jo(r.S.el,e+(u-.35)*o,n);let d=Oc(n.lat,n.lon,Ku(n.alt));a.setXYZ(h,d.x,d.y,d.z);let f=u<.35?Math.pow(u/.35,2):1-Math.pow((u-.35)/.65,.7);l.setXYZW(h,c.r,c.g,c.b,f)}a.needsUpdate=l.needsUpdate=!0}}}pinWorld(t){return this.pins[t].userData.head.getWorldPosition(new L)}};function $M(s){let t=ie(512,128),e=t.getContext("2d");e.font="600 56px Fredoka, sans-serif";let n=`${s.emoji} ${s.name}`,i=Math.min(500,e.measureText(n).width+50);e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.roundRect((512-i)/2,20,i,88,44),e.fill(),e.fillStyle="#"+new Rt(s.color).getHexString(),e.fillRect((512-i)/2+30,98,i-60,6),e.fillStyle="#2a1f5c",e.textAlign="center",e.textBaseline="middle",e.fillText(n,256,66);let r=new An(new wn({map:ae(t),transparent:!0,depthWrite:!1}));return r.center.set(.5,0),r.renderOrder=5,r}var Sm=[{cat:"engine",label:"Engine",items:Object.keys(Gi).map((s,t)=>({v:s,cost:t<2?0:s==="gold"?120:25+t*5,swatch:Gi[s]}))},{cat:"cars",label:"Cars",items:Object.keys(Gi).map((s,t)=>({v:s,cost:s==="blue"||s==="red"?0:s==="gold"?100:20+t*4,swatch:Gi[s]}))},{cat:"chimney",label:"Chimney",items:[{v:"classic",cost:0,icon:"\u{1F3A9}"},{v:"funnel",cost:30,icon:"\u{1F366}"},{v:"tall",cost:30,icon:"\u{1F56F}\uFE0F"},{v:"star",cost:80,icon:"\u2B50"},{v:"gold",cost:60,icon:"\u{1F451}"}]},{cat:"count",label:"Cars",items:[{v:1,cost:0,icon:"1\uFE0F\u20E3"},{v:2,cost:0,icon:"2\uFE0F\u20E3"},{v:3,cost:60,icon:"3\uFE0F\u20E3"},{v:4,cost:150,icon:"4\uFE0F\u20E3"}]},{cat:"steam",label:"Steam",items:[{v:"white",cost:0,icon:"\u2601\uFE0F"},{v:"pink",cost:40,icon:"\u{1FA77}"},{v:"blue",cost:40,icon:"\u{1F499}"},{v:"rainbow",cost:120,icon:"\u{1F308}"}]},{cat:"face",label:"Face",items:[{v:!0,cost:0,icon:"\u{1F60A}"},{v:!1,cost:0,icon:"\u2699\uFE0F"}]},{cat:"driver",label:"Driver",items:[{v:"white",cost:0,icon:"\u{1F430}"},{v:"brown",cost:20,icon:"\u{1F90E}"},{v:"grey",cost:20,icon:"\u{1FA76}"},{v:"pink",cost:30,icon:"\u{1F338}"},{v:"choc",cost:30,icon:"\u{1F36B}"}]}],kc=class{constructor(){this.scene=new Wn;let t=ie(4,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fd3ff"),n.addColorStop(.6,"#d7f0ff"),n.addColorStop(1,"#fff4e0"),e.fillStyle=n,e.fillRect(0,0,4,256),this.scene.background=ae(t),this.camera=new qe(36,1,1,2e3),this.scene.add(new ws(16777215,11584734,1.2));let i=new xi(16777215,2.6);i.position.set(40,60,30),i.castShadow=!0,i.shadow.mapSize.set(1024,1024);let r=i.shadow.camera;r.left=r.bottom=-40,r.right=r.top=40,this.scene.add(i);let o=new xi(16767472,1.2);o.position.set(-40,20,-40),this.scene.add(o),this.table=new Et;let a=new qt(new Pt(34,35,2,64),new Nt({color:16777215,roughness:.4}));a.position.y=-1,a.receiveShadow=!0,this.table.add(a);let l=new qt(new $e(34.2,.6,8,64),new Nt({color:16743107,emissive:16743107,emissiveIntensity:.3}));l.rotation.x=Math.PI/2,l.position.y=-.4,this.table.add(l);let c=new Nt({color:13225686,metalness:.8,roughness:.3});for(let u of[-1.5,1.5]){let d=new qt(new Fe(.4,.5,66),c);d.position.set(u,.5,0),this.table.add(d)}for(let u=-32;u<=32;u+=1.8){let d=new qt(new Fe(4.8,.36,.9),new Nt({color:8014378}));d.position.set(0,.18,u),this.table.add(d)}this.scene.add(this.table),this.sparkles=new ei(new ve,new mi({map:Hn(),size:3,transparent:!0,depthWrite:!1,blending:Ze,color:16773800}));let h=new Float32Array(360);for(let u=0;u<120;u++)h.set([(Math.random()-.5)*120,Math.random()*50,(Math.random()-.5)*120-20],u*3);this.sparkles.geometry.setAttribute("position",new we(h,3)),this.scene.add(this.sparkles),this.t=0,this.pop=1}setLook(t){this.train&&(this.table.remove(this.train.group),this.train.dispose()),this.train=new ls(t);let e=this.train.offsets(),n=e[e.length-1]+this.train.vehicles[this.train.vehicles.length-1].userData.len/2;this.train.vehicles.forEach((i,r)=>{i.position.set(0,.75,n/2-e[r])}),this.table.add(this.train.group),this.pop=0}update(t){this.t+=t,this.table.rotation.y+=t*.35,this.pop=Math.min(1,this.pop+t*3);let e=1+Math.sin(this.pop*Math.PI)*.06;this.train&&(this.train.group.scale.set(e,e,e),this.train.animate(t,4,this.t)),this.sparkles.rotation.y+=t*.05,this.camera.position.set(-18,28,78),this.camera.lookAt(-14,4,0)}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var zc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Hc=class{constructor(t,{samples:e=4}={}){this.R=t,this.on=!0,this.strength=.55,this.threshold=.82,this.vignette=.28;let n={type:In,depthBuffer:!1,stencilBuffer:!1};this.rt=new pn(4,4,{type:In,samples:e,depthBuffer:!0,stencilBuffer:!1}),this.mips=[0,1,2].map(()=>new pn(4,4,n)),this.ups=[0,1].map(()=>new pn(4,4,n)),this.cam=new As(-1,1,1,-1,0,1),this.quad=new qt(new Qe(2,2)),this.quad.frustumCulled=!1,this.scene=new Wn,this.scene.add(this.quad),this.bright=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new rt},uThr:{value:1},uExp:{value:1}},vertexShader:zc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uExp; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
                 + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          c = min(c * 0.25 * uExp, vec3(16.0));
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float k = smoothstep(uThr, uThr * 1.6, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.down=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new rt}},vertexShader:zc,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          gl_FragColor = vec4(c / 8.0, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.up=new Le({uniforms:{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new rt}},vertexShader:zc,fragmentShader:`uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec2 t = uTexel;
          vec3 c = texture2D(tSrc, vUv + vec2(-2.0, 0.0) * t).rgb + texture2D(tSrc, vUv + vec2(2.0, 0.0) * t).rgb
                 + texture2D(tSrc, vUv + vec2(0.0, -2.0) * t).rgb + texture2D(tSrc, vUv + vec2(0.0, 2.0) * t).rgb;
          c += (texture2D(tSrc, vUv + vec2(-1.0, -1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * t).rgb
              + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * t).rgb) * 2.0;
          gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.final=new Le({uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:.5},uVig:{value:.3},uSat:{value:1.08},uAspect:{value:1},uTexel:{value:new rt},uSharp:{value:.45}},vertexShader:zc,fragmentShader:`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; uniform float uVig; uniform float uSat; uniform float uAspect;
        uniform vec2 uTexel; uniform float uSharp;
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
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1})}setSize(t,e){t=Math.max(4,Math.floor(t)),e=Math.max(4,Math.floor(e)),this.w=t,this.h=e,this.rt.setSize(t,e);let n=t,i=e;for(let r=0;r<3;r++)n=Math.max(2,Math.floor(n/(r===0?4:2))),i=Math.max(2,Math.floor(i/(r===0?4:2))),this.mips[r].setSize(n,i),r<2&&this.ups[r].setSize(n,i);this.final.uniforms.uAspect.value=t/e,this.final.uniforms.uTexel.value.set(1/t,1/e)}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e){let n=this.R,i=n.getDrawingBufferSize(ZM);(i.x!==this.w||i.y!==this.h)&&this.setSize(i.x,i.y);let r=n.autoClear;n.setRenderTarget(this.rt),n.render(t,e);let o=this.bright.uniforms;o.tSrc.value=this.rt.texture,o.uTexel.value.set(1/this.w,1/this.h),o.uThr.value=this.threshold,o.uExp.value=n.toneMappingExposure,this.pass(this.bright,this.mips[0]);for(let l=1;l<3;l++){let c=this.mips[l-1];this.down.uniforms.tSrc.value=c.texture,this.down.uniforms.uTexel.value.set(1/c.width,1/c.height),this.pass(this.down,this.mips[l])}this.up.uniforms.tSrc.value=this.mips[2].texture,this.up.uniforms.tAdd.value=this.mips[1].texture,this.up.uniforms.uTexel.value.set(1/this.mips[2].width,1/this.mips[2].height),this.pass(this.up,this.ups[1]),this.up.uniforms.tSrc.value=this.ups[1].texture,this.up.uniforms.tAdd.value=this.mips[0].texture,this.up.uniforms.uTexel.value.set(1/this.ups[1].width,1/this.ups[1].height),this.pass(this.up,this.ups[0]);let a=this.final.uniforms;a.tScene.value=this.rt.texture,a.tBloom.value=this.ups[0].texture,a.uStrength.value=this.strength,a.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r}dispose(){for(let t of[this.rt,...this.mips,...this.ups])t.dispose()}},ZM=new rt;var Em=["Tip: press \u25BC near a glowing ring to stop at the station.","Tip: toot the horn to say hi to animals on the track!","Tip: collect carrots to fill up SUPER SPEED \u26A1","Tip: at a fork, pick \u25C0 or \u25B6 \u2014 rainbow paths have extra carrots!","Tip: balloons near the track pop when you toot!","Tip: red light? Stop and wait for green!","Every place is a real place on Earth, from a satellite!"],Gc=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent),Qu=class{constructor(){let t=et("gl");this.renderer=new oc({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});let e=this.renderer;e.outputColorSpace=Ge,e.toneMapping=Ao,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Rs;let n=Gc||/Mali|Adreno \(TM\) [1-5]/i.test(this.gpuName());e.userData={quality:n?"low":"high"},this.maxDpr=Gc?1:Math.min(window.devicePixelRatio||1,2),this.scale=1,this.camera=new qe(58,1,2,6e4),this.post=new Hc(e,{samples:Gc||n?2:4}),this.post.on=!/[?&]nopost/.test(location.search),this.hud=new Lc,this.nav=new Ic,this.globe=new Bc(e),this.garage=null,this.album=new Dc(this),sm(),this.mode="boot",this.level=-1,this.sel=0,this.who=null,this.frames=[],Gc&&document.body.classList.add("tv");let i=Lr();it.musicOn=i.music,it.sfxOn=i.sfx,window.addEventListener("resize",()=>this.resize()),this.resize(),Un.on(()=>it.unlock()),window.addEventListener("pointerdown",()=>it.unlock(),{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.state==="play"&&this.pause(this.game),it.ctx&&(document.hidden?it.ctx.suspend():it.ctx.resume())}),window.onHidden=()=>this.game&&this.game.state==="play"&&!this.game.paused&&this.pause(this.game),this.last=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),this.boot(),window.BX=this}gpuName(){try{let t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{return""}}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.maxDpr*this.scale),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.globe.setSize(t,e),this.garage&&this.garage.setSize(t,e),this.viewH=e*this.maxDpr*this.scale}async boot(){ai("loading"),et("loadTip").textContent="Every place in this game is a real place on Earth, seen from space!",et("loadPlace").textContent="Getting the train ready\u2026";let t=0;await Promise.race([fc(()=>this.progress(++t/64)),Ar(9e3)]),this.progress(1),await Ar(250),this.title()}progress(t){et("loadFill").style.width=`${Math.round(t*100)}%`,et("loadTrain").style.left=`calc(${Math.round(t*100)}% - 2.5em)`}title(){this.mode="title",this.globe.idleSpin(),this.globe.setPins(Tn,Tn.map(()=>({}))),ai("title");let t=et("profileCards");t.innerHTML="";let e={addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"},n=Xu.map(l=>{let c=cs(l.id),h=document.createElement("button");return h.className="card",h.innerHTML=`<div class="face">${e[l.id]||"\u{1F430}"}</div><div class="nm">${l.name}</div><div class="bl">${l.blurb}</div><div class="st">\u2B50 ${qu(c)} &nbsp; \u{1F955} ${c.carrots}</div>`,h.onclick=()=>{it.unlock(),it.cheer(),this.who=l,em(l.id),le(`Hi ${l.name}! Where should we go?`),this.map()},t.appendChild(h),h}),i=l=>et("btnMusic").classList.toggle("off",!l),r=l=>et("btnSfx").classList.toggle("off",!l);i(it.musicOn),r(it.sfxOn),et("btnMusic").onclick=()=>{it.unlock(),it.setMusic(!it.musicOn),Lr().music=it.musicOn,Vi(),i(it.musicOn),it.musicOn&&this.menuMusic(!0)},et("btnSfx").onclick=()=>{it.setSfx(!it.sfxOn),Lr().sfx=it.sfxOn,Vi(),r(it.sfxOn)};let o=tm(),a=Math.max(0,Xu.findIndex(l=>l.id===o));this.nav.set([...n,et("btnMusic"),et("btnSfx")],a,{onBack:()=>window.BunnyNative&&window.BunnyNative.exit&&window.BunnyNative.exit()}),this.menuMusic()}menuMusic(t){it.ctx&&(this.musicFor==="menu"&&!t||(this.musicFor="menu",it.play({key:0,tempo:118,voice:"marimba"})))}levelState(){let t=cs(this.who.id);return Tn.map((e,n)=>({stars:t.stars[e.id]||0,locked:this.who.mode!=="little"&&n>0&&!t.stars[Tn[n-1].id]}))}map(){this.mode="map",this.disposeLevel(),ai("map");let t=cs(this.who.id);this.globe.setLook(t.look);let e=this.levelState();if(this.globe.setPins(Tn,e),et("mapWho").textContent=`${{addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"}[this.who.id]||"\u{1F430}"} ${this.who.name}`,et("mapCarrots").textContent=t.carrots,et("mapStars").textContent=qu(t),this.sel<0||this.sel>=Tn.length||e[this.sel].locked){let i=e.findIndex(r=>!r.locked&&!r.stars);i<0&&(i=e.map(r=>!r.locked).lastIndexOf(!0)),this.sel=Math.max(0,i)}this.select(this.sel,!0),et("mapPrev").onclick=()=>this.select(this.sel-1),et("mapNext").onclick=()=>this.select(this.sel+1),et("mapGo").onclick=()=>this.go(),et("mapBack").onclick=()=>this.title(),et("mapGarage").onclick=()=>this.openGarage(),et("mapSat").onclick=()=>this.nextSat(),et("mapAlbum").onclick=()=>this.album.open(this.who,()=>this.map()),this.satOff();let n=[6,3,4,5];this.mapTop=this.mapTop??1,this.nav.set([et("mapGo"),et("mapPrev"),et("mapNext"),et("mapSat"),et("mapAlbum"),et("mapGarage"),et("mapBack")],0,{custom:i=>{let r=this.nav,o=r.i>=3;if(!["up","down","left","right"].includes(i))return!1;if(!o)return i==="left"||i==="right"?(this.select(this.sel+(i==="left"?-1:1)),r.focus(0)):i==="up"&&(it.move(),r.focus(n[this.mapTop])),!0;if(i==="down")it.move(),r.focus(0);else if(i==="left"||i==="right"){let a=n.indexOf(r.i),l=Math.max(0,Math.min(n.length-1,a+(i==="left"?-1:1)));l!==a&&(it.move(),this.mapTop=l,r.focus(n[l]))}return!0},onBack:()=>this.title()}),this.menuMusic()}nextSat(){let t=this.globe,e=(t.follow+1)%wi.length;t.follow=e,t.realTime(!0);let n=window.innerHeight>window.innerWidth;t.followOffset=n?0:-60;let i=t.satInfo(e);et("map").classList.add("sat");let r=et("satCard");r.classList.remove("on"),r.offsetWidth,r.classList.add("on"),et("scEmoji").textContent=i.emoji,et("scName").textContent=i.name,et("scWhere").textContent=`Right now it's over ${i.place}!`,et("scFact").textContent=i.fact;let o=Math.round(2*Math.PI*(6371+i.alt)/(i.period/60)*.621);et("scMeta").textContent=`${Math.round(i.alt*.621)} miles up \xB7 ${o.toLocaleString()} mph \xB7 once around the Earth every ${Math.round(i.period)} minutes`,it.whoosh(),le(`This is ${i.name==="WorldView-3"?"World View 3":i.name}! Right now it's over ${i.place}! ${i.fact}`)}satOff(){this.globe.follow=-1,this.globe.realTime(!1),et("map").classList.remove("sat"),et("satCard").classList.remove("on")}select(t,e){this.globe.follow>=0&&this.satOff();let n=Tn.length;this.sel=(t%n+n)%n;let i=Tn[this.sel],r=this.levelState()[this.sel],o=window.innerHeight>window.innerWidth;this.globe.focus(i.lat,i.lon,{offsetX:o?0:-75,dist:o?420:300});let a=et("placeCard");a.classList.remove("pop"),a.offsetWidth,a.classList.add("pop"),a.classList.toggle("locked",r.locked),et("pcImg").src=Pu(i.lat,i.lon,15),et("pcFlag").textContent=i.flag,et("pcName").textContent=i.name,et("pcPlace").textContent=i.place,et("pcStars").innerHTML=[0,1,2].map(c=>`<span class="${c<r.stars?"":"no"}">\u2B50</span>`).join("");let l=cs(this.who.id).best[i.id];et("pcMeta").textContent=`${Math.min(5,Math.max(3,Math.round(i.goal/2)))} family missions \xB7 ${i.stations} stations${l?` \xB7 best ${jM(l)}`:""}`,et("mapGo").disabled=r.locked,e||(it.move(),le(i.name))}async go(){if(this.levelState()[this.sel].locked){it.oops();return}this.nav.off(),this.satOff(),it.whistle(!0);let e=Tn[this.sel];this.globe.camWant=150,this.globe.offsetXWant=0,await Ar(700),et("fade").classList.add("on"),await Ar(600),await this.startLevel(this.sel)}async startLevel(t){this.nav.off(),this.disposeLevel();let e=Tn[t];this.level=t,this.mode="loading",ai("loading"),et("fade").classList.remove("on"),et("loadPlace").textContent=`Flying to ${e.place}\u2026 ${e.flag}`,et("loadTip").textContent=Em[Math.floor(Math.random()*Em.length)],this.progress(0),it.stopMusic(),this.musicFor=null,le(`Let's go to ${e.name}!`);let n=performance.now(),i=await Vp(e,this.renderer,o=>this.progress(o*.9));this.world=i,this.renderer.toneMappingExposure=i.T.exposure,this.game=new Fc(this,e,this.who,i),this.progress(.95),await this.precompile(i.scene),this.progress(1);let r=1400-(performance.now()-n);r>0&&await Ar(r),this.mode="level",ai("hud"),it.play(e.music),this.musicFor=e.id,setTimeout(()=>le(e.intro),900),i.online||this.hud.toast("No internet: using a pretend map","\u{1F4E1}")}async precompile(t){let e=[];t.traverse(n=>{n.visible||(e.push(n),n.visible=!0)});try{this.renderer.compileAsync?await this.renderer.compileAsync(t,this.camera):this.renderer.compile(t,this.camera),this.renderFrame(t,this.camera)}catch{}for(let n of e)n.visible=!1}disposeLevel(){this.game&&(this.game.dispose(),this.game=null),this.world&&(this.world.dispose(),this.world=null),this.renderer.toneMappingExposure=1}pause(t){t.paused=!0,it.duck(.3),ai("pause");let e=()=>{et("pMusic").classList.toggle("off",!it.musicOn),et("pSfx").classList.toggle("off",!it.sfxOn)};e();let n=()=>{Wi("pause"),this.nav.off(),setTimeout(()=>{t.paused=!1,this.last=performance.now()},0),it.duck(1)};et("pResume").onclick=n,et("pRestart").onclick=()=>{Wi("pause"),this.nav.off(),this.startLevel(this.level)},et("pMap").onclick=()=>{Wi("pause"),this.map()},et("pMusic").onclick=()=>{it.setMusic(!it.musicOn),Lr().music=it.musicOn,Vi(),e()},et("pSfx").onclick=()=>{it.setSfx(!it.sfxOn),Lr().sfx=it.sfxOn,Vi(),e()},this.nav.set([et("pResume"),et("pRestart"),et("pMap"),et("pMusic"),et("pSfx")],0,{onBack:n})}results(t,e){ai("results");let n=t.level;et("rTitle").textContent=e.fail?"Oh no! Out of hearts":["Hooray!","Amazing!","Super Star Engineer!"][e.stars-1];let i=et("rStars").children;for(let a=0;a<3;a++)i[a].className="",setTimeout(()=>{i[a].className="in"+(a<e.stars?" got":""),a<e.stars&&it.star(a)},500+a*450);let r=t.little||e.bonks<=1;et("rGoals").innerHTML=e.fail?`<div>\u2B50 ${e.delivered}/${t.goal} missions</div><div>\u{1F4A5} ${e.bonks} bumps</div><div class="ok">\u{1F4A1} Watch the Satellite Scout!</div>`:`<div class="ok">\u2705 Every mission complete</div><div class="${e.carrotsGot>=n.carrotGoal?"ok":""}">\u{1F955} ${e.carrotsGot}/${n.carrotGoal} carrots</div><div class="${r?"ok":""}">\u{1F4A5} ${t.little?"Bumps are OK!":`${e.bonks} bump${e.bonks===1?"":"s"} (1 or less)`}</div>`,et("rStats").textContent=e.fail?"Try again: dodge with \u25C0 \u25B6":`+${e.carrots} carrots for the Train Shed!${e.dodged?`  \xB7  ${e.dodged} dodges`:""}`,et("rPostcard").style.backgroundImage=`url(${Pu(n.lat,n.lon,14)})`,et("rPostcard").textContent=`${n.flag} Postcard from ${n.name}`;let o=this.level+1<Tn.length&&!e.fail;et("rNext").style.display=o?"":"none",et("rNext").onclick=()=>{Wi("results"),this.sel=this.level+1,this.startLevel(this.level+1)},et("rAgain").onclick=()=>{Wi("results"),this.startLevel(this.level)},et("rMap").onclick=()=>{Wi("results"),!o&&!e.fail&&(this.sel=0),this.map()},this.nav.set(o?[et("rNext"),et("rAgain"),et("rMap")]:[et("rAgain"),et("rMap")],0,{onBack:()=>et("rMap").click()}),!e.fail&&setTimeout(()=>le(e.stars===3?"Three stars! You are a super star engineer!":`You got ${e.stars} star${e.stars>1?"s":""}! Great driving!`),1800)}openGarage(){this.mode="garage",this.garage||(this.garage=new kc,this.garage.setSize(window.innerWidth,window.innerHeight));let t=cs(this.who.id);this.garage.setLook(t.look),ai("garage"),le("The train shed! Make your train fancy!");let e=()=>{et("garCarrots").textContent=t.carrots;let r=et("shop");r.innerHTML="";let o=[];for(let a of Sm){let l=document.createElement("div");l.className="shoprow",l.innerHTML=`<h3>${a.label}</h3>`;let c=document.createElement("div");c.className="items";for(let h of a.items){let u=`${a.cat}:${h.v}`,d=h.cost===0||t.owned.includes(u),f=t.look[a.cat]===h.v,p=document.createElement("button");p.className="item"+(f?" on":"")+(!d&&t.carrots<h.cost?" cant":""),p.innerHTML=(h.swatch!==void 0?`<div class="sw" style="background:${Ns(h.swatch)}"></div>`:h.icon)+(d?"":`<span class="price">\u{1F955}${h.cost}</span>`),p.onclick=()=>{if(d)it.click();else{if(t.carrots<h.cost){it.oops(),le("You need more carrots!");return}t.carrots-=h.cost,t.owned.push(u),it.cheer()}t.look[a.cat]=h.v,Vi(),this.garage.setLook(t.look);let v=o.indexOf(p);e(),this.nav.set(this.shopItems,v,i)},c.appendChild(p),o.push(p)}l.appendChild(c),r.appendChild(l)}this.shopItems=[...o,et("garBack")]},n=()=>{this.globe.setLook(t.look),this.map()},i={onBack:n};e(),et("garBack").onclick=n,this.nav.set(this.shopItems,0,i)}loop(t){requestAnimationFrame(this.loop);let e=(t-this.last)/1e3;if(this.last=t,e>.1&&(e=.1),e<=0)return;e*=this.timeScale||1,Un.poll();let n=this.renderer;this.mode==="level"&&this.game?(this.game.update(e),this.looks(this.world.T.night?"night":"day"),this.renderFrame(this.world.scene,this.camera)):this.mode==="garage"?(this.garage.update(e),this.looks("menu"),this.renderFrame(this.garage.scene,this.garage.camera)):(this.mode==="title"||this.mode==="map"||this.mode==="boot"||this.mode==="album")&&(this.globe.update(e,this.mode==="map"?this.sel:-1),this.looks("globe"),this.renderFrame(this.globe.scene,this.globe.camera)),this.adapt(e)}looks(t){if(this.lookKind===t)return;this.lookKind=t;let e=this.post,n={globe:[.5,.9,.3],menu:[.35,1.2,.2],day:[.35,1.7,.2],night:[.7,1.25,.3]}[t];[e.strength,e.threshold,e.vignette]=n}renderFrame(t,e){this.post&&this.post.on?this.post.render(t,e):this.renderer.render(t,e)}adapt(t){if(this.frames.push(t),this.frames.length<45)return;let e=this.frames.reduce((i,r)=>i+r,0)/this.frames.length;this.frames.length=0;let n=this.scale;if(e>1/45&&n<=.8&&this.post.on&&this.mode==="level"){this.post.on=!1,this.slowStrikes=0;return}e>1/45&&n>.6?n=Math.max(.6,n-.1):e<1/58&&n<1&&(n=Math.min(1,n+.05)),n!==this.scale&&(this.scale=n,this.resize())}};function jM(s){return s=Math.round(s),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}new Qu;})();
