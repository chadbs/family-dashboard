(()=>{var Ad=0,Wh=1,Rd=2;var Do=1,Sc=2,wr=3,Ai=0,sn=1,Re=2,Us=0,fs=1,Fe=2,Xh=3,qh=4,Cd=5;var Os=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Fd=201,Ud=202,Od=203,Yh=204,$h=205,kd=206,Bd=207,Hd=208,zd=209,Gd=210,Vd=211,Wd=212,Xd=213,qd=214,Ha=0,za=1,Ga=2,pr=3,Va=4,Wa=5,Xa=6,qa=7,Ec=0,Yd=1,$d=2,Ri=0,Zh=1,jh=2,Jh=3,No=4,Kh=5,Qh=6,tu=7;var eu=300,ks=301,Tr=302,wc=303,Tc=304,Mi=1e3,_i=1001,Ya=1002,fn=1003,Zd=1004;var Fo=1005;var Pn=1006,Ac=1007;var Vn=1008;var Fn=1009,nu=1010,iu=1011,Ar=1012,Rc=1013,ui=1014,Jn=1015,In=1016,Cc=1017,Pc=1018,Bs=1020,su=35902,ru=35899,ou=1021,au=1022,fi=1023,Wi=1026,Yi=1027,Ic=1028,Lc=1029,ds=1030,Dc=1031;var Nc=1033,Uo=33776,Oo=33777,ko=33778,Bo=33779,Fc=35840,Uc=35841,Oc=35842,kc=35843,Bc=36196,Hc=37492,zc=37496,Gc=37488,Vc=37489,Ho=37490,Wc=37491,Xc=37808,qc=37809,Yc=37810,$c=37811,Zc=37812,jc=37813,Jc=37814,Kc=37815,Qc=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,cl=36283,ll=36284,zo=36285,hl=36286;var no=2300,$a=2301,ka=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var jd=3200;var Go=0,Jd=1,di="",Xe="srgb",io="srgb-linear",so="linear",Ie="srgb";var Ba=7680;var Kd=519,Qd=512,tp=513,ep=514,cu=515,np=516,ip=517,lu=518,hu=519,uu=35044,Vo=35048;var fu="300 es",qn=2e3,mr=2001;function bm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sp(){let s=ro("canvas");return s.style.display="block",s}var Hf={},gr=null;function oo(...s){let t="THREE."+s.shift();gr?gr("log",t,...s):console.log(t,...s)}function rp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=rp(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=rp(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rs(...s){let t=s.join(" ");t in Hf||(Hf[t]=!0,ee(...s))}function op(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ap={[Ha]:Ha,[Ga]:Xa,[Va]:Va,[pr]:Wa,[za]:za,[Xa]:Ga,[qa]:qa,[Wa]:pr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Kr=Math.PI/180,Cs=180/Math.PI;function $i(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function me(s,t,e){return Math.max(t,Math.min(e,s))}function du(s,t){return(s%t+t)%t}function Em(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function wm(s,t,e){return s!==t?(e-s)/(t-s):0}function Qr(s,t,e){return(1-e)*s+e*t}function Tm(s,t,e,n){return Qr(s,t,1-Math.exp(-e*n))}function Am(s,t=1){return t-Math.abs(du(s,t*2)-t)}function Rm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Pm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Im(s,t){return s+Math.random()*(t-s)}function Lm(s){return s*(.5-Math.random())}function Dm(s){s!==void 0&&(zf=s);let t=zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nm(s){return s*Kr}function Fm(s){return s*Cs}function Um(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Om(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function km(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*u,a*l);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(s,t){if(t.constructor===Float32Array)return s;let e=ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gu(s,t){if(t.constructor===Float32Array)return s;let e=ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Zi={DEG2RAD:Kr,RAD2DEG:Cs,generateUUID:$i,clamp:me,euclideanModulo:du,mapLinear:Em,inverseLerp:wm,lerp:Qr,damp:Tm,pingpong:Am,smoothstep:Rm,smootherstep:Cm,randInt:Pm,randFloat:Im,randFloatSpread:Lm,seededRandom:Dm,degToRad:Nm,radToDeg:Fm,isPowerOfTwo:Um,ceilPowerOfTwo:Om,floorPowerOfTwo:pu,setQuaternionFromProperEuler:km,normalize:gu,denormalize:mu},bu=class bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var ct=bu,We=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==f||l!==d||u!==p){let g=c*f+l*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+x*a}else{c=c*m+f*a,l=l*m+d*a,u=u*m+p*a,h=h*m+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var L=Su,rh=new L,Gf=new We,Eu=class Eu{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],M=i[4],_=i[7],E=i[2],S=i[5],v=i[8];return r[0]=o*x+a*y+c*E,r[3]=o*g+a*M+c*S,r[6]=o*m+a*_+c*v,r[1]=l*x+u*y+h*E,r[4]=l*g+u*M+h*S,r[7]=l*m+u*_+h*v,r[2]=f*x+d*y+p*E,r[5]=f*g+d*M+p*S,r[8]=f*m+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=e*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*l-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(u*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eu.prototype.isMatrix3=!0;var ae=Eu,oh=new ae,Vf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let s={enabled:!0,workingColorSpace:io,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?so:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[io]:{primaries:t,whitePoint:n,transfer:so,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var Ee=Bm();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=ro("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ah(i[o].image)):r.push(ah(i[o]))}else r=ah(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var zm=0,ch=new L,yn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_i,i=_i,r=Pn,o=Vn,a=fi,c=Fn,l=s.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=$i(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=eu;yn.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,E=(m+1)/2,S=(u+f)/4,v=(h+x)/4,b=(p+g)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=v/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=v/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var qe=wu,ja=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bc=class bc{constructor(t,e,n,i,r,o,a,c,l,u,h,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,h,f,d,p,x,g)}set(t,e,n,i,r,o,a,c,l,u,h,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Vm)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),ca.crossVectors(Bn,es),i[0]=es.x,i[4]=ca.x,i[8]=Bn.x,i[1]=es.y,i[5]=ca.y,i[9]=Bn.y,i[2]=es.z,i[6]=ca.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],_=n[11],E=n[15],S=i[0],v=i[4],b=i[8],C=i[12],A=i[1],T=i[5],I=i[9],N=i[13],P=i[2],O=i[6],z=i[10],H=i[14],rt=i[3],V=i[7],it=i[11],et=i[15];return r[0]=o*S+a*A+c*P+l*rt,r[4]=o*v+a*T+c*O+l*V,r[8]=o*b+a*I+c*z+l*it,r[12]=o*C+a*N+c*H+l*et,r[1]=u*S+h*A+f*P+d*rt,r[5]=u*v+h*T+f*O+d*V,r[9]=u*b+h*I+f*z+d*it,r[13]=u*C+h*N+f*H+d*et,r[2]=p*S+x*A+g*P+m*rt,r[6]=p*v+x*T+g*O+m*V,r[10]=p*b+x*I+g*z+m*it,r[14]=p*C+x*N+g*H+m*et,r[3]=y*S+M*A+_*P+E*rt,r[7]=y*v+M*T+_*O+E*V,r[11]=y*b+M*I+_*z+E*it,r[15]=y*C+M*N+_*H+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=c*d-l*f,M=a*d-l*h,_=a*f-c*h,E=o*d-l*u,S=o*f-c*u,v=o*h-a*u;return e*(x*y-g*M+m*_)-n*(p*y-g*E+m*S)+i*(p*M-x*E+m*v)-r*(p*_-x*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+i*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,M=e*c-i*o,_=e*l-r*o,E=n*c-i*a,S=n*l-r*a,v=i*l-r*c,b=u*x-h*p,C=u*g-f*p,A=u*m-d*p,T=h*g-f*x,I=h*m-d*x,N=f*m-d*g,P=y*N-M*I+_*T+E*A-S*C+v*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*N-c*I+l*T)*O,t[1]=(i*I-n*N-r*T)*O,t[2]=(x*v-g*S+m*E)*O,t[3]=(f*S-h*v-d*E)*O,t[4]=(c*A-o*N-l*C)*O,t[5]=(e*N-i*A+r*C)*O,t[6]=(g*_-p*v-m*M)*O,t[7]=(u*v-f*_+d*M)*O,t[8]=(o*I-a*A+l*b)*O,t[9]=(n*A-e*I-r*b)*O,t[10]=(p*S-x*_+m*y)*O,t[11]=(h*_-u*S-d*y)*O,t[12]=(a*C-o*T-c*b)*O,t[13]=(e*T-n*C+i*b)*O,t[14]=(x*M-p*E-g*y)*O,t[15]=(u*E-h*M+f*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,g=o*h,m=a*h,y=c*l,M=c*u,_=c*h,E=n.x,S=n.y,v=n.z;return i[0]=(1-(x+m))*E,i[1]=(d+_)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(p+M)*v,i[9]=(g-y)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=js.set(i[0],i[1],i[2]).length(),a=js.set(i[4],i[5],i[6]).length(),c=js.set(i[8],i[9],i[10]).length();r<0&&(o=-o),si.copy(this);let l=1/o,u=1/a,h=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,e.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=qn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=qn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===mr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bc.prototype.isMatrix4=!0;var de=bc,js=new L,si=new de,Gm=new L(0,0,0),Vm=new L(1,1,1),es=new L,ca=new L,Bn=new L,Xf=new de,qf=new We,pn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,Yf=new L,Js=new We,Oi=new de,la=new L,zr=new L,Xm=new L,qm=new We,$f=new L(1,0,0),Zf=new L(0,1,0),jf=new L(0,0,1),Jf={type:"added"},Ym={type:"removed"},Ks={type:"childadded",child:null},lh={type:"childremoved",child:null},Le=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new pn,n=new We,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new ae}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis($f,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Yf.copy(t).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($f,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(zr,la,this.up):Oi.lookAt(la,zr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Oi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new L(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ha={h:0,s:0,l:0};function hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ee.workingColorSpace){if(t=du(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Ee.workingToColorSpace(Tn.copy(this),t),Math.round(me(Tn.r*255,0,255))*65536+Math.round(me(Tn.g*255,0,255))*256+Math.round(me(Tn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Xe){Ee.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(ha);let n=Qr(ns.h,ha.h,e),i=Qr(ns.s,ha.s,e),r=Qr(ns.l,ha.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new vt;vt.NAMES=cp;var lo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yn=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new L,ki=new L,uh=new L,Bi=new L,Qs=new L,tr=new L,Kf=new L,fh=new L,dh=new L,ph=new L,mh=new qe,gh=new qe,xh=new qe,Gi=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ri.subVectors(i,e),ki.subVectors(n,e),uh.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(ki),c=ri.dot(uh),l=ki.dot(ki),u=ki.dot(uh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),ki.subVectors(t,e),ri.cross(ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ri.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Qs.subVectors(i,n),tr.subVectors(r,n),fh.subVectors(t,n);let c=Qs.dot(fh),l=tr.dot(fh);if(c<=0&&l<=0)return e.copy(n);dh.subVectors(t,i);let u=Qs.dot(dh),h=tr.dot(dh);if(u>=0&&h<=u)return e.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Qs,o);ph.subVectors(t,r);let d=Qs.dot(ph),p=tr.dot(ph);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(tr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Kf.subVectors(r,i),a=(h-u)/(h-u+(d-p)),e.copy(i).addScaledVector(Kf,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),fa.subVectors(this.max,Gr),er.subVectors(t.a,Gr),nr.subVectors(t.b,Gr),ir.subVectors(t.c,Gr),is.subVectors(nr,er),ss.subVectors(ir,nr),Ss.subVectors(er,ir);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ss.z,Ss.y,is.z,0,-is.x,ss.z,0,-ss.x,Ss.z,0,-Ss.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ss.y,Ss.x,0];return!yh(e,er,nr,ir,fa)||(e=[1,0,0,0,1,0,0,0,1],!yh(e,er,nr,ir,fa))?!1:(da.crossVectors(is,ss),e=[da.x,da.y,da.z],yh(e,er,nr,ir,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,ua=new Si,er=new L,nr=new L,ir=new L,is=new L,ss=new L,Ss=new L,Gr=new L,fa=new L,da=new L,Es=new L;function yh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Es.fromArray(s,r);let a=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var en=new L,pa=new ct,Zm=0,ge=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.array)}};var ho=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var uo=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new Si,Vr=new L,vh=new L,Ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(vh)),this.expandByPoint(Vr.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jm=0,Xn=new de,_h=new Le,sr=new L,Hn=new Si,Wr=new Si,un=new L,le=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Hn.min,Wr.min),Hn.expandByPoint(un),un.addVectors(Hn.max,Wr.max),Hn.expandByPoint(un)):(Hn.expandByPoint(Wr.min),Hn.expandByPoint(Wr.max))}Hn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)un.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(t,l),un.add(sr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let u=new L,h=new L,f=new L,d=new ct,p=new ct,x=new ct,g=new L,m=new L;function y(C,A,T){l[C]=l[A]=l[T]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,T),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),a[C].add(g),a[A].add(g),a[T].add(g),c[C].add(m),c[A].add(m),c[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let T=M[C],I=T.start,N=T.count;for(let P=I,O=I+N;P<O;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new L,E=new L,S=new L,v=new L;function b(C){S.fromBufferAttribute(i,C),v.copy(S);let A=a[C];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),E.crossVectors(v,A);let I=E.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new ge(f,u,h)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uu,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$i()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new L,fo=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.data.array)}},Mh=new L,Km=new L,Qm=new ae,ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Mh.subVectors(n,e).cross(Km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qm.getNormalMatrix(t),i=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tg=0,$n=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=fs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=$h,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=class extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr,Xr=new L,or=new L,ar=new L,cr=new ct,qr=new ct,lp=new de,ma=new L,Yr=new L,ga=new L,td=new ct,bh=new ct,ed=new ct,vn=class extends Le{constructor(t=new mn){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ka(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new fo(n,3,0,!1)),rr.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;xa(ma.set(-.5,-.5,0),ar,o,or,i,r),xa(Yr.set(.5,-.5,0),ar,o,or,i,r),xa(ga.set(.5,.5,0),ar,o,or,i,r),td.set(0,0),bh.set(1,0),ed.set(1,1);let a=t.ray.intersectTriangle(ma,Yr,ga,!1,Xr);if(a===null&&(xa(Yr.set(-.5,.5,0),ar,o,or,i,r),bh.set(0,1),a=t.ray.intersectTriangle(ma,ga,Yr,!1,Xr),a===null))return;let c=t.ray.origin.distanceTo(Xr);c<t.near||c>t.far||e.push({distance:c,point:Xr.clone(),uv:Gi.getInterpolation(Xr,ma,Yr,ga,td,bh,ed,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function xa(s,t,e,n,i,r){cr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*cr.x-i*cr.y,qr.y=i*cr.x+r*cr.y):qr.copy(cr),s.copy(t),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(lp)}var zi=new L,Sh=new L,ya=new L,va=new L,vr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sh.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),va.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=va.dot(this.direction),c=-va.dot(ya),l=va.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Sh).addScaledVector(ya,f),d}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),i=zi.dot(zi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(c),E=Math.abs(l),S=Math.abs(u),v,b,C,A,T,I,N,P,O,z,H,rt;if(_>=E&&_>=S?(C=c,I=h,O=p,rt=m,c>=0?(v=l,b=u,A=f,T=d,N=x,P=g,z=y,H=M):(v=u,b=l,A=d,T=f,N=g,P=x,z=M,H=y)):E>=S?(C=l,I=f,O=x,rt=y,l>=0?(v=u,b=c,A=d,T=h,N=g,P=p,z=M,H=m):(v=c,b=u,A=h,T=d,N=p,P=g,z=m,H=M)):(C=u,I=d,O=g,rt=M,u>=0?(v=c,b=l,A=h,T=f,N=p,P=x,z=m,H=y):(v=l,b=c,A=f,T=h,N=x,P=p,z=y,H=m)),C===0)return null;let V=v/C,it=b/C,et=1/C,Pt=A-V*I,Vt=T-it*I,Q=N-V*O,gt=P-it*O,It=z-V*rt,Wt=H-it*rt,xt=It*gt-Wt*Q,Bt=Pt*Wt-Vt*It,ve=Q*Vt-gt*Pt;if(i){if(xt<0||Bt<0||ve<0)return null}else if((xt<0||Bt<0||ve<0)&&(xt>0||Bt>0||ve>0))return null;let jt=xt+Bt+ve;if(jt===0)return null;let ft=et*(xt*I+Bt*O+ve*rt);return(jt>0?ft<0:ft>0)?null:this.at(ft/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new de,ws=new vr,_a=new Ei,id=new L,Ma=new L,ba=new L,Sa=new L,Eh=new L,Ea=new L,sd=new L,wa=new L,Ot=class extends Le{constructor(t=new le,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Eh.fromBufferAttribute(h,t),o?Ea.addScaledVector(Eh,u):Ea.addScaledVector(Eh.sub(e),u))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(_a.containsPoint(ws.origin)===!1&&(ws.intersectSphere(_a,id)===null||ws.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),ws.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){let S=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);i=Ta(this,m,t,n,l,u,h,S,v,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);i=Ta(this,o,t,n,l,u,h,y,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){let S=_,v=_+1,b=_+2;i=Ta(this,m,t,n,l,u,h,S,v,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,_=g+2;i=Ta(this,o,t,n,l,u,h,y,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function eg(s,t,e,n,i,r,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ai,a),c===null)return null;wa.copy(a),wa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(wa);return l<e.near||l>e.far?null:{distance:l,point:wa.clone(),object:s}}function Ta(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ma),s.getVertexPosition(c,ba),s.getVertexPosition(l,Sa);let u=eg(s,t,e,n,Ma,ba,Sa,sd);if(u){let h=new L;Gi.getBarycoord(sd,Ma,ba,Sa,h),i&&(u.uv=Gi.getInterpolatedAttribute(i,a,c,l,h,new ct)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,c,l,h,new ct)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Gi.getNormal(Ma,ba,Sa,f.normal),u.face=f,u.barycoord=h}return u}var po=class extends yn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=fn,u=fn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mo=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new de,rd=new de,Aa=[],od=new Si,ng=new de,$r=new Ot,Zr=new Ei,Nn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),od.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Zr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,lr),rd.multiplyMatrices(n,lr),$r.matrixWorld=rd,$r.raycast(t,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=r,c.object=this,e.push(c)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(i*this.count),i,this.count,Ic,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new Ei,ig=new ct(.5,.5),Ra=new L,os=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],_=r[14],E=r[15];if(i[0].setComponents(l-o,d-u,m-p,E-y).normalize(),i[1].setComponents(l+o,d+u,m+p,E+y).normalize(),i[2].setComponents(l+a,d+h,m+x,E+M).normalize(),i[3].setComponents(l-a,d-h,m-x,E-M).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,m-g,E-_).normalize();else if(i[4].setComponents(l-c,d-f,m-g,E-_).normalize(),e===qn)i[5].setComponents(l+c,d+f,m+g,E+_).normalize();else if(e===mr)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=ig.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new de,Qa=class s{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Zn=class extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new L,ec=new L,cd=new de,jr=new vr,Ca=new Ei,wh=new L,ld=new L,as=class extends Le{constructor(t=new le,e=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)tc.fromBufferAttribute(e,i-1),ec.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new Zt(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;cd.copy(i).invert(),jr.copy(t.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=u.getX(x),y=u.getX(x+1),M=Pa(this,t,jr,c,m,y,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Pa(this,t,jr,c,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=Pa(this,t,jr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Pa(this,t,jr,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(tc.fromBufferAttribute(a,i),ec.fromBufferAttribute(a,r),e.distanceSqToSegment(tc,ec,wh,ld)>n)return;wh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(wh);if(!(l<t.near||l>t.far))return{distance:l,point:ld.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var hd=new L,ud=new L,Ps=class extends as{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hd.fromBufferAttribute(e,i),ud.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hd.distanceTo(ud);t.setAttribute("lineDistance",new Zt(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wi=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new de,Nh=new vr,Ia=new Ei,La=new L,ci=class extends Le{constructor(t=new le,e=new wi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;fd.copy(i).invert(),Nh.copy(t.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);La.fromBufferAttribute(h,g),dd(La,g,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)La.fromBufferAttribute(h,p),dd(La,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(s,t,e,n,i,r,o){let a=Nh.distanceSqToPoint(s);if(a<e){let c=new L;Nh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends yn{constructor(t=[],e=ks,n,i,r,o,a,c,l,u){super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends yn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends yn{constructor(t,e,n=ui,i,r,o,a=fn,c=fn,l,u=Wi,h=1){if(u!==Wi&&u!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends Xi{constructor(t,e=ui,n=ks,i,r,o=fn,a=fn,c,l=Wi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yo=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function p(x,g,m,y,M,_,E,S,v,b,C){let A=_/v,T=E/b,I=_/2,N=E/2,P=S/2,O=v+1,z=b+1,H=0,rt=0,V=new L;for(let it=0;it<z;it++){let et=it*T-N;for(let Pt=0;Pt<O;Pt++){let Vt=Pt*A-I;V[x]=Vt*y,V[g]=et*M,V[m]=P,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=S>0?1:-1,u.push(V.x,V.y,V.z),h.push(Pt/v),h.push(1-it/b),H+=1}}for(let it=0;it<b;it++)for(let et=0;et<v;et++){let Pt=f+et+O*it,Vt=f+et+O*(it+1),Q=f+(et+1)+O*(it+1),gt=f+(et+1)+O*it;c.push(Pt,Vt,gt),c.push(Vt,Q,gt),rt+=6}a.addGroup(d,rt,C),d+=rt,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qe=class s extends le{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,x=i+1,g=new L,m=new L;for(let y=0;y<=p;y++){let M=0,_=0,E=0,S=0;if(y<=n){let C=y/n,A=C*Math.PI/2;_=-u-t*Math.cos(A),E=t*Math.sin(A),S=-t*Math.cos(A),M=C*h}else if(y<=n+r){let C=(y-n)/r;_=-u+C*e,E=t,S=0,M=h+C*f}else{let C=(y-n-r)/n,A=C*Math.PI/2;_=u+t*Math.sin(A),E=t*Math.cos(A),S=t*Math.sin(A),M=h+f+C*h}let v=Math.max(0,Math.min(1,M/d)),b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let C=0;C<=i;C++){let A=C/i,T=A*Math.PI*2,I=Math.sin(T),N=Math.cos(T);m.x=-E*N,m.y=_,m.z=E*I,a.push(m.x,m.y,m.z),g.set(-E*N,S,E*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+b,v)}if(y>0){let C=(y-1)*x;for(let A=0;A<i;A++){let T=C+A,I=C+A+1,N=y*x+A,P=y*x+A+1;o.push(T,I,N),o.push(I,P,N)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_n=class s extends le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,u=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mt=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function y(){let _=new L,E=new L,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,T=A*(e-t)+t;for(let I=0;I<=i;I++){let N=I/i,P=N*c+a,O=Math.sin(P),z=Math.cos(P);E.x=T*O,E.y=-A*n+g,E.z=T*z,h.push(E.x,E.y,E.z),_.set(O,v,z).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-A),C.push(p++)}x.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let A=x[C][b],T=x[C+1][b],I=x[C+1][b+1],N=x[C][b+1];(t>0||C!==0)&&(u.push(A,T,N),S+=3),(e>0||C!==r-1)&&(u.push(T,I,N),S+=3)}l.addGroup(m,S,0),m+=S}function M(_){let E=p,S=new ct,v=new L,b=0,C=_===!0?t:e,A=_===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let T=p;for(let I=0;I<=i;I++){let P=I/i*c+a,O=Math.cos(P),z=Math.sin(P);v.x=C*z,v.y=g*A,v.z=C*O,h.push(v.x,v.y,v.z),f.push(0,A,0),S.x=O*.5+.5,S.y=z*.5*A+.5,d.push(S.x,S.y),p++}for(let I=0;I<i;I++){let N=E+I,P=T+I;_===!0?u.push(P,P+1,N):u.push(P+1,P,N),b+=3}l.addGroup(m,b,_===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ae=class s extends Mt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nc=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,_=new L,E=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],E),c(M,_,E,y)}function c(y,M,_,E){let S=E+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let C=y.clone().lerp(_,b/S),A=M.clone().lerp(_,b/S),T=S-b;for(let I=0;I<=T;I++)I===0&&b===S?v[b][I]=C:v[b][I]=C.clone().lerp(A,I/T)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[b][A+1]),f(v[b+1][A]),f(v[b][A])):(f(v[b][A+1]),f(v[b+1][A+1]),f(v[b+1][A]))}}function l(y){let M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(_,1-E)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],E=o[y+4],S=Math.max(M,_,E),v=Math.min(M,_,E);S>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new L,M=new L,_=new L,E=new L,S=new ct,v=new ct,b=new ct;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(y).add(M).add(_).divideScalar(3);let T=g(E);x(S,A+0,y,T),x(v,A+2,M,T),x(b,A+4,_,T)}}function x(y,M,_,E){E<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ct:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new de;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends _r{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var pd=new L,md=new L,Th=new xu,Ah=new xu,Rh=new xu,Mr=class extends zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(md.subVectors(i[0],i[1]).add(i[0]),l=md);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(pd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Th.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,g),Ah.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,g),Rh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ah.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Rh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Th.calc(c),Ah.calc(c),Rh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function sg(s,t){let e=1-s;return e*e*t}function rg(s,t){return 2*(1-s)*s*t}function og(s,t){return s*s*t}function to(s,t,e,n){return sg(s,t)+rg(s,e)+og(s,n)}function ag(s,t){let e=1-s;return e*e*e*t}function cg(s,t){let e=1-s;return 3*e*e*s*t}function lg(s,t){return 3*(1-s)*s*s*t}function hg(s,t){return s*s*s*t}function eo(s,t,e,n,i){return ag(s,t)+cg(s,e)+lg(s,n)+hg(s,i)}var vo=class extends zn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,i.x,r.x,o.x,a.x),eo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends zn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,i.x,r.x,o.x,a.x),eo(t,i.y,r.y,o.y,a.y),eo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends zn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends zn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends zn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(to(t,i.x,r.x,o.x),to(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends zn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(to(t,i.x,r.x,o.x),to(t,i.y,r.y,o.y),to(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(gd(a,c.x,l.x,u.x,h.x),gd(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:Mr,CubicBezierCurve:vo,CubicBezierCurve3:sc,EllipseCurve:_r,LineCurve:_o,LineCurve3:rc,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:oc,SplineCurve:bo}),ac=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},So=class extends ac{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _o(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Mo(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new vo(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new _r(t,e,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jn=class extends So{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new So().fromJSON(i))}return this}};function ug(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=hp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=gg(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let u=a,h=c;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Eo(r,o,e,a,c,l,0),o}function hp(s,t,e,n,i){let r;if(i===Ag(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=xd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xd(o/n|0,s[o],s[o+1],r);return r&&br(r,r.next)&&(To(r),r=r.next),r}function Is(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(br(e,e.next)||Je(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Mg(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?dg(s,n,i,r):fg(s)){t.push(c.i,s.i,l.i),To(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=pg(Is(s),t),Eo(s,t,e,n,i,r,2)):o===2&&mg(s,t,e,n,i,r):Eo(Is(s),t,e,n,i,r,1);break}}}function fg(s){let t=s.prev,e=s,n=s.next;if(Je(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Jr(i,a,r,c,o,l,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dg(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Je(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),m=Uh(d,p,t,e,n),y=Uh(x,g,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Jr(a,u,c,h,l,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Jr(a,u,c,h,l,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Jr(a,u,c,h,l,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Jr(a,u,c,h,l,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pg(s,t){let e=s;do{let n=e.prev,i=e.next.next;!br(n,i)&&fp(n,e,e.next,i)&&wo(n,i)&&wo(i,n)&&(t.push(n.i,e.i,i.i),To(e),To(e.next),e=s=i),e=e.next}while(e!==s);return Is(e)}function mg(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Eg(o,a)){let c=dp(o,a);o=Is(o,o.next),c=Is(c,c.next),Eo(o,t,e,n,i,r,0),Eo(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function gg(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=hp(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Sg(l))}i.sort(xg);for(let r=0;r<i.length;r++)e=yg(i[r],e);return e}function xg(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function yg(s,t){let e=vg(s,t);if(!e)return t;let n=dp(e,s);return Is(n,n.next),Is(e,e.next)}function vg(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(br(s,e))return e;do{if(br(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&up(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);wo(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&_g(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function _g(s,t){return Je(s.prev,s,t.prev)<0&&Je(t.next,s,s.next)<0}function Mg(s,t,e,n){let i=s;do i.z===0&&(i.z=Uh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bg(i)}function bg(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Uh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Sg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function up(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Jr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&up(s,t,e,n,i,r,o,a)}function Eg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!wg(s,t)&&(wo(s,t)&&wo(t,s)&&Tg(s,t)&&(Je(s.prev,s,t.prev)||Je(s,t.prev,t))||br(s,t)&&Je(s.prev,s,s.next)>0&&Je(t.prev,t,t.next)>0)}function Je(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function br(s,t){return s.x===t.x&&s.y===t.y}function fp(s,t,e,n){let i=Na(Je(s,t,e)),r=Na(Je(s,t,n)),o=Na(Je(e,n,s)),a=Na(Je(e,n,t));return!!(i!==r&&o!==a||i===0&&Da(s,e,t)||r===0&&Da(s,n,t)||o===0&&Da(e,s,n)||a===0&&Da(e,t,n))}function Da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Na(s){return s>0?1:s<0?-1:0}function wg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wo(s,t){return Je(s.prev,s,s.next)<0?Je(s,t,s.next)>=0&&Je(s,s.prev,t)>=0:Je(s,t,s.prev)<0||Je(s,s.next,t)<0}function Tg(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dp(s,t){let e=Oh(s.i,s.x,s.y),n=Oh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(s,t,e,n){let i=Oh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function To(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Oh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var kh=class{static triangulate(t,e,n=2){return ug(t,e,n)}},As=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];yd(t),vd(n,t);let o=t.length;e.forEach(yd);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,vd(n,e[c]);let a=kh.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var hi=class s extends le{constructor(t=new jn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Rg,M,_=!1,E,S,v,b;if(m){M=m.getSpacedPoints(u),_=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,nt),S=new L,v=new L,b=new L}f||(g=0,d=0,p=0,x=0);let C=a.extractPoints(l),A=C.shape,T=C.holes;if(!As.isClockWise(A)){A=A.reverse();for(let nt=0,lt=T.length;nt<lt;nt++){let yt=T[nt];As.isClockWise(yt)&&(T[nt]=yt.reverse())}}function N(nt){let yt=10000000000000001e-36,Nt=nt[0];for(let dt=1;dt<=nt.length;dt++){let ne=dt%nt.length,Ft=nt[ne],Jt=Ft.x-Nt.x,ie=Ft.y-Nt.y,Me=Jt*Jt+ie*ie,B=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Nt.x),Math.abs(Nt.y)),Ze=yt*B*B;if(Me<=Ze){nt.splice(ne,1),dt--;continue}Nt=Ft}}N(A),T.forEach(N);let P=T.length,O=A;for(let nt=0;nt<P;nt++){let lt=T[nt];A=A.concat(lt)}function z(nt,lt,yt){return lt||oe("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(lt,yt)}let H=A.length;function rt(nt,lt,yt){let Nt,dt,ne,Ft=nt.x-lt.x,Jt=nt.y-lt.y,ie=yt.x-nt.x,Me=yt.y-nt.y,B=Ft*Ft+Jt*Jt,Ze=Ft*Me-Jt*ie;if(Math.abs(Ze)>Number.EPSILON){let ue=Math.sqrt(B),Te=Math.sqrt(ie*ie+Me*Me),bt=lt.x-Jt/ue,ze=lt.y+Ft/ue,Kt=yt.x-Me/Te,re=yt.y+ie/Te,D=((Kt-bt)*Me-(re-ze)*ie)/(Ft*Me-Jt*ie);Nt=bt+Ft*D-nt.x,dt=ze+Jt*D-nt.y;let w=Nt*Nt+dt*dt;if(w<=2)return new ct(Nt,dt);ne=Math.sqrt(w/2)}else{let ue=!1;Ft>Number.EPSILON?ie>Number.EPSILON&&(ue=!0):Ft<-Number.EPSILON?ie<-Number.EPSILON&&(ue=!0):Math.sign(Jt)===Math.sign(Me)&&(ue=!0),ue?(Nt=-Jt,dt=Ft,ne=Math.sqrt(B)):(Nt=Ft,dt=Jt,ne=Math.sqrt(B/2))}return new ct(Nt/ne,dt/ne)}let V=[];for(let nt=0,lt=O.length,yt=lt-1,Nt=nt+1;nt<lt;nt++,yt++,Nt++)yt===lt&&(yt=0),Nt===lt&&(Nt=0),V[nt]=rt(O[nt],O[yt],O[Nt]);let it=[],et,Pt=V.concat();for(let nt=0,lt=P;nt<lt;nt++){let yt=T[nt];et=[];for(let Nt=0,dt=yt.length,ne=dt-1,Ft=Nt+1;Nt<dt;Nt++,ne++,Ft++)ne===dt&&(ne=0),Ft===dt&&(Ft=0),et[Nt]=rt(yt[Nt],yt[ne],yt[Ft]);it.push(et),Pt=Pt.concat(et)}let Vt;if(g===0)Vt=As.triangulateShape(O,T);else{let nt=[],lt=[];for(let yt=0;yt<g;yt++){let Nt=yt/g,dt=d*Math.cos(Nt*Math.PI/2),ne=p*Math.sin(Nt*Math.PI/2)+x;for(let Ft=0,Jt=O.length;Ft<Jt;Ft++){let ie=z(O[Ft],V[Ft],ne);Bt(ie.x,ie.y,-dt),Nt===0&&nt.push(ie)}for(let Ft=0,Jt=P;Ft<Jt;Ft++){let ie=T[Ft];et=it[Ft];let Me=[];for(let B=0,Ze=ie.length;B<Ze;B++){let ue=z(ie[B],et[B],ne);Bt(ue.x,ue.y,-dt),Nt===0&&Me.push(ue)}Nt===0&&lt.push(Me)}}Vt=As.triangulateShape(nt,lt)}let Q=Vt.length,gt=p+x;for(let nt=0;nt<H;nt++){let lt=f?z(A[nt],Pt[nt],gt):A[nt];_?(v.copy(E.normals[0]).multiplyScalar(lt.x),S.copy(E.binormals[0]).multiplyScalar(lt.y),b.copy(M[0]).add(v).add(S),Bt(b.x,b.y,b.z)):Bt(lt.x,lt.y,0)}for(let nt=1;nt<=u;nt++)for(let lt=0;lt<H;lt++){let yt=f?z(A[lt],Pt[lt],gt):A[lt];_?(v.copy(E.normals[nt]).multiplyScalar(yt.x),S.copy(E.binormals[nt]).multiplyScalar(yt.y),b.copy(M[nt]).add(v).add(S),Bt(b.x,b.y,b.z)):Bt(yt.x,yt.y,h/u*nt)}for(let nt=g-1;nt>=0;nt--){let lt=nt/g,yt=d*Math.cos(lt*Math.PI/2),Nt=p*Math.sin(lt*Math.PI/2)+x;for(let dt=0,ne=O.length;dt<ne;dt++){let Ft=z(O[dt],V[dt],Nt);Bt(Ft.x,Ft.y,h+yt)}for(let dt=0,ne=T.length;dt<ne;dt++){let Ft=T[dt];et=it[dt];for(let Jt=0,ie=Ft.length;Jt<ie;Jt++){let Me=z(Ft[Jt],et[Jt],Nt);_?Bt(Me.x,Me.y+M[u-1].y,M[u-1].x+yt):Bt(Me.x,Me.y,h+yt)}}}It(),Wt();function It(){let nt=i.length/3;if(f){let lt=0,yt=H*lt;for(let Nt=0;Nt<Q;Nt++){let dt=Vt[Nt];ve(dt[2]+yt,dt[1]+yt,dt[0]+yt)}lt=u+g*2,yt=H*lt;for(let Nt=0;Nt<Q;Nt++){let dt=Vt[Nt];ve(dt[0]+yt,dt[1]+yt,dt[2]+yt)}}else{for(let lt=0;lt<Q;lt++){let yt=Vt[lt];ve(yt[2],yt[1],yt[0])}for(let lt=0;lt<Q;lt++){let yt=Vt[lt];ve(yt[0]+H*u,yt[1]+H*u,yt[2]+H*u)}}n.addGroup(nt,i.length/3-nt,0)}function Wt(){let nt=i.length/3,lt=0;xt(O,lt),lt+=O.length;for(let yt=0,Nt=T.length;yt<Nt;yt++){let dt=T[yt];xt(dt,lt),lt+=dt.length}n.addGroup(nt,i.length/3-nt,1)}function xt(nt,lt){let yt=nt.length;for(;--yt>=0;){let Nt=yt,dt=yt-1;dt<0&&(dt=nt.length-1);for(let ne=0,Ft=u+g*2;ne<Ft;ne++){let Jt=H*ne,ie=H*(ne+1),Me=lt+Nt+Jt,B=lt+dt+Jt,Ze=lt+dt+ie,ue=lt+Nt+ie;jt(Me,B,Ze,ue)}}}function Bt(nt,lt,yt){c.push(nt),c.push(lt),c.push(yt)}function ve(nt,lt,yt){ft(nt),ft(lt),ft(yt);let Nt=i.length/3,dt=y.generateTopUV(n,i,Nt-3,Nt-2,Nt-1);at(dt[0]),at(dt[1]),at(dt[2])}function jt(nt,lt,yt,Nt){ft(nt),ft(lt),ft(Nt),ft(lt),ft(yt),ft(Nt);let dt=i.length/3,ne=y.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);at(ne[0]),at(ne[1]),at(ne[3]),at(ne[1]),at(ne[2]),at(ne[3])}function ft(nt){i.push(c[nt*3+0]),i.push(c[nt*3+1]),i.push(c[nt*3+2])}function at(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fh[i.type]().fromJSON(i)),new s(n,t.options)}},Rg={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new ct(r,o),new ct(a,c),new ct(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-h),new ct(f,1-p),new ct(x,1-m)]:[new ct(a,1-c),new ct(u,1-h),new ct(d,1-p),new ct(g,1-m)]}};function Cg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ao=class s extends nc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ls=class s extends le{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=me(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,h=new L,f=new ct,d=new L,p=new L,x=new L,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let M=n+y*u*i,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*_,h.y=t[S].y,h.z=t[S].x*E,o.push(h.x,h.y,h.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let v=c[3*S+0]*_,b=c[3*S+1],C=c[3*S+0]*E;l.push(v,b,C)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,E=_,S=_+t.length,v=_+t.length+1,b=_+1;r.push(E,S,b),r.push(v,b,S)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var nn=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*f-o;for(let M=0;M<l;M++){let _=M*h-r;p.push(_,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let M=y+l*m,_=y+l*(m+1),E=y+1+l*(m+1),S=y+1+l*m;d.push(M,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},qi=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],h=t,f=(e-t)/i,d=new L,p=new ct;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,M=y,_=y+n+1,E=y+n+2,S=y+1;a.push(M,_,S),a.push(_,E,S)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $t=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,_=o+M*a,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=i+C*r;h.x=-S*Math.cos(A),h.y=E,h.z=S*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(C+v,1-M),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=u[m][y+1],_=u[m][y],E=u[m+1][y],S=u[m+1][y+1];(m!==0||o>0)&&d.push(M,_,S),(m!==n-1||c<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pe=class s extends le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],h=[],f=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let y=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,_=(i+1)*x+g;c.push(m,y,_),c.push(y,M,_)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(_d(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(_d(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){let t={};for(let e=0;e<s.length;e++){let n=Hs(s[e]);for(let i in n)t[i]=n[i]}return t}function _d(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Pg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var fl={clone:Hs,merge:An},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new de().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ro=class extends Rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Mn=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends cs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,a=2*e-n;break;case Dh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lh:o=t,c=2*n-e;break;case Dh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+y*o[l+E]+M*o[c+E]+_*o[h+E];return r}},fc=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},dc=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends cs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=d*f+p*2,y=h[m],M=h[m+1],_=t*f+p*2,E=u[_],S=u[_+1],v=Ng(n,e,y,E,i);r[p]=pp(v,x,M,S,g)}return r}};function pp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Dg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Ng(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=pp(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=Dg(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Fa(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Fa(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Fa(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){oe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){oe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Sm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){oe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Md(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function bd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=$a;var ls=class extends Gn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=no;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};mc.prototype.ValueTypeName="color";var gc=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};gc.prototype.ValueTypeName="number";var xc=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)We.slerpFlat(r,0,o,l-a,o,l,c);return r}},Co=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Gn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=no;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};yc.prototype.ValueTypeName="vector";var vc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new vc,_c=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ds=class extends us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new de,Sd=new L,Ed=new L,Sr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ua=new L,Oa=new We,vi=new L,Po=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,Oa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ua,Oa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new L,wd=new ct,Td=new ct,Ve=class extends Po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Td),e.subVectors(Td,wd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bh=class extends Sr{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Io=class extends us{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hh=class extends Sr{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends us{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fs=class extends Po{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zh=class extends Sr{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Lo=class extends us{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ur=-90,fr=1,Er=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(ur,fr,t,e);i.layers=this.layers,this.add(i);let r=new Ve(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new Ve(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new Ve(ur,fr,t,e);a.layers=this.layers,this.add(a);let c=new Ve(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new Ve(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mc=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",Fg=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",Ug="[^"+vu.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",_u),kg=/(WCOD+)?/.source.replace("WCOD",Ug),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),zg=new RegExp("^"+Og+kg+Bg+Hg+"$"),Gg=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=zg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Gh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yb=new Float32Array(1);var Tu=class Tu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Tu.prototype.isMatrix2=!0;var Vh=Tu;function Mu(s,t,e,n){let i=Vg(n);switch(e){case ou:return s*t;case Ic:return s*t/i.components*i.byteLength;case Lc:return s*t/i.components*i.byteLength;case ds:return s*t*2/i.components*i.byteLength;case Dc:return s*t*2/i.components*i.byteLength;case au:return s*t*3/i.components*i.byteLength;case fi:return s*t*4/i.components*i.byteLength;case Nc:return s*t*4/i.components*i.byteLength;case Uo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uc:case kc:return Math.max(s,16)*Math.max(t,8)/4;case Fc:case Oc:return Math.max(s,8)*Math.max(t,8)/2;case Bc:case Hc:case Gc:case Vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zc:case Ho:case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rl:case ol:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(s){switch(s){case Fn:case nu:return{byteLength:1,components:1};case Ar:case iu:case In:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case ui:case Rc:case Jn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Op(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Xg(s){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mx=`#define PI 3.141592653589793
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
} // validated`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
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
#endif`,Vx=`uniform sampler2D dfgLUT;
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
}`,Wx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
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
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,by=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,$y=`uniform float backgroundBlurriness;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Ky=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,yv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:$g,alphamap_pars_fragment:Zg,alphatest_fragment:jg,alphatest_pars_fragment:Jg,aomap_fragment:Kg,aomap_pars_fragment:Qg,batching_pars_vertex:tx,batching_vertex:ex,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:lx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:fx,color_pars_vertex:dx,color_vertex:px,common:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:xx,displacementmap_vertex:yx,emissivemap_fragment:vx,emissivemap_pars_fragment:_x,colorspace_fragment:Mx,colorspace_pars_fragment:bx,envmap_fragment:Sx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Ox,envmap_vertex:Ax,fog_vertex:Rx,fog_pars_vertex:Cx,fog_fragment:Px,fog_pars_fragment:Ix,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Dx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ux,lights_toon_fragment:kx,lights_toon_pars_fragment:Bx,lights_phong_fragment:Hx,lights_phong_pars_fragment:zx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Wx,lights_fragment_maps:Xx,lights_fragment_end:qx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Jx,map_fragment:Kx,map_pars_fragment:Qx,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:cy,normal_fragment_begin:ly,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:fy,normal_vertex:dy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:xy,iridescence_pars_fragment:yy,opaque_fragment:vy,packing:_y,premultiplied_alpha_fragment:My,project_vertex:by,dithering_fragment:Sy,dithering_pars_fragment:Ey,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Iy,skinning_pars_vertex:Ly,skinning_vertex:Dy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Uy,tonemapping_fragment:Oy,tonemapping_pars_fragment:ky,transmission_fragment:By,transmission_pars_fragment:Hy,uv_pars_fragment:zy,uv_pars_vertex:Gy,uv_vertex:Vy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:Yy,backgroundCube_frag:$y,cube_vert:Zy,cube_frag:jy,depth_vert:Jy,depth_frag:Ky,distance_vert:Qy,distance_frag:tv,equirect_vert:ev,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:cv,meshmatcap_vert:lv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:xv,meshtoon_frag:yv,points_vert:vv,points_frag:_v,shadow_vert:Mv,shadow_frag:bv,sprite_vert:Sv,sprite_frag:Ev},Lt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Pi={basic:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:An([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:An([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new vt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:An([Lt.points,Lt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:An([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:An([Lt.common,Lt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:An([Lt.sprite,Lt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:An([Lt.common,Lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:An([Lt.lights,Lt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var dl={r:0,b:0,g:0},wv=new de,kp=new ae;kp.set(-1,0,0,0,1,0,0,0,1);function Tv(s,t,e,n,i,r){let o=new vt(0),a=i===!0?0:1,c,l,u=null,h=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1,_=d(y);_===null?g(o,a):_&&_.isColor&&(g(_,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let _=d(M);_&&_.isCubeTexture?(l===void 0&&(l=new Ot(new He(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Hs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kp),l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ie,(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ot(new nn(2,2),new Ne({name:"BackgroundMaterial",uniforms:Hs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(dl,yu(s)),e.buffers.color.setClear(dl.r,dl.g,dl.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Av(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(T,I,N,P,O){let z=!1,H=h(T,P,N,I);r!==H&&(r=H,l(r.object)),z=d(T,P,N,O),z&&p(T,P,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(T,I,N,P),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function u(T){return s.deleteVertexArray(T)}function h(T,I,N,P){let O=P.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let H=T.isInstancedMesh===!0?T.id:0,rt=z[H];rt===void 0&&(rt={},z[H]=rt);let V=rt[N.id];V===void 0&&(V={},rt[N.id]=V);let it=V[O];return it===void 0&&(it=f(c()),V[O]=it),it}function f(T){let I=[],N=[],P=[];for(let O=0;O<e;O++)I[O]=0,N[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:P,object:T,attributes:{},index:null}}function d(T,I,N,P){let O=r.attributes,z=I.attributes,H=0,rt=N.getAttributes();for(let V in rt)if(rt[V].location>=0){let et=O[V],Pt=z[V];if(Pt===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Pt=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Pt=T.instanceColor)),et===void 0||et.attribute!==Pt||Pt&&et.data!==Pt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function p(T,I,N,P){let O={},z=I.attributes,H=0,rt=N.getAttributes();for(let V in rt)if(rt[V].location>=0){let et=z[V];et===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(et=T.instanceColor));let Pt={};Pt.attribute=et,et&&et.data&&(Pt.data=et.data),O[V]=Pt,H++}r.attributes=O,r.attributesNum=H,r.index=P}function x(){let T=r.newAttributes;for(let I=0,N=T.length;I<N;I++)T[I]=0}function g(T){m(T,0)}function m(T,I){let N=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;N[T]=1,P[T]===0&&(s.enableVertexAttribArray(T),P[T]=1),O[T]!==I&&(s.vertexAttribDivisor(T,I),O[T]=I)}function y(){let T=r.newAttributes,I=r.enabledAttributes;for(let N=0,P=I.length;N<P;N++)I[N]!==T[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function M(T,I,N,P,O,z,H){H===!0?s.vertexAttribIPointer(T,I,N,O,z):s.vertexAttribPointer(T,I,N,P,O,z)}function _(T,I,N,P){x();let O=P.attributes,z=N.getAttributes(),H=I.defaultAttributeValues;for(let rt in z){let V=z[rt];if(V.location>=0){let it=O[rt];if(it===void 0&&(rt==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),rt==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),it!==void 0){let et=it.normalized,Pt=it.itemSize,Vt=t.get(it);if(Vt===void 0)continue;let Q=Vt.buffer,gt=Vt.type,It=Vt.bytesPerElement,Wt=gt===s.INT||gt===s.UNSIGNED_INT||it.gpuType===Rc;if(it.isInterleavedBufferAttribute){let xt=it.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ve=it.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let jt=0;jt<V.locationSize;jt++)m(V.location+jt,xt.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let jt=0;jt<V.locationSize;jt++)g(V.location+jt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let jt=0;jt<V.locationSize;jt++)M(V.location+jt,Pt/V.locationSize,gt,et,Bt*It,(ve+Pt/V.locationSize*jt)*It,Wt)}else{if(it.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt,it.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let xt=0;xt<V.locationSize;xt++)M(V.location+xt,Pt/V.locationSize,gt,et,Pt*It,Pt/V.locationSize*xt*It,Wt)}}else if(H!==void 0){let et=H[rt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(V.location,et);break;case 3:s.vertexAttrib3fv(V.location,et);break;case 4:s.vertexAttrib4fv(V.location,et);break;default:s.vertexAttrib1fv(V.location,et)}}}}y()}function E(){C();for(let T in n){let I=n[T];for(let N in I){let P=I[N];for(let O in P){let z=P[O];for(let H in z)u(z[H].object),delete z[H];delete P[O]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let N in I){let P=I[N];for(let O in P){let z=P[O];for(let H in z)u(z[H].object),delete z[H];delete P[O]}}delete n[T.id]}function v(T){for(let I in n){let N=n[I];for(let P in N){let O=N[P];if(O[T.id]===void 0)continue;let z=O[T.id];for(let H in z)u(z[H].object),delete z[H];delete O[T.id]}}}function b(T){for(let I in n){let N=n[I],P=T.isInstancedMesh===!0?T.id:0,O=N[P];if(O!==void 0){for(let z in O){let H=O[z];for(let rt in H)u(H[rt].object),delete H[rt];delete O[z]}delete N[P],Object.keys(N).length===0&&delete n[I]}}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Rv(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==fi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Fn&&v!==Jn&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(ee("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Pv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ai,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,M=y*4,_=m.clippingState||null;c.value=_,_=u(p,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var qo=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Us});r.uniforms.tEquirect.value=e;let o=new Ot(i,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Pn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},gp=256,Iv=3,Lv=20,Bp=256,Hp=16,Dv=3,Nv=new L,Fv=new vt,Cr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Ot(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Nv}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Fv));let g=new Er(n,i,u);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gp,pu(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===Tr?this._setSize(t.image.length===0?gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xp(t,!1,!1),n=Math.log2(t)-Iv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ks||t.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Ov());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Dv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function xp(s,t,e){return new qo(s,{minFilter:Vn,generateMipmaps:t,type:In,colorSpace:io,depthBuffer:e})}function Yo(s,t,e){return new Ne({name:s,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:sn,blending:Us,depthTest:!1,depthWrite:!1})}function Uv(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function Ov(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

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
	`)}function kv(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lv}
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
	`)}function yp(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===wc||d===Tc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new qo(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===wc||d===Tc,x=d===ks||d===Tr;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Cr(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Cr(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===wc?f.mapping=ks:d===Tc&&(f.mapping=Tr),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Hv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Rs("WebGLRenderer: "+n+" extension not supported."),i}}}function zv(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?uo:ho,_=new M(Math.ceil(y/3)*6,1),E=_.array;if(x!==null){let v=x.array;m=x.version;for(let b=0,C=0;b<y;b+=3){let A=v[b+0],T=v[b+1],I=v[b+2];E[C++]=A,E[C++]=T,E[C++]=T,E[C++]=I,E[C++]=I,E[C++]=A}}else{m=g.version;for(let v=0,b=0;v<y;v+=3){let C=v+0,A=v+1,T=v+2;E[b++]=C,E[b++]=A,E[b++]=A,E[b++]=T,E[b++]=T,E[b++]=C}}_.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Gv(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wv(s,t,e){let n=new WeakMap,i=new qe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*h),v=new ao(S,_,E,h);v.type=Jn,v.needsUpdate=!0;let b=M*4;for(let A=0;A<h;A++){let T=g[A],I=m[A],N=y[A],P=_*E*4*A;for(let O=0;O<T.count;O++){let z=O*b;d===!0&&(i.fromBufferAttribute(T,O),S[P+z+0]=i.x,S[P+z+1]=i.y,S[P+z+2]=i.z,S[P+z+3]=0),p===!0&&(i.fromBufferAttribute(I,O),S[P+z+4]=i.x,S[P+z+5]=i.y,S[P+z+6]=i.z,S[P+z+7]=0),x===!0&&(i.fromBufferAttribute(N,O),S[P+z+8]=i.x,S[P+z+9]=i.y,S[P+z+10]=i.z,S[P+z+11]=N.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new ct(_,E)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(s,t,e,n,i){let r=new WeakMap;function o(l){let u=i.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var qv={[Zh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[No]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function Yv(s,t,e,n,i,r){let o=new dn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new le;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(u,h),d=new Fs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],_=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),c!==null&&c.setSize(E,S);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,v=o.height;M.length>0&&a===null&&(a=new dn(S,v,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new dn(S,v,{type:In,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Xi(S,v),r===!0&&(l.format=Yi,l.type=Bs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let A=M[C];A.setSize&&A.setSize(S,v),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(E,S){if(g||E.toneMapping===Ri&&M.length===0)return!1;if(y=S,S!==null){let v=S.width,b=S.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return _===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(E,S){E.toneMapping=m,g=!0;let v=o,b=a;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(E,b,v,S),A.needsSwap!==!1&&(v=b,b=b===a?c:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,h.defines={},Ee.getTransfer(p)===Ie&&(h.defines.SRGB_TRANSFER="");let C=qv[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var zp=new yn,Gp=new Xi(1,1),Vp=new xo(1),Wp=new ao,Xp=new Ja,qp=new go,_p=[],Mp=[],bp=new Float32Array(16),Sp=new Float32Array(9),Ep=new Float32Array(4);function Pr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=_p[i];if(r===void 0&&(r=new Float32Array(i),_p[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function rn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function on(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function gl(s,t){let e=Mp[t];e===void 0&&(e=new Int32Array(t),Mp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $v(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2fv(this.addr,t),on(e,t)}}function jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;s.uniform3fv(this.addr,t),on(e,t)}}function Jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4fv(this.addr,t),on(e,t)}}function Kv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Ep.set(n),s.uniformMatrix2fv(this.addr,!1,Ep),on(e,n)}}function Qv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Sp.set(n),s.uniformMatrix3fv(this.addr,!1,Sp),on(e,n)}}function t_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;bp.set(n),s.uniformMatrix4fv(this.addr,!1,bp),on(e,n)}}function e_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2iv(this.addr,t),on(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3iv(this.addr,t),on(e,t)}}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4iv(this.addr,t),on(e,t)}}function r_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2uiv(this.addr,t),on(e,t)}}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3uiv(this.addr,t),on(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4uiv(this.addr,t),on(e,t)}}function xl(s){return s.version===0&&(s.compareFunction=hu,s.needsUpdate=!0),s}function l_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=xl(Gp):r=zp,e.setTexture2D(t||r,i)}function h_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xp,i)}function u_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xl(Vp):r=qp,e.setTextureCube(t||r,i)}function f_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wp,i)}function d_(s){switch(s){case 5126:return $v;case 35664:return Zv;case 35665:return jv;case 35666:return Jv;case 35674:return Kv;case 35675:return Qv;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}function p_(s,t){s.uniform1fv(this.addr,t)}function m_(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function g_(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function x_(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function y_(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function v_(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function __(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function M_(s,t){s.uniform1iv(this.addr,t)}function b_(s,t){s.uniform2iv(this.addr,t)}function S_(s,t){s.uniform3iv(this.addr,t)}function E_(s,t){s.uniform4iv(this.addr,t)}function w_(s,t){s.uniform1uiv(this.addr,t)}function T_(s,t){s.uniform2uiv(this.addr,t)}function A_(s,t){s.uniform3uiv(this.addr,t)}function R_(s,t){s.uniform4uiv(this.addr,t)}function C_(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=xl(Gp):o=zp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function P_(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Xp,r[o])}function I_(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=xl(Vp):o=qp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function L_(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Wp,r[o])}function D_(s){switch(s){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return y_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return M_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}var Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function wp(s,t){s.seq.push(t),s.map[t.id]=t}function N_(s,t,e){let n=s.name,i=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wp(e,l===void 0?new Cu(a,s,t):new Pu(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Iu(a),wp(e,h)),e=h}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);N_(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Tp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var F_=37297,U_=0;function O_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ap=new ae;function k_(s){Ee._getMatrix(Ap,Ee.workingColorSpace,s);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(s)){case so:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O_(s.getShaderSource(t),a)}else return r}function B_(s,t){let e=k_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[Zh]:"Linear",[jh]:"Reinhard",[Jh]:"Cineon",[No]:"ACESFilmic",[Qh]:"AgX",[tu]:"Neutral",[Kh]:"Custom"};function z_(s,t){let e=H_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new L;function G_(){Ee.getLuminanceCoefficients(pl);let s=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function W_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xo(s){return s!==""}function Cp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(s){return s.replace(q_,Y_)}function Y_(s,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(s){return s.replace($_,Z_)}function Z_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var j_={[Do]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function J_(s){return j_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[Tr]:"ENVMAP_MODE_REFRACTION"};function Q_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function e1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":t1[s.combine]||"ENVMAP_BLENDING_NONE"}function n1(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Q_(e),h=e1(e),f=V_(e),d=W_(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(x=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Lu(o),o=Cp(o,e),o=Pp(o,e),a=Lu(a),a=Cp(a,e),a=Pp(a,e),o=Ip(o),a=Ip(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,M=m+g+a,_=Tp(i,i.VERTEX_SHADER,y),E=Tp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let T=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(_)||"",N=i.getShaderInfoLog(E)||"",P=T.trim(),O=I.trim(),z=N.trim(),H=!0,rt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,E);else{let V=Rp(i,_,"vertex"),it=Rp(i,E,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+V+`
`+it)}else P!==""?ee("WebGLProgram: Program Info Log:",P):(O===""||z==="")&&(rt=!1);rt&&(A.diagnostics={runnable:H,programLog:P,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:g}})}i.deleteShader(_),i.deleteShader(E),v=new Rr(i,p),b=X_(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,F_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var i1=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};function s1(s){return s===ds||s===Ho||s===zo}function r1(s,t,e,n,i,r){let o=new co,a=new Du,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,b,C,A,T,I){let N=A.fog,P=T.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||O,z),rt=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&ee("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=it!==void 0?it.length:0,Pt=0;P.morphAttributes.position!==void 0&&(Pt=1),P.morphAttributes.normal!==void 0&&(Pt=2),P.morphAttributes.color!==void 0&&(Pt=3);let Vt,Q,gt,It;if(rt){let Dt=Pi[rt];Vt=Dt.vertexShader,Q=Dt.fragmentShader}else{Vt=v.vertexShader,Q=v.fragmentShader;let Dt=a.getVertexShaderStage(v),De=a.getFragmentShaderStage(v);a.update(v,Dt,De),gt=Dt.id,It=De.id}let Wt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Bt=T.isInstancedMesh===!0,ve=T.isBatchedMesh===!0,jt=!!v.map,ft=!!v.matcap,at=!!H,nt=at&&H.isPMREMTexture===!0,lt=!!v.aoMap,yt=!!v.lightMap,Nt=!!v.bumpMap&&v.wireframe===!1,dt=!!v.normalMap,ne=!!v.displacementMap,Ft=!!v.emissiveMap,Jt=!!v.metalnessMap,ie=!!v.roughnessMap,Me=v.anisotropy>0,B=v.clearcoat>0,Ze=v.diffuseRoughness>0,ue=v.dispersion>0,Te=v.retroreflectivity>0,bt=v.iridescence>0,ze=v.sheen>0,Kt=v.transmission>0,re=Me&&!!v.anisotropyMap,D=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,G=B&&!!v.clearcoatRoughnessMap,Y=Ze&&!!v.diffuseRoughnessMap,q=bt&&!!v.iridescenceMap,ot=bt&&!!v.iridescenceThicknessMap,ht=ze&&!!v.sheenColorMap,J=ze&&!!v.sheenRoughnessMap,K=!!v.specularMap,pt=!!v.specularColorMap,U=!!v.specularIntensityMap,st=Kt&&!!v.transmissionMap,tt=Kt&&!!v.thicknessMap,wt=!!v.gradientMap,_t=!!v.alphaMap,Et=v.alphaTest>0,Yt=!!v.alphaHash,pe=!!v.extensions,mt=Ri;v.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(mt=s.toneMapping);let Qt=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,fe={shaderID:rt,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:Q,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:ve,batchingColor:ve&&T._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&T.instanceColor!==null,instancingMorph:Bt&&T.morphTexture!==null,outputColorSpace:Wt===null?s.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:ft,envMap:at,envMapMode:at&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?Qt.length-1:null,envMapSize:nt?Qt[0].width:null,aoMap:lt,lightMap:yt,bumpMap:Nt,normalMap:dt,displacementMap:ne,emissiveMap:Ft,normalMapObjectSpace:dt&&v.normalMapType===Jd,normalMapTangentSpace:dt&&v.normalMapType===Go,packedNormalMap:dt&&v.normalMapType===Go&&s1(v.normalMap.format),metalnessMap:Jt,roughnessMap:ie,anisotropy:Me,anisotropyMap:re,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ze,diffuseRoughnessMap:Y,dispersion:ue,retroreflection:Te,iridescence:bt,iridescenceMap:q,iridescenceThicknessMap:ot,sheen:ze,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:K,specularColorMap:pt,specularIntensityMap:U,transmission:Kt,transmissionMap:st,thicknessMap:tt,gradientMap:wt,opaque:v.transparent===!1&&v.blending===fs&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:Et,alphaHash:Yt,combine:v.combine,mapUv:jt&&d(v.map.channel),aoMapUv:lt&&d(v.aoMap.channel),lightMapUv:yt&&d(v.lightMap.channel),bumpMapUv:Nt&&d(v.bumpMap.channel),normalMapUv:dt&&d(v.normalMap.channel),displacementMapUv:ne&&d(v.displacementMap.channel),emissiveMapUv:Ft&&d(v.emissiveMap.channel),metalnessMapUv:Jt&&d(v.metalnessMap.channel),roughnessMapUv:ie&&d(v.roughnessMap.channel),anisotropyMapUv:re&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:pt&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:st&&d(v.transmissionMap.channel),thicknessMapUv:tt&&d(v.thicknessMap.channel),alphaMapUv:_t&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(dt||Me),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(jt||_t),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&Ee.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Re,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=f[v.type],C;if(b){let A=Pi[b];C=fl.clone(A.uniforms)}else C=v.uniforms;return C}function M(v,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new n1(s,b,v,i),l.push(C),u.set(b,C)),C}function _(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:S}}function o1(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function a1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Dp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Np(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function c(f,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=a(f,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function l(f,d,p,x,g,m){let y=a(f,d,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||a1),n.length>1&&n.sort(d||Dp),i.length>1&&i.sort(d||Dp)}function h(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function c1(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Np,s.set(n,[o])):i>=r.length?(o=new Np,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function l1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new vt};break;case"SpotLight":e={position:new L,direction:new L,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function h1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var u1=0;function f1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function d1(s){let t=new l1,e=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new de,o=new de;function a(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,M=0,_=0,E=0,S=0,v=0,b=0,C=0,A=0;l.sort(f1);for(let I=0,N=l.length;I<N;I++){let P=l[I],O=P.color,z=P.intensity,H=P.distance,rt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ds?rt=P.shadow.map.texture:rt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=O.r*z,h+=O.g*z,f+=O.b*z;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],z);A++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=rt;let Pt=it.getViewportCount();for(let Vt=0;Vt<Pt;Vt++)n.sunShadowMatrix[x+Vt]=it.getMatrix(Vt),n.sunShadowCascade[x+Vt]=it._cascadeData[Vt];x+=Pt,p++}n.sun[d]=V,d++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let it=P.shadow,et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=rt,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=V,g++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(O).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[y]=V;let it=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,it.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=it.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=rt,v++}y++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(O).multiplyScalar(z),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=V,M++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let it=P.shadow,et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,et.shadowCameraNear=it.camera.near,et.shadowCameraFar=it.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=rt,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(z),V.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[_]=V,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==b||T.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=b,T.numLightProbes=A,n.version=u1++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let _=l[y];if(_.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Fp(s){let t=new d1(s),e=[],n=[],i=[];function r(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function p1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Fp(s),t.set(i,[a])):r>=o.length?(a=new Fp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`,x1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],y1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Up=new de,Wo=new L,Ru=new L;function v1(s,t,e){let n=new os,i=new ct,r=new ct,o=new qe,a=new lc,c=new hc,l={},u=e.maxTextureSize,h={[Ai]:sn,[sn]:Ai,[Re]:Re},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let m=this.type;this.render=function(S,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Sc&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=S.length;P<O;P++){let z=S[P],H=z.shadow;if(H===void 0){ee("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let rt=H.getFrameExtents();i.multiply(rt),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/rt.x),i.x=r.x*rt.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/rt.y),i.y=r.y*rt.y,H.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===wr){if(z.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new dn(i.x,i.y,{format:ds,type:In,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Xi(i.x,i.y,Jn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Wi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else z.isPointLight?(H.map=new qo(i.x),H.map.depthTexture=new xo(i.x,ui)):(H.map=new dn(i.x,i.y),H.map.depthTexture=new Xi(i.x,i.y,ui)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Wi,this.type===Do?(H.map.depthTexture.compareFunction=V?lu:cu,H.map.depthTexture.minFilter=Pn,H.map.depthTexture.magFilter=Pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,b);let et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Pt=0;Pt<it;Pt++){let Vt=H.getCamera(Pt);if(z.isPointLight){let Q=H.camera,gt=H.matrix,It=z.distance||Q.far;It!==Q.far&&(Q.far=It,Q.updateProjectionMatrix()),Wo.setFromMatrixPosition(z.matrixWorld),Q.position.copy(Wo),Ru.copy(Q.position),Ru.add(x1[Pt]),Q.up.copy(y1[Pt]),Q.lookAt(Ru),Q.updateMatrixWorld(),gt.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Up.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Up,Q.coordinateSystem,Q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Pt),s.clear();else{Pt===0&&(s.setRenderTarget(H.map),s.clear());let Q=H.getViewport(Pt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(o)}n=H.getFrustum(Pt),_(v,b,Vt,z,et,this.type)}H.isPointLightShadow!==!0&&this.type===wr&&y(H,b),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,A,T)};function y(S,v){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(i.x,i.y,{format:ds,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,b,d,x,null)}function M(S,v,b,C){let A=null,T=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)A=T;else if(A=b.isPointLight===!0?c:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=A.uuid,N=v.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let O=P[N];O===void 0&&(O=A.clone(),P[N]=O,v.addEventListener("dispose",E)),A=O}if(A.visible=v.visible,A.wireframe=v.wireframe,C===wr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=s.properties.get(A);I.light=b}return A}function _(S,v,b,C,A,T){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===wr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),O=S.material;if(Array.isArray(O)){let z=P.groups;for(let H=0,rt=z.length;H<rt;H++){let V=z[H],it=O[V.materialIndex];if(it&&it.visible){let et=M(S,it,C,T);S.onBeforeShadow(s,S,v,b,P,et,V),s.renderBufferDirect(b,null,P,et,S,V),S.onAfterShadow(s,S,v,b,P,et,V)}}}else if(O.visible){let z=M(S,O,C,T);S.onBeforeShadow(s,S,v,b,P,z,null),s.renderBufferDirect(b,null,P,z,S,null),S.onAfterShadow(s,S,v,b,P,z,null)}}let N=S.children;for(let P=0,O=N.length;P<O;P++)_(N[P],v,b,C,A,T)}function E(S){S.target.removeEventListener("dispose",E);for(let b in l){let C=l[b],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _1(s,t){function e(){let U=!1,st=new qe,tt=null,wt=new qe(0,0,0,0);return{setMask:function(_t){tt!==_t&&!U&&(s.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Et,Yt,pe,mt){mt===!0&&(_t*=pe,Et*=pe,Yt*=pe),st.set(_t,Et,Yt,pe),wt.equals(st)===!1&&(s.clearColor(_t,Et,Yt,pe),wt.copy(st))},reset:function(){U=!1,tt=null,wt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,tt=null,wt=null,_t=null;return{setReversed:function(Et){if(st!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),st=Et;let pe=_t;_t=null,this.setClear(pe)}},getReversed:function(){return st},setTest:function(Et){Et?xt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(Et){tt!==Et&&!U&&(s.depthMask(Et),tt=Et)},setFunc:function(Et){if(st&&(Et=ap[Et]),wt!==Et){switch(Et){case Ha:s.depthFunc(s.NEVER);break;case za:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=Et}},setLocked:function(Et){U=Et},setClear:function(Et){_t!==Et&&(_t=Et,st&&(Et=1-Et),s.clearDepth(Et))},reset:function(){U=!1,tt=null,wt=null,_t=null,st=!1}}}function i(){let U=!1,st=null,tt=null,wt=null,_t=null,Et=null,Yt=null,pe=null,mt=null;return{setTest:function(Qt){U||(Qt?xt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!U&&(s.stencilMask(Qt),st=Qt)},setFunc:function(Qt,fe,Dt){(tt!==Qt||wt!==fe||_t!==Dt)&&(s.stencilFunc(Qt,fe,Dt),tt=Qt,wt=fe,_t=Dt)},setOp:function(Qt,fe,Dt){(Et!==Qt||Yt!==fe||pe!==Dt)&&(s.stencilOp(Qt,fe,Dt),Et=Qt,Yt=fe,pe=Dt)},setLocked:function(Qt){U=Qt},setClear:function(Qt){mt!==Qt&&(s.clearStencil(Qt),mt=Qt)},reset:function(){U=!1,st=null,tt=null,wt=null,_t=null,Et=null,Yt=null,pe=null,mt=null}}}let r=new e,o=new n,a=new i,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,E=null,S=null,v=null,b=new vt(0,0,0),C=0,A=!1,T=null,I=null,N=null,P=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,rt=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=rt>=1):V.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=rt>=2);let it=null,et={},Pt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),Q=new qe().fromArray(Pt),gt=new qe().fromArray(Vt);function It(U,st,tt,wt){let _t=new Uint8Array(4),Et=s.createTexture();s.bindTexture(U,Et),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<tt;Yt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(st+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Et}let Wt={};Wt[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),Wt[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Wt[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),o.setFunc(pr),Nt(!1),dt(Wh),xt(s.CULL_FACE),lt(Us);function xt(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Bt(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function ve(U,st){return f[U]!==st?(s.bindFramebuffer(U,st),f[U]=st,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=st),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=st),!0):!1}function jt(U,st){let tt=p,wt=!1;if(U){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));let _t=U.textures;if(tt.length!==_t.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Yt=_t.length;Et<Yt;Et++)tt[Et]=s.COLOR_ATTACHMENT0+Et;tt.length=_t.length,wt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,wt=!0);wt&&s.drawBuffers(tt)}function ft(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let at={[Os]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};at[Ld]=s.MIN,at[Dd]=s.MAX;let nt={[Nd]:s.ZERO,[Fd]:s.ONE,[Ud]:s.SRC_COLOR,[Yh]:s.SRC_ALPHA,[Gd]:s.SRC_ALPHA_SATURATE,[Hd]:s.DST_COLOR,[kd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[$h]:s.ONE_MINUS_SRC_ALPHA,[zd]:s.ONE_MINUS_DST_COLOR,[Bd]:s.ONE_MINUS_DST_ALPHA,[Vd]:s.CONSTANT_COLOR,[Wd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(U,st,tt,wt,_t,Et,Yt,pe,mt,Qt){if(U===Us){g===!0&&(Bt(s.BLEND),g=!1);return}if(g===!1&&(xt(s.BLEND),g=!0),U!==Cd){if(U!==m||Qt!==A){if((y!==Os||E!==Os)&&(s.blendEquation(s.FUNC_ADD),y=Os,E=Os),Qt)switch(U){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fe:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",U);break}else switch(U){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",U);break}M=null,_=null,S=null,v=null,b.set(0,0,0),C=0,m=U,A=Qt}return}_t=_t||st,Et=Et||tt,Yt=Yt||wt,(st!==y||_t!==E)&&(s.blendEquationSeparate(at[st],at[_t]),y=st,E=_t),(tt!==M||wt!==_||Et!==S||Yt!==v)&&(s.blendFuncSeparate(nt[tt],nt[wt],nt[Et],nt[Yt]),M=tt,_=wt,S=Et,v=Yt),(pe.equals(b)===!1||mt!==C)&&(s.blendColor(pe.r,pe.g,pe.b,mt),b.copy(pe),C=mt),m=U,A=!1}function yt(U,st){U.side===Re?Bt(s.CULL_FACE):xt(s.CULL_FACE);let tt=U.side===sn;st&&(tt=!tt),Nt(tt),U.blending===fs&&U.transparent===!1?lt(Us):lt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let wt=U.stencilWrite;a.setTest(wt),wt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){T!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),T=U)}function dt(U){U!==Ad?(xt(s.CULL_FACE),U!==I&&(U===Wh?s.cullFace(s.BACK):U===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),I=U}function ne(U){U!==N&&(H&&s.lineWidth(U),N=U)}function Ft(U,st,tt){U?(xt(s.POLYGON_OFFSET_FILL),(P!==st||O!==tt)&&(P=st,O=tt,o.getReversed()&&(st=-st,tt=-tt),s.polygonOffset(st,tt))):Bt(s.POLYGON_OFFSET_FILL)}function Jt(U){U?xt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function ie(U){U===void 0&&(U=s.TEXTURE0+z-1),it!==U&&(s.activeTexture(U),it=U)}function Me(U,st,tt){tt===void 0&&(it===null?tt=s.TEXTURE0+z-1:tt=it);let wt=et[tt];wt===void 0&&(wt={type:void 0,texture:void 0},et[tt]=wt),(wt.type!==U||wt.texture!==st)&&(it!==tt&&(s.activeTexture(tt),it=tt),s.bindTexture(U,st||Wt[U]),wt.type=U,wt.texture=st)}function B(){let U=et[it];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function Te(){try{s.texSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function bt(){try{s.texSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function re(){try{s.texStorage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function D(){try{s.texStorage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function w(){try{s.texImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function G(){try{s.texImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function Y(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function q(U,st){h[U]!==st&&(s.pixelStorei(U,st),h[U]=st)}function ot(U){Q.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ht(U){gt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function J(U,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let wt=tt.get(U);wt===void 0&&(wt=s.getUniformBlockIndex(st,U.name),s.uniformBlockBinding(st,wt,wt),tt.set(U,wt))}function K(U,st,tt){let _t=l.get(st).get(U);c[_t]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,tt),c[_t]=tt)}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},it=null,et={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,E=null,S=null,v=null,b=new vt(0,0,0),C=0,A=!1,T=null,I=null,N=null,P=null,O=null,Q.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Bt,bindFramebuffer:ve,drawBuffers:jt,useProgram:ft,setBlending:lt,setMaterial:yt,setFlipSided:Nt,setCullFace:dt,setLineWidth:ne,setPolygonOffset:Ft,setScissorTest:Jt,activeTexture:ie,bindTexture:Me,unbindTexture:B,compressedTexImage2D:Ze,compressedTexImage3D:ue,texImage2D:w,texImage3D:G,pixelStorei:q,getParameter:Y,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:re,texStorage3D:D,texSubImage2D:Te,texSubImage3D:bt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Kt,scissor:ot,viewport:ht,reset:pt}}function M1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return g?new OffscreenCanvas(D,w):ro("canvas")}function y(D,w,G){let Y=1,q=re(D);if((q.width>G||q.height>G)&&(Y=G/Math.max(q.width,q.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ot=Math.floor(Y*q.width),ht=Math.floor(Y*q.height);f===void 0&&(f=m(ot,ht));let J=w?m(ot,ht):f;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(D,0,0,ot,ht),ee("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ot+"x"+ht+")."),J}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),D;return D}function M(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,w,G,Y,q,ot=!1){if(D!==null){if(s[D]!==void 0)return s[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ht;Y&&(ht=t.get("EXT_texture_norm16"),ht||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8),G===s.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),G===s.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),w===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8),G===s.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),G===s.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),w===s.RGB&&(G===s.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),G===s.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),w===s.RGBA){let K=ot?so:Ee.getTransfer(q);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=K===Ie?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),G===s.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(D,w){let G;return D?w===null||w===ui||w===Bs?G=s.DEPTH24_STENCIL8:w===Jn?G=s.DEPTH32F_STENCIL8:w===Ar&&(G=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===Bs?G=s.DEPTH_COMPONENT24:w===Jn?G=s.DEPTH_COMPONENT32F:w===Ar&&(G=s.DEPTH_COMPONENT16),G}function b(D,w){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){let w=new WeakRef(D);n.get(D).__ref=w,p.add(w),x.register(D,w,w)}function A(D){let w=n.get(D).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function T(D){N(D.target)}function I(D){P(D.target)}function N(D){D.removeEventListener("dispose",T),A(D),z(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function P(D){D.removeEventListener("dispose",I),A(D),rt(D)}function O(){for(let D of p){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):N(w))}p.clear(),h.clear()}function z(D){let w=n.get(D);if(w.__webglInit===void 0)return;let G=D.source,Y=d.get(G);if(Y){let q=Y[w.__cacheKey];q.usedTimes--,q.usedTimes===0&&H(D),Object.keys(Y).length===0&&d.delete(G)}n.remove(D)}function H(D){let w=n.get(D);s.deleteTexture(w.__webglTexture);let G=D.source,Y=d.get(G);delete Y[w.__cacheKey],o.memory.textures--}function rt(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&N(G),D.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let ot=0;ot<w.__webglFramebuffer[q].length;ot++)s.deleteFramebuffer(w.__webglFramebuffer[q][ot]);else s.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)s.deleteFramebuffer(w.__webglFramebuffer[q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=D.textures;for(let q=0,ot=Y.length;q<ot;q++){let ht=n.get(Y[q]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(Y[q])}n.remove(D)}let V=0;function it(){V=0}function et(){return V}function Pt(D){V=D}function Vt(){let D=V;return D>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,D}function Q(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function gt(D,w){let G=n.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let Y=D.image;if(Y===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(G,D,w);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function It(D,w){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){yt(G,D,w);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Wt(D,w){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){yt(G,D,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function xt(D,w){let G=n.get(D);if(D.version>0&&G.__version!==D.version){Nt(G,D,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let Bt={[Mi]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},ve={[fn]:s.NEAREST,[Zd]:s.NEAREST_MIPMAP_NEAREST,[Fo]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[Ac]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},jt={[Qd]:s.NEVER,[hu]:s.ALWAYS,[tp]:s.LESS,[cu]:s.LEQUAL,[ep]:s.EQUAL,[lu]:s.GEQUAL,[np]:s.GREATER,[ip]:s.NOTEQUAL};function ft(D,w){if(w.type===Jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Ac||w.magFilter===Fo||w.magFilter===Vn||w.minFilter===Pn||w.minFilter===Ac||w.minFilter===Fo||w.minFilter===Vn)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Bt[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Bt[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Bt[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ve[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ve[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,jt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Fo&&w.minFilter!==Vn||w.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(D,w){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",T),C(w));let Y=w.source,q=d.get(Y);q===void 0&&(q={},d.set(Y,q));let ot=Q(w);if(ot!==D.__cacheKey){q[ot]===void 0&&(q[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),q[ot].usedTimes++;let ht=q[D.__cacheKey];ht!==void 0&&(q[D.__cacheKey].usedTimes--,ht.usedTimes===0&&H(w)),D.__cacheKey=ot,D.__webglTexture=q[ot].texture}return G}function nt(D,w,G){return Math.floor(Math.floor(D/G)/w)}function lt(D,w,G,Y){let ot=D.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,G,Y,w.data);else{ot.sort((U,st)=>U.start-st.start);let ht=0;for(let U=1;U<ot.length;U++){let st=ot[ht],tt=ot[U],wt=st.start+st.count,_t=nt(tt.start,w.width,4),Et=nt(st.start,w.width,4);tt.start<=wt+1&&_t===Et&&nt(tt.start+tt.count-1,w.width,4)===_t?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++ht,ot[ht]=tt)}ot.length=ht+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let U=0,st=ot.length;U<st;U++){let tt=ot[U],wt=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Et=wt%w.width,Yt=Math.floor(wt/w.width),pe=_t,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(s.TEXTURE_2D,0,Et,Yt,pe,mt,G,Y,w.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function yt(D,w,G){let Y=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=s.TEXTURE_3D);let q=at(D,w),ot=w.source;e.bindTexture(Y,D.__webglTexture,s.TEXTURE0+G);let ht=n.get(ot);if(ot.version!==ht.__version||q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=Ee.getPrimaries(Ee.workingColorSpace),Qt=w.colorSpace===di?null:Ee.getPrimaries(w.colorSpace),fe=w.colorSpace===di||mt===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let K=y(w.image,!1,i.maxTextureSize);K=Kt(w,K);let pt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),st=S(w.internalFormat,pt,U,w.normalized,w.colorSpace,w.isVideoTexture);ft(Y,w);let tt,wt=w.mipmaps,_t=w.isVideoTexture!==!0,Et=ht.__version===void 0||q===!0,Yt=ot.dataReady,pe=b(w,K);if(w.isDepthTexture)st=v(w.format===Yi,w.type),Et&&(_t?e.texStorage2D(s.TEXTURE_2D,1,st,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,st,K.width,K.height,0,pt,U,null));else if(w.isDataTexture)if(wt.length>0){_t&&Et&&e.texStorage2D(s.TEXTURE_2D,pe,st,wt[0].width,wt[0].height);for(let mt=0,Qt=wt.length;mt<Qt;mt++)tt=wt[mt],_t?Yt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,pt,U,tt.data):e.texImage2D(s.TEXTURE_2D,mt,st,tt.width,tt.height,0,pt,U,tt.data);w.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(s.TEXTURE_2D,pe,st,K.width,K.height),Yt&&lt(w,K,pt,U)):e.texImage2D(s.TEXTURE_2D,0,st,K.width,K.height,0,pt,U,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,st,wt[0].width,wt[0].height,K.depth);for(let mt=0,Qt=wt.length;mt<Qt;mt++)if(tt=wt[mt],w.format!==fi)if(pt!==null)if(_t){if(Yt)if(w.layerUpdates.size>0){let fe=Mu(tt.width,tt.height,w.format,w.type);for(let Dt of w.layerUpdates){let De=tt.data.subarray(Dt*fe/tt.data.BYTES_PER_ELEMENT,(Dt+1)*fe/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Dt,tt.width,tt.height,1,pt,De)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,K.depth,pt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,st,tt.width,tt.height,K.depth,0,tt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,K.depth,pt,U,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,st,tt.width,tt.height,K.depth,0,pt,U,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&Et&&e.texStorage2D(s.TEXTURE_2D,pe,st,wt[0].width,wt[0].height);for(let mt=0,Qt=wt.length;mt<Qt;mt++)tt=wt[mt],w.format!==fi?pt!==null?_t?Yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,pt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,st,tt.width,tt.height,0,tt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Yt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,pt,U,tt.data):e.texImage2D(s.TEXTURE_2D,mt,st,tt.width,tt.height,0,pt,U,tt.data)}else if(w.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,st,K.width,K.height,K.depth),Yt)if(w.layerUpdates.size>0){let mt=Mu(K.width,K.height,w.format,w.type);for(let Qt of w.layerUpdates){let fe=K.data.subarray(Qt*mt/K.data.BYTES_PER_ELEMENT,(Qt+1)*mt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,K.width,K.height,1,pt,U,fe)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,U,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,K.width,K.height,K.depth,0,pt,U,K.data);else if(w.isData3DTexture)_t?(Et&&e.texStorage3D(s.TEXTURE_3D,pe,st,K.width,K.height,K.depth),Yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,U,K.data)):e.texImage3D(s.TEXTURE_3D,0,st,K.width,K.height,K.depth,0,pt,U,K.data);else if(w.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(s.TEXTURE_2D,pe,st,K.width,K.height);else{let mt=K.width,Qt=K.height;for(let fe=0;fe<pe;fe++)e.texImage2D(s.TEXTURE_2D,fe,st,mt,Qt,0,pt,U,null),mt>>=1,Qt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let mt=s.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),K.parentNode!==mt){mt.appendChild(K),h.add(w),mt.onpaint=Qt=>{let fe=Qt.changedElements;for(let Dt of h)fe.includes(Dt.image)&&(Dt.needsUpdate=!0)},mt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let fe=s.RGBA,Dt=s.RGBA,De=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,fe,Dt,De,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(wt.length>0){if(_t&&Et){let mt=re(wt[0]);e.texStorage2D(s.TEXTURE_2D,pe,st,mt.width,mt.height)}for(let mt=0,Qt=wt.length;mt<Qt;mt++)tt=wt[mt],_t?Yt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,pt,U,tt):e.texImage2D(s.TEXTURE_2D,mt,st,pt,U,tt);w.generateMipmaps=!1}else if(_t){if(Et){let mt=re(K);e.texStorage2D(s.TEXTURE_2D,pe,st,mt.width,mt.height)}Yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,U,K)}else e.texImage2D(s.TEXTURE_2D,0,st,pt,U,K);M(w)&&w.mipmapsAutoUpdate===!0&&_(Y),ht.__version=ot.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Nt(D,w,G){if(w.image.length!==6)return;let Y=at(D,w),q=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+G);let ot=n.get(q);if(q.version!==ot.__version||Y===!0){e.activeTexture(s.TEXTURE0+G);let ht=Ee.getPrimaries(Ee.workingColorSpace),J=w.colorSpace===di?null:Ee.getPrimaries(w.colorSpace),K=w.colorSpace===di||ht===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Dt=0;Dt<6;Dt++)!pt&&!U?st[Dt]=y(w.image[Dt],!0,i.maxCubemapSize):st[Dt]=U?w.image[Dt].image:w.image[Dt],st[Dt]=Kt(w,st[Dt]);let tt=st[0],wt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Et=S(w.internalFormat,wt,_t,w.normalized,w.colorSpace),Yt=w.isVideoTexture!==!0,pe=ot.__version===void 0||Y===!0,mt=q.dataReady,Qt=b(w,tt);ft(s.TEXTURE_CUBE_MAP,w);let fe;if(w.isDepthTexture){if(Et=v(w.format===Yi,w.type),pe)if(Yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,tt.width,tt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,tt.width,tt.height,0,wt,_t,null)}else if(pt){Yt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,Et,tt.width,tt.height);for(let Dt=0;Dt<6;Dt++){fe=st[Dt].mipmaps;for(let De=0;De<fe.length;De++){let ln=fe[De];w.format!==fi?wt!==null?Yt?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De,0,0,ln.width,ln.height,wt,ln.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De,Et,ln.width,ln.height,0,ln.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De,0,0,ln.width,ln.height,wt,_t,ln.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De,Et,ln.width,ln.height,0,wt,_t,ln.data)}}}else{if(fe=w.mipmaps,Yt&&pe){fe.length>0&&Qt++;let Dt=re(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,Et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(U){Yt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,st[Dt].width,st[Dt].height,wt,_t,st[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,st[Dt].width,st[Dt].height,0,wt,_t,st[Dt].data);for(let De=0;De<fe.length;De++){let Qi=fe[De].image[Dt].image;Yt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De+1,0,0,Qi.width,Qi.height,wt,_t,Qi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De+1,Et,Qi.width,Qi.height,0,wt,_t,Qi.data)}}else{Yt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,wt,_t,st[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,wt,_t,st[Dt]);for(let De=0;De<fe.length;De++){let ln=fe[De];Yt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De+1,0,0,wt,_t,ln.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,De+1,Et,wt,_t,ln.image[Dt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ot.__version=q.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function dt(D,w,G,Y,q,ot){let ht=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,ht,J,G.normalized,G.colorSpace),pt=n.get(w),U=n.get(G);if(U.__renderTarget=w,!pt.__hasExternalTextures){let st=Math.max(1,w.width>>ot),tt=Math.max(1,w.height>>ot);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,ot,K,st,tt,w.depth,0,ht,J,null):e.texImage2D(q,ot,K,st,tt,0,ht,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,q,U.__webglTexture,0,Te(w)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,q,U.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(D,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){let Y=w.depthTexture,q=Y&&Y.isDepthTexture?Y.type:null,ot=v(w.stencilBuffer,q),ht=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(w),ot,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(w),ot,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ot,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,D)}else{let Y=w.textures;for(let q=0;q<Y.length;q++){let ot=Y[q],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),K=S(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);bt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(w),K,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(w),K,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,K,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(D,w,G){let Y=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(w.depthTexture);q.__renderTarget=w;let ot=Y?w.depthTexture.image[0]:w.depthTexture.image;(!q.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),Y?xt(w.depthTexture,0):gt(w.depthTexture,0);let ht=q.__webglTexture,J=Te(w),K=Y?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,pt=w.depthTexture.format===Yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wi)bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,K,ht,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,pt,K,ht,0);else if(w.depthTexture.format===Yi)bt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,K,ht,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,pt,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(D){let w=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let Y=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",q)};Y.addEventListener("dispose",q),w.__depthDisposeCallback=q}w.__boundDepthTexture=Y}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)Ft(w.__webglFramebuffer[Y],D,Y);else D.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],D,0):Ft(w.__webglFramebuffer,D,0);else if(G){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[Y],D,!1);else{let q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ot)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,D,!1);else{let q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(D,w,G){let Y=n.get(D);w!==void 0&&dt(Y.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Jt(D)}function Me(D){let w=D.texture,G=n.get(D),Y=n.get(w);D.addEventListener("dispose",I),C(D);let q=D.textures,ot=D.isWebGLCubeRenderTarget===!0,ht=q.length>1;if(ht||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=w.version,o.memory.textures++),ot){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[J][K]=s.createFramebuffer()}else G.__webglFramebuffer[J]=s.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ht)for(let J=0,K=q.length;J<K;J++){let pt=n.get(q[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<q.length;J++){let K=q[J];G.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let pt=r.convert(K.format,K.colorSpace),U=r.convert(K.type),st=S(K.internalFormat,pt,U,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),tt=Te(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,st,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,G.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),ft(s.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)dt(G.__webglFramebuffer[J][K],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else dt(G.__webglFramebuffer[J],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,K=q.length;J<K;J++){let pt=q[J],U=n.get(pt),st=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,U.__webglTexture),ft(st,pt),dt(G.__webglFramebuffer,D,pt,s.COLOR_ATTACHMENT0+J,st,0),M(pt)&&_(st)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,Y.__webglTexture),ft(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)dt(G.__webglFramebuffer[K],D,w,s.COLOR_ATTACHMENT0,J,K);else dt(G.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,J,0);M(w)?_(J):w.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Jt(D)}function B(D){let w=D.textures;for(let G=0,Y=w.length;G<Y;G++){let q=w[G];if(M(q)&&q.mipmapsAutoUpdate===!0){let ot=E(D),ht=n.get(q).__webglTexture;e.bindTexture(ot,ht),_(ot),e.unbindTexture()}}}let Ze=[];function ue(D){if(D.samples>0){if(bt(D)===!1){let w=D.textures,G=D.width,Y=D.height,q=s.COLOR_BUFFER_BIT,ot=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(D),J=w.length>1;if(J)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let U=n.get(w[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,G,Y,0,0,G,Y,q,s.NEAREST),c===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ze.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let U=n.get(w[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Te(D){return Math.min(i.maxSamples,D.samples)}function bt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(D){let w=o.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Kt(D,w){let G=D.colorSpace,Y=D.format,q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==io&&G!==di&&(Ee.getTransfer(G)===Ie?(Y!==fi||q!==Fn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",G)),w}function re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Vt,this.resetTextureUnits=it,this.getTextureUnits=et,this.setTextureUnits=Pt,this.setTexture2D=gt,this.setTexture2DArray=It,this.setTexture3D=Wt,this.setTextureCube=xt,this.rebindTextures=ie,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=bt,this.dispose=O}function b1(s,t){function e(n,i=di){let r,o=Ee.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Cc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return s.BYTE;if(n===iu)return s.SHORT;if(n===Ar)return s.UNSIGNED_SHORT;if(n===Rc)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===ou)return s.ALPHA;if(n===au)return s.RGB;if(n===fi)return s.RGBA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===Ic)return s.RED;if(n===Lc)return s.RED_INTEGER;if(n===ds)return s.RG;if(n===Dc)return s.RG_INTEGER;if(n===Nc)return s.RGBA_INTEGER;if(n===Uo||n===Oo||n===ko||n===Bo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Uc||n===Oc||n===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===Hc||n===zc||n===Gc||n===Vc||n===Ho||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===Hc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===jc||n===Jc||n===Kc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===ll||n===zo||n===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:S1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Fu,m={},y=e.getContextAttributes(),M=null,_=null,E=[],S=[],v=new ct,b=null,C=null,A=new Ve;A.viewport=new qe;let T=new Ve;T.viewport=new qe;let I=[A,T],N=new Mc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=E[Q];return gt===void 0&&(gt=new yr,E[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=E[Q];return gt===void 0&&(gt=new yr,E[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=E[Q];return gt===void 0&&(gt=new yr,E[Q]=gt),gt.getHandSpace()};function z(Q){let gt=S.indexOf(Q.inputSource);if(gt===-1)return;let It=E[gt];It!==void 0&&(It.update(Q.inputSource,Q.frame,l||o),It.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",rt);for(let Q=0;Q<E.length;Q++){let gt=S[Q];gt!==null&&(S[Q]=null,E[Q].disconnect(gt))}P=null,O=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(M),d=null,f=null,h=null,i=null,_=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Wt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?Yi:Wi,Wt=y.stencil?Bs:ui);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new dn(f.textureWidth,f.textureHeight,{format:fi,type:Fn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,It),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new dn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function rt(Q){for(let gt=0;gt<Q.removed.length;gt++){let It=Q.removed[gt],Wt=S.indexOf(It);Wt>=0&&(S[Wt]=null,E[Wt].disconnect(It))}for(let gt=0;gt<Q.added.length;gt++){let It=Q.added[gt],Wt=S.indexOf(It);if(Wt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=S.length){S.push(It),Wt=Bt;break}else if(S[Bt]===null){S[Bt]=It,Wt=Bt;break}if(Wt===-1)break}let xt=E[Wt];xt&&xt.connect(It)}}function V(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let gt=Q.near,It=Q.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(It=g.depthFar)),N.near=T.near=A.near=gt,N.far=T.far=A.far=It,(P!==N.near||O!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,O=N.far),N.layers.mask=Q.layers.mask|6,A.layers.mask=N.layers.mask&-5,T.layers.mask=N.layers.mask&-3;let Wt=Q.parent,xt=N.cameras;V(N,Wt);for(let Bt=0;Bt<xt.length;Bt++)V(xt[Bt],Wt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,N,Wt)};function it(Q,gt,It){It===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(It.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Cs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Q){return m[Q]};let et=null;function Pt(Q,gt){if(u=gt.getViewerPose(l||o),p=gt,u!==null){let It=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Wt=!1;It.length!==N.cameras.length&&(N.cameras.length=0,Wt=!0);for(let jt=0;jt<It.length;jt++){let ft=It[jt],at=null;if(d!==null)at=d.getViewport(ft);else{let lt=h.getViewSubImage(f,ft);at=lt.viewport,jt===0&&(t.setRenderTargetTextures(_,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(_))}let nt=I[jt];nt===void 0&&(nt=new Ve,nt.layers.enable(jt),nt.viewport=new qe,I[jt]=nt),nt.matrix.fromArray(ft.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ft.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(at.x,at.y,at.width,at.height),jt===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Wt===!0&&N.cameras.push(nt)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let jt=h.getDepthInformation(It[0]);jt&&jt.isValid&&jt.texture&&g.init(jt,i.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let jt=0;jt<It.length;jt++){let ft=It[jt].camera;if(ft){let at=m[ft];at||(at=new yo,m[ft]=at);let nt=h.getCameraImage(ft);at.sourceTexture=nt}}}}for(let It=0;It<E.length;It++){let Wt=S[It],xt=E[It];Wt!==null&&xt!==void 0&&xt.update(Wt,gt,l||o)}et&&et(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Vt=new Op;Vt.setAnimationLoop(Pt),this.setAnimationLoop=function(Q){et=Q},this.dispose=function(){}}},w1=new de,Yp=new ae;Yp.set(-1,0,0,0,1,0,0,0,1);function T1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A1(s,t,e,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(p(y),_=c(y),i[y.id]=_,y.addEventListener("dispose",g));let E=M.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let M=s.createBuffer(),_=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(y){let M=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,v=_.length;S<v;S++){let b=_[S];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)u(b[C],S,C,E);else u(b,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,M,_,E){if(f(y,M,_,E)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let A=v[C],T=x(A,!0);h(A,y.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function h(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function f(y,M,_,E){let S=y.value,v=M+"_"+_;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let b=E[v],C=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(C=!0);return C}return d(S,E,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let E=M[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,E=16;for(let v=0,b=M.length;v<b;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,T=C.length;A<T;A++){let I=C[A],N=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(M[v])||Array.isArray(I.value),O=_;for(let H=0,rt=N.length;H<rt;H++){let V=N[H],it=x(V,P),et=_%E,Pt=et%it.boundary,Vt=et+Pt;_+=Pt,Vt!==0&&E-Vt<it.storage&&(_+=E-Vt),H===0&&(O=_),_+=it.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((_-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let S=_%E;return S>0&&(_+=E-S),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let M=y.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function C1(){return Ci===null&&(Ci=new po(R1,16,16,ds,In),Ci.name="DFG_LUT",Ci.minFilter=Pn,Ci.magFilter=Pn,Ci.wrapS=_i,Ci.wrapT=_i,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ml=class{constructor(t={}){let{canvas:e=sp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([Nc,Dc,Lc]),m=new Set([Fn,ui,Ar,Bs,Cc,Pc]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,S=null,v=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,T=!1,I=null,N=null,P=null,O=null;this._outputColorSpace=Xe;let z=0,H=0,rt=null,V=-1,it=null,et=new qe,Pt=new qe,Vt=null,Q=new vt(0),gt=0,It=e.width,Wt=e.height,xt=1,Bt=null,ve=null,jt=new qe(0,0,It,Wt),ft=new qe(0,0,It,Wt),at=!1,nt=new os,lt=new Qa,yt=!1,Nt=!1,dt=new de,ne=new L,Ft=new qe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Me(){return rt===null?xt:1}let B=n;function Ze(R,k){return e.getContext(R,k)}let ue,Te,bt,ze,Kt,re,D,w,G,Y,q,ot,ht,J,K,pt,U,st,tt,wt,_t,Et,Yt;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),B===null){let k="webgl2";if(B=Ze(k,R),B===null)throw Ze(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(R){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),oe("WebGLRenderer: "+R.message),R}function pe(){ue=new Hv(B),ue.init(),_t=new b1(B,ue),Te=new Cv(B,ue,t,_t),bt=new _1(B,ue),Te.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),O=B.createFramebuffer(),ze=new Vv(B),Kt=new o1,re=new M1(B,ue,bt,Kt,Te,_t,ze),D=new Bv(A),w=new Xg(B),Et=new Av(B,w),G=new zv(B,w,ze,Et),Y=new Xv(B,G,w,Et,ze),st=new Wv(B,Te,re),K=new Pv(Kt),q=new r1(A,D,ue,Te,Et,K),ot=new T1(A,Kt),ht=new c1,J=new p1(ue),U=new Tv(A,D,bt,Y,p,c),pt=new v1(A,Y,Te),Yt=new A1(B,ze,Te,bt),tt=new Rv(B,ue,ze),wt=new Gv(B,ue,ze),ze.programs=q.programs,A.capabilities=Te,A.extensions=ue,A.properties=Kt,A.renderLists=ht,A.shadowMap=pt,A.state=bt,A.info=ze}x!==Fn&&(C=new Yv(x,e.width,e.height,a,i,r));let mt=new Uu(A,B);this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(R){R!==void 0&&(xt=R,this.setSize(It,Wt,!1))},this.getSize=function(R){return R.set(It,Wt)},this.setSize=function(R,k,j=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}It=R,Wt=k,e.width=Math.floor(R*xt),e.height=Math.floor(k*xt),j===!0&&(e.style.width=R+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(It*xt,Wt*xt).floor()},this.setDrawingBufferSize=function(R,k,j){It=R,Wt=k,xt=j,e.width=Math.floor(R*j),e.height=Math.floor(k*j),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===Fn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(jt)},this.setViewport=function(R,k,j,W){R.isVector4?jt.set(R.x,R.y,R.z,R.w):jt.set(R,k,j,W),bt.viewport(et.copy(jt).multiplyScalar(Me()).round())},this.getScissor=function(R){return R.copy(ft)},this.setScissor=function(R,k,j,W){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,k,j,W),bt.scissor(Pt.copy(ft).multiplyScalar(Me()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(R){bt.setScissorTest(at=R)},this.setOpaqueSort=function(R){Bt=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,j=!0){let W=0;if(R){let X=!1;if(rt!==null){let Ct=rt.texture.format;X=g.has(Ct)}if(X){let Ct=rt.texture.type,Ht=m.has(Ct),At=U.getClearColor(),Ut=U.getClearAlpha(),Xt=At.r,he=At.g,be=At.b;Ht?(y[0]=Xt,y[1]=he,y[2]=be,y[3]=Ut,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Xt,M[1]=he,M[2]=be,M[3]=Ut,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}k&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),U.dispose(),ht.dispose(),J.dispose(),re.dispose(),Kt.dispose(),D.dispose(),Y.dispose(),G.dispose(),Et.dispose(),Yt.dispose(),q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Pf),mt.removeEventListener("sessionend",If),_s.stop()};function Qt(R){R.preventDefault(),oo("WebGLRenderer: Context Lost."),T=!0}function fe(){oo("WebGLRenderer: Context Restored."),T=!1;let R=ze.autoReset,k=pt.enabled,j=pt.autoUpdate,W=pt.needsUpdate,X=pt.type;pe(),ze.autoReset=R,pt.enabled=k,pt.autoUpdate=j,pt.needsUpdate=W,pt.type=X}function Dt(R){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){let k=R.target;k.removeEventListener("dispose",De),ln(k)}function ln(R){Qi(R),Kt.remove(R)}function Qi(R){let k=Kt.get(R).programs;k!==void 0&&(k.forEach(function(j){q.releaseProgram(j)}),R.isShaderMaterial&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,j,W,X,Ct){k===null&&(k=Jt);let Ht=X.isMesh&&X.matrixWorld.determinantAffine()<0,At=vm(R,k,j,W,X);bt.setMaterial(W,Ht);let Ut=j.index,Xt=1;if(W.wireframe===!0){if(Ut=G.getWireframeAttribute(j),Ut===void 0)return;Xt=2}let he=j.drawRange,be=j.attributes.position,zt=he.start*Xt,Se=(he.start+he.count)*Xt;Ct!==null&&(zt=Math.max(zt,Ct.start*Xt),Se=Math.min(Se,(Ct.start+Ct.count)*Xt)),Ut!==null?(zt=Math.max(zt,0),Se=Math.min(Se,Ut.count)):be!=null&&(zt=Math.max(zt,0),Se=Math.min(Se,be.count));let tn=Se-zt;if(tn<0||tn===1/0)return;Et.setup(X,W,At,j,Ut);let Be,Ue=tt;if(Ut!==null&&(Be=w.get(Ut),Ue=wt,Ue.setIndex(Be)),X.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*Me()),Ue.setMode(B.LINES)):Ue.setMode(B.TRIANGLES);else if(X.isLine){let Sn=W.linewidth;Sn===void 0&&(Sn=1),bt.setLineWidth(Sn*Me()),X.isLineSegments?Ue.setMode(B.LINES):X.isLineLoop?Ue.setMode(B.LINE_LOOP):Ue.setMode(B.LINE_STRIP)}else X.isPoints?Ue.setMode(B.POINTS):X.isSprite&&Ue.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,Gt=X._multiDrawCounts,Rn=X._multiDrawCount,Ce=Ut?w.get(Ut).bytesPerElement:1,Ms=Kt.get(W).currentProgram.getUniforms();for(let En=0;En<Rn;En++)Ms.setValue(B,"_gl_DrawID",En),Ue.render(Sn[En]/Ce,Gt[En])}else if(X.isInstancedMesh)Ue.renderInstances(zt,tn,X.count);else if(j.isInstancedBufferGeometry){let Sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,Sn);Ue.renderInstances(zt,tn,Gt)}else Ue.render(zt,tn)};function Cf(R,k,j,W){I!==null&&R.isNodeMaterial&&I.setObject(W,R),yt===!0&&K.setState(R,j,!1),R.transparent===!0&&R.side===Re&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Hr(R,k,W),R.side=Ai,R.needsUpdate=!0,Hr(R,k,W),R.side=Re):Hr(R,k,W)}this.compile=function(R,k,j=null){j===null&&(j=R),I!==null&&I.renderStart(R,k,j),S=J.get(j),S.init(k),b.push(S),j.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),R!==j&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Nt=this.localClippingEnabled,yt=K.init(this.clippingPlanes,Nt),yt===!0&&K.setGlobalState(this.clippingPlanes,k),I!==null&&pt.render(S.state.shadowsArray,j,k);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ct=X.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let At=Ct[Ht];Cf(At,j,k,X),W.add(At)}else Cf(Ct,j,k,X),W.add(Ct)}),S=b.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(R,k,j=null){let W=this.compile(R,k,j);return new Promise(X=>{function Ct(){if(W.forEach(function(Ht){let Ut=Kt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&W.delete(Ht)}),W.size===0){X(R);return}setTimeout(Ct,10)}ue.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ih=null;function xm(R){ih&&ih(R)}function Pf(){_s.stop()}function If(){_s.start()}let _s=new Op;_s.setAnimationLoop(xm),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(R){ih=R,mt.setAnimationLoop(R),R===null?_s.stop():_s.start()},mt.addEventListener("sessionstart",Pf),mt.addEventListener("sessionend",If),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(R,k);let j=mt.enabled===!0&&mt.isPresenting===!0,W=C!==null&&(rt===null||j)&&C.begin(A,rt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,k,rt),S=J.get(R,b.length),S.init(k),S.state.textureUnits=re.getTextureUnits(),b.push(S),dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?lt.setFromArrayCamera(k):nt.setFromProjectionMatrix(dt,qn,k.reversedDepth),Nt=this.localClippingEnabled,yt=K.init(this.clippingPlanes,Nt),E=ht.get(R,v.length),E.init(),v.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&sh(Ht,k,-1/0,A.sortObjects)}sh(R,k,0,A.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Bt,ve),ie=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ie&&U.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),yt===!0&&K.beginShadows();let X=S.state.shadowsArray;if(pt.render(X,R,k),yt===!0&&K.endShadows(),(W&&C.hasRenderPass())===!1){let Ht=E.opaque,At=E.transmissive;if(S.setupLights(),k.isArrayCamera){let Ut=k.cameras;if(At.length>0)for(let Xt=0,he=Ut.length;Xt<he;Xt++){let be=Ut[Xt];Df(Ht,At,R,be)}ie&&U.render(R);for(let Xt=0,he=Ut.length;Xt<he;Xt++){let be=Ut[Xt];Lf(E,R,be,be.viewport)}}else At.length>0&&Df(Ht,At,R,k),ie&&U.render(R),Lf(E,R,k)}rt!==null&&H===0&&(re.updateMultisampleRenderTarget(rt),re.updateRenderTargetMipmap(rt)),W&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,k),Et.resetDefaultState(),V=-1,it=null,b.pop(),b.length>0?(S=b[b.length-1],re.setTextureUnits(S.state.textureUnits),yt===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function sh(R,k,j,W){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ht=k.isArrayCamera?lt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){W&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let At=Y.update(R),Ut=R.material;Ut.visible&&E.push(R,At,Ut,j,Ft.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Ht=k.isArrayCamera?lt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){let At=Y.update(R),Ut=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Ut)){let Xt=At.groups;for(let he=0,be=Xt.length;he<be;he++){let zt=Xt[he],Se=Ut[zt.materialIndex];Se&&Se.visible&&E.push(R,At,Se,j,Ft.z,zt,k)}}else Ut.visible&&E.push(R,At,Ut,j,Ft.z,null,k)}}}let Ct=R.children;for(let Ht=0,At=Ct.length;Ht<At;Ht++)sh(Ct[Ht],k,j,W)}function Lf(R,k,j,W){let{opaque:X,transmissive:Ct,transparent:Ht}=R;S.setupLightsView(j),yt===!0&&K.setGlobalState(A.clippingPlanes,j),W&&bt.viewport(et.copy(W)),X.length>0&&oa(X,k,j),Ct.length>0&&oa(Ct,k,j),Ht.length>0&&oa(Ht,k,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Df(R,k,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let zt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new dn(1,1,{generateMipmaps:!0,type:zt?In:Fn,minFilter:Vn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[W.id],Ht=W.viewport||et;Ct.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),Ut=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(Q),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ie&&U.render(j);let he=A.toneMapping;A.toneMapping=Ri;let be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),yt===!0&&K.setGlobalState(A.clippingPlanes,W),oa(R,j,W),re.updateMultisampleRenderTarget(Ct),re.updateRenderTargetMipmap(Ct),ue.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Se=0,tn=k.length;Se<tn;Se++){let Be=k[Se],{object:Ue,geometry:Sn,material:Gt,group:Rn}=Be;if(Gt.side===Re&&Ue.layers.test(W.layers)){let Ce=Gt.side;Gt.side=sn,Gt.needsUpdate=!0,Nf(Ue,j,W,Sn,Gt,Rn),Gt.side=Ce,Gt.needsUpdate=!0,zt=!0}}zt===!0&&(re.updateMultisampleRenderTarget(Ct),re.updateRenderTargetMipmap(Ct))}A.setRenderTarget(At,Ut,Xt),A.setClearColor(Q,gt),be!==void 0&&(W.viewport=be),A.toneMapping=he}function oa(R,k,j){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Ct=R.length;X<Ct;X++){let Ht=R[X],{object:At,geometry:Ut,group:Xt}=Ht,he=Ht.material;he.allowOverride===!0&&W!==null&&(he=W),At.layers.test(j.layers)&&Nf(At,k,j,Ut,he,Xt)}}function Nf(R,k,j,W,X,Ct){I!==null&&X.isNodeMaterial&&I.setObject(R,X),R.onBeforeRender(A,k,j,W,X,Ct),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(A,k,j,W,R,Ct),X.transparent===!0&&X.side===Re&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,A.renderBufferDirect(j,k,W,X,R,Ct),X.side=Ai,X.needsUpdate=!0,A.renderBufferDirect(j,k,W,X,R,Ct),X.side=Re):A.renderBufferDirect(j,k,W,X,R,Ct),R.onAfterRender(A,k,j,W,X,Ct)}function Ff(R){let k=0;for(let j of R)j.texture!==null&&k++;return k}function Hr(R,k,j){k.isScene!==!0&&(k=Jt);let W=Kt.get(R),X=S.state.lights,Ct=S.state.shadowsArray,Ht=X.state.version,At=q.getParameters(R,X.state,Ct,k,j,S.state.lightProbeGridArray),Ut=q.getProgramCacheKey(At),Xt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=D.get(R.envMap||W.environment,he),W.envMapRotation=W.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",De),Xt=new Map,W.programs=Xt,W.programVariants=new Map);let be=Xt.get(Ut);if(be!==void 0){if(W.currentProgram===be&&W.lightsStateVersion===Ht)return Of(R,At),be}else At.uniforms=q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,j,At),R.onBeforeCompile(At,A),be=q.acquireProgram(At,Ut),Xt.set(Ut,be),W.uniforms=At.uniforms;let zt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=K.uniform),Of(R,At),W.needsLights=Mm(R),W.lightsStateVersion=Ht,W.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.lightProbe.value=X.state.probe,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Ff(S.state.lightProbeGridArray),W.currentProgram=be,W.uniformsList=null,be}function ym(R,k,j,W,X){let Ct=Kt.get(R),Ht=Ct.currentProgram.id+","+W+","+X,At=Ct.programVariants.get(Ht);return At===void 0?(At=Hr(R,k,j),Ct.programVariants.set(Ht,At)):(Ct.currentProgram=At,Ct.uniformsList=null,Ct.outputColorSpace=W,Ct.toneMapping=X),At}function Uf(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Rr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Of(R,k){let j=Kt.get(R);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function vm(R,k,j,W,X){k.isScene!==!0&&(k=Jt),re.resetTextureUnits();let Ct=k.fog,Ht=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,At=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ee.workingColorSpace,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xt=D.get(W.envMap||Ht,Ut),he=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,be=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!j.morphAttributes.position,Se=!!j.morphAttributes.normal,tn=!!j.morphAttributes.color,Be=Ri;W.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Sn=Ue!==void 0?Ue.length:0,Gt=Kt.get(W),Rn=S.state.lights;if(yt===!0&&(Nt===!0||R!==it)){let je=R===it&&W.id===V;K.setState(W,R,je)}let Ce=!1,Ms=!1;W.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Rn.state.version||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Xt||W.fog===!0&&Gt.fog!==Ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==K.numPlanes||Gt.numIntersection!==K.numIntersection)||Gt.vertexAlphas!==he||Gt.vertexTangents!==be||Gt.morphTargets!==zt||Gt.morphNormals!==Se||Gt.morphColors!==tn||Gt.morphTargetsCount!==Sn||Gt.numLightProbeGrids!==Ff(S.state.lightProbeGridArray)?Ce=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Be)&&(Ms=!0):(Ce=!0,Gt.__version=W.version);let En=Gt.currentProgram;(Ce===!0||Ms===!0)&&(En=Ms===!0?ym(W,k,X,At,Be):Hr(W,k,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,En,Gt));let aa=!1,ts=!1,bs=!1,we=En.getUniforms(),xn=Gt.uniforms;if(bt.useProgram(En.program)&&(aa=!0,ts=!0,bs=!0),W.id!==V&&(V=W.id,ts=!0),aa||it!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),we.setValue(B,"projectionMatrix",R.projectionMatrix),we.setValue(B,"viewMatrix",R.matrixWorldInverse);let hn=we.map.cameraPosition;hn!==void 0&&hn.setValue(B,ne.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),it!==R&&(it=R,ts=!0,bs=!0)}if(Gt.needsLights&&(Rn.state.sunShadowMap.length>0&&we.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,re),Rn.state.directionalShadowMap.length>0&&we.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,re),Rn.state.spotShadowMap.length>0&&we.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,re),Rn.state.pointShadowMap.length>0&&we.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,re)),X.isSkinnedMesh){we.setOptional(B,X,"bindMatrix"),we.setOptional(B,X,"bindMatrixInverse");let je=X.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),we.setValue(B,"boneTexture",je.boneTexture,re))}X.isBatchedMesh&&(we.setOptional(B,X,"batchingTexture"),we.setValue(B,"batchingTexture",X._matricesTexture,re),we.setOptional(B,X,"batchingIdTexture"),we.setValue(B,"batchingIdTexture",X._indirectTexture,re),we.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(B,"batchingColorTexture",X._colorsTexture,re));let ii=j.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&st.update(X,j,En),(ts||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,we.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=C1()),ts){if(we.setValue(B,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&_m(xn,bs),Ct&&W.fog===!0&&ot.refreshFogUniforms(xn,Ct),ot.refreshMaterialUniforms(xn,W,xt,Wt,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let je=_,hn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(je.textures[hn]=Ui.texture,je.min[hn]=Ui.boundingBox.min,je.max[hn]=Ui.boundingBox.max,je.resolution[hn]=Ui.resolution,hn++);for(let Ui in je)je[Ui].length=hn;xn.probesSH.value=je.textures,xn.probesMin.value=je.min,xn.probesMax.value=je.max,xn.probesResolution.value=je.resolution}Rr.upload(B,Uf(Gt),xn,re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Rr.upload(B,Uf(Gt),xn,re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(B,"center",X.center),we.setValue(B,"modelViewMatrix",X.modelViewMatrix),we.setValue(B,"normalMatrix",X.normalMatrix),we.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let je=W.uniformsGroups;for(let hn=0,Ui=je.length;hn<Ui;hn++){let Bf=je[hn];Yt.update(Bf,En),Yt.bind(Bf,En)}}return En}function _m(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Mm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(R,k,j){let W=Kt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Kt.get(R.texture).__webglTexture=k,Kt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let j=Kt.get(R);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,j=0){rt=R,z=k,H=j;let W=null,X=!1,Ct=!1;if(R){let At=Kt.get(R);if(At.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(B.FRAMEBUFFER,At.__webglFramebuffer),et.copy(R.viewport),Pt.copy(R.scissor),Vt=R.scissorTest,bt.viewport(et),bt.scissor(Pt),bt.setScissorTest(Vt),V=-1;return}else if(At.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(At.__hasExternalTextures)re.rebindTextures(R,Kt.get(R.texture).__webglTexture,Kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(At.__boundDepthTexture!==he){if(he!==null&&Kt.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}let Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ct=!0);let Xt=Kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?W=Xt[k][j]:W=Xt[k],X=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?W=Kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[j]:W=Xt,et.copy(R.viewport),Pt.copy(R.scissor),Vt=R.scissorTest}else et.copy(jt).multiplyScalar(xt).floor(),Pt.copy(ft).multiplyScalar(xt).floor(),Vt=at;if(j!==0&&(W=N),bt.bindFramebuffer(B.FRAMEBUFFER,W)&&bt.drawBuffers(R,W),bt.viewport(et),bt.scissor(Pt),bt.setScissorTest(Vt),X){let At=Kt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,j)}else if(Ct){let At=k;for(let Ut=0;Ut<R.textures.length;Ut++){let Xt=Kt.get(R.textures[Ut]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ut,Xt.__webglTexture,j,At)}}else if(R!==null&&j!==0){let At=Kt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,j)}V=-1};function kf(R){let k=Kt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Te.textureFormatReadable(R.format),k.__typeReadable=Te.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,j,W,X,Ct,Ht,At=0){if(!(R&&R.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){bt.bindFramebuffer(B.FRAMEBUFFER,Ut);try{let Xt=R.textures[At],he=Xt.format,be=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let zt=kf(Xt);if(zt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-W&&j>=0&&j<=R.height-X&&B.readPixels(k,j,W,X,_t.convert(he),_t.convert(be),Ct)}finally{let Xt=rt!==null?Kt.get(rt).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,k,j,W,X,Ct,Ht,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(k>=0&&k<=R.width-W&&j>=0&&j<=R.height-X){bt.bindFramebuffer(B.FRAMEBUFFER,Ut);let Xt=R.textures[At],he=Xt.format,be=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+At);let zt=kf(Xt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(k,j,W,X,_t.convert(he),_t.convert(be),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let tn=rt!==null?Kt.get(rt).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,tn);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await op(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Se),B.deleteSync(Be),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,j=0){let W=Math.pow(2,-j),X=Math.floor(R.image.width*W),Ct=Math.floor(R.image.height*W),Ht=k!==null?k.x:0,At=k!==null?k.y:0;re.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ht,At,X,Ct),bt.unbindTexture()},this.copyTextureToTexture=function(R,k,j=null,W=null,X=0,Ct=0){let Ht,At,Ut,Xt,he,be,zt,Se,tn,Be=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(j!==null)Ht=j.max.x-j.min.x,At=j.max.y-j.min.y,Ut=j.isBox3?j.max.z-j.min.z:1,Xt=j.min.x,he=j.min.y,be=j.isBox3?j.min.z:0;else{let we=Math.pow(2,-X);Ht=Math.floor(Be.width*we),At=Math.floor(Be.height*we),R.isDataArrayTexture?Ut=Be.depth:R.isData3DTexture?Ut=Math.floor(Be.depth*we):Ut=1,Xt=0,he=0,be=0}W!==null?(zt=W.x,Se=W.y,tn=W.z):(zt=0,Se=0,tn=0);let Ue=_t.convert(k.format),Sn=_t.convert(k.type),Gt;k.isData3DTexture?(re.setTexture3D(k,0),Gt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(re.setTexture2DArray(k,0),Gt=B.TEXTURE_2D_ARRAY):(re.setTexture2D(k,0),Gt=B.TEXTURE_2D),bt.activeTexture(B.TEXTURE0),bt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),bt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),bt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=bt.getParameter(B.UNPACK_ROW_LENGTH),Ce=bt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ms=bt.getParameter(B.UNPACK_SKIP_PIXELS),En=bt.getParameter(B.UNPACK_SKIP_ROWS),aa=bt.getParameter(B.UNPACK_SKIP_IMAGES);bt.pixelStorei(B.UNPACK_ROW_LENGTH,Be.width),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Be.height),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),bt.pixelStorei(B.UNPACK_SKIP_ROWS,he),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,be);let ts=R.isDataArrayTexture||R.isData3DTexture,bs=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let we=Kt.get(R),xn=Kt.get(k),ii=Kt.get(we.__renderTarget),je=Kt.get(xn.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,ii.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let hn=0;hn<Ut;hn++)ts&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(R).__webglTexture,X,be+hn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(k).__webglTexture,Ct,tn+hn)),B.blitFramebuffer(Xt,he,Xt+Ht,he+At,zt,Se,zt+Ht,Se+At,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Kt.has(R)){let we=Kt.get(R),xn=Kt.get(k);bt.bindFramebuffer(B.READ_FRAMEBUFFER,P),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ii=0;ii<Ut;ii++)ts?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,X,be+ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,X),bs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,Ct,tn+ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,Ct),X!==0?B.blitFramebuffer(Xt,he,Xt+Ht,he+At,zt,Se,zt+Ht,Se+At,B.COLOR_BUFFER_BIT,B.NEAREST):bs?B.copyTexSubImage3D(Gt,Ct,zt,Se,tn+ii,Xt,he,Ht,At):B.copyTexSubImage2D(Gt,Ct,zt,Se,Xt,he,Ht,At);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bs?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Gt,Ct,zt,Se,tn,Ht,At,Ut,Ue,Sn,Be.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,Ct,zt,Se,tn,Ht,At,Ut,Ue,Be.data):B.texSubImage3D(Gt,Ct,zt,Se,tn,Ht,At,Ut,Ue,Sn,Be):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,zt,Se,Ht,At,Ue,Sn,Be.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,zt,Se,Be.width,Be.height,Ue,Be.data):B.texSubImage2D(B.TEXTURE_2D,Ct,zt,Se,Ht,At,Ue,Sn,Be);bt.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ms),bt.pixelStorei(B.UNPACK_SKIP_ROWS,En),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,aa),Ct===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Gt),bt.unbindTexture()},this.initRenderTarget=function(R){Kt.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){z=0,H=0,rt=null,bt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Wn=[{id:"home",name:"Bunny Hometown",place:"Hudsonville, Michigan",flag:"\u{1F3E1}",lat:42.8709,lon:-85.865,loop:{dx:-120,dz:40,rx:900,rz:640,rot:8,wob:.18,seed:3},branches:[{at:.3,len:.16,side:-1,width:150,kind:"carrots"}],time:"morning",trees:{kind:"round",count:900},animals:["cow","sheep"],obstacles:2,signals:0,stations:3,goal:4,par:330,carrotGoal:40,music:{key:0,tempo:112,voice:"marimba"},intro:"Choo choo! Let\u2019s ride around our town!"},{id:"florida",name:"Rocket Coast",place:"Kennedy Space Center, Florida",flag:"\u{1F680}",lat:28.5863,lon:-80.651,loop:{dx:250,dz:-150,rx:1150,rz:560,rot:5,wob:.14,seed:43},branches:[],time:"noon",sea:!0,trees:{kind:"palm",count:800},props:["rocket"],animals:["gator","flamingo","turtle"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:7,tempo:118,voice:"steel"},intro:"Florida! This is where rockets blast off to space!"},{id:"hawaii",name:"Turtle Beach",place:"North Shore, Hawai\u02BBi",flag:"\u{1F33A}",lat:21.6155,lon:-158.0815,loop:{dx:0,dz:0,rx:1350,rz:330,rot:38,wob:.08,seed:7},branches:[{at:.58,len:.14,side:1,width:170,kind:"beach"}],time:"noon",sea:!0,trees:{kind:"palm",count:700},animals:["turtle","turtle","crab"],obstacles:3,signals:0,stations:3,goal:5,par:380,carrotGoal:45,music:{key:5,tempo:104,voice:"steel"},intro:"Aloha! Sea turtles live here. Watch out for turtles on the track!"},{id:"giza",name:"Pyramid Express",place:"Giza, Egypt",flag:"\u{1F42A}",lat:29.9765,lon:31.1318,loop:{dx:0,dz:0,rx:880,rz:780,rot:30,wob:.12,seed:11},branches:[{at:.12,len:.14,side:1,width:210,kind:"oasis"}],time:"golden",exag:1.15,trees:{kind:"palm",count:220},props:["pyramids"],animals:["camel","camel"],obstacles:3,signals:2,stations:3,goal:6,par:430,carrotGoal:50,music:{key:2,tempo:100,voice:"pluck",minor:!0},intro:"The great pyramids! They are super old and super big."},{id:"monument",name:"Red Rock Valley",place:"Monument Valley, Arizona",flag:"\u{1F335}",lat:36.989,lon:-110.101,loop:{dx:-200,dz:380,rx:1100,rz:650,rot:-12,wob:.2,seed:19},branches:[{at:.22,len:.12,side:1,width:180,kind:"canyon"},{at:.68,len:.12,side:-1,width:180,kind:"carrots"}],time:"sunset",exag:1,trees:{kind:"cactus",count:420},animals:["goat","horse"],obstacles:4,signals:2,stations:4,goal:6,par:480,carrotGoal:55,music:{key:7,tempo:96,voice:"guitar"},intro:"Giant red rocks, as tall as skyscrapers!"},{id:"fuji",name:"Cherry Blossom Lake",place:"Lake Kawaguchi & Mt Fuji, Japan",flag:"\u{1F338}",lat:35.4995,lon:138.7655,outerZ:13,outerN:10,loop:{dx:0,dz:0,rx:1150,rz:520,rot:10,wob:.16,seed:23},branches:[{at:.45,len:.15,side:-1,width:160,kind:"blossom"}],time:"morning",trees:{kind:"blossom",count:1e3},animals:["deer","turtle"],obstacles:4,signals:3,stations:4,goal:7,par:520,carrotGoal:60,music:{key:9,tempo:108,voice:"koto",pentatonic:!0},intro:"Look! That big mountain is Mount Fuji!"},{id:"alps",name:"Waterfall Valley",place:"Lauterbrunnen, Switzerland",flag:"\u{1F3D4}\uFE0F",lat:46.5905,lon:7.9115,loop:{dx:0,dz:0,rx:1080,rz:220,rot:98,wob:.06,seed:29},branches:[{at:.2,len:.13,side:1,width:120,kind:"carrots"}],time:"noon",exag:1,trees:{kind:"pine",count:1400},animals:["cow","goat"],obstacles:5,signals:3,stations:4,goal:8,par:560,carrotGoal:65,music:{key:4,tempo:116,voice:"accordion"},intro:"Mountains and waterfalls! Moo say the cows with bells."},{id:"galapagos",name:"Giant Tortoise Island",place:"Santa Cruz, Gal\xE1pagos",flag:"\u{1F422}",lat:-.662,lon:-90.33,loop:{dx:0,dz:150,rx:1e3,rz:720,rot:0,wob:.22,seed:31},branches:[{at:.15,len:.13,side:1,width:170,kind:"carrots"},{at:.62,len:.13,side:-1,width:170,kind:"tortoise"}],time:"golden",trees:{kind:"round",count:1300,dark:!0},animals:["tortoise","tortoise","tortoise"],obstacles:6,signals:3,stations:4,goal:8,par:600,carrotGoal:70,music:{key:11,tempo:100,voice:"marimba"},intro:"Giant tortoises! They can be 100 years old!"},{id:"aurora",name:"Northern Lights",place:"Troms\xF8, Norway",flag:"\u2744\uFE0F",lat:69.66,lon:18.935,z:16,innerN:12,loop:{dx:0,dz:0,rx:820,rz:620,rot:20,wob:.18,seed:37},branches:[{at:.5,len:.14,side:1,width:150,kind:"lights"}],time:"night",snow:!0,trees:{kind:"snowpine",count:1100},animals:["reindeer","reindeer"],obstacles:6,signals:4,stations:5,goal:9,par:640,carrotGoal:75,music:{key:3,tempo:92,voice:"bell"},intro:"It\u2019s night time at the top of the world. Look at the magic lights in the sky!"}],$p=[{lat:29.97917,lon:31.13417,base:230,h:139},{lat:29.97611,lon:31.13083,base:215,h:136},{lat:29.9725,lon:31.12806,base:103,h:65}];function ye(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Oe=(s,t,e)=>s<t?t:s>e?e:s,an=(s,t,e)=>s+(t-s)*e,pi=(s,t,e)=>{let n=Oe((e-s)/(t-s),0,1);return n*n*(3-2*n)},gn=(s,t,e,n)=>an(s,t,1-Math.exp(-e*n));var mi=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;function gi(s=1){let t=ye(s),e=new Uint8Array(512),n=[...Array(256).keys()];for(let o=255;o>0;o--){let a=Math.floor(t()*(o+1));[n[o],n[a]]=[n[a],n[o]]}for(let o=0;o<512;o++)e[o]=n[o&255];let i=new Float32Array(256);for(let o=0;o<256;o++)i[o]=t()*2-1;let r=o=>o*o*(3-2*o);return(o,a)=>{let c=Math.floor(o),l=Math.floor(a),u=o-c,h=a-l,f=i[e[(c&255)+e[l&255]]],d=i[e[(c+1&255)+e[l&255]]],p=i[e[(c&255)+e[l+1&255]]],x=i[e[(c+1&255)+e[l+1&255]]],g=r(u),m=r(h);return an(an(f,d,g),an(p,x,g),m)}}function Un(s,t,e,n=4){let i=.5,r=0,o=1;for(let a=0;a<n;a++)r+=i*s(t*o,e*o),o*=2.03,i*=.5;return r}function qt(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function te(s,{repeat:t=!1,srgb:e=!0,aniso:n=4}={}){let i=new li(s);return e&&(i.colorSpace=Xe),t&&(i.wrapS=i.wrapT=Mi),i.anisotropy=n,i}var yl;function Ln(){if(yl)return yl;let s=qt(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),yl=te(s,{srgb:!1}),yl}function kt(s,t,e,n=.2,i=3){n=Math.min(n,s/2-.001,t/2-.001,e/2-.001);let r=new jn,o=-s/2+n,a=-t/2+n,c=s-2*n,l=t-2*n;r.moveTo(o,a-n),r.lineTo(o+c,a-n),r.quadraticCurveTo(o+c+n,a-n,o+c+n,a),r.lineTo(o+c+n,a+l),r.quadraticCurveTo(o+c+n,a+l+n,o+c,a+l+n),r.lineTo(o,a+l+n),r.quadraticCurveTo(o-n,a+l+n,o-n,a+l),r.lineTo(o-n,a),r.quadraticCurveTo(o-n,a-n,o,a-n);let u=new hi(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.98,bevelSegments:i,curveSegments:i+1});return u.translate(0,0,-(e-2*n)/2),u.computeVertexNormals(),u}var Ou={lite:!1};function zs(s){if(!Ou.lite)return new Ro(s);let t={...s};for(let e of["sheen","sheenRoughness","sheenColor","clearcoat","clearcoatRoughness"])delete t[e];return new Rt(t)}var Zp=new Map;function St(s,{rough:t=.42,metal:e=0,emissive:n=0,flat:i=!1}={}){let r=`${s}|${t}|${e}|${n}|${i}`,o=Zp.get(r);return o||(o=new Rt({color:s,roughness:t,metalness:e,flatShading:i,emissive:n?s:0,emissiveIntensity:n}),Zp.set(r,o)),o}function Ii(s,t=.5,e=16777215){let n=s.onBeforeCompile,i=new vt(e);s.onBeforeCompile=(o,a)=>{n&&n.call(s,o,a),o.uniforms.rimColor={value:i},o.uniforms.rimK={value:t},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor;
uniform float rimK;`).replace("#include <opaque_fragment>",`{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
           float rimA = smoothstep(0.45, 1.0, fr) * rimK;
           outgoingLight += (diffuseColor.rgb * 0.7 + rimColor * 0.3) * rimA; }
        #include <opaque_fragment>`)};let r=s.customProgramCacheKey.bind(s);return s.customProgramCacheKey=()=>r()+"|rim"+t,s}function F(s,t,{cast:e=!0,receive:n=!1}={}){let i=new Ot(s,t);return i.castShadow=e,i.receiveShadow=n,i}var vl={red:16731486,blue:4164863,yellow:16763176,green:4181870,purple:10906623,orange:16747051,pink:16743107,teal:2279367},ku=["red","blue","yellow","green","purple"];function Gs(s){return"#"+s.toString(16).padStart(6,"0")}function Ir(s){return new Promise(t=>setTimeout(t,s))}var Hu=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,P1=(s,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${e}.png`,I1=40075016686e-3;function Bu(s,t,e){let n=256*2**e,i=t*Math.PI/180;return{x:(s+180)/360*n,y:(1-Math.log(Math.tan(i)+1/Math.cos(i))/Math.PI)/2*n}}function L1(s,t){return I1*Math.cos(s*Math.PI/180)/(256*2**t)}var _l=new Map;function zu(s,t=15e3){if(_l.has(s))return _l.get(s);let e=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous";let r=!1,o=setTimeout(()=>{r||(r=!0,n(null))},t);i.onload=()=>{r||(r=!0,clearTimeout(o),n(i))},i.onerror=()=>{r||(r=!0,clearTimeout(o),n(null))},i.src=s});return _l.set(s,e),e.then(n=>{n||_l.delete(s)}),e}async function Gu(s,t,e){let n=0,i=async()=>{for(;n<s.length;){let r=n++;await s[r](),e&&e()}};await Promise.all(Array.from({length:t},i))}var $o=class{constructor(t,e,n,i){this.lat=t,this.lon=e,this.z=n,this.N=i;let r=Bu(e,t,n);this.cx=r.x,this.cy=r.y,this.mpp=L1(t,n),this.tx0=Math.floor(r.x/256-i/2+.5),this.ty0=Math.floor(r.y/256-i/2+.5),this.minX=(this.tx0*256-r.x)*this.mpp,this.minZ=(this.ty0*256-r.y)*this.mpp,this.size=i*256*this.mpp}world(t,e){let n=Bu(e,t,this.z);return{x:(n.x-this.cx)*this.mpp,z:(n.y-this.cy)*this.mpp}}};async function Vu(s,t,e){let{N:n,z:i,tx0:r,ty0:o}=s,a=qt(n*256),c=a.getContext("2d"),l=0,u=[];for(let h=0;h<n;h++)for(let f=0;f<n;f++)u.push(async()=>{let d=await zu(Hu(i,r+f,o+h));d?(c.drawImage(d,f*256,h*256),l++):D1(c,f*256,h*256,256,e,r+f,o+h)});return await Gu(u,10,t),s.online=l>n*n*.5,a}function D1(s,t,e,n,i={},r,o){let a=gi(7),c=i.base||[92,140,70],l=s.createImageData(n,n);for(let u=0;u<n;u++)for(let h=0;h<n;h++){let f=Un(a,(r*n+h)/90,(o*n+u)/90,4),d=(u*n+h)*4;l.data[d]=c[0]*(.8+f*.6),l.data[d+1]=c[1]*(.8+f*.6),l.data[d+2]=c[2]*(.8+f*.6),l.data[d+3]=255}s.putImageData(l,t,e)}async function Wu(s,t,e){t=Math.min(15,t);let n=2**(s.z-t),i=s.tx0*256/n,r=s.ty0*256/n,o=s.N*256/n,a=Math.floor(i/256)-1,c=Math.floor(r/256)-1,l=Math.floor((i+o)/256)+1,u=Math.floor((r+o)/256)+1,h=(l-a+1)*256,f=(u-c+1)*256,p=qt(h,f).getContext("2d",{willReadFrequently:!0}),x=0,g=0,m=[];for(let b=c;b<=u;b++)for(let C=a;C<=l;C++)g++,m.push(async()=>{let A=await zu(P1(t,C,b));A?(p.drawImage(A,(C-a)*256,(b-c)*256),x++):(p.fillStyle="rgb(128,0,0)",p.fillRect((C-a)*256,(b-c)*256,256,256))});await Gu(m,6,e);let y;try{y=p.getImageData(0,0,h,f).data}catch{y=null}let M=new Float32Array(h*f);if(y&&x>0)for(let b=0;b<h*f;b++)M[b]=y[b*4]*256+y[b*4+1]+y[b*4+2]/256-32768;let _=!!(y&&x>g*.5),E=s.mpp*n,S=gi(s.z*13+5),v=(b,C)=>{if(!_)return 20+Un(S,b/700,C/700,4)*40;let A=(s.cx+b/s.mpp)/n-a*256,T=(s.cy+C/s.mpp)/n-c*256,I=Math.max(0,Math.min(h-2,Math.floor(A))),N=Math.max(0,Math.min(f-2,Math.floor(T))),P=Math.max(0,Math.min(1,A-I)),O=Math.max(0,Math.min(1,T-N)),z=N*h+I,H=M[z],rt=M[z+1],V=M[z+h],it=M[z+h+1];return(H*(1-P)+rt*P)*(1-O)+(V*(1-P)+it*P)*O};return v.real=_,v.mpp=E,v}var Ml=null;function bl(s){return Ml||(Ml=(async()=>{let n=qt(2048),i=n.getContext("2d");i.fillStyle="#1d4f86",i.fillRect(0,0,n.width,n.height);let r=0,o=[];for(let a=0;a<8;a++)for(let c=0;c<8;c++)o.push(async()=>{let l=await zu(Hu(3,c,a),12e3);l&&(i.drawImage(l,c*256,a*256),r++)});return await Gu(o,10,s),r||N1(n),n})(),Ml)}function N1(s){let t=s.getContext("2d"),e=gi(99),n=t.getImageData(0,0,s.width,s.height);for(let i=0;i<s.height;i+=1)for(let r=0;r<s.width;r+=1){let o=Un(e,r/180,i/180,5),a=(i*s.width+r)*4;o>.08&&(n.data[a]=70+o*200,n.data[a+1]=120+o*120,n.data[a+2]=60)}t.putImageData(n,0,0)}function Xu(s,t,e=13){let n=Bu(t,s,e);return Hu(e,Math.floor(n.x/256),Math.floor(n.y/256))}function jp(s,t=256){let n=qt(t).getContext("2d",{willReadFrequently:!0});n.drawImage(s,0,0,t,t);try{return n.getImageData(0,0,t,t).data}catch{return null}}var $e=8,Kn=256,qu=19,Jp=(s,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${s}/${e}/${t}`,Sl=class{constructor(t,e){this.R=t,this.area=e;let n=2**(qu-e.z);this.k=n,this.mpp=e.mpp,this.cx=e.cx,this.cy=e.cy;let i=document.createElement("canvas");i.width=i.height=$e*Kn;let r=i.getContext("2d");r.fillStyle="#6a7a5a",r.fillRect(0,0,i.width,i.height),this.tex=new li(i),this.tex.colorSpace=Xe,this.tex.flipY=!1,this.tex.wrapS=this.tex.wrapT=Mi,this.tex.anisotropy=Math.min(16,t.capabilities.getMaxAnisotropy()),this.tex.minFilter=Vn,t.initTexture(this.tex),this.slots=Array.from({length:$e*$e},()=>new ct(-1e6,-1e6)),this.want=new Map,this.loading=new Set,this.queue=[];let o=this.cx*n/Kn,a=this.cy*n/Kn;this.bx=Math.floor(o/8)*8,this.by=Math.floor(a/8)*8,this.ox=o,this.oy=a,this.uniforms={nearMap:{value:this.tex},nearSlots:{value:this.slots},nearOrigin:{value:new ct(o-this.bx,a-this.by)},nearScale:{value:1/(this.mpp*Kn/n)},nearCenter:{value:new ct(0,0)},nearHalf:{value:3.2},nearOn:{value:0}},this.t=0,this.alive=!0,this.uploads=0}tileAt(t,e){let n=this.uniforms.nearScale.value;return{x:this.ox+t*n,y:this.oy+e*n}}update(t,e,n){if(this.t-=t,this.t>0)return;this.t=.2;let i=this.tileAt(e,n),r=Math.floor(i.x),o=Math.floor(i.y),a=r-$e/2+(i.x-r<.5?0:1),c=o-$e/2+(i.y-o<.5?0:1);this.uniforms.nearCenter.value.set(a+$e/2-this.bx,c+$e/2-this.by);let l=[];for(let u=0;u<$e;u++)for(let h=0;h<$e;h++)l.push({x:a+h,y:c+u,d:Math.hypot(a+h+.5-i.x,c+u+.5-i.y)});for(l.sort((u,h)=>u.d-h.d),this.queue=l.filter(u=>!this.has(u.x,u.y)&&!this.loading.has(u.x+","+u.y)),this.x0=a,this.y0=c;this.loading.size<6&&this.queue.length;)this.fetch(this.queue.shift())}has(t,e){let n=this.slots[this.slotIndex(t,e)];return n.x===t-this.bx&&n.y===e-this.by}slotIndex(t,e){return(e%$e+$e)%$e*$e+(t%$e+$e)%$e}inWindow(t,e){return t>=this.x0&&t<this.x0+$e&&e>=this.y0&&e<this.y0+$e}async fetch(t){let e=t.x+","+t.y;if(this.loading.has(e)||this.has(t.x,t.y)){this.queue.length&&this.fetch(this.queue.shift());return}this.loading.add(e);let n=await Kp(Jp(qu,t.x,t.y)),i=null;if(n&&Qp(n)&&(n=null),!n){let r=await Kp(Jp(qu-1,t.x>>1,t.y>>1));r&&!Qp(r)&&(n=r,i={sx:(t.x&1)*128,sy:(t.y&1)*128})}if(this.loading.delete(e),!this.alive||!n||!this.inWindow(t.x,t.y)){this.alive&&this.queue.length&&this.fetch(this.queue.shift());return}this.put(t,n,i),this.queue.length&&this.fetch(this.queue.shift())}put(t,e,n){let i=e;if(n||e.width!==Kn){let c=document.createElement("canvas");c.width=c.height=Kn;let l=c.getContext("2d");n?l.drawImage(e,n.sx,n.sy,128,128,0,0,Kn,Kn):l.drawImage(e,0,0,Kn,Kn),i=c}let r=this.slotIndex(t.x,t.y),o=new yn(i);o.flipY=!1;let a=new ct((t.x%$e+$e)%$e*Kn,(t.y%$e+$e)%$e*Kn);try{this.R.copyTextureToTexture(o,this.tex,null,a),this.slots[r].set(t.x-this.bx,t.y-this.by),this.uniforms.nearOn.value=1,this.uploads++}catch{}}dispose(){this.alive=!1,this.tex.dispose()}},t0=`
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
`,Vs=new Map;function Kp(s){if(Vs.has(s))return Vs.get(s);let t=new Promise(e=>{let n=new Image;n.crossOrigin="anonymous";let i=setTimeout(()=>e(null),12e3);n.onload=()=>{clearTimeout(i),e(n)},n.onerror=()=>{clearTimeout(i),e(null)},n.src=s});return Vs.set(s,t),Vs.size>400&&Vs.delete(Vs.keys().next().value),t.then(e=>{e||Vs.delete(s)}),t}var Zo=null;function Qp(s){try{Zo||(Zo=document.createElement("canvas"),Zo.width=Zo.height=8);let t=Zo.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0,8,8);let e=t.getImageData(0,0,8,8).data,n=255,i=0;for(let r=0;r<e.length;r+=4){let o=(e[r]+e[r+1]+e[r+2])/3;n=Math.min(n,o),i=Math.max(i,o)}return i-n<10}catch{return!1}}var Jo=class{constructor(t,e,n){this.area=t,this.seg=n,this.n=n+1,this.h=new Float32Array(this.n*this.n),this.step=t.size/n;for(let i=0;i<this.n;i++)for(let r=0;r<this.n;r++)this.h[i*this.n+r]=e(t.minX+r*this.step,t.minZ+i*this.step);this.raw=e}inside(t,e){let n=this.area;return t>=n.minX&&e>=n.minZ&&t<=n.minX+n.size&&e<=n.minZ+n.size}heightAt(t,e){let n=this.area,i=(t-n.minX)/this.step,r=(e-n.minZ)/this.step;if(i<0||r<0||i>=this.seg||r>=this.seg)return this.raw(t,e);let o=Math.floor(i),a=Math.floor(r),c=i-o,l=r-a,u=this.n,h=a*u+o;return(this.h[h]*(1-c)+this.h[h+1]*c)*(1-l)+(this.h[h+u]*(1-c)+this.h[h+u+1]*c)*l}carve(t,e){let i=new Map,r=(f,d)=>f*73856093^d*19349663;for(let f of t)for(let d=0;d<f.n;d++){let p=r(Math.floor(f.x[d]/24),Math.floor(f.z[d]/24)),x=i.get(p);x||i.set(p,x=[]),x.push(f.x[d],f.z[d],f.y[d])}let o=this.area,a=this.n,c=7.5,l=42,u=new Uint8Array(a*a);for(let f=0;f<a;f++)for(let d=0;d<a;d++){let p=o.minX+d*this.step,x=o.minZ+f*this.step,g=Math.floor(p/24),m=Math.floor(x/24),y=1e9,M=0;for(let S=-2;S<=2;S++)for(let v=-2;v<=2;v++){let b=i.get(r(g+v,m+S));if(b)for(let C=0;C<b.length;C+=3){let A=(b[C]-p)**2+(b[C+1]-x)**2;A<y&&(y=A,M=b[C+2])}}let _=f*a+d,E=this.h[_];if(y<l*l){let S=Math.sqrt(y),v=M-1.45,b=pi(l,c,S);S>c+2&&(u[_]=1),E>v||v-E<8?E=E+(v-E)*b:E=E+(v-E)*b*.15}for(let S of e){let v=Math.hypot(p-S.x,x-S.z);if(v<S.r+36){let b=pi(S.r+36,S.r,v);E=E+(S.y-E)*b}}this.h[_]=E}let h=this.h.slice();for(let f=1;f<a-1;f++)for(let d=1;d<a-1;d++){let p=f*a+d;u[p]&&(this.h[p]=h[p]*.5+(h[p-1]+h[p+1]+h[p-a]+h[p+a])*.125)}}mesh(t,{skirt:e=0,yOffset:n=0}={}){let i=this.area,r=this.n,o=new nn(i.size,i.size,this.seg,this.seg);o.rotateX(-Math.PI/2),o.translate(i.minX+i.size/2,0,i.minZ+i.size/2);let a=o.attributes.position;for(let l=0;l<r;l++)for(let u=0;u<r;u++){let h=this.h[l*r+u]+n;e&&(u===0||l===0||u===r-1||l===r-1)&&(h-=e),a.setY(l*r+u,h)}o.computeVertexNormals();let c=new Ot(o,t);return c.receiveShadow=!0,c}},jo=null;function F1(){if(jo)return jo;let s=256,t=qt(s),e=t.getContext("2d"),n=e.createImageData(s,s),i=gi(17),r=gi(53),o=(a,c,l,u,h)=>{let f=c*u,d=l*u,p=Un(a,f,d,h),x=Un(a,f-u,d,h),g=Un(a,f,d-u,h),m=Un(a,f-u,d-u,h),y=c*c*(3-2*c),M=l*l*(3-2*l);return(p*(1-y)+x*y)*(1-M)+(g*(1-y)+m*y)*M};for(let a=0;a<s;a++)for(let c=0;c<s;c++){let l=c/s,u=a/s,h=Math.max(0,Math.min(255,(.5+.55*o(i,l,u,6,3))*255)),f=Math.max(0,Math.min(255,(.5+.65*o(r,l,u,14,2))*255)),d=(a*s+c)*4;n.data[d]=h,n.data[d+1]=f,n.data[d+2]=h,n.data[d+3]=255}return e.putImageData(n,0,0),jo=te(t,{repeat:!0,srgb:!1,aniso:4}),jo.minFilter=Vn,jo}function Yu(s,{snow:t=!1,sat:e=1.1,night:n=!1,near:i=null,paint:r=!1,mask:o=null,dry:a=0,sand:c=14268286,waterY:l=null}={}){let u=new Mn({map:s}),h=F1();return u.userData.uTime={value:0},u.customProgramCacheKey=()=>(i?"g3-near":"g3")+(r?"-p":"")+(o?"-m":"")+(r?"-d"+a:"")+(l!==null&&r?"-s":"")+(t?"-sn":""),u.onBeforeCompile=f=>{i&&Object.assign(f.uniforms,i.uniforms),f.uniforms.detailMap={value:h},f.uniforms.uPaint={value:r?1:0},f.uniforms.uSat={value:e},f.uniforms.uSnow={value:t?1:0},f.uniforms.uDry={value:a},f.uniforms.uTime=u.userData.uTime,f.uniforms.uWaterY={value:l!==null&&r?l:-1e5},f.uniforms.uSand={value:new vt(c)},o&&(f.uniforms.trackMask={value:o.tex},f.uniforms.uMaskRect={value:o.rect}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed,1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying vec3 vWn;
uniform sampler2D detailMap;
uniform float uPaint;
uniform float uSat;
uniform float uSnow;
uniform float uDry;
uniform vec3 uSand;
uniform float uTime;
uniform float uWaterY;`+(o?`
uniform sampler2D trackMask;
uniform vec3 uMaskRect;`:"")+(i?t0:"")).replace("#include <map_fragment>",`#include <map_fragment>
        ${i?"{ vec4 nr = nearSample(vWp); diffuseColor.rgb = mix(diffuseColor.rgb, nr.rgb, nr.a); }":""}
        vec2 dMacro = texture2D(detailMap, vWp.xz * 0.0065).rg;
        vec2 dFine  = texture2D(detailMap, vWp.xz * 0.055 + 0.17).rg;
        if (uPaint > 0.5) {
          float hUp = cameraPosition.y - vWp.y;
          float paintK = 1.0 - smoothstep(130.0, 210.0, hUp);
          if (paintK > 0.001) {
            vec3 sharp = sqrt(max(diffuseColor.rgb, 0.0));
            vec3 ph = mix(sqrt(max(texture2D(map, vMapUv, 3.0).rgb, 0.0)), sharp, 0.22);
            float L = dot(ph, vec3(0.299, 0.587, 0.114));
            float Ls = dot(sharp, vec3(0.299, 0.587, 0.114));
            float mx = max(ph.r, max(ph.g, ph.b)), mn = min(ph.r, min(ph.g, ph.b));
            float S = (mx - mn) / (mx + 0.02);
            float veg = smoothstep(-0.06, 0.03, ph.g - ph.r) * smoothstep(-0.08, 0.0, ph.g - ph.b);
            float wet = smoothstep(0.03, 0.09, ph.b - max(ph.r, ph.g)) * (1.0 - smoothstep(0.35, 0.55, L));
            float grey = (1.0 - smoothstep(0.04, 0.10, S)) * (1.0 - veg) * smoothstep(0.30, 0.50, L);
            float soil = max(0.0, 1.0 - veg - wet - grey);
            veg = mix(max(veg, soil * 0.60), veg, uDry);
            soil *= mix(0.40, 1.0, uDry);
            float shade = clamp((Ls - 0.08) / 0.44, 0.0, 1.0);
            /* Lush sunlit painterly meadows: warm golden-green hills + cool emerald shadows */
            vec3 gWarm = mix(vec3(0.54, 0.76, 0.22), vec3(0.62, 0.66, 0.30), uDry);
            vec3 gMid  = mix(vec3(0.32, 0.65, 0.18), vec3(0.46, 0.56, 0.25), uDry);
            vec3 gCool = vec3(0.16, 0.50, 0.24);
            vec3 grass = mix(gCool, gMid, smoothstep(0.22, 0.62, dMacro.r));
            grass = mix(grass, gWarm, smoothstep(0.50, 0.84, dMacro.g) * 0.72);
            grass *= 0.90 + 0.18 * dFine.r + 0.08 * (dFine.g - 0.5);
            grass = mix(grass * vec3(0.62, 0.76, 0.80), grass, 0.48 + 0.52 * shade);
            /* Soft warm earth & silky desert dunes */
            vec3 dirt = mix(vec3(0.69, 0.54, 0.36), vec3(0.81, 0.66, 0.44), dFine.r);
            vec3 sandC = sqrt(uSand) * (0.88 + 0.18 * smoothstep(0.25, 0.75, dMacro.r) + 0.07 * (dFine.g - 0.5));
            dirt = mix(dirt, sandC, uDry) * (0.74 + 0.30 * shade);
            vec3 pave = mix(vec3(0.48, 0.49, 0.54), vec3(0.75, 0.74, 0.71), smoothstep(0.3, 0.65, L)) * (0.95 + 0.08 * dFine.g);
            vec3 water = mix(vec3(0.06, 0.44, 0.68), vec3(0.18, 0.68, 0.82), dFine.r);
            vec3 painted = (grass * veg + dirt * soil + pave * grey + water * wet) / max(veg + soil + grey + wet, 0.001);
            /* Smooth layered sandstone cliffs on steep slopes */
            float slope = 1.0 - clamp(vWn.y, 0.0, 1.0);
            float rockK = smoothstep(0.20, 0.36, slope + (dFine.r - 0.5) * 0.10);
            if (rockK > 0.001) {
              float band = vWp.y * 0.28 + dMacro.r * 1.4;
              float id = floor(band);
              float f = fract(band);
              float hsh = fract(sin(id * 12.9898) * 43758.5453);
              vec3 rock = mix(vec3(0.66, 0.52, 0.40), vec3(0.84, 0.72, 0.56), hsh);
              rock *= 0.86 + 0.18 * smoothstep(0.0, 0.28, f) - 0.10 * smoothstep(0.82, 1.0, f);
              rock *= 0.92 + 0.14 * dFine.g;
              painted = mix(painted, rock, rockK);
            }
            diffuseColor.rgb = mix(diffuseColor.rgb, painted * painted, paintK);
          }
        }
        if (uWaterY > -9e4) {
          float hy = vWp.y - uWaterY;
          float flat2 = smoothstep(0.62, 0.82, vWn.y);
          float beach = (1.0 - smoothstep(1.8, 4.8, hy + (dMacro.g - 0.5) * 2.2)) * flat2;
          vec3 bs = vec3(0.96, 0.88, 0.67) * (0.93 + 0.10 * dFine.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, bs * bs, beach);
          diffuseColor.rgb *= 1.0 - 0.25 * (1.0 - smoothstep(-0.2, 0.7, hy)) * beach;
          float wave = sin(hy * 2.6 - uTime * 1.3 + dFine.r * 4.0);
          float foam = smoothstep(0.58, 0.95, wave) * (1.0 - smoothstep(0.2, 0.85, abs(hy + 0.15))) * flat2;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.98, 0.99, 1.0), clamp(foam * 0.85, 0.0, 0.85));
        }
        ${o?`{
          vec3 tm = texture2D(trackMask, (vWp.xz - uMaskRect.xy) / uMaskRect.z).rgb;
          float sh = smoothstep(0.24, 0.66, tm.g + (dFine.r - 0.5) * 0.26);
          vec3 dcol = mix(vec3(0.56, 0.44, 0.30), vec3(0.70, 0.57, 0.40), dFine.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, dcol * dcol, sh * 0.88);
          diffuseColor.rgb *= 1.0 - 0.14 * smoothstep(0.14, 0.42, tm.g) * (1.0 - sh);
          float bed = smoothstep(0.28, 0.68, tm.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.32, 0.31) * (0.86 + 0.28 * dFine.g), bed * 0.82);
        }`:""}
        {
          diffuseColor.rgb *= 0.92 + 0.16 * dMacro.r;
          float l = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat);
          if (uSnow > 0.5) {
            float flt = smoothstep(0.55, 0.90, vWn.y);
            float sn = flt * smoothstep(0.04, 0.48, 1.0 - l * 1.25) * (0.80 + 0.20 * dMacro.g);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), clamp(sn, 0.0, 0.92));
          }
        }`)},u}function e0(s,t,e,n,i){let r=new nn(t,t,1,1);r.rotateX(-Math.PI/2);let o=new Ne({transparent:!0,depthWrite:!1,fog:!0,uniforms:fl.merge([Lt.fog,{uTime:{value:0},uSun:{value:i.clone()},uDeep:{value:new vt(747178)},uShallow:{value:new vt(3596248)}}]),vertexShader:`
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
        float h = w(p, vec2(0.8,0.6), 0.05, 1.2) + w(p, vec2(-0.4,0.9), 0.08, 1.7)*0.6 + w(p, vec2(0.2,-1.0), 0.16, 2.3)*0.3;
        vec3 n = normalize(vec3(
          cos(dot(p,vec2(0.8,0.6))*0.05+uTime*1.2)*0.04 + cos(dot(p,vec2(0.2,-1.0))*0.16+uTime*2.3)*0.045,
          1.0,
          cos(dot(p,vec2(-0.4,0.9))*0.08+uTime*1.7)*0.045 + cos(dot(p,vec2(0.2,-1.0))*0.16+uTime*2.3)*0.035));
        vec3 v = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 r = reflect(-uSun, n);
        float spec = pow(max(dot(r, v), 0.0), 110.0) * 2.2;
        vec3 col = mix(uShallow, uDeep, 0.35 + 0.65 * fres) + vec3(1.0, 0.96, 0.85) * spec;
        float crest = smoothstep(1.15, 1.6, h);
        col = mix(col, vec3(0.88, 0.98, 1.0), crest * 0.5);
        float a = 0.48 + 0.38 * fres + spec + crest * 0.25;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.90));
        #include <fog_fragment>
      }`}),a=new Ot(r,o);return a.position.set(e,s,n),a.renderOrder=2,a}var $u=new de,n0=new de;function Zu(s,t,e=0){if(!(!s||e>3)){if(s.isObject3D){t.add(s);return}if(Array.isArray(s)){for(let n of s)Zu(n,t,e+1);return}if(typeof s=="object"&&s.constructor===Object)for(let n in s)Zu(s[n],t,e+1)}}function U1(s){return s.isMesh&&s.children.length===0&&!s.isInstancedMesh&&!s.isSkinnedMesh&&!Array.isArray(s.material)&&s.visible&&s.geometry&&s.geometry.attributes.position&&!s.userData.noBake}var i0=new Map,s0=s=>!s.map&&!s.transparent&&!s.vertexColors&&!s.isShaderMaterial&&s.color&&s.side===Ai;function Dn(s,t=[],e=.45,{byColor:n=!1}={}){let i=new Set(t.filter(Boolean));s.traverse(c=>{for(let l in c.userData)Zu(c.userData[l],i);(c.userData.rig||c.userData.spin||c.userData.flop||c.userData.dyn)&&i.add(c)}),i.add(s);let r=new Map;s.updateMatrixWorld(!0),s.traverse(c=>{if(c===s||i.has(c)||!U1(c))return;let l=c.parent;for(;l&&!i.has(l);)l=l.parent;l&&(r.has(l)||r.set(l,[]),r.get(l).push(c))});let o=0;for(let[c,l]of r){let u=new Map;for(let h of l){let d=(n&&s0(h.material)?"vc:"+h.material.type:h.material.uuid)+"|"+(h.castShadow?1:0)+"|"+(h.receiveShadow?1:0)+"|"+h.renderOrder;u.has(d)||u.set(d,[]),u.get(d).push(h)}n0.copy(c.matrixWorld).invert();for(let h of u.values()){if(h.length<2)continue;let f=n&&s0(h[0].material)&&h.some(y=>y.material!==h[0].material),d=h[0],p=-1,x=h.map(y=>{$u.multiplyMatrices(n0,y.matrixWorld);let M=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone();for(let _ of Object.keys(M.attributes))_!=="position"&&_!=="normal"&&_!=="uv"&&M.deleteAttribute(_);if(M.attributes.normal||M.computeVertexNormals(),M.applyMatrix4($u),$u.determinant()<0&&B1(M),f){let _=M.attributes.position.count,E=new Float32Array(_*3),S=y.material.color;for(let v=0;v<_;v++)E.set([S.r,S.g,S.b],v*3);M.setAttribute("color",new ge(E,3)),M.computeBoundingSphere(),M.boundingSphere.radius>p&&(p=M.boundingSphere.radius,d=y)}return M}),g=h[0].material;f&&(g=i0.get(d.material.uuid),g||(g=d.material.clone(),g.vertexColors=!0,g.color.set(16777215),i0.set(d.material.uuid,g)));let m=new Ot(H1(x,f),g);m.castShadow=h[0].castShadow,m.receiveShadow=h[0].receiveShadow,m.renderOrder=h[0].renderOrder,m.userData.baked=!0,c.add(m);for(let y of h)y.parent.remove(y),o++;x.forEach(y=>y.dispose())}}s.updateMatrixWorld(!0);let a=new L;return s.traverse(c=>{if(!c.isMesh||!c.castShadow||!c.geometry)return;c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),c.matrixWorld.decompose(O1,k1,a),c.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z)<e&&(c.castShadow=!1)}),o}var O1=new L,k1=new We;function B1(s){for(let t of["position","normal","uv"]){let e=s.attributes[t];if(!e)continue;let n=e.itemSize,i=e.array;for(let r=0;r+3*n<=i.length;r+=3*n)for(let o=0;o<n;o++){let a=i[r+n+o];i[r+n+o]=i[r+2*n+o],i[r+2*n+o]=a}}}function H1(s,t=!1){let e=0;for(let l of s)e+=l.attributes.position.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),r=new Float32Array(e*2),o=t?new Float32Array(e*3):null,a=0;for(let l of s){let u=l.attributes.position.count;n.set(l.attributes.position.array,a*3),i.set(l.attributes.normal.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2),o&&o.set(l.attributes.color.array,a*3),a+=u}let c=new le;return c.setAttribute("position",new ge(n,3)),c.setAttribute("normal",new ge(i,3)),c.setAttribute("uv",new ge(r,2)),o&&c.setAttribute("color",new ge(o,3)),c.computeBoundingSphere(),c}var Qu={uTime:{value:0}};function El(s,t=.25,e=2,n=1.4){let i=s.onBeforeCompile;s.onBeforeCompile=(o,a)=>{i&&i.call(s,o,a),o.uniforms.uWindT=Qu.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          float wh = max(0.0, transformed.y - ${e.toFixed(2)});
          #ifdef USE_INSTANCING
          float ph = instanceMatrix[3][0] * 0.09 + instanceMatrix[3][2] * 0.07;
          #else
          float ph = 0.0;
          #endif
          float sw = sin(uWindT * ${n.toFixed(2)} + ph) * ${t.toFixed(3)} * min(wh, 8.0);
          transformed.x += sw;
          transformed.z += sw * 0.45;
        }`)};let r=s.customProgramCacheKey.bind(s);return s.customProgramCacheKey=()=>r()+"|wind"+t,s}function o0(s,t,e){let n=t>=2?12:10,i=t>=2?9:8,r=new $t(s,n,i),o=r.attributes.position,a=new L;for(let c=0;c<o.count;c++){a.fromBufferAttribute(o,c);let l=a.clone().normalize(),u=1+.11*Math.sin(l.x*4.2+e)*Math.sin(l.y*3.8+e*1.7)*Math.sin(l.z*4.1+e*.6)+.04*Math.cos(l.x*7.5+l.z*6.5+e);a.multiplyScalar(u),a.y<-s*.35&&(a.y=-s*.35+(a.y+s*.35)*.38),o.setXYZ(c,a.x,a.y,a.z)}return r.computeVertexNormals(),r}function Lr(s,t,e,n=.52,i=1.12,r=1){let o=s.attributes.position,a=[];for(let c=0;c<o.count;c++){let l=Math.min(1,Math.max(0,(o.getY(c)-t)/(e-t))),u=.96+.08*Math.abs(Math.sin(c*12.9898+r*78.233)*43758.5453%1),h=(n+(i-n)*Math.pow(l,.78))*u;a.push(h*(.94+.08*l),h,h*(1.06-.1*l))}return s.setAttribute("color",new Zt(a,3)),s}function z1(s){let t=new Mn({color:7030573,vertexColors:!0}),e=(r,o=.045)=>El(Ii(new Mn({color:r,vertexColors:!0}),.28,15925192),o,2,1.35),n=[],i=(r,o,a,c,l,u)=>{r.translate(a,c,l),n.push({geo:r,mat:o,tint:u})};if(s==="round"||s==="blossom"){let r=new Mt(.42,.82,6.6,8);r.translate(0,3.3,0);let o=new Mt(.2,.34,2.6,6);o.rotateZ(.75),o.translate(.95,5.6,0);let a=new Mt(.18,.3,2.4,6);a.rotateZ(-.72),a.rotateY(.6),a.translate(-.85,5.4,.4),i(Lr(Li([r,o,a]),0,7,.72,1.06),t,0,0,0);let c=e(16777215,.042),l=[[0,1.4,0,3.6],[2,0,.85,2.5],[-1.95,0,-.6,2.6],[.2,.1,-1.85,2.4]].map(([h,f,d,p],x)=>{let g=o0(p,x===0?2:1,x*2.7+1);return g.translate(h,f,d),g}),u=Li(l);Lr(u,-2.2,5,.46,1.14,3),i(u,c,0,7.8,0,!0)}else if(s==="pine"||s==="snowpine"){let r=new Mt(.42,.68,4.2,10);r.translate(0,2.1,0),i(Lr(r,0,4.2,.75,1),t,0,0,0);let o=e(16777215,.032),a=[];if([[3.6,4.8,4.6],[2.85,4.3,7.1],[2.05,3.6,9.4],[1.2,2.6,11.2]].forEach(([c,l,u],h)=>{let f=new Ae(c,l,16,2),d=f.attributes.position;for(let p=0;p<d.count;p++){let x=d.getX(p),g=d.getY(p),m=d.getZ(p),y=Math.hypot(x,m);if(y>.1){let M=Math.atan2(m,x),_=1+.08*Math.sin(M*8+h*1.4),E=g<0?-.18*(y/c):0;d.setXYZ(p,x*_,g+E,m*_)}}f.computeVertexNormals(),f.translate(0,u,0),a.push(f)}),i(Lr(Li(a),2,12.5,.46,1.12),o,0,0,0,!0),s==="snowpine"){let c=[];[[2.2,2.1,6.4],[1.65,1.9,8.7],[1.05,1.6,10.6]].forEach(([l,u,h])=>{let f=new Ae(l,u,14);f.translate(0,h,0),c.push(f)}),i(Li(c),El(new Mn({color:16054527}),.032,2,1.35),0,0,0)}}else if(s==="palm"){let r=[],o=x=>.018*x*x;for(let x=0;x<8;x++){let g=x*1.35,m=new Mt(.62-x*.035,.72-x*.035,1.28,12);m.translate(0,.62,0);let y=m.attributes.position;for(let M=0;M<y.count;M++){let _=y.getY(M)/1.28,E=1+.12*Math.sin(_*Math.PI);y.setX(M,y.getX(M)*E),y.setZ(M,y.getZ(M)*E)}m.computeVertexNormals(),m.rotateZ(-.035*x),m.translate(o(g+.6),g,0),r.push(m)}let a=Li(r);{let x=a.attributes.position,g=[];for(let m=0;m<x.count;m++){let y=x.getY(m)/1.35%1,M=.76+.3*Math.sin(Math.min(1,Math.max(0,y))*Math.PI);g.push(M,M*.97,M*.92)}a.setAttribute("color",new Zt(g,3))}i(a,new Mn({color:13147754,vertexColors:!0}),0,0,0);let c=o(10.8),l=10.8,u=[],h=9;for(let x=0;x<h;x++){let g=6.2+x%3*.6,m=8,y=[],M=[];for(let S=0;S<=m;S++){let v=S/m,b=1.35*Math.sin(Math.min(1,v*1.6)*Math.PI*.5)*(1-v*.85),C=v*g,A=Math.sin(v*Math.PI*.6)*1.6-v*v*3.4;y.push(C,A+.25,0,C,A-.15,-b,C,A-.15,b)}for(let S=0;S<m;S++){let v=S*3,b=(S+1)*3;M.push(v,b,v+1,v+1,b,b+1,v,v+2,b,v+2,b+2,b)}let _=new le;_.setAttribute("position",new Zt(y,3)),_.setIndex(M),_.computeVertexNormals();let E=_.attributes.normal;for(let S=0;S<E.count;S++)E.setXYZ(S,E.getX(S)*.35,1,E.getZ(S)*.35);_.rotateZ(.15-x%2*.25),_.rotateY(x/h*Math.PI*2+x%2*.2),_.translate(c,l,0),_.setAttribute("uv",new Zt(new Float32Array(_.attributes.position.count*2),2)),u.push(_)}let f=Li(u),d=e(16777215,.055);d.side=Re,i(Lr(f,l-4,l+1.5,.62,1.12),d,0,0,0,!0);let p=[];for(let x=0;x<3;x++){let g=new $t(.42,12,8);g.translate(c+Math.cos(x*2.1)*.6,l-.45,Math.sin(x*2.1)*.6),p.push(g)}i(Li(p),new Mn({color:7031338}),0,0,0)}else if(s==="cactus"){let r=e(16777215,.008),o=new Qe(.82,6,6,14);o.translate(0,3.8,0);let a=new Qe(.52,2.4,6,12);a.translate(1.5,4.8,0);let c=new Mt(.52,.52,1.2,12);c.rotateZ(Math.PI/2),c.translate(1,3.6,0);let l=new Qe(.46,1.8,6,12);l.translate(-1.4,4,0);let u=new Mt(.46,.46,1,12);u.rotateZ(Math.PI/2),u.translate(-.9,3,0),i(Lr(Li([o,a,c,l,u]),0,8,.62,1.08),r,0,0,0,!0);let h=new $t(.42,10,8);h.scale(1.1,.6,1.1),h.translate(0,7.65,0),i(h,new Mn({color:16740264}),0,0,0)}return n}function Li(s){let t=0,e=0,n=s.map(d=>d.index?d:d.toNonIndexed()),i=s.some(d=>!d.index),r=i?s.map(d=>d.index?d.toNonIndexed():d):n;for(let d of r)t+=d.attributes.position.count,i||(e+=d.index.count);let o=new Float32Array(t*3),a=new Float32Array(t*3),c=new Float32Array(t*2),l=i?null:new Uint32Array(e),u=0,h=0;for(let d of r){let p=d.attributes.position.count;if(o.set(d.attributes.position.array,u*3),d.attributes.normal&&a.set(d.attributes.normal.array,u*3),d.attributes.uv&&c.set(d.attributes.uv.array,u*2),l){let x=d.index.array;for(let g=0;g<x.length;g++)l[h+g]=x[g]+u;h+=x.length}u+=p}let f=new le;return f.setAttribute("position",new ge(o,3)),f.setAttribute("normal",new ge(a,3)),f.setAttribute("uv",new ge(c,2)),l&&f.setIndex(new ge(l,1)),f}var r0={round:[4496444,3442232,6072896,4099912,7384386,5213234],rounddark:[3306808,4229182,2975794,5149760],blossom:[16759511,16764130,16753867,16773366,16756434],pine:[3372619,2646592,4163671],snowpine:[3369042,2906952],palm:[5552192,6932558,4301619],cactus:[5415757,6205526,4756034]};function a0(s,t){let{kind:e,count:n,grid:i,area:r,heightAt:o,nearTrack:a,waterY:c,seed:l=1,dark:u=!1,avoid:h=[]}=t,f=ye(l),d=[],p=n*30;for(let b=0;b<p&&d.length<n;b++){let C=f(),A=f(),T=r.minX+C*r.size,I=r.minZ+A*r.size,N=.25;if(i){let O=Math.floor(C*256),H=(Math.floor(A*256)*256+O)*4,rt=i[H],V=i[H+1],it=i[H+2],et=(rt+V+it)/765;e==="cactus"?N=et>.25&&et<.75?.25:0:e==="palm"?N=V>rt*.95&&V>it?.55:.05:N=V>=rt*.98&&V>it*1.02&&et<.45?.95:et<.3?.15:.02}if(f()>N||a(T,I)<16||h.some(O=>Math.hypot(O.x-T,O.z-I)<O.r))continue;let P=o(T,I);c!==null&&P<c+1||d.push([T,P,I])}let x=z1(e),g=r0[e==="round"&&u?"rounddark":e]||r0.round,m=new ut,y=new de,M=new We,_=new L,E=new L,S=new pn,v=new vt;for(let b of x){let C=new Nn(b.geo,b.mat,d.length),A=ye(l+7);d.forEach(([T,I,N],P)=>{let O=1.2+A()*.9;S.set((A()-.5)*.08,A()*6.28,(A()-.5)*.08),M.setFromEuler(S),y.compose(E.set(T,I-.3,N),M,_.set(O,O*(.85+A()*.3),O)),C.setMatrixAt(P,y),b.tint&&C.setColorAt(P,v.setHex(g[Math.floor(A()*g.length)]).offsetHSL(0,0,(A()-.5)*.06))}),C.castShadow=!0,C.receiveShadow=!0;for(let T of Dr(C,150))m.add(T)}return s.add(m),{group:m,spots:d}}function c0(s,t){let e=qt(512),n=e.getContext("2d");n.fillStyle="#ddb97e",n.fillRect(0,0,512,512);let i=ye(4);for(let c=0;c<512;c+=8){n.fillStyle=`rgba(120,85,40,${.22+i()*.14})`,n.fillRect(0,c,512,2);for(let l=0;l<512;l+=14+i()*20)n.fillStyle=`rgba(90,60,30,${.14+i()*.18})`,n.fillRect(l,c,2,8)}let r=te(e);r.wrapS=r.wrapT=Mi,r.repeat.set(3,6);let o=new Ae(s/Math.SQRT2,t,4,1);o.rotateY(Math.PI/4),o.translate(0,t/2,0);let a=new Ot(o,new Rt({map:r,roughness:.92}));return a.castShadow=!0,a.receiveShadow=!0,a}var ju=new Map;function l0(s){if(ju.has(s))return ju.get(s);let t=qt(256,256),e=t.getContext("2d"),n=new vt(s),i=n.clone().multiplyScalar(.74),r=n.clone().lerp(new vt(16777215),.15);e.fillStyle="#"+n.getHexString(),e.fillRect(0,0,256,256);let o=8,a=6,c=256/o,l=256/a;for(let h=0;h<o;h++){let f=h%2*(l*.5);for(let d=-1;d<=a;d++){let p=d*l+f,x=h*c;e.fillStyle=(h+d)%3===0?"#"+r.getHexString():"#"+n.getHexString(),e.beginPath(),e.roundRect(p+2,x+2,l-4,c-3,[0,0,8,8]),e.fill(),e.strokeStyle="#"+i.getHexString(),e.lineWidth=2.5,e.stroke()}}let u=te(t,{repeat:!0});return u.repeat.set(2,2),ju.set(s,u),u}var Ju=new Map;function Ku(s){if(Ju.has(s))return Ju.get(s);let t=qt(256,256),e=t.getContext("2d"),n=new vt(s);e.fillStyle="#"+n.getHexString(),e.fillRect(0,0,256,256);let i=ye(s&65535);for(let o=0;o<400;o++)e.fillStyle=i()<.5?"rgba(255,255,255,0.08)":"rgba(90,70,50,0.05)",e.beginPath(),e.arc(i()*256,i()*256,4+i()*14,0,7),e.fill();e.strokeStyle="rgba(110,85,60,0.10)",e.lineWidth=2;for(let o=0;o<256;o+=22)e.beginPath(),e.moveTo(0,o),e.lineTo(256,o),e.stroke();let r=te(t,{repeat:!0});return Ju.set(s,r),r}function G1(s,t){let e=qt(256),n=e.getContext("2d");return n.fillStyle="#ffffff",n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle=Gs(s),n.beginPath(),n.arc(128,128,108,0,7),n.fill(),n.font='130px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,138),te(e)}function h0(s,t){let e=vl[s],n=new ut,i=new Rt({map:Ku(15919320),roughness:.85}),r=F(kt(8,2.6,46,.35),i,{receive:!0});r.position.set(7.6,0,0),n.add(r);let o=F(kt(.8,.14,46,.05),St(16765503,{rough:.45}),{cast:!1});o.position.set(4.2,1.32,0),n.add(o);let a=new Rt({map:l0(e),roughness:.52}),c=St(e,{rough:.42}),l=St(16777215,{rough:.45});for(let C of[-10,-3.4,3.4,10])for(let A of[6,10.4]){let T=F(new Mt(.22,.26,6.2,12),l);T.position.set(A,4.3,C),n.add(T)}let u=F(kt(7.6,.5,24,.2),a);u.position.set(8.2,7.6,0),u.rotation.z=-.08,n.add(u);for(let C=0;C<12;C++){let A=F(new $t(.55,12,8,0,Math.PI*2,Math.PI/2,Math.PI/2),C%2?l:c,{cast:!1});A.position.set(4.45,7.55,-11+C*2),A.scale.set(.3,.7,1.8),n.add(A)}let h=new ut,f=F(kt(9,7,14,.35),new Rt({map:Ku(16774624),roughness:.8}));f.position.y=3.5,h.add(f);let d=new jn;d.moveTo(-5.4,0),d.lineTo(5.4,0),d.lineTo(0,4.2),d.closePath();let p=new hi(d,{depth:15.4,bevelEnabled:!0,bevelSize:.15,bevelThickness:.15,bevelSegments:2});p.translate(0,0,-7.7);let x=F(p,a);x.position.y=7,h.add(x);let g=new Rt({color:16772784,emissive:16762980,emissiveIntensity:.55,roughness:.15});for(let C of[-3.6,3.6]){let A=F(kt(.32,2.5,2.5,.1),l,{cast:!1});A.position.set(-4.52,4.2,C);let T=F(kt(.34,2,2,.08),g,{cast:!1});T.position.set(-4.56,4.2,C),h.add(A,T)}let m=F(kt(.32,4,2.6,.14),St(9067068,{rough:.55}),{cast:!1});m.position.set(-4.55,2,0),h.add(m);let y=F(kt(1.2,3,1.2,.14),St(12605502,{rough:.85}));y.position.set(2.2,10,4),h.add(y),h.position.set(17.5,0,8),n.add(h);let M=new Ot(new _n(2.6,32),new Rt({map:G1(e,t),roughness:.35,side:Re}));M.position.set(8.2,10.6,0),M.rotation.y=Math.PI/2,n.add(M);let _=F(new Mt(.2,.2,3,10),l);_.position.set(8.2,8.6,0),n.add(_);let E=ye(s.length),S=St(4565062,{rough:.8});for(let C=0;C<20;C++){let A=F(new $t(.45,10,8),C%3===0?S:St([16740241,16765503,16777215,10906623,16747051][C%5],{rough:.6}),{cast:!1});A.position.set(11.2+E()*.6,1.6+E()*.3,-20+C*2.1),n.add(A)}for(let C of[-18,18]){let A=F(new Mt(.15,.22,5,10),St(2829622,{rough:.45}));A.position.set(5.5,3.8,C),n.add(A);let T=F(new $t(.52,14,10),new Rt({color:16774080,emissive:16769162,emissiveIntensity:1.4}),{cast:!1});T.position.set(5.5,6.5,C),n.add(T)}let v=new Ye({color:e,transparent:!0,opacity:.85,depthWrite:!1}),b=new Ot(new Pe(4.2,.35,10,44),v);return b.position.set(0,5,0),b.userData.mat=v,n.add(b),n.userData.ring=b,n.userData.color=e,Dn(n),n}var wl=class{constructor(t,e){this.max=e;let n=[],i=16;for(let u=0;u<=i;u++){let h=u/i,f=.92*Math.pow(Math.sin(h*Math.PI/2),.62)*(h>.88?1-Math.pow((h-.88)*8.3,2)*.35:1);n.push(new ct(Math.max(.04,f),-1.65+h*3.1))}n.push(new ct(.001,1.48));let r=new Ls(n,16);{let u=r.attributes.position,h=[],f=new vt;for(let d=0;d<u.count;d++){let p=u.getY(d),x=(p+1.65)/3.1,g=Math.max(0,1-Math.abs((p+1.65)*1.15%1-.5)*8);f.setRGB(1,.38+.14*x,.03).multiplyScalar(1-.28*g*(x<.9?1:0)),h.push(f.r,f.g,f.b)}r.setAttribute("color",new Zt(h,3)),r.computeVertexNormals()}let o=[];for(let u=0;u<3;u++){let h=u/3*Math.PI*2,f=new Qe(.24,.9,5,10);f.scale(1,1,.7),f.translate(0,.72,0),f.rotateZ(.36),f.rotateY(h),f.translate(0,1.35,0),o.push(f)}let a=Li(o),c=Ii(zs({vertexColors:!0,roughness:.25,clearcoat:.65,clearcoatRoughness:.2,emissive:16734720,emissiveIntensity:.22}),.5,16770208),l=Ii(new Rt({color:3521852,roughness:.48,emissive:1465880,emissiveIntensity:.22}),.35,14221226);this.meshes=[new Nn(r,c,e),new Nn(a,l,e)],this.meshes.forEach(u=>{u.castShadow=!1,u.frustumCulled=!1,t.add(u)}),this.size=1.48,this.items=[],this.m4=new de,this.q=new We,this.e=new pn,this.s=new L,this.p=new L}add(t,e,n,i={}){this.items.length>=this.max||this.items.push({x:t,y:e,z:n,on:!0,t:Math.random()*6,back:0,...i})}update(t,e=null){let n=0,i=e?e.x:0,r=e?e.z:0,o=e?280*280:1/0;for(let a of this.items){if(a.t+=t,!a.on){a.respawn&&(a.back-=t,a.back<=0&&(a.on=!0,a.pop=0));continue}if(e){let l=a.x-i,u=a.z-r;if(l*l+u*u>o)continue}a.pop=Math.min(1,(a.pop??1)+t*3);let c=this.size*a.pop*(1+Math.sin(a.t*4.5)*.05);this.e.set(.22,a.t*1.7,Math.sin(a.t*2)*.1),this.q.setFromEuler(this.e),this.m4.compose(this.p.set(a.x,a.y+.6+Math.sin(a.t*2.4)*.42,a.z),this.q,this.s.set(c,c,c)),this.meshes[0].setMatrixAt(n,this.m4),this.meshes[1].setMatrixAt(n,this.m4),n++}for(let a of this.meshes)a.count=n,a.instanceMatrix.needsUpdate=!0}};function u0(s){let t=ye(s),e=new ut,n=7+t()*3.5,i=8+t()*3.5,r=4.6+t()*2,o=O=>O[Math.floor(t()*O.length)],a=o([16773850,16769768,14873343,16774592,14743778,16049919]),c=o([14701886,4157660,3123310,9133302,16747565,14439036]),l=16777215,u=o([4164863,3122027,14701373,16756782,9133302]),h=(O,z,H,rt,V,it=0,et)=>{let Pt=F(O,z,et);return Pt.position.set(H,rt,V),Pt.rotation.y=it,e.add(Pt),Pt},f=new Rt({map:Ku(a),roughness:.82}),d=St(l,{rough:.55}),p=new Rt({map:l0(c),roughness:.52});h(kt(n+.55,.95,i+.55,.22),St(10130830,{rough:.92}),0,.45,0,0,{receive:!0}),h(kt(n,r,i,.28),f,0,.8+r/2,0,0,{receive:!0});for(let O of[-1,1])for(let z of[-1,1])h(kt(.45,r,.45,.1),d,O*n/2,.8+r/2,z*i/2,0,{cast:!1});let x=.62,g=n/2*x,m=new jn;m.moveTo(-n/2,0),m.lineTo(n/2,0),m.lineTo(0,g),m.closePath();let y=new hi(m,{depth:i-.3,bevelEnabled:!1});y.translate(0,0,-(i-.3)/2),h(y,f,0,.8+r,0);let M=Math.atan(x),_=Math.hypot(n/2,g)+1.15;for(let O of[-1,1]){let z=h(kt(_,.55,i+1.85,.2),p,O*(n/4+.15),.8+r+g/2+.05,0);z.rotation.z=-O*M;let H=h(kt(_,.12,i+1.9,.05),d,O*(n/4+.15)+O*Math.sin(M)*.32,.8+r+g/2-.27,0,0,{cast:!1});H.rotation.z=-O*M}h(kt(.7,.5,i+2,.22),St(new vt(c).multiplyScalar(.75).getHex(),{rough:.5}),0,.8+r+g+.2,0);let E=(t()<.5?-1:1)*n*.22,S=(t()-.5)*i*.5;h(kt(1.1,2.8,1.1,.14),St(12083786,{rough:.88}),E,.8+r+g*(1-Math.abs(E)/(n/2))+.7,S),h(kt(1.4,.32,1.4,.12),St(7236198,{rough:.88}),E,.8+r+g*(1-Math.abs(E)/(n/2))+2.2,S);let v=new Rt({color:16773310,emissive:16763755,emissiveIntensity:.45,roughness:.15}),b=St(u,{rough:.55}),C=St(9067068,{rough:.8}),A=[16731501,16765503,16747224,16777215].map(O=>St(O,{rough:.6})),T=St(4371022,{rough:.78}),I=(O,z,H,rt)=>{let V=new ut,it=F(kt(1.9,1.9,.25,.08),d,{cast:!1}),et=F(kt(1.5,1.5,.2,.05),v,{cast:!1});et.position.z=.06;let Pt=F(new He(.12,1.5,.1),d,{cast:!1});Pt.position.z=.17;let Vt=F(new He(1.5,.12,.1),d,{cast:!1});Vt.position.z=.17,V.add(it,et,Pt,Vt);for(let gt of[-1,1]){let It=F(kt(.7,1.9,.12,.05),b,{cast:!1});It.position.set(gt*1.35,0,.02),V.add(It)}let Q=F(kt(1.9,.45,.55,.08),C,{cast:!1});Q.position.set(0,-1.15,.25),V.add(Q);for(let gt=0;gt<4;gt++){let It=F(new $t(.24,10,8),A[(gt+s)%4],{cast:!1});It.position.set(-.65+gt*.44,-.82,.3);let Wt=F(new $t(.22,8,6),T,{cast:!1});Wt.position.set(-.52+gt*.36,-.92,.42),V.add(It,Wt)}V.position.set(O,z,H),V.rotation.y=rt,e.add(V)},N=.8+r*.58;I(-n*.27,N,i/2+.1,0),I(n*.27,N,i/2+.1,0),I(-n*.25,N,-i/2-.1,Math.PI),I(n*.25,N,-i/2-.1,Math.PI),I(n/2+.1,N,0,Math.PI/2),I(-n/2-.1,N,0,-Math.PI/2),h(kt(1.9,3.1,.3,.1),d,0,.8+1.55,i/2+.05,0,{cast:!1}),h(kt(1.5,2.8,.3,.12),St(o([9067068,14241658,4164863,3122027]),{rough:.52}),0,.8+1.4,i/2+.12,0,{cast:!1}),h(new $t(.12,10,8),St(16765503,{rough:.25,metal:.6}),.5,.8+1.4,i/2+.32,0,{cast:!1});let P=h(kt(2.9,.25,1.5,.08),p,0,.8+3.55,i/2+.7);P.rotation.x=.25,h(kt(2.6,.35,1.2,.1),St(12169896,{rough:.92}),0,.6,i/2+.75,0,{receive:!0,cast:!1});for(let O of[-1,1])h(new $t(.95,12,10),T,O*(n*.38),.95,i/2+.65,0,{cast:!1}).scale.set(1.2,.85,.95);return Dn(e),e}function f0(s,t,e,n,i=16777215,r=460){let o=ye(n),a=[[0,.4,0,1,.72,.85],[-1,-.05,.15,.74,.56,.68],[1.05,-.05,-.1,.78,.58,.72],[-.45,.52,-.25,.68,.58,.64],[.52,.48,.28,.64,.54,.62]].map(([h,f,d,p,x,g])=>{let m=new $t(1,10,7);return m.scale(p,x,g),m.translate(h,f,d),m}),c=Li(a);{let h=c.attributes.position,f=[];for(let d=0;d<h.count;d++){let p=Math.min(1,Math.max(0,(h.getY(d)+.6)/1.7));f.push(.84+.16*p,.88+.12*p,.96+.04*p)}c.setAttribute("color",new Zt(f,3))}let l=new Ye({color:i,vertexColors:!0,fog:!1,transparent:!0,opacity:.94}),u=new ut;for(let h=0;h<e;h++){let f=new Ot(c,l),d=o()*Math.PI*2,p=800+o()*3400;f.position.set(t.x+Math.cos(d)*p,r+o()*380,t.z+Math.sin(d)*p);let x=90+o()*110;f.scale.set(x*(.9+o()*.4),x*.75,x*(.8+o()*.35)),f.rotation.y=o()*6.28,u.add(f)}return s.add(u),u}function d0(s,t=1500){let e=new Float32Array(t*3),n=ye(77);for(let o=0;o<t;o++){let a=n()*Math.PI*2,c=Math.asin(n()*.98+.02),l=2e4;e[o*3]=Math.cos(a)*Math.cos(c)*l,e[o*3+1]=Math.sin(c)*l,e[o*3+2]=Math.sin(a)*Math.cos(c)*l}let i=new le;i.setAttribute("position",new ge(e,3));let r=new ci(i,new wi({map:Ln(),size:3,sizeAttenuation:!1,color:16777215,transparent:!0,depthWrite:!1,fog:!1}));return s.add(r),r}function p0(s,t){let e=new Ne({transparent:!0,depthWrite:!1,blending:Fe,side:Re,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; uniform float uTime; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*0.0012 + uTime*0.25)*700.0 + sin(p.x*0.003 - uTime*0.4)*250.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }",fragmentShader:`varying vec2 vUv; uniform float uTime;
      void main(){
        float bands = 0.55 + 0.45*sin(vUv.x*60.0 + uTime*0.8 + sin(vUv.x*13.0 - uTime*0.3)*3.0);
        float rays = 0.6 + 0.4*sin(vUv.x*220.0 + uTime*1.5);
        float v = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
        vec3 g = mix(vec3(0.1,1.0,0.55), vec3(0.6,0.3,1.0), smoothstep(0.35, 0.95, vUv.y));
        float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
        gl_FragColor = vec4(g * v * bands * rays * edge * 0.9, 1.0);
      }`}),n=new ut;for(let i=0;i<3;i++){let r=new nn(14e3,2600,120,1),o=new Ot(r,e);o.position.set(t.x+(i-1)*1500,2600+i*300,t.z-5e3-i*1800),o.rotation.y=(i-1)*.35,n.add(o)}return n.userData.mat=e,s.add(n),n}function V1(s){let t=ye(s*7+1),e=[],n=[],i=[],r=4,o=2;for(let l=0;l<r;l++){let u=l/r*Math.PI*2+(t()-.5)*.5,h=.15+t()*.5,f=Math.cos(u)*h,d=Math.sin(u)*h,p=u+Math.PI*.5+(t()-.5)*.5,x=Math.cos(p),g=Math.sin(p),m=.3+t()*.48,y=u+(t()-.5)*.6,M=1.35+t()*1.2,_=.24+t()*.08,E=e.length/3;for(let S=0;S<=o;S++){let v=S/o,b=_*(1-v*.92),C=m*v*v*M*.6,A=f+Math.cos(y)*C,T=d+Math.sin(y)*C,I=M*v*(1-.12*v);e.push(A-x*b,I,T-g*b,A+x*b,I,T+g*b);let N=.44+.66*v;if(n.push(N,N,N*.88,N,N,N*.88),S<o){let P=E+S*2;i.push(P,P+1,P+2,P+1,P+3,P+2)}}}let a=new le;a.setAttribute("position",new Zt(e,3)),a.setAttribute("color",new Zt(n,3)),a.setIndex(i),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<c.count;l++){let u=new L(c.getX(l)*.35,1,c.getZ(l)*.35).normalize();c.setXYZ(l,u.x,u.y,u.z)}return a}function W1(){let s=[0,.14,0],t=[1,.92,.35],e=[],n=10;for(let r=0;r<n;r++){let o=r/n*Math.PI*2,a=r%2===0?.56:.24,c=r%2===0?.04:.08;s.push(Math.cos(o)*a,c,Math.sin(o)*a),t.push(1,1,1),e.push(0,1+(r+1)%n,1+r)}let i=new le;return i.setAttribute("position",new Zt(s,3)),i.setAttribute("color",new Zt(t,3)),i.setIndex(e),i.computeVertexNormals(),i}function m0(s,{paths:t,area:e,grid:n,heightAt:i,nearTrack:r,waterY:o,kind:a,count:c,avoid:l=[],seed:u=5}){let h=ye(u),f=new ut,d=[],p=c*4,x={};for(let S=0;S<p&&d.length<c;S++){let v=t[Math.floor(h()*t.length)];v.at(h()*v.L,x);let b=h()<.5?-1:1,C=9+Math.pow(h(),1.3)*115,A=x.x-x.tz*C*b+(h()-.5)*6,T=x.z+x.tx*C*b+(h()-.5)*6;if(r(A,T)<7||l.some(P=>Math.hypot(P.x-A,P.z-T)<P.r*.6))continue;let I=i(A,T);if(o!==null&&I<o+.6)continue;let N=null;if(n){let P=(A-e.minX)/e.size,O=(T-e.minZ)/e.size;if(P>0&&O>0&&P<1&&O<1){let z=(Math.floor(O*256)*256+Math.floor(P*256))*4;N=[n[z]/255,n[z+1]/255,n[z+2]/255]}}d.push({x:A,y:I,z:T,col:N})}let g=new de,m=new We,y=new pn,M=new L,_=new L,E=new vt;if(a!=="rock"){let S=V1(u),v=new Mn({vertexColors:!0,side:Re});v.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},v.customProgramCacheKey=()=>"grass3d";let b=El(Ii(v,.25,16056272),.11,.1,2),C=new Nn(S,b,d.length);d.forEach((A,T)=>{let I=.58+h()*.68;y.set(0,h()*3.14,0),m.setFromEuler(y),g.compose(_.set(A.x,A.y-.15,A.z),m,M.set(I,I*(.8+h()*.45),I)),C.setMatrixAt(T,g),A.col?E.setRGB(A.col[0]*1,A.col[1]*1.12,A.col[2]*.8,Xe):E.setHex(7126858),E.lerp(new vt(a==="dry"?12100202:5152828),.35),C.setColorAt(T,E)}),C.receiveShadow=!0;for(let A of Dr(C,120))f.add(A);if(a==="grass"){let A=El(new Mn({color:16777215,vertexColors:!0,side:Re}),.08,-.2,2),T=new Nn(W1(),A,Math.floor(d.length*.45)),I=[16737170,16766282,16777215,12093183,16749112,6993151];for(let N=0;N<T.count;N++){let P=d[N],O=.75+h()*.65;y.set((h()-.5)*.35,h()*6.28,(h()-.5)*.35),m.setFromEuler(y),g.compose(_.set(P.x+(h()-.5)*2,P.y+.8+h()*.5,P.z+(h()-.5)*2),m,M.set(O,O,O)),T.setMatrixAt(N,g),T.setColorAt(N,E.setHex(I[N%I.length]))}for(let N of Dr(T,120))f.add(N)}}if(a==="rock"||a==="dry"){let S=Math.floor(a==="rock"?d.length*.75:d.length/3),v=o0(.85,1,9.1),b=new Nn(v,new Mn({color:16777215}),S);for(let C=0;C<S;C++){let A=d[C],T=.55+h()*1.45;y.set(h()*3,h()*3,h()*3),m.setFromEuler(y),g.compose(_.set(A.x,A.y+T*.15,A.z),m,M.set(T,T*.68,T)),b.setMatrixAt(C,g),A.col?E.setRGB(A.col[0],A.col[1],A.col[2],Xe).multiplyScalar(.92):E.setHex(12096360),b.setColorAt(C,E)}b.castShadow=!1,b.receiveShadow=!0;for(let C of Dr(b,120))f.add(C)}return s.add(f),f}function Dr(s,t=180){let e=new de,n=new vt,i=new Map;for(let o=0;o<s.count;o++){s.getMatrixAt(o,e);let a=Math.floor(e.elements[12]/t)+","+Math.floor(e.elements[14]/t),c=i.get(a);c||i.set(a,c=[]),c.push(o)}let r=[];for(let o of i.values()){let a=new Nn(s.geometry,s.material,o.length);o.forEach((c,l)=>{s.getMatrixAt(c,e),a.setMatrixAt(l,e),s.instanceColor&&(s.getColorAt(c,n),a.setColorAt(l,n))}),a.castShadow=s.castShadow,a.receiveShadow=s.receiveShadow,a.computeBoundingSphere(),a.userData.chunk=!0,r.push(a)}return s.dispose(),r}var ps=2,cn=5.4,Nr=[cn,0,-cn],X1=3,Ko=class{constructor(t,e,n){this.closed=n,this.n=t.length,this.x=Float32Array.from(t),this.z=Float32Array.from(e),this.y=new Float32Array(this.n),this.tx=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.L=n?this.n*ps:(this.n-1)*ps;for(let i=0;i<this.n;i++){let r=this.idx(i-1),o=this.idx(i+1),a=this.x[o]-this.x[r],c=this.z[o]-this.z[r],l=Math.hypot(a,c)||1;this.tx[i]=a/l,this.tz[i]=c/l}}idx(t){return this.closed?(t%this.n+this.n)%this.n:Math.max(0,Math.min(this.n-1,t))}wrap(t){return this.closed?(t%this.L+this.L)%this.L:Math.max(0,Math.min(this.L,t))}at(t,e={}){t=this.wrap(t);let n=t/ps,i=Math.floor(n),r=n-i,o=this.idx(i),a=this.idx(i+1);e.x=this.x[o]+(this.x[a]-this.x[o])*r,e.y=this.y[o]+(this.y[a]-this.y[o])*r,e.z=this.z[o]+(this.z[a]-this.z[o])*r;let c=this.tx[o]+(this.tx[a]-this.tx[o])*r,l=this.tz[o]+(this.tz[a]-this.tz[o])*r,u=Math.hypot(c,l)||1;return e.tx=c/u,e.tz=l/u,e.grade=(this.y[a]-this.y[o])/ps,e}curvature(t,e=30){let n=this.at(t-e),i=this.at(t+e),r=Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz);return Math.abs(r)/(2*e)}turn(t,e=25){let n=this.at(t-e),i=this.at(t+e);return Math.atan2(n.tx*i.tz-n.tz*i.tx,n.tx*i.tx+n.tz*i.tz)/(2*e)}};function g0(s,t){let e=[],n=[],i=[],r=0,o=t?s.length:s.length-1;for(let h=0;h<o;h++){let f=s[h],d=s[(h+1)%s.length],p=Math.hypot(d.x-f.x,d.z-f.z);i.push(p),r+=p}let a=t?Math.round(r/ps):Math.round(r/ps)+1,c=t?r/a:r/(a-1),l=0,u=0;for(let h=0;h<a;h++){let f=h*c;for(;l<i.length-1&&u+i[l]<f;)u+=i[l],l++;let d=s[l],p=s[(l+1)%s.length],x=i[l]?(f-u)/i[l]:0;e.push(d.x+(p.x-d.x)*x),n.push(d.z+(p.z-d.z)*x)}return{xs:e,zs:n}}function tf(s,t,e){let n=s.length,i=Math.ceil(t*2.5),r=[],o=0;for(let c=-i;c<=i;c++){let l=Math.exp(-(c*c)/(2*t*t));r.push(l),o+=l}let a=new Float32Array(n);for(let c=0;c<n;c++){let l=0,u=0;for(let h=-i;h<=i;h++){let f=c+h;if(e)f=(f%n+n)%n;else if(f<0||f>=n)continue;l+=s[f]*r[h+i],u+=r[h+i]}a[c]=l/u}return a}function x0(s,t,e){let n=s.length,i=t*ps;for(let r=0;r<3;r++){for(let o=1;o<n+(e?n:0);o++){let a=(o-1)%n,c=o%n;s[c]>s[a]+i&&(s[c]=s[a]+i),s[c]<s[a]-i&&(s[c]=s[a]-i)}for(let o=n-2+(e?n:0);o>=0;o--){let a=(o+1)%n,c=o%n;s[c]>s[a]+i&&(s[c]=s[a]+i),s[c]<s[a]-i&&(s[c]=s[a]-i)}}}function y0(s,t,e,n){let i=s.loop,r=ye(i.seed),o=r()*6.28,a=r()*6.28,c=r()*6.28,l=i.rot*Math.PI/180,u=[],h=18;for(let y=0;y<h;y++){let M=y/h*Math.PI*2,_=1+i.wob*(.55*Math.sin(2*M+o)+.3*Math.sin(3*M+a)+.15*Math.sin(5*M+c)),E=Math.cos(M)*i.rx*_,S=Math.sin(M)*i.rz*_,v=E*Math.cos(l)-S*Math.sin(l),b=E*Math.sin(l)+S*Math.cos(l);u.push(new L(i.dx+v,0,i.dz-b))}if(n){let M=1;for(let _ of u){let E=_.x-i.dx,S=_.z-i.dz,v=(b,C,A,T)=>C>0?(T-b)/C:C<0?(A-b)/C:1/0;M=Math.min(M,v(i.dx,E,n.minX+320,n.minX+n.size-320),v(i.dz,S,n.minZ+320,n.minZ+n.size-320))}if(M<1)for(let _ of u)_.x=i.dx+(_.x-i.dx)*M,_.z=i.dz+(_.z-i.dz)*M}let f=new Mr(u,!0,"centripetal",.5),d=f.getSpacedPoints(Math.round(f.getLength()/1));d.pop();let{xs:p,zs:x}=g0(d,!0),g=new Ko(p,x,!0);q1(g,t,e,!0);let m=[];for(let y of s.branches||[]){let M=g.L*y.at,_=g.L*(y.at+y.len),E=[],S={};for(let T=M;T<=_;T+=1){let I=(T-M)/(_-M),N=pi(0,.28,I)*pi(1,.72,I);g.at(T,S);let P=y.side*y.width*N;E.push({x:S.x-S.tz*P,z:S.z+S.tx*P})}let v=g0(E,!1),b=new Ko(v.xs,v.zs,!1),C=new Float32Array(b.n);for(let T=0;T<b.n;T++)C[T]=t(b.x[T],b.z[T]);let A=tf(C,18,!1);for(let T=0;T<b.n;T++){let I=T/(b.n-1),N=pi(0,.28,I)*pi(1,.72,I),P=g.at(M+I*(_-M)).y,O=A[T];e!==null&&(O=Math.max(O,e+3.5)),b.y[T]=P+(O-P)*N}x0(b.y,.06,!1),b.y[0]=g.at(M).y,b.y[b.n-1]=g.at(_).y,m.push({path:b,sA:M,sB:_,kind:y.kind,side:y.side,choice:0})}return{main:g,branches:m}}function q1(s,t,e,n){let i=new Float32Array(s.n);for(let a=0;a<s.n;a++)i[a]=t(s.x[a],s.z[a]);let r=tf(i,26,n);for(let a=0;a<s.n;a++){let c=r[a]+.4;e!==null&&(c=Math.max(c,e+3.5)),s.y[a]=c}x0(s.y,.05,n);let o=tf(s.y,6,n);s.y.set(o)}function Y1(){let s=qt(256),t=s.getContext("2d");t.fillStyle="#8b8378",t.fillRect(0,0,256,256);let e=ye(5);for(let n=0;n<2600;n++){let i=90+e()*110;t.fillStyle=`rgb(${i},${i*.95},${i*.88})`,t.beginPath(),t.arc(e()*256,e()*256,1+e()*3,0,7),t.fill()}return te(s,{repeat:!0})}function $1(){let s=qt(64,256),t=s.getContext("2d");t.fillStyle="#7a4a2a",t.fillRect(0,0,64,256);let e=gi(3);for(let n=0;n<256;n++)for(let i=0;i<64;i+=2){let r=Un(e,i/30,n/4,3);t.fillStyle=`rgba(40,20,8,${.25+r*.4})`,t.fillRect(i,n,2,1)}return te(s,{repeat:!0})}function Tl(s,t,e,n,{vScale:i=.25,closedLoop:r=!1,step:o=1}={}){let a=[],c=[],l=[],u=t.length,h=[];for(let p=e;p<=n;p+=o)h.push(p);h[h.length-1]!==n&&h.push(n),r&&h.push(e);let f=[0];for(let p=1;p<u;p++){let x=t[p][0]-t[p-1][0],g=t[p][1]-t[p-1][1];f.push(f[p-1]+Math.hypot(x,g))}h.forEach((p,x)=>{let g=s.idx(p),m=s.x[g],y=s.y[g],M=s.z[g],_=-s.tz[g],E=s.tx[g];for(let S=0;S<u;S++){let[v,b]=t[S];a.push(m+_*v,y+b,M+E*v),c.push(f[S]/f[u-1],x*ps*o*i)}});for(let p=0;p<h.length-1;p++)for(let x=0;x<u-1;x++){let g=p*u+x,m=g+1,y=g+u,M=y+1;l.push(g,m,y,m,M,y)}let d=new le;return d.setAttribute("position",new Zt(a,3)),d.setAttribute("uv",new Zt(c,2)),d.setIndex(l),d.computeVertexNormals(),d}var Al=null;function Z1(){return Al||(Al={ballast:new Rt({map:Y1(),roughness:1}),rail:new Rt({color:13225686,metalness:.85,roughness:.28}),railSide:new Rt({color:7035468,metalness:.4,roughness:.6}),sleeper:new Rt({map:$1(),roughness:.85}),pier:new Rt({color:14206888,roughness:.9}),girder:new Rt({color:13780283,roughness:.5,metalness:.3}),rainbow:null},Al)}function v0(s,t,e={}){let n=Z1(),i=e.lanes||[0],r=Math.max(...i.map(Math.abs)),o=new ut,a=s.closed,c=s.n-1,l=new Ot(Tl(s,[[-4.7-r,-1.6],[-3.4-r,-.35],[-2.8-r,.02],[2.8+r,.02],[3.4+r,-.35],[4.7+r,-1.6]],0,c,{closedLoop:a,vScale:.12,step:2}),n.ballast);l.receiveShadow=!0,o.add(l);for(let v of i)for(let b of[-1,1]){let C=v+b*X1/2,A=new Ot(Tl(s,[[C-.18,.28],[C-.16,.74],[C+.16,.74],[C+.18,.28]],0,c,{closedLoop:a,step:2}),n.rail);A.castShadow=!1,A.receiveShadow=!0,o.add(A)}let u=Math.floor(s.L/2),h=u*i.length,f=new Nn(new He(4.7,.34,.85),n.sleeper,h),d=new de,p=new We,x=new pn,g=new L,m=new L(1,1,1),y={};for(let v=0;v<h;v++){s.at(v%u*2+1,y);let b=i[Math.floor(v/u)];x.set(0,Math.atan2(y.tx,y.tz),0),p.setFromEuler(x),g.set(y.x+y.tz*b,y.y+.14,y.z-y.tx*b),d.compose(g,p,m),f.setMatrixAt(v,d)}f.receiveShadow=!0;for(let v of Dr(f,160))o.add(v);let M=new Float32Array(s.n);for(let v=0;v<s.n;v++)M[v]=s.y[v]-t(s.x[v],s.z[v]);let _=[],E=-1;for(let v=0;v<=s.n;v++){let b=v<s.n&&M[v]>2.2;b&&E<0&&(E=v),!b&&E>=0&&(v-E>3&&_.push([Math.max(0,E-3),Math.min(s.n-1,v+2)]),E=-1)}let S=[];for(let[v,b]of _){let C=new Ot(Tl(s,[[-4.4-r,-1.4],[-4.4-r,-3.2],[4.4+r,-3.2],[4.4+r,-1.4]],v,b),n.girder);C.castShadow=!0,C.receiveShadow=!0,o.add(C);for(let A of[-1,1]){let T=new Ot(Tl(s,[[A*(4.3+r),1.6],[A*(4.3+r),2],[A*(4+r),2]],v,b),n.girder);o.add(T)}for(let A=v;A<=b;A+=8)M[A]>3&&S.push(A)}if(S.length){let v=new Mt(1.6,2.2,1,10);v.translate(0,-.5,0);let b=new Nn(v,n.pier,S.length*2),C=0;for(let A of S)for(let T of[-1,1]){let I=s.x[A]-s.tz[A]*T*(2.6+r),N=s.z[A]+s.tx[A]*T*(2.6+r),P=s.y[A]-3.1,O=Math.max(1,P-t(I,N)+3);d.compose(g.set(I,P,N),p.identity(),new L(1,O,1)),b.setMatrixAt(C++,d)}b.castShadow=!0,b.receiveShadow=!0,o.add(b)}return s.bridgeGap=M,o}function _0(s,t){let e=[],n=[];for(let r=0;r<s.n;r++)e.push(s.x[r]+s.tz[r]*t),n.push(s.z[r]-s.tx[r]*t);let i=new Ko(e,n,s.closed);return i.y.set(s.y),i}var M0={morning:{zenith:3112934,horizon:11985151,haze:16774102,glow:16769446},noon:{zenith:2060256,horizon:10475263,haze:15398911,glow:16774358},golden:{zenith:3303108,horizon:16765082,haze:16771012,glow:16756821},sunset:{zenith:2898570,horizon:16749670,haze:16762010,glow:16740402}};function ef(s,t){let e=M0[s]||M0.noon,n=new Ne({side:sn,depthWrite:!1,fog:!1,uniforms:{uZen:{value:new vt(e.zenith)},uHor:{value:new vt(e.horizon)},uHaze:{value:new vt(e.haze)},uGlow:{value:new vt(e.glow)},uSun:{value:t.clone().normalize()}},vertexShader:`varying vec3 vDir;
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
      }`}),i=new Ot(new $t(1,32,16),n);return i.scale.setScalar(4e4),i.frustumCulled=!1,i.renderOrder=-10,i.userData.palette=e,i}function b0(s,t,e){let i=document.createElement("canvas");i.width=i.height=1024;let r=i.getContext("2d"),o=1024/s.size,a=f=>(f-s.minX)*o,c=f=>(f-s.minZ)*o,l={},u=(f,d,p)=>{r.filter=p?`blur(${p}px)`:"none",r.strokeStyle=d,r.lineWidth=Math.max(1,f*o),r.lineCap=r.lineJoin="round";for(let x of t){r.beginPath();for(let g=0;g<=x.L;g+=4)x.at(g,l),g===0?r.moveTo(a(l.x),c(l.z)):r.lineTo(a(l.x),c(l.z));x.closed&&r.closePath(),r.stroke()}};r.fillStyle="#000",r.fillRect(0,0,1024,1024),r.globalCompositeOperation="lighter",u((e+9)*2,"rgb(0,255,0)",3),u((e+1.5)*2,"rgb(255,0,0)",1.5),r.filter="none";let h=new li(i);return h.colorSpace=di,h.flipY=!1,{tex:h,rect:new L(s.minX,s.minZ,s.size)}}var S0={morning:{elev:26,az:115,turb:3.5,ray:1.4,sun:16773596,sunI:2.85,hemiS:13691391,hemiG:7571550,hemiI:.72,fog:11060964,density:7e-5,exposure:1.04},noon:{elev:60,az:170,turb:2.5,ray:1,sun:16776696,sunI:3.05,hemiS:13954559,hemiG:8163426,hemiI:.68,fog:10798310,density:65e-6,exposure:.96},golden:{elev:15,az:245,turb:5,ray:2,sun:16765327,sunI:2.95,hemiS:16770246,hemiG:8414276,hemiI:.7,fog:14729112,density:8e-5,exposure:1.04},sunset:{elev:7,az:262,turb:7,ray:2.6,sun:16754278,sunI:2.75,hemiS:16762538,hemiG:7294268,hemiI:.75,fog:14916214,density:8e-5,exposure:1.12},night:{elev:30,az:200,sun:11585791,sunI:1.05,hemiS:4351160,hemiG:1976906,hemiI:1,fog:858168,density:12e-5,exposure:1.42,night:!0}};async function E0(s,t,e){let n=S0[s.time]||S0.noon,i=new Yn,r=s.z||17,o=new $o(s.lat,s.lon,r,s.innerN||12),a=new $o(s.lat,s.lon,s.outerZ||r-3,s.outerN||8),c=o.N*o.N,l=a.N*a.N,u=0,h=c+l+20,f=()=>e&&e(Math.min(1,++u/h)),d={base:s.snow?[200,205,215]:s.time==="sunset"||s.id==="giza"?[200,150,100]:[92,140,70]},[p,x,g,m]=await Promise.all([Vu(o,f,d),Vu(a,f,d),Wu(o,r-2,f),Wu(a,a.z-2,f)]),y=s.exag||1,M=s.loop,_=g(M.dx,M.dz),E=(Y,q)=>{let ot=o.minX<Y&&Y<o.minX+o.size&&o.minZ<q&&q<o.minZ+o.size?g(Y,q):m(Y,q);return(Math.max(ot,-12)-_)*y},S=(Y,q)=>(Math.max(m(Y,q),-12)-_)*y,v=s.sea?(0-_)*y+.3:null,b=y0({...s,branches:[]},E,v,o);b.lanes=Nr.map(Y=>Y===0?b.main:_0(b.main,Y));let C=J1(s,b),A=C.map(Y=>({x:Y.px,z:Y.pz,y:Y.y+.3,r:16})),T=new Jo(o,E,180);T.carve(b.lanes,A);let I=t.capabilities.getMaxAnisotropy(),N=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent)||/[?&]tv\b/.test(location.search),P=(Y,q)=>{if(!N||Y.width<=q)return Y;let ot=document.createElement("canvas");return ot.width=ot.height=q,ot.getContext("2d").drawImage(Y,0,0,q,q),ot},O=Math.min(N?4:8,I),z=te(P(p,2048),{aniso:O}),H=te(P(x,1024),{aniso:Math.min(4,O)}),rt=s.time==="night"?1.04:1.12,V=!s.snow&&o.online!==!1&&!/[?&]photo/.test(location.search),it=/[?&]near\b/.test(location.search)||!V&&!N&&!/[?&]nonear/.test(location.search),et=o.online!==!1&&it?new Sl(t,o):null,Pt=b0(o,[b.main],cn+4.4),Vt={giza:1,monument:1,galapagos:.35}[s.id]||0,Q=s.id==="monument"?14260844:14992010,gt=T.mesh(Yu(z,{snow:s.snow,sat:rt,near:et,paint:V,mask:Pt,dry:Vt,sand:Q,waterY:v}),{skirt:5});i.add(gt);let It=new Jo(a,S,80);{let Y=It.n,q=It.step;for(let ot=0;ot<Y;ot++)for(let ht=0;ht<Y;ht++){let J=a.minX+ht*q,K=a.minZ+ot*q,pt=q*1.5,U=J>o.minX+pt&&J<o.minX+o.size-pt&&K>o.minZ+pt&&K<o.minZ+o.size-pt;It.h[ot*Y+ht]+=U?-80:-3}}let Wt=It.mesh(Yu(H,{snow:s.snow,sat:rt,paint:V,dry:Vt,sand:Q}));Wt.receiveShadow=!1,i.add(Wt);let xt=null;v!==null&&(xt=e0(v,a.size,a.minX+a.size/2,a.minZ+a.size/2,new L(0,1,0)),i.add(xt));let Bt=(Y,q)=>T.heightAt(Y,q);i.add(v0(b.main,Bt,{lanes:Nr}));let ve=new L,jt=Zi.degToRad(90-n.elev),ft=Zi.degToRad(n.az);ve.setFromSphericalCoords(1,jt,ft);let at=null,nt=null,lt=null,yt=n.fog;if(n.night)i.background=j1(),nt=d0(i),lt=p0(i,{x:0,z:0});else{at=ef(s.time,ve),i.add(at);let Y=at.userData.palette;yt=new vt(Y.horizon).lerp(new vt(Y.haze),.25).getHex()}i.fog=new lo(yt,n.night?n.density:n.density*2.05),xt&&xt.material.uniforms.uSun.value.copy(ve);let Nt=new Ds(n.hemiS,n.hemiG,n.night?n.hemiI:n.hemiI*1.45);i.add(Nt);let dt=new Ti(n.sun,n.sunI);dt.position.copy(ve).multiplyScalar(280),dt.castShadow=!0;let ne=!!(t.userData?.mobile||t.userData?.tv||t.userData?.quality==="low"),Ft=ne?1024:2048;dt.shadow.mapSize.set(Ft,Ft);let Jt=dt.shadow.camera;Jt.left=-56,Jt.right=56,Jt.top=56,Jt.bottom=-56,Jt.near=20,Jt.far=650,dt.shadow.bias=-5e-4,dt.shadow.normalBias=.07,i.add(dt,dt.target);let ie=new Cr(t),Me=new Yn;if(at){let Y=ef(s.time,ve);Y.scale.setScalar(100),Me.add(Y)}else Me.background=new vt(1714773);let B=ie.fromScene(Me,.04).texture;i.environment=B,i.environmentIntensity=n.night?.52:.36,ie.dispose();let Ze=o.online!==!1?jp(p):null,ue=b.lanes,Te=K1(ue),bt=C.map(Y=>({x:Y.px,z:Y.pz,r:45})),ze=[];if((s.props||[]).includes("pyramids"))for(let Y of $p){let q=o.world(Y.lat,Y.lon),ot=c0(Y.base,Y.h*y),ht=Math.min(Bt(q.x,q.z),Bt(q.x+Y.base/3,q.z),Bt(q.x-Y.base/3,q.z));ot.position.set(q.x,ht-2,q.z),i.add(ot),bt.push({x:q.x,z:q.z,r:Y.base*.8}),ze.push(ot)}let Kt=t.userData?.quality==="low"?.55:ne?.78:1,re=a0(i,{kind:s.trees.kind,count:Math.round(s.trees.count*Kt),grid:Ze,area:o,heightAt:Bt,nearTrack:Te,waterY:v,seed:s.loop.seed,dark:s.trees.dark,avoid:bt}),D=s.snow?null:s.id==="giza"||s.id==="monument"?"rock":s.id==="galapagos"?"dry":"grass";D&&m0(i,{paths:ue,area:o,grid:Ze,heightAt:Bt,nearTrack:Te,waterY:v,kind:D,avoid:bt,count:t.userData?.quality==="low"?1400:ne?2100:2800,seed:s.loop.seed+11});let w=ye(s.loop.seed+3);for(let Y of C)for(let q=0;q<3;q++){let ot=u0(s.loop.seed*10+q+Y.idx*3),ht=1,J=(q-1)*26+(w()-.5)*6,K=42+w()*18,pt=Y.px+Y.tx*J+Y.tz*K*ht,U=Y.pz+Y.tz*J-Y.tx*K*ht;Te(pt,U)<22||(ot.position.set(pt,Bt(pt,U)-.2,U),ot.rotation.y=Math.atan2(-Y.tz,Y.tx)+(w()-.5)*.5,ot.traverse(st=>{st.isMesh&&(st.castShadow=!0)}),i.add(ot))}let G=n.night?null:f0(i,{x:0,z:0},20,s.loop.seed,s.time==="sunset"?16767174:16777215);return{scene:i,inner:o,outer:a,terrain:T,net:b,stations:C,waterY:v,water:xt,sky:at,stars:nt,aurora:lt,sun:dt,hemi:Nt,T:n,groundAt:Bt,nearTrack:Te,sunDir:ve,innerCanvas:p,near:et,trees:re,clouds:G,props:ze,online:o.online,update(Y,q,ot,ht){if(Qu.uTime.value=q,xt&&(xt.material.uniforms.uTime.value=q),gt.material.userData.uTime.value=q,lt&&(lt.userData.mat.uniforms.uTime.value=q),ot){let J=ot.x+(ht?ht.x*26:0),K=ot.z+(ht?ht.z*26:0);dt.position.set(J+ve.x*280,ot.y+ve.y*280,K+ve.z*280),dt.target.position.set(J,ot.y,K),nt&&nt.position.copy(ot)}if(G)for(let J=0;J<G.children.length;J++){let K=G.children[J];K.position.x+=Y*(3.2+J%3*1.1),K.position.x>4200&&(K.position.x=-4200)}},dispose(){et&&et.dispose(),i.traverse(Y=>{Y.geometry&&Y.geometry.dispose(),Y.material&&(Array.isArray(Y.material)?Y.material:[Y.material]).forEach(ot=>{ot.map&&ot.map!==z&&ot.map.dispose?.(),ot.dispose()})}),z.dispose(),H.dispose(),B.dispose()}}}function j1(){let s=document.createElement("canvas");s.width=4,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#03061a"),e.addColorStop(.55,"#0b1640"),e.addColorStop(1,"#1b2c66"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new li(s);return n.colorSpace=Xe,n}function J1(s,t){let e=t.main,n=s.stations,i=[],r=o=>t.branches.some(a=>{let c=a.sA-120,l=a.sB+120;return o>c&&o<l||o+e.L>c&&o+e.L<l});for(let o=0;o<n;o++){let a=e.L*(o+.15)/n,c=null,l=1e9;for(let h=-.3;h<=.3;h+=.01){let f=e.wrap(a+h*e.L/n);if(r(f))continue;let d=e.curvature(f,30)+e.curvature(f+25,30)+e.curvature(f-25,30),p=Math.abs(e.at(f+25).y-e.at(f-25).y)/50,x=d*400+p*20+Math.abs(h)*.4;x<l&&(l=x,c=f)}c===null&&(c=e.wrap(a));let u=e.at(c);i.push({idx:o,s:c,x:u.x,y:u.y,z:u.z,tx:u.tx,tz:u.tz,lx:u.x+u.tz*cn,lz:u.z-u.tx*cn,px:u.x+u.tz*(9+cn),pz:u.z-u.tx*(9+cn)})}return i}function K1(s){let e=new Map,n=(i,r)=>i*92821+r;for(let i of s)for(let r=0;r<i.n;r+=2){let o=n(Math.floor(i.x[r]/40),Math.floor(i.z[r]/40)),a=e.get(o);a||e.set(o,a=[]),a.push(i.x[r],i.z[r])}return(i,r)=>{let o=Math.floor(i/40),a=Math.floor(r/40),c=1e9;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++){let h=e.get(n(o+u,a+l));if(h)for(let f=0;f<h.length;f+=2){let d=(h[f]-i)**2+(h[f+1]-r)**2;d<c&&(c=d)}}return Math.sqrt(c)}}var ce=(s,t=32,e=24)=>new $t(Math.max(s,.001),Math.max(t,16),Math.max(e,12)),w0=new Map;function se(s,{rough:t=.42,metal:e=0,emissive:n=0}={}){let i=`${s}|${t}|${e}|${n}`,r=w0.get(i);if(!r){let o=new vt(s),a=t>.55,c=o.r*.3+o.g*.59+o.b*.11;a&&c>.8&&o.multiplyScalar(.86),r=zs({color:o,roughness:a?Math.min(.85,t):t,metalness:e,emissive:n?o:0,emissiveIntensity:n,sheen:a?.5:0,sheenRoughness:.5,sheenColor:o.clone().lerp(new vt(16777215),.25),clearcoat:a?0:.5,clearcoatRoughness:.3}),Ii(r,a?.24:.16,16774374),w0.set(i,r)}return r}var T0={},Tt=(s,t)=>T0[s]||(T0[s]=t());function ms(s,t,e,n,i=1){let r=new ut;r.position.set(t,e+.02,n-.02),r.scale.setScalar(i);let o=(c,l,u,h,f,d,p,x)=>{let g=F(Tt(c,()=>ce(l)),se(u,h),{cast:!1});return g.position.set(f,d,p),x&&g.scale.set(1,1,x),r.add(g),g},a=o("sclera",.175,16777215,{rough:.2},0,0,0,.7);return a.scale.y=1.1,o("iris",.12,3809814,{rough:.15},0,-.012,.072,.5),o("pupil",.07,459786,{rough:.1},0,-.012,.1,.5),o("eyehl",.042,16777215,{emissive:1.2},.045,.045,.135,.6),o("eyehl2",.02,16777215,{emissive:1.2},-.04,-.055,.135,.6),s.add(r),r}var bn={white:16447216,cream:15981752,brown:11565650,grey:12172486,pink:16762588,choc:8014643};function Ws({fur:s=bn.white,inner:t=16752575,hat:e=null,scarf:n=null,size:i=1,seed:r=1}={}){let o=ye(r),a=new ut,c=new ut;a.add(c);let l=se(s,{rough:.75}),u=se(16777215,{rough:.8}),h=se(t,{rough:.6}),f=F(Tt("torso",()=>ce(.75)),l);f.scale.set(1,1.1,.95),f.position.y=1,c.add(f);let d=F(Tt("belly",()=>ce(.55)),u);d.scale.set(1,1.05,.7),d.position.set(0,.95,.38),c.add(d);let p=new ut;p.position.y=2,c.add(p);let x=F(Tt("head",()=>ce(.7,24,18)),l);x.scale.set(1.05,.95,.95),p.add(x);for(let S of[-1,1]){let v=F(Tt("cheek",()=>ce(.28)),u);v.position.set(.22*S,-.18,.5),p.add(v);let b=F(Tt("blush",()=>ce(.12,10,8)),se(16748465,{rough:.9}),{cast:!1});b.scale.set(1,.6,.3),b.position.set(.43*S,-.08,.5),p.add(b)}let g=[ms(p,-.25,.1,.57),ms(p,.25,.1,.57)],m=F(Tt("nose",()=>ce(.09,10,8)),se(16740250,{rough:.4}),{cast:!1});m.position.set(0,-.08,.7),p.add(m);let y=[];for(let S of[-1,1]){let v=new ut;v.position.set(.26*S,.5,-.05),v.rotation.z=-.18*S;let b=F(Tt("ear",()=>new Qe(.17,.95,6,12)),l);b.position.y=.62,b.scale.set(1,1,.6),v.add(b);let C=F(Tt("earin",()=>new Qe(.1,.75,4,10)),h,{cast:!1});C.position.set(0,.62,.07),C.scale.set(1,1,.4),v.add(C),p.add(v),y.push(v)}o()<.3&&(y[0].userData.flop=!0);let M=[];for(let S of[-1,1]){let v=new ut;v.position.set(.62*S,1.35,.1);let b=F(Tt("arm",()=>new Qe(.14,.42,4,8)),l);b.position.y=-.3,v.add(b),v.rotation.z=.35*S,c.add(v),M.push(v)}let _=[];for(let S of[-1,1]){let v=F(Tt("foot",()=>ce(.3)),l);v.scale.set(.9,.5,1.4),v.position.set(.32*S,.14,.22),c.add(v),_.push(v)}let E=F(Tt("tail",()=>ce(.27,12,10)),u);if(E.position.set(0,.7,-.72),c.add(E),e==="engineer"){let S=tM("#2e5fb7","#ffffff",8,!0),v=F(Tt("cap",()=>new Mt(.62,.66,.42,20)),new Rt({map:S,roughness:.8}));v.position.set(0,.62,0),p.add(v);let b=F(Tt("captop",()=>ce(.62,20,8)),new Rt({map:S,roughness:.8}));b.scale.set(1,.35,1),b.position.set(0,.83,0),p.add(b);let C=F(Tt("brim",()=>new Mt(.42,.42,.06,16,1,!1,-Math.PI/2,Math.PI)),se(1916800));C.position.set(0,.45,.52),C.scale.set(1.3,1,1),p.add(C),y.forEach(A=>A.position.y=.62)}else if(e==="flower"){let S=Q1(16740264);S.position.set(.35,.55,.15),p.add(S)}else if(e==="bow"){let S=new ut;for(let v of[-1,1]){let b=F(Tt("bow",()=>new Ae(.22,.4,10)),se(16732043));b.rotation.z=Math.PI/2*v,b.position.x=.2*v,S.add(b)}S.position.set(0,.62,.15),p.add(S)}if(n){let S=F(Tt("scarf",()=>new Pe(.5,.14,8,20)),se(n,{rough:.9}));S.rotation.x=Math.PI/2,S.position.y=1.55,c.add(S)}return a.scale.setScalar(i),a.userData.rig={kind:"bunny",body:c,head:p,ears:y,arms:M,eyes:g,feet:_,t:o()*10,blink:2+o()*3,mood:"idle",moodT:0},Dn(a,[],.45,{byColor:!0}),a}function Q1(s){let t=new ut;for(let n=0;n<5;n++){let i=F(Tt("petal",()=>ce(.12,8,6)),se(s,{rough:.7}),{cast:!1}),r=n/5*Math.PI*2;i.position.set(Math.cos(r)*.13,Math.sin(r)*.13,0),i.scale.set(1,1,.5),t.add(i)}let e=F(Tt("fcenter",()=>ce(.09,8,6)),se(16765503),{cast:!1});return t.add(e),t}function tM(s,t,e,n=!1){let i=qt(128),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle=o%2?t:s,n?r.fillRect(o*128/e,0,128/e+1,128):r.fillRect(0,o*128/e,128,128/e+1);return te(i)}var nf={};function A0(s,t){let e=s+t;if(nf[e])return nf[e];let n=qt(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=7,i.lineJoin="round";let r=30;for(let o=-1;o<7;o++)for(let a=-1;a<6;a++){let c=a*r*1.75+(o%2?r*.87:0),l=o*r*1.5;i.beginPath();for(let u=0;u<6;u++){let h=Math.PI/3*u+Math.PI/6,f=c+Math.cos(h)*r,d=l+Math.sin(h)*r;u?i.lineTo(f,d):i.moveTo(f,d)}i.closePath(),i.stroke(),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(c-6,l-6,r*.45,0,7),i.fill()}return nf[e]=te(n)}var sf=[["#3f9b4f","#23602f"],["#2fa39a","#166159"],["#8a6bd1","#4f3a8f"],["#d88b2e","#8a5414"],["#e0577b","#8d2643"]];function eM({skin:s=9426027,shell:t=sf[0],size:e=1,seed:n=1,hat:i=null}={}){let r=ye(n),o=new ut,a=new ut;o.add(a);let c=se(s,{rough:.6}),l=se(16048794,{rough:.7}),u=F(Tt("ttorso",()=>ce(.7)),l);u.scale.set(1,1.12,.8),u.position.y=1,a.add(u);let h=new Rt({map:A0(t[0],t[1]),roughness:.4}),f=F(Tt("tshell",()=>new $t(.85,24,14,0,Math.PI*2,0,Math.PI/2)),h);f.rotation.x=-Math.PI/2,f.scale.set(1.05,.75,1.2),f.position.set(0,1.05,-.12),a.add(f);let d=F(Tt("trim",()=>new Pe(.86,.09,8,28)),se(t[1]==="#23602f"?2783802:4473924,{rough:.5}));d.material=new Rt({color:new vt(t[1]),roughness:.5}),d.scale.set(1.05,1.2,1),d.position.set(0,1.05,-.12),a.add(d);let p=new ut;p.position.y=2,a.add(p);let x=F(Tt("thead",()=>ce(.6,22,16)),c);x.scale.set(1.1,.95,1),p.add(x);let g=[ms(p,-.24,.1,.48,1.15),ms(p,.24,.1,.48,1.15)],m=F(Tt("smile",()=>new Pe(.16,.035,6,14,Math.PI)),se(2767386),{cast:!1});m.rotation.z=Math.PI,m.position.set(0,-.16,.55),p.add(m);for(let _ of[-1,1]){let E=F(Tt("blush",()=>ce(.12,10,8)),se(16748465,{rough:.9}),{cast:!1});E.scale.set(1,.6,.3),E.position.set(.38*_,-.08,.45),p.add(E)}let y=[];for(let _ of[-1,1]){let E=new ut;E.position.set(.66*_,1.35,.15);let S=F(Tt("tarm",()=>new Qe(.15,.4,4,8)),c);S.position.y=-.28,E.add(S),E.rotation.z=.4*_,a.add(E),y.push(E)}let M=[];for(let _ of[-1,1]){let E=F(Tt("tfoot",()=>ce(.3)),c);E.scale.set(1,.55,1.25),E.position.set(.33*_,.15,.2),a.add(E),M.push(E)}if(i==="bow"){let _=new ut;for(let E of[-1,1]){let S=F(Tt("bow",()=>new Ae(.22,.4,10)),se(16732043));S.rotation.z=Math.PI/2*E,S.position.x=.2*E,_.add(S)}_.position.set(0,.55,.1),p.add(_)}else if(i==="sun"){let _=F(Tt("sunbrim",()=>new Mt(.95,.95,.06,20)),se(15913850,{rough:.9}));_.position.y=.45,p.add(_);let E=F(Tt("suncrown",()=>new Mt(.45,.55,.4,16)),se(15913850,{rough:.9}));E.position.y=.65,p.add(E);let S=F(Tt("sunband",()=>new Mt(.56,.56,.12,16)),se(16740193));S.position.y=.5,p.add(S)}return o.scale.setScalar(e),o.userData.rig={kind:"turtle",body:a,head:p,ears:[],arms:y,eyes:g,feet:M,t:r()*10,blink:2+r()*3,mood:"idle",moodT:0},Dn(o,[],.45,{byColor:!0}),o}function nM({size:s=1,seed:t=1,hat:e=null,scarf:n=null}={}){let i=ye(t),r=new ut,o=new ut;r.add(o);let a=se(16764762,{rough:.65}),c=se(14254635,{rough:.7}),l=se(16773324,{rough:.7}),u=se(7029798,{rough:.6}),h=se(12083231,{rough:.8}),f=F(Tt("gtorso",()=>ce(.62)),a);f.scale.set(1,1.15,.88),f.position.y=1,o.add(f);let d=F(Tt("gbelly",()=>ce(.42)),l);d.scale.set(1,1.2,.5),d.position.set(0,.95,.38),o.add(d);let p=new ut;p.position.set(0,1.45,.05),p.rotation.x=.12,o.add(p);let x=F(Tt("gneck",()=>new Qe(.25,1.35,6,14)),a);x.position.y=.75,p.add(x);for(let T=0;T<6;T++){let I=F(Tt("gmane",()=>ce(.11,10,8)),h,{cast:!1});I.position.set(0,.25+T*.27,-.24),I.scale.set(.8,1.2,1),p.add(I)}let g=(T,I,N,P,O,z,H)=>{let rt=F(Tt("gspot",()=>ce(.12,10,8)),c,{cast:!1});rt.position.set(I,N,P),rt.scale.set(H,H*(.8+i()*.4),.3),rt.lookAt(I+O,N,P+z),T.add(rt)};for(let T=0;T<12;T++){let I=T/12*Math.PI*2+i()*.4;if(Math.abs(Math.sin(I))>.92&&Math.cos(I)>0)continue;let N=.75+i()*.55,P=Math.sqrt(Math.max(0,1-Math.pow((N-1)/.72,2))),O=Math.sin(I)*.62*P*1,z=Math.cos(I)*.62*P*.88;z>.25&&Math.abs(O)<.32||g(o,O*1.01,N,z*1.01,O,z,.9+i()*.5)}for(let T=0;T<7;T++){let I=T/7*Math.PI*2+i(),N=.3+T*.2;g(p,Math.sin(I)*.25,N,Math.cos(I)*.25,Math.sin(I),Math.cos(I),.6+i()*.3)}let m=new ut;m.position.y=1.65,p.add(m);let y=F(Tt("ghead",()=>ce(.5,22,16)),a);y.scale.set(1,.92,1.05),m.add(y);let M=F(Tt("gmuz",()=>ce(.34,18,12)),l);M.scale.set(1.15,.8,.9),M.position.set(0,-.16,.36),m.add(M);for(let T of[-1,1]){let I=F(Tt("gnose",()=>ce(.045,8,6)),u,{cast:!1});I.position.set(.1*T,-.08,.66),m.add(I)}let _=[ms(m,-.2,.12,.38,1.05),ms(m,.2,.12,.38,1.05)],E=F(Tt("smile",()=>new Pe(.16,.035,6,14,Math.PI)),se(5911576),{cast:!1});E.rotation.z=Math.PI,E.scale.setScalar(.8),E.position.set(0,-.26,.6),m.add(E);for(let T of[-1,1]){let I=F(Tt("blush",()=>ce(.12,10,8)),se(16748465,{rough:.9}),{cast:!1});I.scale.set(1,.6,.3),I.position.set(.33*T,-.06,.37),m.add(I);let N=F(Tt("ghorn",()=>new Mt(.06,.08,.38,8)),a,{cast:!1});N.position.set(.16*T,.52,-.05),N.rotation.z=-.15*T,m.add(N);let P=F(Tt("ghtip",()=>ce(.1,10,8)),h,{cast:!1});P.position.set(.19*T,.72,-.05),m.add(P)}let S=[];for(let T of[-1,1]){let I=new ut;I.position.set(.42*T,.3,-.05);let N=F(Tt("gear",()=>ce(.16,12,8)),a,{cast:!1});N.scale.set(1.5,.6,.8),N.position.x=.12*T,I.add(N);let P=F(Tt("gearin",()=>ce(.1,10,8)),se(16757702,{rough:.8}),{cast:!1});P.scale.set(1.5,.5,.5),P.position.set(.14*T,0,.06),I.add(P),m.add(I),S.push(I)}let v=[];for(let T of[-1,1]){let I=new ut;I.position.set(.58*T,1.35,.12);let N=F(Tt("garm",()=>new Qe(.13,.45,4,8)),a);N.position.y=-.3,I.add(N);let P=F(Tt("ghoof",()=>ce(.15,10,8)),u,{cast:!1});P.position.y=-.62,P.scale.set(1,.7,1),I.add(P),I.rotation.z=.4*T,o.add(I),v.push(I)}let b=[];for(let T of[-1,1]){let I=F(Tt("gleg",()=>new Qe(.15,.3,4,8)),a);I.position.set(.28*T,.38,.05),o.add(I);let N=F(Tt("gfoot",()=>ce(.22)),u);N.scale.set(1,.6,1.2),N.position.set(.28*T,.12,.12),o.add(N),b.push(N)}let C=F(Tt("gtail",()=>new Mt(.035,.05,.6,6)),a,{cast:!1});C.position.set(0,.9,-.62),C.rotation.x=.6,o.add(C);let A=F(Tt("gtuft",()=>ce(.11,10,8)),h,{cast:!1});if(A.position.set(0,.66,-.8),o.add(A),e==="bow"){let T=new ut;for(let N of[-1,1]){let P=F(Tt("bow",()=>new Ae(.22,.4,10)),se(16732043));P.rotation.z=Math.PI/2*N,P.position.x=.2*N,T.add(P)}let I=F(Tt("bowknot",()=>ce(.09,10,8)),se(16732043));T.add(I),T.position.set(0,.55,.18),T.scale.setScalar(.8),m.add(T)}if(n){let T=F(Tt("gscarf",()=>new Pe(.3,.1,8,18)),se(n,{rough:.8}));T.rotation.x=Math.PI/2,T.position.y=.2,p.add(T)}return r.scale.setScalar(s),r.userData.rig={kind:"giraffe",body:o,head:m,ears:S,arms:v,eyes:_,feet:b,t:i()*10,blink:2+i()*3,mood:"idle",moodT:0},Dn(r,[],.45,{byColor:!0}),r}function Xs(s,t,e,n=1){let i=[bn.white,bn.cream,bn.brown,bn.grey,bn.pink,bn.choc],r=Math.floor(e/5),o=t==="mom"?"bow":t==="dad"?s==="turtle"?"sun":null:["flower",null][e%2];return s==="turtle"?eM({shell:sf[(r+(t==="dad"?1:0))%sf.length],seed:e,hat:o,size:n}):s==="giraffe"?nM({seed:e,size:n*(t==="mom"||t==="dad"?.95:1),hat:t==="mom"?"bow":null,scarf:t==="dad"?4164863:null}):Ws({fur:i[(r+(t==="dad"?2:0))%i.length],seed:e,hat:o,scarf:t==="dad"?4164863:null,size:n})}function Di(s,t){let e=s.userData.rig;if(!e)return;e.t+=t,e.moodT+=t;let n=e.t;e.blink-=t;let i=1;e.blink<.12&&(i=.15),e.blink<0&&(e.blink=2+Math.random()*3.5);for(let h of e.eyes)h.scale.y=i*(e.kind==="turtle"?1.15:1);let r=e.body,o=Math.sin(n*2.2)*.04,a=.35,c=.35,l=Math.sin(n*1.7)*.08;switch(r.position.y=0,r.rotation.z=0,r.scale.set(1,1,1),e.mood){case"wave":c=2.5+Math.sin(n*9)*.35,o=Math.sin(n*4)*.06;break;case"cheer":{let h=n*3.2%1,f=Math.sin(h*Math.PI);r.position.y=f*1.1;let d=h<.1?1-(.1-h)*2.5:1;r.scale.set(1/Math.sqrt(d),d,1/Math.sqrt(d)),a=2.6+f*.3,c=2.6+f*.3,l=f*.4;break}case"ride":o=Math.abs(Math.sin(n*6))*.08,r.rotation.z=Math.sin(n*1.3)*.05,a=.9+Math.sin(n*3)*.1,c=.9+Math.sin(n*3+1)*.1;break;case"drive":o=Math.abs(Math.sin(n*6))*.06,a=1.3,c=1.3+Math.sin(n*2)*.1;break;case"look":e.head.rotation.y=Math.sin(n*.8)*.6;break;default:break}e.mood!=="look"&&(e.head.rotation.y*=.9),r.position.y+=o,e.head.rotation.z=Math.sin(n*1.1)*.06;let u=Math.min(1,t*10);e.arms[0].rotation.z+=(-a-e.arms[0].rotation.z)*u,e.arms[1].rotation.z+=(c-e.arms[1].rotation.z)*u;for(let h=0;h<e.ears.length;h++){let f=e.ears[h],d=h?1:-1,p=f.userData.flop?-1.1*d:0;f.rotation.z=-.18*d+l*d+p,f.rotation.x=Math.sin(n*2.3+h)*.06}}function rf(s){let t=new ut,e=new Rt({color:s,roughness:.18,metalness:0,emissive:s,emissiveIntensity:.12}),n=F(Tt("balloon",()=>ce(.6,18,14)),e);n.scale.set(1,1.18,1),n.position.y=1.6,t.add(n);let i=F(Tt("knot",()=>new Ae(.12,.2,8)),e,{cast:!1});i.position.y=.9,t.add(i);let r=new as(new le().setFromPoints([new L(0,.85,0),new L(.05,.4,0),new L(0,0,0)]),new Zn({color:16777215}));return t.add(r),t.userData.ball=n,t}function iM(s,t,e=1){let n=qt(256),i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);let r=ye(e);i.fillStyle=t;for(let o=0;o<9;o++){i.beginPath();let a=r()*256,c=r()*256,l=18+r()*30;for(let u=0;u<9;u++){let h=u/9*Math.PI*2,f=l*(.7+r()*.5);u?i.lineTo(a+Math.cos(h)*f,c+Math.sin(h)*f):i.moveTo(a+f,c)}i.fill()}return te(n)}function Fr(s,t,e,n,i,r=.22){let o=[];for(let a of e)for(let c of n){let l=new ut;l.position.set(a,i,c);let u=F(Tt("leg"+i+r,()=>new Qe(r,i-r*2,4,8)),t);u.position.y=-i/2,l.add(u),s.add(l),o.push(l)}return o}function Ur(s,t=1){let e=new ut,n=new ut;e.add(n);let i=[],r=new ut,o=0,a="moo",c=(l,u,h,f=1)=>{ms(r,-l,u,h,f),ms(r,l,u,h,f)};if(s==="cow"||s==="goat"||s==="horse"||s==="deer"||s==="reindeer"||s==="camel"){let l={cow:{c:"#fbfbf7",s:"#2b2622",w:1.9,h:1.6,l:3,leg:1.5,neck:.4,hs:.75,snout:16757688,sound:"moo"},goat:{c:"#f1ece0",s:"#c9b89a",w:1.2,h:1.1,l:2,leg:1.2,neck:.5,hs:.55,snout:14272692,sound:"baa"},horse:{c:"#a8643a",s:"#8c4f2a",w:1.4,h:1.5,l:3,leg:2,neck:1,hs:.65,snout:7027232,sound:"neigh"},deer:{c:"#c98a4f",s:"#f6e6cf",w:1.1,h:1.2,l:2.4,leg:1.8,neck:.9,hs:.55,snout:3877408,sound:"boing"},reindeer:{c:"#9a7656",s:"#e9dccb",w:1.4,h:1.4,l:2.7,leg:1.8,neck:.8,hs:.6,snout:16726843,sound:"boing"},camel:{c:"#d9b27a",s:"#c99d62",w:1.5,h:1.5,l:3,leg:2.6,neck:1.6,hs:.6,snout:12094293,sound:"boing"}}[s];a=l.sound;let u=iM(l.c,s==="cow"?l.s:l.c,t),h=new Rt({map:u,roughness:.8}),f=se(s==="cow"?2827810:5913384,{rough:.8}),d=F(kt(l.w,l.h,l.l,.5),h);if(d.position.y=l.leg+l.h/2-.2,n.add(d),i=Fr(n,s==="cow"?h:f,[-l.w*.32,l.w*.32],[-l.l*.32,l.l*.32],l.leg,.24),s==="camel"){let y=F(Tt("hump",()=>ce(.8)),h);y.scale.set(1,.9,1.2),y.position.set(0,l.leg+l.h+.2,-.1),n.add(y)}let p=F(Tt("neck"+s,()=>new Qe(.32,l.neck,4,8)),h);p.position.set(0,l.leg+l.h*.8+l.neck*.4,l.l*.42),p.rotation.x=.5,n.add(p),r.position.set(0,l.leg+l.h*.85+l.neck*.85,l.l*.5+l.neck*.3),n.add(r);let x=F(kt(l.hs*1.3,l.hs*1.2,l.hs*1.7,l.hs*.45),h);r.add(x);let g=F(kt(l.hs*1.15,l.hs*.7,l.hs*.6,l.hs*.25),se(l.snout,{rough:.6}));g.position.set(0,-l.hs*.25,l.hs*.85),r.add(g),c(l.hs*.42,l.hs*.2,l.hs*.7);for(let y of[-1,1]){let M=F(Tt("aear",()=>ce(.22,10,8)),h);M.scale.set(1.4,.5,.8),M.position.set(l.hs*.8*y,l.hs*.35,-l.hs*.2),r.add(M)}if(s==="cow"||s==="goat"){for(let M of[-1,1]){let _=F(Tt("horn",()=>new Ae(.12,.5,8)),se(15985362));_.position.set(.35*M*l.hs*1.4,l.hs*.7,-l.hs*.2),_.rotation.z=-.5*M,r.add(_)}let y=F(Tt("cowbell",()=>new Mt(.15,.3,.4,10)),se(15909198,{metal:.8,rough:.3}));y.position.set(0,l.leg+l.h*.25,l.l*.5),n.add(y)}if(s==="deer"||s==="reindeer"){let y=se(15326404,{rough:.7});for(let M of[-1,1]){let _=new ut;_.position.set(.3*M,l.hs*.6,-.1),_.rotation.z=-.4*M;let E=F(Tt("ant",()=>new Mt(.06,.09,1.3,6)),y);E.position.y=.6,_.add(E);for(let S=0;S<3;S++){let v=F(Tt("ant2",()=>new Mt(.04,.06,.6,6)),y);v.position.set(0,.4+S*.35,.2),v.rotation.x=.9,_.add(v)}r.add(_)}}if(s==="horse"){let y=F(kt(.25,.5,l.neck+.8,.12),f);y.position.set(0,l.leg+l.h+l.neck*.45,l.l*.38),y.rotation.x=.5,n.add(y)}let m=F(Tt("atail",()=>new Qe(.1,.8,4,6)),f);m.position.set(0,l.leg+l.h*.6,-l.l/2-.1),m.rotation.x=-.4,n.add(m)}else if(s==="sheep"){a="baa";let l=se(16645367,{rough:1}),u=ye(t);for(let d=0;d<14;d++){let p=F(Tt("wool",()=>ce(.6,12,10)),l);p.position.set((u()-.5)*1.3,1.9+(u()-.5)*.7,(u()-.5)*2),n.add(p)}i=Fr(n,se(2762278),[-.45,.45],[-.7,.7],1.4,.16),r.position.set(0,2.3,1.35),n.add(r);let h=F(Tt("sheephead",()=>ce(.5,16,12)),se(2762278,{rough:.7}));h.scale.set(.9,1,1.2),r.add(h);let f=F(Tt("wool",()=>ce(.6,12,10)),l);f.scale.setScalar(.6),f.position.set(0,.45,-.05),r.add(f),c(.22,.12,.45)}else if(s==="turtle"||s==="tortoise"){a="boing";let l=s==="tortoise",u=se(l?10194802:8179594,{rough:.7}),h=new Rt({map:A0(l?"#7a6243":"#3fa86b",l?"#4a3a26":"#1f6b45"),roughness:.5}),f=l?1.5:1.1,d=F(Tt("dome",()=>new $t(1.3,24,14,0,Math.PI*2,0,Math.PI/2)),h);d.scale.set(f,f*(l?.95:.6),f*1.2),d.position.y=.6*f,n.add(d);let p=F(Tt("under",()=>new Mt(1.3,1.2,.3,24)),se(15325082));p.scale.set(f,1,f*1.2),p.position.y=.55*f,n.add(p),i=Fr(n,u,[-.9*f,.9*f],[-.9*f,.9*f],.65*f,.28*f),r.position.set(0,1*f,1.7*f),n.add(r);let x=F(Tt("thd",()=>ce(.5,16,12)),u);x.scale.set(1,.9,1.2),x.scale.multiplyScalar(f),r.add(x),c(.22*f,.15*f,.45*f,f)}else if(s==="crab"){a="boing";let l=se(16734780,{rough:.45}),u=F(Tt("crab",()=>ce(1)),l);u.scale.set(1.3,.55,.9),u.position.y=1,n.add(u),i=Fr(n,l,[-.9,.9],[-.4,0,.4],.9,.11),i.forEach((h,f)=>h.rotation.z=f<3?.9:-.9);for(let h of[-1,1]){let f=F(Tt("claw",()=>ce(.45,12,10)),l);f.scale.set(1,.7,1.3),f.position.set(1.4*h,1.3,.8),n.add(f);let d=F(Tt("stalk",()=>new Mt(.06,.06,.6,6)),l);d.position.set(.3*h,1.7,.45),n.add(d)}r.position.set(0,2,.45),n.add(r),c(.3,0,0,1.2)}else if(s==="gator"){a="boing";let l=se(5212730,{rough:.75}),u=se(14279584,{rough:.8}),h=F(kt(1.7,.9,3.6,.42),l);h.position.y=.85,n.add(h);let f=F(kt(1.5,.3,3.3,.14),u);f.position.y=.5,n.add(f);for(let m=0;m<6;m++){let y=F(Tt("gbump",()=>ce(.2,8,6)),l);y.position.set(m%2?.35:-.35,1.32,1.3-m*.5),n.add(y)}let d=F(Tt("gtail",()=>new Ae(.5,3.2,10)),l);d.rotation.x=-Math.PI/2,d.position.set(0,.8,-3.2),n.add(d),i=Fr(n,l,[-.95,.95],[-1.1,1.1],.55,.22),r.position.set(0,1,1.9),n.add(r);let p=F(kt(1.2,.7,1,.3),l);p.position.set(0,.1,.3),r.add(p);let x=F(kt(.95,.42,1.5,.2),l);x.position.set(0,-.08,1.35),r.add(x);let g=F(kt(.98,.06,1.45,.03),se(16777215,{rough:.4}));g.position.set(0,-.2,1.36),r.add(g);for(let m of[-1,1]){let y=F(Tt("geyeb",()=>ce(.26,12,10)),l);y.position.set(m*.35,.48,.25),r.add(y)}c(.35,.58,.4,.9)}else if(s==="flamingo"){a="boing";let l=se(16748472,{rough:.6}),u=se(16740252,{rough:.6}),h=F(Tt("fbody",()=>ce(.9,16,12)),l);h.scale.set(.85,.75,1.3),h.position.y=3.2,n.add(h);let f=F(Tt("fwing",()=>ce(.6,12,10)),se(16736147,{rough:.6}));f.scale.set(1.45,.7,1.6),f.position.set(0,3.35,-.25),n.add(f),i=Fr(n,u,[-.25,.25],[0],2.7,.07);let d=new ut;d.position.set(0,3.5,.8),n.add(d);for(let m=0;m<7;m++){let y=m/6,M=F(Tt("fneck",()=>ce(.18,10,8)),l);M.position.set(0,y*2,Math.sin(y*Math.PI*1.1)*.55),d.add(M)}r.position.set(0,5.6,.95),n.add(r);let p=F(Tt("fhead",()=>ce(.34,14,10)),l);r.add(p);let x=F(Tt("fbeak",()=>new Ae(.16,.7,10)),se(16773600,{rough:.5}));x.rotation.x=Math.PI/2+.7,x.position.set(0,-.2,.45),r.add(x);let g=F(Tt("ftip",()=>new Ae(.1,.3,8)),se(1774896));g.rotation.x=Math.PI/2+.7,g.position.set(0,-.42,.68),r.add(g),c(.2,.08,.22,.7)}return e.userData.rig={kind:s,body:n,head:r,legs:i,t:ye(t)()*10,sound:a,mood:"idle"},Dn(e,[],.45,{byColor:!0}),e}function Qo(s,t,e){let n=s.userData.rig;n.t+=t;let i=n.t,r=e?7:0;n.legs.forEach((o,a)=>{let c=a%2?0:Math.PI;n.kind==="crab"?o.rotation.x=Math.sin(i*14+c)*(e?.4:.05):o.rotation.x=Math.sin(i*r+c+(a>1?Math.PI:0))*(e?.5:0)}),n.head.rotation.x=Math.sin(i*1.5)*.1+(n.mood==="look"?-.2:0),n.head.rotation.y=n.mood==="look"?Math.sin(i*2)*.3:Math.sin(i*.5)*.2,n.body.position.y=e?Math.abs(Math.sin(i*r))*.15:0}function R0(){let s=qt(128),t=s.getContext("2d");t.fillStyle="#fff",t.beginPath(),t.arc(64,60,54,0,7),t.fill(),t.beginPath(),t.moveTo(50,105),t.lineTo(64,126),t.lineTo(78,105),t.fill(),t.fillStyle="#ff4d5e",t.font="bold 90px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("!",64,64);let e=new vn(new mn({map:te(s),depthTest:!1}));return e.scale.set(3.6,3.6,1),e.renderOrder=10,e}var ji={red:15087942,blue:3108836,green:2076251,yellow:16761370,pink:16736168,purple:9133302,orange:16743196,teal:1357990,black:2500142,gold:13934615},sM={red:16765503,blue:16765503,green:16765503,yellow:15087942,pink:16777215,purple:16765503,orange:3108836,teal:16765503,black:13934615,gold:2500142},of={},ke=(s,t)=>of[s]||(of[s]=t()),Rl=null;function rM(){if(Rl)return Rl;let s=qt(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,10,64,64,62);return e.addColorStop(0,"rgba(18, 22, 38, 0.52)"),e.addColorStop(.6,"rgba(18, 22, 38, 0.24)"),e.addColorStop(1,"rgba(18, 22, 38, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Rl=new Ye({map:te(s,{srgb:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Rl}function oM(s){let t=qt(256),e=t.getContext("2d");e.fillStyle="#222",e.fillRect(0,0,256,256),e.fillStyle=s,e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.fillStyle="#222",e.beginPath(),e.arc(128,128,96,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=16,e.lineCap="round";for(let n=0;n<10;n++){let i=n/10*Math.PI*2;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(i)*100,128+Math.sin(i)*100),e.stroke()}return e.fillStyle="#e8e8e8",e.beginPath(),e.arc(128,128,26,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(128,128,14,0,7),e.fill(),te(t)}function aM(){let s=qt(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#4a4e5e",t.beginPath(),t.arc(128,128,120,0,7),t.fill();for(let e of[84,172])t.fillStyle="#fff",t.beginPath(),t.ellipse(e,104,26,32,0,0,7),t.fill(),t.fillStyle="#1b1420",t.beginPath(),t.ellipse(e+4,110,15,19,0,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(e+9,102,6,0,7),t.fill();t.fillStyle="rgba(255,120,150,0.55)";for(let e of[56,200])t.beginPath(),t.ellipse(e,160,20,12,0,0,7),t.fill();return t.strokeStyle="#1b1420",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.arc(128,150,40,.2*Math.PI,.8*Math.PI),t.stroke(),te(s)}function cM(){let s=qt(256),t=s.getContext("2d");t.fillStyle="#3a3d4a",t.fillRect(0,0,256,256),t.fillStyle="#555a6b",t.beginPath(),t.arc(128,128,118,0,7),t.fill(),t.fillStyle="#c9ccd6";for(let e=0;e<16;e++){let n=e/16*Math.PI*2;t.beginPath(),t.arc(128+Math.cos(n)*100,128+Math.sin(n)*100,6,0,7),t.fill()}return t.fillStyle="#ffd23f",t.beginPath(),t.arc(128,128,30,0,7),t.fill(),te(s)}function lM(s){let t=qt(256),e=t.getContext("2d"),n="#"+new vt(s).getHexString();for(let i=0;i<8;i++)e.fillStyle=i%2?"#ffffff":n,e.fillRect(i*256/8,0,33,256);return te(t)}function Cl(s,t,e,n=.4){let i=ke(`axle${s}_${t}_${n}`,()=>{let o=p=>{let x=new Mt(s,s,n,28),g=x.attributes.uv,m=58;for(let y=0;y<m;y++)g.setXY(y,.5,.5);return x.rotateZ(Math.PI/2),x.translate(p*t,0,0),x},a=o(-1),c=o(1),l=new le;for(let p of["position","normal","uv"]){let x=a.attributes[p],g=c.attributes[p],m=new Float32Array(x.array.length+g.array.length);m.set(x.array,0),m.set(g.array,x.array.length),l.setAttribute(p,new ge(m,x.itemSize))}let u=a.index.array,h=c.index.array,f=a.attributes.position.count,d=new Uint32Array(u.length+h.length);d.set(u,0);for(let p=0;p<h.length;p++)d[u.length+p]=h[p]+f;return l.setIndex(new ge(d,1)),l}),r=new Ot(i,e);return r.userData.noShadow=!0,r}function ta(){return{engine:"red",cars:"blue",chimney:"classic",count:2,face:!0,steam:"white",driver:"white"}}var gs=class{constructor(t=ta()){this.look={...ta(),...t},this.vehicles=[],this.wheels=[],this.rods=[],this.seats=[],this.group=new ut,this.build()}build(){let t=this.look,e=ji[t.engine]??ji.red,n=sM[t.engine]??16765503,i=ji[t.cars]??ji.blue,r=zs({color:e,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18}),o=new Rt({color:n,roughness:.4,metalness:.05}),a=new Rt({color:15909198,roughness:.22,metalness:.9}),c=new Rt({color:2829622,roughness:.55,metalness:.3}),l=new Rt({color:1842466,roughness:.5,metalness:.4}),u=new Rt({color:10133674,roughness:.3,metalness:.9}),h=new Rt({map:oM("#"+new vt(n===2500142?15087942:e).getHexString()),roughness:.4}),f=zs({color:i,roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.18});this.mats={paint:r,carPaint:f};let d=new ut,p=F(kt(3.4,.7,12.6,.2),c);p.position.set(0,1.55,0),d.add(p);let x=F(kt(4.3,.26,9.4,.1),o);x.position.set(0,2.05,.9),d.add(x);let g=F(ke("boiler",()=>new Mt(1.65,1.65,7,32).rotateX(Math.PI/2)),r);g.position.set(0,3.75,1.8),d.add(g);for(let ft of[-.6,1.8,4.2]){let at=F(ke("band",()=>new Mt(1.7,1.7,.22,32).rotateX(Math.PI/2)),a);at.position.set(0,3.75,ft),d.add(at)}let m=F(ke("smokebox",()=>new Mt(1.72,1.72,1.3,32).rotateX(Math.PI/2)),l);m.position.set(0,3.75,5.75),d.add(m);let y=new Ot(ke("front",()=>new _n(1.72,32)),new Rt({map:t.face?aM():cM(),roughness:.5}));y.position.set(0,3.75,6.41),d.add(y);let M=new ut;M.position.set(0,5.2,5.4);let _=2;if(t.chimney==="funnel"){let ft=F(ke("funnel",()=>new Mt(1.15,.5,1.9,20)),l);ft.position.y=.95,M.add(ft);let at=F(ke("frim",()=>new Pe(1.15,.12,8,24).rotateX(Math.PI/2)),a);at.position.y=1.9,M.add(at),_=2}else if(t.chimney==="tall"){let ft=F(ke("tall",()=>new Mt(.5,.6,3,18)),l);ft.position.y=1.5,M.add(ft);let at=F(ke("tcap",()=>new Mt(.75,.55,.4,18)),a);at.position.y=3.1,M.add(at),_=3.3}else{let ft=F(ke("classic",()=>new Mt(.62,.72,1.7,18)),l);ft.position.y=.85,M.add(ft);let at=F(ke("ccap",()=>new Mt(.92,.65,.42,18)),t.chimney==="gold"?a:l);at.position.y=1.85,M.add(at);let nt=F(ke("crim",()=>new Pe(.9,.09,8,24).rotateX(Math.PI/2)),a);if(nt.position.y=2.05,M.add(nt),_=2.1,t.chimney==="star"){let lt=F(hM(),a);lt.position.y=3,lt.userData.spin=!0,M.add(lt),this.star=lt}}d.add(M),this.chimneyTip=new Le,this.chimneyTip.position.set(0,5.2+_,5.4),d.add(this.chimneyTip);let E=F(ke("dome",()=>new $t(.85,20,12,0,Math.PI*2,0,Math.PI/2)),a);E.position.set(0,5.25,2.3),E.scale.set(1,1.1,1.2),d.add(E);let S=F(ke("sand",()=>new $t(.6,16,10,0,Math.PI*2,0,Math.PI/2)),r);S.position.set(0,5.3,.4),d.add(S);let v=F(ke("whistle",()=>new Mt(.16,.22,.9,10)),a);v.position.set(0,5.6,-.9),d.add(v),this.whistleTip=new Le,this.whistleTip.position.set(0,6.2,-.9),d.add(this.whistleTip);let b=F(ke("lamp",()=>new Mt(.42,.42,.6,16).rotateX(Math.PI/2)),a);b.position.set(0,5.55,6),d.add(b);let C=new Ot(ke("lens",()=>new _n(.34,16)),new Rt({color:16774064,emissive:16773280,emissiveIntensity:2.2}));C.position.set(0,5.55,6.31),d.add(C),this.lamp=C;let A=F(kt(4,.7,.45,.1),o);A.position.set(0,1.65,6.45),d.add(A);for(let ft of[-1,1]){let at=F(ke("buffer",()=>new Mt(.22,.22,.5,10).rotateX(Math.PI/2)),c);at.position.set(1.4*ft,1.65,6.85),d.add(at)}let T=F(ke("cow",()=>{let ft=new jn;ft.moveTo(-1.9,0),ft.lineTo(1.9,0),ft.lineTo(1.2,1.1),ft.lineTo(-1.2,1.1),ft.closePath();let at=new hi(ft,{depth:1.3,bevelEnabled:!1});return at.rotateX(-Math.PI/2),at.translate(0,0,0),at}),o);T.position.set(0,.35,7.9),T.rotation.x=-.15,T.scale.set(1,1,1),d.add(T);for(let ft of[-1,1]){let at=F(ke("cyl",()=>new Mt(.55,.55,1.8,16).rotateX(Math.PI/2)),r);at.position.set(1.95*ft,1.75,4.6),d.add(at)}let I=-6,N=-2.2,P=new ut,O=r,z=F(kt(4.1,1.7,N-I,.25),O);z.position.set(0,2.95,(I+N)/2),P.add(z);let H=F(kt(4.1,3.2,.35,.12),O);H.position.set(0,4.6,N),P.add(H);for(let ft of[-1,1]){let at=new Ot(ke("cabwin",()=>new _n(.5,18)),new Rt({color:12576511,roughness:.05,metalness:.3}));at.position.set(1.05*ft,5,N+.19),P.add(at)}for(let ft of[-1.85,1.85])for(let at of[I+.25,N-.2]){let nt=F(ke("post",()=>new Mt(.15,.15,3,8)),o);nt.position.set(ft,5.2,at),P.add(nt)}let rt=F(kt(4.7,.45,N-I+1.2,.2),o);rt.position.set(0,6.8,(I+N)/2),P.add(rt),d.add(P);let V=Ws({fur:bn[t.driver]??bn.white,hat:"engineer",seed:3,size:1});V.position.set(0,2.3,-4),V.userData.rig.mood="drive",d.add(V),this.driver=V;let it=[-.9,2];for(let ft of it){let at=Cl(1.3,1.72,h);at.position.set(0,1.3,ft),d.add(at),this.wheels.push({m:at,r:1.3})}for(let ft of[4.6,-4.6]){let at=Cl(.75,1.7,h,.35);at.position.set(0,.75,ft),d.add(at),this.wheels.push({m:at,r:.75})}for(let ft of[-1,1]){let at=F(ke("rod",()=>new He(.2,.32,3.4)),new Rt({color:14278117,metalness:.9,roughness:.25}));at.position.set(2*ft,1.3,.55),d.add(at),this.rods.push({m:at,phase:ft>0?0:Math.PI/2,cy:1.3,cz:.55})}d.userData.len=14.5,this.loco=d,this.vehicles.push(d),this.group.add(d);let et=new ut,Pt=F(kt(3.2,.6,6.2,.15),c);Pt.position.y=1.4,et.add(Pt);let Vt=F(kt(4,2.2,6,.35),r);Vt.position.y=2.8,et.add(Vt);let Q=F(kt(4.08,.3,6.08,.12),o);Q.position.y=3.3,et.add(Q);let gt=new ut,It=St(16747036,{rough:.5}),Wt=St(4177743,{rough:.6}),xt=ye(9);for(let ft=0;ft<16;ft++){let at=new ut,nt=F(ke("carrot",()=>new Ae(.32,1.5,10).rotateX(Math.PI)),It);at.add(nt);let lt=F(ke("leaf",()=>new Ae(.22,.6,6)),Wt);lt.position.y=1,at.add(lt),at.position.set((xt()-.5)*3,4.1+xt()*.5,(xt()-.5)*4.8),at.rotation.set((xt()-.5)*2.5,xt()*6,(xt()-.5)*2.5),gt.add(at)}et.add(gt);for(let ft of[-1.8,1.8]){let at=Cl(.75,1.7,h,.35);at.position.set(0,.75,ft),et.add(at),this.wheels.push({m:at,r:.75})}et.userData.len=7,this.vehicles.push(et),this.group.add(et);let Bt=new Rt({map:lM(i),roughness:.7});for(let ft=0;ft<t.count;ft++){let at=new ut,nt=F(kt(3.2,.6,9.2,.15),c);nt.position.y=1.4,at.add(nt);let lt=F(kt(4.1,1.7,9,.45),f);lt.position.y=2.55,at.add(lt);let yt=F(kt(4.25,.25,9.15,.12),o);yt.position.y=3.4,at.add(yt);let Nt=F(kt(3.5,.2,8.4,.08),St(8014378,{rough:.8}),{cast:!1});Nt.position.y=3.3,at.add(Nt);for(let Ft of[-1.85,1.85])for(let Jt of[-4.1,4.1]){let ie=F(ke("cpost",()=>new Mt(.12,.12,3.6,8)),St(16777215,{rough:.4}));ie.position.set(Ft,5.1,Jt),at.add(ie)}let dt=F(kt(4.6,.35,9.6,.15),Bt);dt.position.y=7,at.add(dt);for(let Ft=0;Ft<9;Ft++)for(let Jt of[-1,1]){let ie=F(ke("scallop",()=>new $t(.5,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2)),Ft%2?St(16777215,{rough:.7}):f,{cast:!1});ie.position.set(2.28*Jt,6.85,-4.2+Ft*1.05),ie.scale.set(.25,.6,1),at.add(ie)}let ne=[];for(let Ft of[-2.2,2]){let Jt=F(kt(3.4,.5,1,.15),o);Jt.position.set(0,3.55,Ft-.9),at.add(Jt);let ie=new Le;ie.position.set(0,2.85,Ft),at.add(ie),ne.push(ie)}for(let Ft of[-3,3]){let Jt=Cl(.75,1.7,h,.35);Jt.position.set(0,.75,Ft),at.add(Jt),this.wheels.push({m:Jt,r:.75})}at.userData.len=10,this.vehicles.push(at),this.seats.push(...ne),this.group.add(at)}let ve=rM();for(let ft of this.vehicles){let at=new Ot(new nn(5.6,ft.userData.len+1.4).rotateX(-Math.PI/2),ve);at.position.y=.08,at.userData.noShadow=!0,at.userData.noBake=!0,at.renderOrder=1,ft.add(at)}this.group.traverse(ft=>{ft.isMesh&&(ft.castShadow=!ft.userData.noShadow)});let jt=[...this.wheels.map(ft=>ft.m),...this.rods.map(ft=>ft.m),...this.seats,this.chimneyTip,this.whistleTip];for(let ft of this.vehicles)Dn(ft,jt)}offsets(){let t=[],e=0;for(let n of this.vehicles){let i=n.userData.len;t.push(e+i/2),e+=i+.6}return t}animate(t,e,n){for(let r of this.wheels)r.m.rotation.x+=e*t/r.r;let i=this.wheels[0]?this.wheels[0].m.rotation.x:0;for(let r of this.rods)r.m.position.y=r.cy+Math.sin(i+r.phase)*.55,r.m.position.z=r.cz+Math.cos(i+r.phase)*.55;this.star&&(this.star.rotation.y+=t*2)}dispose(){this.group.traverse(t=>{t.isMesh&&t.geometry&&!Object.values(of).includes(t.geometry)&&t.geometry.dispose?.()})}};function hM(){let s=new jn;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,i=e%2?.35:.8;e?s.lineTo(Math.cos(n)*i,Math.sin(n)*i):s.moveTo(Math.cos(n)*i,Math.sin(n)*i)}let t=new hi(s,{depth:.25,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return t.center(),t}function uM(){let s=qt(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="#fff",t.beginPath();for(let n=0;n<8;n++){let i=n/8*Math.PI*2,r=n%2?10:62,o=64+Math.cos(i)*r,a=64+Math.sin(i)*r;n?t.lineTo(o,a):t.moveTo(o,a)}return t.fill(),te(s,{srgb:!1})}function fM(){let s=qt(32),t=s.getContext("2d");return t.fillStyle="#fff",t.fillRect(4,8,24,16),te(s,{srgb:!1})}function dM(){let s=qt(64),t=s.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.moveTo(32,56),t.bezierCurveTo(6,38,2,22,12,13),t.bezierCurveTo(21,5,30,10,32,18),t.bezierCurveTo(34,10,43,5,52,13),t.bezierCurveTo(62,22,58,38,32,56),t.fill(),te(s,{srgb:!1})}var qs=class{constructor(t,{texture:e=Ln(),additive:n=!1,depthWrite:i=!1,nearFade:r=0}={}){this.max=t,this.n=0,this.p=[];let o=new le;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),o.setAttribute("position",new ge(this.pos,3).setUsage(Vo)),o.setAttribute("color",new ge(this.col,4).setUsage(Vo)),o.setAttribute("size",new ge(this.size,1).setUsage(Vo)),this.mat=new Ne({transparent:!0,depthWrite:i,blending:n?Fe:fs,uniforms:{map:{value:e},scale:{value:600},nearFade:{value:r}},vertexShader:`
        attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; uniform float nearFade;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0);
          /* puffs close to the camera thin out, so they never fill the screen */
          if (nearFade > 0.0) vC.a *= smoothstep(nearFade * 0.35, nearFade, -mv.z);
          gl_PointSize = min(size * scale / -mv.z, 420.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        uniform sampler2D map; varying vec4 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`}),this.points=new ci(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t){this.p.length>=this.max&&this.p.shift(),this.p.push({x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,life:t.life||1,age:0,s0:t.s0??1,s1:t.s1??t.s0??1,r:t.r??1,g:t.g??1,b:t.b??1,a:t.a??1,grav:t.grav||0,drag:t.drag??.5,fadeIn:t.fadeIn??.05,hue:t.hue})}update(t,e){this.mat.uniforms.scale.value=e*.9;let n=this.p,i=0;for(let a=0;a<n.length;a++){let c=n[a];if(c.age+=t,c.age>=c.life)continue;let l=Math.exp(-c.drag*t);c.vx*=l,c.vy=c.vy*l-c.grav*t,c.vz*=l,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,n[i++]=c}n.length=i;let r=Math.min(n.length,this.max);for(let a=0;a<r;a++){let c=n[a],l=c.age/c.life;this.pos[a*3]=c.x,this.pos[a*3+1]=c.y,this.pos[a*3+2]=c.z;let u=c.r,h=c.g,f=c.b;if(c.hue!==void 0){let p=pM.setHSL((c.hue+c.age*.4)%1,.9,.62);u=p.r,h=p.g,f=p.b}this.col[a*4]=u,this.col[a*4+1]=h,this.col[a*4+2]=f;let d=Math.min(1,c.age/c.fadeIn);this.col[a*4+3]=c.a*d*(1-l)*(1-l*.3),this.size[a]=c.s0+(c.s1-c.s0)*l}let o=this.points.geometry;o.setDrawRange(0,r),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0,o.attributes.size.needsUpdate=!0}},pM=new vt,Pl=class{constructor(t){this.steam=new qs(420,{nearFade:34}),this.spark=new qs(500,{texture:uM(),additive:!0}),this.confetti=new qs(600,{texture:fM()}),this.glow=new qs(200,{additive:!0}),this.heart=new qs(160,{texture:dM()});for(let e of[this.steam,this.spark,this.confetti,this.glow,this.heart])t.add(e.points)}puff(t,e,n,{vx:i=0,vy:r=6,vz:o=0,big:a=1,color:c=null,hue:l}={}){let u=c||{r:1,g:1,b:1};this.steam.emit({x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vx:i+(Math.random()-.5)*2,vy:r+Math.random()*2,vz:o+(Math.random()-.5)*2,life:2.2+Math.random()*1.2,s0:1.6*a,s1:9*a,r:u.r,g:u.g,b:u.b,a:.6,drag:1.3,grav:-1.2,fadeIn:.12,hue:l})}sparkle(t,e,n,i=18,r={r:1,g:.85,b:.3},o=10){for(let a=0;a<i;a++){let c=Math.random()*Math.PI*2,l=Math.random()*Math.PI-Math.PI/2,u=o*(.4+Math.random()*.8);this.spark.emit({x:t,y:e,z:n,vx:Math.cos(c)*Math.cos(l)*u,vy:Math.sin(l)*u+4,vz:Math.sin(c)*Math.cos(l)*u,life:.7+Math.random()*.6,s0:2.4,s1:.4,r:r.r,g:r.g,b:r.b,a:1,drag:2.2,grav:6})}this.glow.emit({x:t,y:e,z:n,life:.45,s0:4,s1:16,r:r.r,g:r.g,b:r.b,a:.8,drag:0})}confettiBurst(t,e,n,i=80,r=14){let o=[[1,.3,.37],[.25,.55,1],[1,.79,.16],[.25,.81,.43],[.65,.42,1],[1,.48,.76]];for(let a=0;a<i;a++){let c=o[a%o.length],l=Math.random()*Math.PI*2,u=r*(.3+Math.random());this.confetti.emit({x:t,y:e,z:n,vx:Math.cos(l)*u,vy:10+Math.random()*14,vz:Math.sin(l)*u,life:2.2+Math.random()*1.5,s0:.9,s1:.7,r:c[0],g:c[1],b:c[2],a:1,drag:1.4,grav:9,fadeIn:.01})}}hearts(t,e,n,i=12){for(let r=0;r<i;r++){let o=Math.random()<.5;this.heart.emit({x:t+(Math.random()-.5)*3,y:e+Math.random()*2,z:n+(Math.random()-.5)*3,vx:(Math.random()-.5)*3,vy:4+Math.random()*4,vz:(Math.random()-.5)*3,life:1.6+Math.random()*.8,s0:1.4,s1:2.6,r:1,g:o?.45:.25,b:o?.7:.35,a:1,drag:.8,grav:-.5,fadeIn:.05})}}firework(t,e,n){let i=Math.random(),r=new vt().setHSL(i,.9,.6);for(let o=0;o<70;o++){let a=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1),l=28+Math.random()*6;this.spark.emit({x:t,y:e,z:n,vx:Math.sin(c)*Math.cos(a)*l,vy:Math.cos(c)*l,vz:Math.sin(c)*Math.sin(a)*l,life:1.4+Math.random()*.6,s0:4,s1:1,r:r.r,g:r.g,b:r.b,a:1,drag:1.6,grav:5})}this.glow.emit({x:t,y:e,z:n,life:.6,s0:20,s1:70,r:r.r,g:r.g,b:r.b,a:.9,drag:0})}update(t,e){this.steam.update(t,e),this.spark.update(t,e),this.confetti.update(t,e),this.glow.update(t,e),this.heart.update(t,e)}};var On=s=>440*Math.pow(2,(s-69)/12),mM=[0,2,4,5,7,9,11],gM=[0,2,3,5,7,8,10],xM=[0,2,4,7,9],lf=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.voiceOn=!0,this.seq=null,this.chime=0,this.chimeT=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.gain.value=.85;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3.5,this.master.connect(n).connect(e.destination),this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=2400,this.music=e.createGain(),this.music.gain.value=this.musicOn?.22:0,this.music.connect(this.musicFilter).connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?.72:0,this.sfx.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.8);let i=e.createGain();i.gain.value=.24,this.verb.connect(i).connect(this.master);let r=e.sampleRate;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<r;a++)o[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(t){let e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<n;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/n,3.2)}return i}get t(){return this.ctx?this.ctx.currentTime:0}setMusic(t){this.musicOn=t,this.music&&this.music.gain.setTargetAtTime(t?.22:0,this.t,.2)}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?.72:0,this.t,.1)}setVoice(t){this.voiceOn=t,t||uf()}duck(t){this.music&&this.musicOn&&this.music.gain.setTargetAtTime(.22*t,this.t,.18)}env(t,e,n,i,r,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+n),t.gain.setValueAtTime(Math.max(2e-4,i),e+n+r),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r+o)}tone(t,{type:e="sine",t:n=this.t,a:i=.008,peak:r=.22,hold:o=.02,rel:a=.3,out:c=this.sfx,verb:l=.28,detune:u=0,slide:h=0}={}){if(!this.ctx)return;let f=this.ctx,d=f.createOscillator();d.type=e,d.frequency.setValueAtTime(t,n),h&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t*h),n+i+o+a),d.detune.value=u;let p=f.createGain();if(this.env(p,n,i,r,o,a),d.connect(p).connect(c),l){let x=f.createGain();x.gain.value=l,p.connect(x).connect(this.verb)}d.start(n),d.stop(n+i+o+a+.05)}noise({t=this.t,dur:e=.2,peak:n=.2,filter:i="bandpass",freq:r=1e3,q:o=1,freqEnd:a=0,out:c=this.sfx,a:l=.008}={}){if(!this.ctx)return;let u=this.ctx,h=u.createBufferSource();h.buffer=this.noiseBuf;let f=u.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(r,t),a&&f.frequency.exponentialRampToValueAtTime(a,t+e),f.Q.value=o;let d=u.createGain();this.env(d,t,l,n,0,e),h.connect(f).connect(d).connect(c),h.start(t,Math.random()*.5),h.stop(t+e+l+.05)}whistle(t=!1){if(!this.ctx)return;let e=this.ctx,n=t?[[0,.85]]:[[0,.24],[.34,.48]];for(let[i,r]of n){let o=this.t+i,a=e.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(.11,o+.06),a.gain.setValueAtTime(.11,o+r),a.gain.exponentialRampToValueAtTime(1e-4,o+r+.25);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=1550,a.connect(c).connect(this.sfx);let l=e.createGain();l.gain.value=.4,c.connect(l).connect(this.verb);let u=e.createOscillator();u.frequency.value=5;let h=e.createGain();h.gain.value=5,u.connect(h);for(let f of[440,554.37,659.25]){let d=e.createOscillator();d.type="triangle",d.frequency.setValueAtTime(f*.96,o),d.frequency.exponentialRampToValueAtTime(f,o+.07),h.connect(d.detune),d.connect(a),d.start(o),d.stop(o+r+.32)}u.start(o),u.stop(o+r+.32),this.noise({t:o,dur:r*.8,peak:.018,freq:1800,q:1,a:.05})}}chuff(t=1){this.ctx&&this.noise({dur:.14,peak:.025*t,filter:"lowpass",freq:440,freqEnd:200,q:.7})}lane(t){let e=t<0?523.25:587.33;this.tone(e,{type:"sine",peak:.065,rel:.14,verb:.15}),this.tone(e*1.5,{type:"sine",peak:.025,rel:.09,verb:.1,t:this.t+.02})}carrot(){let t=performance.now();t-this.chimeT>1800&&(this.chime=0),this.chimeT=t;let e=[0,2,4,7,9,12,14,16,19,21,24],n=74+e[Math.min(this.chime++,e.length-1)];this.tone(On(n),{type:"sine",peak:.13,rel:.38,verb:.35}),this.tone(On(n+12),{type:"sine",peak:.05,rel:.24,verb:.25,t:this.t+.025})}pop(){this.noise({dur:.05,peak:.16,filter:"bandpass",freq:1400,q:1.2}),this.tone(720,{type:"sine",peak:.12,rel:.11,slide:.45,verb:.2})}bell(){for(let[t,e]of[[0,1174.66],[.28,987.77]]){let n=this.t+t;this.tone(e,{t:n,type:"sine",peak:.12,rel:.9,verb:.45}),this.tone(e*2,{t:n,type:"sine",peak:.04,rel:.5,verb:.35})}}boing(){this.tone(240,{type:"sine",peak:.18,hold:.03,rel:.22,slide:2.1,verb:.2})}hop(){this.tone(360,{type:"sine",peak:.1,rel:.14,slide:1.6,verb:.18})}cheer(){let t=this.t;[72,76,79,84].forEach((e,n)=>this.tone(On(e),{type:"sine",t:t+n*.07,peak:.13,rel:.45,verb:.35}))}click(){this.tone(880,{type:"sine",peak:.07,rel:.05,verb:.08})}move(){this.tone(620,{type:"sine",peak:.055,rel:.055,verb:.08})}moo(){let t=this.t;this.tone(145,{type:"triangle",t,a:.12,peak:.1,hold:.35,rel:.35,slide:.78,verb:.2})}baa(){let t=this.t;this.tone(360,{type:"triangle",t,a:.05,peak:.08,hold:.28,rel:.22,slide:.92,verb:.2})}neigh(){this.tone(620,{type:"triangle",a:.05,peak:.07,hold:.22,rel:.25,slide:.58,verb:.2})}animal(t){({moo:()=>this.moo(),baa:()=>this.baa(),neigh:()=>this.neigh()}[t]||(()=>this.hop()))()}whoosh(){this.noise({dur:.85,peak:.12,filter:"bandpass",freq:280,freqEnd:1800,q:1.1,a:.2}),[60,64,67,72,76,84].forEach((t,e)=>this.tone(On(t),{type:"sine",t:this.t+e*.055,peak:.06,rel:.25,verb:.35}))}satBeeps(){this.ctx&&[880,1174.66,1318.51].forEach((t,e)=>this.tone(t,{t:this.t+e*.11,type:"sine",peak:.065,hold:.03,rel:.35,verb:.5}))}shutter(){this.ctx&&(this.noise({dur:.035,peak:.22,filter:"bandpass",freq:1800,q:1.2}),this.tone(1800,{t:this.t+.02,type:"sine",peak:.06,rel:.06,verb:.1}))}oops(){this.tone(On(62),{type:"sine",peak:.11,rel:.18,slide:.85,verb:.15}),this.tone(On(58),{type:"sine",peak:.1,rel:.28,slide:.82,t:this.t+.14,verb:.15})}fanfare(){let t=this.t,e=[[67,0],[72,.15],[76,.3],[79,.45],[76,.75],[79,.9],[84,1.05]];for(let[n,i]of e)this.tone(On(n),{type:"triangle",t:t+i,peak:.12,hold:.1,rel:.4,verb:.38}),this.tone(On(n+12),{type:"sine",t:t+i,peak:.045,hold:.08,rel:.35,verb:.35});this.tone(On(48),{type:"sine",t:t+1.05,peak:.15,hold:.4,rel:.8,verb:.25})}star(t){this.tone(On(76+t*5),{type:"sine",peak:.15,rel:.6,verb:.4}),this.tone(On(88+t*5),{type:"sine",peak:.06,rel:.5,t:this.t+.035,verb:.4})}firework(){this.noise({dur:.4,peak:.07,filter:"lowpass",freq:520,q:.6}),this.tone(520,{type:"sine",t:this.t+.04,peak:.05,rel:.35,slide:1.5,verb:.45})}play(t){if(this.stopMusic(),!this.ctx)return;let e={key:0,tempo:104,voice:"marimba",minor:!1,pentatonic:!1,...t},n=Math.min(112,Math.max(92,e.tempo*.92)),i=ye(e.key*31+e.tempo),r=e.pentatonic?xM:e.minor?gM:mM,o=60+e.key-(e.key>6?12:0),a=e.minor?[0,5,3,4]:[0,4,5,3],c=60/n/2,l=g=>{let m=r.length,y=Math.floor(g/m);return r[(g%m+m)%m]+y*12},u=[],h=4;for(let g=0;g<16;g++)i()<.32?u.push(null):(h+=Math.round((i()-.5)*2.5),h=Math.max(0,Math.min(9,h)),u.push(h));let f=[1,0,1,0,1,0,1,0],d={step:0,next:this.t+.1,timer:0,s:e},p=(g,m,y,M)=>{let _=On(g),E=this.music;switch(e.voice){case"steel":this.tone(_,{t:m,type:"sine",peak:M,rel:y*2.4,out:E,verb:.45}),this.tone(_*2,{t:m,type:"sine",peak:M*.28,rel:y*1.1,out:E,verb:.25});break;case"koto":this.tone(_,{t:m,type:"triangle",peak:M*.85,rel:y*2.6,out:E,verb:.5,slide:.996}),this.tone(_*2,{t:m,type:"sine",peak:M*.16,rel:y*.8,out:E});break;case"accordion":this.tone(_,{t:m,type:"triangle",peak:M*.72,a:.04,hold:y*.65,rel:.18,out:E,detune:4,verb:.35}),this.tone(_,{t:m,type:"sine",peak:M*.55,a:.04,hold:y*.65,rel:.18,out:E,detune:-4,verb:.3});break;case"guitar":this.tone(_,{t:m,type:"triangle",peak:M*.85,rel:y*3,out:E,verb:.42}),this.tone(_*2,{t:m,type:"sine",peak:M*.14,rel:y*1.2,out:E});break;case"bell":this.tone(_,{t:m,type:"sine",peak:M*.85,rel:y*4,out:E,verb:.65}),this.tone(_*2.76,{t:m,type:"sine",peak:M*.1,rel:y*1.8,out:E,verb:.55});break;case"pluck":this.tone(_,{t:m,type:"triangle",peak:M*.75,rel:y*1.9,out:E,verb:.45}),this.tone(_*2,{t:m,type:"sine",peak:M*.18,rel:y*.9,out:E});break;default:this.tone(_,{t:m,type:"sine",peak:M,rel:y*1.8,out:E,verb:.38}),this.tone(_*4,{t:m,type:"sine",peak:M*.07,rel:y*.25,out:E})}},x=()=>{for(;d.next<this.t+.25;){let g=d.step,m=d.next,y=Math.floor(g/8)%4,M=a[y],_=g%8,E=Math.floor(g/32)%4;if(_===0||_===4){let S=o-24+l(M+(_===4?4:0));this.tone(On(S),{t:m,type:"sine",peak:.22,hold:c*1.1,rel:.22,out:this.music,verb:.08})}if(_===2||_===6)for(let S of[0,2,4]){let v=o-12+l(M+S);this.tone(On(v),{t:m,type:"sine",peak:.032,a:.02,hold:.06,rel:.26,out:this.music,verb:.22})}if(E!==1||_%4===0){let S=(y*8+_)%16,v=u[S];if(v!==null&&f[_]&&!(E===2&&y===3&&_>3)){let b=o+l(v+(E===2?2:0));p(b,m,c*1.4,.12)}}_===0&&this.tone(95,{t:m,type:"sine",peak:.12,rel:.14,slide:.45,out:this.music,verb:0}),d.step++,d.next+=c}};d.timer=setInterval(x,70),x(),this.seq=d}stopMusic(){this.seq&&clearInterval(this.seq.timer),this.seq=null}},Z=new lf,Dl=null,af=null,Ni=null,ea=null,Ll=0,C0=0,cf=new Map;function I0(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim()}function hf(){return af||(af=fetch("voice/index.json").then(s=>s.ok?s.json():{}).catch(()=>({})).then(s=>Dl=s)),af}hf();function L0(s){return cf.has(s)||cf.set(s,fetch(`voice/${s}.mp3`).then(t=>t.arrayBuffer()).then(t=>new Promise((e,n)=>Z.ctx.decodeAudioData(t,e,n))).catch(()=>null)),cf.get(s)}function D0(s){hf().then(()=>{if(Z.ctx)for(let t of s){let e=Dl[I0(t)];e&&L0(e)}})}function uf(){if(Ll++,Ni){try{Ni.stop()}catch{}Ni=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}function _e(s,t={}){if(!Z.voiceOn||!s)return;let e=performance.now();if(t.ambient&&(Ni||e-C0<(t.cooldown||14e3)))return;C0=e;let n=++Ll;if(!Dl){hf().then(()=>{n===Ll&&_e(s,t)});return}let i=Dl[I0(s)];if(i&&Z.ctx){if(Ni){try{Ni.stop()}catch{}Ni=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}L0(i).then(r=>{if(n!==Ll||!Z.voiceOn)return;if(!r)return P0(s,t);let o=Z.ctx;ea||(ea=o.createGain(),ea.gain.value=1,ea.connect(Z.master));let a=o.createBufferSource();a.buffer=r,a.connect(ea),a.start(),Ni=a,Z.duck(.45),a.onended=()=>{Ni===a&&(Ni=null,Z.duck(1))}});return}P0(s,t)}var Il=null;function P0(s,{pitch:t=1.2,rate:e=.95}={}){if(Z.voiceOn)try{if(window.BunnyNative&&window.BunnyNative.speak){window.BunnyNative.speak(s);return}let n=window.speechSynthesis;if(!n)return;if(!Il){let r=n.getVoices();Il=r.find(o=>/en[-_]US/i.test(o.lang)&&/female|samantha|google us/i.test(o.name))||r.find(o=>/^en/i.test(o.lang))||null}n.cancel();let i=new SpeechSynthesisUtterance(s);Il&&(i.voice=Il),i.pitch=t,i.rate=e,n.speak(i)}catch{}}var N0={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",W:"up",S:"down",A:"left",D:"right",Enter:"ok"," ":"ok",NumpadEnter:"ok",z:"ok",Z:"ok",t:"turbo",T:"turbo",x:"turbo",X:"turbo",Shift:"turbo",c:"camera",C:"camera",y:"camera",Y:"camera",Escape:"back",Backspace:"back",BrowserBack:"back",GoBack:"back",p:"back",P:"back"},yM={19:"up",20:"down",21:"left",22:"right",23:"ok",66:"ok",160:"ok",96:"ok",4:"back",97:"back",111:"back",108:"back",99:"turbo",103:"turbo",105:"turbo",90:"turbo",100:"camera",102:"camera",104:"camera",89:"camera",82:"camera",109:"camera",106:"ok",107:"ok",85:"ok",126:"ok",127:"ok"},ff=class{constructor(){this.down=new Set,this.listeners=[],this.lastDevice="touch",this.pads={},window.addEventListener("keydown",t=>{let e=N0[t.key];e&&(t.preventDefault(),this.lastDevice="keys",!t.repeat&&this.press(e))}),window.addEventListener("keyup",t=>{let e=N0[t.key];e&&this.release(e)}),window.nativeKey=(t,e)=>{let n=yM[t];return n?(this.lastDevice="remote",e?this.press(n):this.release(n),!0):!1},window.addEventListener("pointerdown",()=>{this.lastDevice="touch"},{capture:!0,passive:!0})}press(t){if(!this.down.has(t)){this.down.add(t);for(let e of this.listeners)e(t)}}emit(t){this.lastDevice="touch";for(let e of this.listeners)e(t)}release(t){this.down.delete(t)}held(t){return this.down.has(t)}on(t){return this.listeners.push(t),()=>this.listeners=this.listeners.filter(e=>e!==t)}poll(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t){if(!e)continue;let n=this.pads[e.index]||(this.pads[e.index]={}),i=a=>e.buttons[a]&&e.buttons[a].pressed,r=e.axes||[],o={ok:i(0),back:i(1)||i(9),turbo:i(2)||i(5)||i(7),camera:i(3)||i(4)||i(6),up:i(12)||r[1]<-.6,down:i(13)||r[1]>.6,left:i(14)||r[0]<-.6,right:i(15)||r[0]>.6};for(let a in o)o[a]&&!n[a]&&(this.lastDevice="pad",this.press(a)),!o[a]&&n[a]&&this.release(a),n[a]=o[a]}}bind(t,e){let n=r=>{r.preventDefault(),this.lastDevice="touch",this.press(e),t.classList.add("pressed")},i=r=>{r.preventDefault(),this.release(e),t.classList.remove("pressed")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",i)}},kn=new ff;var F0="bunnyExpress.v1",df=[{id:"addison",name:"Addison",mode:"big",fur:"white",bow:!0,blurb:"Big Engineer"},{id:"sophie",name:"Sophie",mode:"little",fur:"cream",bow:!0,blurb:"Little Engineer"},{id:"grownup",name:"Grown-up",mode:"big",fur:"brown",bow:!1,blurb:"Expert Engineer",hard:!0}];function vM(){return{carrots:0,stars:{},best:{},owned:["engine:red","cars:blue","chimney:classic","count:2","face:on","steam:white","driver:white"],look:ta(),postcards:[]}}var Fi;function Nl(){if(Fi)return Fi;try{Fi=JSON.parse(localStorage.getItem(F0))||{}}catch{Fi={}}return Fi.profiles=Fi.profiles||{},Fi.settings={music:!0,sfx:!0,voice:!0,...Fi.settings||{}},Fi}function xi(){try{localStorage.setItem(F0,JSON.stringify(Fi))}catch{}}function xs(s){let t=Nl();t.profiles[s]||(t.profiles[s]=vM());let e=t.profiles[s];return e.look={...ta(),...e.look},e}function ys(){return Nl().settings}function U0(){return Nl().last||null}function O0(s){Nl().last=s,xi()}function pf(s){return Object.values(s.stars).reduce((t,e)=>t+e,0)}var Fl,Ul;function _M(){if(Fl)return Fl;let s=qt(256,128),t=s.getContext("2d");t.fillStyle="#0d2a6b",t.fillRect(0,0,256,128);for(let e=0;e<8;e++)for(let n=0;n<16;n++){let i=30+(n*7+e*13)%5*6;t.fillStyle=`rgb(${i*.4},${i*.9},${i*2.6+40})`,t.fillRect(n*16+1,e*16+1,14,14),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(n*16+2,e*16+2,5,2)}return t.strokeStyle="#c9b067",t.lineWidth=3,t.strokeRect(1,1,254,126),Fl=te(s),Fl}function k0(){if(Ul)return Ul;let s=qt(128,128),t=s.getContext("2d");t.fillStyle="#e0a82a",t.fillRect(0,0,128,128);for(let e=0;e<140;e++){let n=Math.random()*128,i=Math.random()*128,r=3+Math.random()*12;t.fillStyle=Math.random()<.5?"rgba(255,240,170,0.35)":"rgba(120,70,0,0.25)",t.beginPath(),t.moveTo(n,i),t.lineTo(n+r,i+r*.3),t.lineTo(n+r*.2,i+r),t.fill()}return Ul=te(s),Ul}function Ol(s,t){let e=new Rt({map:_M(),roughness:.3,metalness:.5,side:Re,emissive:661568,emissiveIntensity:.6});return F(new He(s,.08,t),e)}function MM(s,t,e){let n=new Rt({map:k0(),roughness:.35,metalness:.75,color:16777215});return F(kt(s,t,e,Math.min(s,t,e)*.12,2),n)}function mf(s=16724804){let t=new ut,e=F(new $t(.16,10,8),new Ye({color:s})),n=new vn(new mn({map:Ln(),color:s,transparent:!0,depthWrite:!1,blending:Fe}));return n.scale.setScalar(1.6),t.add(e,n),t.userData.halo=n,t}function bM(s,t,e=0,n=1){let i=St(16777215,{rough:.3}),r=St(1774896,{rough:.2});for(let a of[-1,1]){let c=F(new $t(.26*n,16,12),i);c.scale.z=.5,c.position.set(a*.42*n,e+.15*n,t);let l=F(new $t(.15*n,12,10),r);l.position.set(a*.42*n,e+.15*n,t+.1*n);let u=F(new $t(.05*n,8,6),i);u.position.set(a*.42*n+.05*n,e+.21*n,t+.22*n),s.add(c,l,u)}let o=F(new Pe(.22*n,.05*n,6,16,Math.PI),r);o.rotation.z=Math.PI,o.position.set(0,e-.18*n,t+.02),s.add(o);for(let a of[-1,1]){let c=F(new $t(.12*n,10,8),St(16748464,{rough:.6}));c.scale.z=.3,c.position.set(a*.7*n,e-.12*n,t),s.add(c)}}function Or(s="camera",t=16736168){let e=new ut,n=new ut;e.add(n);let i=[],r=[],o=St(16052974,{rough:.45,metal:.1}),a=St(12041416,{rough:.35,metal:.6}),c=St(t,{rough:.35}),l=null;if(s==="station"){let u=F(new He(14,.45,.45),a);n.add(u);for(let p of[-1,1]){let x=new ut;x.position.x=p*6.2;for(let m of[-1,1])for(let y of[-.7,.7]){let M=Ol(1.2,5.2);M.position.set(y,0,m*3),x.add(M)}n.add(x),i.push(x);let g=F(new He(.1,1.6,2.6),St(16777215,{rough:.8}));g.position.set(p*3,-1.1,0),n.add(g)}let h=new Mt(.55,.55,1,16),f=[[0,0,0,4.2,"z",o],[0,0,2.6,2.2,"z",c],[0,0,-2.4,2.4,"z",o],[1.3,0,.6,2.2,"x",o],[-1.3,0,-.4,2,"x",o]];for(let[p,x,g,m,y,M]of f){let _=F(h,M);_.scale.y=m,_.position.set(p,x-.8,g),y==="z"?_.rotation.x=Math.PI/2:_.rotation.z=Math.PI/2,n.add(_)}let d=F(new $t(.5,14,10,0,Math.PI*2,0,Math.PI/2),new Rt({color:10477823,emissive:5814527,emissiveIntensity:.6,roughness:.1,metalness:.3}));d.position.set(0,-1.4,0),d.rotation.x=Math.PI,n.add(d);for(let[p,x]of[[-7,16724804],[7,4521847]]){let g=mf(x);g.position.set(p,.3,0),n.add(g),r.push(g)}}else if(s==="telescope"){let u=F(new Mt(.95,.95,4.6,24),St(14278118,{rough:.25,metal:.85}));u.rotation.x=Math.PI/2,n.add(u);let h=F(new Mt(1,1,1.4,24),new Rt({map:k0(),roughness:.35,metalness:.75}));h.rotation.x=Math.PI/2,h.position.z=-2.9,n.add(h);let f=F(new Mt(1,1,.08,24),c);f.geometry.translate(0,0,1),f.position.set(0,0,2.3),f.rotation.x=Math.PI/2-1.1,n.add(f);let d=F(new _n(.88,24),new Ye({color:592664}));d.position.z=2.31,n.add(d);for(let x of[-1,1]){let g=Ol(3.6,1.3);g.position.set(x*2.9,0,-.6),n.add(g),i.push(g);let m=F(new Mt(.05,.05,1.2,6),a);m.rotation.z=Math.PI/2,m.position.set(x*1.2,0,-.6),n.add(m)}let p=mf(16724804);p.position.set(0,1.05,-2),n.add(p),r.push(p)}else{let u=MM(2,2,2);n.add(u);let h=F(kt(2.15,.25,2.15,.08,2),c);h.position.y=1.08,n.add(h);let f=F(kt(1.7,1.5,.12,.1,2),o);if(f.position.set(0,0,1.02),n.add(f),bM(n,1.1,.05,1),s==="camera"){let x=F(new Mt(.55,.65,.9,20),St(2763320,{rough:.4,metal:.5}));x.position.y=-1.4,n.add(x),l=F(new $t(.48,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new Rt({color:7327999,emissive:2789375,emissiveIntensity:.8,roughness:.05,metalness:.4})),l.position.y=-1.82,n.add(l);for(let g of[-1,1]){let m=Ol(3.4,1.6);m.position.set(g*3,.2,0),n.add(m),i.push(m)}}else{let x=Ol(5.6,1.8);x.position.set(-4,.3,0),n.add(x),i.push(x);let g=F(new $t(.8,18,8,0,Math.PI*2,0,1),St(16777215,{rough:.5}));g.material.side=Re,g.position.set(1.3,-.9,0),g.rotation.z=-2.3,n.add(g)}let d=F(new Mt(.04,.04,1.2,6),a);d.position.set(.6,1.7,-.4),n.add(d);let p=mf(16724804);p.position.set(.6,2.35,-.4),n.add(p),r.push(p)}return e.traverse(u=>{u.isMesh&&(u.castShadow=!1)}),e.userData={spin:n,panels:i,blinks:r,lens:l,kind:s,seed:Math.random()*10},Dn(e),e}function kr(s,t){let e=s.userData;e.panels.forEach((n,i)=>{n.rotation.x=Math.sin(t*.4+e.seed+i)*.25}),e.blinks.forEach((n,i)=>{let r=(t+e.seed+i*.5)%1.4<.18;n.visible=r}),e.kind!=="station"&&(e.spin.rotation.z=Math.sin(t*.7+e.seed)*.12),e.lens&&(e.lens.material.emissiveIntensity=.6+Math.sin(t*4)*.3)}var SM=398600.4418,gf=6378.137,EM=.00108263,Ys=Math.PI/180,Qn=[{id:25544,name:"Space Station",emoji:"\u{1F9D1}\u200D\u{1F680}",kind:"station",color:16765503,fact:"Astronauts live inside it!",tle:["1 25544U 98067A   26337.58623248  .00006631  00000+0  12531-3 0  9999","2 25544  51.6308 181.7467 0007407  91.4631 268.7206 15.49700788598014"]},{id:40115,name:"WorldView-3",emoji:"\u{1F4F8}",kind:"camera",color:16736168,fact:"A Vantor camera satellite, like the ones that took the pictures of our train tracks!",tle:["1 40115U 14048A   26337.55169951  .00000545  00000+0  70313-4 0  9991","2 40115  97.8606  49.9398 0001697  84.9169 275.2239 14.84941900667044"]},{id:20580,name:"Hubble Telescope",emoji:"\u{1F52D}",kind:"telescope",color:10147839,fact:"It takes pictures of faraway stars!",tle:["1 20580U 90037B   26337.23081484  .00005512  00000+0  16335-3 0  9998","2 20580  28.4752   3.7080 0001959 218.0980 141.9478 15.32486539814514"]},{id:49260,name:"Landsat 9",emoji:"\u{1F333}",kind:"camera",color:8314986,fact:"It takes pictures of forests and farms!",tle:["1 49260U 21088A   26337.46747871  .00000250  00000+0  65512-4 0  9994","2 49260  98.2109  45.4229 0001073  96.7656 263.3665 14.57104522275655"]},{id:43013,name:"NOAA-20",emoji:"\u26C5",kind:"weather",color:9097471,fact:"It watches clouds, rain and snow!",tle:["1 43013U 17073A   26337.58978000  .00000046  00000+0  42614-4 0  9997","2 43013  98.7373 275.5924 0001696 109.3368 250.7992 14.19552601468507"]},{id:48274,name:"Tiangong Station",emoji:"\u{1F3E0}",kind:"station",color:16747100,fact:"Another space house for astronauts!",tle:["1 48274U 21035A   26336.16761173  .00014622  00000+0  17984-3 0  9994","2 48274  41.4710  21.1219 0008952 336.0403  24.0018 15.59913831319400"]},{id:40697,name:"Sentinel-2A",emoji:"\u{1F5FA}\uFE0F",kind:"camera",color:12618751,fact:"It makes colorful maps of the whole world!",tle:["1 40697U 15028A   26337.58517751  .00000307  00000+0  13369-3 0  9996","2 40697  98.5652  49.9492 0001243  92.5867 267.5458 14.30822347597953"]}];function kl(s,t){let e=+s.slice(18,20),n=parseFloat(s.slice(20,32)),i=e<57?2e3+e:1900+e,r=Date.UTC(i,0,1)+(n-1)*864e5,o=parseFloat(s.slice(33,43));return{epoch:r,i:parseFloat(t.slice(8,16))*Ys,raan:parseFloat(t.slice(17,25))*Ys,e:parseFloat("0."+t.slice(26,33).trim()),argp:parseFloat(t.slice(34,42))*Ys,M:parseFloat(t.slice(43,51))*Ys,n:parseFloat(t.slice(52,63)),ndot2:isFinite(o)?o:0}}function wM(s){return(280.46061837+360.98564736629*(s/864e5+24405875e-1-2451545))%360*Ys}function $s(s,t,e={}){let n=(t-s.epoch)/864e5,i=s.n+2*s.ndot2*n,r=i*2*Math.PI/86400,o=Math.cbrt(SM/(r*r)),a=s.e,c=o*(1-a*a),l=1.5*EM*(gf/c)*(gf/c)*r,u=n*86400,h=s.raan-l*Math.cos(s.i)*u,f=s.argp+.5*l*(5*Math.cos(s.i)**2-1)*u,d=s.n*n+s.ndot2*n*n,p=(s.M+d*2*Math.PI)%(2*Math.PI),x=p;for(let O=0;O<8;O++)x-=(x-a*Math.sin(x)-p)/(1-a*Math.cos(x));let g=2*Math.atan2(Math.sqrt(1+a)*Math.sin(x/2),Math.sqrt(1-a)*Math.cos(x/2)),m=o*(1-a*Math.cos(x)),y=f+g,M=Math.cos(h),_=Math.sin(h),E=Math.cos(s.i),S=Math.sin(s.i),v=Math.cos(y),b=Math.sin(y),C=m*(M*v-_*b*E),A=m*(_*v+M*b*E),T=m*(b*S),I=wM(t),N=C*Math.cos(I)+A*Math.sin(I),P=-C*Math.sin(I)+A*Math.cos(I);return e.lat=Math.atan2(T,Math.hypot(N,P))/Ys,e.lon=Math.atan2(P,N)/Ys,e.alt=m-gf,e.period=1440/i,e}var B0="bunnyExpress.tle";async function H0(){for(let e of Qn)e.el=e.el||kl(e.tle[0],e.tle[1]);let s={};try{s=JSON.parse(localStorage.getItem(B0))||{}}catch{}for(let e of Qn)s[e.id]&&(e.el=kl(s[e.id][0],s[e.id][1]));if(s.at&&Date.now()-s.at<12*36e5)return!0;let t=await Promise.all(Qn.map(async e=>{try{let n=new AbortController;setTimeout(()=>n.abort(),8e3);let i=await fetch(`https://tle.ivanstanojevic.me/api/tle/${e.id}`,{signal:n.signal});if(!i.ok)return!1;let r=await i.json();return!r.line1||!r.line2?!1:(e.el=kl(r.line1,r.line2),s[e.id]=[r.line1,r.line2],!0)}catch{return!1}}));if(t.some(Boolean)){s.at=Date.now();try{localStorage.setItem(B0,JSON.stringify(s))}catch{}}return t.some(Boolean)}for(let s of Qn)s.el=kl(s.tle[0],s.tle[1]);function Bl(s,t,e){if(s>66)return"the North Pole";if(s<-62)return"Antarctica";let n=e?e(s,t):null,i=()=>s>7&&s<18.5&&t>-92.5&&t<-77?"Central America":s>12&&t>-170&&t<-52?"North America":s<=12&&s>-57&&t>-82&&t<-34?"South America":s>35&&t>-25&&t<45?"Europe":s>-36&&s<=37&&t>-18&&t<52?"Africa":s<-10&&s>-45&&t>112&&t<155?"Australia":s>-10&&t>=45?"Asia":null,r=()=>s<-50?"the Southern Ocean":s>18&&s<31&&t>-98&&t<-80?"the Gulf of Mexico":s>9&&s<22&&t>=-90&&t<-60&&!(s<15&&t<-84)?"the Caribbean Sea":s>50&&t>-95&&t<-75?"Hudson Bay":t>-70&&t<20&&s>-50?"the Atlantic Ocean":t>=20&&t<120&&s<25?"the Indian Ocean":s>0&&t>=20&&t<45&&s<45?"the Mediterranean Sea":"the Pacific Ocean";if(n===!0)return r();let o=i();return n===!1?o||"an island":o||r()}var Hl={rocks:{emoji:"\u{1FAA8}",say:"Rocks",hard:!0},log:{emoji:"\u{1FAB5}",say:"A log",hard:!0},hay:{emoji:"\u{1F33E}",say:"Hay bales",hard:!0},cones:{emoji:"\u{1F6A7}",say:"Cones",hard:!0},crates:{emoji:"\u{1F4E6}",say:"Boxes",hard:!0},mud:{emoji:"\u{1F4A6}",say:"Mud",hard:!1}},zl={cow:"\u{1F404}",sheep:"\u{1F411}",turtle:"\u{1F422}",crab:"\u{1F980}",camel:"\u{1F42A}",goat:"\u{1F410}",horse:"\u{1F434}",deer:"\u{1F98C}",tortoise:"\u{1F422}",reindeer:"\u{1F98C}",gator:"\u{1F40A}",flamingo:"\u{1F9A9}"};function TM(s,t){let e=new Ao(s,2),n=e.attributes.position,i=new L,r=[];for(let o=0;o<n.count;o++){i.fromBufferAttribute(n,o);let a=i.clone().normalize(),c=1+.14*Math.sin(a.x*3.1+t)*Math.cos(a.z*2.9+t*1.3)+.08*Math.sin(a.y*4.5+a.x*2.7+t*2.1);i.multiplyScalar(c),i.y<-s*.45&&(i.y=-s*.45+(i.y+s*.45)*.25),n.setXYZ(o,i.x,i.y,i.z);let l=.72+.34*Math.max(0,Math.min(1,(a.y+1)*.5));r.push(l,l*.98,l*.95)}return e.setAttribute("color",new Zt(r,3)),e.computeVertexNormals(),e}var xf=null,yf=null,vf=null,_f=null,Mf=null;function AM(){return xf||(xf=new Rt({map:IM(),roughness:.92})),xf}function RM(){return yf||(yf=new Rt({map:NM(),roughness:.38})),yf}function CM(){return vf||(vf=new Rt({map:FM(),roughness:.72})),vf}function z0(){return _f||(_f=new Rt({map:LM(),roughness:.88})),_f}function PM(){return Mf||(Mf=new Rt({map:DM(),roughness:.65})),Mf}function G0(s,t=1){let e=new ut,n=ye(t*13+5);if(s==="rocks"){let i=Ii(new Rt({color:10262155,roughness:.82,vertexColors:!0}),.22,16774628),r=Ii(new Rt({color:8288883,roughness:.85,vertexColors:!0}),.2,16774628),o=St(6268998,{rough:.85});[[-1,.85,.15,1.15],[.95,.78,-.2,1.05],[.05,1.25,-.05,.92],[-.35,.55,.95,.65],[1.45,.5,.6,.58]].forEach(([l,u,h,f],d)=>{let p=F(TM(f,t+d*3.1),d%2?r:i);p.position.set(l+(n()-.5)*.3,u,h+(n()-.5)*.3),p.rotation.set((n()-.5)*.4,n()*6.28,(n()-.5)*.4),e.add(p)});let c=F(new $t(.55,14,10,0,Math.PI*2,0,Math.PI*.5),o,{cast:!1});c.position.set(.05,1.85,-.05),c.scale.set(1.2,.45,1.1),e.add(c)}else if(s==="log"){let i=F(new Mt(.84,.92,4.7,20),z0());i.rotation.z=Math.PI/2,i.position.y=.86,e.add(i);for(let[c,l]of[[-1,.82],[1,.88]]){let u=F(new _n(l,20),PM(),{cast:!1});u.rotation.y=c>0?Math.PI/2:-Math.PI/2,u.position.set(c*2.36,.86,0),e.add(u)}let r=F(new Mt(.11,.16,.9,10),z0());r.position.set(.9,1.75,.15),r.rotation.z=-.35,e.add(r);for(let[c,l,u,h]of[[1.15,2.15,.15,.46],[.7,2.05,.25,.36]]){let f=F(new $t(h,12,10),St(4966479,{rough:.6}));f.scale.set(1.2,.65,.9),f.position.set(c,l,u),e.add(f)}let o=F(new Mt(.12,.15,.42,10),St(16774367,{rough:.7}),{cast:!1});o.position.set(-.95,1.82,.2);let a=F(new $t(.32,14,10,0,Math.PI*2,0,Math.PI*.55),St(15747144,{rough:.35}),{cast:!1});a.position.set(-.95,2,.2),e.add(o,a)}else if(s==="hay"){let i=St(10908722,{rough:.85});for(let[r,o]of[[-1.18,.9],[1.18,.9],[0,2.48]]){let a=F(new Mt(.98,.98,1.65,22),AM());a.rotation.x=Math.PI/2,a.position.set(r,o,0),e.add(a);for(let c of[-.45,.45]){let l=F(new Pe(.99,.045,6,22),i,{cast:!1});l.position.set(r,o,c),e.add(l)}}}else if(s==="cones"){let i=St(16739098,{rough:.32}),r=St(16777215,{rough:.28});for(let a=0;a<3;a++){let c=(a-1)*1.6,l=F(new Mt(.12,.56,1.85,18),i);l.position.set(c,.98,0);let u=F(new Mt(.28,.39,.36,18),r);u.position.set(c,1.05,0);let h=F(kt(1.22,.18,1.22,.06,2),i);h.position.set(c,.09,0),e.add(l,u,h)}let o=F(kt(4.45,.44,.18,.06,2),RM());o.position.set(0,1.52,.45),e.add(o)}else if(s==="crates")for(let[i,r,o,a]of[[-1.1,.82,0,1.62],[1.02,.76,.18,1.52],[-.08,2.34,.05,1.42]]){let c=F(kt(a,a,a,.12,2),CM());c.position.set(i,r,o),c.rotation.y=(n()-.5)*.35,e.add(c)}else if(s==="mud"){let i=new Rt({color:7030825,roughness:.12,metalness:.08}),r=new Rt({color:5387804,roughness:.75}),o=F(new _n(2.65,28),i,{cast:!1,receive:!0});o.rotation.x=-Math.PI/2,o.scale.set(1,1.32,1),o.position.y=.33;let a=F(new qi(2.45,2.95,28),r,{cast:!1,receive:!0});a.rotation.x=-Math.PI/2,a.scale.set(1,1.32,1),a.position.y=.31,e.add(o,a);for(let c=0;c<4;c++){let l=F(new $t(.32+n()*.2,12,8),i,{cast:!1});l.scale.y=.32,l.position.set((n()-.5)*3,.36,(n()-.5)*3.4),e.add(l)}}return Dn(e),e}function IM(){let s=qt(256,256),t=s.getContext("2d"),e=ye(41);t.fillStyle="#e7c157",t.fillRect(0,0,256,256);for(let n=0;n<650;n++){t.strokeStyle=["#c9962d","#f7de88","#d9a93d","#fae8a4"][Math.floor(e()*4)],t.lineWidth=1.5+e()*2,t.beginPath();let i=e()*256,r=e()*256;t.moveTo(i,r),t.lineTo(i+18+e()*22,r+(e()-.5)*8),t.stroke()}return te(s)}function LM(){let s=qt(256,256),t=s.getContext("2d"),e=ye(73);t.fillStyle="#7e5230",t.fillRect(0,0,256,256);for(let n=0;n<180;n++)t.fillStyle=e()<.5?"rgba(65,36,16,0.35)":"rgba(155,110,68,0.28)",t.fillRect(e()*256,0,3+e()*9,256);for(let n=0;n<90;n++){t.strokeStyle="rgba(48,25,10,0.4)",t.lineWidth=2;let i=e()*256,r=e()*256;t.beginPath(),t.moveTo(i,r),t.lineTo(i+(e()-.5)*8,r+25+e()*40),t.stroke()}return te(s,{repeat:!0})}function DM(){let s=qt(256,256),t=s.getContext("2d");t.fillStyle="#edd09c",t.fillRect(0,0,256,256);for(let e=115;e>10;e-=14)t.strokeStyle="rgba(145,98,50,0.45)",t.lineWidth=3,t.beginPath(),t.arc(128,128,e,0,Math.PI*2),t.stroke();return te(s)}function NM(){let s=qt(256,32),t=s.getContext("2d");for(let e=0;e<10;e++)t.fillStyle=e%2?"#ffffff":"#ff4040",t.beginPath(),t.moveTo(e*32,0),t.lineTo(e*32+32,0),t.lineTo(e*32+16,32),t.lineTo(e*32-16,32),t.fill();return te(s)}function FM(){let s=qt(256,256),t=s.getContext("2d");t.fillStyle="#d49a58",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)t.fillStyle=e%2?"#cf914d":"#dba362",t.fillRect(18,18+e*55,220,53),t.strokeStyle="#9c662e",t.lineWidth=3,t.strokeRect(18,18+e*55,220,53);t.strokeStyle="#b47838",t.lineWidth=22,t.beginPath(),t.moveTo(24,24),t.lineTo(232,232),t.stroke(),t.strokeStyle="#a0682f",t.lineWidth=24,t.strokeRect(12,12,232,232),t.fillStyle="#ffd25a";for(let e of[18,238])for(let n of[18,238])t.beginPath(),t.arc(e,n,6,0,7),t.fill();return te(s)}function V0(){let s=new ut,t=St(16185074,{rough:.35}),e=St(16731486,{rough:.35}),n=St(2764090,{rough:.5,metal:.4}),i=St(13059631,{rough:.6,metal:.3}),r=F(new Mt(22,24,3,28),St(12170926,{rough:.9}),{receive:!0});r.position.y=1.5,s.add(r);let o=new ut;o.position.set(13,3,0);for(let[y,M]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]]){let _=F(new He(.6,66,.6),i);_.position.set(y,33,M),o.add(_)}for(let y=4;y<66;y+=5)for(let[M,_,E,S]of[[5.6,.4,0,-2.5],[5.6,.4,0,2.5],[.4,5.6,-2.5,0],[.4,5.6,2.5,0]]){let v=F(new He(M,.4,_),i);v.position.set(E,y,S),o.add(v)}for(let y of[20,40,55]){let M=F(new He(8,.8,1.6),i);M.position.set(-6,y,0),o.add(M)}let a=F(new Ae(.4,6,8),i);a.position.y=69,o.add(a),s.add(o);let c=new ut;c.position.y=3;let l=F(new Mt(3.4,3.4,44,28),t);l.position.y=26,c.add(l);for(let y of[12,36]){let M=F(new Mt(3.45,3.45,2,28),n);M.position.y=y,c.add(M)}let u=F(new Ae(3.4,11,28),e);u.position.y=53.5,c.add(u);for(let y=0;y<4;y++){let M=y/4*Math.PI*2+Math.PI/4,_=F(kt(.6,9,4.5,.15,2),e);_.position.set(Math.cos(M)*4.2,7,Math.sin(M)*4.2),_.rotation.y=-M,c.add(_);let E=F(new Mt(1.2,1.2,22,16),t);E.position.set(Math.cos(M+Math.PI/4)*4.6,13,Math.sin(M+Math.PI/4)*4.6),c.add(E);let S=F(new Ae(1.2,3.5,16),t);S.position.set(Math.cos(M+Math.PI/4)*4.6,25.7,Math.sin(M+Math.PI/4)*4.6),c.add(S)}let h=F(new _n(1.5,24),new Rt({color:10477823,emissive:3842303,emissiveIntensity:.6,roughness:.1}));h.position.set(0,44,3.45),c.add(h);let f=F(new nn(4,2.6),new Rt({map:UM(),roughness:.6,side:Re}));f.position.set(0,28,3.42),c.add(f);let d=new ut,p=new Ye({color:16765803,transparent:!0,opacity:.9,blending:Fe,depthWrite:!1}),x=new Ot(new Ae(3,16,16),p);x.rotation.x=Math.PI,x.position.y=-8;let g=new Ot(new Ae(1.8,10,16),new Ye({color:16777215,transparent:!0,opacity:.95,blending:Fe,depthWrite:!1}));g.rotation.x=Math.PI,g.position.y=-5,d.add(x,g),d.visible=!1,c.add(d);let m=new Ns(16756832,0,400,1.2);return m.position.y=-6,c.add(m),s.add(c),s.userData={rocket:c,flame:d,light:m,tower:o},Dn(s,[c,d]),s}function UM(){let s=qt(128,80),t=s.getContext("2d");for(let e=0;e<7;e++)t.fillStyle=e%2?"#ffffff":"#d8303f",t.fillRect(0,e*80/7,128,80/7+1);return t.fillStyle="#28408f",t.fillRect(0,0,56,44),te(s)}var $=s=>document.getElementById(s);function yi(s){document.querySelectorAll(".screen").forEach(t=>{t.id===s?t.classList.add("on"):(!(s==="pause"||s==="results")||t.id!=="hud")&&t.classList.remove("on")})}function Ji(s){$(s).classList.remove("on")}var Gl=class{constructor(){this.items=[],this.i=0,this.active=!1,this.custom=null,kn.on(t=>{if(this.active&&!(this.custom&&this.custom(t)===!0))if(t==="ok"){let e=this.items[this.i];e&&(Z.click(),e.click())}else t==="back"?this.onBack&&this.onBack():["up","down","left","right"].includes(t)&&this.move(t)})}set(t,e=0,{custom:n=null,onBack:i=null}={}){this.items=t.filter(Boolean),this.custom=n,this.onBack=i,this.active=!0,this.focus(Oe(e,0,this.items.length-1))}off(){this.active=!1,this.items.forEach(t=>t.classList.remove("focus"))}focus(t){this.items.forEach(n=>n.classList.remove("focus")),this.i=t;let e=this.items[t];e&&kn.lastDevice!=="touch"&&e.classList.add("focus"),e&&e.scrollIntoView&&e.closest(".shop")&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}move(t){let e=this.items[this.i];if(!e)return;let n=e.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2,o=-1,a=1e9;this.items.forEach((c,l)=>{if(l===this.i)return;let u=c.getBoundingClientRect(),h=u.left+u.width/2,f=u.top+u.height/2,d=h-i,p=f-r;if(!(t==="left"?d<-4:t==="right"?d>4:t==="up"?p<-4:p>4))return;let g=Math.abs(t==="left"||t==="right"?d:p),m=Math.abs(t==="left"||t==="right"?p:d),y=g+m*2.2;y<a&&(a=y,o=l)}),o>=0&&(Z.move(),kn.lastDevice=kn.lastDevice==="touch"?"keys":kn.lastDevice,this.focus(o))}},Vl=class{constructor(){this.toastT=0;for(let[i,r]of[["btnUp","up"],["btnDown","down"],["btnToot","ok"],["btnTurbo","turbo"],["btnCam","camera"],["btnPause","back"],["jl","left"],["jr","right"]])kn.bind($(i),r);this.sc=$("scout").getContext("2d");let t=null,e=0,n=$("hud");window.addEventListener("pointerdown",i=>{!n.classList.contains("on")||i.target.closest("button,.lever,.jarrow,.panel")||(t=i.clientX,e=i.clientY)}),window.addEventListener("pointerup",i=>{if(t===null)return;let r=i.clientX-t,o=i.clientY-e;t=null,Math.abs(r)>30&&Math.abs(r)>Math.abs(o)&&kn.emit(r<0?"left":"right")})}startLevel(t){this.g=t,document.body.classList.toggle("little",t.little);let e=$("goal");e.innerHTML="";for(let n=0;n<t.goal;n++)e.appendChild(document.createElement("i"));this.setCarrots(0,0),this.setThrottle(t.little?1:2),this.turbo(!1),this.lastPrompt=null,this.setHearts(t.hearts,t.maxHearts),$("hearts").style.display=t.little?"none":"",this.setLane(t.lane),$("btnToot").innerHTML=t.little?"\u{1F430}<span>JUMP!</span>":"\u{1F4EF}<span>TOOT!</span>",this.buildScout(t),$("nextStop").classList.remove("on"),t.mission&&this.mission(t.mission)}trip(t,e){let n=$("trip");if(!n)return;if(t==null){this.tripOn&&n.classList.remove("on"),this.tripOn=!1;return}this.tripOn||n.classList.add("on"),this.tripOn=!0,e!==this.tripIcon&&(this.tripIcon=e,$("tripPlace").textContent=e);let i=Math.round(t*1e3)/10;i!==this.tripPct&&(this.tripPct=i,$("tripFill").style.width=i+"%",$("tripLoco").style.left=`calc(${(i/100).toFixed(3)} * (100% - var(--u) * 5) + var(--u) * 2)`,n.classList.toggle("close",t>.8))}mission(t){let e=$("nextStop");if(!t){e.classList.remove("on");return}let n={turtle:"\u{1F422}",giraffe:"\u{1F992}"}[t.kind]||"\u{1F430}",i=t.type==="baby"?"\u{1F37C}"+n:n.repeat(Math.min(4,t.members.length)),r=c=>c.place.name.replace(/^the /,""),o=c=>`<span class="dot" style="background:${Gs(c.color)}">${t.type==="space"&&c===t.dest?"\u{1F680}":c.place.icon}</span>`,a;t.done?a='<span class="mk">\u2B50</span><span class="mt">Mission complete!</span>':t.boarded<t.members.length?a=`<span class="mk">${t.type==="rescue"?"\u{1F198}":""}${i}</span><span class="mt">Pick up at</span>${o(t.from)}<span class="ar">\u279C</span>${o(t.dest)}`:a=`<span class="mk">${i}</span><span class="mt">Going to</span>${o(t.dest)}<b>${t.type==="space"?"Space!":r(t.dest)}</b>`,e.innerHTML=a,e.classList.add("on"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}delivered(t,e,n){let i=$("goal").children[t-1];i&&(i.className="got",i.textContent={turtle:"\u{1F422}",giraffe:"\u{1F992}"}[n]||"\u{1F430}")}setCarrots(t,e){if($("carrotN").textContent=t,e){let n=$("carrotPlus");n.textContent=(e>0?"+":"")+e,n.className="",n.offsetWidth,n.className="show"+(e<0?" minus":"")}}setThrottle(t){document.querySelectorAll("#notches div").forEach(e=>e.classList.toggle("on",+e.dataset.n===t))}setHearts(t,e,n){let i=$("hearts"),r="";for(let o=0;o<e;o++)r+=`<span class="${o<t?"on":"off"}${n&&o===t-1?" pop":""}">${o<t?"\u2764\uFE0F":"\u{1F90D}"}</span>`;i.innerHTML=r,i.classList.remove("hurt"),i.offsetWidth,n||i.classList.add("hurt")}setLane(t){[...$("lanes").children].forEach((n,i)=>n.classList.toggle("on",i===t))}countdown(t){let e=$("countdown");e.textContent=t,e.className="countdown",e.offsetWidth,e.className="countdown on"}scoutSnap(){this.snapT=.35}turbo(t){$("speedlines").classList.toggle("on",t)}toast(t,e=""){let n=$("toast");n.textContent=`${e} ${t}`,n.classList.add("on"),this.toastT=2.4}combo(t){let e=$("combo");e.textContent=`x${t}`,e.className="combo",e.offsetWidth,e.className="combo on"+(t>=10?" party":t>=6?" hot":"")}hint(t){this.hintKind=t}prompt(t){if(t===this.lastPrompt)return;this.lastPrompt=t;let e=$("prompt"),n=document.body.classList.contains("tv"),i=document.body.classList.contains("touch"),r={station:["\u2B05\uFE0F","Left track for the station!"],left:["\u2B05\uFE0F","Go LEFT!"],right:["\u27A1\uFE0F","Go RIGHT!"],toot:["\u{1F4EF}","TOOT!"],jump:["\u2B06\uFE0F",n?"Press OK to JUMP!":"Tap JUMP!"],steer:["\u2194\uFE0F",n?"Press \u25C0 \u25B6 to change tracks!":i?"Swipe or tap \u2B05 \u27A1 to change tracks!":"Use \u25C0 \u25B6 keys to change tracks!"],go:["\u{1F7E2}",n?"Press OK to GO!":"Here we go!"],cheese:["\u{1F4F8}","Say cheese! TOOT!"]};if(!t){e.classList.remove("on");return}let[o,a]=r[t];this.g&&this.g.little&&(a={toot:"Press the horn!",go:"Here we go!",station:"Station!",jump:n?"Press OK to JUMP!":"Tap JUMP!",left:"Go left!",right:"Go right!",steer:"Left and right!",cheese:"Say cheese!"}[t]),i&&t==="toot"&&(a="Tap TOOT!"),i&&t==="cheese"&&!(this.g&&this.g.little)&&(a="Say cheese! Tap TOOT!"),e.innerHTML=`<span class="ic">${o}</span><span class="tx">${a}</span>`,e.className=`prompt on k-${t}`}scoutVisible(){return!document.body.classList.contains("tv")&&!document.body.classList.contains("touch")}buildScout(t){if(!this.scoutVisible()){this.scout=null;return}let e=t.world,n=e.inner,i=t.main,r=2,o=16,a=2,c=o*2*r,l=Math.ceil(i.L/a),u=document.createElement("canvas");u.width=c,u.height=l;let h=u.getContext("2d"),f=null;try{f=e.innerCanvas.getContext("2d").getImageData(0,0,e.innerCanvas.width,e.innerCanvas.height)}catch{}let d=h.createImageData(c,l),p={},x=e.innerCanvas.width,g=e.innerCanvas.height;for(let m=0;m<l;m++){i.at(m*a,p);for(let y=0;y<c;y++){let M=o-(y+.5)/r,_=p.x+p.tz*M,E=p.z-p.tx*M,S=90,v=130,b=80;if(f){let A=Math.floor((_-n.minX)/n.size*x),T=Math.floor((E-n.minZ)/n.size*g);if(A>=0&&T>=0&&A<x&&T<g){let I=(T*x+A)*4;S=f.data[I],v=f.data[I+1],b=f.data[I+2]}}let C=((l-1-m)*c+y)*4;d.data[C]=S,d.data[C+1]=v,d.data[C+2]=b,d.data[C+3]=255}}h.putImageData(d,0,0);for(let m of[0,1,2]){let y=(o-(1-m)*cn)*r;h.fillStyle="rgba(120,90,60,0.85)",h.fillRect(y-4,0,8,l),h.fillStyle="rgba(230,230,240,0.95)",h.fillRect(y-3,0,1,l),h.fillRect(y+2,0,1,l)}this.scout={strip:u,rows:l,STEP:a,PXM:r,HALF:o,w:c}}drawScout(t){if(!this.scoutVisible())return;let e=this.sc,n=e.canvas.width,i=e.canvas.height,r=this.scout;if(!r)return;let o=320,a=30,c=o+a,l=i/c,u=n/r.w,h=t.cur.s-a;e.save(),e.fillStyle="#123",e.fillRect(0,0,n,i);let f=t.main.L,d=(T,I,N)=>{let P=r.rows-(T+I)/r.STEP;e.drawImage(r.strip,0,Math.max(0,P),r.w,I/r.STEP,0,N,n,I*l)},p=(h%f+f)%f,x=c,g=i;for(;x>0;){let T=Math.min(x,f-p);g-=T*l,d(p,T,g),x-=T,p=0}let m=T=>i-((T-h)%f+f)%f*l,y=T=>(r.HALF-T)*r.PXM*u;e.fillStyle="#ff9a1f";let M=t.carrotField,_=t.locoFwd.x,E=t.locoFwd.z;for(let T of M.items){if(!T.on)continue;let I=T.x-t.locoPos.x,N=T.z-t.locoPos.z,P=I*_+N*E;if(P<-20||P>o)continue;let O=I*E-N*_;Math.abs(O)>12||(e.beginPath(),e.arc(y(O+t.latCur),i-(P+a+7-t.offsets[0])*l,2.6,0,7),e.fill())}e.textAlign="center",e.textBaseline="middle";for(let T of t.stations){if(t.aheadMain(T.stopS)>o)continue;let N=m(T.stopS),P=t.hasBusiness(T);e.fillStyle=Gs(T.color),e.globalAlpha=P?.9:.5,e.fillRect(0,N-14,y(cn)-10,28),e.globalAlpha=1,e.font="20px sans-serif",e.fillText("\u{1F689}",14,N)}let S=t.t;for(let T of t.rows){let I=t.aheadMain(T.s);if(!(I>o||!T.seen))for(let N of T.items){if(N.state!=="on")continue;let P=y(N.lat),O=m(T.s);N.lane===t.lane&&I<200&&!T.passed&&(e.fillStyle=`rgba(255,60,80,${.45+Math.sin(S*10)*.25})`,e.beginPath(),e.arc(P,O,17,0,7),e.fill()),e.font="22px sans-serif",e.fillText(N.animal?zl[N.kind]||"\u2757":Hl[N.kind].emoji,P,O)}}let v=i-a*l,b=y(t.latCur);e.fillStyle="#ff3d8f",e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(b,v-14),e.lineTo(b-9,v+8),e.lineTo(b+9,v+8),e.closePath(),e.fill(),e.stroke();let C=S*.33%1*i,A=e.createLinearGradient(0,C-30,0,C);A.addColorStop(0,"rgba(120,230,255,0)"),A.addColorStop(1,"rgba(120,230,255,0.35)"),e.fillStyle=A,e.fillRect(0,C-30,n,30),this.snapT>0&&(e.fillStyle=`rgba(255,255,255,${this.snapT*1.6})`,e.fillRect(0,0,n,i)),e.restore()}update(t,e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&$("toast").classList.remove("on"));let n=$("powerArc");n.style.strokeDashoffset=String(119.4*(1-t.power)),$("powerRing").classList.toggle("ready",t.power>=1),$("btnTurbo").classList.toggle("ready",t.power>=1&&t.turboT<=0);let i=null;t.state==="play"&&(t.cheesePrompt?i="cheese":t.jumpPrompt?i="jump":t.dodgePrompt?i=t.dodgePrompt:t.stopPrompt?i=t.stopPrompt:t.tootPrompt?i="toot":this.hintKind==="steer"||this.hintKind==="jump"?i=this.hintKind:t.dwell&&t.dwell.phase==="ready"&&!t.little&&(i="go")),this.prompt(i),$("btnToot").classList.toggle("call",i==="toot"||i==="cheese"||i==="jump"),$("jl").classList.toggle("call",i==="left"||i==="station"),$("jr").classList.toggle("call",i==="right"),$("junction").classList.toggle("on",!t.little&&(t.state==="play"||t.state==="intro")),this.snapT>0&&(this.snapT-=e),this.scout&&(this.mmT=(this.mmT||0)-e,this.mmT<=0&&(this.mmT=1/15,this.drawScout(t)))}};var W0="bunnyExpress.photos",OM=30;function X0(){try{return JSON.parse(localStorage.getItem(W0))||[]}catch{return[]}}var kM=16e5;function Xl(s){let t=()=>{let n=X0();n.unshift(s),n=n.slice(0,OM);let i=0,r=0;for(let o of n){if(i+=(o.data?o.data.length:0)+200,i>kM)break;r++}n=n.slice(0,Math.max(1,r));for(let o=0;o<4&&n.length;o++)try{localStorage.setItem(W0,JSON.stringify(n));return}catch{n=n.slice(0,Math.floor(n.length/2))}},e=window.requestIdleCallback||(n=>setTimeout(n,1));return setTimeout(()=>e(t,{timeout:4e3}),1500),!0}var Wl=class{constructor(t){this.app=t}open(t,e){this.app.mode="album",yi("album");let n=$("albumGrid"),i=X0().filter(a=>a.who===t.id);$("albumCount").textContent=i.length?`${i.length} photo${i.length>1?"s":""} from space`:"",n.innerHTML="",i.length||(n.innerHTML='<div class="album-empty"><div>\u{1F680}</div>No space photos yet!<br><small>Take a family to the bubble rocket on a Space Mission to snap pictures from space!</small></div>');let r=i.map((a,c)=>{let l=document.createElement("button");l.className="snap",l.style.setProperty("--tilt",`${c*37%9-4}deg`);let u=new Date(a.at);return l.innerHTML=`<img src="${a.data}" alt=""><span>${a.flag||""} ${a.name||""}<small>${a.icon||"\u{1F6F0}\uFE0F"} ${a.sat||""} \xB7 ${u.toLocaleDateString()}</small></span>`,l.onclick=()=>{let h=!l.classList.contains("big");n.querySelectorAll(".snap.big").forEach(f=>f.classList.remove("big")),l.classList.toggle("big",h),Z.pop(),h&&_e(`${t.name}'s train in ${a.name}, from space!`)},n.appendChild(l),l}),o=()=>{Ji("album"),e()};$("albumBack").onclick=o,this.app.nav.set([...r,$("albumBack")],0,{onBack:()=>{let a=n.querySelector(".snap.big");a?a.classList.remove("big"):o()}}),Z.whoosh()}};var na=16,BM=170,q0=Qn.filter(s=>s.kind==="camera"),ql=class{constructor(t){this.g=t;let e=t.scene;this.pick=q0[(t.level.loop.seed||0)%q0.length],this.obj=Or("camera",this.pick.color),this.obj.scale.setScalar(5),this.obj.visible=!1,e.add(this.obj),this.phase="idle",this.t=0,this.next=1/0,this.center=new L,this.from=new L,this.to=new L,this.taken=0,this.beamMat=new Ne({uniforms:{uT:{value:0},uOp:{value:0},uCol:{value:new vt(12578815)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform vec3 uCol; varying vec2 vUv;
        void main(){
          float a = uOp * (0.10 + 0.32 * pow(1.0 - vUv.y, 1.5)) * (0.7 + 0.3 * sin(vUv.y * 40.0 + uT * 7.0));
          a *= 0.6 + 0.4 * sin(vUv.x * 6.2832 * 6.0 - uT * 2.0) * 0.5 + 0.2;
          gl_FragColor = vec4(uCol, a);
        }`,transparent:!0,depthWrite:!1,side:Re,blending:Fe,fog:!1});let n=new Mt(1.4,na,1,40,1,!0);if(n.translate(0,-.5,0),this.beam=new Ot(n,this.beamMat),this.beam.visible=!1,this.beam.frustumCulled=!1,e.add(this.beam),this.spotMat=new Ne({uniforms:{uT:{value:0},uOp:{value:0},uIn:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uT; uniform float uOp; uniform float uIn; varying vec2 vUv;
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
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),this.spot=new Ot(new nn(2*na+4,2*na+4).rotateX(-Math.PI/2),this.spotMat),this.spot.visible=!1,this.spot.renderOrder=2,e.add(this.spot),this.skySats=[],t.world.T.night)for(let i=0;i<4;i++){let r=new vn(new mn({map:Ln(),color:16774877,transparent:!0,depthWrite:!1,fog:!1,blending:Fe}));r.scale.setScalar(55),e.add(r);let o=new L(Math.random()-.5,Math.random()*.3,Math.random()-.5).normalize(),a=new L().randomDirection().cross(o).normalize();this.skySats.push({sp:r,axis:o,start:a,speed:.025+Math.random()*.03,ph:Math.random()*6.28})}this.introSaid=!1}get open(){return this.phase==="open"}update(t){let e=this.g;this.t+=t,this.beamMat.uniforms.uT.value=this.t,this.spotMat.uniforms.uT.value=this.t,kr(this.obj,this.t);for(let n of this.skySats){let i=n.ph+this.t*n.speed,r=n.start.clone().applyAxisAngle(n.axis,i);n.sp.visible=r.y>.05,n.sp.position.copy(e.locoPos).addScaledVector(r,5e3)}if(e.state==="intro"){let n=e.locoPos,i=e.locoFwd,r=new L(i.z,0,-i.x);this.obj.visible=!0,this.obj.scale.setScalar(6),this.obj.position.copy(n).addScaledVector(i,-48).addScaledVector(r,26),this.obj.position.y+=1150+Math.sin(this.t)*3,this.obj.rotation.set(-1.1,Math.atan2(i.x,i.z),0),this.introSaid||(this.introSaid=!0,e.hud.toast("Zooming down from space!","\u{1F6F0}\uFE0F"),Z.satBeeps());return}if(this.introSaid===!0&&(this.introSaid="done",this.obj.visible=!1,this.obj.scale.setScalar(5),this.obj.rotation.set(0,0,0)),e.state!=="play"){e.cheesePrompt=!1;return}if(this.phase==="idle"){e.dwell||(this.next-=t),this.next<=0&&!e.dwell&&!e.cur.branch&&e.v>1&&this.begin();return}if(this.phase==="coming"){let n=mi(Oe(this.t0/4.5,0,1));this.t0+=t,this.obj.position.lerpVectors(this.from,this.to,n),this.obj.position.y+=Math.sin(n*Math.PI)*120,this.face(),this.t0>4.5&&(this.phase="open",this.t0=0,this.inT=0,this.wasIn=!1,Z.satBeeps(),this.beam.visible=this.spot.visible=!0);return}if(this.phase==="open"){this.t0+=t;let n=Oe(this.t0/.8,0,1);this.beamMat.uniforms.uOp.value=n,this.spotMat.uniforms.uOp.value=n,this.obj.position.copy(this.to),this.obj.position.y+=Math.sin(this.t*1.3)*2,this.face(),this.placeBeam();let i=this.center,r=Math.hypot(e.midPos.x-i.x,e.midPos.z-i.z),o=Math.hypot(e.locoPos.x-i.x,e.locoPos.z-i.z),a=r<na+3||o<na-2;this.spotMat.uniforms.uIn.value=a?1:0,e.cheesePrompt=a,a?(this.wasIn=!0,this.inT+=t,e.little&&this.inT>.9&&this.snap()):this.wasIn?this.miss("Whoops, we zoomed past the light! It will come back soon."):this.t0>(e.little?70:50)&&this.miss("The satellite had to go. It will come back soon!");return}if(this.phase==="leaving"){this.t0+=t;let n=mi(Oe(this.t0/4,0,1)),i=Oe(1-this.t0/.6,0,1);this.beamMat.uniforms.uOp.value=i,this.spotMat.uniforms.uOp.value=i,i<=0&&(this.beam.visible=this.spot.visible=!1),this.obj.position.lerpVectors(this.to,this.away,n),this.face(),this.t0>4&&(this.obj.visible=!1,this.phase="idle")}}begin(){let t=this.g,e=t.main,n=t.cur.s+(t.little?150:200);for(let a=0;a<4;a++){let c=!1;for(let l of t.stations)Math.abs(e.wrap(l.stopS-n+e.L/2)-e.L/2)<55&&(n+=70,c=!0);for(let l of t.rows||[])Math.abs(e.wrap(l.s-n+e.L/2)-e.L/2)<50&&(n+=60,c=!0);if(!c)break}n=e.wrap(n),this.s=n;let i=e.at(n);this.center.set(i.x,i.y,i.z),this.to.set(i.x,i.y+BM,i.z);let r=Math.random()*Math.PI*2;this.from.set(i.x+Math.cos(r)*1100,i.y+520,i.z+Math.sin(r)*1100),this.away=new L(i.x-Math.cos(r)*1300,i.y+700,i.z-Math.sin(r)*1300),this.obj.position.copy(this.from),this.obj.visible=!0,this.phase="coming",this.t0=0;let o=this.pick.name==="WorldView-3"?"World View 3":this.pick.name;t.hud.toast(`${this.pick.name} is coming to take our picture!`,"\u{1F6F0}\uFE0F"),_e(t.little?"A satellite is coming! Drive into the light!":`${o} is coming to take our picture! Drive into the light and toot!`),Z.satBeeps()}face(){let t=this.g.cam.position,e=this.obj.position;this.obj.rotation.set(0,Math.atan2(t.x-e.x,t.z-e.z),0)}placeBeam(){let t=this.obj.position,e=this.center,n=t.y-1.8*5-(e.y+.3);this.beam.position.set(e.x,t.y-1.8*5,e.z),this.beam.scale.set(1,n,1),this.spot.position.set(e.x,e.y+.45,e.z)}miss(t){let e=this.g;e.cheesePrompt=!1,e.hud.toast(t,"\u{1F6F0}\uFE0F"),e.little||_e(t),Z.oops(),this.leave(e.little?18:24)}leave(t){this.phase="leaving",this.t0=0,this.next=t}toot(){return this.phase!=="open"||!this.g.cheesePrompt?!1:(this.snap(),!0)}snap(){let t=this.g;t.cheesePrompt=!1;let e=this.capture();Z.shutter(),$("flash").classList.remove("on"),$("flash").offsetWidth,$("flash").classList.add("on"),this.taken++,t.addCarrots(10,"Say cheese!"),t.fx.confettiBurst(t.midPos.x,t.midPos.y+4,t.midPos.z,60,12),t.fx.sparkle(t.midPos.x,t.midPos.y+6,t.midPos.z,40,{r:.7,g:.95,b:1},16);for(let n of t.riders)n.obj&&n.obj.userData.rig&&(n.obj.userData.rig.mood="cheer");if(setTimeout(()=>{Z.cheer(),_e(t.little?"Click! Say cheese!":"Click! A picture from space! Great job!")},350),e){let n=t.level;$("polImg").src=e.big,$("polImg").style.display="";let i=$("polaroid").querySelector("canvas");i&&i.remove(),$("polText").innerHTML=`\u{1F4F8} ${n.flag} ${n.name}<small>taken by \u{1F6F0}\uFE0F ${this.pick.name}</small>`;let r=$("polaroid");r.classList.remove("in"),r.offsetWidth,r.classList.add("in"),Xl({who:t.prof.id,level:n.id,name:n.name,flag:n.flag,sat:this.pick.name,data:e.small,at:Date.now()})}this.leave(t.little?40:60)}capture(){let t=this.g,e=t.app.renderer,n=e.domElement,i=n.width,r=n.height,o=t.midPos,a=new Ve(30,i/r,20,4e3);a.position.set(o.x,o.y+150,o.z),a.up.copy(t.locoFwd),a.lookAt(o.x,o.y,o.z);let c=[this.beam,this.spot,this.obj],l=c.map(d=>d.visible);c.forEach(d=>{d.visible=!1});let u=t.scene.fog,h=u&&u.density;u&&(u.density=h*.2);let f=null;try{e.render(t.scene,a);let d=Math.min(i,r)*.86,p=qt(560),x=p.getContext("2d");x.drawImage(n,(i-d)/2,(r-d)/2,d,d,0,0,560,560),HM(x,560,t,this.pick);let g=qt(320);g.getContext("2d").drawImage(p,0,0,320,320),f={big:p.toDataURL("image/jpeg",.88),small:g.toDataURL("image/jpeg",.8)}}catch{f=null}return u&&(u.density=h),c.forEach((d,p)=>{d.visible=l[p]}),f}dispose(){for(let t of[this.obj,this.beam,this.spot,...this.skySats.map(e=>e.sp)])t.parent&&t.parent.remove(t);this.g.cheesePrompt=!1}};function HM(s,t,e,n){let i=e.level,r=i.lat-e.midPos.z/111320,o=i.lon+e.midPos.x/(111320*Math.cos(i.lat*Math.PI/180));s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let a=18,c=46;for(let[f,d,p,x]of[[a,a,1,1],[t-a,a,-1,1],[a,t-a,1,-1],[t-a,t-a,-1,-1]])s.beginPath(),s.moveTo(f,d+x*c),s.lineTo(f,d),s.lineTo(f+p*c,d),s.stroke();let l=s.createLinearGradient(0,t-90,0,t);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=l,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.textBaseline="alphabetic",s.fillText(`\u{1F6F0}\uFE0F ${n.name}`,30,t-46),s.font="500 17px Fredoka, sans-serif";let u=r>=0?"N":"S",h=o>=0?"E":"W";s.fillText(`${Math.abs(r).toFixed(4)}\xB0${u}  ${Math.abs(o).toFixed(4)}\xB0${h}`,30,t-24),s.textAlign="right",s.fillText(new Date().toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),t-30,t-24),s.textAlign="left",s.fillStyle="#ff3b5c",s.beginPath(),s.arc(t-40,40,8,0,7),s.fill()}var $0=["bunny","turtle","giraffe"],Yl={bunny:"\u{1F430}",turtle:"\u{1F422}",giraffe:"\u{1F992}"},zM=380,bf=new L(30,0,-3),vs=new L,ti=new L,GM={},Z0=["All aboard! Next stop, the rocket!","Rocket launch! Five! Four! Three! Two! One! Blast off!","We are in space! Put our friends in the circle and press the button!","We are in space! Press the button to take a picture!","Look! Our friends are waving at us!","Look! There is our train!","Click! Got it!","Whoops! Let's go around again!","Time to go home! Here comes the parachute!","Welcome home, space explorers! Mission complete!",...$0.map(s=>`Space mission! The ${s} family wants to go to space!`)],$l=class{constructor(t){this.g=t,this.active=!1,this.pose=null,this.focus=new L,this.el=$("space");let e=(n,i)=>{let r=$(n);r&&(r.onpointerdown=o=>{o.preventDefault(),t.onAction(i)})};e("spSnap","ok"),e("spL","left"),e("spR","right")}prepare(t){let e=t.dest;e.rocket||(e.rocket=YM(),e.rocket.position.copy(bf),e.group.add(e.rocket)),t.rocket=e.rocket;let n=t.rocket.userData;n.ship.position.y=0,n.ship.rotation.set(0,0,0),n.ship.visible=!0,n.flame.visible=!1,n.chute.visible=!1,t.rocket.visible=!0}seatFor(t,e){let n=e.rocket.userData,i=e.members.length,r=e.members.indexOf(t),o=new Le,a=r/i*Math.PI*2+.6;return o.position.set(Math.cos(a)*.85,n.seatY,Math.sin(a)*.85),o.rotation.y=Math.PI/2-a+Math.PI,n.ship.add(o),t.spaceScale=(t.kind==="giraffe"?.36:.5)*(t.size||1),o}launch(t,e){let n=this.g;this.active=!0,this.m=t,this.st=e,this.phase="count",this.t=0,this.shown=0,this.snaps=0,this.camFrom={pos:n.camPos.clone(),look:n.camLook.clone()},this.pose={pos:n.camPos.clone(),look:n.camLook.clone(),up:new L(0,1,0),fov:n.fov||56},_e("Rocket launch! Five! Four! Three! Two! One! Blast off!"),n.hud.toast("Rocket launch!","\u{1F680}"),document.body.classList.add("inspace");for(let i of t.members)i.obj.userData.rig&&(i.obj.userData.rig.mood="wave");this.targets=[],setTimeout(()=>{this.active&&this.phase!=="orbit"&&this.buildTargets()},400)}buildTargets(){let t=this.g,e=this.m,n=this.st,i=t.main,r=$0.filter(l=>l!==e.kind);this.targets=[];let o=(l,u,h)=>{let f=i.wrap(n.stopS+l),d=this.frame(f,u,new L);this.targets.push(Y0(t,d,h,this.dirAt(f,new L),3+this.targets.length*7)),this.targets[this.targets.length-1].s=l,this.targets[this.targets.length-1].lat=u};o(470,46,r[0]),o(250,-46,r[1]);let a=Y0(t,t.midPos.clone(),"train",this.dirAt(n.stopS,new L));a.s=0,a.lat=0,this.targets.push(a);let c=t.app.renderer;for(let l of this.targets){l.group.traverse(u=>{let h=u.material;h&&h.map&&c.initTexture&&c.initTexture(h.map)});try{c.compileAsync&&c.compileAsync(l.group,t.cam,t.scene).catch(()=>{})}catch{}}}rocketWorld(t){return this.m.rocket.userData.ship.getWorldPosition(t)}update(t){if(!this.active)return;let e=this.g;this.t+=t;let n=this.m,i=n.rocket.userData;for(let o of n.members)Di(o.obj,t);let r=this.pose;if(this.phase==="count"){let o=5-Math.floor(this.t*.95);o!==this.shown&&o>=1&&(this.shown=o,e.hud.countdown(String(o)),Z.tone(660,{type:"square",peak:.08,rel:.15}));let a=this.rocketWorld(vs),c=mi(Oe(this.t/2,0,1));ti.copy(a).y+=7,r.look.lerpVectors(this.camFrom.look,ti,c),ti.copy(this.camFrom.pos).sub(a).setY(0).normalize().multiplyScalar(42).add(a),ti.y=a.y+16,r.pos.lerpVectors(this.camFrom.pos,ti,c),this.t>5.3&&(this.phase="launch",this.t=0,this.vy=0,i.flame.visible=!0,e.hud.countdown("BLAST OFF! \u{1F680}"),Z.whoosh(),Z.firework(),e.shake=.7,this.launchCam=r.pos.clone());return}if(this.phase==="launch"){this.vy+=t*(8+this.t*14),i.ship.position.y+=this.vy*t,i.ship.rotation.y+=t*.8,i.flame.scale.set(1+Math.sin(e.t*40)*.15,1+Math.sin(e.t*33)*.25+Math.min(1.2,this.t*.4),1);let o=this.rocketWorld(vs);this.puffT=(this.puffT||0)-t,this.puffT<=0&&this.t<2.2&&(this.puffT=.07,e.fx.puff(o.x+(Math.random()-.5)*3,o.y-2,o.z+(Math.random()-.5)*3,{vy:-2,vx:(Math.random()-.5)*14,vz:(Math.random()-.5)*14,big:1.6})),Math.random()<.5&&e.fx.sparkle(o.x,o.y-3,o.z,2,{r:1,g:.75,b:.3},4),r.look.copy(o).y+=4,r.pos.copy(this.launchCam),r.pos.y+=Math.max(0,o.y-this.launchCam.y-10)*.75,this.t>4.2&&this.toSpace();return}if(this.phase==="orbit")return this.updateOrbit(t);if(this.phase==="down"){let o=Oe(this.t/7,0,1),a=an(140,0,1-Math.pow(1-o,1.6));i.ship.position.y=a,i.ship.rotation.z=Math.sin(this.t*1.6)*.08*(1-o),i.chute.rotation.y+=t*.4;let c=this.rocketWorld(vs);r.look.copy(c).y+=8,ti.copy(this.landCam),r.pos.lerp(ti,1-Math.exp(-3*t)),o>=1&&(this.phase="out",this.t=0,i.chute.visible=!1,Z.boing(),e.fx.confettiBurst(c.x,c.y+6,c.z,120,14),e.fx.sparkle(c.x,c.y+4,c.z,40),this.hopOut());return}if(this.phase==="out"){let o=this.rocketWorld(vs);ti.copy(o),ti.y+=4,r.look.lerp(ti,1-Math.exp(-2*t)),this.t>1.2&&this.outDone&&this.end()}}toSpace(){let t=this.g,e=this.m;this.flash(),e.rocket.userData.ship.visible=!1,e.rocket.userData.flame.visible=!1,this.phase="orbit",this.t=0,(!this.targets||!this.targets.length)&&this.buildTargets();for(let i of this.targets)t.scene.add(i.group);this.ti=0,this.ds=640,this.lat=0,this.latWant=0,this.inT=0,this.saidLook=-1,this.introT=0;let n=t.scene.fog;n&&(this.fogWas=n.density,n.density*=.3),this.el.classList.add("on"),this.el.classList.toggle("little",t.little),this.renderChecklist(),Z.satBeeps(),_e(t.little?"We are in space! Press the button to take a picture!":"We are in space! Put our friends in the circle and press the button!"),$("spFaces").textContent=e.members.map(i=>Yl[i.kind]||"\u{1F430}").join("")}frame(t,e,n){let i=this.g.main.at(t,GM),r=this.dirAt(t,ti),o=vs.set(-r.z,0,r.x);return n.set(i.x,0,i.z).addScaledVector(o,e),n.y=this.g.world.groundAt(n.x,n.z),n}dirAt(t,e){let n=this.g.main.at(t,{});return e.set(-n.tx,0,-n.tz).normalize()}updateOrbit(t){let e=this.g,n=this.pose,i=this.targets[this.ti];for(let p of this.targets)VM(p,e.t,t);let r=i?Math.abs(this.ds-i.s):999,o=r<70?e.little?9:16:34;this.introT+=t,this.introT>2.2&&(this.ds-=o*t),e.little&&i&&(this.latWant=i.lat!==void 0?i.lat:i.latP),this.lat=gn(this.lat,this.latWant,4,t);let a=e.main.wrap(this.st.stopS+this.ds),c=this.frame(a,this.lat,this.focus),l=this.dirAt(a,ti),u=an(1300,zM,mi(Oe(this.introT/2.2,0,1)));if(vs.copy(c).addScaledVector(l,-u*.28),vs.y+=u,n.pos.lerp(vs,this.introT<.1?1:1-Math.exp(-5*t)),n.look.lerp(c,this.introT<.1?1:1-Math.exp(-6*t)),n.up.set(0,1,0),n.fov=42,!i)return;let h=Math.hypot(i.pos.x-c.x,i.pos.z-c.z),f=e.little?46:30,d=h<f;this.inside=d,this.el.classList.toggle("lock",d),this.saidLook!==this.ti&&r<190&&(this.saidLook=this.ti,_e(i.kind==="train"?"Look! There is our train!":"Look! Our friends are waving at us!")),d?(this.inT+=t,e.little&&this.inT>1.6&&this.snap()):this.inT=0,this.ds<i.s-80&&(_e("Whoops! Let's go around again!"),this.flash(),this.ds=i.s+230,this.introT=2.2)}onAction(t){this.phase==="orbit"&&(t==="ok"?this.inside?this.snap():(Z.shutter(),this.flash(),this.g.hud.toast("Put them in the circle!","\u{1F3AF}")):(t==="left"||t==="right")&&!this.g.little&&(this.latWant=Oe(this.latWant+(t==="left"?-22:22),-90,90),Z.move()))}snap(){let t=this.g,e=this.targets[this.ti];if(!e||e.snapped)return;e.snapped=!0,this.inside=!1,this.el.classList.remove("lock"),Z.shutter(),this.flash();let n=this.capture(e);this.snaps++,t.addCarrots(8,"Click!");for(let i of e.members)i.userData.rig&&(i.userData.rig.mood="cheer");if(e.ring.material.color.set(6160266),e.sprite.material.opacity=.5,setTimeout(()=>{Z.cheer(),_e("Click! Got it!")},300),n){let i=t.level,r=e.kind==="train"?"Our train":`The ${e.kind} family`,o=$("polImg"),a=o.parentNode.querySelector("canvas");a&&a.remove(),n.big.className="polCv",o.style.display="none",o.after(n.big),$("polText").innerHTML=`\u{1F4F8} ${r}<small>taken from space by the ${Yl[this.m.kind]} ${this.m.kind} family</small>`;let c=$("polaroid");c.classList.remove("in"),c.offsetWidth,c.classList.add("in");let l={who:t.prof.id,level:i.id,name:`${r} \xB7 ${i.name}`,flag:i.flag,sat:`${this.m.kind} family's rocket`,icon:"\u{1F680}",at:Date.now()};setTimeout(()=>{let u=qt(320);u.getContext("2d").drawImage(n.big,0,0,320,320),u.toBlob(h=>{if(!h)return;let f=new FileReader;f.onload=()=>{l.data=f.result,Xl(l)},f.readAsDataURL(h)},"image/jpeg",.8)},900)}this.ti++,this.renderChecklist(),this.ti>=this.targets.length&&setTimeout(()=>this.goHome(),3200)}renderChecklist(){$("spList").innerHTML=this.targets.map((t,e)=>`<span class="${t.snapped?"got":e===this.ti?"now":""}">${t.kind==="train"?"\u{1F682}":Yl[t.kind]}</span>`).join("")}goHome(){if(this.phase!=="orbit")return;let t=this.g,e=this.m;this.flash(),this.el.classList.remove("on","lock");for(let r of this.targets)r.group.parent&&r.group.parent.remove(r.group);this.targets=[],t.scene.fog&&this.fogWas&&(t.scene.fog.density=this.fogWas);let n=e.rocket.userData;n.ship.visible=!0,n.ship.rotation.set(0,0,0),n.ship.position.y=140,n.chute.visible=!0,n.flame.visible=!1,this.phase="down",this.t=0;let i=e.rocket.getWorldPosition(new L);this.landCam=this.camFrom.pos.clone().sub(i).setY(0).normalize().multiplyScalar(46).add(i),this.landCam.y=i.y+14,this.pose.pos.copy(this.landCam),this.pose.pos.y+=60,this.pose.look.copy(i).y+=140,this.pose.fov=56,_e("Time to go home! Here comes the parachute!")}hopOut(){let t=this.g,e=this.m,n=e.members.length;e.members.forEach((i,r)=>{setTimeout(()=>{let o=new Le;o.position.set(bf.x-6+r%2*1.6,1.3,bf.z-4-r*2.4),o.rotation.y=-Math.PI/2,this.st.group.add(o),Z.boing(),t.tween(i.obj,o,.55,4,()=>{i.obj.scale.setScalar(i.size||1),i.obj.userData.rig.mood="cheer",i.state="arrived",--n===0?(e.arrived=e.members.length,t.missionDone(e,i),this.outDone=!0,setTimeout(()=>e.members.forEach(a=>{a.leaveT=0}),2600)):(t.addCarrots(2),Z.hop())})},r*380)})}end(){this.active=!1,this.pose=null,this.phase="idle",document.body.classList.remove("inspace")}flash(){let t=$("flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}capture(t){let e=this.g,n=e.app.renderer,i=n.domElement,r=i.width,o=i.height,a=new Ve(38,r/o,1,3e3),c=t.pos,l=t.dir,u=t.kind==="train"?46:21;a.position.copy(c).addScaledVector(l,-u),a.position.y+=u*(t.kind==="train"?.8:.75),a.lookAt(c.x,c.y+(t.kind==="train"?2:3),c.z);let h=[t.ring,t.sprite];h.forEach(x=>{x.visible=!1});let f=e.scene.fog,d=f&&f.density;f&&(f.density=d*.2);let p=null;try{n.render(e.scene,a);let x=Math.min(r,o)*.92,g=qt(560),m=g.getContext("2d");m.drawImage(i,(r-x)/2,(o-x)/2,x,x,0,0,560,560),qM(m,560,e,t,this.m.kind),p={big:g}}catch{p=null}return f&&(f.density=d),h.forEach(x=>{x.visible=!0}),p}dispose(){if(this.targets)for(let t of this.targets)t.group.parent&&t.group.parent.remove(t.group);this.active&&this.g.scene.fog&&this.fogWas&&(this.g.scene.fog.density=this.fogWas),this.el.classList.remove("on","lock"),document.body.classList.remove("inspace"),this.active=!1}};function Y0(s,t,e,n,i=1){let r=new ut;r.position.copy(t);let o=[];if(e!=="train"){let l=F(new Mt(8,8,.25,40),new Rt({map:WM(),roughness:.9}),{cast:!1,receive:!0});l.position.y=.15,r.add(l);let u=["mom","dad","kid","baby"],h=[1.6,1.75,1,.85];u.forEach((f,d)=>{let p=Xs(e,f,400+i*5+d,h[d]);p.position.set((d-1.5)*3.4,.3,d>=2?1.6:0),p.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),p.userData.rig&&(p.userData.rig.mood="wave"),r.add(p),o.push(p)}),r.rotation.y=Math.atan2(-n.x,-n.z)}let a=new Ot(new qi(e==="train"?26:15,e==="train"?30:18.5,48).rotateX(-Math.PI/2),new Ye({color:16769357,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}));a.position.y=1,a.renderOrder=3,r.add(a);let c=new vn(new mn({map:XM(e==="train"?"\u{1F682}":Yl[e]),depthWrite:!1,fog:!1}));return c.scale.setScalar(26),c.position.y=30,r.add(c),{group:r,members:o,ring:a,sprite:c,kind:e,pos:t.clone(),dir:n.clone(),latP:0}}function VM(s,t,e){for(let i of s.members)Di(i,e);let n=1+Math.sin(t*4)*.06;s.ring.scale.set(n,1,n),s.ring.material.opacity=.55+Math.sin(t*5)*.3,s.sprite.position.y=30+Math.sin(t*2.5)*3}function WM(){let s=qt(64),t=s.getContext("2d"),e=["#ff5f7e","#ffffff"];for(let n=0;n<8;n++)for(let i=0;i<8;i++)t.fillStyle=e[(n+i)%2],t.fillRect(n*8,i*8,8,8);return te(s)}function XM(s){let t=qt(128),e=t.getContext("2d");return e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.lineWidth=6,e.strokeStyle="#ffd23f",e.stroke(),e.font="80px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,64,70),te(t)}function qM(s,t,e,n,i){let r=e.level;s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=4;let o=18,a=46;for(let[l,u,h,f]of[[o,o,1,1],[t-o,o,-1,1],[o,t-o,1,-1],[t-o,t-o,-1,-1]])s.beginPath(),s.moveTo(l,u+f*a),s.lineTo(l,u),s.lineTo(l+h*a,u),s.stroke();let c=s.createLinearGradient(0,t-90,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.55)"),s.fillStyle=c,s.fillRect(0,t-90,t,90),s.fillStyle="#fff",s.font="600 22px Fredoka, sans-serif",s.fillText("\u{1F680} Hello from space!",30,t-46),s.font="500 17px Fredoka, sans-serif",s.fillText(`${r.flag||""} ${r.name} \xB7 by the ${i} family`,30,t-22),s.font="30px sans-serif",s.fillText("\u2B50",t-62,58)}function YM(){let s=new ut,t=new ut,e=St(16514038,{rough:.3}),n=St(16731486,{rough:.32}),i=St(4164863,{rough:.35}),r=St(2764090,{rough:.5,metal:.3}),o=F(new Mt(5.2,5.6,.7,32),St(13223615,{rough:.9}),{receive:!0});o.position.y=.35,s.add(o);let a=F(new Pe(4.4,.18,6,40).rotateX(Math.PI/2),St(16765503,{rough:.6}),{cast:!1});a.position.y=.72,s.add(a);let c=[];for(let T=0;T<=14;T++){let I=T/14*7.2,N=1.35+Math.sin(T/14*Math.PI*.95+.15)*1;c.push(new ct(N,I))}let l=F(new Ls(c,28),e);l.position.y=1.6,t.add(l);for(let[T,I]of[[3.2,n],[5.6,i]]){let N=F(new Pe(2.33,.22,8,32).rotateX(Math.PI/2),I);N.position.y=T+1.6,t.add(N)}let u=F(new Mt(1,1.4,1.2,20),r);u.position.y=1.2,t.add(u);for(let T=0;T<3;T++){let I=T/3*Math.PI*2,N=F(new He(.4,3.4,2),n);N.position.set(Math.cos(I)*2.2,2.2,Math.sin(I)*2.2),N.rotation.y=-I,N.rotation.z=0,t.add(N);let P=F(new $t(.45,12,8),n);P.position.set(Math.cos(I)*2.6,.7,Math.sin(I)*2.6),t.add(P)}let h=8.8,f=F(new Mt(1.9,1.9,.3,28),i);f.position.y=h-.15,t.add(f);let d=new Ot(new $t(2.05,32,18,0,Math.PI*2,0,Math.PI*.62),new Rt({color:12577279,transparent:!0,opacity:.28,roughness:.05,metalness:.1,depthWrite:!1}));d.position.y=h-.6,d.scale.y=1.25,d.renderOrder=2,t.add(d);let p=F(new Pe(1.98,.2,8,32).rotateX(Math.PI/2),n);p.position.y=h-.1,t.add(p);let x=F(new Mt(.06,.06,1.4,6),r);x.position.y=h+2.7,t.add(x);let g=F(new $t(.28,12,8),St(16765503,{emissive:16757504}));g.position.y=h+3.45,t.add(g);let m=new ut,y=new Ot(new Ae(1.2,6,16),new Ye({color:16757575,transparent:!0,opacity:.9,blending:Fe,depthWrite:!1}));y.rotation.x=Math.PI,y.position.y=-3;let M=new Ot(new Ae(.7,3.6,16),new Ye({color:16777215,transparent:!0,opacity:.95,blending:Fe,depthWrite:!1}));M.rotation.x=Math.PI,M.position.y=-1.8,m.add(y,M),m.position.y=.6,m.visible=!1,t.add(m);let _=new ut,E=qt(256,64),S=E.getContext("2d"),v=["#ff4d5e","#ffffff","#ffd23f","#ffffff","#3f8cff","#ffffff"];for(let T=0;T<12;T++)S.fillStyle=v[T%v.length],S.fillRect(T*256/12,0,256/12+1,64);let b=new Ot(new $t(6,24,10,0,Math.PI*2,0,Math.PI/2.4),new Rt({map:te(E),side:Re,roughness:.7}));b.position.y=16,b.scale.y=.75,_.add(b);let C=new Zn({color:4473924}),A=[];for(let T=0;T<8;T++){let I=T/8*Math.PI*2;A.push(new L(Math.cos(I)*1.5,h+3.3,Math.sin(I)*1.5),new L(Math.cos(I)*5.3,18.2,Math.sin(I)*5.3))}return _.add(new Ps(new le().setFromPoints(A),C)),_.visible=!1,t.add(_),s.add(t),s.traverse(T=>{T.isMesh&&T!==d&&(T.castShadow=!0)}),s.userData={ship:t,flame:m,chute:_,seatY:h},s}var K0={"Space Station":"the Space Station","WorldView-3":"Vantor's WorldView 3 satellite","Hubble Telescope":"the Hubble Telescope","Landsat 9":"Landsat 9","NOAA-20":"the NOAA weather satellite","Tiangong Station":"the Tiangong space station","Sentinel-2A":"Sentinel 2"},Q0=Object.values(K0).map(s=>`Look up! ${s[0].toUpperCase()+s.slice(1)} is flying over us! Toot to wave hello!`),$M=["the North Pole","Antarctica","Central America","North America","South America","Europe","Africa","Australia","Asia","an island","the Southern Ocean","the Gulf of Mexico","the Caribbean Sea","Hudson Bay","the Atlantic Ocean","the Indian Ocean","the Mediterranean Sea","the Pacific Ocean"],ZM=s=>`Right now it is really over ${s}!`,tm=$M.map(ZM),Zl=["The astronauts wave back! Hello!","Hello up there! The satellite saw you wave!"],jM=["Space Station","WorldView-3","Tiangong Station","Hubble Telescope","Landsat 9","Sentinel-2A","NOAA-20"],j0=16,JM=new L,J0=34;function KM(s){let t=K0[s.name]||s.name;return`Look up! ${t[0].toUpperCase()+t.slice(1)} is flying over us! Toot to wave hello!`}var jl=class{constructor(t){this.g=t,this.list=jM.map(e=>Qn.find(n=>n.name===e)).filter(Boolean),this.k=0,this.next=t.little?180:165,this.cur=null,this.from=new L,this.to=new L}info(t){let e=$s(t.el,Date.now()),n=2*Math.PI*(6378+e.alt)/(e.period/60);return{lat:e.lat,lon:e.lon,alt:e.alt,kmh:n,place:Bl(e.lat,e.lon,null)}}start(){let t=this.g,e=this.list[this.k++%this.list.length],n=Or(e.kind,e.color);n.scale.setScalar(e.kind==="station"?11:13),t.scene.add(n),n.traverse(o=>{o.isMesh&&(o.material=o.material.clone(),o.material.fog=!1)});let i=new vn(new mn({map:Ln(),color:e.color,transparent:!0,depthWrite:!1,blending:Fe,opacity:.35}));i.scale.setScalar(3),n.add(i),n.position.copy(t.locoPos).addScaledVector(t.locoFwd,260),n.position.y+=J0,this.cur={S:e,obj:n,t:0,waved:!1,info:this.info(e)};let r=$("skyCard");r&&(r.innerHTML=`<div class="se">${e.emoji}</div><canvas width="240" height="150"></canvas><div class="live">\u25CF LIVE</div>`,this.map=r.querySelector("canvas"),this.drawMap(),r.classList.add("on")),Z.satBeeps&&Z.satBeeps(),_e(KM(e),{ambient:!0,cooldown:2e4})}drawMap(){let t=this.map,e=this.cur;if(!t||!e)return;let n=t.getContext("2d"),i=t.width,r=t.height,o=p=>{let x=Math.max(-80,Math.min(80,p))*Math.PI/180;return .5-Math.log(Math.tan(Math.PI/4+x/2))/(2*Math.PI)},a=o(70),c=o(-60),l=p=>(p+180)/360*i,u=p=>(o(p)-a)/(c-a)*r;n.fillStyle="#123a6b",n.fillRect(0,0,i,r),Sf.img?n.drawImage(Sf.img,0,a*256,256,(c-a)*256,0,0,i,r):Sf.load(()=>this.drawMap());let h=this.g.level;n.font='22px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u{1F682}",l(h.lon),u(h.lat));let f=e.info,d=Math.floor(this.g.t*3)%2===0;n.beginPath(),n.arc(l(f.lon),u(f.lat),d?9:6,0,7),n.fillStyle="#ffd23f",n.fill(),n.lineWidth=3,n.strokeStyle="#ff3b6b",n.stroke()}toot(){let t=this.cur;if(!t||t.waved||t.t>j0-2)return;t.waved=!0;let e=this.g,n=t.obj.position;e.fx.sparkle(n.x,n.y,n.z,30,{r:1,g:.9,b:.4},30),e.fx.hearts(n.x,n.y-10,n.z,12),e.addCarrots(5),Z.cheer(),e.hud.toast(t.S.kind==="station"?"The astronauts waved back!":"The satellite saw you wave!",t.S.emoji),_e(t.S.kind==="station"?Zl[0]:Zl[1])}update(t){let e=this.g;if(e.state!=="play")return;let n=this.cur;if(!n){this.next-=t;let l=e.dwell||e.space&&e.space.active||e.satEvent&&e.satEvent.phase!=="idle"||e.rocket&&(e.rocket.state==="count"||e.rocket.state==="fly");this.next<=0&&!l&&(this.start(),this.next=170+Math.random()*60);return}n.t+=t,n.mapT=(n.mapT||0)-t,n.mapT<=0&&(n.mapT=.33,n.info=this.info(n.S),this.drawMap());let i=Math.min(1,n.t/j0),r=e.locoPos,o=e.locoFwd,a=JM.set(o.z,0,-o.x),c=mi(i)*.3+i*.7;if(this.from.copy(n.obj.position),n.obj.position.copy(r).addScaledVector(o,330-30*c).addScaledVector(a,-300+430*c),n.obj.position.y=r.y+J0+Math.sin(c*Math.PI)*12,this.to.copy(n.obj.position).multiplyScalar(2).sub(this.from),n.obj.lookAt(this.to),kr(n.obj,e.t),i>=1){n.obj.parent&&n.obj.parent.remove(n.obj),this.cur=null;let l=$("skyCard");l&&l.classList.remove("on")}}lookAt(){return null}dispose(){this.cur&&this.cur.obj.parent&&this.cur.obj.parent.remove(this.cur.obj);let t=$("skyCard");t&&t.classList.remove("on")}},Sf={img:null,loading:!1,load(s){if(this.loading)return;this.loading=!0;let t=new Image;t.crossOrigin="anonymous",t.onload=()=>{this.img=t,s()},t.onerror=()=>{this.loading=!1},t.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0"}};function Ef(s=!1){let t=new ut;[16731486,16751135,16765503,5231467,4175615,5991423,10906623].forEach((a,c)=>{let l=13-c*.62,u=new Ot(new Pe(l,.34,8,40,Math.PI),new Ye({color:a,fog:!1}));u.position.z=(c-3)*.05,t.add(u)});for(let a of[-13.2,13.2]){let c=new Ot(new $t(2.6,14,10),new Rt({color:16777215,roughness:.9}));c.position.set(a,.8,0),c.scale.set(1.3,.8,1),t.add(c)}let n=qt(256),i=n.getContext("2d");for(let a=0;a<360;a+=3)i.strokeStyle=`hsla(${a*2},95%,62%,0.9)`,i.lineWidth=9,i.beginPath(),i.arc(128,128,20+a*.29,a*Math.PI/180,(a+14)*Math.PI/180),i.stroke();let r=new Ye({map:te(n),transparent:!0,opacity:s?.35:.7,side:Re,depthWrite:!1,fog:!1}),o=new Ot(new _n(10.6,48,0,Math.PI),r);return o.renderOrder=2,t.add(o),t.userData.spin=a=>{r.map.rotation=a*(s?-1.5:2),r.map.center.set(.5,.5)},t}var QM={id:"home",name:"Home",icon:"\u{1F3E0}",home:!0},tb=[{id:"beach",name:"the Beach",icon:"\u{1F3D6}\uFE0F"},{id:"grandma",name:"Grandma's House",icon:"\u{1F475}"},{id:"playground",name:"the Playground",icon:"\u{1F6DD}"},{id:"farm",name:"the Farm",icon:"\u{1F69C}"},{id:"icecream",name:"the Ice Cream Shop",icon:"\u{1F366}"},{id:"zoo",name:"the Zoo",icon:"\u{1F9A9}"}];function nm(s,t){let e=tb.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return[QM,...e].slice(0,s)}function im(s,t){return(t?["baby","space","trip","baby","space"]:["trip","space","rescue","baby","space","trip"]).slice(0,s)}function sm(s,t){let e=new ut,n=[],i=(r,o,a,c=0)=>(r.position.set(o,1.3,a),r.rotation.y=c,e.add(r),r);if(s.id==="home"){let r=F(new Mt(.15,.15,2.2,8),St(9067068)),o=F(kt(.9,.7,1.3,.2),St(16736143,{rough:.4}));o.position.y=1.2,r.add(o),r.position.y=1.1,i(new ut().add(r),11,-14);let a=F(kt(2.4,.08,1.6,.05),St(16765503,{rough:.9}),{cast:!1});i(a,12.6,8).position.y=.05}else if(s.id==="beach"){let r=F(new Mt(.1,.1,4.2,8),St(16777215));r.position.y=2.1;let o=F(new Ae(2.6,1.1,12,1,!0),em(16731486,16777215));o.position.y=4.1;let a=new ut().add(r,o);i(a,12,-14).position.y=0;let c=F(new $t(.6,20,14),em(4164863,16765503,6,!0));i(c,10.4,-11).position.y=1.9;let l=F(kt(1.6,1,1.6,.2),St(15914906,{rough:.95}));i(l,13.6,-10.5).position.y=1.8;let u=F(new Mt(4.2,4.6,.4,24),St(16113576,{rough:1}),{cast:!1});i(u,12,-12.5).position.y=1.1}else if(s.id==="grandma"){let r=Ws({fur:bn.grey,hat:"flower",size:1.15,seed:t+900});r.userData.rig.mood="wave",n.push(i(r,10.5,-12,-Math.PI/2));let o=F(new Mt(.7,.6,.35,18),St(14260814,{rough:.7})),a=F(kt(1.8,.2,1.8,.08),St(16777215));a.position.y=1.2,o.position.y=1.5;let c=F(new Mt(.12,.12,1.2,8),St(9067068));c.position.y=.6,i(new ut().add(a,o,c),12.8,-15)}else if(s.id==="playground"){let r=new ut,o=F(kt(1.4,.2,5,.08),St(16765503,{rough:.35}));o.position.set(0,1.6,0),o.rotation.x=-.55;let a=F(kt(1.8,3.2,1.8,.15),St(4164863,{rough:.5}));a.position.set(0,1.6,-2.6);let c=F(new Ae(1.5,1.2,4),St(16731486,{rough:.5}));c.position.set(0,3.8,-2.6),c.rotation.y=Math.PI/4,r.add(o,a,c),i(r,12.5,-12,Math.PI/2).position.y=1.3;let l=F(new Pe(1.6,.14,8,20,Math.PI),St(10906623));l.position.y=1.6,i(new ut().add(l),12.5,-17)}else if(s.id==="farm"){let r=Ur("cow",t+50);r.scale.setScalar(.8),n.push(i(r,12.5,-13,-Math.PI/2));let o=F(new Mt(.9,.9,1.3,16),St(15254106,{rough:1}));o.rotation.z=Math.PI/2,i(o,10.6,-17.5).position.y=2.2}else if(s.id==="icecream"){let r=F(new Ae(.9,2.6,16),St(14260814,{rough:.7}));r.rotation.x=Math.PI,r.position.y=1.3;let o=F(new $t(1,20,14),St(16752580,{rough:.35}));o.position.y=3;let a=F(new $t(.85,20,14),St(16774108,{rough:.35}));a.position.y=4.3;let c=F(new $t(.28,12,8),St(14688314,{rough:.2}));c.position.y=5.2;let l=i(new ut().add(r,o,a,c),12,-13);l.scale.setScalar(1.3),l.position.y=1.4}else if(s.id==="zoo"){for(let o=0;o<2;o++){let a=Ur("flamingo",t+70+o);n.push(i(a,11+o*2.6,-13-o*2.5,-Math.PI/2))}let r=F(new Mt(3,3,.15,24),St(6277119,{rough:.1}),{cast:!1});i(r,12.2,-14).position.y=1.32}return{group:e,critters:n}}function em(s,t,e=8,n=!1){let i=qt(128,64),r=i.getContext("2d");for(let o=0;o<e;o++)r.fillStyle="#"+new vt(o%2?t:s).getHexString(),n?r.fillRect(0,o*64/e,128,64/e+1):r.fillRect(o*128/e,0,128/e+1,64);return new Rt({map:te(i),roughness:.45,side:Re})}function rm(){let s=new ut,t=St(10134453,{rough:.9}),e=[[0,0,0,1.6],[1.5,-.2,.3,1.2],[-1.5,-.1,-.2,1.3],[.4,.6,-.5,1.1],[-.6,.4,.8,1]];for(let[o,a,c,l]of e){let u=F(new $t(l,16,12),t,{cast:!1});u.position.set(o,a,c),s.add(u)}let n=[],i=St(7321855,{rough:.1}),r=new Qe(.06,.4,2,6);for(let o=0;o<16;o++){let a=F(r,i,{cast:!1});a.position.set((Math.random()-.5)*3.6,-Math.random()*5,(Math.random()-.5)*3),s.add(a),n.push(a)}return s.userData.drops=n,s}function om(s,t){for(let e of s.userData.drops)e.position.y-=t*9,e.position.y<-5.5&&(e.position.y=-.8)}function am(){let s=qt(256,128),t=s.getContext("2d");t.fillStyle="#fff8e6",t.fillRect(0,0,256,128),t.strokeStyle="#e63946",t.lineWidth=12,t.strokeRect(6,6,244,116),t.fillStyle="#e63946",t.font='bold 78px "Fredoka Variable","Fredoka",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("HELP!",128,68);let e=new Ot(new nn(2.4,1.2),new Rt({map:te(s),roughness:.6,side:Re}));e.position.y=3.2;let n=F(new Mt(.07,.07,3,6),St(9067068));return n.position.y=1.5,new ut().add(e,n)}function cm(s){let t=new ut,e=F(kt(.9,.7,.35,.1),St(s,{rough:.5}));e.position.y=.35;let n=F(new Pe(.16,.04,6,12,Math.PI),St(2829622));return n.position.y=.72,t.add(e,n),t}var eb=["Chase camera","Sky camera","Side camera","Satellite view","Driver view"],nb=["\u{1F3A5}","\u{1F985}","\u{1F440}","\u{1F6F0}\uFE0F","\u{1F682}"],wf=[0,4,1,2,3],lm={0:0,1:15,2:24,3:31},ib=45,sb=["rocks","log","hay","cones","crates","mud"];var ei=1024,ni=.5,rb=1450,ob=1050,ab=880;function hm(s,t,e,n,i){let r=2/n,o=r*i,a=1/(1+o+.48*o*o+.235*o*o*o),c=s-e,l=(t+r*c)*i;return[e+(c+l)*a,(t-r*l)*a]}var ia={red:"Red",blue:"Blue",yellow:"Yellow",green:"Green",purple:"Purple"},Jl=class{constructor(t,e,n,i){this.app=t,this.level=e,this.prof=n,this.save=xs(n.id),this.little=n.mode==="little",this.hard=!!n.hard,this.world=i,this.scene=i.scene,this.hud=t.hud,this.r=ye(e.loop.seed*7+1),this.t=0,this.time=0,this.paused=!1,this.state="intro",this.introT=0,this.delivered=0,this.deliveredKinds=[],this.carrots=0,this.carrotsGot=0,this.power=0,this.turboT=0,this.goal=this.little?3:Oe(Math.round(e.goal/2),3,5),this.fx=new Pl(this.scene),this.levelIdx=Math.max(0,Wn.findIndex(a=>a.id===e.id)),this.diff=Oe(this.levelIdx/(Wn.length-1)+(this.hard?.3:0),0,1.3),this.speedMul=this.little?.8:1+this.diff*.28,this.lane=i.stations.length?0:1,this.latCur=Nr[this.lane],this.roll=0,this.maxHearts=this.hard?4:5,this.hearts=this.maxHearts,this.bonks=0,this.dodged=0,this.dodgeRun=0,this.slowT=0,this.shake=0,this.scanT=1.5,this.disposed=!1,this._timers=[],this.train=new gs(this.save.look),this.scene.add(this.train.group),this.offsets=this.train.offsets(),this.main=i.net.main,this.branches=i.net.branches;let r=i.stations.length?i.stations[0].s+20-130:0;this.cur={path:this.main,branch:null,s:this.main.wrap(r)},this.v=0,this.throttle=0,this.od=2e3,this.trail=new Float32Array(ei*3),this.trailMax=this.od;let o={};for(let a=0;a<ei;a++){let c=this.od-a*ni;this.main.at(this.cur.s-a*ni,o),this.setTrail(c,o.x,o.y,o.z)}if(this.lastPos=new L(o.x,o.y,o.z),this.main.at(this.cur.s,o),this.lastPos.set(o.x,o.y,o.z),this.chuffAcc=0,this.idlePuff=0,this.locoPos=new L,this.locoFwd=new L(0,0,1),this.front=new L,this.midPos=new L,i.T.night){let a=new Io(16773312,900,260,.5,.6,1.4);a.position.set(0,5.5,6.5),a.target.position.set(0,0,60),this.train.loco.add(a,a.target);let c=new Ns(16767392,60,40,1.6);c.position.set(0,6,-4),this.train.loco.add(c)}this.setupStations(),this.signals=[],this.obstacles=[],this.setupHazards(),this.setupCarrots(),this.setupDecor(),this.satEvent=new ql(this),this.skyWatch=new jl(this),this.space=new $l(this),this.cam=t.camera,this.camMode=0,this.camPos=new L,this.camLook=new L,this.fov=58,this.setupStreaks();{let a=[...Object.values(Hl).map(l=>l.say),...e.animals.map(l=>`A ${l}`)],c=this.little?["Here we go! Press the button to jump!","Jump! Press the button!","Yay! Baby is home with Mommy and Daddy!","Mommy and Daddy give baby a big hug!","Hello baby bunnies!","Hello baby turtles!","Hello baby giraffes!"]:["Here we go! Press left and right to change tracks!","Bonk! Watch out!","Bonk! Oopsie!","Great driving!","Splash! Muddy wheels!"];for(let l of a)c.push(`${l} ahead! Go left!`,`${l} ahead! Go right!`);for(let l of this.stations)c.push(`${ia[l.colorName]} station! Go to the left track!`,`${ia[l.colorName]} station! All aboard!`,`${ia[l.colorName]} station! Everybody off!`);c.push(...Z0,"Rainbow tunnel! Wheee!");for(let l of this.stations){let u=l.place.name;c.push(`Pick them up at the ${ia[l.colorName]} station!`,`All aboard! Next stop, ${u}!`,`Mission complete! Have fun at ${u}!`);for(let h of["bunny","turtle","giraffe"])c.push(`New mission! The ${h} family wants to go to ${u}!`)}for(let l of["bunny","turtle","giraffe"])c.push(`Rescue mission! The ${l} family is stuck in the rain! Go save them!`,`Mission! Baby ${l} is lost! Let's take baby home to Mommy and Daddy!`);c.push("Animals on every track! Toot toot!","Almost there! Hold on, we are coming!","Almost there! Keep going!"),c.push("You saved them! Now let's take them home!","Home sweet home! Mission complete!",...Q0,...Zl,...tm),D0(c)}this.unsub=kn.on(a=>this.onAction(a)),this.hud.startLevel(this),this.placeTrain(0),this.camLook.copy(this.locoPos),this.camPos.copy(this.locoPos).add(new L(0,1400,10))}setTrail(t,e,n,i){let r=(Math.round(t/ni)%ei+ei)%ei;this.trail[r*3]=e,this.trail[r*3+1]=n,this.trail[r*3+2]=i}trailAt(t,e){if(t>=this.od)return e.copy(this.lastPos);let n=t/ni,i=Math.floor(n),r=n-i,o=(i%ei+ei)%ei,a=((i+1)%ei+ei)%ei,c=this.trail;return i+1>this.trailMax/ni?(e.set(c[o*3],c[o*3+1],c[o*3+2]),e.lerp(this.lastPos,Oe((t-i*ni)/Math.max(.01,this.od-i*ni),0,1))):e.set(an(c[o*3],c[a*3],r),an(c[o*3+1],c[a*3+1],r),an(c[o*3+2],c[a*3+2],r))}setupStations(){let t=this.world,e=nm(t.stations.length,ye(this.level.loop.seed*3+5));this.placeCritters=[],this.stations=t.stations.map((n,i)=>{let r=ku[i%ku.length],o=e[i]||e[0],a=h0(r,o.icon),c=sm(o,i*31+7);return a.add(c.group),this.placeCritters.push(...c.critters),a.position.set(n.lx,n.y+.2,n.lz),a.rotation.y=Math.atan2(n.tx,n.tz),a.traverse(l=>{l.isMesh&&(l.receiveShadow=!0)}),this.scene.add(a),{...n,i,colorName:r,place:o,color:vl[r],group:a,waiting:[],stopS:this.main.wrap(n.s+20)}}),this.riders=[],this.seatFree=this.train.seats.map(()=>!0),this.passengers=[],this.fading=[],this.pseed=1,this.plan=im(this.goal,this.little),this.mission=null,this.missionN=0,this.startMission(null,!0)}startMission(t,e=!1){let n=this.plan[this.missionN%this.plan.length],i=["bunny","turtle","giraffe"][this.missionN%3],r=this.stations,o=r.find(y=>y.place.home)||r[0],a=(y,M)=>r.filter(_=>_!==M).sort((_,E)=>this.main.wrap(_.stopS-y)-this.main.wrap(E.stopS-y)),c=t||a(this.cur.s-30)[0];n==="rescue"&&r.length<2&&(n="trip");let l;n==="rescue"&&(l=a(c.stopS,c).find(y=>y!==o)||a(c.stopS,c)[0],l===o&&(n="trip")),n!=="rescue"&&(l=c);let u;n==="rescue"?u=o:u=a(l.stopS,l)[0]||l;let h={n:this.missionN++,type:n,kind:i,from:l,dest:u,members:[],arrived:0,boarded:0,done:!1};this.mission=h;let f=this.train.seats.length,d=this.pseed;if(this.pseed+=5,n==="baby")h.members.push(this.spawnPassenger(l.i,{dest:u,kind:i,role:"baby",seed:d}));else{let y=Math.max(0,Math.min(f-2,1+(this.r()<.5?1:0))),M=f>=2?["mom","dad"]:["mom"];for(let _=0;_<y;_++)M.push("kid");if(M.forEach((_,E)=>h.members.push(this.spawnPassenger(l.i,{dest:u,kind:i,role:_,seed:d+E}))),n==="space")this.space.prepare(h);else if(n==="trip"){let _=cm([16731486,4164863,16763176][h.n%3]);_.position.set(.9,-1.3,-.5),h.members[1%h.members.length].obj.add(_),h.props=[_]}else{let _=rm();_.position.set(6.8,9.5,-6+(h.members.length-1)*1.8),l.group.add(_);let E=am();E.position.set(5.6,1.3,-9.2),E.rotation.y=-Math.PI/2,l.group.add(E),h.cloud=_,h.sign=E}}this.hud.mission(h);let p=i,x=u.place.name,g=l===t?null:`Pick them up at the ${ia[l.colorName]} station!`,m=n==="space"?`Space mission! The ${p} family wants to go to space!`:n==="trip"?`New mission! The ${p} family wants to go to ${x}!`:n==="rescue"?`Rescue mission! The ${p} family is stuck in the rain! Go save them!`:`Mission! Baby ${p} is lost! Let's take baby home to Mommy and Daddy!`;this.hud.toast(n==="rescue"?"Rescue mission!":n==="space"?"Space mission!":"New mission!",n==="rescue"?"\u{1F198}":n==="baby"?"\u{1F37C}":n==="space"?"\u{1F680}":u.place.icon),this.after(e?5200:400,()=>{this.state==="finish"||this.state==="results"||_e(m)})}after(t,e){let n=setTimeout(()=>{this.disposed||e()},t);return this._timers.push(n),n}missionBoarded(t){t.cloud&&(t.cloud.parent&&t.cloud.parent.remove(t.cloud),t.sign.parent&&t.sign.parent.remove(t.sign),t.cloud=null),this.hud.mission(t),t.type==="space"?this.after(900,()=>_e("All aboard! Next stop, the rocket!")):t.type==="rescue"&&this.after(900,()=>_e("You saved them! Now let's take them home!"))}missionDone(t,e){t.done=!0,this.delivered++,this.deliveredKinds.push(t.kind),this.addCarrots(10),!this.little&&this.hearts<this.maxHearts&&(this.hearts++,this.hud.setHearts(this.hearts,this.maxHearts,!0));let n=e.obj.getWorldPosition(new L);this.fx.confettiBurst(n.x,n.y+3,n.z,110,12),this.fx.sparkle(n.x,n.y+3,n.z,30),this.fx.hearts(n.x,n.y+3,n.z,14),Z.cheer(),this.hud.delivered(this.delivered,this.goal,t.kind),this.hud.mission(t);let i=t.dest.place.name,r=t.type==="space"?"Welcome home, space explorers! Mission complete!":t.type==="trip"?`Mission complete! Have fun at ${i}!`:t.type==="rescue"?"Home sweet home! Mission complete!":this.r()<.5?"Yay! Baby is home with Mommy and Daddy!":"Mommy and Daddy give baby a big hug!";this.after(450,()=>_e(r))}spawnPassenger(t,{dest:e,kind:n="bunny",role:i="kid",seed:r=1}={}){let o=this.stations[t],a=Xs(n,i,r),c=i==="baby"||i==="kid",l=rf(e.color);l.position.set(.75,1.3,.25),a.add(l),a.traverse(h=>{h.isMesh&&(h.castShadow=!0)});let u={obj:a,balloon:l,kind:n,dest:e,from:o,state:"waiting",seat:-1,role:i,size:c?.6:1};if(i==="baby"){u.baby=!0,u.size=.6;let h=e.parentSlot=((e.parentSlot||0)+1)%3,f=Xs(n,"mom",r+100,1.15),d=Xs(n,"dad",r+200,1.25);u.parents=[f,d],[f,d].forEach((p,x)=>{p.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),p.position.set(8.2,1.3,9+h*7+x*2.6),p.rotation.y=-Math.PI/2,e.group.add(p)})}return o.waiting.push(u),this.passengers.push(u),o.group.add(a),this.layoutWaiting(o),a.scale.setScalar(.01),u.grow=0,u.mission=this.mission,u}updateMissionFx(t){let e=this.mission;e&&e.cloud&&om(e.cloud,t);for(let n of this.placeCritters){let i=n.userData.rig;i&&(i.eyes?Di(n,t):Qo(n,t,!1))}}updateParents(t){for(let e of this.passengers){if(!e.parents)continue;let n=this.locoPos.distanceTo(e.dest.group.position)<170&&e.state==="riding";for(let i of e.parents){let r=i.userData.rig;r&&r.mood!=="cheer"&&(r.mood=n?"wave":"look"),Di(i,t)}}}layoutWaiting(t){t.waiting.forEach((e,n)=>{e.state==="waiting"&&(e.home=new L(6.6,1.3,-6+n*3.6),e.hopping||(e.obj.position.copy(e.home),e.obj.rotation.y=-Math.PI/2))})}setupCarrots(){let t=this.main.L;this.carrotField=new wl(this.scene,700);let e={},n=this.r,i=this.rows,r=c=>this.stations.some(l=>this.main.wrap(c-l.s+120)<200),o=(c,l,u=0)=>{this.main.at(c,e),this.carrotField.add(e.x+e.tz*l,e.y+3.4+u,e.z-e.tx*l,{respawn:!0})};for(let c=0;c<i.length;c++){let l=i[c],u=i[(c+1)%i.length],h=this.main.wrap(u.s-l.s);if(h<60||h>400)continue;let f=[0,1,2].filter(y=>!u.items.some(M=>M.lane===y)),d=f.length?f[Math.floor(n()*f.length)]:1,p=[0,1,2][Math.floor(n()*3)],x=Math.min(9,Math.floor((h-50)/8)),g=l.s+25,m=n();for(let y=0;y<x;y++){let M=g+y*8;if(r(M))continue;let _=x>1?y/(x-1):1,E;m<.45?E=d:E=an(p,d,pi(.3,.75,_));let S=(1-E)*cn;o(M,S,m>.8?Math.sin(_*Math.PI)*4:0)}}this.bunches=[];let a=Math.floor(t/420);for(let c=0;c<a;c++){let l=(c+.25)*(t/a);this.main.at(l,e);let u=c%2?1:-1,h=26,f=e.x-e.tz*h*u,d=e.z+e.tx*h*u,p=new ut;for(let x=0;x<4;x++){let g=rf([16731486,4164863,16763176,10906623,4181870][(c+x)%5]);g.position.set((x-1.5)*1.4,x%2*1.2,0),g.scale.setScalar(1.6),p.add(g)}p.position.set(f,this.world.groundAt(f,d)+9,d),this.scene.add(p),this.bunches.push({g:p,s:l,on:!0,back:0,x:f,z:d})}}setupHazards(){this.rows=[],this.pool={},this.spawnS=this.main.wrap(this.cur.s+330),this.herdN=0,this.legLen=1,this.tunIn=Ef(),this.tunOut=Ef(!0),this.tunIn.visible=this.tunOut.visible=!1,this.scene.add(this.tunIn,this.tunOut),this.shortcut=null}makeShortcut(t){let e=this.aheadMain(t.stopS),n=this.little?ab:ob;if(e<rb){this.shortcut=null,this.tunIn.visible=this.tunOut.visible=!1;return}let i=this.cur.s+160;for(let a=0;a<4&&this.branches.some(c=>this.main.wrap(i-c.sA+80)<170);a++)i+=110;i=this.main.wrap(i);let r=this.main.wrap(t.stopS-n);if(this.main.wrap(r-i)<200)return;this.shortcut={s:i,exitS:r,st:t,said:!1};let o=(a,c)=>{let l=this.main.at(c,sa);a.position.set(l.x,l.y,l.z),a.rotation.set(0,Math.atan2(l.tx,l.tz),0),a.visible=!0};o(this.tunIn,i),o(this.tunOut,this.main.wrap(r-4))}updateShortcut(t){let e=this.shortcut;if(this.tunIn.userData.spin&&this.tunIn.userData.spin(this.t),this.tunOut.userData.spin&&this.tunOut.userData.spin(this.t),!e||this.state!=="play"||this.cur.branch)return;let n=this.aheadMain(e.s);!e.said&&n<140&&(e.said=!0,_e("Rainbow tunnel! Wheee!")),n>this.main.L-30&&this.makeShortcut(e.st)}warp(){let t=this.shortcut;this.shortcut=null;let e=document.getElementById("flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Z.whoosh(),Z.boing();let n=t.exitS;this.cur={path:this.main,branch:null,s:n};let i={};for(let o=0;o<ei;o++){let a=this.od-o*ni;this.main.at(n-o*ni,i),this.setTrail(a,i.x+i.tz*this.latCur,i.y,i.z-i.tx*this.latCur)}this.trailMax=this.od,this.main.at(n,i),this.lastPos.set(i.x+i.tz*this.latCur,i.y,i.z-i.tx*this.latCur);for(let o of this.rows)for(let a of o.items)this.dropObj(a);this.rows=[],this.spawnS=this.main.wrap(n+150),this.camSnap=!0,this.placeTrain(0);let r=this.locoPos;this.fx.sparkle(r.x,r.y+4,r.z,50,{r:1,g:.6,b:1},14),this.fx.confettiBurst(r.x,r.y+4,r.z,60,10),this.addCarrots(3),setTimeout(()=>{this.tunIn.visible=!1},400),setTimeout(()=>{this.tunOut.visible=!1},5e3)}legStart(){let t=this.mission,e=t&&!t.done?t.boarded<t.members.length?t.from:t.dest:null;this.legTo=e,this.legLen=e?Math.max(200,this.aheadMain(e.stopS)):1,this.almostSaid=!1,e&&this.makeShortcut(e)}legK(){return this.legTo?Oe(1-this.aheadMain(this.legTo.stopS)/this.legLen,0,1):0}clearAt(t){if(this.shortcut&&this.main.wrap(t-this.shortcut.s+50)<90)return!1;for(let e of this.stations)if(this.main.wrap(t-e.stopS+210)<270)return!1;for(let e of this.branches)if(this.main.wrap(t-e.sA+60)<120)return!1;return!0}spawnRows(){if(this.state!=="play"||this.cur.branch)return;let t=this.aheadMain(this.spawnS);t>this.main.L-150&&(this.spawnS=this.main.wrap(this.cur.s+160),t=160);for(let e=0;t<300&&e<6;e++){let n=this.clearAt(this.spawnS)?this.spawnPattern(this.spawnS):30;this.spawnS=this.main.wrap(this.spawnS+n),t=this.aheadMain(this.spawnS)}}spawnPattern(t){let e=this.r,n=this.legK(),i=Oe(this.diff+n*.25+Math.max(0,this.missionN-1)*.05,0,1.1),r=Math.max(this.v,lm[2]*this.speedMul);if(this.little)return this.addRow(t,[1],{animal:!1,kinds:["log","hay","rocks","cones","crates"]}),this.littleCarrots(t),Math.max(135,r*an(7.8,6.2,Math.min(1,i)));let o=this.hard?an(4.4,3.2,Math.min(1,i)):an(5.8,4.2,Math.min(1,i)),a=Math.max(95,r*o),c=e();if(c<.05+i*.025&&this.missionN>=1&&this.herdN<this.missionN){this.herdN++;let h=this.level.animals[Math.floor(e()*this.level.animals.length)];return this.addRow(t,[0,1,2],{animal:!0,kind:h,herd:!0}),a*1.35}if(c<.12+i*.05){let h=[[0,1],[2,1],[1,0],[1,2],[0,2],[2,0]],f=h[Math.floor(e()*h.length)],d=Math.max(a*.88,r*3.4);return f.forEach((p,x)=>this.addRow(t+x*d,[0,1,2].filter(g=>g!==p),{animal:!1,carrots:!0})),d*f.length+a*.55}if(c<.3+i*.08){let h=Math.floor(e()*3);return this.addRow(t,[0,1,2].filter(f=>f!==h),{carrots:!0}),this.scenicCarrots(t+a*.45,h),a}let l=Math.floor(e()*3);this.addRow(t,[l],{carrots:!0,walker:e()<.14+i*.12});let u=[0,1,2].filter(h=>h!==l)[Math.floor(e()*2)];return this.scenicCarrots(t+a*.45,u),a}scenicCarrots(t,e){if(!this.clearAt(t))return;let n={},i=(1-e)*cn;for(let r=0;r<4;r++){let o=this.main.wrap(t+r*7.5);this.main.at(o,n),this.carrotField.add(n.x+n.tz*i,n.y+3.4+Math.sin(r/3*Math.PI)*.8,n.z-n.tx*i,{temp:!0,s:o})}}addRow(t,e,{animal:n=null,kind:i=null,kinds:r=sb,herd:o=!1,carrots:a=!1,walker:c=!1}={}){let l=this.r,u={s:this.main.wrap(t),items:[],passed:!1,hit:!1,warned:!1,seen:!0,herd:o},h=this.main.at(u.s,{}),f=e.length;for(let d of e){let p=n===!0||n===null&&l()<.3,x=i;if(!x)if(p)x=this.level.animals[Math.floor(l()*this.level.animals.length)];else{let y=r.filter(M=>M!=="mud"||f===1);x=y[Math.floor(l()*y.length)]}let g=this.takeObj(x,p),m={kind:x,animal:p,lane:d,lat:(1-d)*cn,obj:g,row:u,state:"on",t:l()*6};p&&c&&f===1&&(m.moving=!0,m.phase=l()*6.28,m.speed=.7+Math.min(1,this.diff)*.5),p&&(m.alert||(m.alert=R0(),this.scene.add(m.alert)),m.alert.visible=!1,g.userData.rig.mood="look"),g.rotation.set(0,Math.atan2(h.tx,h.tz)+(p?Math.PI:0)+(x==="rocks"?l()*6:0),0),u.items.push(m),this.placeHazard(m)}if(this.rows.push(u),a&&f<3&&l()<.55){let d=[0,1,2].filter(g=>!e.includes(g)),x=(1-d[Math.floor(l()*d.length)])*cn;for(let g=0;g<3;g++){let m=this.main.wrap(u.s-13+g*6);this.main.at(m,h),this.carrotField.add(h.x+h.tz*x,h.y+3.4,h.z-h.tx*x,{temp:!0,s:m})}}return u}littleCarrots(t){let e={};for(let n=0;n<5;n++){let i=this.main.wrap(t-9+n*4.5);this.main.at(i,e),this.carrotField.add(e.x,e.y+3.4+5.2+Math.sin(n/4*Math.PI)*1.6,e.z,{temp:!0,high:!0,s:i,group:-1})}}takeObj(t,e){let i=(this.pool[t]||(this.pool[t]=[])).pop();return i||(i=e?Ur(t,7+Math.floor(this.r()*50)):G0(t,Math.floor(this.r()*99)),i.traverse(r=>{r.isMesh&&r.castShadow!==!1&&(r.castShadow=!0)}),this.scene.add(i)),i.visible=!0,i.userData.hidden=!1,i}dropObj(t){t.obj.visible=!1,t.obj.userData.hidden=!0,(this.pool[t.kind]||(this.pool[t.kind]=[])).push(t.obj),t.alert&&(t.alert.visible=!1)}placeHazard(t){let e=this.main.at(t.row.s,sa),n=e.x+e.tz*t.lat,i=e.z-e.tx*t.lat;t.obj.position.set(n,e.y+(t.animal?.75:.28),i),t.alert&&t.alert.visible&&t.alert.position.set(n,e.y+8+Math.sin(this.t*5)*.4,i)}laneAt(){return Oe(Math.round(1-this.latCur/cn),0,2)}steer(t){if(this.dwell||this.state!=="play")return;let e=Oe(this.lane+t,0,2);if(e===this.lane){Z.tone(240,{type:"sine",peak:.04,rel:.08,verb:0}),this.roll+=t*-.04;return}this.lane=e,this.steerT=this.t,Z.lane(t),this.hud.setLane(this.lane)}setupDecor(){if((this.level.props||[]).includes("rocket")){let n=this.main.L,i=this.main.wrap(this.cur.s+n*.33),r=this.main.at(i),o=V0(),a=110,c=r.x-r.tz*a,l=r.z+r.tx*a;o.position.set(c,this.world.groundAt(c,l)-.5,l),o.rotation.y=Math.atan2(r.tx,r.tz),this.scene.add(o),this.rocket={g:o,s:i,state:"wait",t:0}}if(this.families=[],this.little){let n=this.main.L,i={},r=7;for(let o=0;o<r;o++){let a=this.main.wrap(this.cur.s+(o+.6)/r*n);this.stations.some(x=>Math.abs(this.main.wrap(a-x.s+n/2)-n/2)<140)&&(a=this.main.wrap(a+170)),this.main.at(a,i);let c=["bunny","turtle","giraffe"][o%3],l=new ut,u=13,h=i.x-i.tz*u,f=i.z+i.tx*u;l.position.set(h,this.world.groundAt(h,f),f),l.rotation.y=Math.atan2(i.tz,-i.tx);let d=(x,g,m)=>Xs(c,x,300+o*5+g,m),p=[d("mom",0,1.45),d("dad",1,1.6),d("baby",2,.75),d("baby",3,.7)];p.forEach((x,g)=>{x.position.set((g-1.5)*3.1,0,g>=2?1.8:0),x.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),l.add(x)}),this.scene.add(l),this.families.push({g:l,members:p,kind:c,s:a,said:!1,jumpT:-1})}}this.critters=[];let t=this.r,e={};for(let n=0;n<10;n++){let i=t()*this.main.L;this.main.at(i,e);let r=t()<.5?-1:1,o=30+t()*40,a=e.x-e.tz*o*r,c=e.z+e.tx*o*r;if(this.world.waterY!==null&&this.world.groundAt(a,c)<this.world.waterY+1)continue;let l=n%3!==2,u=l?Ws({fur:[bn.white,bn.brown,bn.grey,bn.cream][n%4],seed:50+n,size:.9}):Ur(this.level.animals[n%this.level.animals.length],60+n);u.position.set(a,this.world.groundAt(a,c),c),u.rotation.y=t()*6.28,u.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),this.scene.add(u),this.critters.push({obj:u,bunny:l,home:u.position.clone(),hopT:t()*3,jump:0,vy:0})}}onAction(t){if(!(this.paused||this.state==="results")){if(t==="back"){this.app.pause(this);return}if(this.state==="intro"){t==="ok"&&(this.introT=Math.max(this.introT,3.2));return}if(this.state!=="finish"){if(this.space.active){this.space.onAction(t);return}if(this.dwell&&this.dwell.phase==="ready"&&(t==="up"||t==="ok")){this.depart();return}if(t==="ok")this.little&&this.jump(),this.toot();else if(t==="turbo")this.tryTurbo();else if(t==="camera")this.camMode=wf[(wf.indexOf(this.camMode)+1)%wf.length],Z.click(),this.hud.toast(eb[this.camMode],nb[this.camMode]),this.camMode===3&&(Z.satBeeps(),_e("Satellite view!"));else if(t==="up"){if(this.dwell)return;this.throttle=Math.min(this.little?2:3,this.throttle+1),this.hud.setThrottle(this.throttle),Z.move()}else if(t==="down"){if(this.dwell)return;this.throttle=Math.max(1,this.throttle-1),this.hud.setThrottle(this.throttle),Z.move()}else(t==="left"||t==="right")&&(this.little?this.waveHi(t):this.steer(t==="left"?-1:1))}}}jump(){if(this.state!=="play"||this.dwell||this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<.55)return;this.jumpT=0,Z.boing(),Z.tone(520,{type:"triangle",peak:.1,rel:.25,slide:500});let t=this.locoPos;this.fx.sparkle(t.x,t.y+1,t.z,10,{r:1,g:.9,b:.5},6);for(let e of this.riders)e.obj.userData.rig&&(e.obj.userData.rig.mood="cheer")}waveHi(t){if((this.waveT||0)>this.t)return;this.waveT=this.t+.8;let e=this.train.driver.userData.rig;e.mood="wave",e.moodT=0,setTimeout(()=>{e.mood==="wave"&&(e.mood="drive")},1600);for(let i of this.riders){let r=i.obj.userData.rig;r&&(r.mood="cheer",r.moodT=0,setTimeout(()=>{r.mood==="cheer"&&(r.mood="ride")},1500))}Z.tone(t==="left"?784:988,{type:"square",peak:.07,rel:.12,verb:.1}),Z.tone(t==="left"?988:1175,{type:"square",peak:.07,rel:.12,verb:.1,t:Z.t+.13});let n=this.train.loco.getWorldPosition(fm);this.fx.sparkle(n.x,n.y+8,n.z,10,{r:1,g:.8,b:.95},8);for(let i of this.critters)i.obj.visible&&i.obj.position.distanceTo(this.locoPos)<90&&(i.jump=.01);this.hud.toast(t==="left"?"Beep beep! \u{1F44B}":"Hello! \u{1F44B}",t==="left"?"\u{1F430}":"\u{1F422}")}toot(){Z.whistle(),this.satEvent.toot(),this.skyWatch.toot(),this.tootT=1.2;let t=this.train.whistleTip.getWorldPosition(new L);for(let e of this.rows)if(!(this.aheadMain(e.s)>220))for(let i of e.items)i.animal&&i.state==="on"&&this.shoo(i);for(let e of this.bunches)e.on&&Math.hypot(e.x-this.locoPos.x,e.z-this.locoPos.z)<85&&(e.on=!1,e.back=60,e.g.visible=!1,Z.pop(),setTimeout(()=>Z.pop(),90),this.fx.sparkle(e.x,e.g.position.y+2,e.z,30,{r:1,g:.6,b:.9},14),this.fx.confettiBurst(e.x,e.g.position.y,e.z,40,10),this.addCarrots(4,"Pop!"));for(let e of this.critters)e.obj.position.distanceTo(this.locoPos)<120&&(e.jump=.01);for(let e of this.families)e.g.position.distanceTo(this.locoPos)<75&&e.jumpT<0&&(e.jumpT=0,this.fx.hearts(e.g.position.x,e.g.position.y+4,e.g.position.z,18),this.addCarrots(2),this.t-(this.famSaidT||-99)>6&&(this.famSaidT=this.t,_e(`Hello baby ${e.kind==="bunny"?"bunnies":e.kind+"s"}!`)))}tryTurbo(){this.power>=1&&this.turboT<=0&&!this.dwell?(this.turboT=7,this.power=0,Z.whoosh(),_e("Super speed!"),this.hud.turbo(!0),this.throttle<2&&(this.throttle=2),this.hud.setThrottle(this.throttle)):this.power<1&&(Z.oops(),this.hud.toast("Collect more carrots for Super Speed!","\u{1F955}"))}addCarrots(t,e){this.carrots=Math.max(0,this.carrots+t),t>0&&(this.carrotsGot+=t),this.hud.setCarrots(this.carrots,t)}shoo(t){t.state="leaving",t.t=0,t.from=t.obj.position.clone(),t.side=t.lane===0?1:t.lane===2?-1:this.r()<.5?1:-1,t.alert&&(t.alert.visible=!1),Z.animal(t.obj.userData.rig.sound),this.addCarrots(3),(!this.shooSaid||this.t-this.shooSaid>6)&&(this.shooSaid=this.t,this.hud.toast(`Bye bye, ${t.kind}! Thank you!`,zl[t.kind]||"\u{1F49B}")),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,24)}aheadMain(t){return this.main.wrap(t-this.cur.s)}upcomingJunction(){if(this.cur.branch||!this.branches.length)return null;let t=null;for(let e of this.branches){let n=this.main.wrap(e.sA-this.cur.s);n<260&&(!t||n<t.d)&&(t={b:e,d:n})}return t}update(t){if(this.paused)return;this.t+=t,this.state==="intro"&&(this.introT+=t),this.state==="intro"&&this.introT>4.2&&(this.state="play",this.throttle=2,this.hud.setThrottle(this.throttle),this.hud.hint(this.little?"jump":"steer"),this.after(5500,()=>this.hud.hint(null))),this.state==="play"&&(this.time+=t),this.drive(t),this.updateStations(t),this.spawnRows(),this.updateHazards(t),this.updateTrip(),this.updateShortcut(t),this.updateRocket(t),this.updateCarrots(t),this.updateDecor(t),this.satEvent.update(t),this.skyWatch.update(t),this.space.update(t),this.cullFar(t),this.updateCamera(t),this.updateStreaks(t),this.fx.update(t,this.app.viewH);let e=this.space.active&&this.space.phase==="orbit";if(this.world.update(t,this.t,e?this.space.focus:this.locoPos,e?null:this.locoFwd),e&&this.world.near)this.world.near.update(t,this.space.focus.x,this.space.focus.z);else if(this.world.near){let n=this.camMode===3?10:70;this.world.near.update(t,this.locoPos.x+this.locoFwd.x*n,this.locoPos.z+this.locoFwd.z*n)}for(let n of this.passengers)if(n.grow!==void 0&&n.grow<1&&(n.grow=Math.min(1,n.grow+t*2.5),n.obj.scale.setScalar(Math.max(.01,cb(n.grow))*(n.size||1))),Di(n.obj,t),n.balloon){let i=n.balloon.userData.ball;i.position.x=Math.sin(this.t*1.7+n.obj.id)*.15,n.balloon.rotation.x=n.state==="riding"?-Math.min(.6,Math.abs(this.v)*.025):Math.sin(this.t+n.obj.id)*.06}Di(this.train.driver,t),this.little&&this.updateParents(t),this.updateMissionFx(t),this.hud.update(this,t),this.state==="finish"&&this.updateFinish(t),this.tootT>0&&(this.tootT-=t)}targetSpeed(){if(this.state!=="play"||this.dwell)return 0;let t=lm[Math.max(1,this.throttle)]*this.speedMul;if(this.turboT>0&&(t=ib),this.slowT>0&&(t*=.55),this.laneAt()===0&&this.lane===0){let e=n=>Math.sqrt(6.4*Math.max(0,n));for(let n of this.stations){if(!this.hasBusiness(n))continue;let i=this.aheadMain(n.stopS);i<230&&(t=Math.min(t,e(i-2)+.6))}}return t}drive(t){let e=this.targetSpeed(),n=this.turboT>0?12:7,i=9;this.v<e?this.v=Math.min(e,this.v+(this.v<0?i:n)*t):this.v>e&&(this.v=Math.max(e,this.v-(this.v>0?i:n)*t)),Math.abs(this.v)<.02&&e===0&&(this.v=0),this.turboT>0&&(this.turboT-=t,this.turboT<=0&&this.hud.turbo(!1)),this.slowT>0&&(this.slowT-=t),this.jumpT!==null&&this.jumpT!==void 0&&(this.jumpT+=t,this.jumpT>2&&(this.jumpT=null));let r=Nr[this.lane];this.latMid===void 0&&(this.latMid=this.latCur,this.latMV=this.latV=0),[this.latMid,this.latMV]=hm(this.latMid,this.latMV,r,.09,t),[this.latCur,this.latV]=hm(this.latCur,this.latV,this.latMid,.09,t),Math.abs(this.latCur-r)<.002&&Math.abs(this.latV)<.01&&Math.abs(this.latMV)<.01&&(this.latCur=this.latMid=r,this.latV=this.latMV=0),this.roll=gn(this.roll,Oe(this.latV*.005,-.12,.12),10,t);let o=this.v*t,a=this.cur.s,c=this.cur.s+o;if(this.cur.branch){let p=this.cur.branch;c>=p.path.L?this.cur={path:this.main,branch:null,s:this.main.wrap(p.sB+(c-p.path.L))}:c<0?this.cur={path:this.main,branch:null,s:this.main.wrap(p.sA+c)}:this.cur.s=c}else{if(o>0)for(let p of this.branches){let x=this.main.wrap(p.sA-a);if(x<=o&&x>=0&&p.choice===1){this.cur={path:p.path,branch:p,s:o-x},this.hud.toast(lb(p.kind),"\u{1F308}"),Z.cheer(),c=this.cur.s;break}}this.cur.branch||(this.cur.s=this.main.wrap(c))}if(!this.cur.branch&&o>0)for(let p of this.signals)this.main.wrap(p.s-a)<=o&&p.state==="red"&&(p.state="green",p.g.userData.set("green"),p.armed=!1,Z.oops(),this.addCarrots(-3),this.hud.toast("Oops! Red light means STOP!","\u{1F6A6}"));if(this.shortcut&&!this.cur.branch&&o>0&&this.main.wrap(this.shortcut.s-a)<=o){this.od+=o,this.warp(),this.train.animate(t,this.v,this.t);return}this.od+=o,o>0&&this.state==="play"&&this.checkHazards(a,o),o>0&&this.cur.s<a&&(this.lap=(this.lap||0)+1);let l=this.cur.path.at(this.cur.s,sa),u=l.x+l.tz*this.latCur,h=l.y,f=l.z-l.tx*this.latCur;if(this.od>this.trailMax){let p=this.trailMax,x=this.od;for(let g=Math.ceil((p+1e-6)/ni)*ni;g<=x;g+=ni){let m=(g-(x-o))/(o||1);this.setTrail(g,an(this.lastPos.x,u,m),an(this.lastPos.y,h,m),an(this.lastPos.z,f,m))}this.trailMax=this.od}this.lastPos.set(u,h,f),this.placeTrain(t);let d=Math.abs(this.v);d>.6&&d<13&&(this.chuffAcc+=Math.abs(o),this.chuffAcc>4.5&&(this.chuffAcc=0,Z.chuff(Oe(1-d/14,.2,.8)))),this.train.animate(t,this.v,this.t)}placeTrain(){let t=this.train,e=fm,n=Ki;for(let r=0;r<t.vehicles.length;r++){let o=t.vehicles[r],a=o.userData.len,c=this.od-this.offsets[r];this.trailAt(c+a*.32,e),this.trailAt(c-a*.32,n),o.position.set((e.x+n.x)/2,(e.y+n.y)/2+.75,(e.z+n.z)/2);let l=0;if(this.jumpT!==null&&this.jumpT!==void 0){let u=(this.jumpT-r*.09)/.95;u>0&&u<1&&(l=Math.sin(u*Math.PI)*6.5)}o.position.y+=l,ra.set(e.x,e.y+.75+l,e.z),e.distanceToSquared(n)>.01&&o.lookAt(ra),this.roll&&o.rotateZ(this.roll*(r===0?1:.7)),r===0&&(this.locoPos.copy(o.position),this.locoFwd.set(e.x-n.x,0,e.z-n.z).normalize(),this.front.copy(o.position).addScaledVector(this.locoFwd,7))}let i=t.vehicles[t.vehicles.length-1];this.midPos.copy(this.locoPos).lerp(i.position,.5)}hasBusiness(t){return this.state!=="play"?!1:this.riders.some(e=>e.dest===t)?!0:t.waiting.some(e=>e.state==="waiting")&&this.seatFree.some(e=>e)}updateStations(t){let e=null;for(let n of this.stations){let i=this.hasBusiness(n),r=n.group.userData.ring;if(r.visible=i&&!this.dwell,r.visible){r.rotation.y+=t*1.5,r.material.opacity=.55+Math.sin(this.t*6)*.3;let l=1+Math.sin(this.t*4)*.06;r.scale.set(l,l,l),r.position.z=20}let o=this.locoPos.distanceTo(n.group.position)<160;for(let l of n.waiting)l.state==="waiting"&&(l.obj.userData.rig.mood=o?"wave":"look");if(!i||this.dwell||this.state!=="play")continue;let a=this.aheadMain(n.stopS),c=this.main.L-a;if((a<3&&Math.abs(this.v)<3.5||c<2)&&this.laneAt()===0&&this.lane===0){this.beginDwell(n);continue}a<340&&a>8&&this.lane!==0&&(e="station",a<(this.little?240:185)&&this.t-(this.steerT||0)>.25&&this.steer(-1)),a>500&&c>60&&(n.said=n.missed=!1),c>6&&c<60&&!n.missed&&(n.missed=!0,Z.oops(),this.hud.toast("Next time, the left track!","\u{1F501}"),this.mission&&!this.mission.done&&this.after(2500,()=>this.state==="play"&&!this.dwell&&this.makeShortcut(n)))}this.dwell&&this.updateDwell(t),this.stopPrompt=e,this.little&&this.state==="play"&&!this.dwell&&!this.stations.some(i=>this.hasBusiness(i)&&this.aheadMain(i.stopS)<260)&&this.lane!==1&&this.t-(this.steerT||0)>2&&this.steer(this.lane<1?1:-1)}beginDwell(t){this.v=0,this.dwell={st:t,t:0,queue:[],phase:"arrive"},this.throttle<0&&(this.throttle=0),this.throttle=0,this.hud.setThrottle(0),Z.bell();let e=this.riders.filter(o=>o.dest===t),n=this.dwell.queue;e.forEach(o=>n.push({type:"off",p:o}));let i=t.waiting.filter(o=>o.state==="waiting"),r=this.seatFree.filter(o=>o).length+e.length;for(let o of i){if(r<=0)break;n.push({type:"on",p:o}),r--}this.hud.hint(null)}updateDwell(t){let e=this.dwell;if(e.t+=t,e.busy||this.space.active)return;if(e.wait>0){e.wait-=t;return}if(e.t<.5)return;let n=e.queue.shift();if(n){e.busy=!0,n.type==="off"?this.hopOff(n.p,e.st,()=>{e.busy=!1,e.wait=.05}):this.hopOn(n.p,e.st,()=>{e.busy=!1,e.wait=.05});return}if(e.phase!=="ready"){if(this.delivered>=this.goal){this.finish(),this.dwell=null;return}if((!this.mission||this.mission.done)&&!e.started){e.started=!0,this.startMission(e.st);let i=e.st.waiting.filter(r=>r.state==="waiting");if(i.length){for(let r of i)e.queue.push({type:"on",p:r});e.wait=1.2;return}}e.phase="ready",e.readyT=0,Z.whistle(!0),this.hud.toast("All aboard! Go go go!","\u{1F682}")}e.readyT+=t,e.readyT>(this.little?1:.9)&&this.depart()}depart(){if(!this.dwell)return;let t=this.dwell.st;t.said=!0,t.missed=!0,this.dwell=null,this.throttle=2,this.v=Math.max(this.v,8),this.legStart(),this.hud.setThrottle(this.throttle),this.hud.hint(null)}hopOn(t,e,n){let i=this.seatFree.findIndex(o=>o);if(i<0)return n();this.seatFree[i]=!1,t.state="boarding",e.waiting=e.waiting.filter(o=>o!==t);let r=this.train.seats[i];t.seat=i,t.obj.userData.rig.mood="cheer",this.tween(t.obj,r,.5,5,()=>{t.state="riding",t.obj.userData.rig.mood="ride",t.obj.rotation.set(0,0,0),t.obj.scale.setScalar(t.size||1);let o=t.mission;o&&++o.boarded===o.members.length&&this.missionBoarded(o),t.balloon.position.set(2.3*(t.seat%2?1:-1),1.4,-.6),this.riders.push(t),Z.hop(),n()}),Z.boing()}hopOff(t,e,n){let i=t.mission;if(i&&i.type==="space"&&i.rocket&&e===i.dest){this.seatFree[t.seat]=!0,this.riders=this.riders.filter(a=>a!==t),t.state="rocket";let o=this.space.seatFor(t,i);if(t.balloon){let a=t.balloon;this.scene.attach(a),this.floaters=this.floaters||[],this.floaters.push({o:a,t:0}),t.balloon=null}t.obj.userData.rig.mood="cheer",this.tween(t.obj,o,.7,7,()=>{t.obj.scale.setScalar(t.spaceScale),t.obj.userData.rig.mood="wave",Z.hop(),this.addCarrots(1),++i.arrived===i.members.length&&this.space.launch(i,e),n()}),Z.boing();return}this.seatFree[t.seat]=!0,this.riders=this.riders.filter(o=>o!==t),t.state="leaving";let r=new Le;if(t.parents){let o=t.parents[0].position,a=t.parents[1].position;r.position.set((o.x+a.x)/2-1.2,1.3,(o.z+a.z)/2)}else r.position.set(7.4+(this.r()-.5)*2,1.3,-14+this.r()*10);e.group.add(r),t.balloon.position.set(.75,1.3,.25),this.tween(t.obj,r,.5,5,()=>{if(t.obj.userData.rig.mood="cheer",t.obj.rotation.y=-Math.PI/2,t.obj.scale.setScalar(t.size||1),t.parents){for(let l of t.parents)l.userData.rig.mood="cheer",l.rotation.y=Math.PI;let c=t.parents[0].getWorldPosition(new L);this.fx.hearts(c.x,c.y+3,c.z,24),setTimeout(()=>this.fx.hearts(c.x,c.y+3,c.z,16),600),setTimeout(()=>{for(let l of t.parents)this.fading.push({o:l,t:0})},2600)}let o=t.mission;o&&++o.arrived===o.members.length?this.missionDone(o,t):(this.addCarrots(2),this.fx.sparkle(t.obj.position.x,t.obj.position.y+3,t.obj.position.z,12),Z.hop());let a=t.balloon;this.scene.attach(a),this.floaters=this.floaters||[],this.floaters.push({o:a,t:0}),t.balloon=null,setTimeout(()=>{t.leaveT=0},1800),n()}),Z.boing()}tween(t,e,n,i,r){this.scene.attach(t);let o=t.position.clone(),a=t.quaternion.clone();this.tweens=this.tweens||[],this.tweens.push({obj:t,target:e,from:o,q0:a,t:0,dur:n,arc:i,cb:r})}updateTweens(t){if(!this.tweens)return;let e=fb,n=db;this.tweens=this.tweens.filter(i=>{i.t+=t/i.dur;let r=Math.min(1,i.t);return i.target.getWorldPosition(e),i.target.getWorldQuaternion(n),i.obj.position.lerpVectors(i.from,e,mi(r)),i.obj.position.y+=Math.sin(r*Math.PI)*i.arc,i.obj.quaternion.slerpQuaternions(i.q0,n,r),r>=1?(i.target.attach(i.obj),i.obj.position.set(0,0,0),i.obj.quaternion.identity(),i.cb&&i.cb(),!1):!0})}checkHazards(t,e){if(this.cur.branch)return;let n=7-this.offsets[0];for(let i of this.rows){if(i.passed||this.main.wrap(i.s-(t+n))>e)continue;i.passed=!0;let o=!1,a=this.jumpT!==null&&this.jumpT!==void 0&&this.jumpT<1.35;for(let c of i.items)if(c.state==="on"&&Math.abs(this.latCur-c.lat)<3){if(this.little&&a){let l=c.obj.position;this.fx.sparkle(l.x,l.y+4,l.z,18,{r:1,g:.9,b:.4},10),this.addCarrots(1),Z.tone(988,{type:"sine",peak:.07,rel:.18}),this.t-(this.wheeT||-99)>10&&(this.wheeT=this.t,this.hud.toast("Wheee! Over it!","\u{1F998}"));continue}if(this.t<(this.safeT||0))continue;o=!0,this.hitHazard(c)}!o&&i.items.some(c=>c.state==="on"&&!this.little)&&(this.dodged++,this.dodgeRun++,this.dodgeRun%5===0&&(this.addCarrots(5),Z.cheer(),this.hud.toast(`${this.dodgeRun} dodges in a row! +5`,"\u2B50")))}}hitHazard(t){let e=t.obj.position;if(this.turboT>0){t.state="fly",t.t=0,t.vel=new L((this.r()-.5)*18,22,0).addScaledVector(this.locoFwd,30),this.fx.confettiBurst(e.x,e.y+2,e.z,45,10),this.fx.sparkle(e.x,e.y+2,e.z,26,{r:1,g:.9,b:.3},12),Z.pop(),this.addCarrots(2),this.hud.toast("SMASH! Super speed!","\u{1F4A5}"),this.shake=.4;return}if(t.kind==="mud"){this.slowT=1.6;for(let i=0;i<8;i++)this.fx.puff(e.x+(this.r()-.5)*4,e.y+1,e.z+(this.r()-.5)*4,{vy:6,big:.8,color:{r:.45,g:.3,b:.15}});Z.boing(),this.hud.toast("Splash! Muddy!","\u{1F4A6}"),this.shake=.25;return}this.bonks++,this.dodgeRun=0,this.safeT=this.t+2.4,this.v*=.6,this.slowT=1,this.shake=.7,t.state="fly",t.t=0,t.vel=new L(0,16,0).addScaledVector(this.locoFwd,14).add(new L((this.r()-.5)*16,0,(this.r()-.5)*16)),t.alert&&(t.alert.visible=!1),Z.oops(),t.animal&&Z.animal(t.obj.userData.rig.sound),this.fx.sparkle(e.x,e.y+3,e.z,24,{r:1,g:1,b:.6},10);for(let i=0;i<5;i++)this.fx.puff(e.x,e.y+1,e.z,{vy:5,big:.85});let n=this.train.driver.userData.rig;if(n.mood="cheer",this.little){this.hud.toast("Oopsie!","\u{1F648}");return}if(this.addCarrots(-2),this.hearts--,this.hud.setHearts(this.hearts,this.maxHearts),this.hearts<=0){this.fail();return}this.hud.toast(this.hearts===1?"Last heart, be careful!":"Bonk!","\u{1F4A5}")}updateHazards(t){let e=null,n=!1,i=Math.max(95,Math.abs(this.v)*4.5);if(this.scanT-=t,this.scanT<=0&&this.state==="play"){this.scanT=3,this.hud.scoutSnap();for(let c of this.rows)this.aheadMain(c.s)<460&&(c.seen=!0)}for(let c of this.rows){let l=this.aheadMain(c.s),u=this.main.L-l;if(u<400&&u>0&&(c.passed=!0),c.passed&&u>90){for(let h of c.items)this.dropObj(h);c.dead=!0;continue}for(let h of c.items)if(h.t+=t,h.state==="on"){if(h.animal){let f=!!h.moving;if(Qo(h.obj,t,f),h.moving&&l<420){let p=Math.sin(h.t*h.speed+h.phase);h.lat=Oe(p*1.25,-1,1)*cn,h.lane=Oe(Math.round(1-h.lat/cn),0,2),this.placeHazard(h);let x=this.main.at(c.s,sa);h.obj.rotation.y=Math.atan2(x.tz,-x.tx)*(Math.cos(h.t*h.speed+h.phase)>0?1:-1)}let d=l<240&&!c.passed;h.alert&&(h.alert.visible=d,d&&h.alert.position.set(h.obj.position.x,h.obj.position.y+7+Math.sin(this.t*5)*.4,h.obj.position.z)),d&&l<190&&(n=!0)}}else if(h.state==="fly")h.vel.y-=40*t,h.obj.position.addScaledVector(h.vel,t),h.obj.rotation.x+=t*6,h.obj.rotation.z+=t*4,h.t>1.6&&(h.state="gone",h.obj.visible=!1);else if(h.state==="leaving"){let f=Math.min(1,h.t/1.2),d=this.main.at(c.s,sa),p=(2+26*f)*h.side;h.obj.position.set(h.from.x+d.tz*p,an(h.from.y,this.world.groundAt(h.from.x+d.tz*p,h.from.z-d.tx*p),f)+Math.sin(f*Math.PI)*5,h.from.z-d.tx*p),h.obj.rotation.y=Math.atan2(d.tz*h.side,-d.tx*h.side),Qo(h.obj,t,!0),f>=1&&(h.state="gone")}if(!c.passed&&l<i&&l>12&&!e){let h=c.items.filter(f=>f.state==="on"&&f.lane===this.lane);h.length&&(e={row:c,h:h[0],d:l})}}this.rows.some(c=>c.dead)&&(this.rows=this.rows.filter(c=>!c.dead));let r=!1;for(let c of this.rows){if(!c.herd||c.passed||!c.items.some(u=>u.state==="on"))continue;this.aheadMain(c.s)<230&&(r=!0,!c.warned&&this.state==="play"&&(c.warned=!0,_e("Animals on every track! Toot toot!",{ambient:!0,cooldown:16e3}),this.hud.toast("Toot the whistle!","\u{1F4EF}")))}let o=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let c of this.rows){if(c.passed)continue;let l=this.aheadMain(c.s);l>8&&l<54&&(o=!0)}this.hazJump=o,this.tootPrompt=n||r;let a=null;if(e&&this.state==="play"&&!this.dwell){let c=new Set(e.row.items.filter(h=>h.state==="on").map(h=>h.lane)),l=[0,1,2].filter(h=>!c.has(h)).sort((h,f)=>Math.abs(h-this.lane)-Math.abs(f-this.lane)),u=l.length?l[0]:this.lane;a=u<this.lane?"left":u>this.lane?"right":null}this.dodgePrompt=a}updateTrip(){let t=this.mission;if(!t||t.done||this.dwell||this.state!=="play"){this.hud.trip(null);return}(!this.legTo||this.legTo!==(t.boarded<t.members.length?t.from:t.dest))&&this.legStart(),this.hud.trip(this.legK(),this.legTo.place.icon)}setupStreaks(){this.streaks=[];let e=new Float32Array(336),n=new Float32Array(336);for(let r=0;r<56;r++){let o=Math.random()*Math.PI*2,a=.42+Math.random()*.5;this.streaks.push({ax:Math.cos(o)*a*1.6,ay:Math.sin(o)*a*.9,z:-8-Math.random()*70,len:.6+Math.random()*.8})}let i=new le;i.setAttribute("position",new ge(e,3)),i.setAttribute("color",new ge(n,3)),this.streakMat=new Zn({vertexColors:!0,transparent:!0,opacity:0,blending:Fe,depthWrite:!1,fog:!1}),this.streakObj=new Ps(i,this.streakMat),this.streakObj.frustumCulled=!1,this.streakObj.renderOrder=5,this.scene.add(this.streakObj),this.dustT=0}updateStreaks(t){let e=Math.max(0,this.v),n=this.turboT>0,i=this.camMode===3?0:Oe((e-17)/14,0,1)*.45+(n?.5:0);this.streakMat.opacity=gn(this.streakMat.opacity,i,4,t);let r=this.streakObj;if(r.visible=this.streakMat.opacity>.01,r.visible){r.position.copy(this.cam.position),r.quaternion.copy(this.cam.quaternion);let o=r.geometry.attributes.position.array,a=r.geometry.attributes.color.array,c=e*2.2+25;for(let l=0;l<this.streaks.length;l++){let u=this.streaks[l];u.z+=c*t,u.z>-4&&(u.z=-60-Math.random()*25);let h=u.z,f=u.z-u.len*(4+e*.35),d=l*6;o[d]=u.ax*-h,o[d+1]=u.ay*-h,o[d+2]=h,o[d+3]=u.ax*-f,o[d+4]=u.ay*-f,o[d+5]=f,a[d]=1,a[d+1]=n?.85+.15*Math.sin(l):1,a[d+2]=n?.6:1,a[d+3]=0,a[d+4]=0,a[d+5]=0}r.geometry.attributes.position.needsUpdate=!0,r.geometry.attributes.color.needsUpdate=!0}}updateRocket(t){let e=this.rocket;if(!e)return;let n=this.aheadMain(e.s),i=e.g.userData;if(e.t+=t,e.state==="wait")this.state==="play"&&n<520&&n>120&&(e.state="count",e.t=0,_e("Rocket launch! Five! Four! Three! Two! One! Blast off!"),this.hud.toast("Rocket launch! Look!","\u{1F680}"));else if(e.state==="count"){let r=5-Math.floor(e.t*.95);if(r!==e.shown&&r>=1&&(e.shown=r,this.hud.countdown(String(r)),Z.tone(660,{type:"sine",peak:.08,rel:.15})),e.t>5.3){e.state="fly",e.t=0,e.vy=0,i.flame.visible=!0,this.hud.countdown("BLAST OFF! \u{1F680}"),Z.whoosh(),Z.firework(),this.shake=.7,this.addCarrots(5);for(let o of this.riders)o.obj.userData.rig&&(o.obj.userData.rig.mood="cheer")}}else if(e.state==="fly"){e.vy+=t*(6+e.t*6),i.rocket.position.y+=e.vy*t,i.rocket.rotation.z=Math.min(.5,e.t*.02),i.flame.scale.set(1+Math.sin(this.t*40)*.12,1+Math.sin(this.t*33)*.2+Math.min(1.5,e.t*.1),1),i.light.intensity=3e5;let r=i.rocket.getWorldPosition(Ki);e.smoke=(e.smoke||0)-t,e.smoke<=0&&(e.smoke=.05,this.fx.puff(r.x+(this.r()-.5)*6,r.y-6,r.z+(this.r()-.5)*6,{vy:-4,vx:(this.r()-.5)*20,vz:(this.r()-.5)*20,big:3+Math.min(3,e.t*.4)})),e.t>26&&(e.state="gone",i.rocket.visible=!1,i.light.intensity=0)}else e.state==="gone"&&n>900&&this.main.L-n>700&&(e.state="wait",e.shown=0,i.rocket.position.y=3,i.rocket.rotation.z=0,i.rocket.visible=!0,i.flame.visible=!1)}updateCarrots(t){let e=this.carrotField,n=this.front;for(let r of e.items){if(!r.on)continue;let o=r.x-n.x,a=r.z-n.z,c=r.y-(n.y+2);o*o+a*a<13&&Math.abs(c)<(this.little?3.8:8)&&(r.on=!1,r.back=45,this.addCarrots(1),this.power=Math.min(1,this.power+.07),Z.carrot(),this.combo=this.t-(this.comboT||-9)<2?(this.combo||0)+1:1,this.comboT=this.t,this.combo>=3&&this.hud.combo(this.combo),this.combo===10&&(this.addCarrots(5,"Carrot party!"),this.hud.toast("CARROT PARTY! +5","\u{1F955}"),Z.fanfare(),this.fx.confettiBurst(r.x,r.y+2,r.z,70,12)),this.fx.sparkle(r.x,r.y,r.z,10,{r:1,g:.65,b:.15},8),this.power>=1&&!this.powerSaid&&(this.powerSaid=!0,this.hud.toast("Super Speed ready!","\u26A1")))}this.power<1&&(this.powerSaid=!1);let i=!1;if(this.little&&this.state==="play"&&!this.dwell)for(let r of e.items){if(!r.on||!r.high)continue;let o=this.aheadMain(r.s);if(o>14&&o<60){i=!0;break}}this.jumpPrompt=i||this.hazJump,this.pruneT=(this.pruneT||0)-t,this.pruneT<=0&&(this.pruneT=1,e.items=e.items.filter(r=>!r.temp||r.on&&this.aheadMain(r.s)<this.main.L-40)),e.update(t,this.locoPos);for(let r of this.bunches)r.on?(r.g.position.y+=Math.sin(this.t*1.3+r.s)*.01,r.g.rotation.y=Math.sin(this.t*.5+r.s)*.3):(r.back-=t,r.back<=0&&(r.on=!0,r.g.visible=!0))}updateDecor(t){this.updateTweens(t);for(let e of this.families){let n=e.g.position.distanceTo(this.locoPos);e.g.visible=n<200,e.g.visible&&(e.members.forEach((i,r)=>{let o=i.userData.rig;if(o&&(o.mood=n<90?e.jumpT>=0?"cheer":"wave":"look"),Di(i,t),e.jumpT>=0){let a=(e.jumpT-r*.12)/.6;i.position.y=a>0&&a<1?Math.sin(a*Math.PI)*(r>=2?2.2:1.4):0}}),e.jumpT>=0&&(e.jumpT+=t,e.jumpT>1.6&&(e.jumpT=-1)))}for(let e of this.critters)if(e.obj.visible&&(e.bunny?(Di(e.obj,t),e.hopT-=t,e.hopT<0&&e.jump<=0&&(e.hopT=1.5+Math.random()*3,e.jump=.01,e.obj.rotation.y+=(Math.random()-.5)*2)):Qo(e.obj,t,!1),e.jump>0)){e.jump+=t/.55;let n=Math.min(1,e.jump),i=um.set(Math.sin(e.obj.rotation.y),0,Math.cos(e.obj.rotation.y));e.bunny&&e.obj.position.addScaledVector(i,t*6),e.obj.position.distanceTo(e.home)>25&&(e.obj.rotation.y+=Math.PI);let r=this.world.groundAt(e.obj.position.x,e.obj.position.z);e.obj.position.y=r+Math.sin(n*Math.PI)*2.2,n>=1&&(e.jump=0)}for(let e of this.passengers)if(e.leaveT!==void 0){e.leaveT+=t;let n=e.leaveT/.6;e.obj.scale.setScalar(Math.max(.001,1-n)),n>=1&&(e.obj.parent&&e.obj.parent.remove(e.obj),e.leaveT=void 0,e.state="gone")}this.passengers=this.passengers.filter(e=>e.state!=="gone"),this.fading=(this.fading||[]).filter(e=>{e.t+=t;let n=e.t/.7;return e.o.position.y+=t*2,e.o.scale.setScalar(Math.max(.001,(e.s0||(e.s0=e.o.scale.x))*(1-n))),n>=1?(e.o.parent&&e.o.parent.remove(e.o),!1):!0}),this.floaters&&(this.floaters=this.floaters.filter(e=>(e.t+=t,e.o.position.y+=t*6,e.o.position.x+=Math.sin(e.t*2)*t*2,e.t>8?(e.o.parent&&e.o.parent.remove(e.o),!1):!0)))}cullFar(t){if(this.cullT=(this.cullT||0)-t,this.cullT>0)return;this.cullT=.2;let e=this.cam.position,n=this.camMode===3?380:this.app.renderer.userData.quality==="low"?230:300,i=n*n,r=l=>l.getWorldPosition(Ki).distanceToSquared(e)<i,o=28900,a=l=>l.getWorldPosition(Ki).distanceToSquared(e)<o;for(let l of this.critters)l.obj.visible=a(l.obj);this.chunks||(this.chunks=[],this.scene.traverse(l=>{l.userData.chunk&&(l.userData.wantsShadow=l.castShadow,this.chunks.push(l))}));let c=this.camMode===3||this.space&&this.space.active?620:this.app.renderer.userData.quality==="low"?350:this.app.renderer.userData.tv||this.app.renderer.userData.mobile?410:470;for(let l of this.chunks){let u=l.boundingSphere,h=u.center.distanceTo(e)-u.radius;l.visible=h<c,l.userData.wantsShadow&&(l.castShadow=h<110)}for(let l of this.passengers)l.state!=="riding"&&l.state!=="rocket"&&(l.obj.visible=this.space&&this.space.active||a(l.obj));for(let l of this.rows){let u=this.aheadMain(l.s),h=u<600||this.main.L-u<120;for(let f of l.items)(f.state==="on"||f.state==="leaving")&&(f.obj.visible=h&&r(f.obj))}}updateCamera(t){let e=this.space.active&&this.space.pose;if(e){if(this.camPos.copy(e.pos),this.camLook.copy(e.look),this.cam.position.copy(e.pos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let p=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*p,this.cam.position.y+=(Math.random()-.5)*p}this.cam.up.copy(e.up),this.cam.lookAt(e.look),this.fov=e.fov,this.cam.near!==2&&(this.cam.near=2),(Math.abs(this.cam.fov-e.fov)>.01||this.cam.near!==2)&&(this.cam.fov=e.fov,this.cam.updateProjectionMatrix());return}let n=this.locoPos,i=this.locoFwd,r=um.set(i.z,0,-i.x),o=Math.abs(this.v),a=hb,c=ub,l=3.2;if(this.state==="finish"){let p=this.t*.25;a.set(this.midPos.x+Math.cos(p)*55,this.midPos.y+22,this.midPos.z+Math.sin(p)*55),c.copy(this.midPos).y+=4,l=2}else if(this.dwell)a.copy(this.midPos).addScaledVector(r,-30).addScaledVector(i,-2),a.y+=24,c.copy(this.midPos).addScaledVector(r,7),c.y+=1,l=2.2;else if(this.camMode===1)a.copy(n).addScaledVector(i,-62),a.y+=48,c.copy(n).addScaledVector(i,30);else if(this.camMode===3)a.copy(this.midPos).addScaledVector(i,6+o*.6),a.y+=190+o*2,c.copy(this.midPos).addScaledVector(i,6+o*.6),l=2.4;else if(this.camMode===4)this.train.vehicles[0].localToWorld(a.set(-2.2,7.2,-.4)),c.copy(a).addScaledVector(i,70).addScaledVector(r,1.6),c.y-=7,l=30;else if(this.camMode===2)a.copy(n).addScaledVector(r,-26).addScaledVector(i,10),a.y+=5,c.copy(this.midPos),c.y+=3;else{let p=ra.copy(n).addScaledVector(r,-this.latCur*.55),x=this.cam.aspect<1?1:0;a.copy(p).addScaledVector(i,-(30+o*.45)-x*4),a.y+=17+o*.16+x*(20+o*.25),c.copy(p).addScaledVector(i,28+o*1-x*(6+o*.3)),c.y+=1.5;let g=this.skyWatch&&this.skyWatch.lookAt();g&&(Ki.copy(g),Ki.y=Math.min(Ki.y,n.y+60),c.lerp(Ki,.3));let m=this.rocket;if(m&&(m.state==="count"||m.state==="fly"&&m.t<9)){let y=m.g.userData.rocket.getWorldPosition(Ki);y.y=Math.min(y.y+30,n.y+70),c.lerp(y,.22)}}if(this.state==="intro"){let p=mi(Oe((this.introT-.6)/3.4,0,1)),x=ra.copy(n);x.y+=1300,x.addScaledVector(i,-60),this.camPos.lerpVectors(x,a,p),this.camLook.copy(c)}else this.camSnap?(this.camSnap=!1,this.camPos.copy(a),this.camLook.copy(c)):(this.camPos.x=gn(this.camPos.x,a.x,l,t),this.camPos.y=gn(this.camPos.y,a.y,l,t),this.camPos.z=gn(this.camPos.z,a.z,l,t),this.camLook.x=gn(this.camLook.x,c.x,l*1.6,t),this.camLook.y=gn(this.camLook.y,c.y,l*1.6,t),this.camLook.z=gn(this.camLook.z,c.z,l*1.6,t));let u=this.world.groundAt(this.camPos.x,this.camPos.z);this.camPos.y<u+3&&(this.camPos.y=u+3);let h=this.camMode===4&&!this.dwell&&this.state==="play"?.35:2;if(this.cam.near!==h&&(this.cam.near=h,this.cam.updateProjectionMatrix()),this.cam.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-t*2.2);let p=this.shake*this.shake*.9;this.cam.position.x+=(Math.random()-.5)*p,this.cam.position.y+=(Math.random()-.5)*p,this.cam.position.z+=(Math.random()-.5)*p}let f=this.camMode===3&&this.state==="play"&&!this.dwell;if(this.satK=gn(this.satK||0,f?1:0,3,t),f!==this.satOn&&(this.satOn=f,document.body.classList.toggle("satcam",f)),this.cam.up.set(0,1,0).lerp(ra.copy(i).setY(0).normalize(),this.satK).normalize(),this.cam.lookAt(this.camLook),f&&(this.satAltT=(this.satAltT||0)-t,this.satAltT<=0)){this.satAltT=.25;let p=this.level,x=p.lat-n.z/111320,g=p.lon+n.x/(111320*Math.cos(p.lat*Math.PI/180));pb().textContent=`${x.toFixed(4)}\xB0${x>=0?"N":"S"}  ${Math.abs(g).toFixed(4)}\xB0${g>=0?"E":"W"}  \xB7  ${Math.round(this.camPos.y-n.y)} m up`}let d=f?44:56+(this.turboT>0?16:o*.12);this.fov=gn(this.fov,d,3,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}finish(){this.state="finish",this.finishT=0,this.throttle=1,this.hud.hint(null),Z.fanfare(),_e("Hooray! Every mission complete! You are a super train driver!"),this.hud.toast("You did it!","\u{1F3C6}")}fail(){this.state="finish",this.failed=!0,this.finishT=0,this.hud.hint(null),Z.oops(),_e("Oh no! Out of hearts! Let\u2019s try again!"),this.hud.toast("Out of hearts!","\u{1F494}")}updateFinish(t){if(this.finishT+=t,this.failed){this.finishT>3.2&&this.state==="finish"&&(this.state="results",this.app.results(this,{fail:!0,stars:0,carrots:0,carrotsGot:this.carrotsGot,time:this.time,par:0,bonks:this.bonks,delivered:this.delivered}));return}if(this.fwT=(this.fwT||0)-t,this.fwT<0){this.fwT=.35+Math.random()*.4;let e=Math.random()*6.28,n=this.midPos;this.fx.firework(n.x+Math.cos(e)*60,n.y+50+Math.random()*30,n.z+Math.sin(e)*60),Z.firework()}if(this.finishT>6&&this.state==="finish"){this.state="results";let e=this.level,n=e.par*1.35*(this.hard?.85:1)*(this.little?1.4:1),i=1+(this.carrotsGot>=e.carrotGoal?1:0)+(this.bonks<=(this.little?99:3)?1:0),r=this.save,o=r.stars[e.id]||0;r.stars[e.id]=Math.max(o,i),r.carrots+=this.carrots,(!r.best[e.id]||this.time<r.best[e.id])&&(r.best[e.id]=Math.round(this.time)),r.postcards.includes(e.id)||r.postcards.push(e.id),xi(),this.app.results(this,{stars:i,carrots:this.carrots,carrotsGot:this.carrotsGot,time:this.time,par:n,newBest:i>o,bonks:this.bonks,dodged:this.dodged})}}dispose(){this.disposed=!0;for(let t of this._timers)clearTimeout(t);this._timers.length=0,this.unsub&&this.unsub(),this.satEvent.dispose(),this.skyWatch.dispose(),this.space.dispose(),document.body.classList.remove("satcam"),this.cam.up.set(0,1,0),this.train.dispose()}};function cb(s){return 1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2)}function lb(s){return{carrots:"Carrot Lane!",beach:"Beach Run!",oasis:"Oasis Loop!",canyon:"Canyon Cutoff!",blossom:"Blossom Lane!",tortoise:"Tortoise Trail!",lights:"Starlight Loop!"}[s]||"Secret path!"}var sa={},um=new L,fm=new L,Ki=new L,ra=new L,hb=new L,ub=new L,fb=new L,db=new We,pb=()=>document.getElementById("satAlt");var dm=45,pm={station:.36,telescope:.6,camera:.5,weather:.5},Tf=s=>106+s*.022;function Kl(s,t,e=1){let n=Zi.degToRad(s),i=Zi.degToRad(t);return new L(Math.cos(n)*Math.sin(i)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(i)*e)}var Ql=class{constructor(t){this.renderer=t,this.scene=new Yn,this.scene.background=new vt(329752),this.camera=new Ve(40,1,1,5e4),this.camera.position.set(0,0,330),this.earth=new ut,this.scene.add(this.earth),this.q=new We,this.qWant=new We,this.spin=0,this.camDist=330,this.camWant=330,this.offsetX=0,this.offsetXWant=0,this.t=0;let e=new L(-.5,.45,.75).normalize();this.mat=new Ne({uniforms:{map:{value:null},uSun:{value:e},uHas:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vObj; varying vec3 vView;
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
        }`}),this.sphere=new Ot(new $t(100,96,64),this.mat),this.earth.add(this.sphere);let n=qt(1024,512),i=n.getContext("2d"),r=i.createImageData(1024,512),o=gi(5);for(let p=0;p<512;p++)for(let x=0;x<1024;x++){let g=x/1024,m=Un(o,x/70,p/50,5)*(1-g)+Un(o,(x-1024)/70,p/50,5)*g,y=(p*1024+x)*4,M=Math.max(0,Math.min(1,(m-.04)*3.2));r.data[y]=r.data[y+1]=r.data[y+2]=255,r.data[y+3]=M*200}i.putImageData(r,0,0),this.clouds=new Ot(new $t(101.6,64,48),new Mn({map:te(n),transparent:!0,depthWrite:!1,opacity:.85})),this.earth.add(this.clouds);let a=new Lo(16777215,.6),c=new Ti(16777215,2.2);c.position.copy(e).multiplyScalar(500),this.scene.add(a,c);let l=new Ot(new $t(112,64,48),new Ne({side:sn,transparent:!0,depthWrite:!1,blending:Fe,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN; varying vec3 vV; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vV)), 2.2) * 2.6; gl_FragColor = vec4(vec3(0.3,0.6,1.0)*i, i); }"}));this.scene.add(l);let u=new Float32Array(3e3*3),h=ye(3);for(let p=0;p<3e3;p++){let x=new L(h()-.5,h()-.5,h()-.5).normalize().multiplyScalar(8e3+h()*4e3);u.set([x.x,x.y,x.z],p*3)}let f=new le;f.setAttribute("position",new ge(u,3)),this.scene.add(new ci(f,new wi({map:Ln(),size:2.2,sizeAttenuation:!1,transparent:!0,depthWrite:!1}))),this.ringGroup=new ut,this.ringGroup.rotation.set(.35,0,.18),this.scene.add(this.ringGroup);let d=new Ot(new Pe(132,.5,8,200),new Rt({color:16765503,emissive:16752640,emissiveIntensity:.5,metalness:.6,roughness:.3}));d.rotation.x=Math.PI/2,this.ringGroup.add(d),this.pins=[],this.pinGroup=new ut,this.earth.add(this.pinGroup),this.setLook({}),this.simBase=Date.now(),this.simT0=0,this.simRate=dm,this.follow=-1,this.satGroup=new ut,this.earth.add(this.satGroup),this.sats=Qn.map(p=>{let x=Or(p.kind,p.color);x.scale.setScalar(pm[p.kind]);let g=180,m=new le;m.setAttribute("position",new ge(new Float32Array(g*3),3)),m.setAttribute("color",new ge(new Float32Array(g*4),4));let y=new as(m,new Zn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Fe}));y.frustumCulled=!1;let M=mb(p);return this.satGroup.add(x,y,M),{S:p,obj:x,line:y,N:g,tag:M,pos:{}}}),this.lineT=0,bl().then(p=>{try{this.earthPix={d:p.getContext("2d").getImageData(0,0,p.width,p.height).data,w:p.width,h:p.height}}catch{}let x=te(p,{aniso:8});x.generateMipmaps=!0,this.mat.uniforms.map.value=x,this.mat.uniforms.uHas.value=1})}setLook(t){this.orbitTrain&&(this.ringGroup.remove(this.orbitTrain.group),this.orbitTrain.dispose());let e=new gs({...t,count:Math.min(2,t.count||2)});e.group.scale.setScalar(.42),this.ringGroup.add(e.group),this.orbitTrain=e}setPins(t,e){this.pinGroup.clear(),this.pins=t.map((n,i)=>{let r=new ut,o=Kl(n.lat,n.lon,100);r.position.copy(o),r.lookAt(o.clone().multiplyScalar(2));let a=e[i],c=a.locked?9081766:a.stars?16763176:16736168,l=new Ot(new Mt(.25,.25,6,8).rotateX(Math.PI/2),new Rt({color:16777215}));l.position.z=3;let u=new Ot(new $t(1.8,20,14),new Rt({color:c,emissive:c,emissiveIntensity:.6,roughness:.3}));u.position.z=6.5;let h=new vn(new mn({map:Ln(),color:c,transparent:!0,depthWrite:!1,blending:Fe}));h.scale.set(9,9,1),h.position.z=6.5;let f=new Ot(new qi(2.4,3,32),new Ye({color:c,transparent:!0,opacity:.8,side:Re,depthWrite:!1}));return f.position.z=.3,r.add(l,u,h,f),r.userData={head:u,ring:f,halo:h,i},this.pinGroup.add(r),r})}focus(t,e,{offsetX:n=0,dist:i=330}={}){let r=Zi.degToRad(t),o=Zi.degToRad(e),a=new We().setFromAxisAngle(new L(0,1,0),-o),c=new We().setFromAxisAngle(new L(1,0,0),r);this.qWant.copy(c).multiply(a),this.camWant=i,this.offsetXWant=n,this.idle=!1}idleSpin(){this.idle=!0,this.camWant=380,this.offsetXWant=0}update(t,e=-1){if(this.t+=t,this.idle&&(this.spin+=t*.12,this.qWant.setFromEuler(new pn(.35,this.spin,0))),this.follow>=0){let i=this.sats[this.follow].pos;i.lat!==void 0&&this.focus(i.lat,i.lon,{offsetX:this.followOffset||0,dist:270})}this.q.slerp(this.qWant,1-Math.exp(-t*3.2)),this.earth.quaternion.copy(this.q),this.clouds.rotation.y+=t*.01,this.camDist=gn(this.camDist,this.camWant,2.6,t),this.offsetX=gn(this.offsetX,this.offsetXWant,3,t),this.camera.position.set(this.offsetX,0,this.camDist),this.camera.lookAt(this.offsetX,0,0),this.pins.forEach((i,r)=>{let o=r===e,a=o?1.6+Math.sin(this.t*5)*.15:1;i.scale.setScalar(gn(i.scale.x,a,8,t)),i.userData.head.position.z=6.5+(o?Math.abs(Math.sin(this.t*4))*2.5:0),i.userData.halo.position.z=i.userData.head.position.z,i.userData.ring.scale.setScalar(1+(this.t*.8+r*.3)%1*1.5),i.userData.ring.material.opacity=.8*(1-(this.t*.8+r*.3)%1)}),this.updateSats(t);let n=this.orbitTrain;if(n){let i=this.t*.18,r=132,o=n.offsets();n.vehicles.forEach((a,c)=>{let l=i-o[c]*.42/r;a.position.set(Math.cos(l)*r,.5/.42,-Math.sin(l)*r).divideScalar(.42);let u=l+.01;a.lookAt(new L(Math.cos(u)*r,.5/.42,-Math.sin(u)*r).divideScalar(.42))}),n.animate(t,12,this.t)}}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}simTime(){return this.simBase+(this.t-this.simT0)*1e3*this.simRate}realTime(t){t!==(this.simRate===1)&&(this.simBase=t?Date.now():this.simTime(),this.simT0=this.t,this.simRate=t?1:dm,this.lineT=0)}isWater(t,e){let n=this.earthPix;if(!n)return null;let i=Math.max(-85,Math.min(85,t))*Math.PI/180,r=Math.floor((e+180)/360*n.w)%n.w,o=Math.floor((.5-Math.log(Math.tan(Math.PI/4+i/2))/(2*Math.PI))*n.h),a=0;for(let[c,l]of[[0,0],[3,0],[-3,0],[0,3],[0,-3]]){let u=(Math.min(n.h-1,Math.max(0,o+l))*n.w+(r+c+n.w)%n.w)*4,h=n.d[u],f=n.d[u+1],d=n.d[u+2];d>h+6&&d>=f-12&&h+f+d<420&&a++}return a>=3}satInfo(t){let e=this.sats[t],n=$s(e.S.el,Date.now());return{...e.S,lat:n.lat,lon:n.lon,alt:n.alt,period:n.period,place:Bl(n.lat,n.lon,(i,r)=>this.isWater(i,r))}}updateSats(t){let e=this.simTime(),n={},i=this.earth.quaternion;for(let[r,o]of this.sats.entries()){$s(o.S.el,e,o.pos);let a=Kl(o.pos.lat,o.pos.lon,Tf(o.pos.alt));$s(o.S.el,e+2e4,n);let c=Kl(n.lat,n.lon,Tf(n.alt));o.obj.position.copy(a);let l=a.clone().applyQuaternion(i),u=c.clone().applyQuaternion(i);o.obj.up.copy(l).normalize(),o.obj.lookAt(u);let h=r===this.follow,f=pm[o.S.kind]*(h?1.7:1);o.obj.scale.setScalar(gn(o.obj.scale.x,f,6,t)),kr(o.obj,this.t),o.tag.position.copy(a).multiplyScalar(1+6/a.length()*(h?1.6:1)),o.tag.scale.set(h?15:7,h?3.75:1.75,1),o.tag.material.opacity=this.follow<0||h?1:.45,o.line.material.opacity=this.follow<0?.55:h?1:.18}if(this.lineT-=t,!(this.lineT>0)){this.lineT=.5;for(let r of this.sats){let o=r.pos.period*6e4,a=r.line.geometry.attributes.position,c=r.line.geometry.attributes.color,l=new vt(r.S.color);for(let u=0;u<r.N;u++){let h=u/(r.N-1);$s(r.S.el,e+(h-.35)*o,n);let f=Kl(n.lat,n.lon,Tf(n.alt));a.setXYZ(u,f.x,f.y,f.z);let d=h<.35?Math.pow(h/.35,2):1-Math.pow((h-.35)/.65,.7);c.setXYZW(u,l.r,l.g,l.b,d)}a.needsUpdate=c.needsUpdate=!0}}}pinWorld(t){return this.pins[t].userData.head.getWorldPosition(new L)}};function mb(s){let t=qt(512,128),e=t.getContext("2d");e.font="600 56px Fredoka, sans-serif";let n=`${s.emoji} ${s.name}`,i=Math.min(500,e.measureText(n).width+50);e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.roundRect((512-i)/2,20,i,88,44),e.fill(),e.fillStyle="#"+new vt(s.color).getHexString(),e.fillRect((512-i)/2+30,98,i-60,6),e.fillStyle="#2a1f5c",e.textAlign="center",e.textBaseline="middle",e.fillText(n,256,66);let r=new vn(new mn({map:te(t),transparent:!0,depthWrite:!1}));return r.center.set(.5,0),r.renderOrder=5,r}var mm=[{cat:"engine",label:"Engine",items:Object.keys(ji).map((s,t)=>({v:s,cost:t<2?0:s==="gold"?120:25+t*5,swatch:ji[s]}))},{cat:"cars",label:"Cars",items:Object.keys(ji).map((s,t)=>({v:s,cost:s==="blue"||s==="red"?0:s==="gold"?100:20+t*4,swatch:ji[s]}))},{cat:"chimney",label:"Chimney",items:[{v:"classic",cost:0,icon:"\u{1F3A9}"},{v:"funnel",cost:30,icon:"\u{1F366}"},{v:"tall",cost:30,icon:"\u{1F56F}\uFE0F"},{v:"star",cost:80,icon:"\u2B50"},{v:"gold",cost:60,icon:"\u{1F451}"}]},{cat:"count",label:"Cars",items:[{v:1,cost:0,icon:"1\uFE0F\u20E3"},{v:2,cost:0,icon:"2\uFE0F\u20E3"},{v:3,cost:60,icon:"3\uFE0F\u20E3"},{v:4,cost:150,icon:"4\uFE0F\u20E3"}]},{cat:"face",label:"Face",items:[{v:!0,cost:0,icon:"\u{1F60A}"},{v:!1,cost:0,icon:"\u2699\uFE0F"}]},{cat:"driver",label:"Driver",items:[{v:"white",cost:0,icon:"\u{1F430}"},{v:"brown",cost:20,icon:"\u{1F90E}"},{v:"grey",cost:20,icon:"\u{1FA76}"},{v:"pink",cost:30,icon:"\u{1F338}"},{v:"choc",cost:30,icon:"\u{1F36B}"}]}],th=class{constructor(){this.scene=new Yn;let t=qt(4,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fd3ff"),n.addColorStop(.6,"#d7f0ff"),n.addColorStop(1,"#fff4e0"),e.fillStyle=n,e.fillRect(0,0,4,256),this.scene.background=te(t),this.camera=new Ve(36,1,1,2e3),this.scene.add(new Ds(16777215,11584734,1.2));let i=new Ti(16777215,2.6);i.position.set(40,60,30),i.castShadow=!0,i.shadow.mapSize.set(1024,1024);let r=i.shadow.camera;r.left=r.bottom=-40,r.right=r.top=40,this.scene.add(i);let o=new Ti(16767472,1.2);o.position.set(-40,20,-40),this.scene.add(o),this.table=new ut;let a=new Ot(new Mt(34,35,2,64),new Rt({color:16777215,roughness:.4}));a.position.y=-1,a.receiveShadow=!0,this.table.add(a);let c=new Ot(new Pe(34.2,.6,8,64),new Rt({color:16743107,emissive:16743107,emissiveIntensity:.3}));c.rotation.x=Math.PI/2,c.position.y=-.4,this.table.add(c);let l=new Rt({color:13225686,metalness:.8,roughness:.3});for(let h of[-1.5,1.5]){let f=new Ot(new He(.4,.5,66),l);f.position.set(h,.5,0),this.table.add(f)}for(let h=-32;h<=32;h+=1.8){let f=new Ot(new He(4.8,.36,.9),new Rt({color:8014378}));f.position.set(0,.18,h),this.table.add(f)}this.scene.add(this.table),this.sparkles=new ci(new le,new wi({map:Ln(),size:3,transparent:!0,depthWrite:!1,blending:Fe,color:16773800}));let u=new Float32Array(360);for(let h=0;h<120;h++)u.set([(Math.random()-.5)*120,Math.random()*50,(Math.random()-.5)*120-20],h*3);this.sparkles.geometry.setAttribute("position",new ge(u,3)),this.scene.add(this.sparkles),this.t=0,this.pop=1}setLook(t){this.train&&(this.table.remove(this.train.group),this.train.dispose()),this.train=new gs(t);let e=this.train.offsets(),n=e[e.length-1]+this.train.vehicles[this.train.vehicles.length-1].userData.len/2;this.train.vehicles.forEach((i,r)=>{i.position.set(0,.75,n/2-e[r])}),this.table.add(this.train.group),this.pop=0}update(t){this.t+=t,this.table.rotation.y+=t*.35,this.pop=Math.min(1,this.pop+t*3);let e=1+Math.sin(this.pop*Math.PI)*.06;this.train&&(this.train.group.scale.set(e,e,e),this.train.animate(t,4,this.t)),this.sparkles.rotation.y+=t*.05,this.camera.position.set(-18,28,78),this.camera.lookAt(-14,4,0)}setSize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var eh="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",nh=class{constructor(t,{samples:e=4}={}){this.R=t,this.on=!0,this.bloom=!0,this.strength=.55,this.threshold=.82,this.vignette=.28;let n={type:In,depthBuffer:!1,stencilBuffer:!1};this.samples=e,this.rt=new dn(4,4,{type:In,samples:e,depthBuffer:!0,stencilBuffer:!1}),this.mips=[0,1,2].map(()=>new dn(4,4,n)),this.ups=[0,1].map(()=>new dn(4,4,n)),this.cam=new Fs(-1,1,1,-1,0,1),this.quad=new Ot(new nn(2,2)),this.quad.frustumCulled=!1,this.scene=new Yn,this.scene.add(this.quad),this.bright=new Ne({uniforms:{tSrc:{value:null},uTexel:{value:new ct},uThr:{value:1},uExp:{value:1}},vertexShader:eh,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uExp; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
                 + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          c = min(c * 0.25 * uExp, vec3(16.0));
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float k = smoothstep(uThr, uThr * 1.6, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.down=new Ne({uniforms:{tSrc:{value:null},uTexel:{value:new ct}},vertexShader:eh,fragmentShader:`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          gl_FragColor = vec4(c / 8.0, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.up=new Ne({uniforms:{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ct}},vertexShader:eh,fragmentShader:`uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec2 t = uTexel;
          vec3 c = texture2D(tSrc, vUv + vec2(-2.0, 0.0) * t).rgb + texture2D(tSrc, vUv + vec2(2.0, 0.0) * t).rgb
                 + texture2D(tSrc, vUv + vec2(0.0, -2.0) * t).rgb + texture2D(tSrc, vUv + vec2(0.0, 2.0) * t).rgb;
          c += (texture2D(tSrc, vUv + vec2(-1.0, -1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * t).rgb
              + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * t).rgb) * 2.0;
          gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
        }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.final=new Ne({uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:.5},uVig:{value:.3},uSat:{value:1.08},uAspect:{value:1},uTexel:{value:new ct},uSharp:{value:.45},uPop:{value:1}},vertexShader:eh,fragmentShader:`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; uniform float uVig; uniform float uSat; uniform float uAspect;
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
        }`,depthTest:!1,depthWrite:!1})}setSize(t,e){t=Math.max(4,Math.floor(t)),e=Math.max(4,Math.floor(e)),this.w=t,this.h=e,this.rt.setSize(t,e);let n=t,i=e;for(let r=0;r<3;r++)n=Math.max(2,Math.floor(n/(r===0?4:2))),i=Math.max(2,Math.floor(i/(r===0?4:2))),this.mips[r].setSize(n,i),r<2&&this.ups[r].setSize(n,i);this.final.uniforms.uAspect.value=t/e,this.final.uniforms.uTexel.value.set(1/t,1/e)}setSamples(t){if(t===this.samples)return;this.samples=t;let e=this.rt.width,n=this.rt.height;this.rt.dispose(),this.rt=new dn(e,n,{type:In,samples:t,depthBuffer:!0,stencilBuffer:!1})}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e){let n=this.R,i=n.getDrawingBufferSize(gb);(i.x!==this.w||i.y!==this.h)&&this.setSize(i.x,i.y);let r=n.autoClear;n.setRenderTarget(this.rt),n.render(t,e);let o=this.final.uniforms;if(!this.bloom){o.tScene.value=this.rt.texture,o.tBloom.value=this.mips[0].texture,o.uStrength.value=0,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r;return}let a=this.bright.uniforms;a.tSrc.value=this.rt.texture,a.uTexel.value.set(1/this.w,1/this.h),a.uThr.value=this.threshold,a.uExp.value=n.toneMappingExposure,this.pass(this.bright,this.mips[0]);for(let c=1;c<3;c++){let l=this.mips[c-1];this.down.uniforms.tSrc.value=l.texture,this.down.uniforms.uTexel.value.set(1/l.width,1/l.height),this.pass(this.down,this.mips[c])}this.up.uniforms.tSrc.value=this.mips[2].texture,this.up.uniforms.tAdd.value=this.mips[1].texture,this.up.uniforms.uTexel.value.set(1/this.mips[2].width,1/this.mips[2].height),this.pass(this.up,this.ups[1]),this.up.uniforms.tSrc.value=this.ups[1].texture,this.up.uniforms.tAdd.value=this.mips[0].texture,this.up.uniforms.uTexel.value.set(1/this.ups[1].width,1/this.ups[1].height),this.pass(this.up,this.ups[0]),o.tScene.value=this.rt.texture,o.tBloom.value=this.ups[0].texture,o.uStrength.value=this.strength,o.uVig.value=this.vignette,this.pass(this.final,null),n.autoClear=r}dispose(){for(let t of[this.rt,...this.mips,...this.ups])t.dispose()}},gb=new ct;var gm=["Tip: steer onto the left track for glowing stations \u2014 the train brakes in by itself!","Tip: toot the horn to wave at animals on the tracks!","Tip: collect golden carrots to charge up SUPER SPEED \u26A1","Tip: watch for the bubble rocket behind the station on Space Missions \u{1F680}","Tip: balloons beside the line pop with confetti when you toot!","Tip: press the camera button to ride in the driver\u2019s seat or look from space!","Every place is built from real satellite photos and real hills on Earth!"],Br=/BunnyExpressTV|SHIELD|Android TV|AFT|BRAVIA|GoogleTV/i.test(navigator.userAgent)||/[?&]tv\b/.test(location.search),Af=!Br&&(!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches)||/[?&]touch\b/.test(location.search)),Rf=class{constructor(){let t=$("gl");this.renderer=new ml({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});let e=this.renderer;e.outputColorSpace=Xe,e.toneMapping=No,e.toneMappingExposure=1.02,e.shadowMap.enabled=!0,e.shadowMap.type=Sc;let n=/Mali-[GT][0-7]\d\b|Adreno \(TM\) [1-5]\d\d\b/i.test(this.gpuName())||/[?&]lite/.test(location.search);if(e.userData={quality:n?"low":"high",tv:Br,mobile:Af},Ou.lite=n,this.isTV=Br,this.goodRuns=0,Br){let r=window.devicePixelRatio||1,o=Math.max(1,window.innerHeight*r);this.maxDpr=Math.min(r,2)*Math.min(1,1080/o);let a=Math.max(1,window.innerHeight*this.maxDpr);this.minScale=Math.min(1,720/a),this.scale=Math.min(1,900/a)}else this.maxDpr=Math.min(window.devicePixelRatio||1,2),this.minScale=Af?.75:.7,this.scale=1;if(this.camera=new Ve(56,1,2,6e4),this.post=/[?&]post/.test(location.search)?new nh(e,{samples:n||Br?2:4}):null,this.post&&(this.post.on=!/[?&]nopost/.test(location.search)),this.hud=new Vl,this.nav=new Gl,this.globe=new Ql(e),this.garage=null,this.album=new Wl(this),H0(),this.mode="boot",this.level=-1,this.sel=0,this.who=null,this.frames=[],this.sDt=0,/[?&]fps/.test(location.search)){let r=document.createElement("div");r.id="perfbox",r.style.cssText="position:fixed;left:4px;top:4px;z-index:99;font:11px monospace;color:#fff;background:#0009;padding:3px 6px;max-width:96vw;pointer-events:none;border-radius:6px",document.body.appendChild(r)}Br?(document.body.classList.add("tv"),kn.lastDevice="remote"):Af&&document.body.classList.add("touch");let i=ys();Z.musicOn=i.music,Z.sfxOn=i.sfx,Z.voiceOn=i.voice!==!1,window.addEventListener("resize",()=>this.resize()),this.resize(),kn.on(()=>Z.unlock()),window.addEventListener("pointerdown",()=>Z.unlock(),{once:!1,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.game&&!this.game.paused&&this.game.state==="play"&&this.pause(this.game),Z.ctx&&(document.hidden?Z.ctx.suspend():Z.ctx.resume())}),window.onHidden=()=>{this.game&&this.game.state==="play"&&!this.game.paused&&this.pause(this.game),Z.ctx&&Z.ctx.state==="running"&&Z.ctx.suspend()},window.onShown=()=>{this.last=performance.now(),Z.ctx&&Z.ctx.state==="suspended"&&Z.ctx.resume()},this.last=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),this.boot(),window.BX=this}gpuName(){try{let t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{return""}}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.maxDpr*this.scale),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.globe.setSize(t,e),this.garage&&this.garage.setSize(t,e),this.viewH=e*this.maxDpr*this.scale}async boot(){yi("loading"),$("loadTip").textContent="Every place in this game is a real place on Earth, seen from space!",$("loadPlace").textContent="Getting the train ready\u2026";let t=0;await Promise.race([bl(()=>this.progress(++t/64)),Ir(9e3)]),this.progress(1),await Ir(200),this.title()}progress(t){$("loadFill").style.width=`${Math.round(t*100)}%`,$("loadTrain").style.left=`calc(${Math.round(t*100)}% - 2.5em)`}title(){this.mode="title",this.globe.idleSpin(),this.globe.setPins(Wn,Wn.map(()=>({}))),yi("title");let t=$("profileCards");t.innerHTML="";let e={addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"},n=df.map(l=>{let u=xs(l.id),h=document.createElement("button");return h.className="card",h.innerHTML=`<div class="face">${e[l.id]||"\u{1F430}"}</div><div class="nm">${l.name}</div><div class="bl">${l.blurb}</div><div class="st">\u2B50 ${pf(u)} &nbsp; \u{1F955} ${u.carrots}</div>`,h.onclick=()=>{Z.unlock(),Z.cheer(),this.who=l,O0(l.id),_e(`Hi ${l.name}! Where should we go?`),this.map()},t.appendChild(h),h}),i=l=>$("btnMusic").classList.toggle("off",!l),r=l=>$("btnSfx").classList.toggle("off",!l),o=l=>$("btnVoice")&&$("btnVoice").classList.toggle("off",!l);i(Z.musicOn),r(Z.sfxOn),o(Z.voiceOn),$("btnMusic").onclick=()=>{Z.unlock(),Z.setMusic(!Z.musicOn),ys().music=Z.musicOn,xi(),i(Z.musicOn),Z.musicOn&&this.menuMusic(!0)},$("btnSfx").onclick=()=>{Z.setSfx(!Z.sfxOn),ys().sfx=Z.sfxOn,xi(),r(Z.sfxOn)},$("btnVoice")&&($("btnVoice").onclick=()=>{Z.setVoice(!Z.voiceOn),ys().voice=Z.voiceOn,xi(),o(Z.voiceOn)});let a=U0(),c=Math.max(0,df.findIndex(l=>l.id===a));this.nav.set([...n,$("btnMusic"),$("btnSfx"),$("btnVoice")],c,{onBack:()=>window.BunnyNative&&window.BunnyNative.exit&&window.BunnyNative.exit()}),this.menuMusic()}menuMusic(t){Z.ctx&&(this.musicFor==="menu"&&!t||(this.musicFor="menu",Z.play({key:0,tempo:108,voice:"marimba"})))}levelState(){let t=xs(this.who.id);return Wn.map(e=>({stars:t.stars[e.id]||0,locked:!1}))}map(){this.mode="map",this.disposeLevel(),yi("map");let t=xs(this.who.id);this.globe.setLook(t.look);let e=this.levelState();if(this.globe.setPins(Wn,e),$("mapWho").textContent=`${{addison:"\u{1F430}",sophie:"\u{1F422}",grownup:"\u{1F682}"}[this.who.id]||"\u{1F430}"} ${this.who.name}`,$("mapCarrots").textContent=t.carrots,$("mapStars").textContent=pf(t),this.sel<0||this.sel>=Wn.length||e[this.sel].locked){let i=e.findIndex(r=>!r.locked&&!r.stars);i<0&&(i=e.map(r=>!r.locked).lastIndexOf(!0)),this.sel=Math.max(0,i)}this.select(this.sel,!0),$("mapPrev").onclick=()=>this.select(this.sel-1),$("mapNext").onclick=()=>this.select(this.sel+1),$("mapGo").onclick=()=>this.go(),$("mapBack").onclick=()=>this.title(),$("mapGarage").onclick=()=>this.openGarage(),$("mapSat").onclick=()=>this.nextSat(),$("mapAlbum").onclick=()=>this.album.open(this.who,()=>this.map()),this.satOff();let n=[6,3,4,5];this.mapTop=this.mapTop??1,this.nav.set([$("mapGo"),$("mapPrev"),$("mapNext"),$("mapSat"),$("mapAlbum"),$("mapGarage"),$("mapBack")],0,{custom:i=>{let r=this.nav,o=r.i>=3;if(!["up","down","left","right"].includes(i))return!1;if(!o)return i==="left"||i==="right"?(this.select(this.sel+(i==="left"?-1:1)),r.focus(0)):i==="up"&&(Z.move(),r.focus(n[this.mapTop])),!0;if(i==="down")Z.move(),r.focus(0);else if(i==="left"||i==="right"){let a=n.indexOf(r.i),c=Math.max(0,Math.min(n.length-1,a+(i==="left"?-1:1)));c!==a&&(Z.move(),this.mapTop=c,r.focus(n[c]))}return!0},onBack:()=>this.title()}),this.menuMusic()}nextSat(){let t=this.globe,e=(t.follow+1)%Qn.length;t.follow=e,t.realTime(!0);let n=window.innerHeight>window.innerWidth;t.followOffset=n?0:-60;let i=t.satInfo(e);$("map").classList.add("sat");let r=$("satCard");r.classList.remove("on"),r.offsetWidth,r.classList.add("on"),$("scEmoji").textContent=i.emoji,$("scName").textContent=i.name,$("scWhere").textContent=`Right now it's over ${i.place}!`,$("scFact").textContent=i.fact;let o=Math.round(2*Math.PI*(6371+i.alt)/(i.period/60)*.621);$("scMeta").textContent=`${Math.round(i.alt*.621)} miles up \xB7 ${o.toLocaleString()} mph \xB7 once around the Earth every ${Math.round(i.period)} minutes`,Z.satBeeps(),_e(`This is ${i.name==="WorldView-3"?"World View 3":i.name}! Right now it's over ${i.place}!`)}satOff(){this.globe.follow=-1,this.globe.realTime(!1),$("map").classList.remove("sat"),$("satCard").classList.remove("on")}select(t,e){this.globe.follow>=0&&this.satOff();let n=Wn.length;this.sel=(t%n+n)%n;let i=Wn[this.sel],r=this.levelState()[this.sel],o=window.innerHeight>window.innerWidth;this.globe.focus(i.lat,i.lon,{offsetX:o?0:-75,dist:o?420:300});let a=$("placeCard");a.classList.remove("pop"),a.offsetWidth,a.classList.add("pop"),a.classList.toggle("locked",r.locked),$("pcImg").src=Xu(i.lat,i.lon,15),$("pcFlag").textContent=i.flag,$("pcName").textContent=i.name,$("pcPlace").textContent=i.place,$("pcStars").innerHTML=[0,1,2].map(l=>`<span class="${l<r.stars?"":"no"}">\u2B50</span>`).join("");let c=xs(this.who.id).best[i.id];$("pcMeta").textContent=`${Math.min(5,Math.max(3,Math.round(i.goal/2)))} family missions \xB7 ${i.stations} stations${c?` \xB7 best ${xb(c)}`:""}`,$("mapGo").disabled=r.locked,e||Z.move()}async go(){if(this.levelState()[this.sel].locked){Z.oops();return}this.nav.off(),this.satOff(),Z.whistle(!0),this.globe.camWant=150,this.globe.offsetXWant=0,await Ir(650),$("fade").classList.add("on"),await Ir(550),await this.startLevel(this.sel)}async startLevel(t){this.nav.off(),this.disposeLevel();let e=Wn[t];this.level=t,this.mode="loading",yi("loading"),$("fade").classList.remove("on"),$("loadPlace").textContent=`Flying to ${e.place}\u2026 ${e.flag}`,$("loadTip").textContent=gm[Math.floor(Math.random()*gm.length)],this.progress(0),Z.stopMusic(),this.musicFor=null,_e(`Let's go to ${e.name}!`);let n=performance.now(),i=await E0(e,this.renderer,o=>this.progress(o*.9));this.world=i,this.renderer.toneMappingExposure=i.T.exposure,this.game=new Jl(this,e,this.who,i),this.progress(.95),await this.precompile(i.scene),this.progress(1);let r=1100-(performance.now()-n);r>0&&await Ir(r),this.mode="level",yi("hud"),Z.play(e.music),this.musicFor=e.id,this.game.after(800,()=>_e(e.intro)),i.online||this.hud.toast("No internet: using a pretend map","\u{1F4E1}")}async precompile(t){let e=[];t.traverse(n=>{n.visible||(e.push(n),n.visible=!0)});try{this.renderer.compileAsync?await this.renderer.compileAsync(t,this.camera):this.renderer.compile(t,this.camera),this.renderFrame(t,this.camera)}catch{}for(let n of e)n.visible=!1}disposeLevel(){uf(),this.game&&(this.game.dispose(),this.game=null),this.world&&(this.world.dispose(),this.world=null),this.renderer.toneMappingExposure=1.02}pause(t){t.paused=!0,Z.duck(.3),yi("pause");let e=()=>{$("pMusic").classList.toggle("off",!Z.musicOn),$("pSfx").classList.toggle("off",!Z.sfxOn),$("pVoice")&&$("pVoice").classList.toggle("off",!Z.voiceOn)};e();let n=()=>{Ji("pause"),this.nav.off(),setTimeout(()=>{t.paused=!1,this.last=performance.now()},0),Z.duck(1)};$("pResume").onclick=n,$("pRestart").onclick=()=>{Ji("pause"),this.nav.off(),this.startLevel(this.level)},$("pMap").onclick=()=>{Ji("pause"),this.map()},$("pMusic").onclick=()=>{Z.setMusic(!Z.musicOn),ys().music=Z.musicOn,xi(),e()},$("pSfx").onclick=()=>{Z.setSfx(!Z.sfxOn),ys().sfx=Z.sfxOn,xi(),e()},$("pVoice")&&($("pVoice").onclick=()=>{Z.setVoice(!Z.voiceOn),ys().voice=Z.voiceOn,xi(),e()}),this.nav.set([$("pResume"),$("pRestart"),$("pMap"),$("pMusic"),$("pSfx"),$("pVoice")],0,{onBack:n})}results(t,e){yi("results");let n=t.level;$("rTitle").textContent=e.fail?"Oh no! Out of hearts":["Hooray!","Amazing!","Super Star Engineer!"][e.stars-1];let i=$("rStars").children;for(let a=0;a<3;a++)i[a].className="",setTimeout(()=>{i[a].className="in"+(a<e.stars?" got":""),a<e.stars&&Z.star(a)},500+a*450);let r=t.little||e.bonks<=3;$("rGoals").innerHTML=e.fail?`<div>\u2B50 ${e.delivered}/${t.goal} missions</div><div>\u{1F4A5} ${e.bonks} bumps</div><div class="ok">\u{1F955} Follow the carrots to the safe track!</div>`:`<div class="ok">\u2705 Every mission complete</div><div class="${e.carrotsGot>=n.carrotGoal?"ok":""}">\u{1F955} ${e.carrotsGot}/${n.carrotGoal} carrots</div><div class="${r?"ok":""}">\u{1F4A5} ${t.little?"Bumps are OK!":`${e.bonks} bump${e.bonks===1?"":"s"} (3 or less)`}</div>`,$("rStats").textContent=e.fail?"Try again: steer with \u25C0 \u25B6":`+${e.carrots} carrots for the Train Shed!${e.dodged?`  \xB7  ${e.dodged} dodges`:""}`,$("rPostcard").style.backgroundImage=`url(${Xu(n.lat,n.lon,14)})`,$("rPostcard").textContent=`${n.flag} Postcard from ${n.name}`;let o=this.level+1<Wn.length&&!e.fail;$("rNext").style.display=o?"":"none",$("rNext").onclick=()=>{Ji("results"),this.sel=this.level+1,this.startLevel(this.level+1)},$("rAgain").onclick=()=>{Ji("results"),this.startLevel(this.level)},$("rMap").onclick=()=>{Ji("results"),!o&&!e.fail&&(this.sel=0),this.map()},this.nav.set(o?[$("rNext"),$("rAgain"),$("rMap")]:[$("rAgain"),$("rMap")],0,{onBack:()=>$("rMap").click()}),!e.fail&&setTimeout(()=>_e(e.stars===3?"Three stars! You are a super star engineer!":`You got ${e.stars} star${e.stars>1?"s":""}! Great driving!`),1800)}openGarage(){this.mode="garage",this.garage||(this.garage=new th,this.garage.setSize(window.innerWidth,window.innerHeight));let t=xs(this.who.id);this.garage.setLook(t.look),yi("garage"),_e("The train shed! Make your train fancy!");let e=()=>{$("garCarrots").textContent=t.carrots;let r=$("shop");r.innerHTML="";let o=[];for(let a of mm){let c=document.createElement("div");c.className="shoprow",c.innerHTML=`<h3>${a.label}</h3>`;let l=document.createElement("div");l.className="items";for(let u of a.items){let h=`${a.cat}:${u.v}`,f=u.cost===0||t.owned.includes(h),d=t.look[a.cat]===u.v,p=document.createElement("button");p.className="item"+(d?" on":"")+(!f&&t.carrots<u.cost?" cant":""),p.innerHTML=(u.swatch!==void 0?`<div class="sw" style="background:${Gs(u.swatch)}"></div>`:u.icon)+(f?"":`<span class="price">\u{1F955}${u.cost}</span>`),p.onclick=()=>{if(f)Z.click();else{if(t.carrots<u.cost){Z.oops();return}t.carrots-=u.cost,t.owned.push(h),Z.cheer()}t.look[a.cat]=u.v,xi(),this.garage.setLook(t.look);let x=o.indexOf(p);e(),this.nav.set(this.shopItems,x,i)},l.appendChild(p),o.push(p)}c.appendChild(l),r.appendChild(c)}this.shopItems=[...o,$("garBack")]},n=()=>{this.globe.setLook(t.look),this.map()},i={onBack:n};e(),$("garBack").onclick=n,this.nav.set(this.shopItems,0,i)}loop(t){requestAnimationFrame(this.loop);let e=(t-this.last)/1e3;if(this.last=t,e<=0)return;e>.05&&(e=.05),this.sDt=this.sDt?this.sDt*.72+e*.28:e;let n=this.sDt*(this.timeScale||1),i=performance.now();if(kn.poll(),this.mode==="level"&&this.game){this.game.update(n);let r=performance.now();this.looks(this.world.T.night?"night":"day"),this.renderFrame(this.world.scene,this.camera),this.perf(e,r-i,performance.now()-r)}else this.mode==="garage"?(this.garage.update(n),this.looks("menu"),this.renderFrame(this.garage.scene,this.garage.camera)):(this.mode==="title"||this.mode==="map"||this.mode==="boot"||this.mode==="album")&&(this.globe.update(n,this.mode==="map"?this.sel:-1),this.looks("globe"),this.renderFrame(this.globe.scene,this.globe.camera));this.adapt(e)}perf(t,e,n){let i=this.perfS||(this.perfS={f:[],u:0,r:0,t:0});if(i.f.push(t*1e3),i.u+=e,i.r+=n,i.t+=t,i.t<10)return;let r=i.f.slice().sort((h,f)=>h-f),o=r.length,a=this.renderer,c=a.info.render,l=`[perf] fps ${(o/i.t).toFixed(1)} p95 ${r[Math.floor(o*.95)].toFixed(1)}ms worst ${r[o-1].toFixed(0)}ms slow ${r.filter(h=>h>25).length}/${o} js ${(i.u/o).toFixed(1)}ms gpu ${(i.r/o).toFixed(1)}ms scale ${this.scale.toFixed(2)} lines ${Math.round(this.viewH||0)} post ${this.post?.on?1:0} calls ${c.calls} tris ${c.triangles} css ${innerWidth}x${innerHeight} dpr ${devicePixelRatio} q ${a.userData.quality}`;console.log(l);let u=document.getElementById("perfbox");u&&(u.textContent=l),this.perfS=null}looks(t){if(!this.post||this.lookKind===t)return;this.lookKind=t;let e=this.post,n={globe:[.5,.9,.3],menu:[.35,1.2,.2],day:[.35,1.7,.2],night:[.7,1.25,.3]}[t];[e.strength,e.threshold,e.vignette]=n}renderFrame(t,e){this.post&&this.post.on?this.post.render(t,e):this.renderer.render(t,e)}adapt(t){if(this.frames.push(t),this.frames.length<60)return;let e=this.frames.reduce((r,o)=>r+o,0)/this.frames.length;this.frames.length=0;let n=this.post,i=this.scale;if(e>1/48&&this.mode==="level"){if(n&&n.on&&n.bloom){n.bloom=!1;return}if(i>this.minScale)i=Math.max(this.minScale,i-.06);else if(n&&n.on&&n.samples>0){n.setSamples(0);return}else if(n&&n.on&&e>1/36){n.on=!1;return}}else e<1/58&&i<1&&++this.goodRuns>(this.isTV?8:4)&&(i=Math.min(1,i+.04),this.goodRuns=0);e>1/57&&(this.goodRuns=0),Math.abs(i-this.scale)>.001&&(this.scale=i,this.resize())}};function xb(s){return s=Math.round(s),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}new Rf;})();
