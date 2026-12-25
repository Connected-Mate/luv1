/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sp=0,Qu=1,rp=2;var er=1,op=2,Vr=3,Ci=0,Ft=1,ft=2,tr=0,Hr=1,ea=2,eh=3,th=4,ap=5;var nr=100,lp=101,cp=102,up=103,hp=104,dp=200,fp=201,pp=202,mp=203,nh=204,ih=205,gp=206,xp=207,vp=208,_p=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,ol=0,al=1,ll=2,Cr=3,cl=4,ul=5,hl=6,dl=7,sh=0,Ap=1,Tp=2,Pi=0,rh=1,oh=2,ah=3,lh=4,ch=5,uh=6,ta=7,zu="attached",Ep="detached",hh=300,ts=301,Ss=302,ir=303,na=304,Nt=1e3,Hn=1001,Pr=1002,xt=1003,Gr=1004;var ia=1005;var lt=1006,Bl=1007;var Mt=1008;var cn=1009,dh=1010,fh=1011,Wr=1012,kl=1013,fi=1014,vn=1015,Ot=1016,zl=1017,Vl=1018,sr=1020,ph=35902,mh=35899,gh=1021,xh=1022,un=1023,bi=1026,Ii=1027,Xr=1028,Hl=1029,ws=1030,Gl=1031;var Wl=1033,sa=33776,ra=33777,oa=33778,aa=33779,Xl=35840,ql=35841,Yl=35842,$l=35843,Zl=36196,jl=37492,Kl=37496,Jl=37488,Ql=37489,la=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,_c=36284,ca=36285,yc=36286;var Gs=2300,Ws=2301,sl=2302,Vu=2303,Hu=2400,Gu=2401,Wu=2402,Rp=2500;var vh=0,ua=1,qr=2,Cp=3200;var Mc=0,Pp=1,ns="",ot="srgb",qt="srgb-linear",Co="linear",at="srgb";var rl=7680;var Ip=519,Lp=512,Dp=513,Np=514,_h=515,Up=516,Fp=517,yh=518,Mh=519,bh=35044,bc=35048;var Sh="300 es",Gn=2e3,Ir=2001;function _0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(y0.Float16Array=Float16Array);function M0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Op(){let s=Lr("canvas");return s.style.display="block",s}var uf={},Dr=null;function Po(...s){let e="THREE."+s.shift();Dr?Dr("log",e,...s):console.log(e,...s)}function Bp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=Bp(s);let e="THREE."+s.shift();if(Dr)Dr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function De(...s){s=Bp(s);let e="THREE."+s.shift();if(Dr)Dr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Wn(...s){let e=s.join(" ");e in uf||(uf[e]=!0,Ce(...s))}function kp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zp={[ol]:ol,[ll]:hl,[cl]:cl,[Cr]:ul,[al]:al,[hl]:ll,[dl]:dl,[ul]:Cr},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Ao=Math.PI/180,Xs=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function wh(s,e){return(s%e+e)%e}function b0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function S0(s,e,t){return s!==e?(t-s)/(e-s):0}function To(s,e,t){return(1-t)*s+t*e}function w0(s,e,t,n){return To(s,e,1-Math.exp(-t*n))}function A0(s,e=1){return e-Math.abs(wh(s,e*2)-e)}function T0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function E0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function R0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function C0(s,e){return s+Math.random()*(e-s)}function P0(s){return s*(.5-Math.random())}function I0(s){s!==void 0&&(hf=s);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function L0(s){return s*Ao}function D0(s){return s*Xs}function N0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function U0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ha(s){return Math.pow(2,Math.floor(Math.log2(s)))}function F0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Th(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var As={DEG2RAD:Ao,RAD2DEG:Xs,generateUUID:Li,clamp:He,euclideanModulo:wh,mapLinear:b0,inverseLerp:S0,lerp:To,damp:w0,pingpong:A0,smoothstep:T0,smootherstep:E0,randInt:R0,randFloat:C0,randFloatSpread:P0,seededRandom:I0,degToRad:L0,radToDeg:D0,isPowerOfTwo:N0,ceilPowerOfTwo:U0,floorPowerOfTwo:ha,setQuaternionFromProperEuler:F0,normalize:Th,denormalize:Ah},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);x=Math.sin(x*_)/M,a=Math.sin(a*_)/M,l=l*x+d*a,c=c*x+f*a,u=u*x+p*a,h=h*x+v*a}else{l=l*x+d*a,c=c*x+f*a,u=u*x+p*a,h=h*x+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hu.copy(this).projectOnVector(e),this.sub(hu)}reflect(e){return this.sub(hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new L,df=new Kt,Ne=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],x=i[6],_=i[1],M=i[4],S=i[7],T=i[2],b=i[5],m=i[8];return r[0]=o*v+a*_+l*T,r[3]=o*g+a*M+l*b,r[6]=o*x+a*S+l*m,r[1]=c*v+u*_+h*T,r[4]=c*g+u*M+h*b,r[7]=c*x+u*S+h*m,r[2]=d*v+f*_+p*T,r[5]=d*g+f*M+p*b,r[8]=d*x+f*S+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new Ne,ff=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let s={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ns?Co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qt]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:at,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),s}var Xe=O0();function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Lr("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B0=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fu(i[o].image)):r.push(fu(i[o]))}else r=fu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function fu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var k0=0,pu=new L,Yt=class s extends Si{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=lt,o=Mt,a=un,l=cn,c=s.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Li(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nt:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nt:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=hh;Yt.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=He(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(f+1)/2,T=(x+1)/2,b=(u+d)/4,m=(h+v)/4,y=(p+g)/4;return M>S&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=m/n):S>T?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=b/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=m/r,i=y/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yt=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xt,this.minFilter=xt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=xt,this.minFilter=xt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _e=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,v,g)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=p,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,V0)}lookAt(e,t,n){let i=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ds.crossVectors(n,Cn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ds.crossVectors(n,Cn)),ds.normalize(),Ra.crossVectors(Cn,ds),i[0]=ds.x,i[4]=Ra.x,i[8]=Cn.x,i[1]=ds.y,i[5]=Ra.y,i[9]=Cn.y,i[2]=ds.z,i[6]=Ra.z,i[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],x=n[14],_=n[3],M=n[7],S=n[11],T=n[15],b=i[0],m=i[4],y=i[8],A=i[12],w=i[1],C=i[5],I=i[9],D=i[13],U=i[2],B=i[6],V=i[10],F=i[14],q=i[3],X=i[7],J=i[11],pe=i[15];return r[0]=o*b+a*w+l*U+c*q,r[4]=o*m+a*C+l*B+c*X,r[8]=o*y+a*I+l*V+c*J,r[12]=o*A+a*D+l*F+c*pe,r[1]=u*b+h*w+d*U+f*q,r[5]=u*m+h*C+d*B+f*X,r[9]=u*y+h*I+d*V+f*J,r[13]=u*A+h*D+d*F+f*pe,r[2]=p*b+v*w+g*U+x*q,r[6]=p*m+v*C+g*B+x*X,r[10]=p*y+v*I+g*V+x*J,r[14]=p*A+v*D+g*F+x*pe,r[3]=_*b+M*w+S*U+T*q,r[7]=_*m+M*C+S*B+T*X,r[11]=_*y+M*I+S*V+T*J,r[15]=_*A+M*D+S*F+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],x=e[15],_=l*f-c*d,M=a*f-c*h,S=a*d-l*h,T=o*f-c*u,b=o*d-l*u,m=o*h-a*u;return t*(v*_-g*M+x*S)-n*(p*_-g*T+x*b)+i*(p*M-v*T+x*m)-r*(p*S-v*b+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],x=e[15],_=t*a-n*o,M=t*l-i*o,S=t*c-r*o,T=n*l-i*a,b=n*c-r*a,m=i*c-r*l,y=u*v-h*p,A=u*g-d*p,w=u*x-f*p,C=h*g-d*v,I=h*x-f*v,D=d*x-f*g,U=_*D-M*I+S*C+T*w-b*A+m*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*D-l*I+c*C)*B,e[1]=(i*I-n*D-r*C)*B,e[2]=(v*m-g*b+x*T)*B,e[3]=(d*b-h*m-f*T)*B,e[4]=(l*w-o*D-c*A)*B,e[5]=(t*D-i*w+r*A)*B,e[6]=(g*S-p*m-x*M)*B,e[7]=(u*m-d*S+f*M)*B,e[8]=(o*I-a*w+c*y)*B,e[9]=(n*w-t*I-r*y)*B,e[10]=(p*b-v*S+x*_)*B,e[11]=(h*S-u*b-f*_)*B,e[12]=(a*A-o*C-l*y)*B,e[13]=(t*C-n*A+i*y)*B,e[14]=(v*M-p*T-g*_)*B,e[15]=(u*T-h*M+d*_)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,g=o*h,x=a*h,_=l*c,M=l*u,S=l*h,T=n.x,b=n.y,m=n.z;return i[0]=(1-(v+x))*T,i[1]=(f+S)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(f-S)*b,i[5]=(1-(d+x))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+M)*m,i[9]=(g-_)*m,i[10]=(1-(d+v))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),l=mr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,u=1/a,h=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Gn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ir)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Gn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ir)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new L,ri=new _e,z0=new L(0,0,0),V0=new L(1,1,1),ds=new L,Ra=new L,Cn=new L,mf=new _e,gf=new Kt,ui=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,xf=new L,gr=new Kt,ki=new _e,Ca=new L,mo=new L,G0=new L,W0=new Kt,vf=new L(1,0,0),_f=new L(0,1,0),yf=new L(0,0,1),Mf={type:"added"},X0={type:"removed"},xr={type:"childadded",child:null},mu={type:"childremoved",child:null},gu=!0,xu=!0,Et=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new ui,n=new Kt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Ne}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=gu,this.matrixWorldAutoUpdate=xu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(mo,Ca,this.up):ki.lookAt(Ca,mo,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(ki),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),xr.child=e,this.dispatchEvent(xr),xr.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu=e}};Et.DEFAULT_UP=new L(0,1,0);var Tt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function vu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=wh(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vu(o,r,e+1/3),this.g=vu(o,r,e),this.b=vu(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=Vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return Xe.workingToColorSpace(on.copy(this),e),Math.round(He(on.r*255,0,255))*65536+Math.round(He(on.g*255,0,255))*256+Math.round(He(on.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(on.copy(this),t);let n=on.r,i=on.g,r=on.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=ot){Xe.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,i=on.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Bs),oi.s===0&&(oi.h=Bs.h),Bs.s===0&&(Bs.h=oi.h);let n=To(oi.h,Bs.h,t),i=To(oi.s,Bs.s,t),r=To(oi.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Te;Te.NAMES=Vp;var wi=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new L,zi=new L,_u=new L,Vi=new L,vr=new L,_r=new L,bf=new L,yu=new L,Mu=new L,bu=new L,Su=new nt,wu=new nt,Au=new nt,Lo=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ai.subVectors(i,t),zi.subVectors(n,t),_u.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(zi),l=ai.dot(_u),c=zi.dot(zi),u=zi.dot(_u),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Su.setScalar(0),wu.setScalar(0),Au.setScalar(0),Su.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,n),Au.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(wu,r.y),o.addScaledVector(Au,r.z),o}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),zi.subVectors(e,t),ai.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vr.subVectors(i,n),_r.subVectors(r,n),yu.subVectors(e,n);let l=vr.dot(yu),c=_r.dot(yu);if(l<=0&&c<=0)return t.copy(n);Mu.subVectors(e,i);let u=vr.dot(Mu),h=_r.dot(Mu);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(vr,o);bu.subVectors(e,r);let f=vr.dot(bu),p=_r.dot(bu);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(_r,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return bf.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(bf,a);let x=1/(g+v+d);return o=v*x,a=d*x,t.copy(n).addScaledVector(vr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},an=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(go),Ia.subVectors(this.max,go),yr.subVectors(e.a,go),Mr.subVectors(e.b,go),br.subVectors(e.c,go),!Tu(Y0,yr,Mr,br,Ia)))return!1;fs.subVectors(Mr,yr),ps.subVectors(br,Mr),ks.subVectors(yr,br);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-ks.z,ks.y,fs.z,0,-fs.x,ps.z,0,-ps.x,ks.z,0,-ks.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-ks.y,ks.x,0];return Tu(t,yr,Mr,br,Ia)?(La.crossVectors(fs,ps),t=[La.x,La.y,La.z],Tu(t,yr,Mr,br,Ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],li=new L,Pa=new an,yr=new L,Mr=new L,br=new L,fs=new L,ps=new L,ks=new L,go=new L,Ia=new L,La=new L,zs=new L,Y0=[1,0,0,0,1,0,0,0,1];function Tu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){zs.fromArray(s,r);let a=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Gt=new L,Da=new se,$0=0,Dt=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Th(e,this.array)}};var Do=class extends Dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var qs=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z0=new an,xo=new L,Eu=new L,Mn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Z0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Eu)),this.expandByPoint(xo.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},j0=0,Vn=new _e,Ru=new Et,Sr=new L,Pn=new an,vo=new an,_i=new L,Na=new L,Ua=new L,qe=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_0(e)?Ys:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,Pn.min),Ua.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Na.addVectors(Pn.min,vo.min),Ua.addVectors(Pn.max,vo.max),Pn.expandByPoint(Na),Pn.expandByPoint(Ua)):(Pn.expandByPoint(vo.min),Pn.expandByPoint(vo.max))}Pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)_i.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_i.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(e,c),_i.add(Sr)),i=Math.max(i,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new L,l[A]=new L;let u=new L,h=new L,d=new L,f=new se,p=new se,v=new se,g=new L,x=new L;function _(A,w,C){c[A]=c[w]=c[C]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,C),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(I),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(I),a[A].add(g),a[w].add(g),a[C].add(g),l[A].add(x),l[w].add(x),l[C].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,w=M.length;A<w;++A){let C=M[A],I=C.start,D=C.count;for(let U=I,B=Math.min(e.count,I+D);U<B;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new L,T=new L,b=new L,m=new L;function y(A){b.fromBufferAttribute(i,A),m.copy(b);let w=a[A];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),T.crossVectors(m,w);let I=T.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,I)}for(let A=0,w=n.count;A<w;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let x=0;x<u;x++)d[p++]=c[f++]}return new Dt(d,u,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var gn=new L,vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Th(e,this.data.array)}},Cu=new L,K0=new L,J0=new Ne,ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cu.subVectors(n,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Cu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||J0.getNormalMatrix(e),i=this.coplanarPoint(Cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q0=0,bn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Hr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new L,Pu=new L,Fa=new L,Oa=new L,_s=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Pu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(Pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Pu).addScaledVector(Fa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,x=n.x-o.x,_=n.y-o.y,M=n.z-o.z,S=Math.abs(l),T=Math.abs(c),b=Math.abs(u),m,y,A,w,C,I,D,U,B,V,F,q;if(S>=T&&S>=b?(A=l,I=h,B=p,q=x,l>=0?(m=c,y=u,w=d,C=f,D=v,U=g,V=_,F=M):(m=u,y=c,w=f,C=d,D=g,U=v,V=M,F=_)):T>=b?(A=c,I=d,B=v,q=_,c>=0?(m=u,y=l,w=f,C=h,D=g,U=p,V=M,F=x):(m=l,y=u,w=h,C=f,D=p,U=g,V=x,F=M)):(A=u,I=f,B=g,q=M,u>=0?(m=l,y=c,w=h,C=d,D=p,U=v,V=x,F=_):(m=c,y=l,w=d,C=h,D=v,U=p,V=_,F=x)),A===0)return null;let X=m/A,J=y/A,pe=1/A,Me=w-X*I,ke=C-J*I,K=D-X*B,xe=U-J*B,Se=V-X*q,Le=F-J*q,ve=Se*xe-Le*K,Ve=Me*Le-ke*Se,Vt=K*ke-xe*Me;if(i){if(ve<0||Ve<0||Vt<0)return null}else if((ve<0||Ve<0||Vt<0)&&(ve>0||Ve>0||Vt>0))return null;let Ue=ve+Ve+Vt;if(Ue===0)return null;let ct=pe*(ve*I+Ve*B+Vt*q);return(Ue>0?ct<0:ct>0)?null:this.at(ct/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new _e,Vs=new _s,Ba=new Mn,Af=new L,ka=new L,za=new L,Va=new L,Tf=new L,Ef=new L,Rf=new L,Ha=new se,Ga=new se,Wa=new se,Iu=new nt,Xa=new nt,Cf=new L,qa=new L,Ye=class extends Et{constructor(e=new qe,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Iu.fromBufferAttribute(o[c],t),a?Xa.addScaledVector(Iu,h):Xa.addScaledVector(Iu.sub(n),h))}n.add(Xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Ba.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ba,Af)===null||Vs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(wf.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,T=M;S<T;S+=3){let b=a.getX(S),m=a.getX(S+1),y=a.getX(S+2);i=Ya(this,x,e,n,c,u,h,b,m,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,x=v;g<x;g+=3){let _=a.getX(g),M=a.getX(g+1),S=a.getX(g+2);i=Ya(this,o,e,n,c,u,h,_,M,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,T=M;S<T;S+=3){let b=S,m=S+1,y=S+2;i=Ya(this,x,e,n,c,u,h,b,m,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,x=v;g<x;g+=3){let _=g,M=g+1,S=g+2;i=Ya(this,o,e,n,c,u,h,_,M,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function ex(s,e,t,n,i,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ci,a),l===null)return null;qa.copy(a),qa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:s}}function Ya(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ka),s.getVertexAttribute("position",l,za),s.getVertexAttribute("position",c,Va);let u=ex(s,e,t,n,ka,za,Va,Cf);if(u){let h=new L;Lo.getBarycoord(Cf,ka,za,Va,h),i&&(s.getVertexAttribute("uv",a,Ha),s.getVertexAttribute("uv",l,Ga),s.getVertexAttribute("uv",c,Wa),u.uv=new se().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Wa,h.z)),r&&(s.getVertexAttribute("uv1",a,Ha),s.getVertexAttribute("uv1",l,Ga),s.getVertexAttribute("uv1",c,Wa),u.uv1=new se().addScaledVector(Ha,h.x).addScaledVector(Ga,h.y).addScaledVector(Wa,h.z)),o&&(s.getVertexAttribute("normal",a,Tf),s.getVertexAttribute("normal",l,Ef),s.getVertexAttribute("normal",c,Rf),u.normal=new L().addScaledVector(Tf,h.x).addScaledVector(Ef,h.y).addScaledVector(Rf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Lo.getNormal(ka,za,Va,d.normal),u.face=d,u.barycoord=h}return u}var _o=new nt,Pf=new nt,If=new nt,Lf=new nt,yo=new nt,$a=new L,Lu=new Mn,Df=new _e,Du=new _s,No=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(i),e.ray.intersectsSphere(Lu)!==!1&&(Df.copy(i).invert(),Du.copy(e.ray).applyMatrix4(Df),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yo),n.x=yo.x,n.y=yo.y,n.z=yo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Pf.fromBufferAttribute(i.attributes.skinIndex,e),If.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(_o.copy(t),t.set(0,0,0,0)):(_o.set(t.x,t.y,t.z,1),t.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=If.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Lf.copy(_o).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Lf,o)}}return t.isVector4&&(t.w=_o.w),t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ln=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=xt,u=xt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nf=new _e,tx=new _e,Uo=class s{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:tx;Nf.multiplyMatrices(a,t[r]),Nf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ln(t,e,e,un,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ce("Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new _e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},xn=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new _e,Uf=new _e,Za=[],Ff=new an,nx=new _e,Mo=new Ye,bo=new Mn,$s=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Ff.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),bo.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wr),Uf.multiplyMatrices(n,wr),Mo.matrixWorld=Uf,Mo.raycast(e,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=r,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(i*this.count),i,this.count,Xr,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new Mn,ix=new se(.5,.5),ja=new L,Ai=class{constructor(e=new ci,t=new ci,n=new ci,i=new ci,r=new ci,o=new ci){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],x=r[11],_=r[12],M=r[13],S=r[14],T=r[15];if(i[0].setComponents(c-o,f-u,x-p,T-_).normalize(),i[1].setComponents(c+o,f+u,x+p,T+_).normalize(),i[2].setComponents(c+a,f+h,x+v,T+M).normalize(),i[3].setComponents(c-a,f-h,x-v,T-M).normalize(),n)i[4].setComponents(l,d,g,S).normalize(),i[5].setComponents(c-l,f-d,x-g,T-S).normalize();else if(i[4].setComponents(c-l,f-d,x-g,T-S).normalize(),t===Gn)i[5].setComponents(c+l,f+d,x+g,T+S).normalize();else if(t===Ir)i[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=ix.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ja.x=i.normal.x>0?e.max.x:e.min.x,ja.y=i.normal.y>0?e.max.y:e.min.y,ja.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Of=new _e,gl=class s{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ai),n[i].setFromProjectionMatrix(Of,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ai),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Br=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new L,vl=new L,Bf=new _e,So=new _s,Ka=new Mn,Nu=new L,kf=new L,Zs=class extends Et{constructor(e=new qe,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xl.fromBufferAttribute(t,i-1),vl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xl.distanceTo(vl);e.setAttribute("lineDistance",new Pe(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Bf.copy(i).invert(),So.copy(e.ray).applyMatrix4(Bf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let x=u.getX(v),_=u.getX(v+1),M=Ja(this,e,So,l,x,_,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),x=Ja(this,e,So,l,v,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let x=Ja(this,e,So,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Ja(this,e,So,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(xl.fromBufferAttribute(a,i),vl.fromBufferAttribute(a,r),t.distanceSqToSegment(xl,vl,Nu,kf)>n)return;Nu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:kf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var zf=new L,Vf=new L,Fo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)zf.fromBufferAttribute(t,i),Vf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(Vf);e.setAttribute("lineDistance",new Pe(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oo=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new _e,Xu=new _s,Qa=new Mn,el=new L,Bo=class extends Et{constructor(e=new qe,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Hf.copy(i).invert(),Xu.copy(e.ray).applyMatrix4(Hf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);el.fromBufferAttribute(h,g),Gf(el,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)el.fromBufferAttribute(h,p),Gf(el,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gf(s,e,t,n,i,r,o){let a=Xu.distanceSqToPoint(s);if(a<t){let l=new L;Xu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var js=class extends Yt{constructor(e=[],t=ts,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Yt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Yt{constructor(e,t,n=fi,i,r,o,a=xt,l=xt,c,u=bi,h=1){if(u!==bi&&u!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ko=class extends In{constructor(e,t=fi,n=ts,i,r,o=xt,a=xt,l,c=bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zo=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xn=class s extends qe{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2));function p(v,g,x,_,M,S,T,b,m,y,A){let w=S/m,C=T/y,I=S/2,D=T/2,U=b/2,B=m+1,V=y+1,F=0,q=0,X=new L;for(let J=0;J<V;J++){let pe=J*C-D;for(let Me=0;Me<B;Me++){let ke=Me*w-I;X[v]=ke*_,X[g]=pe*M,X[x]=U,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[x]=b>0?1:-1,u.push(X.x,X.y,X.z),h.push(Me/m),h.push(1-J/y),F+=1}}for(let J=0;J<y;J++)for(let pe=0;pe<m;pe++){let Me=d+pe+B*J,ke=d+pe+B*(J+1),K=d+(pe+1)+B*(J+1),xe=d+(pe+1)+B*J;l.push(Me,ke,xe),l.push(ke,K,xe),q+=6}a.addGroup(f,q,A),f+=q,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _l=class s extends qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,S=new L,T=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],S),f(t[b+2],T),l(M,S,T,_)}function l(_,M,S,T){let b=T+1,m=[];for(let y=0;y<=b;y++){m[y]=[];let A=_.clone().lerp(S,y/b),w=M.clone().lerp(S,y/b),C=b-y;for(let I=0;I<=C;I++)I===0&&y===b?m[y][I]=A:m[y][I]=A.clone().lerp(w,I/C)}for(let y=0;y<b;y++)for(let A=0;A<2*(b-y)-1;A++){let w=Math.floor(A/2);A%2===0?(d(m[y][w+1]),d(m[y+1][w]),d(m[y][w])):(d(m[y][w+1]),d(m[y+1][w+1]),d(m[y+1][w]))}}function c(_){let M=new L;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(_),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let S=g(_)/2/Math.PI+.5,T=x(_)/Math.PI+.5;o.push(S,1-T)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],S=o[_+2],T=o[_+4],b=Math.max(M,S,T),m=Math.min(M,S,T);b>.9&&m<.1&&(M<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let S=_*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let _=new L,M=new L,S=new L,T=new L,b=new se,m=new se,y=new se;for(let A=0,w=0;A<r.length;A+=9,w+=6){_.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),b.set(o[w+0],o[w+1]),m.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),T.copy(_).add(M).add(S).divideScalar(3);let C=g(T);v(b,w+0,_,C),v(m,w+2,M,C),v(y,w+4,S,C)}}function v(_,M,S,T){T<0&&_.x===1&&(o[M]=_.x-1),S.x===0&&S.z===0&&(o[M]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new se:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new _e;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(He(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vo=class extends qn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Vo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Wf=new L,Xf=new L,Uu=new Eh,Fu=new Eh,Ou=new Eh,Ti=class extends qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Xf.subVectors(i[0],i[1]).add(i[0]),c=Xf);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Wf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Uu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,g),Fu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,g),Ou.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Fu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ou.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Uu.calc(l),Fu.calc(l),Ou.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function sx(s,e){let t=1-s;return t*t*e}function rx(s,e){return 2*(1-s)*s*e}function ox(s,e){return s*s*e}function Eo(s,e,t,n){return sx(s,e)+rx(s,t)+ox(s,n)}function ax(s,e){let t=1-s;return t*t*t*e}function lx(s,e){let t=1-s;return 3*t*t*s*e}function cx(s,e){return 3*(1-s)*s*s*e}function ux(s,e){return s*s*s*e}function Ro(s,e,t,n,i){return ax(s,e)+lx(s,t)+cx(s,n)+ux(s,i)}var Ml=class extends qn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,i.x,r.x,o.x,a.x),Ro(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends qn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,i.x,r.x,o.x,a.x),Ro(e,i.y,r.y,o.y,a.y),Ro(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends qn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends qn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends qn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y),Eo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(qf(a,l.x,c.x,u.x,h.x),qf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},hx=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Ti,CubicBezierCurve:Ml,CubicBezierCurve3:bl,EllipseCurve:Vo,LineCurve:Sl,LineCurve3:wl,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Ho,SplineCurve:Tl});var $i=class s extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Go=class s extends qe{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=He(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,d=new se,f=new L,p=new L,v=new L,g=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-g,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-g,f.z=x*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*i,S=Math.sin(M),T=Math.cos(M);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*S,h.y=e[b].y,h.z=e[b].x*T,o.push(h.x,h.y,h.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let m=l[3*b+0]*S,y=l[3*b+1],A=l[3*b+0]*T;c.push(m,y,A)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let S=M+_*e.length,T=S,b=S+e.length,m=S+e.length+1,y=S+1;r.push(T,b,y),r.push(m,y,b)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ei=class s extends qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],v=[],g=[];for(let x=0;x<u;x++){let _=x*d-o;for(let M=0;M<c;M++){let S=M*h-r;p.push(S,-_,0),v.push(0,0,1),g.push(M/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let M=_+c*x,S=_+c*(x+1),T=_+1+c*(x+1),b=_+1+c*x;f.push(M,S,b),f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class s extends qe{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new L,p=new se;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let x=r+g/n*o;f.x=h*Math.cos(x),f.y=h*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<i;v++){let g=v*(n+1);for(let x=0;x<n;x++){let _=x+g,M=_,S=_+n+1,T=_+n+2,b=_+1;a.push(M,S,b),a.push(S,T,b)}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xo=class s extends qe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],M=x/n,S=o+M*a,T=e*Math.cos(S),b=Math.sqrt(e*e-T*T),m=0;x===0&&o===0?m=.5/t:x===n&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let A=y/t,w=i+A*r;h.x=-b*Math.cos(w),h.y=T,h.z=b*Math.sin(w),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(A+m,1-M),_.push(c++)}u.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let M=u[x][_+1],S=u[x][_],T=u[x+1][_],b=u[x+1][_+1];(x!==0||o>0)&&f.push(M,S,b),(x!==n-1||l<Math.PI)&&f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ys=class s extends qe{constructor(e=new Ho(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new se,u=new L,h=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function v(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),_(),x()}function g(M){u=e.getPointAt(M/t,u);let S=o.normals[M],T=o.binormals[M];for(let b=0;b<=i;b++){let m=b/i*Math.PI*2,y=Math.sin(m),A=-Math.cos(m);l.x=A*S.x+y*T.x,l.y=A*S.y+y*T.y,l.z=A*S.z+y*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function x(){for(let M=1;M<=t;M++)for(let S=1;S<=i;S++){let T=(i+1)*(M-1)+(S-1),b=(i+1)*M+(S-1),m=(i+1)*M+S,y=(i+1)*(M-1)+S;p.push(T,b,y),p.push(b,m,y)}}function _(){for(let M=0;M<=t;M++)for(let S=0;S<=i;S++)c.x=M/t,c.y=S/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new hx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Yf(i))i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Yf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function hn(s){let e={};for(let t=0;t<s.length;t++){let n=rr(s[t]);for(let i in n)e[i]=n[i]}return e}function Yf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var wc={clone:rr,merge:hn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rl=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function mx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $f(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function gx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-n;break;case Wu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,l=2*n-t;break;case Wu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,x=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*v+.5*p,S=f*g-f*v;for(let T=0;T!==a;++T)r[T]=x*o[u+T]+_*o[c+T]+M*o[l+T]+S*o[h+T];return r}},Il=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ll=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends Ri{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],x=f*d+p*2,_=h[x],M=h[x+1],S=e*d+p*2,T=u[S],b=u[S+1],m=vx(n,t,_,T,i);r[p]=Hp(m,v,M,b,g)}return r}};function Hp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function xx(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vx(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Hp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=xx(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wo(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wo(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wo(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&M0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function jf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ws;var Zi=class extends wn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Gs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};qo.prototype.ValueTypeName="color";var ji=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};ji.prototype.ValueTypeName="number";var Nl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ki=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends wn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Gs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Ms.prototype.ValueTypeName="vector";var Yo=class{constructor(e="",t=-1,n=[],i=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=mx(l);l=$f(l,1,u),c=$f(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ji(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _x(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return qo;case"quaternion":return Ki;case"bool":case"boolean":return Zi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function yx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_x(s.type);if(s.times===void 0){let n=[],i=[];gx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wo(s.settings)&&(t.settings={inTangents:gs(s.settings.inTangents,Float32Array),outTangents:gs(s.settings.outTangents,Float32Array)}),t}var Mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Kf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Kf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Kf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ul=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new Ul,Yn=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},qu=class extends Error{constructor(e,t){super(e),this.response=t}},Qi=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:i});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Wi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(x){_();function _(){h.read().then(({done:M,value:S})=>{if(M)x.close();else{v+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let b=0,m=u.length;b<m;b++){let y=u[b];y.onProgress&&y.onProgress(T)}x.enqueue(S),_()}},M=>{x.error(M)})}}});return new Response(g)}else throw new qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Mi.add(`file:${e}`,c);let u=Wi[e];delete Wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Wi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,Fl=class extends Yn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ar.get(o);h===void 0&&(h=[],Ar.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Lr("img");function l(){u(),t&&t(this);let h=Ar.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Mi.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var es=class extends Yn{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new Fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ks=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$o=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bu=new _e,Jf=new L,Qf=new L,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new L,nl=new Kt,yi=new L,Zo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tl,nl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,yi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ms=new L,ep=new se,tp=new se,ut=class extends Zo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yu=class extends zr{constructor(){super(new ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},jo=class extends Ks{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$u=class extends zr{constructor(){super(new ut(90,1,.5,500)),this.isPointLightShadow=!0}},Ko=class extends Ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hi=class extends Zo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends zr{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},di=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ln=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Js=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ku=new WeakMap,Jo=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ku.has(o)===!0?(i&&i(ku.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ku.set(l,c),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=-90,Er=1,bs=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ut(Tr,Er,e,t);i.layers=this.layers,this.add(i);let r=new ut(Tr,Er,e,t);r.layers=this.layers,this.add(r);let o=new ut(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new ut(Tr,Er,e,t);a.layers=this.layers,this.add(a);let l=new ut(Tr,Er,e,t);l.layers=this.layers,this.add(l);let c=new ut(Tr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ol=class extends ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",Mx=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",bx="[^"+Ch.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",Ph),wx=/(WCOD+)?/.source.replace("WCOD",bx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),Ex=new RegExp("^"+Sx+wx+Ax+Tx+"$"),Rx=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],ju=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(e){let t=Ex.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(t.objectIndex)||il.includes(i)||il.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=ju;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vS=new Float32Array(1);var np=new _e,Qo=class{constructor(e,t,n=0,i=1/0){this.ray=new _s(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(ip),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ku(e[i],this,n,t);return n.sort(ip),n}};function ip(s,e){return s.distance-e.distance}function Ku(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ku(r[o],e,t,!0)}}var Ju=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Xi=Cx();function Cx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Px(s){Math.abs(s)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),s=He(s,-65504,65504),Xi.floatView[0]=s;let e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function Ix(s){let e=s>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(s&1023)]+Xi.exponentTable[e],Xi.floatView[0]}var Qs=class{static toHalfFloat(e){return Px(e)}static fromHalfFloat(e){return Ix(e)}};function Ih(s,e,t,n){let i=Lx(n);switch(t){case gh:return s*e;case Xr:return s*e/i.components*i.byteLength;case Hl:return s*e/i.components*i.byteLength;case ws:return s*e*2/i.components*i.byteLength;case Gl:return s*e*2/i.components*i.byteLength;case xh:return s*e*3/i.components*i.byteLength;case un:return s*e*4/i.components*i.byteLength;case Wl:return s*e*4/i.components*i.byteLength;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:case $l:return Math.max(s,16)*Math.max(e,8)/4;case Xl:case Yl:return Math.max(s,8)*Math.max(e,8)/2;case Zl:case jl:case Jl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Kl:case la:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vc:case _c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ca:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lx(s){switch(s){case cn:case dh:return{byteLength:1,components:1};case Wr:case fh:case Ot:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case fi:case kl:case vn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Nx(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let v=d[f],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];s.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fx=`#ifdef USE_ALPHAHASH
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
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tv=`#ifdef USE_ANISOTROPY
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Lv=`uniform sampler2D dfgLUT;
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
}`,Dv=`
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Ux,alphahash_pars_fragment:Fx,alphamap_fragment:Ox,alphamap_pars_fragment:Bx,alphatest_fragment:kx,alphatest_pars_fragment:zx,aomap_fragment:Vx,aomap_pars_fragment:Hx,batching_pars_vertex:Gx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:$x,bumpmap_pars_fragment:Zx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:Qx,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:ov,displacementmap_vertex:av,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:uv,colorspace_pars_fragment:hv,envmap_fragment:dv,envmap_common_pars_fragment:fv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Tv,envmap_vertex:gv,fog_vertex:xv,fog_pars_vertex:vv,fog_fragment:_v,fog_pars_fragment:yv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:bv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:wv,lights_pars_begin:Av,lights_toon_fragment:Ev,lights_toon_pars_fragment:Rv,lights_phong_fragment:Cv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Nv,lights_fragment_end:Uv,lightprobes_pars_fragment:Fv,logdepthbuf_fragment:Ov,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:kv,logdepthbuf_vertex:zv,map_fragment:Vv,map_pars_fragment:Hv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:$v,morphnormal_vertex:Zv,morphtarget_pars_vertex:jv,morphtarget_vertex:Kv,normal_fragment_begin:Jv,normal_fragment_maps:Qv,normal_pars_fragment:e1,normal_pars_vertex:t1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:a1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:u1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:f1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:x1,shadowmap_vertex:v1,shadowmask_pars_fragment:_1,skinbase_vertex:y1,skinning_pars_vertex:M1,skinning_vertex:b1,skinnormal_vertex:S1,specularmap_fragment:w1,specularmap_pars_fragment:A1,tonemapping_fragment:T1,tonemapping_pars_fragment:E1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:L1,worldpos_vertex:D1,background_vert:N1,background_frag:U1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:B1,cube_frag:k1,depth_vert:z1,depth_frag:V1,distance_vert:H1,distance_frag:G1,equirect_vert:W1,equirect_frag:X1,linedashed_vert:q1,linedashed_frag:Y1,meshbasic_vert:$1,meshbasic_frag:Z1,meshlambert_vert:j1,meshlambert_frag:K1,meshmatcap_vert:J1,meshmatcap_frag:Q1,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:l_,points_frag:c_,shadow_vert:u_,shadow_frag:h_,sprite_vert:d_,sprite_frag:f_},or=class extends yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new js(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xn(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:tr});r.uniforms.tEquirect.value=t;let o=new Ye(i,r),a=t.minFilter;return t.minFilter===Mt&&(t.minFilter=lt),new bs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Ye(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(s,e,t){return new or(s,{minFilter:Mt,generateMipmaps:e,type:Ot,colorSpace:qt,depthBuffer:t})}function $r(s,e,t){return new it({name:s,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Ft,blending:tr,depthTest:!1,depthWrite:!1})}function Wp(s){return $r(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(s){return $r(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,qp=256,m_=512,Nh=class{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ha(6/r),16),p_),a=Math.min(2*o,qp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rc(o,!1,!1),n.texture.minFilter=lt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ts||e.mapping===Ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ha(i),qp),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g_(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var fe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Ni={basic:{uniforms:hn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:hn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:hn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:hn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:hn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:hn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:hn([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:hn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:hn([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:hn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:hn([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:hn([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:hn([fe.lights,fe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ni.physical={uniforms:hn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ac={r:0,b:0,g:0},x_=new _e,dm=new Ne;dm.set(-1,0,0,0,1,0,0,0,1);function v_(s,e,t,n,i,r){let o=new Te(0),a=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function v(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ts||m===Ss||m===ir||m===na)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let y=T.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==y){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Nh(s)),m.renderTarget=p.fromTexture(b,y,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(T){let b=!1,m=v(T);m===null?M(o,a):m&&m.isColor&&(M(m,1),b=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,b){let m=v(b);m&&m.isCubeTexture?(c===void 0&&(c=new Ye(new Xn(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:rr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dm),c.material.toneMapped=Xe.getTransfer(m.colorSpace)!==at,(u!==m||h!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ye(new Ei(2,2),new it({name:"BackgroundMaterial",uniforms:rr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(m.colorSpace)!==at,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,b){T.getRGB(Ac,Rh(s)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:x,addToRenderList:_,dispose:S}}function __(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(C,I,D,U,B){let V=!1,F=h(C,U,D,I);r!==F&&(r=F,c(r.object)),V=f(C,U,D,B),V&&p(C,U,D,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(C,I,D,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function h(C,I,D,U){let B=U.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let F=C.isInstancedMesh===!0?C.id:0,q=V[F];q===void 0&&(q={},V[F]=q);let X=q[D.id];X===void 0&&(X={},q[D.id]=X);let J=X[B];return J===void 0&&(J=d(l()),X[B]=J),J}function d(C){let I=[],D=[],U=[];for(let B=0;B<t;B++)I[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,I,D,U){let B=r.attributes,V=I.attributes,F=0,q=D.getAttributes();for(let X in q)if(q[X].location>=0){let pe=B[X],Me=V[X];if(Me===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Me=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Me=C.instanceColor)),pe===void 0||pe.attribute!==Me||Me&&pe.data!==Me.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(C,I,D,U){let B={},V=I.attributes,F=0,q=D.getAttributes();for(let X in q)if(q[X].location>=0){let pe=V[X];pe===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor));let Me={};Me.attribute=pe,pe&&pe.data&&(Me.data=pe.data),B[X]=Me,F++}r.attributes=B,r.attributesNum=F,r.index=U}function v(){let C=r.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function g(C){x(C,0)}function x(C,I){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[C]=1,U[C]===0&&(s.enableVertexAttribArray(C),U[C]=1),B[C]!==I&&(s.vertexAttribDivisor(C,I),B[C]=I)}function _(){let C=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==C[D]&&(s.disableVertexAttribArray(D),I[D]=0)}function M(C,I,D,U,B,V,F){F===!0?s.vertexAttribIPointer(C,I,D,B,V):s.vertexAttribPointer(C,I,D,U,B,V)}function S(C,I,D,U){v();let B=U.attributes,V=D.getAttributes(),F=I.defaultAttributeValues;for(let q in V){let X=V[q];if(X.location>=0){let J=B[q];if(J===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let pe=J.normalized,Me=J.itemSize,ke=e.get(J);if(ke===void 0)continue;let K=ke.buffer,xe=ke.type,Se=ke.bytesPerElement,Le=xe===s.INT||xe===s.UNSIGNED_INT||J.gpuType===kl;if(J.isInterleavedBufferAttribute){let ve=J.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Vt=J.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)x(X.location+Ue,ve.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ue=0;Ue<X.locationSize;Ue++)M(X.location+Ue,Me/X.locationSize,xe,pe,Ve*Se,(Vt+Me/X.locationSize*Ue)*Se,Le)}else{if(J.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)x(X.location+ve,J.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ve=0;ve<X.locationSize;ve++)M(X.location+ve,Me/X.locationSize,xe,pe,Me*Se,Me/X.locationSize*ve*Se,Le)}}else if(F!==void 0){let pe=F[q];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(X.location,pe);break;case 3:s.vertexAttrib3fv(X.location,pe);break;case 4:s.vertexAttrib4fv(X.location,pe);break;default:s.vertexAttrib1fv(X.location,pe)}}}}_()}function T(){A();for(let C in n){let I=n[C];for(let D in I){let U=I[D];for(let B in U){let V=U[B];for(let F in V)u(V[F].object),delete V[F];delete U[B]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let D in I){let U=I[D];for(let B in U){let V=U[B];for(let F in V)u(V[F].object),delete V[F];delete U[B]}}delete n[C.id]}function m(C){for(let I in n){let D=n[I];for(let U in D){let B=D[U];if(B[C.id]===void 0)continue;let V=B[C.id];for(let F in V)u(V[F].object),delete V[F];delete B[C.id]}}}function y(C){for(let I in n){let D=n[I],U=C.isInstancedMesh===!0?C.id:0,B=D[U];if(B!==void 0){for(let V in B){let F=B[V];for(let q in F)u(F[q].object),delete F[q];delete B[V]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function A(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function y_(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function M_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(m){return!(m!==un&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let y=m===Ot&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==cn&&m!==vn&&!y&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:b}}function b_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ci,a=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,x=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,M=_*4,S=x.clippingState||null;l.value=S,S=u(p,d,M,f);for(let T=0;T!==M;++T)S[T]=t[T];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let x=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let M=0,S=f;M!==v;++M,S+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Yp=256,S_=3,w_=20,fm=256,pm=16,A_=3,T_=new L,E_=new Te,Ui=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=T_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(E_));let g=new bs(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yp,ha(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Ss?this._setSize(e.image.length===0?Yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-S_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pm);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-A_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function R_(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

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
	`)}function C_(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function P_(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function I_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ir||f===na)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new or(p.height);return v.fromEquirectangularTexture(s,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ir||f===na,v=f===ts||f===Ss;if(p||v){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Ui(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ui(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===ir?d.mapping=ts:f===na&&(d.mapping=Ss),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function L_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Wn("WebGLRenderer: "+n+" extension not supported."),i}}}function D_(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],s.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,M=g.count>=65535?Ys:qs,S=new M(Math.ceil(_/3)*6,1),T=S.array;if(v!==null){let m=v.array;x=v.version;for(let y=0,A=0;y<_;y+=3){let w=m[y+0],C=m[y+1],I=m[y+2];T[A++]=w,T[A++]=C,T[A++]=C,T[A++]=I,T[A++]=I,T[A++]=w}}else{x=g.version;for(let m=0,y=0;m<_;m+=3){let A=m+0,w=m+1,C=m+2;T[y++]=A,T[y++]=w,T[y++]=w,T[y++]=C,T[y++]=C,T[y++]=A}}S.version=x;let b=r.get(p);b&&e.remove(b),r.set(p,S)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function N_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:De("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function F_(s,e,t){let n=new WeakMap,i=new nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*T*4*h),m=new Io(b,S,T,h);m.type=vn,m.needsUpdate=!0;let y=M*4;for(let w=0;w<h;w++){let C=g[w],I=x[w],D=_[w],U=S*T*4*w;for(let B=0;B<C.count;B++){let V=B*y;f===!0&&(i.fromBufferAttribute(C,B),b[U+V+0]=i.x,b[U+V+1]=i.y,b[U+V+2]=i.z,b[U+V+3]=0),p===!0&&(i.fromBufferAttribute(I,B),b[U+V+4]=i.x,b[U+V+5]=i.y,b[U+V+6]=i.z,b[U+V+7]=0),v===!0&&(i.fromBufferAttribute(D,B),b[U+V+8]=i.x,b[U+V+9]=i.y,b[U+V+10]=i.z,b[U+V+11]=D.itemSize===4?i.w:1)}}d={count:h,texture:m,size:new se(S,T)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var B_={[rh]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[ta]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function k_(s,e,t,n,i,r){let o=new yt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new qe;u.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let h=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(u,h),f=new hi(-1,1,1,-1,0,1),p=null,v=null,g=!1,x,_=null,M=[],S=!1,T=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let y=0;y<M.length;y++){let A=M[y];A.setSize&&A.setSize(b,m)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;let m=o.width,y=o.height;M.length>0&&a===null&&(a=new yt(m,y,{type:Ot,depthBuffer:!1,stencilBuffer:!1}),l=new yt(m,y,{type:Ot,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&M.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new In(m,y),r===!0&&(c.format=Ii,c.type=sr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(m,y),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,m){if(g||b.toneMapping===Pi&&M.length===0)return!1;if(_=m,m!==null){let y=m.width,A=m.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return S===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Pi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=x,g=!0;let m=performance.now(),y=(m-T)/1e3;T=m;let A=o,w=a;for(let C=0;C<M.length;C++){let I=M[C];I.enabled!==!1&&(I.render(b,w,A,y),I.needsSwap!==!1&&(A=w,w=w===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,h.defines={},Xe.getTransfer(p)===at&&(h.defines.SRGB_TRANSFER="");let C=B_[v];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(_),b.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var mm=new Yt,gm=new In(1,1),xm=new ko(1),vm=new Io,_m=new ml,ym=new js,$p=[],Zp=[],jp=new Float32Array(16),Kp=new Float32Array(9),Jp=new Float32Array(4);function Zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$p[i];if(r===void 0&&(r=new Float32Array(i),$p[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Pc(s,e){let t=Zp[e];t===void 0&&(t=new Int32Array(e),Zp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function z_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function H_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function G_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function W_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Jp.set(n),s.uniformMatrix2fv(this.addr,!1,Jp),Zt(t,n)}}function X_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Kp.set(n),s.uniformMatrix3fv(this.addr,!1,Kp),Zt(t,n)}}function q_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;jp.set(n),s.uniformMatrix4fv(this.addr,!1,jp),Zt(t,n)}}function Y_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function j_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function K_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Ic(s){return s.version===0&&(s.compareFunction=Mh,s.needsUpdate=!0),s}function ty(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ic(gm):r=mm,t.setTexture2D(e||r,i)}function ny(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_m,i)}function iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ic(xm):r=ym,t.setTextureCube(e||r,i)}function sy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vm,i)}function ry(s){switch(s){case 5126:return z_;case 35664:return V_;case 35665:return H_;case 35666:return G_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return $_;case 35668:case 35672:return Z_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return J_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(s,e){s.uniform1fv(this.addr,e)}function ay(s,e){let t=Zr(e,this.size,2);s.uniform2fv(this.addr,t)}function ly(s,e){let t=Zr(e,this.size,3);s.uniform3fv(this.addr,t)}function cy(s,e){let t=Zr(e,this.size,4);s.uniform4fv(this.addr,t)}function uy(s,e){let t=Zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hy(s,e){let t=Zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dy(s,e){let t=Zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fy(s,e){s.uniform1iv(this.addr,e)}function py(s,e){s.uniform2iv(this.addr,e)}function my(s,e){s.uniform3iv(this.addr,e)}function gy(s,e){s.uniform4iv(this.addr,e)}function xy(s,e){s.uniform1uiv(this.addr,e)}function vy(s,e){s.uniform2uiv(this.addr,e)}function _y(s,e){s.uniform3uiv(this.addr,e)}function yy(s,e){s.uniform4uiv(this.addr,e)}function My(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ic(gm):o=mm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function by(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||_m,r[o])}function Sy(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ic(xm):o=ym;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function wy(s,e,t){let n=this.cache,i=e.length,r=Pc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vm,r[o])}function Ay(s){switch(s){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return hy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Qp(s,e){s.seq.push(e),s.map[e.id]=e}function Ty(s,e,t){let n=s.name,i=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qp(t,c===void 0?new Uh(a,s,e):new Fh(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Oh(a),Qp(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ty(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function em(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ey=37297,Ry=0;function Cy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var tm=new Ne;function Py(s){Xe._getMatrix(tm,Xe.workingColorSpace,s);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case Co:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cy(s.getShaderSource(e),a)}else return r}function Iy(s,e){let t=Py(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[rh]:"Linear",[oh]:"Reinhard",[ah]:"Cineon",[lh]:"ACESFilmic",[uh]:"AgX",[ta]:"Neutral",[ch]:"Custom"};function Dy(s,e){let t=Ly[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new L;function Ny(){Xe.getLuminanceCoefficients(Tc);let s=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Fy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function fa(s){return s!==""}function im(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(By,ky)}function ky(s,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(s){return s.replace(zy,Vy)}function Vy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function om(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Hy={[er]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Gy(s){return Hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[Ss]:"ENVMAP_MODE_REFRACTION"};function Xy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function Yy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qy[s.combine]||"ENVMAP_BLENDING_NONE"}function $y(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),h=Yy(t),d=Uy(t),f=Fy(r),p=i.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(v=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=Bh(o),o=im(o,t),o=sm(o,t),a=Bh(a),a=im(a,t),a=sm(a,t),o=rm(o),a=rm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+o,M=x+g+a,S=em(i,i.VERTEX_SHADER,_),T=em(i,i.FRAGMENT_SHADER,M);i.attachShader(p,S),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(w){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(S)||"",D=i.getShaderInfoLog(T)||"",U=C.trim(),B=I.trim(),V=D.trim(),F=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,T);else{let X=nm(i,S,"vertex"),J=nm(i,T,"fragment");De("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+X+`
`+J)}else U!==""?Ce("WebGLProgram: Program Info Log:",U):(B===""||V==="")&&(q=!1);q&&(w.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:V,prefix:g}})}i.deleteShader(S),i.deleteShader(T),m=new Yr(i,p),y=Oy(i,p)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,Ey)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var Zy=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function jy(s){return s===ws||s===la||s===ca}function Ky(s,e,t,n,i,r){let o=new Ur,a=new kh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,A,w,C,I){let D=w.fog,U=C.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||B,V),q=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ce("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pe=J!==void 0?J.length:0,Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let ke,K,xe,Se;if(q){let ge=Ni[q];ke=ge.vertexShader,K=ge.fragmentShader}else{ke=m.vertexShader,K=m.fragmentShader;let ge=a.getVertexShaderStage(m),$e=a.getFragmentShaderStage(m);a.update(m,ge,$e),xe=ge.id,Se=$e.id}let Le=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Ve=C.isInstancedMesh===!0,Vt=C.isBatchedMesh===!0,Ue=!!m.map,ct=!!m.matcap,bt=!!F,Qe=bt&&F.isPMREMTexture===!0,Jt=!!m.aoMap,It=!!m.lightMap,On=!!m.bumpMap&&m.wireframe===!1,St=!!m.normalMap,ni=!!m.displacementMap,Qt=!!m.emissiveMap,Rn=!!m.metalnessMap,Bn=!!m.roughnessMap,kn=m.anisotropy>0,z=m.clearcoat>0,zn=m.diffuseRoughness>0,wt=m.dispersion>0,At=m.retroreflectivity>0,le=m.iridescence>0,Wt=m.sheen>0,Fe=m.transmission>0,ze=kn&&!!m.anisotropyMap,P=z&&!!m.clearcoatMap,E=z&&!!m.clearcoatNormalMap,H=z&&!!m.clearcoatRoughnessMap,ee=zn&&!!m.diffuseRoughnessMap,Q=le&&!!m.iridescenceMap,oe=le&&!!m.iridescenceThicknessMap,ce=Wt&&!!m.sheenColorMap,Z=Wt&&!!m.sheenRoughnessMap,j=!!m.specularMap,ae=!!m.specularColorMap,be=!!m.specularIntensityMap,N=Fe&&!!m.transmissionMap,$=Fe&&!!m.thicknessMap,te=!!m.gradientMap,re=!!m.alphaMap,de=m.alphaTest>0,me=!!m.alphaHash,Oe=!!m.extensions,ne=Pi;m.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ne=s.toneMapping);let We=Qe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Re={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:ke,fragmentShader:K,defines:m.defines,customVertexShaderID:xe,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Vt,batchingColor:Vt&&C._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&C.instanceColor!==null,instancingMorph:Ve&&C.morphTexture!==null,outputColorSpace:Le===null?s.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ue,matcap:ct,envMap:bt,envMapMode:bt&&F.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?We.length-1:null,envMapSize:Qe?We[0].width:null,aoMap:Jt,lightMap:It,bumpMap:On,normalMap:St,displacementMap:ni,emissiveMap:Qt,normalMapObjectSpace:St&&m.normalMapType===Pp,normalMapTangentSpace:St&&m.normalMapType===Mc,packedNormalMap:St&&m.normalMapType===Mc&&jy(m.normalMap.format),metalnessMap:Rn,roughnessMap:Bn,anisotropy:kn,anisotropyMap:ze,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:zn,diffuseRoughnessMap:ee,dispersion:wt,retroreflection:At,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:Wt,sheenColorMap:ce,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ae,specularIntensityMap:be,transmission:Fe,transmissionMap:N,thicknessMap:$,gradientMap:te,opaque:m.transparent===!1&&m.blending===Hr&&m.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:me,combine:m.combine,mapUv:Ue&&f(m.map.channel),aoMapUv:Jt&&f(m.aoMap.channel),lightMapUv:It&&f(m.lightMap.channel),bumpMapUv:On&&f(m.bumpMap.channel),normalMapUv:St&&f(m.normalMap.channel),displacementMapUv:ni&&f(m.displacementMap.channel),emissiveMapUv:Qt&&f(m.emissiveMap.channel),metalnessMapUv:Rn&&f(m.metalnessMap.channel),roughnessMapUv:Bn&&f(m.roughnessMap.channel),anisotropyMapUv:ze&&f(m.anisotropyMap.channel),clearcoatMapUv:P&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(m.sheenRoughnessMap.channel),specularMapUv:j&&f(m.specularMap.channel),specularColorMapUv:ae&&f(m.specularColorMap.channel),specularIntensityMapUv:be&&f(m.specularIntensityMap.channel),transmissionMapUv:N&&f(m.transmissionMap.channel),thicknessMapUv:$&&f(m.thicknessMap.channel),alphaMapUv:re&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(St||kn),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ue||re),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&St===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===at,decodeVideoTextureEmissive:Qt&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===at,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ft,flipSided:m.side===Ft,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&m.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)y.push(A),y.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let y=d[m.type],A;if(y){let w=Ni[y];A=wc.clone(w.uniforms)}else A=m.uniforms;return A}function M(m,y){let A=u.get(y);return A!==void 0?++A.usedTimes:(A=new $y(s,y,m,i),c.push(A),u.set(y,A)),A}function S(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){a.remove(m)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:b}}function Jy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function am(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function lm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,g,x){let _=s[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:x},s[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=x),e++,_}function l(d,f,p,v,g,x,_){_.reversedDepth===!0&&(g=-g);let M=a(d,f,p,v,g,x);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(d,f,p,v,g,x){let _=a(d,f,p,v,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||Qy),n.length>1&&n.sort(f||am),i.length>1&&i.sort(f||am)}function h(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function eM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new lm,s.set(n,[o])):i>=r.length?(o=new lm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function tM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Te};break;case"SpotLight":t={position:new L,direction:new L,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function nM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var iM=0;function sM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function rM(s){let e=new tM,t=nM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new _e,o=new _e;function a(c){let u=0,h=0,d=0,f=0,p=0,v=0,g=0,x=0,_=0,M=0,S=0,T=0,b=0,m=0,y=0,A=0;c.sort(sM);for(let C=0,I=c.length;C<I;C++){let D=c[C],U=D.color,B=D.intensity,V=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,J=t.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=F;let pe=X.getViewportCount();for(let Me=0;Me<pe;Me++)n.sunShadowMatrix[v+Me]=X.getMatrix(Me),n.sunShadowCascade[v+Me]=X._cascadeData[Me];v+=pe,p++}n.sun[f]=q,f++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,J=t.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=q,g++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=V,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;let X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=F,m++}_++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=q,M++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let X=D.shadow,J=t.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=D.shadow.matrix,b++}n.point[x]=q,x++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(B),q.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[S]=q,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==x||w.spotLength!==_||w.rectAreaLength!==M||w.hemiLength!==S||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==m||w.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=g,w.pointLength=x,w.spotLength=_,w.rectAreaLength=M,w.hemiLength=S,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=m,w.numSpotMaps=y,n.version=iM++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,g=0,x=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let S=c[_];if(S.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),d++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function cm(s){let e=new rM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new cm(s),e.set(i,[a])):r>=o.length?(a=new cm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`,cM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],uM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],um=new _e,da=new L,Dh=new L;function hM(s,e,t){let n=new Ai,i=new se,r=new se,o=new nt,a=new Rl,l=new Cl,c={},u=t.maxTextureSize,h={[Ci]:Ft,[Ft]:Ci,[ft]:ft},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:aM,fragmentShader:lM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let x=this.type;this.render=function(b,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===op&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let A=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(tr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=x!==this.type;D&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let V=b[U],F=V.shadow;if(F===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let q=F.getFrameExtents();i.multiply(q),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/q.x),i.x=r.x*q.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/q.y),i.y=r.y*q.y,F.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vr){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new yt(i.x,i.y,{format:ws,type:Ot,minFilter:lt,magFilter:lt,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new In(i.x,i.y,vn),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=bi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt}else V.isPointLight?(F.map=new or(i.x),F.map.depthTexture=new ko(i.x,fi)):(F.map=new yt(i.x,i.y),F.map.depthTexture=new In(i.x,i.y,fi)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=bi,this.type===er?(F.map.depthTexture.compareFunction=X?yh:_h,F.map.depthTexture.minFilter=lt,F.map.depthTexture.magFilter=lt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,y);let pe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let Me=0;Me<J;Me++){let ke=F.getCamera(Me);if(V.isPointLight){let K=F.camera,xe=F.matrix,Se=V.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),da.setFromMatrixPosition(V.matrixWorld),K.position.copy(da),Dh.copy(K.position),Dh.add(cM[Me]),K.up.copy(uM[Me]),K.lookAt(Dh),K.updateMatrixWorld(),xe.makeTranslation(-da.x,-da.y,-da.z),um.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(um,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,Me),s.clear();else{Me===0&&(s.setRenderTarget(F.map),s.clear());let K=F.getViewport(Me);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(o)}n=F.getFrustum(Me),S(m,y,ke,V,pe,this.type)}F.isPointLightShadow!==!0&&this.type===Vr&&_(F,y),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(A,w,C)};function _(b,m){let y=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new yt(i.x,i.y,{format:ws,type:Ot}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(m,null,y,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(m,null,y,f,v,null)}function M(b,m,y,A){let w=null,C=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=y.isPointLight===!0?l:a,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=w.uuid,D=m.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let B=U[D];B===void 0&&(B=w.clone(),U[D]=B,m.addEventListener("dispose",T)),w=B}if(w.visible=m.visible,w.wireframe=m.wireframe,A===Vr?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:h[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=s.properties.get(w);I.light=y}return w}function S(b,m,y,A,w,C){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let U=e.update(b),B=b.material;if(Array.isArray(B)){let V=U.groups;for(let F=0,q=V.length;F<q;F++){let X=V[F],J=B[X.materialIndex];if(J&&J.visible){let pe=M(b,J,A,C);b.onBeforeShadow(s,b,m,y,U,pe,X),s.renderBufferDirect(y,null,U,pe,b,X),b.onAfterShadow(s,b,m,y,U,pe,X)}}}else if(B.visible){let V=M(b,B,A,C);b.onBeforeShadow(s,b,m,y,U,V,null),s.renderBufferDirect(y,null,U,V,b,null),b.onAfterShadow(s,b,m,y,U,V,null)}}let D=b.children;for(let U=0,B=D.length;U<B;U++)S(D[U],m,y,A,w,C)}function T(b){b.target.removeEventListener("dispose",T);for(let y in c){let A=c[y],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function dM(s,e){function t(){let N=!1,$=new nt,te=null,re=new nt(0,0,0,0);return{setMask:function(de){te!==de&&!N&&(s.colorMask(de,de,de,de),te=de)},setLocked:function(de){N=de},setClear:function(de,me,Oe,ne,We){We===!0&&(de*=ne,me*=ne,Oe*=ne),$.set(de,me,Oe,ne),re.equals($)===!1&&(s.clearColor(de,me,Oe,ne),re.copy($))},reset:function(){N=!1,te=null,re.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,te=null,re=null,de=null;return{setReversed:function(me){if($!==me){let Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),$=me;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(me){me?ve(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(me){te!==me&&!N&&(s.depthMask(me),te=me)},setFunc:function(me){if($&&(me=zp[me]),re!==me){switch(me){case ol:s.depthFunc(s.NEVER);break;case al:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case Cr:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case hl:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=me}},setLocked:function(me){N=me},setClear:function(me){de!==me&&(de=me,$&&(me=1-me),s.clearDepth(me))},reset:function(){N=!1,te=null,re=null,de=null,$=!1}}}function i(){let N=!1,$=null,te=null,re=null,de=null,me=null,Oe=null,ne=null,We=null;return{setTest:function(Re){N||(Re?ve(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(Re){$!==Re&&!N&&(s.stencilMask(Re),$=Re)},setFunc:function(Re,ge,$e){(te!==Re||re!==ge||de!==$e)&&(s.stencilFunc(Re,ge,$e),te=Re,re=ge,de=$e)},setOp:function(Re,ge,$e){(me!==Re||Oe!==ge||ne!==$e)&&(s.stencilOp(Re,ge,$e),me=Re,Oe=ge,ne=$e)},setLocked:function(Re){N=Re},setClear:function(Re){We!==Re&&(s.clearStencil(Re),We=Re)},reset:function(){N=!1,$=null,te=null,re=null,de=null,me=null,Oe=null,ne=null,We=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,g=!1,x=null,_=null,M=null,S=null,T=null,b=null,m=null,y=new Te(0,0,0),A=0,w=!1,C=null,I=null,D=null,U=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=q>=2);let J=null,pe={},Me=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),K=new nt().fromArray(Me),xe=new nt().fromArray(ke);function Se(N,$,te,re){let de=new Uint8Array(4),me=s.createTexture();s.bindTexture(N,me),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<te;Oe++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D($+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return me}let Le={};Le[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Le[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Le[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),o.setFunc(Cr),St(!1),ni(Qu),ve(s.CULL_FACE),It(tr);function ve(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Ve(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function Vt(N,$){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(s.bindFramebuffer(N,$),d[N]=$,!0)}function Ue(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function ct(N,$){let te=p,re=!1;if(N){te=f.get($),te===void 0&&(te=[],f.set($,te));let de=N.textures;if(te.length!==de.length||te[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Oe=de.length;me<Oe;me++)te[me]=s.COLOR_ATTACHMENT0+me;te.length=de.length,re=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,re=!0);re&&s.drawBuffers(te)}function bt(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let Qe={[nr]:s.FUNC_ADD,[lp]:s.FUNC_SUBTRACT,[cp]:s.FUNC_REVERSE_SUBTRACT};Qe[up]=s.MIN,Qe[hp]=s.MAX;let Jt={[dp]:s.ZERO,[fp]:s.ONE,[pp]:s.SRC_COLOR,[nh]:s.SRC_ALPHA,[yp]:s.SRC_ALPHA_SATURATE,[vp]:s.DST_COLOR,[gp]:s.DST_ALPHA,[mp]:s.ONE_MINUS_SRC_COLOR,[ih]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[xp]:s.ONE_MINUS_DST_ALPHA,[Mp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[Sp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function It(N,$,te,re,de,me,Oe,ne,We,Re){if(N===tr){g===!0&&(Ve(s.BLEND),g=!1);return}if(g===!1&&(ve(s.BLEND),g=!0),N!==ap){if(N!==x||Re!==w){if((_!==nr||T!==nr)&&(s.blendEquation(s.FUNC_ADD),_=nr,T=nr),Re)switch(N){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ea:s.blendFunc(s.ONE,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:De("WebGLState: Invalid blending: ",N);break}else switch(N){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eh:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",N);break}M=null,S=null,b=null,m=null,y.set(0,0,0),A=0,x=N,w=Re}return}de=de||$,me=me||te,Oe=Oe||re,($!==_||de!==T)&&(s.blendEquationSeparate(Qe[$],Qe[de]),_=$,T=de),(te!==M||re!==S||me!==b||Oe!==m)&&(s.blendFuncSeparate(Jt[te],Jt[re],Jt[me],Jt[Oe]),M=te,S=re,b=me,m=Oe),(ne.equals(y)===!1||We!==A)&&(s.blendColor(ne.r,ne.g,ne.b,We),y.copy(ne),A=We),x=N,w=!1}function On(N,$){N.side===ft?Ve(s.CULL_FACE):ve(s.CULL_FACE);let te=N.side===Ft;$&&(te=!te),St(te),N.blending===Hr&&N.transparent===!1?It(tr):It(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let re=N.stencilWrite;a.setTest(re),re&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Rn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function ni(N){N!==sp?(ve(s.CULL_FACE),N!==I&&(N===Qu?s.cullFace(s.BACK):N===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),I=N}function Qt(N){N!==D&&(F&&s.lineWidth(N),D=N)}function Rn(N,$,te){N?(ve(s.POLYGON_OFFSET_FILL),(U!==$||B!==te)&&(U=$,B=te,o.getReversed()&&($=-$,te=-te),s.polygonOffset($,te))):Ve(s.POLYGON_OFFSET_FILL)}function Bn(N){N?ve(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function kn(N){N===void 0&&(N=s.TEXTURE0+V-1),J!==N&&(s.activeTexture(N),J=N)}function z(N,$,te){te===void 0&&(J===null?te=s.TEXTURE0+V-1:te=J);let re=pe[te];re===void 0&&(re={type:void 0,texture:void 0},pe[te]=re),(re.type!==N||re.texture!==$)&&(J!==te&&(s.activeTexture(te),J=te),s.bindTexture(N,$||Le[N]),re.type=N,re.texture=$)}function zn(){let N=pe[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function wt(){try{s.compressedTexImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function At(){try{s.compressedTexImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function le(){try{s.texSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function Wt(){try{s.texSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function Fe(){try{s.compressedTexSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function P(){try{s.texStorage2D(...arguments)}catch(N){De("WebGLState:",N)}}function E(){try{s.texStorage3D(...arguments)}catch(N){De("WebGLState:",N)}}function H(){try{s.texImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function ee(){try{s.texImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function Q(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function oe(N,$){h[N]!==$&&(s.pixelStorei(N,$),h[N]=$)}function ce(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function Z(N){xe.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),xe.copy(N))}function j(N,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let re=te.get(N);re===void 0&&(re=s.getUniformBlockIndex($,N.name),s.uniformBlockBinding($,re,re),te.set(N,re))}function ae(N,$,te){let de=c.get($).get(N);l[de]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,te),l[de]=te)}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,pe={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,x=null,_=null,M=null,S=null,T=null,b=null,m=null,y=new Te(0,0,0),A=0,w=!1,C=null,I=null,D=null,U=null,B=null,K.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ve,bindFramebuffer:Vt,getBoundFramebuffer:Ue,drawBuffers:ct,useProgram:bt,setBlending:It,setMaterial:On,setFlipSided:St,setCullFace:ni,setLineWidth:Qt,setPolygonOffset:Rn,setScissorTest:Bn,activeTexture:kn,bindTexture:z,unbindTexture:zn,compressedTexImage2D:wt,compressedTexImage3D:At,texImage2D:H,texImage3D:ee,pixelStorei:oe,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ae,texStorage2D:P,texStorage3D:E,texSubImage2D:le,texSubImage3D:Wt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ze,scissor:ce,viewport:Z,reset:be}}function fM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return g?new OffscreenCanvas(P,E):Lr("canvas")}function _(P,E,H){let ee=1,Q=ze(P);if((Q.width>H||Q.height>H)&&(ee=H/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(ee*Q.width),ce=Math.floor(ee*Q.height);d===void 0&&(d=x(oe,ce));let Z=E?x(oe,ce):d;return Z.width=oe,Z.height=ce,Z.getContext("2d").drawImage(P,0,0,oe,ce),Ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+ce+")."),Z}else return"data"in P&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function M(P){return P.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){s.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,E,H,ee,Q,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),H===s.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),E===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),H===s.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),H===s.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),E===s.RGBA){let j=oe?Co:Xe.getTransfer(Q);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=j===at?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),H===s.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(P,E){let H;return P?E===null||E===fi||E===sr?H=s.DEPTH24_STENCIL8:E===vn?H=s.DEPTH32F_STENCIL8:E===Wr&&(H=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fi||E===sr?H=s.DEPTH_COMPONENT24:E===vn?H=s.DEPTH_COMPONENT32F:E===Wr&&(H=s.DEPTH_COMPONENT16),H}function y(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==xt&&P.minFilter!==lt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),v.register(P,E,E)}function w(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function C(P){D(P.target)}function I(P){U(P.target)}function D(P){P.removeEventListener("dispose",C),w(P),V(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function U(P){P.removeEventListener("dispose",I),w(P),q(P)}function B(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):D(E))}p.clear(),h.clear()}function V(P){let E=n.get(P);if(E.__webglInit===void 0)return;let H=P.source,ee=f.get(H);if(ee){let Q=ee[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(P),Object.keys(ee).length===0&&f.delete(H)}n.remove(P)}function F(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let H=P.source,ee=f.get(H);delete ee[E.__cacheKey],o.memory.textures--}function q(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&D(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let oe=0;oe<E.__webglFramebuffer[Q].length;oe++)s.deleteFramebuffer(E.__webglFramebuffer[Q][oe]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=P.textures;for(let Q=0,oe=ee.length;Q<oe;Q++){let ce=n.get(ee[Q]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(ee[Q])}n.remove(P)}let X=0;function J(){X=0}function pe(){return X}function Me(P){X=P}function ke(){let P=X;return P>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,P}function K(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function xe(P,E){let H=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let ee=P.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{It(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Se(P,E){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){It(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function Le(P,E){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){It(H,P,E);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function ve(P,E){let H=n.get(P);if(P.version>0&&H.__version!==P.version){On(H,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let Ve={[Nt]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Pr]:s.MIRRORED_REPEAT},Vt={[xt]:s.NEAREST,[Gr]:s.NEAREST_MIPMAP_NEAREST,[ia]:s.NEAREST_MIPMAP_LINEAR,[lt]:s.LINEAR,[Bl]:s.LINEAR_MIPMAP_NEAREST,[Mt]:s.LINEAR_MIPMAP_LINEAR},Ue={[Lp]:s.NEVER,[Mh]:s.ALWAYS,[Dp]:s.LESS,[_h]:s.LEQUAL,[Np]:s.EQUAL,[yh]:s.GEQUAL,[Up]:s.GREATER,[Fp]:s.NOTEQUAL};function ct(P,E){let H=E.magFilter,ee=E.minFilter;if(E.type===vn&&E.format!==bi&&E.format!==Ii&&e.has("OES_texture_float_linear")===!1&&((H!==xt||ee!==xt&&ee!==Gr)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=xt,ee=ee!==xt&&ee!==lt&&E.mipmaps.length>0?Gr:xt),s.texParameteri(P,s.TEXTURE_WRAP_S,Ve[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ve[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ve[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Vt[H]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Vt[ee]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xt||E.minFilter!==ia&&E.minFilter!==Mt||E.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function bt(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),A(E));let ee=E.source,Q=f.get(ee);Q===void 0&&(Q={},f.set(ee,Q));let oe=K(E);if(oe!==P.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[oe].usedTimes++;let ce=Q[P.__cacheKey];ce!==void 0&&(Q[P.__cacheKey].usedTimes--,ce.usedTimes===0&&F(E)),P.__cacheKey=oe,P.__webglTexture=Q[oe].texture}return H}function Qe(P,E,H){return Math.floor(Math.floor(P/H)/E)}function Jt(P,E,H,ee){let oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,ee,E.data);else{oe.sort((be,N)=>be.start-N.start);let ce=0;for(let be=1;be<oe.length;be++){let N=oe[ce],$=oe[be],te=N.start+N.count,re=Qe($.start,E.width,4),de=Qe(N.start,E.width,4);$.start<=te+1&&re===de&&Qe($.start+$.count-1,E.width,4)===re?N.count=Math.max(N.count,$.start+$.count-N.start):(++ce,oe[ce]=$)}oe.length=ce+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let be=0,N=oe.length;be<N;be++){let $=oe[be],te=Math.floor($.start/4),re=Math.ceil($.count/4),de=te%E.width,me=Math.floor(te/E.width),Oe=re,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,me),t.texSubImage2D(s.TEXTURE_2D,0,de,me,Oe,ne,H,ee,E.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function It(P,E,H){let ee=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=bt(P,E),oe=E.source;t.bindTexture(ee,P.__webglTexture,s.TEXTURE0+H);let ce=n.get(oe);if(oe.version!==ce.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=Xe.getPrimaries(Xe.workingColorSpace),We=E.colorSpace===ns?null:Xe.getPrimaries(E.colorSpace),Re=E.colorSpace===ns||ne===We?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let j=_(E.image,!1,i.maxTextureSize);j=Fe(E,j);let ae=r.convert(E.format,E.colorSpace),be=r.convert(E.type),N=b(E.internalFormat,ae,be,E.normalized,E.colorSpace,E.isVideoTexture);ct(ee,E);let $,te=E.mipmaps,re=E.isVideoTexture!==!0,de=ce.__version===void 0||Q===!0,me=oe.dataReady,Oe=y(E,j);if(E.isDepthTexture)N=m(E.format===Ii,E.type),de&&(re?t.texStorage2D(s.TEXTURE_2D,1,N,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ae,be,null));else if(E.isDataTexture)if(te.length>0){re&&de&&t.texStorage2D(s.TEXTURE_2D,Oe,N,te[0].width,te[0].height);for(let ne=0,We=te.length;ne<We;ne++)$=te[ne],re?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,ae,be,$.data):t.texImage2D(s.TEXTURE_2D,ne,N,$.width,$.height,0,ae,be,$.data);E.generateMipmaps=!1}else re?(de&&t.texStorage2D(s.TEXTURE_2D,Oe,N,j.width,j.height),me&&Jt(E,j,ae,be)):t.texImage2D(s.TEXTURE_2D,0,N,j.width,j.height,0,ae,be,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,N,te[0].width,te[0].height,j.depth);for(let ne=0,We=te.length;ne<We;ne++)if($=te[ne],E.format!==un)if(ae!==null)if(re){if(me)if(E.layerUpdates.size>0){let Re=Ih($.width,$.height,E.format,E.type);for(let ge of E.layerUpdates){let $e=$.data.subarray(ge*Re/$.data.BYTES_PER_ELEMENT,(ge+1)*Re/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,ge,$.width,$.height,1,ae,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,j.depth,ae,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,N,$.width,$.height,j.depth,0,$.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,j.depth,ae,be,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,N,$.width,$.height,j.depth,0,ae,be,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&de&&t.texStorage2D(s.TEXTURE_2D,Oe,N,te[0].width,te[0].height);for(let ne=0,We=te.length;ne<We;ne++)$=te[ne],E.format!==un?ae!==null?re?me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,ae,$.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,N,$.width,$.height,0,$.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,$.width,$.height,ae,be,$.data):t.texImage2D(s.TEXTURE_2D,ne,N,$.width,$.height,0,ae,be,$.data)}else if(E.isDataArrayTexture)if(re){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,N,j.width,j.height,j.depth),me)if(E.layerUpdates.size>0){let ne=Ih(j.width,j.height,E.format,E.type);for(let We of E.layerUpdates){let Re=j.data.subarray(We*ne/j.data.BYTES_PER_ELEMENT,(We+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,We,j.width,j.height,1,ae,be,Re)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ae,be,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,ae,be,j.data);else if(E.isData3DTexture)re?(de&&t.texStorage3D(s.TEXTURE_3D,Oe,N,j.width,j.height,j.depth),me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ae,be,j.data)):t.texImage3D(s.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,ae,be,j.data);else if(E.isFramebufferTexture){if(de)if(re)t.texStorage2D(s.TEXTURE_2D,Oe,N,j.width,j.height);else{let ne=j.width,We=j.height;for(let Re=0;Re<Oe;Re++)t.texImage2D(s.TEXTURE_2D,Re,N,ne,We,0,ae,be,null),ne>>=1,We>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ne=s.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),h.add(E),ne.onpaint=$e=>{let Ht=$e.changedElements;for(let ii of h)Ht.includes(ii.image)&&(ii.needsUpdate=!0)},ne.requestPaint();return}let We;try{We=ne.getElementImageDefaultSize(j)}catch($e){if($e.name!=="InvalidStateError")throw $e;ne.requestPaint();return}let Re=Math.ceil(We.width),ge=Math.ceil(We.height);if(Re===0||ge===0)return;(de||P.__width!==Re||P.__height!==ge)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Re,ge,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Re,P.__height=ge),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Re,height:ge}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&de){let ne=ze(te[0]);t.texStorage2D(s.TEXTURE_2D,Oe,N,ne.width,ne.height)}for(let ne=0,We=te.length;ne<We;ne++)$=te[ne],re?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ae,be,$):t.texImage2D(s.TEXTURE_2D,ne,N,ae,be,$);E.generateMipmaps=!1}else if(re){if(de){let ne=ze(j);t.texStorage2D(s.TEXTURE_2D,Oe,N,ne.width,ne.height)}me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,be,j)}else t.texImage2D(s.TEXTURE_2D,0,N,ae,be,j);M(E)&&E.mipmapsAutoUpdate===!0&&S(ee),ce.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function On(P,E,H){if(E.image.length!==6)return;let ee=bt(P,E),Q=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let oe=n.get(Q);if(Q.version!==oe.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let ce=Xe.getPrimaries(Xe.workingColorSpace),Z=E.colorSpace===ns?null:Xe.getPrimaries(E.colorSpace),j=E.colorSpace===ns||ce===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ae=E.isCompressedTexture||E.image[0].isCompressedTexture,be=E.image[0]&&E.image[0].isDataTexture,N=[];for(let ge=0;ge<6;ge++)!ae&&!be?N[ge]=_(E.image[ge],!0,i.maxCubemapSize):N[ge]=be?E.image[ge].image:E.image[ge],N[ge]=Fe(E,N[ge]);let $=N[0],te=r.convert(E.format,E.colorSpace),re=r.convert(E.type),de=b(E.internalFormat,te,re,E.normalized,E.colorSpace),me=E.isVideoTexture!==!0,Oe=oe.__version===void 0||ee===!0,ne=Q.dataReady,We=y(E,$);ct(s.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(de=m(E.format===Ii,E.type),Oe)if(me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,$.width,$.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,$.width,$.height,0,te,re,null)}else if(ae){me&&Oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,We,de,$.width,$.height);for(let ge=0;ge<6;ge++){Re=N[ge].mipmaps;for(let $e=0;$e<Re.length;$e++){let Ht=Re[$e];E.format!==un?te!==null?me?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,Ht.width,Ht.height,te,Ht.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,de,Ht.width,Ht.height,0,Ht.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,Ht.width,Ht.height,te,re,Ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,de,Ht.width,Ht.height,0,te,re,Ht.data)}}}else{if(Re=E.mipmaps,me&&Oe){Re.length>0&&We++;let ge=ze(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,We,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(be){me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,N[ge].width,N[ge].height,te,re,N[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,N[ge].width,N[ge].height,0,te,re,N[ge].data);for(let $e=0;$e<Re.length;$e++){let ii=Re[$e].image[ge].image;me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,ii.width,ii.height,te,re,ii.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,de,ii.width,ii.height,0,te,re,ii.data)}}else{me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,re,N[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,te,re,N[ge]);for(let $e=0;$e<Re.length;$e++){let Ht=Re[$e];me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,te,re,Ht.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,de,te,re,Ht.image[ge])}}}M(E)&&E.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),oe.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,H,ee,Q,oe){let ce=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),j=b(H.internalFormat,ce,Z,H.normalized,H.colorSpace),ae=n.get(E),be=n.get(H);if(be.__renderTarget=E,!ae.__hasExternalTextures){let N=Math.max(1,E.width>>oe),$=Math.max(1,E.height>>oe);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,j,N,$,E.depth,0,ce,Z,null):t.texImage2D(Q,oe,j,N,$,0,ce,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,be.__webglTexture,0,At(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,be.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ni(P,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let ee=E.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,oe=m(E.stencilBuffer,Q),ce=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(E),oe,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(E),oe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,oe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,P)}else{let ee=E.textures;for(let Q=0;Q<ee.length;Q++){let oe=ee[Q],ce=r.convert(oe.format,oe.colorSpace),Z=r.convert(oe.type),j=b(oe.internalFormat,ce,Z,oe.normalized,oe.colorSpace);le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(E),j,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(E),j,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,j,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qt(P,E,H){let ee=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let oe=ee?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),ee?ve(E.depthTexture,0):xe(E.depthTexture,0);let ce=Q.__webglTexture,Z=At(E),j=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ae=E.depthTexture.format===Ii?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===bi)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,j,ce,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ae,j,ce,0);else if(E.depthTexture.format===Ii)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,j,ce,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ae,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(P){let E=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ee=0;ee<6;ee++)Qt(E.__webglFramebuffer[ee],P,ee);else P.texture.mipmaps.length>0?Qt(E.__webglFramebuffer[0],P,0):Qt(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=s.createRenderbuffer(),ni(E.__webglDepthbuffer[ee],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ni(E.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Bn(P,E,H){let ee=n.get(P);E!==void 0&&St(ee.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Rn(P)}function kn(P){let E=P.texture,H=n.get(P),ee=n.get(E);P.addEventListener("dispose",I),A(P);let Q=P.textures,oe=P.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=E.version,o.memory.textures++),oe){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[Z][j]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Z=0,j=Q.length;Z<j;Z++){let ae=n.get(Q[Z]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&le(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ae=r.convert(j.format,j.colorSpace),be=r.convert(j.type),N=b(j.internalFormat,ae,be,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),$=At(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,N,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ni(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),ct(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)St(H.__webglFramebuffer[Z][j],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else St(H.__webglFramebuffer[Z],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?S(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Z=0,j=Q.length;Z<j;Z++){let ae=Q[Z],be=n.get(ae),N=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,be.__webglTexture),ct(N,ae),St(H.__webglFramebuffer,P,ae,s.COLOR_ATTACHMENT0+Z,N,0),M(ae)&&S(N)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,ee.__webglTexture),ct(Z,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)St(H.__webglFramebuffer[j],P,E,s.COLOR_ATTACHMENT0,Z,j);else St(H.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,Z,0);M(E)?S(Z):E.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Rn(P)}function z(P){let E=P.textures;for(let H=0,ee=E.length;H<ee;H++){let Q=E[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let oe=T(P),ce=n.get(Q).__webglTexture;t.bindTexture(oe,ce),S(oe),t.unbindTexture()}}}let zn=[];function wt(P){if(P.samples>0){if(le(P)===!1){let E=P.textures,H=P.width,ee=P.height,Q=s.COLOR_BUFFER_BIT,oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(P),Z=E.length>1;if(Z)for(let ae=0;ae<E.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<E.length;ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let be=n.get(E[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,be,0)}s.blitFramebuffer(0,0,H,ee,0,0,H,ee,Q,s.NEAREST),l===!0&&(zn.length=0,zn.push(s.COLOR_ATTACHMENT0+ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&zn.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ae=0;ae<E.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let be=n.get(E[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function At(P){return Math.min(i.maxSamples,P.samples)}function le(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Fe(P,E){let H=P.colorSpace,ee=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==qt&&H!==ns&&(Xe.getTransfer(H)===at?(ee!==un||Q!==cn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),E}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=J,this.getTextureUnits=pe,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=Bn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=le,this.dispose=B}function pM(s,e){function t(n,i=ns){let r,o=Xe.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return s.BYTE;if(n===fh)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===kl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Ot)return s.HALF_FLOAT;if(n===gh)return s.ALPHA;if(n===xh)return s.RGB;if(n===un)return s.RGBA;if(n===bi)return s.DEPTH_COMPONENT;if(n===Ii)return s.DEPTH_STENCIL;if(n===Xr)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===ws)return s.RG;if(n===Gl)return s.RG_INTEGER;if(n===Wl)return s.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===jl||n===Kl||n===Jl||n===Ql||n===la||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===jl)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===_c||n===ca||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Si{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Vh,x={},_=t.getContextAttributes(),M=null,S=null,T=[],b=[],m=new se,y=null,A=null,w=new ut;w.viewport=new nt;let C=new ut;C.viewport=new nt;let I=[w,C],D=new Ol,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=T[K];return xe===void 0&&(xe=new Fr,T[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=T[K];return xe===void 0&&(xe=new Fr,T[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=T[K];return xe===void 0&&(xe=new Fr,T[K]=xe),xe.getHandSpace()};function V(K){let xe=b.indexOf(K.inputSource);if(xe===-1)return;let Se=T[xe];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",q);for(let K=0;K<T.length;K++){let xe=b[K];xe!==null&&(b[K]=null,T[K].disconnect(xe))}U=null,B=null,g.reset();for(let K in x)delete x[K];if(e.setRenderTarget(M),f=null,d=null,h=null,i=null,S=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",F),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?Ii:bi,Le=_.stencil?sr:fi);let Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new yt(d.textureWidth,d.textureHeight,{format:un,type:cn,depthTexture:new In(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new yt(f.framebufferWidth,f.framebufferHeight,{format:un,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(K){for(let xe=0;xe<K.removed.length;xe++){let Se=K.removed[xe],Le=b.indexOf(Se);Le>=0&&(b[Le]=null,T[Le].disconnect(Se))}for(let xe=0;xe<K.added.length;xe++){let Se=K.added[xe],Le=b.indexOf(Se);if(Le===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=b.length){b.push(Se),Le=Ve;break}else if(b[Ve]===null){b[Ve]=Se,Le=Ve;break}if(Le===-1)break}let ve=T[Le];ve&&ve.connect(Se)}}function X(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let xe=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),D.near=C.near=w.near=xe,D.far=C.far=w.far=Se,(U!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=K.layers.mask|6,w.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let Le=K.parent,ve=D.cameras;X(D,Le);for(let Ve=0;Ve<ve.length;Ve++)X(ve[Ve],Le);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),J(K,D,Le)};function J(K,xe,Se){Se===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return x[K]};let pe=null;function Me(K,xe){if(u=xe.getViewerPose(c||o),p=xe,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let Ue=0;Ue<Se.length;Ue++){let ct=Se[Ue],bt=null;if(f!==null)bt=f.getViewport(ct);else{let Jt=h.getViewSubImage(d,ct);bt=Jt.viewport,Ue===0&&(e.setRenderTargetTextures(S,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(S))}let Qe=I[Ue];Qe===void 0&&(Qe=new ut,Qe.layers.enable(Ue),Qe.viewport=new nt,I[Ue]=Qe),Qe.matrix.fromArray(ct.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ct.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(bt.x,bt.y,bt.width,bt.height),Ue===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(Qe)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ue=h.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<Se.length;Ue++){let ct=Se[Ue].camera;if(ct){let bt=x[ct];bt||(bt=new zo,x[ct]=bt);let Qe=h.getCameraImage(ct);bt.sourceTexture=Qe}}}}for(let Se=0;Se<T.length;Se++){let Le=b[Se],ve=T[Se];Le!==null&&ve!==void 0&&ve.update(Le,xe,c||o)}pe&&pe(K,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let ke=new hm;ke.setAnimationLoop(Me),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}},xM=new _e,Mm=new Ne;Mm.set(-1,0,0,0,1,0,0,0,1);function vM(s,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Rh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,M,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,M):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Ft&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Ft&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=e.get(x),M=_.envMap,S=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,M){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=M*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ft&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _M(s,e,t,n){let i={},r={};function o(_,M){let S=M.program;n.uniformBlockBinding(_,S,i[_.id])}function a(_,M){let S=i[_.id];S===void 0&&(p(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(_,T);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),S=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],S=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,m=S.length;b<m;b++){let y=S[b];if(Array.isArray(y))for(let A=0,w=y.length;A<w;A++)u(y[A],b,A,T);else u(y,b,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,M,S,T){if(d(_,M,S,T)===!0){let b=_.__offset,m=_.value;if(Array.isArray(m)){let y=0;for(let A=0;A<m.length;A++){let w=m[A],C=v(w,!0);h(w,_.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function h(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function d(_,M,S,T){let b=_.value,m=M+"_"+S;if(Array.isArray(b)){T[m]===void 0&&(T[m]=[]);let y=T[m],A=!1;for(let w=0;w<b.length;w++)f(b[w],y,w)===!0&&(A=!0);return A}return f(b,T,m)}function f(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{let T=M[S];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,S=0,T=16;for(let m=0,y=M.length;m<y;m++){let A=Array.isArray(M[m])?M[m]:[M[m]];for(let w=0,C=A.length;w<C;w++){let I=A[w],D=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(M[m])||Array.isArray(I.value),B=S;for(let F=0,q=D.length;F<q;F++){let X=D[F],J=v(X,U),pe=S%T,Me=pe%J.boundary,ke=pe+Me;S+=Me,ke!==0&&T-ke<J.storage&&(S+=T-ke),F===0&&(B=S),S+=J.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let b=S%T;return b>0&&(S+=T-b),_.__size=S,_.__cache={},this}function v(_,M){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let M=_.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:x}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function MM(){return Di===null&&(Di=new ln(yM,16,16,ws,Ot),Di.name="DFG_LUT",Di.minFilter=lt,Di.magFilter=lt,Di.wrapS=Hn,Di.wrapT=Hn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Cc=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,g=new Set([Wl,Gl,Hl]),x=new Set([cn,fi,Wr,sr,zl,Vl]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,m=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,I=null,D=null,U=null,B=null;this._outputColorSpace=ot;let V=0,F=0,q=null,X=-1,J=null,pe=new nt,Me=new nt,ke=null,K=new Te(0),xe=0,Se=t.width,Le=t.height,ve=1,Ve=null,Vt=null,Ue=new nt(0,0,Se,Le),ct=new nt(0,0,Se,Le),bt=!1,Qe=new Ai,Jt=new gl,It=!1,On=!1,St=new _e,ni=new L,Qt=new nt,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function kn(){return q===null?ve:1}let z=n;function zn(R,O){return t.getContext(R,O)}let wt,At,le,Wt,Fe,ze,P,E,H,ee,Q,oe,ce,Z,j,ae,be,N,$,te,re,de,me;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){let O="webgl2";if(z=zn(O,R),z===null)throw zn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(R){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),De("WebGLRenderer: "+R.message),R}function Oe(){wt=new L_(z),wt.init(),re=new pM(z,wt),At=new M_(z,wt,e,re),le=new dM(z,wt),At.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=z.createFramebuffer(),U=z.createFramebuffer(),B=z.createFramebuffer(),Wt=new U_(z),Fe=new Jy,ze=new fM(z,wt,le,Fe,At,re,Wt),P=new I_(w),E=new Nx(z),de=new __(z,E),H=new D_(z,E,Wt,de),ee=new O_(z,H,E,de,Wt),N=new F_(z,At,ze),j=new b_(Fe),Q=new Ky(w,P,wt,At,de,j),oe=new vM(w,Fe),ce=new eM,Z=new oM(wt),be=new v_(w,P,le,ee,p,l),ae=new hM(w,ee,At),me=new _M(z,Wt,At,le),$=new y_(z,wt,Wt),te=new N_(z,wt,Wt),Wt.programs=Q.programs,w.capabilities=At,w.extensions=wt,w.properties=Fe,w.renderLists=ce,w.shadowMap=ae,w.state=le,w.info=Wt}v!==cn&&(A=new k_(v,t.width,t.height,a,i,r));let ne=new Hh(w,z);this.xr=ne,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R===void 0||R===ve||(ve=R,this.setSize(Se,Le,!1))},this.getSize=function(R){return R.set(Se,Le)},this.setSize=function(R,O,Y=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=R,Le=O,t.width=Math.floor(R*ve),t.height=Math.floor(O*ve),Y===!0&&(t.style.width=R+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Se*ve,Le*ve).floor()},this.setDrawingBufferSize=function(R,O,Y){Se=R,Le=O,ve=Y,t.width=Math.floor(R*Y),t.height=Math.floor(O*Y),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(v===cn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(pe)},this.getViewport=function(R){return R.copy(Ue)},this.setViewport=function(R,O,Y,G){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,O,Y,G),le.viewport(pe.copy(Ue).multiplyScalar(kn()).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,O,Y,G){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,O,Y,G),le.scissor(Me.copy(ct).multiplyScalar(kn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(R){le.setScissorTest(bt=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){Vt=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Y=!0){let G=0;if(R){let W=!1;if(q!==null){let ue=q.texture.format;W=g.has(ue)}if(W){let ue=q.texture.type,we=x.has(ue),he=be.getClearColor(),ye=be.getClearAlpha(),Ie=he.r,Be=he.g,et=he.b;we?(_[0]=Ie,_[1]=Be,_[2]=et,_[3]=ye,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=Ie,M[1]=Be,M[2]=et,M[3]=ye,z.clearBufferiv(z.COLOR,0,M))}else G|=z.COLOR_BUFFER_BIT}O&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),A!==null&&A.dispose(),be.dispose(),ce.dispose(),Z.dispose(),ze.dispose(),Fe.dispose(),P.dispose(),ee.dispose(),H.dispose(),de.dispose(),me.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Qd),ne.removeEventListener("sessionend",ef),Us.stop()};function We(R){R.preventDefault(),Po("WebGLRenderer: Context Lost."),C=!0}function Re(){Po("WebGLRenderer: Context Restored."),C=!1;let R=Wt.autoReset,O=ae.enabled,Y=ae.autoUpdate,G=ae.needsUpdate,W=ae.type;Oe(),Wt.autoReset=R,ae.enabled=O,ae.autoUpdate=Y,ae.needsUpdate=G,ae.type=W}function ge(R){De("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){let O=R.target;O.removeEventListener("dispose",$e),Ht(O)}function Ht(R){ii(R),Fe.remove(R)}function ii(R){let O=Fe.get(R).programs;O!==void 0&&(O.forEach(function(Y){Q.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,G,W,ue){O===null&&(O=Rn);let we=W.isMesh&&W.matrixWorld.determinantAffine()<0,he=g0(R,O,Y,G,W);le.setMaterial(G,we);let ye=Y.index,Ie=1;if(G.wireframe===!0){if(ye=H.getWireframeAttribute(Y),ye===void 0)return;Ie=2}let Be=Y.drawRange,et=Y.attributes.position,Ee=Be.start*Ie,Je=(Be.start+Be.count)*Ie;ue!==null&&(Ee=Math.max(Ee,ue.start*Ie),Je=Math.min(Je,(ue.start+ue.count)*Ie)),ye!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,ye.count)):et!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,et.count));let Lt=Je-Ee;if(Lt<0||Lt===1/0)return;de.setup(W,G,he,Y,ye);let gt,pt=$;if(ye!==null&&(gt=E.get(ye),pt=te,pt.setIndex(gt)),W.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*kn()),pt.setMode(z.LINES)):pt.setMode(z.TRIANGLES);else if(W.isLine){let nn=G.linewidth;nn===void 0&&(nn=1),le.setLineWidth(nn*kn()),W.isLineSegments?pt.setMode(z.LINES):W.isLineLoop?pt.setMode(z.LINE_LOOP):pt.setMode(z.LINE_STRIP)}else W.isPoints?pt.setMode(z.POINTS):W.isSprite&&pt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let nn=W._multiDrawStarts,Ae=W._multiDrawCounts,mn=W._multiDrawCount,rt=ye?E.get(ye).bytesPerElement:1,Fs=Fe.get(G).currentProgram.getUniforms();for(let sn=0;sn<mn;sn++)Fs.setValue(z,"_gl_DrawID",sn),pt.render(nn[sn]/rt,Ae[sn])}else if(W.isInstancedMesh)pt.renderInstances(Ee,Lt,W.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,nn);pt.renderInstances(Ee,Lt,Ae)}else pt.render(Ee,Lt)};function Jd(R,O,Y,G){I!==null&&R.isNodeMaterial&&I.setObject(G,R),It===!0&&j.setState(R,Y,!1),R.transparent===!0&&R.side===ft&&R.forceSinglePass===!1?(R.side=Ft,R.needsUpdate=!0,po(R,O,G),R.side=Ci,R.needsUpdate=!0,po(R,O,G),R.side=ft):po(R,O,G)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),I!==null&&I.renderStart(R,O,Y),b=Z.get(Y),b.init(O),y.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),On=this.localClippingEnabled,It=j.init(this.clippingPlanes,On),It===!0&&j.setGlobalState(this.clippingPlanes,O),I!==null&&ae.render(b.state.shadowsArray,Y,O);let G=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let we=0;we<ue.length;we++){let he=ue[we];Jd(he,Y,O,W),G.add(he)}else Jd(ue,Y,O,W),G.add(ue)}),b=y.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(R,O,Y=null){let G=this.compile(R,O,Y);return new Promise(W=>{function ue(){if(G.forEach(function(we){let ye=Fe.get(we).currentProgram;(ye===void 0||ye.isReady())&&G.delete(we)}),G.size===0){W(R);return}setTimeout(ue,10)}wt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let cu=null;function p0(R){cu&&cu(R)}function Qd(){Us.stop()}function ef(){Us.start()}let Us=new hm;Us.setAnimationLoop(p0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(R){cu=R,ne.setAnimationLoop(R),R===null?Us.stop():Us.start()},ne.addEventListener("sessionstart",Qd),ne.addEventListener("sessionend",ef),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,O);let Y=ne.enabled===!0&&ne.isPresenting===!0,G=A!==null&&(q===null||Y)&&A.begin(w,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(O),O=ne.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,O,q),b=Z.get(R,y.length),b.init(O),b.state.textureUnits=ze.getTextureUnits(),y.push(b),St.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Jt.setFromArrayCamera(O):Qe.setFromProjectionMatrix(St,Gn,O.reversedDepth),On=this.localClippingEnabled,It=j.init(this.clippingPlanes,On),T=ce.get(R,m.length),T.init(),m.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let we=w.xr.getDepthSensingMesh();we!==null&&uu(we,O,-1/0,w.sortObjects)}uu(R,O,0,w.sortObjects),T.finish(),I!==null&&I.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(Ve,Vt),Bn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Bn&&be.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),It===!0&&j.beginShadows();let W=b.state.shadowsArray;if(ae.render(W,R,O),It===!0&&j.endShadows(),(G&&A.hasRenderPass())===!1){let we=T.opaque,he=T.transmissive;if(b.setupLights(),O.isArrayCamera){let ye=O.cameras;if(he.length>0)for(let Ie=0,Be=ye.length;Ie<Be;Ie++){let et=ye[Ie];nf(we,he,R,et)}Bn&&be.render(R);for(let Ie=0,Be=ye.length;Ie<Be;Ie++){let et=ye[Ie];tf(T,R,et,et.viewport)}}else he.length>0&&nf(we,he,R,O),Bn&&be.render(R),tf(T,R,O)}q!==null&&F===0&&(ze.updateMultisampleRenderTarget(q),ze.updateRenderTargetMipmap(q)),G&&A.end(w),R.isScene===!0&&R.onAfterRender(w,R,O),de.resetDefaultState(),X=-1,J=null,y.pop(),y.length>0?(b=y[y.length-1],ze.setTextureUnits(b.state.textureUnits),It===!0&&j.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,I!==null&&I.renderEnd()};function uu(R,O,Y,G){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let we=O.isArrayCamera?Jt:Qe;if(!R.frustumCulled||R.intersectsFrustum(we)){G&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let he=ee.update(R),ye=R.material;ye.visible&&T.push(R,he,ye,Y,Qt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let we=O.isArrayCamera?Jt:Qe;if(!R.frustumCulled||R.intersectsFrustum(we)){let he=ee.update(R),ye=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Qt.copy(he.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(ye)){let Ie=he.groups;for(let Be=0,et=Ie.length;Be<et;Be++){let Ee=Ie[Be],Je=ye[Ee.materialIndex];Je&&Je.visible&&T.push(R,he,Je,Y,Qt.z,Ee,O)}}else ye.visible&&T.push(R,he,ye,Y,Qt.z,null,O)}}}let ue=R.children;for(let we=0,he=ue.length;we<he;we++)uu(ue[we],O,Y,G)}function tf(R,O,Y,G){let{opaque:W,transmissive:ue,transparent:we}=R;b.setupLightsView(Y),It===!0&&j.setGlobalState(w.clippingPlanes,Y),G&&le.viewport(pe.copy(G)),W.length>0&&Ta(W,O,Y),ue.length>0&&Ta(ue,O,Y),we.length>0&&Ta(we,O,Y),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function nf(R,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ee=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new yt(1,1,{generateMipmaps:!0,type:Ee?Ot:cn,minFilter:Mt,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ue=b.state.transmissionRenderTarget[G.id],we=G.viewport||pe;ue.setSize(we.z*w.transmissionResolutionScale,we.w*w.transmissionResolutionScale);let he=w.getRenderTarget(),ye=w.getActiveCubeFace(),Ie=w.getActiveMipmapLevel();w.setRenderTarget(ue),w.getClearColor(K),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),Bn&&be.render(Y);let Be=w.toneMapping;w.toneMapping=Pi;let et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),It===!0&&j.setGlobalState(w.clippingPlanes,G),Ta(R,Y,G),ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Je=0,Lt=O.length;Je<Lt;Je++){let gt=O[Je],{object:pt,geometry:nn,material:Ae,group:mn}=gt;if(Ae.side===ft&&pt.layers.test(G.layers)){let rt=Ae.side;Ae.side=Ft,Ae.needsUpdate=!0,sf(pt,Y,G,nn,Ae,mn),Ae.side=rt,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue))}w.setRenderTarget(he,ye,Ie),w.setClearColor(K,xe),et!==void 0&&(G.viewport=et),w.toneMapping=Be}function Ta(R,O,Y){let G=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ue=R.length;W<ue;W++){let we=R[W],{object:he,geometry:ye,group:Ie}=we,Be=we.material;Be.allowOverride===!0&&G!==null&&(Be=G),he.layers.test(Y.layers)&&sf(he,O,Y,ye,Be,Ie)}}function sf(R,O,Y,G,W,ue){I!==null&&W.isNodeMaterial&&I.setObject(R,W),R.onBeforeRender(w,O,Y,G,W,ue),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(w,O,Y,G,R,ue),W.transparent===!0&&W.side===ft&&W.forceSinglePass===!1?(W.side=Ft,W.needsUpdate=!0,w.renderBufferDirect(Y,O,G,W,R,ue),W.side=Ci,W.needsUpdate=!0,w.renderBufferDirect(Y,O,G,W,R,ue),W.side=ft):w.renderBufferDirect(Y,O,G,W,R,ue),R.onAfterRender(w,O,Y,G,W,ue)}function rf(R){let O=0;for(let Y of R)Y.texture!==null&&O++;return O}function po(R,O,Y){O.isScene!==!0&&(O=Rn);let G=Fe.get(R),W=b.state.lights,ue=b.state.shadowsArray,we=W.state.version,he=Q.getParameters(R,W.state,ue,O,Y,b.state.lightProbeGridArray),ye=Q.getProgramCacheKey(he),Ie=G.programs;G.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Be=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;G.envMap=P.get(R.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ie===void 0&&(R.addEventListener("dispose",$e),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let et=Ie.get(ye);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===we)return af(R,he),et}else he.uniforms=Q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Y,he),R.onBeforeCompile(he,w),et=Q.acquireProgram(he,ye),Ie.set(ye,et),G.uniforms=he.uniforms;let Ee=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ee.clippingPlanes=j.uniform),af(R,he),G.needsLights=v0(R),G.lightsStateVersion=we,G.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=rf(b.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function m0(R,O,Y,G,W){let ue=Fe.get(R),we=ue.currentProgram.id+","+G+","+W,he=ue.programVariants.get(we);return he===void 0?(he=po(R,O,Y),ue.programVariants.set(we,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=G,ue.toneMapping=W),he}function of(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Yr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function af(R,O){let Y=Fe.get(R);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function g0(R,O,Y,G,W){O.isScene!==!0&&(O=Rn),ze.resetTextureUnits();let ue=O.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,he=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Xe.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=P.get(G.envMap||we,ye),Be=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!Y.morphAttributes.position,Je=!!Y.morphAttributes.normal,Lt=!!Y.morphAttributes.color,gt=Pi;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(gt=w.toneMapping);let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=pt!==void 0?pt.length:0,Ae=Fe.get(G),mn=b.state.lights;if(It===!0&&(On===!0||R!==J)){let _t=R===J&&G.id===X;j.setState(G,R,_t)}let rt=!1,Fs=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==mn.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Ie||G.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==Be||Ae.vertexTangents!==et||Ae.morphTargets!==Ee||Ae.morphNormals!==Je||Ae.morphColors!==Lt||Ae.morphTargetsCount!==nn||Ae.numLightProbeGrids!==rf(b.state.lightProbeGridArray)?rt=!0:(Ae.outputColorSpace!==he||Ae.toneMapping!==gt)&&(Fs=!0):(rt=!0,Ae.__version=G.version);let sn=Ae.currentProgram;(rt===!0||Fs===!0)&&(sn=Fs===!0?m0(G,O,W,he,gt):po(G,O,W),I&&G.isNodeMaterial&&I.onUpdateProgram(G,sn,Ae));let Ea=!1,hs=!1,Os=!1,st=sn.getUniforms(),jt=Ae.uniforms;if(le.useProgram(sn.program)&&(Ea=!0,hs=!0,Os=!0),G.id!==X&&(X=G.id,hs=!0),Ea||J!==R){le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),st.setValue(z,"projectionMatrix",R.projectionMatrix),st.setValue(z,"viewMatrix",R.matrixWorldInverse);let Xt=st.map.cameraPosition;Xt!==void 0&&Xt.setValue(z,ni.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&st.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&st.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,hs=!0,Os=!0)}if(Ae.needsLights&&(mn.state.sunShadowMap.length>0&&st.setValue(z,"sunShadowMap",mn.state.sunShadowMap,ze),mn.state.directionalShadowMap.length>0&&st.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,ze),mn.state.spotShadowMap.length>0&&st.setValue(z,"spotShadowMap",mn.state.spotShadowMap,ze),mn.state.pointShadowMap.length>0&&st.setValue(z,"pointShadowMap",mn.state.pointShadowMap,ze)),W.isSkinnedMesh){st.setOptional(z,W,"bindMatrix"),st.setOptional(z,W,"bindMatrixInverse");let _t=W.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(z,"boneTexture",_t.boneTexture,ze))}W.isBatchedMesh&&(st.setOptional(z,W,"batchingTexture"),st.setValue(z,"batchingTexture",W._matricesTexture,ze),st.setOptional(z,W,"batchingIdTexture"),st.setValue(z,"batchingIdTexture",W._indirectTexture,ze),st.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(z,"batchingColorTexture",W._colorsTexture,ze));let si=Y.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&N.update(W,Y,sn),(hs||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,st.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(jt.envMapIntensity.value=O.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=MM()),hs){if(st.setValue(z,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&x0(jt,Os),ue&&G.fog===!0&&oe.refreshFogUniforms(jt,ue),oe.refreshMaterialUniforms(jt,G,ve,Le,b.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let _t=S,Xt=0;for(let vi of b.state.lightProbeGridArray)vi.texture!==null&&(_t.textures[Xt]=vi.texture,_t.min[Xt]=vi.boundingBox.min,_t.max[Xt]=vi.boundingBox.max,_t.resolution[Xt]=vi.resolution,_t.intensity[Xt]=vi.intensity,Xt++);for(let vi in _t)_t[vi].length=Xt;jt.probesSH.value=_t.textures,jt.probesMin.value=_t.min,jt.probesMax.value=_t.max,jt.probesResolution.value=_t.resolution,jt.probesIntensity.value=_t.intensity}Yr.upload(z,of(Ae),jt,ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(z,of(Ae),jt,ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&st.setValue(z,"center",W.center),st.setValue(z,"modelViewMatrix",W.modelViewMatrix),st.setValue(z,"normalMatrix",W.normalMatrix),st.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let Xt=0,vi=_t.length;Xt<vi;Xt++){let cf=_t[Xt];me.update(cf,sn),me.bind(cf,sn)}}return sn}function x0(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function v0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,O,Y){let G=Fe.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(R.texture).__webglTexture=O,Fe.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Y=Fe.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Y=0){q=R,V=O,F=Y;let G=null,W=!1,ue=!1;if(R){let he=Fe.get(R);if(he.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(z.FRAMEBUFFER,he.__webglFramebuffer),pe.copy(R.viewport),Me.copy(R.scissor),ke=R.scissorTest,le.viewport(pe),le.scissor(Me),le.setScissorTest(ke),X=-1;return}else if(he.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(he.__hasExternalTextures)ze.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Fe.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}let ye=R.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ue=!0);let Ie=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ie[O])?G=Ie[O][Y]:G=Ie[O],W=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?G=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Y]:G=Ie,pe.copy(R.viewport),Me.copy(R.scissor),ke=R.scissorTest}else pe.copy(Ue).multiplyScalar(ve).round(),Me.copy(ct).multiplyScalar(ve).round(),ke=bt;if(Y!==0&&(G=D),le.bindFramebuffer(z.FRAMEBUFFER,G)&&le.drawBuffers(R,G),le.viewport(pe),le.scissor(Me),le.setScissorTest(ke),W){let he=Fe.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,he.__webglTexture,Y)}else if(ue){let he=O;for(let ye=0;ye<R.textures.length;ye++){let Ie=Fe.get(R.textures[ye]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ye,Ie.__webglTexture,Y,he)}}else if(R!==null&&Y!==0){let he=Fe.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,Y)}X=-1};function lf(R){let O=Fe.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=At.textureFormatReadable(R.format),O.__typeReadable=At.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,Y,G,W,ue,we,he=0){if(!(R&&R.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(ye=ye[we]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ie=le.getBoundFramebuffer(z.READ_FRAMEBUFFER);le.bindFramebuffer(z.READ_FRAMEBUFFER,ye);try{let Be=R.textures[he],et=Be.format,Ee=Be.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+he);let Je=lf(Be);if(Je.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-G&&Y>=0&&Y<=R.height-W&&z.readPixels(O,Y,G,W,re.convert(et),re.convert(Ee),ue)}finally{le.bindFramebuffer(z.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(R,O,Y,G,W,ue,we,he=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(ye=ye[we]),Array.isArray(ye)&&(ye=ye[0]),ye)if(O>=0&&O<=R.width-G&&Y>=0&&Y<=R.height-W){let Ie=le.getBoundFramebuffer(z.READ_FRAMEBUFFER);le.bindFramebuffer(z.READ_FRAMEBUFFER,ye);let Be=R.textures[he],et=Be.format,Ee=Be.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+he);let Je=lf(Be);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.bufferData(z.PIXEL_PACK_BUFFER,ue.byteLength,z.STREAM_READ),z.readPixels(O,Y,G,W,re.convert(et),re.convert(Ee),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await kp(z,gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ue),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Lt),z.deleteSync(gt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(R.image.width*G),ue=Math.floor(R.image.height*G),we=O!==null?O.x:0,he=O!==null?O.y:0;ze.setTexture2D(R,0),le.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,we,he,W,ue),le.unbindTexture()},this.copyTextureToTexture=function(R,O,Y=null,G=null,W=0,ue=0){let we,he,ye,Ie,Be,et,Ee,Je,Lt,gt=R.isCompressedTexture?R.mipmaps[ue]:R.image;if(Y!==null)we=Y.max.x-Y.min.x,he=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Be=Y.min.y,et=Y.isBox3?Y.min.z:0;else{let st=Math.pow(2,-W);we=Math.floor(R.width*st),he=Math.floor(R.height*st),R.isDataArrayTexture?ye=gt.depth:R.isData3DTexture?ye=Math.floor(gt.depth*st):ye=1,Ie=0,Be=0,et=0}G!==null?(Ee=G.x,Je=G.y,Lt=G.z):(Ee=0,Je=0,Lt=0);let pt=re.convert(O.format),nn=re.convert(O.type),Ae;O.isData3DTexture?(ze.setTexture3D(O,0),Ae=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),Ae=z.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),Ae=z.TEXTURE_2D),le.activeTexture(z.TEXTURE0),le.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),le.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),le.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let mn=le.getParameter(z.UNPACK_ROW_LENGTH),rt=le.getParameter(z.UNPACK_IMAGE_HEIGHT),Fs=le.getParameter(z.UNPACK_SKIP_PIXELS),sn=le.getParameter(z.UNPACK_SKIP_ROWS),Ea=le.getParameter(z.UNPACK_SKIP_IMAGES);le.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),le.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),le.pixelStorei(z.UNPACK_SKIP_ROWS,Be),le.pixelStorei(z.UNPACK_SKIP_IMAGES,et);let hs=R.isDataArrayTexture||R.isData3DTexture,Os=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let st=Fe.get(R),jt=Fe.get(O),si=Fe.get(st.__renderTarget),_t=Fe.get(jt.__renderTarget);le.bindFramebuffer(z.READ_FRAMEBUFFER,si.__webglFramebuffer),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Xt=0;Xt<ye;Xt++)hs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(R).__webglTexture,W,et+Xt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(O).__webglTexture,ue,Lt+Xt)),z.blitFramebuffer(Ie,Be,Ie+we,Be+he,Ee,Je,Ee+we,Je+he,z.DEPTH_BUFFER_BIT,z.NEAREST);le.bindFramebuffer(z.READ_FRAMEBUFFER,null),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Fe.has(R)){let st=Fe.get(R),jt=Fe.get(O);le.bindFramebuffer(z.READ_FRAMEBUFFER,U),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let si=0;si<ye;si++)hs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.__webglTexture,W,et+si):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,W),Os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.__webglTexture,ue,Lt+si):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jt.__webglTexture,ue),W!==0?z.blitFramebuffer(Ie,Be,Ie+we,Be+he,Ee,Je,Ee+we,Je+he,z.COLOR_BUFFER_BIT,z.NEAREST):Os?z.copyTexSubImage3D(Ae,ue,Ee,Je,Lt+si,Ie,Be,we,he):z.copyTexSubImage2D(Ae,ue,Ee,Je,Ie,Be,we,he);le.bindFramebuffer(z.READ_FRAMEBUFFER,null),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Os?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ae,ue,Ee,Je,Lt,we,he,ye,pt,nn,gt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ue,Ee,Je,Lt,gt.width,gt.height,ye,pt,gt.data):z.texSubImage3D(Ae,ue,Ee,Je,Lt,we,he,ye,pt,nn,gt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ue,Ee,Je,we,he,pt,nn,gt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ue,Ee,Je,gt.width,gt.height,pt,gt.data):z.texSubImage2D(z.TEXTURE_2D,ue,Ee,Je,we,he,pt,nn,gt);le.pixelStorei(z.UNPACK_ROW_LENGTH,mn),le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),le.pixelStorei(z.UNPACK_SKIP_PIXELS,Fs),le.pixelStorei(z.UNPACK_SKIP_ROWS,sn),le.pixelStorei(z.UNPACK_SKIP_IMAGES,Ea),ue===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(R){Fe.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),le.unbindTexture()},this.resetState=function(){V=0,F=0,q=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var wm=new Float64Array(1),bm=new Int32Array(wm.buffer);function Am(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t=s.getIndex(),n=Object.values(s.attributes),i=0;for(let b of n)i+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*i),h=0;for(let b of n){let m=b.itemSize;for(let y=0;y<r;y++)for(let A=0;A<m;A++){let w=Math.trunc(b.getComponent(y,A)*l+c)+0;u[y*i+h+A]=w===w?w:.5}h+=m}let d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Uint32Array(d).fill(4294967295),v=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(o),_=0;for(let b=0;b<o;b++){let m=t?t.getX(b):b,y=v[m];if(y===4294967295){let A=m*i,w=-2128831035;for(let I=0;I<i;I++)wm[0]=u[A+I],w^=bm[0]^bm[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let C=w&f;for(;;){let I=p[C];if(I===4294967295){g[_]=m,y=_++,p[C]=m;break}let D=I*i,U=!0;for(let B=0;B<i;B++)if(u[D+B]!==u[A+B]){U=!1;break}if(U){y=v[I];break}C=C+1&f}v[m]=y}x[b]=y}let M=g.subarray(0,_),S=new Map,T=s.clone();for(let b in s.attributes)T.setAttribute(b,Sm(s.attributes[b],M,S));for(let b in s.morphAttributes)T.morphAttributes[b]=s.morphAttributes[b].map(m=>Sm(m,M,S));return T.setIndex(_>65535?new Ys(x.buffer,1):new qs(x,1)),T}function Gh(s,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===qr||e===ua){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===qr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Sm(s,e,t=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,o=n?t.get(i):void 0;if(o===void 0){let l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=i.array[e[c]*r+u];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&t.set(i,o)}let a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}function Tm(s){let e=new Map,t=new Map,n=s.clone();return Em(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Em(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Em(s.children[n],e.children[n],t)}var Lc=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Dc(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dc(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ud(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ln.extractUrlBase(e);o=Ln.resolveURL(c,this.path)}else o=Ln.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Lm){try{o[je.KHR_BINARY_GLTF]=new hd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case je.KHR_MATERIALS_UNLIT:o[h]=new $h;break;case je.KHR_DRACO_MESH_COMPRESSION:o[h]=new dd(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[h]=new fd;break;case je.KHR_MESH_QUANTIZATION:o[h]=new pd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function bM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ct(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yh=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new di(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ko(u),c.distance=h;break;case"spot":c=new jo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},$h=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ot))}return Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(i)}},Kh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Jh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ot)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],qt),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ot)),Promise.all(i)}},rd=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ad=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ld=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cd=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},ud=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let v=new _e,g=new L,x=new Kt,_=new L(1,1,1),M=new $s(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,T),l.SCALE&&_.fromBufferAttribute(l.SCALE,T),M.setMatrixAt(T,v.compose(g,x,_));let S=null;for(let T in l)if(T==="_COLOR_0"){let b=l[T];M.instanceColor=new xn(b.array,b.itemSize,b.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){let m=M.geometry;S=new qe,S.name=m.name;for(let y in m.attributes)S.setAttribute(y,m.attributes[y]);for(let y in m.morphAttributes)S.morphAttributes[y]=m.morphAttributes[y];m.index!==null&&S.setIndex(m.index),S.morphTargetsRelative=m.morphTargetsRelative;for(let y of m.groups)S.addGroup(y.start,y.count,y.materialIndex);m.boundingBox!==null&&(S.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(S.boundingSphere=m.boundingSphere.clone()),S.drawRange.start=m.drawRange.start,S.drawRange.count=m.drawRange.count,S.userData=Object.assign({},m.userData),M.geometry=S}let b=l[T];S.setAttribute(T,new xn(b.array,b.itemSize,b.normalized))}Et.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Lm="glTF",pa=12,Rm={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-pa,r=new DataView(e,pa),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Rm.JSON){let c=new Uint8Array(e,pa+o,a);this.content=n.decode(c)}else if(l===Rm.BIN){let c=pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=gd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=jr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(f)},a,c,qt,d)})})}},fd=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pd=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},Nc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,v=p-c,g=-2*f+3*d,x=f-d,_=1-g,M=x-d+h;for(let S=0;S!==a;S++){let T=o[v+S+a],b=o[v+S+l]*u,m=o[p+S+a],y=o[p+S]*u;r[S]=_*T+M*b+g*m+x*y}return r}},SM=new Kt,md=class extends Nc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return SM.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cm={9728:xt,9729:lt,9984:Gr,9985:Bl,9986:ia,9987:Mt},Pm={33071:Hn,33648:Pr,10497:Nt},Wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wM={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},Xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function AM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),s.DefaultMaterial}function ar(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function EM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RM(s){let e,t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qh(t.attributes):e=s.indices+":"+qh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+qh(s.targets[n]);return e}function qh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var PM=new _e,vd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new es(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qi(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ar(r,a,i),Fi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ln.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Wh[i.type],a=jr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Dt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Wh[i.type],c=jr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(f&&f!==h){let x=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,M=t.cache.get(_);M||(v=new c(a,x*f,i.count*f/u),M=new xs(v,f/u),t.cache.add(_,M)),g=new vs(M,l,d%f/u,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),g=new Dt(v,l,p);if(i.sparse!==void 0){let x=Wh.SCALAR,_=jr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,T=new _(o[1],M,i.sparse.count*x),b=new c(o[2],S,i.sparse.count*l);a!==null&&(g=new Dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,y=T.length;m<y;m++){let A=T[m];if(g.setX(A,b[m*l]),l>=2&&g.setY(A,b[m*l+1]),l>=3&&g.setZ(A,b[m*l+2]),l>=4&&g.setW(A,b[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Cm[d.magFilter]||lt,u.minFilter=Cm[d.minFilter]||Mt,u.wrapS=Pm[d.wrapS]||Nt,u.wrapT=Pm[d.wrapT]||Nt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==xt&&u.minFilter!==lt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let x=new Yt(g);x.needsUpdate=!0,f(x)}),t.load(Ln.resolveURL(d,r.path),v,void 0,p)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Fi(d,o),d.userData.mimeType=o.mimeType||CM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new kr,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let h=i[je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ft);let u=r.alphaMode||Xh.OPAQUE;if(u===Xh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Sn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Sn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Sn){let h=r.emissiveFactor;a.emissive=new Te().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&o!==Sn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ot)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ar(i,h,r),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Im(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=RM(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Im(new qe,c,t),c.mode===$n.TRIANGLE_STRIP?d=d.then(f=>Gh(f,ua)):c.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>Gh(f,qr))),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?AM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let v=u[f],g=o[f],x,_=c[f];if(g.mode===$n.TRIANGLES||g.mode===$n.TRIANGLE_STRIP||g.mode===$n.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=M&&S?new No(v,_):new Ye(v,_),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===$n.LINES)x=new Fo(v,_);else if(g.mode===$n.LINE_STRIP)x=new Zs(v,_);else if(g.mode===$n.LINE_LOOP)x=new Oo(v,_);else if(g.mode===$n.POINTS)x=new Bo(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&EM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Fi(x,r),g.extensions&&ar(i,x,g),t.assignFinalMaterial(x),h.push(x)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ar(i,h[0],r),h[0];let d=new Tt;r.extensions&&ar(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ut(As.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new _e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],p=i.samplers[f.sampler],v=f.target,g=v.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],v=h[3],g=h[4],x=[];for(let M=0,S=d.length;M<S;M++){let T=d[M],b=f[M],m=p[M],y=v[M],A=g[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,b,m,y,A);if(w)for(let C=0;C<w.length;C++)x.push(w[C])}let _=new Yo(r,void 0,x);return Fi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,PM)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Or:c.length>1?u=new Tt:c.length===1?u=c[0]:u=new Et,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Fi(u,r),r.extensions&&ar(n,u,r),r.matrix!==void 0){let h=new _e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Tt;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Tm(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof bn||d instanceof Yt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ts[r.path]===Ts.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ts[r.path]){case Ts.weights:u=ji;break;case Ts.rotation:u=Ki;break;case Ts.translation:case Ts.scale:u=Ms;break;default:n.itemSize===1?u=ji:u=Ms;break}let h=i.interpolation!==void 0?wM[i.interpolation]:Ws,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let v=new u(l[f]+"."+Ts[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ki?md:Nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function IM(s,e,t){let n=e.attributes,i=new an;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=xd(jr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=xd(jr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Mn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Im(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=gd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Fi(s,e),IM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?TM(s,e.targets,t):s})}var _d=new WeakMap,LM=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),DM=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),NM=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),fA={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Uc=class extends Yn{constructor(e){super(e),this.decoderPaths={js:DM,wasm:LM,dep_js:NM},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Ln.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Ln.resolveURL("draco_decoder.wasm",e),t.dep_js=Ln.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new Qi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ot,n).catch(n)}decodeDracoFile(e,t,n,i,r=qt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(_d.has(e)){let l=_d.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,u)=>{i._callbacks[r]={resolve:c,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),_d.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new qe;e.index&&t.setIndex(new Dt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new Dt(r,o);else{let u=new xs(r,a);c=new vs(u,o,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==ot)return;let n=new Te;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),Xe.colorSpaceToWorking(n,ot),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Qi(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let o=UM.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function UM(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),p=f.attributes.map(v=>v.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(p===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let v={index:null,attributes:[]};for(let g in u){let x=self[h[g]],_,M;if(c.useUniqueIDs)M=u[g],_=a.GetAttributeByUniqueId(d,M);else{if(M=a.GetAttributeId(d,o[u[g]]),M===-1)continue;_=a.GetAttribute(d,M)}let S=i(o,a,d,g,x,_);g==="color"&&(S.vertexColorSpace=c.vertexColorSpace),v.attributes.push(S)}return p===o.TRIANGULAR_MESH&&(v.index=n(o,a,d)),o.destroy(d),v}function n(o,a,l){let u=l.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,u,h){let d=l.num_points(),f=h.num_components(),p=r(o,u),v=f*u.BYTES_PER_ELEMENT,g=Math.ceil(v/4)*4,x=g/u.BYTES_PER_ELEMENT,_=d*v,M=d*g,S=o._malloc(_);a.GetAttributeDataArrayForAllPoints(l,h,p,_,S);let T=new u(o.HEAPF32.buffer,S,_/u.BYTES_PER_ELEMENT),b;if(v===g)b=T.slice();else{b=new u(M/u.BYTES_PER_ELEMENT);let m=0;for(let y=0;y<d;y++){for(let A=0;A<f;A++)b[m+A]=T[y*f+A];m+=x}}return o._free(S),{name:c,count:d,itemSize:f,array:b,stride:x}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var FM="https://www.datocms-assets.com/196652/",OM={4:"1796986174-any_luv1_specsheet_december_2026_v4-1_print.png",5:"1787317812-base_frame.glb",6:"1786604200-commute_fender.glb",7:"1787562794-cross_fender3.glb",8:"1786604242-windshield_s.glb",9:"1786604241-windshield_l.glb",10:"1786604219-offroadtires.glb",11:"1786604231-streettires.glb",12:"1789376224-door.glb",13:"1789376253-pattern_expressive_l_roughness.jpg",14:"1789376253-pattern_expressive_r_roughness.jpg",15:"1789376253-pattern_balanced_l_roughness.jpg",16:"1789376253-pattern_balanced_r_roughness.jpg",17:"1789376253-pattern_subtle_l_roughness.jpg",18:"1789376253-pattern_subtle_r_roughness.jpg",21:"1787565599-throw_in_panels1.glb",22:"1787319208-pet_cage_door-2.glb",23:"1787316393-duoseat3.glb",26:"1787562175-seethrough_seat3.glb",27:"1786604238-tray_dividers.glb",28:"1786604240-tray_retractrable.glb",29:"1786604211-floor_tray.glb",30:"1786604217-middle_tray.glb",31:"1787315814-doorpouches-1.glb",32:"1789376233-petbag.glb",33:"1786604224-plastic_basket.glb",34:"1786604197-bag_hooks.glb",35:"1786604235-throw_in_bigbag.glb",36:"1787316906-beach_basket-1.glb",38:"1786604227-rain_cover.glb",39:"1786604214-luggagesetside.glb",40:"1786604215-luggagesettop.glb",41:"1786604225-pursecasetop.glb",42:"1787312846-passenger_handle1.glb",43:"1787312853-rearluggage_tray_s.glb",44:"1787312851-rearluggage_tray_l1.glb"},Fc=s=>FM+OM[s];var lr=[["Brume","edeef2"],["Ardoise","a8acad"],["Encre","282c2e"],["Dune","dad1c1"],["Vanille","ffef97"],["Pistache","ced8b0"],["Mousse","536e5b"],["Lagune","abcec7"],["Azur","aad2fb"],["Acier","39495b"],["Lilas","c6b9d5"],["Carmin","f33d46"],["Corail","e17c60"],["Argile","8a6560"],["Cacao","4a433f"],["Turquoise","53a3b2"],["Aluminium","ffffff"],["Titane","a8a8a8"],["Graphite","404040"],["Citron","f1ff0a"],["Ocre","dd9440"],["Pacifique","138caa"]],Bc=Object.fromEntries(lr.map(([s,e])=>[e,s])),pi={body:"Panneaux",seat:"Selle",frame:"Ch\xE2ssis",inner:"Int\xE9rieur",logo:"Logo",loop:"Languette",bands:"Sangles avant",ribbon:"Sangle cargo",tray:"Organiseur",base:"Plancher",mid:"\xC9tag\xE8re",bag:"Panier et poches",basketLogo:"Logo du panier",luggage:"Bagagerie"},Oi={left:"Porte gauche",right:"Porte droite",lid:"Trappe sup\xE9rieure"},kc={left:[13,20],right:[-165,20],lid:[-39,42]};function zc(s){return s.right>s.left?"right":s.left?"left":s.lid?"lid":null}var is={main:["Trois quarts",-29,10],left:["Gauche",0,5],front:["Avant",-90,7],right:["Droite",-180,5],rear:["Arri\xE8re",90,7],top:["Dessus",0,89.9]},Es={cockpit:["Guidon",-.335,1.147,0,.886,90,35],"controls-left":["Commodo gauche",-.269,1.115,.25,.297,73,28],display:["Compteur",-.454,1.056,0,.154,90,46],"controls-right":["Commodo droit",-.269,1.115,-.25,.297,107,28]},dn=s=>Object.hasOwn(Es,s);function ma(s,e){let[t,n,i,r,o,a,l,c]=dn(s)?Es[s].slice(1):{body:[-.07,.6,.18,1.08,-31,17],seat:[.38,.81,.03,1.08,32,28],frame:[.26,.45,.1,.9,26,17],inner:[-.095,.59,0,1.02,14,18,1],logo:e.panel===21?[-.19,.58,.27,.54,-12,9]:[-.235,.4,.209,.49,-18,12],loop:[.12,.92,.01,.34,31,34],bands:[-.67,.82,0,.68,-70,15],ribbon:[-.23,.82,.22,.52,-21,32],tray:[-.12,.92,0,.63,38,53,0,1],base:[-.11,.33,0,.84,13,28,1],mid:[-.11,.57,0,.84,10,23,1],bag:e.cargo===31?[-.46,.6,.38,.77,62,20,1]:[-.11,.48,0,1.02,12,22,1],basketLogo:[-.27,.38,.19,.35,-17,9],luggage:e.extra===39?[.77,.67,.22,.92,37,18]:[1.01,1,0,.86,44,21]}[s];return{fx:t,fy:n,fz:i,span:r,az:o,el:a,left:l&&e.panel===12?100:0,lid:c?100:0,right:0}}var Oc={panel:["Panneaux",[[12,"Standard"],[21,"Cargo"],[22,"Animaux"],[0,"Cadre ouvert"]]],pattern:["Motif",[[0,"Expressif"],[1,"\xC9quilibr\xE9"],[2,"Subtil"],[3,"Uni"],[4,"Mat"],[5,"Transparent"]]],saddle:["Selle",[[23,"Pleine"],[26,"Ajour\xE9e"]]],fork:["Partie avant",[[6,"Urbaine"],[7,"Cross"]]],tyres:["Pneus",[[11,"Route"],[10,"Tout-terrain"]]],shield:["Pare-brise",[[0,"Aucun"],[8,"Court"],[9,"Haut"]]],tint:["Verre",[[0,"Clair"],[1,"Fum\xE9"]]],light:["Feux",[[0,"\xC9teints"],[1,"Allum\xE9s"]]],top:["Sous la trappe",[[0,"Vide"],[27,"Organiseur"],[28,"Plateau r\xE9glable"]]],floor:["Plateau de sol",[[0,"Sans"],[29,"Avec"]]],shelf:["Plateau interm\xE9diaire",[[0,"Sans"],[30,"Avec"]]],cargo:["Contenu",[[0,"Vide"],[31,"Poches de porte"],[32,"Sac pour animal"],[33,"Caisse"],[34,"Crochets"],[35,"Panier cargo"],[36,"Panier tress\xE9"]]],grab:["Poign\xE9e passager",[[0,"Sans"],[42,"Avec"]]],rack:["Porte-bagages arri\xE8re",[[0,"Sans"],[43,"Avec"]]],racks:["Supports lat\xE9raux",[[0,"Sans"],[44,"Avec"]]],extra:["Accessoire",[[0,"Aucun"],[38,"Poncho"],[39,"Sacoches"],[40,"Sac arri\xE8re"],[41,"Top case"]]],mirrors:["R\xE9troviseurs",[[0,"Sans"],[1,"Avec"]]]},Kr=Object.freeze({body:"e17c60",seat:"282c2e",frame:"404040",inner:"39495b",logo:"282c2e",loop:"e17c60",bands:"e17c60",ribbon:"e17c60",tray:"e17c60",base:"39495b",mid:"39495b",bag:"dad1c1",basketLogo:"39495b",luggage:"39495b",panel:12,pattern:2,saddle:23,fork:6,tyres:11,shield:8,tint:1,light:1,top:27,floor:29,shelf:0,cargo:0,grab:42,rack:0,racks:0,extra:0,left:0,right:0,lid:0,mirrors:1});function Rs(s){return Object.keys(pi).filter(e=>({body:s.panel&&!(s.panel===12&&s.pattern===5),logo:[12,21].includes(s.panel),bands:s.fork===7,ribbon:s.panel===21,tray:s.top,base:s.floor,mid:s.shelf,bag:[31,33,35,36].includes(s.cargo),basketLogo:s.cargo===36,luggage:s.extra>=39})[e]??!0)}function yd(s,e){return e===31?s.panel===12:e===35?s.panel===21:e===36?s.panel!==12:!0}function Vc(s,e){let t={...s,...e};return t.panel!==12&&(t.left=t.right=0),t.panel===21&&(t.floor=t.shelf=t.top=0),yd(t,t.cargo)||(t.cargo=0),[32,35,36].includes(t.cargo)&&(t.shelf=0),t.cargo===36&&(t.top=0),e.racks===0&&t.extra===39&&(t.extra=0),e.rack===0&&t.extra>=40&&(t.extra=0),t.extra===39&&(t.racks=44),t.extra>=40&&(t.rack=43),t}function Dm(s){return[5,s.fork,s.shield,s.tyres,s.panel,s.saddle,s.top,s.floor,s.shelf,s.cargo,s.grab,s.rack,s.racks,s.extra].filter(Boolean)}var Nm=s=>s==="frame"?[16,17,18]:s==="base"||s==="mid"?[...Array(16).keys(),19]:s==="body"?[...Array(16).keys(),20,21]:[...Array(16).keys()],Um=Object.keys(Kr);function Fm(s){let e=[];return Um.forEach((t,n)=>{if(s[t]===Kr[t])return;let i=s[t].toString(36);if(t in pi){let r=lr.findIndex(([,o])=>o===s[t]);i=r<0?s[t]:r.toString(36)}e.push(n.toString(36)+i)}),e.length?"#v1."+e.join("."):""}function Md(s){if(!/^#v1\.[a-z0-9.]{2,310}$/.test(s))return{...Kr};let e={};for(let t of s.slice(4).split(".")){let n=Um[parseInt(t[0],36)],i=t.slice(1);if(!n||!i)continue;let r=parseInt(i,36);n in pi?/^[0-9a-f]{6}$/.test(i)?e[n]=i:i.length===1&&lr[r]&&(e[n]=lr[r][1]):(n in Oc?Oc[n][1].some(([o])=>o===r):r>=0&&r<=100)&&(e[n]=r)}return Vc(Kr,e)}function BM(s=256){let e=783469,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),n=new Uint8Array(s*s*4),i=[4,8,16,32,64,128].map(l=>{let c=Float32Array.from({length:l*l},t),u=(h,d)=>c[(h&l-1)+l*(d&l-1)];return(h,d)=>{let f=h*l,p=d*l,v=Math.floor(f),g=Math.floor(p),x=f-v,_=p-g;return x=x*x*(3-2*x),_=_*_*(3-2*_),(u(v,g)*(1-x)+u(v+1,g)*x)*(1-_)+(u(v,g+1)*(1-x)+u(v+1,g+1)*x)*_}}),r=l=>Math.round(Math.min(1,Math.max(0,l))*255),o=Array.from({length:1024},()=>[.07+.86*t(),.07+.86*t()]);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let u=c/s,h=l/s,d=i[5](u,h),f=i[4](u,h),p=32*u+.3*(f-.5)+.46*(i[2](u,h)-.5),v=32*h+.29*(d-.5)+.5*(i[3](u,h)-.5),g=10,x=10;for(let b=Math.floor(p)-1;b<=Math.floor(p)+1;b++)for(let m=Math.floor(v)-1;m<=Math.floor(v)+1;m++){let y=o[(b&31)+32*(m&31)],A=(b+y[0]-p)**2+(m+y[1]-v)**2;A<g?(x=g,g=A):A<x&&(x=A)}let _=1-Math.exp(-7*(Math.sqrt(x)-Math.sqrt(g))),M=(l*s+c)*4;n[M]=r(.56*_+.22*d+.22*t()-.14*g),n[M+1]=r(.8*t()+.2*d),n[M+2]=r(.34*i[0](u,h)+.24*i[1](u,h)+.2*i[2](u,h)+.14*f+.08*d);let S=u*64*Math.PI,T=h*64*Math.PI;n[M+3]=r(.46+.22*Math.sin(S+T)+.17*Math.cos(S-T)+.15*t())}let a=new ln(n,s,s);return a.wrapS=a.wrapT=Nt,a.generateMipmaps=!0,a.minFilter=Mt,a.magFilter=lt,a.anisotropy=4,a.needsUpdate=!0,a}var kM,bd=()=>kM??=BM();function Om(s){let{data:e,width:t}=bd().image,n=new Float32Array(t*t);for(let r=0;r<n.length;r++){let o=e[4*r],a=e[4*r+1],l=e[4*r+2],c=e[4*r+3];n[r]=s==="cloth"?.37*c+.19*a:s==="rubber"?.22*a+.16*l:.085*a+.12*l+.03*o}let i=new Uint8ClampedArray(t*t*4);for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(n[r*t+(o+t-1)%t]-n[r*t+(o+1)%t])/255,l=(n[(r+1)%t*t+o]-n[(r+t-1)%t*t+o])/255,c=127.5/Math.hypot(a,l,1),u=(r*t+o)*4;i[u]=127.5+c*a,i[u+1]=127.5+c*l,i[u+2]=127.5+c,i[u+3]=255}return new ImageData(i,t,t)}var Bm=`varying vec3 vSurfacePoint;
varying vec3 vSurfaceAxis;
`,zM=`
  uniform sampler2D finishGrain;
  // Triplanar coordinates in metres stay fixed while the vehicle and its
  // hinges move. No UVs are required on the injection-moulded parts.
  vec4 sampleFinish(vec3 point) {
    vec3 n=abs(vSurfaceAxis);
    n*=n; n*=n;
    n/=max(.0001,dot(n,vec3(1.)));
    return n.x*texture2D(finishGrain,point.zy)
          +n.y*texture2D(finishGrain,point.xz)
          +n.z*texture2D(finishGrain,point.xy)-.5;
  }
  vec3 relief(vec3 n, float elevation) {
    vec3 ds=dFdx(-vViewPosition), dt=dFdy(-vViewPosition);
    vec3 s=cross(dt,n), t=cross(n,ds);
    float det=dot(ds,s);
    vec3 slope=s*dFdx(elevation)+t*dFdy(elevation);
    return normalize(n-slope*sign(det)/max(1.e-10,abs(det)));
  }
  float ridge(float radius, float at, float width) {
    float fw=max(.00006,fwidth(radius));
    return (1.-smoothstep(width*.33,width+fw,abs(radius-at)))*min(1.,width/fw);
  }
`,VM=`
  if(studioPanels){
  vec3 eye=normalize(vViewPosition);
  vec3 glazed=normalize(mix(normal,nonPerturbedNormal,.48));
  vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,glazed),viewMatrix);
  vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  vec2 hit=point.xy+ray.xy*(1.60-sign(ray.z)*point.z)/max(.02,abs(ray.z));
  float blur=.047+1.23*roughnessFactor*roughnessFactor;
  vec2 strip=abs(vec2(hit.x-1.32+.82*(hit.y-.42),hit.y-.78));
  vec2 boxA=1.-smoothstep(vec2(.165,.68)-blur,vec2(.165,.68)+blur,strip);
  vec2 wall=abs(vec2(hit.x+.39*(hit.y-1.),hit.y-1.42));
  vec2 boxB=1.-smoothstep(vec2(1.45,.64)-blur-.28,vec2(1.45,.64)+blur+.28,wall);
  float fres=1.+1.8*pow(1.-saturate(dot(glazed,eye)),3.);
  float glint=(boxA.x*boxA.y+.45*boxB.x*boxB.y)*fres;
  outgoingLight*=mix(.53,1.,smoothstep(.20,.93,point.y));
  outgoingLight+=.24*vec3(.94,.97,1.)*glint*pow(1.-clamp(roughnessFactor,0.,.99),1.85);
  }
`,HM={seat:`
    vec4 textureSample=sampleFinish(vSurfacePoint*8.);
    // The grain rolls over the nose and sidewalls of the seat.
    float grain=textureSample.r + .22*textureSample.g;
    float creases=sampleFinish(vSurfacePoint*2.7).b;
    diffuseColor.rgb *= 1.+.30*grain+.2*creases;
    roughnessFactor=clamp(roughnessFactor+.19*grain+.13*creases,.4,.91);
    normal=relief(normal, .00039*grain+.00027*creases);
  `,cloth:`
    vec4 weave=sampleFinish(vSurfacePoint*10.4);
    float nap=sampleFinish(vSurfacePoint*2.7).b;
    float crease=sampleFinish(vSurfacePoint*.86).b;
    diffuseColor.rgb*=1.+.49*weave.a+.51*weave.g+.28*weave.b+.24*nap+.22*crease;
    roughnessFactor=clamp(roughnessFactor+.21*weave.g+.2*nap+.13*crease,.43,.98);
    normal=relief(normal,.00033*weave.a+.00018*weave.g+.00047*nap+.00134*crease);
  `,paint:`
    vec4 texel=sampleFinish(vSurfacePoint*5.7);
    float ripple=sampleFinish(vSurfacePoint*1.35).b;
    diffuseColor.rgb*=1.+.14*texel.g+.065*texel.b;
    #ifdef USE_ROUGHNESSMAP
      // Slightly raised satin islands over automotive paint. Keep a minimum
      // roughness even on the black marks of the manufacturer's mask.
      float islands=1.-smoothstep(.06,.48,texelRoughness.g);
      roughnessFactor=mix(.33,.171,islands);
      metalnessFactor=mix(.13,.21,islands);
      normal=relief(normal,.000090*islands);
    #endif
    roughnessFactor=clamp(roughnessFactor+.035*texel.b+.055*texel.g,.11,.95);
    normal=relief(normal,.000032*texel.g+.00014*texel.b+.00037*ripple);
  `,rubber:`
    vec4 micro=sampleFinish(vSurfacePoint*4.9);
    vec2 axle=vSurfacePoint.xz-axleCenter;
    float radius=length(axle);
    float ang=atan(axle.y,axle.x);
    float wall=smoothstep(.204,.221,radius)*(1.-smoothstep(.251,.265,radius));
    float wear=smoothstep(.258,.285,radius);
    float mold=ridge(radius,.216,.0011)+ridge(radius,.247,.0008)+ridge(radius,.251,.00055);
    float rib=sin(ang*320.+radius*420.);
    float ribs=rib*wall*(1.-smoothstep(.002,.012,fwidth(ang)));
    float h=.00036*mold+.000076*ribs+(.00017+.00015*wear)*micro.g+.00014*micro.b;
    diffuseColor.rgb*=.87+.28*wall+.75*wear+.46*micro.g+.55*micro.b+.23*mold+.085*ribs;
    roughnessFactor=clamp(.63+.21*wear-.085*wall-.1*mold+.32*micro.g+.1*micro.b,.36,.95);
    normal=relief(normal,h);
  `,hub:`
    vec4 micro=sampleFinish(vSurfacePoint*4.5);
    float radius=length(vSurfacePoint.xz-vec2(-1.1119,.2869));
    float line=ridge(radius,.179,.0023)+ridge(radius,.183,.0008);
    diffuseColor.rgb*=(.88+.09*line+.15*micro.b+.21*micro.g);
    roughnessFactor+=.09*micro.b+.13*micro.g-.05*line;
    normal=relief(normal,.00018*line+.000093*micro.g);
  `,powder:`
    vec4 micro=sampleFinish(vSurfacePoint*6.4);
    diffuseColor.rgb*=1.+.21*micro.g+.13*micro.b;
    roughnessFactor=clamp(roughnessFactor+.092*micro.g+.06*micro.b,.16,.89);
    normal=relief(normal,.000047*micro.g+.000083*micro.b);
  `,plastic:`
    vec4 micro=sampleFinish(vSurfacePoint*7.5);
    diffuseColor.rgb*=1.+.16*micro.g+.1*micro.b;
    roughnessFactor=clamp(roughnessFactor+.135*micro.g+.081*micro.b,.22,.91);
    normal=relief(normal,.000064*micro.g+.000052*micro.r);
  `};function GM(s){if(s.startsWith("door_")||s==="Throw_In_Panels_v_1"||s==="Frame")return"paint";if(s==="Seat_v_1")return"seat";if(/Fabric|Suede|Bag|Ribbons|seatInsert|pouches/i.test(s))return"cloth";if(s==="RS_TireDirty"||s==="Tire")return"rubber";if(s==="FrontWheelCover")return"hub";if(/Metal_Black|Frame_Steel|Dark_Metal|bead blasted/i.test(s))return"powder";if(/Plastic|InnerFrame|Floor_Tray|Middle_Tray|Tray_Retract|Rubber/i.test(s))return"plastic"}function Jr(s){let e=s.name,t=GM(e);if(!t)return;let n=bd();s.userData.finishType=t,t==="paint"&&(s.userData.panels={value:!0});let i=e==="RS_TireDirty"?"vec2(vSurfacePoint.x<-.8?-1.5202:.0006,-.00015)":"vec2(vSurfacePoint.x<-.36?-1.1123:.4083,.2864)",r=HM[t].replace("axleCenter",i);s.customProgramCacheKey=()=>t+(e==="Tire"?"-allroad":""),s.onBeforeCompile=o=>{o.uniforms.finishGrain={value:n},o.vertexShader=Bm+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSurfacePoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
      vSurfaceAxis=objectNormal;
    `),o.fragmentShader=Bm+o.fragmentShader.replace("void main() {",zM+`
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+r),t==="paint"&&(o.uniforms.studioPanels=s.userData.panels,o.fragmentShader=`uniform bool studioPanels;
`+o.fragmentShader.replace("#include <opaque_fragment>",VM+`
#include <opaque_fragment>`))}}var Sd=Math.PI/180,WM={shell:["Plastic \xB7 moulded ABS",2435115,.36,.065],satin:["Metal_Black \xB7 anodised",4277834,.31,.71],lever:["Metal_Black \xB7 gloss",2369323,.204,.54],rubber:["Rubber \xB7 elastomer",2500391,.61,.016],joint:["Rubber \xB7 seal",1316377,.51,0],recess:["Socket",461066,.69,0],steel:["Satin stainless",12041666,.287,.91],gunmetal:["Black zinc",7370363,.26,.88],enamel:["Ceramic ink",15265005,.33,.055],red:["Switch",13897239,.254,.052],mirror:["Rear glass",9477544,.064,1]};function XM(s){let[e,t,n,i]=WM[s],r=new Ut({name:e,color:t,roughness:n,metalness:i});return Jr(r),r}var Qr=class s{constructor(e,t={},n,i=new Map){this.family=e,this.materials=t,this.basis=n||new _e().makeScale(.001,.001,.001).setPosition(-.3505,-.001125247,0),this.stock=i}sub(e,t=this.family){return new s(t,this.materials,this.basis.clone().multiply(e),this.stock)}label(e){return this.sub(new _e,e)}at(e,t,n){return this.sub(new _e().makeTranslation(e,t,n))}turn(e=0,t=0,n=0){return this.sub(new _e().makeRotationFromEuler(new ui(e*Sd,t*Sd,n*Sd)))}scale(e,t=e,n=e){return this.sub(new _e().makeScale(e,t,n))}emit(e,t){let n=this.family+"_"+e;this.stock.has(n)||this.stock.set(n,{key:e,family:this.family,p:[],n:[],uv:[],ix:[]});let{p:i,n:r,uv:o,ix:a}=this.stock.get(n),l=i.length/3,c=this.basis.determinant()<0;t.applyMatrix4(this.basis);let u=t.attributes,h=t.index?.array;for(let f=0;f<u.position.array.length;f++)i.push(u.position.array[f]),r.push(u.normal.array[f]);if(u.uv)for(let f of u.uv.array)o.push(f);let d=h?.length??u.position.count;for(let f=0;f<d;f+=3){let p=h?h[f]:f,v=h?h[f+1]:f+1,g=h?h[f+2]:f+2;p===v||p===g||v===g||a.push(l+p,l+(c?g:v),l+(c?v:g))}}finish(e,t=5){for(let[n,{family:i,key:r,p:o,n:a,uv:l,ix:c}]of this.stock){let u=new qe;u.setAttribute("position",new Pe(o,3)),u.setAttribute("normal",new Pe(a,3)),l.length===2*o.length/3&&u.setAttribute("uv",new Pe(l,2)),u.setIndex(c);let h=this.materials[r]??=XM(r),d=new Ye(u,h);d.name=n,d.userData.detail=i,d.userData.source=t,d.castShadow=d.receiveShadow=!0,e.add(d)}return this.stock.clear(),Object.values(this.materials)}turnPart(e,t,n=32,i){let r=new Go(t.map(([o,a])=>new se(a,o)),n).rotateX(Math.PI/2);if(i){let o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setY(a,(t[a%t.length][0]-i[0])/i[1])}this.emit(e,r)}disk(e,t,n,i=.22,r=22){let o=Math.min(i,t*.41,n*.42);this.turnPart(e,[[0,0],[0,t-o],[o,t],[n-o,t],[n,t-o],[n,0]],r)}ball(e,t,n=20){this.emit(e,new Xo(t,n,Math.ceil(n*.68)))}hose(e,t,n,i=20,r=10){let o=new Ti(t.map(([a,l,c])=>new L(a,l,c)));this.emit(e,new ys(o,i,n,r))}plate(e,t,n,i,r,o=.3,a=5){o=Math.min(o,r*.93,i*.45);let l=o?[[0,o,0,-1],[o*.293,o*.293,.707,-.707],[o,0,1,0],[i-o,0,1,0],[i-o*.293,o*.293,.707,.707],[i,o,0,1]]:[[0,0,1,0],[i,0,1,0]];this.shell(e,t,n,r,l,a)}shell(e,t,n,i,r,o=6,a=0){let l=[],c=[],u=[],h=[],d=4*(o+1),f=(v,g,x,_,M,S)=>{if(a&&S>0){_+=v/a,M+=g/a;let T=1/Math.hypot(_,M,S);_*=T,M*=T,S*=T}l.push(v,g,x),c.push(_,M,S),h.push(.5+v/t,.5-g/n)};for(let v=0;v<r.length;v++){let[g,x,_,M]=r[v];for(let S=0;S<d;S++){let T=Math.floor(S/(o+1)),b=(T+S%(o+1)/o)*Math.PI*.5,m=Math.cos(b),y=Math.sin(b),A=(T===0||T===3?1:-1)*(t*.5-i)+m*(i-x),w=(T<2?1:-1)*(n*.5-i)+y*(i-x);f(A,w,g,_*m,_*y,M);let C=v*d+S,I=v*d+(S+1)%d;v&&u.push(C-d,I-d,C,C,I-d,I)}}for(let v of[!1,!0]){let g=v?r.length-1:0,x=l.length/3;f(0,0,r[g][0],0,0,v?1:-1);for(let _=0;_<d;_++){let M=g*d+_,S=g*d+(_+1)%d;u.push(x,v?M:S,v?S:M)}}let p=new qe;p.setAttribute("position",new Pe(l,3)),p.setAttribute("normal",new Pe(c,3)),p.setAttribute("uv",new Pe(h,2)),p.setIndex(u),this.emit(e,p)}};function ss(s,e=5,t="steel",n="hex"){let i=s.scale(e);if(i.turnPart(t,[[-.56,0],[-.56,.94],[-.5,1],[.12,1],[.235,.89],[.24,.79],[.24,.6],[.21,.56]],20),n==="hex")i.turnPart(t,[[.207,.66],[.234,.59],[.233,.566],[.157,.488],[-.26,.488]],6),i.at(0,0,-.28).disk("recess",.5,.04,.01,6);else{i.at(0,0,.135).disk(t,.64,.105,.038,16);for(let r of[23,113])i.at(0,0,.228).turn(0,0,r).plate("recess",1.14,.185,.029,.08,.008,2)}}function Ad(s,e,t=!0){let n=document.createElement("canvas");n.width=s,n.height=e;let i=new Yi(n);return t&&(i.colorSpace=ot),i.flipY=!1,i.anisotropy=8,i}function km(){let t=Ad(512,640),n=Ad(512,640,!1),i=t.image.getContext("2d"),r=n.image.getContext("2d"),o=i.createImageData(512,640),a=r.createImageData(512,640),l=new Float32Array(512*640),c=103/512,u=116/640,h=p=>Math.min(1,Math.max(0,p)),d=p=>1-Math.abs(2*(p-Math.floor(p))-1),f=910;for(let p=0;p<l.length;p++){let v=p%512/512,g=Math.floor(p/512)*u,x=Math.floor(v*8),_=(v*8-x-.5)*12.875,M=x%2?Math.abs(g-67):Math.abs(Math.abs(g-68)-20),S=Math.hypot(Math.max(0,M-11.35),_)-2.5,T=h(.5-S*2.2),b=h((8-Math.abs(g-17.5))*2.2),m=Math.min(d(v*(b?64:88)),d(g/(b?1.57:1.16)));f=Math.imul(f,1664525)+1013904223>>>0;let y=f/4294967296-.5;l[p]=y*.048+b*(.51*m-.21)+T*(-.74+.28*m)+.09*h(1-Math.abs(S-.4)*2.1);let A=40+7*y+b*(10*m-6)+T*(10*m-17);o.data.set([A-2,A,A+1,255],p*4)}for(let p=0;p<l.length;p++){let v=(l[p%512?p-1:p+512-1]-l[p%512===511?p-512+1:p+1])/(2*c),g=(l[p<512?p:p-512]-l[p>=512*639?p:p+512])/(2*u),x=127.5/Math.sqrt(v*v+g*g+1);a.data.set([127.5+v*x,127.5+g*x,127.5+x,255],p*4)}return i.putImageData(o,0,0),r.putImageData(a,0,0),t.wrapS=n.wrapS=Nt,new Ut({name:"Throttle",map:t,normalMap:n,roughness:.48,metalness:.025})}function Hc(s,e=0){let t=Ad(476,668),n=new Ut({name:"LCD",map:t,roughness:.158,metalness:.04,emissiveMap:t,emissive:16777215,emissiveIntensity:.78});return n.userData.artwork=!0,n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float glancing=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
      vec3 reflected=max(vec3(.0),outgoingLight-totalEmissiveRadiance);
      outgoingLight=totalEmissiveRadiance+reflected*(.16+.84*glancing);
      #include <opaque_fragment>
    `)},ga(n,s,e),n}var qM=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];function wd(s,e,t,n){let i=(r,o,a,l)=>{s.save(),s.translate(o,a),s.rotate(l),s.fillStyle=qM[n].includes(r)?"#f2faff":"#121b23",s.beginPath(),s.moveTo(-62,0),s.lineTo(-45,-15),s.lineTo(45,-15),s.lineTo(62,0),s.lineTo(45,15),s.lineTo(-45,15),s.closePath(),s.fill(),s.restore()};s.save(),s.translate(e+9,t),s.transform(1,0,-.074,1,0,0),i("a",0,0,0),i("b",63,63,Math.PI/2),i("c",63,189,Math.PI/2),i("d",0,252,0),i("e",-63,189,Math.PI/2),i("f",-63,63,Math.PI/2),i("g",0,126,0),s.restore()}function ga(s,e,t){let n=s.map;if(t=Math.min(99,Math.max(0,Math.round(t))),n.userData.speed===t&&n.userData.light===e)return;n.userData={speed:t,light:e};let i=n.image.getContext("2d"),r=i.createLinearGradient(0,0,146,668);r.addColorStop(0,"#101722"),r.addColorStop(1,"#010508"),i.fillStyle=r,i.fillRect(0,0,476,668);let o=(u,h,d,f,p="#e5edf6")=>{i.font=`600 ${f}px Arial, sans-serif`,i.textAlign="center",i.fillStyle=p,i.fillText(u,h,d)},a=(u,h,d=6)=>{i.strokeStyle=h,i.lineWidth=d,i.lineCap="round",i.lineJoin="round",i.stroke(new Path2D(u))};for(let u=0;u<8;u++){let h=42+u*36;i.fillStyle=u<5?"#5eacff":"#203652",i.beginPath(),i.roundRect(h,47,30,61,5),i.fill(),i.fillStyle=u<5?"#78c8ff":"#263f60",i.fill(new Path2D(`M${h+3} 103l24 -52v52z`))}o("64",380,98,56),o("%",430,98,28);let l=t?"D":"P";a("M60 146h356","#536576",2.2),t>=10?(wd(i,139,201,Math.floor(t/10)),wd(i,332,201,t%10)):wd(i,238,201,t),o("km/h",238,532,42,"#cedfee"),a("M94 584Q81 605 94 626C139 626 139 584 94 584ZM48 600l25 -12M48 614l25 -12M48 628l25 -12",e?"#7ce4ba":"#21313a"),a("M204 608a34 34 0 1 1 68 0a34 34 0 1 1 -68 0","#a0ccff",4),o(l,238,624,45,"#bfdfff"),a("M376 578l-24 34h18l-7 22 29-34h-20z","#a0ccff",5),n.needsUpdate=!0}function zm(s){let e=s.label("Instrument").at(-460,1050,0).turn(0,0,65).turn(0,90),t=e.at(0,-2,2);t.plate("shell",50,68,4.2,5,1.08),t.at(0,0,4).plate("joint",46,64,1.27,3.8,.46),t.at(0,0,5).plate("gunmetal",44.3,62.2,.67,3.2,.27),t.at(0,0,5.55).plate("recess",43.4,61.3,.51,3,.18),t.at(0,0,6.03).plate("lcd",39,54.74,.22,1.54,.05),t.at(0,33,3).turn(78).plate("shell",54,12,2.4,2,.75);for(let n of[-1,1])for(let i of[-115.6,-79.25]){let r=e.at(48.45*n,i,41.47);r.at(0,0,-3.3).disk("joint",5.81,3.42,.34,24),ss(r,4.84,"gunmetal")}}function Vm(){let s=document.createElement("canvas"),e=s.width=1536,t=s.height=896,n=s.getContext("2d");n.fillStyle="#272a2e",n.fillRect(0,0,e,t),n.strokeStyle="#e3edf3",n.fillStyle="#e3edf3",n.lineJoin=n.lineCap="round",n.textAlign="center",n.textBaseline="middle";let i=(l,c,u=0)=>{n.setTransform(0,-l*t/104,-e/(Math.PI*57.2),0,e*(.25+c/360),l>0?t*.25:t*.75),n.translate(u,0)},r=(l,c=.64)=>{n.lineWidth=c,n.stroke(new Path2D(l))};i(1,73,-15.5),r("M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.2h-3M-4.1 -.7h-3M-4.1 .7h-3M-3.8 2.2h-3"),i(1,48,-15.5),r("M-1.6 -2.6C5 -3 5.3 3 -1.6 2.6Q-3 0 -1.6 -2.6ZM-3.8 -2.5l-3 1M-4.1 -1l-3 1M-4.1 .5l-3 1M-3.8 2l-3 1");for(let l of[-1,1])i(1,30,l*6.6),n.scale(l,1),r("M-3.8 -1.3H.3V-2.7L4 0 .3 2.7V1.3H-3.8Z");i(-1,75,16),r("M-1 2.7A3 3 0 1 1 1 2.7M-2.8 -2.8L2.8 2.8"),i(-1,49,16),r("M-1.5 2.7A3 3 0 1 1 1.5 2.7L1.9 1.1M1.5 2.7H3.2"),i(-1,29),n.font="bold 4.7px Arial, sans-serif";for(let l=0;l<3;l++)n.fillText(String(3-l),-10+l*8.6,0);i(-1,4,15.7),n.beginPath(),n.roundRect(-4.33,-1.92,8.66,3.84,.65),n.lineWidth=.27,n.stroke(),n.font="bold italic 2.4px Arial, sans-serif",n.fillText("SHIFT",0,.22);for(let l of[-1,1])i(l,142),n.strokeStyle="#15171a",r("M-22 0H22",.48),n.strokeStyle="#393d40",r("M-22 .44H22",.27);let o=new Yi(s);o.flipY=!1,o.colorSpace=ot,o.anisotropy=8;let a=new Ut({name:"Plastic \xB7 switchgear",map:o,roughness:.36,metalness:.065});return a.userData.artwork=!0,Jr(a),a}function YM(s){s.turnPart("joint",[[-125,11],[-124.6,19.5],[-124,20.2],[-121,20.2],[-120,18],[-119,11]],32),s.turnPart("rubber",[[-121.6,11.1],[-121.4,19],[-121,21.2],[-119.8,22],[-117.5,22],[-116.5,20.6],[-115.7,18.3],[-114,16.75],[-112.8,16.6],[-112.6,11.2]],48),s.turnPart("grip",[[-116,15.7],[-115.7,16.6],[-111.6,16.57],[-109,16.2],[-107.65,16.2],[-107.38,15.81],[-106.9,15.81],[-106.63,16.35],[-90.6,16.35],[-90.3,15.84],[-89.54,15.84],[-89.2,16.23],[-84,16.19],[-49,16.13],[-10,16.07],[-5,16.19],[-3.8,16.06],[-3.7,14]],52,[-116,116]),s.turnPart("rubber",[[-4.5,14],[-4.4,16.3],[-4,16.94],[-3.2,17.1],[-1.2,17.1],[-.54,16.6],[-.44,15.6],[-.44,13.4],[-1.6,12.9],[-1.7,11]],44),s.at(0,0,-1.55).disk("joint",13.35,2.1,.42,36),s.at(0,0,-.17).disk("gunmetal",10.7,1.58,.65,36),s.at(0,0,.68).disk("satin",9.76,1.01,.36,36),s.at(0,0,1.48).disk("joint",5.55,.47,.12),ss(s.at(0,0,1.87),4.37,"gunmetal")}function $M(s,e){let t=s.at(16,-26,-147).turn(0,0,-18).turn(0,90).scale(e,1,1);t.at(0,-.7,-8).plate("shell",42,27,17,10,3),t.at(0,-4,7).plate("joint",33,16,3,7,1.1);let n=t.at(0,-4,9).turn(-11);n.plate("lever",29,12,4,5,1.3);for(let r of[-1,1])for(let o=0;o<3;o++)for(let a=0;a<2;a++)n.at(r*(6.4+a*2.39),-2.5+o*2.5,3.94).ball("shell",.67,7);let i=(...r)=>n.hose("enamel",r.map(([o,a])=>[o,a,4.05]),.34,r.length*2,6);e<0?(i([-1.85,-3.1],[-1.85,0],[-1.85,3.05]),i([-1.85,3.05],[.6,3],[1.8,2.53],[2,1.12],[1.33,.16],[-1.85,0]),i([.15,0],[2.25,-3.1])):(i([1.66,2.9],[.29,1.67],[-2.72,1.16],[-2.72,-1.16],[.29,-1.67],[1.66,-2.9]),i([1.66,2.9],[1.66,0],[1.66,-2.9]),i([3.06,1.43],[3.57,0],[3.06,-1.43]))}function Hm(s,e){YM(s),s.turnPart("joint",[[-176,10],[-176,25],[-174,26.8],[-172,26.8],[-170,24.5],[-170,11]],36),s.turnPart("switches",[[-172.5,11],[-172.5,23],[-172.2,25.8],[-171.4,27.17],[-170.14,28.22],[-168.1,28.6],[-157,28.6],[-137,28.6],[-127.35,28.54],[-126,28.13],[-124.65,26.91],[-124.21,25.1],[-124.2,22],[-124.2,11]],60,[e>0?-173:-225,104]);let t=(o,a,l)=>s.at(0,0,a).turn(0,0,o).turn(0,90).at(0,0,l).scale(e,1,1),n=t(60,-148.5,25.5);n.scale(.96,1.23,1).disk("joint",11,3.9,.92,32),n.at(0,0,3.32).turn(e>0?-14:15).scale(.931,1.25,1).turnPart(e>0?"lever":"red",[[-2,0],[-2,9.3],[1.57,9.64],[3.8,9.54],[4.62,9.2],[5.26,8.35],[5.41,7.67],[5.83,4.38],[5.93,0]],38);let r=t(4,e>0?-147:-151.64,26.6);r.plate("joint",29.5,14.55,3.42,7.25,1.07),r.at(0,0,3.15).plate("recess",26.76,11.89,.5,5.9,.21),r.at(0,0,3.54).plate("satin",21.7,9,1.24,4.39,.56),r.at(0,0,4.46).plate("shell",11.4,10.06,5.87,4.8,1.4);for(let o=-1;o<=1;o++)r.at(o*1.93,0,10.11).plate("joint",.74,5.73,.54,.35,.21,2);for(let o of[110,207]){let a=t(o,-146,27).turn(0,0,o===110?12:-24);a.at(0,0,-2.47).plate("shell",12.6,16,7.7,6,1.24),a.at(0,0,4.83).disk("joint",4.98,1.18,.4),ss(a.at(0,0,5.81),3.99,"gunmetal","cross")}$M(s,e)}function ZM(s){let e=[[-181,-48,-8,8,4],[-175,-51,-9,12,5.25],[-168,-53,-9.6,14,5.45],[-159,-57,-10,13,5.45],[-148,-61,-11,11.3,5.45],[-137,-64,-11.9,8.6,5.45],[-128,-65,-12.7,7,5.4],[-118,-65.7,-13.7,6,5.35],[-105,-67,-14.5,5.8,5.2],[-96,-68.8,-15.1,5.75,5.09],[-84,-72.6,-16.2,5.75,5.1],[-73,-77.6,-17,5.92,5.1],[-62,-83.3,-17.6,5.98,5.2],[-48,-91,-18.7,6.15,5.24],[-35,-98,-19.6,6.46,5.34],[-27,-102.3,-20.4,6.69,5.59],[-20,-106,-21,6.8,5.6]],t=[],n=[],i=18;for(let a=0;a<e.length;a++){let[l,c,u,h,d]=e[a];for(let f=0;f<i;f++){let p=f*Math.PI*2/i,v=f+i*a,g=(f+1)%i+i*a;t.push(c+h*Math.cos(p),u+d*Math.sin(p),l),a&&n.push(v-i,g-i,v,v,g-i,g)}}let r=new qe;r.setAttribute("position",new Pe(t,3)),r.setIndex(n),r.computeVertexNormals(),s.emit("lever",r),s.at(-106,-21,-20.5).ball("lever",9.67,28);let o=s.at(-52,-16,-168).turn(-90);o.disk("satin",13.4,17.1,.64),o.at(0,0,15).disk("lever",10.26,3.8,.72,6),ss(o.at(0,0,18.3),6.02,"gunmetal"),o.at(0,0,-2.8).disk("gunmetal",8.52,4.32,.42,6),o.at(0,0,-4.58).disk("satin",5.31,2.7,.3)}function jM(s){s.turnPart("satin",[[-199,11],[-198,15],[-193,18.12],[-176,18.1],[-175,16.9],[-175,11]],32),s.at(-22,-9,-188).turn(0,0,90).plate("satin",35,52,16,6,1.52),s.at(-40,-10,-187).plate("lever",27,28,21,5,1.5);for(let i of[-1,1]){let r=s.at(-5,i*15,-185).turn(0,90);r.at(0,0,-6).plate("satin",16.65,14,21,5.2,1.29),r.at(0,0,13).disk("joint",6.73,2.97,.45),ss(r.at(0,0,16.7),5.24,"gunmetal")}let e=s.at(-46,-9,-203).turn(-90).turn(0,0,90);e.plate("lever",54,31,37,4.8,1.7),e.at(0,0,27).plate("joint",55.5,32.4,2.3,4,.65),e.at(0,0,28.93).plate("satin",55.35,32.3,4.18,4,1.12),e.at(0,0,33).plate("joint",54.1,31.76,1.59,3.58,.39),e.at(0,0,34).plate("satin",55.5,32.4,4.87,4.04,1.18);for(let i of[-1,1]){let r=e.at(i*20,0,38.73);r.disk("joint",4.01,.4,.19,20),ss(r.at(0,0,.33),3.37,"gunmetal","cross")}let t=s.at(-47,11,-228).turn(0,180);t.disk("satin",8.14,8,.79),t.at(0,0,7.7).disk("steel",7.9,9.12,.97),t.at(0,0,16.7).disk("gunmetal",7.83,2.3,.51),t.at(0,0,18.78).disk("satin",7.72,5.21,.49,6);let n=t.at(0,0,12.5).turn(56);n.disk("steel",3.09,19,.25,14),n.at(0,0,16.2).disk("steel",4.65,8.9,.5,14),n.at(0,0,23.7).disk("gunmetal",4.24,2.16,.19,12),s.hose("rubber",[[-47,-9.48,-254.3],[-47,-20,-263],[-48,-31,-279],[-53,-43,-296],[-57,-60,-317],[-56,-76,-336],[-51,-99,-346],[-47,-125,-350]],3.62,35,13),s.hose("joint",[[-14,-16,-151],[-15,-31,-173],[-16,-39,-203],[-19,-45,-228],[-29,-63,-272],[-41,-86,-306],[-41,-116,-332],[-41,-131,-337]],3.12,26,10)}function KM(s,e){let t=e.at(-47,0,-178).turn(-90);t.disk("lever",11.24,25.9,1.2),t.at(0,0,24).disk("gunmetal",8.66,2,.38);let n=t.label("Mirrors");n.at(0,0,25).disk("satin",9.4,13.2,.7,6),n.at(0,0,38).disk("lever",6.6,4.36,.41);let i=s.label("Mirrors");i.hose("satin",[[-322,1152,204],[-323,1174,204],[-323,1181,205],[-323,1187,209],[-324,1194,221],[-330,1224,275],[-335,1246,318],[-335,1250,328],[-331,1251,337],[-324,1252,341],[-315,1252,342],[-298,1253,342]],4.29,48,14);let r=i.at(-286,1258,352).turn(0,0,6).turn(0,106).turn(0,0,-4);r.at(13,-4,-9).ball("lever",10,18),r.at(13,-4,-13).disk("joint",10.4,17.6,1.3),r.shell("shell",146,61,29,[[0,21,0,-1],[1.11,14,.26,-.97],[4.3,7,.562,-.827],[9,2,.84,-.54],[13.8,.25,.978,-.21],[16,0,1,0],[17.7,.28,.84,.54],[18.3,1.09,0,1]],13),r.at(0,0,17.95).plate("joint",141.9,57,1.84,26.8,.71,12),r.at(0,0,19.65).shell("mirror",137.5,52.4,24.8,[[0,.28,.84,-.54],[.28,0,1,0],[.57,.14,.5,.866],[.76,.49,0,1]],18,645)}function Gm(s){let e=s.getObjectByName("BaseFrame023");if(!e)return[];e.removeFromParent();let t=new Qr("Handlebar",{grip:km(),switches:Vm(),lcd:Hc(!0)});zm(t);for(let n of[1,-1]){let i=t.scale(1,1,n),r=i.at(-213.395,1122.15,352.43).turn(-1.6,21.36);Hm(r,n),ZM(r),jM(r),KM(i,r)}return t.finish(s)}function JM(s,e,t){let n=t?-341:60,i=t?110:827,r=2.5,o=Array.from({length:Math.floor((i-n)/r)},(l,c)=>({x:n+c*r,low:1/0,segments:[]}));for(let l=0;l<e.length;l+=3){let c=[s[e[l]],s[e[l+1]],s[e[l+2]]],u=Math.min(c[0].x,c[1].x,c[2].x),h=Math.max(c[0].x,c[1].x,c[2].x);for(let d=Math.max(0,Math.ceil((u-n)/r));d<o.length&&o[d].x<h;d++){let f=o[d],p=null;for(let v=0;v<3;v++){let g=c[v],x=c[(v+1)%3];if(g.x>f.x==x.x>f.x)continue;let _=g.clone().lerp(x,(f.x-g.x)/(x.x-g.x));Math.abs(_.z)>70&&(f.low=Math.min(f.low,_.y)),p?f.segments.push([p,_]):p=_}}}let a=[[],[],[],[]];for(let l=1;l<o.length-1;l++){let{x:c,low:u,segments:h}=o[l],d=(o[l+1].low-o[l-1].low)/(2*r);if(Number.isFinite(d))for(let f=0;f<4;f++){let p=f%2?1:-1,v=u+(f<2?12:16)*Math.min(1.58,Math.hypot(1,d)),g=0;for(let[x,_]of h)x.y>v!=_.y>v&&(g=Math.max(g,p*(x.z+(_.z-x.z)*(v-x.y)/(_.y-x.y))));g>70&&a[f].push(new L(c,v,g*p))}}return a}function QM(s,e){let t=new Map,n=new Map,i=s.map((a,l)=>{let c=[a.x,a.y,a.z].map(u=>Math.round(u*100)).join(",");return n.has(c)||n.set(c,l),n.get(c)});for(let a=0;a<e.length;a+=3)for(let l=0;l<3;l++){let c=i[e[a+l]],u=i[e[a+(l+1)%3]],h=Math.min(c,u)*s.length+Math.max(c,u);t.has(h)?t.delete(h):t.set(h,[c,u])}let r=new Map;for(let[a,l]of t.values())for(let[c,u]of[[a,l],[l,a]])r.has(c)||r.set(c,[]),r.get(c).push(u);let o=[];for(;r.size;){let a=r.keys().next().value,l=[],c=a;for(;r.has(c);){l.push(s[c]);let u=r.get(c);r.delete(c),c=u.find(h=>r.has(h)),c===void 0&&!u.includes(a)&&(l.length=0)}l.length>o.length&&(o=l)}return o}function eb(s,e,t=!1){if(e.length<5)return;let n=new Ti(e,t);n.arcLengthDivisions=e.length*3;let i=Math.floor(n.getLength()/5.1);if(!i)return;let r=[],o=[],a=[],l=new L,c=new L,u=new L,h=n.getSpacedPoints(i*4);for(let f=0;f<i;f++){let p=h[4*f],v=h[4*f+4];l.subVectors(v,p).normalize(),t?u.set(0,1,.42*Math.sign(p.z)):u.set(0,.15,Math.sign(p.z)),c.crossVectors(u,l).normalize(),u.crossVectors(l,c).normalize();for(let g=0;g<4;g++){let x=g===1||g===2,_=p.clone().lerp(v,[.045,.23,.77,.955][g]);_.addScaledVector(u,x?.26:-.25);let M=r.length/3;for(let S=0;S<5;S++){let T=2*Math.PI*S/5,b=c.clone().multiplyScalar(Math.cos(T)).addScaledVector(u,Math.sin(T));r.push(..._.clone().addScaledVector(b,x?.405:.26).toArray()),o.push(...b.toArray());let m=M+S,y=M+(S+1)%5;g&&a.push(m-5,y-5,m,m,y-5,y)}}}let d=new qe;d.setAttribute("position",new Pe(r,3)),d.setAttribute("normal",new Pe(o,3)),d.setIndex(a),s.emit("thread",d)}function Wm(s,e){let t={thread:new Ut({name:"Seat thread",roughness:.65}),piping:new Ut({name:"Seat piping",roughness:.48})},n=new _e().makeScale(.001,.001,.001).setPosition(-.3505,-.001125247,0);s.updateMatrixWorld(!0);let i=[];s.traverse(r=>{r.isMesh&&(r.material.name==="Seat_v_1"||r.name.startsWith("Duoseat_Suede_"))&&i.push(r)});for(let r of i){let o=r.matrixWorld.clone().invert().multiply(n),a=o.clone().invert(),l=new Qr("Seams",t,o),c=r.geometry.attributes.position,u=r.geometry.index.array,h=Array.from({length:c.count},(d,f)=>new L().fromBufferAttribute(c,f).applyMatrix4(a));if(r.material.name==="Seat_v_1"){let d=JM(h,u,h.some(f=>f.x<0));for(let f of[0,1]){let p=d[f];p.length>5&&l.emit("piping",new ys(new Ti(p),p.length,.72,6)),eb(l,d[f+2])}}else{let d=QM(h,u);d.length>5&&l.emit("piping",new ys(new Ti(d,!0),d.length*5,.82,7,!0))}l.finish(r,e)}return Object.values(t)}var qm=new Uc().setDecoderPath("./draco/").setWorkerLimit(3),tb=new Lc().setDRACOLoader(qm),nb=new es,Gc=new Map,ib=new Set([5,6,7,10,11,12,21,22,23,26,27,28,29,30,31,32,33,34,35,36,38,39,40,41,42,43,44]);async function sb(s){if(!ib.has(s)||!("DecompressionStream"in globalThis))return null;let e=await fetch(new URL("./light/"+s+".bin?v=52ab142db2bc",import.meta.url));return e.ok?new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):null}function rb(s,e){if(!e)return;let t=[];if(s.traverse(i=>{i.isMesh&&!i.material.transparent&&t.push(i)}),t.reduce((i,r)=>i+r.geometry.attributes.position.count,0)!==e.length)return;let n=0;for(let{geometry:i,material:r}of t){let o=n+i.attributes.position.count,a=r.name.endsWith("_pattern")?.055:r.name==="Seat_v_1"?.52:1,l=e.subarray(n,o);i.setAttribute("cavity",new Do(a===1?l:l.map(c=>Math.round(c*a)),1)),n=o}}function Ym(s,e){return Gc.has(s)||Gc.set(s,e(Fc(s)).catch(t=>{throw Gc.delete(s),t})),Gc.get(s)}function Xm(s){return Ym(s,async e=>{let t=await nb.loadAsync(e);return t.flipY=!1,t.anisotropy=4,t})}function ob(s){return Ym(s,async e=>{let[t,n]=await Promise.all([tb.loadAsync(e),sb(s).catch(()=>null)]),i=t.scene;i.userData.part=s;let r=new Map;if(s===5)for(let l of Gm(i))r.set(l,l);if(s===23||s===26)for(let l of Wm(i,s))r.set(l,l);i.traverse(l=>{if(!l.isMesh)return;let c=l.material;r.has(c)||r.set(c,lb(c)),l.material=r.get(c),l.castShadow=!l.material.transparent,l.receiveShadow=!l.material.transparent,l.userData.source=s,l.geometry.computeBoundingBox(),l.geometry.computeBoundingSphere();let u=l.geometry.attributes.position,h=[],d=Math.max(1,Math.floor(u.count/112));for(let f=0;f<u.count;f+=d)h.push(new L().fromBufferAttribute(u,f));l.userData.sample=h}),rb(i,n);let o=[];for(let l of t.animations[0]?.tracks||[]){let c=i.getObjectByName(l.name.split(".")[0]),u=s===23?"lid":l.name.includes("Door_R")?"right":"left";if(!c)throw new Error("Articulation manquante "+l.name);let h=l.createInterpolant(new Float32Array(4)),d=s===23?l.times[l.times.length-2]:l.times.at(-1),f=p=>new Kt().fromArray(h.evaluate(p*d)).normalize();c.userData.joint=u,o.push({node:c,key:u,pose:f})}if(s===26){let l=i.getObjectByName("Dummy002"),c=l.quaternion.clone();l.userData.joint="lid",o.push({node:l,key:"lid",pose:u=>new Kt().setFromAxisAngle(new L(0,0,1),55*Math.PI/180*(u*u*(3-2*u))).multiply(c)})}let a=s===10||s===11?-new an().setFromObject(i,!0).min.y:0;return{id:s,group:i,materials:[...r.values()],joints:o,floor:a}})}function ab(s){let e=document.createElement("canvas"),t=s.image,n=e.width=t.width,i=e.height=t.height,r=e.getContext("2d");r.drawImage(t,0,0);let o=r.getImageData(0,0,n,i),a=o.data;for(let c=0;c<a.length;c+=4)a[c+3]=255-a[c],a[c]=a[c+1]=a[c+2]=255;r.putImageData(o,0,0);let l=new Yi(e);return l.flipY=s.flipY,l.colorSpace=ot,l.wrapS=s.wrapS,l.wrapT=s.wrapT,l.anisotropy=8,l}function lb(s){let e=s.name.startsWith("door_")||s.name==="Throw_In_Panels_v_1",t=/^Seat_v_1|seatInsert|Ribbons|Fabric|Bag|pouches/i.test(s.name),n=e||t||s.name==="Frame_Steel_Light"?en:Ut,i=new n({name:s.name,side:s.side,map:s.map,color:s.color,emissive:s.emissive,metalness:s.metalness,roughness:s.roughness,normalMap:s.normalMap,roughnessMap:s.roughnessMap,metalnessMap:s.metalnessMap,alphaTest:s.alphaTest,opacity:s.opacity,transparent:s.transparent}),r=s.name;return i.map&&(i.map.anisotropy=4),i.normalMap&&s.normalScale&&i.normalScale.copy(s.normalScale).clampScalar(-2,2),t&&(i.sheen=r==="Seat_v_1"?.26:.48,i.sheenRoughness=.72,i.sheenColor.set("#a9a197")),(e||r==="Frame_Steel_Light")&&(i.clearcoat=e?.38:.22,i.clearcoatRoughness=e?.19:.25),r==="Metal_Black"?(i.color.set("#393939"),i.metalness=.69,i.roughness=.29):r==="Chrome"?(i.color.set("#c7c7c6"),i.roughness=.155):r==="FrontWheelCover"?(i.color.set("#383839"),i.metalness=.53,i.roughness=.415):r==="Brake discs"?(i.color.set("#bab8b5"),i.metalness=.94,i.roughness=.36,i.onBeforeCompile=o=>{o.vertexShader=`varying vec2 vRotor;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vRotor = position.xz - vec2(position.x < -.3 ? -1.1119 : .4091, .2869);
        `),o.fragmentShader=`varying vec2 vRotor;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          float r = length(vRotor);
          float a = atan(vRotor.y,vRotor.x);
          float ripple = sin(r * 2230.) * (1.-smoothstep(.0004,.0016,fwidth(r)));
          float sheen = pow(abs(cos(a-.61)),3.0) + .64 * pow(abs(sin(a+.12)), 12.);
          float brushed = smoothstep(.079,.081,r);
          outgoingLight *= .48 + brushed * (.17 + 1.2*sheen + .09*ripple);
          #include <opaque_fragment>
        `)}):r==="Tire"||r==="RS_TireDirty"?(i.color.set("#343433"),i.roughness=.69,i.metalness=0):r==="Plastic_MATTE_Black_RAL_9005"?(i.color.set("#29292a"),i.roughness=.39,i.metalness=.13):r==="Plastic_Matte_Black"?(i.color.set("#2e2f30"),i.roughness=.385,i.metalness=.08):r==="PLEXI_TRANSPARENT"||r==="Lens"?(i.transparent=!0,i.depthWrite=!1,i.side=ft,i.roughness=.095,i.metalness=.2,i.opacity=.125,i.color.set("#5b6b7b"),i.forceSinglePass=!0,i.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
        float incidence = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0);
        diffuseColor.a = mix(diffuseColor.a, .84, incidence);
        outgoingLight += vec3(.19, .21, .24) * incidence;
        #include <opaque_fragment>
      `)}):r==="MESH PAINTED METAL - hex"?(i.transparent=!0,i.depthWrite=!1,s.transmissionMap?(i.map=ab(s.transmissionMap),i.userData.coverage=!0,i.opacity=1,i.alphaTest=.012,i.color.set("#817d78"),i.roughness=.45):i.opacity=.48):r==="License plate"&&(i.metalness=0),Jr(i),i}function cb(s,e,t,n){let i=s.name;i==="LCD"&&ga(s,t.light,0);let r=(o,a=.62,l=0)=>{s.color.set("#"+t[o]),s.userData.zone=o,s.roughness=a,s.metalness=l};if(i==="Frame_Steel_Light"){r("frame",.285,.74);let o=t.frame==="ffffff"?.58:t.frame==="a8a8a8"?.81:1;s.color.multiplyScalar(o)}if(i==="InnerFrame_v_1"&&r("inner",.55,.1),i==="Ribbons"&&r(e===7?"bands":"ribbon",.74),i==="PLEXI_TRANSPARENT"&&(s.color.set(t.tint?"#38414a":"#c7d7e3"),s.opacity=t.tint?.55:.18),i==="Fabric_v_1"&&r("loop",.75),(i==="Seat_v_1"||i==="seatInsert - Base")&&(r("seat",i.includes("Insert")?.79:.54),i.includes("Insert")&&(s.color.multiplyScalar(.63),s.userData.shade=.63)),i==="Seat piping"||i==="Seat thread"){r("seat",i==="Seat piping"?.49:.69);let o=Math.max(s.color.r,s.color.g,s.color.b)>.31;s.userData.shade=i==="Seat piping"?.38:o?.635:2.55,s.color.multiplyScalar(s.userData.shade)}if(i==="Logo"&&r("logo",.39,.15),(i==="Throw_In_Panels_v_1"||i==="pouches"||i==="Frame")&&r("body",.69),i.startsWith("door_")){let o=t.pattern===5,a=i.endsWith("pattern")&&n.length>0,l=a?n[i.includes("left")?0:1]:null;(!!s.roughnessMap!=!!l||s.transparent!==o)&&(s.needsUpdate=!0),r("body",t.pattern===3?.235:t.pattern===4?.76:a?.64:.375,a?.28:.13),s.roughnessMap=l,s.metalnessMap=null,s.clearcoat=t.pattern===4?.06:t.pattern===3?.65:.285,s.clearcoatRoughness=t.pattern===4?.58:t.pattern===3?.155:.235,s.transparent=o,s.opacity=o?.22:1,s.depthWrite=!o,s.side=o?ft:0,o&&(s.roughness=.18,s.color.set("#98adb9"),s.userData.zone="")}i==="Tray_Retractrable_v_1"&&r("tray"),i==="Floor_Tray_v_1"&&r("base"),i==="Middle_Tray_v_1"&&r("mid"),["DoorPouches_v_1","Plastic_Basket_v_1","Throw_In_BigBag_v_1","basket - Default"].includes(i)&&r("bag"),e===36&&i==="Material #41"&&r("basketLogo"),e===36&&i==="Basket"&&(s.roughness=.62),i==="Bag"&&r("luggage",.8),i==="Emissive"&&(s.color.set("#77818c"),s.metalness=.46,s.roughness=.28,s.emissive.set("#e5f7ff"),s.emissiveIntensity=t.light?3.8:0),(i.includes("rear drl")||i==="Orangelight")&&(s.color.set("#b3150e"),s.emissive.set("#f42a10"),s.emissiveIntensity=t.light?1.6:0)}var Wc=class{constructor(){qm.preload(),this.root=new Tt,this.root.name="LUV1",this.root.position.x=.3505,this.joints=[],this.mounted=[],this.revision=0}async configure(e){let t=++this.revision,n=13+2*e.pattern,[i,r]=await Promise.all([Promise.all(Dm(e).map(ob)),e.panel===12&&e.pattern<=2?Promise.all([Xm(n),Xm(n+1)]):[]]);if(t!==this.revision)return!1;if(i.length!==this.mounted.length||i.some((a,l)=>a!==this.mounted[l])){this.root.clear(),this.joints=i.flatMap(c=>c.joints);let a=i.find(c=>c.id===12)?.joints.find(c=>c.key==="left"),l=i.find(c=>c.id===31)?.joints;if(a&&l)for(let c of l)c.pose=a.pose;this.mounted=i,this.root.add(...i.map(c=>c.group)),this.root.position.y=i.find(c=>c.id===e.tyres).floor}for(let a of i)a.materials.forEach(l=>cb(l,a.id,e,r)),a.id===5&&a.group.traverse(l=>{l.userData.detail==="Mirrors"&&(l.visible=!!e.mirrors)}),a.id===12&&a.group.traverse(l=>{l.isMesh&&l.material.name.startsWith("door_")&&(l.castShadow=l.receiveShadow=!l.material.transparent)});return!0}pose(e){for(let{key:t,node:n,pose:i}of this.joints)n.quaternion.copy(i(e[t]/100));this.root.updateMatrixWorld(!0)}bounds(){let t=this.root.parent?.matrixWorld?.clone().invert(),n=new an,i=new L;return this.root.updateWorldMatrix(!0,!0),this.root.traverseVisible(r=>{if(!r.isMesh)return;let o=r.geometry.attributes.position,a=r.matrixWorld.clone();t&&a.premultiply(t);for(let l=0;l<o.count;l++)n.expandByPoint(i.fromBufferAttribute(o,l).applyMatrix4(a))}),n}};function ub(s,e,t){let n=i=>i==="fr"||i==="en";return n(s)?s:n(e)?e:/^en(?:-|$)/i.test(t||"")?"en":"fr"}function hb(){if(typeof window>"u")return"fr";let s;try{s=localStorage.getItem("luv1-language")}catch{}return ub(new URL(location.href).searchParams.get("lang"),s,navigator.language)}var An=hb(),k=(s,e)=>An==="en"?e:s;function $m(s){if(s!=="en"&&s!=="fr"||(An=s,typeof window>"u"))return;try{localStorage.setItem("luv1-language",An)}catch{}let e=new URL(location.href);e.searchParams.set("lang",An),history.replaceState(null,"",e)}var eo=s=>s+k(" %","%"),cr=s=>k(String(s).replace(".",","),String(s)),db={Brume:"Mist",Ardoise:"Slate",Encre:"Ink",Dune:"Dune",Vanille:"Vanilla",Pistache:"Pistachio",Mousse:"Moss",Lagune:"Lagoon",Azur:"Sky",Acier:"Steel",Lilas:"Lilac",Carmin:"Carmine",Corail:"Coral",Argile:"Clay",Cacao:"Cocoa",Turquoise:"Turquoise",Aluminium:"Aluminium",Titane:"Titanium",Graphite:"Graphite",Citron:"Lemon",Ocre:"Ochre",Pacifique:"Pacific"},fb={...db,Panneaux:"Panels",Selle:"Seat",Ch\u00E2ssis:"Frame",Int\u00E9rieur:"Interior",Logo:"Logo",Languette:"Pull tab","Sangles avant":"Front straps","Sangle cargo":"Cargo strap",Organiseur:"Organiser",Plancher:"Floor",\u00C9tag\u00E8re:"Shelf","Panier et poches":"Basket and pockets","Logo du panier":"Basket logo",Bagagerie:"Luggage","Porte gauche":"Left door","Porte droite":"Right door","Trappe sup\xE9rieure":"Top hatch","Trois quarts":"\xBE view",Gauche:"Left",Droite:"Right",Avant:"Front",Arri\u00E8re:"Rear",Dessus:"Top",Guidon:"Cockpit",Compteur:"Display","Commodo gauche":"Left controls","Commodo droit":"Right controls",R\u00E9troviseurs:"Mirrors",Standard:"Standard",Cargo:"Cargo",Animaux:"Pet","Cadre ouvert":"Open",Motif:"Finish",Expressif:"Bold",\u00C9quilibr\u00E9:"Balanced",Subtil:"Subtle",Uni:"Gloss",Mat:"Matte",Transparent:"Clear",Pleine:"Solid",Ajour\u00E9e:"Vented","Partie avant":"Front end",Urbaine:"Urban",Cross:"Cross",Pneus:"Tyres",Route:"Road","Tout-terrain":"Off-road","Pare-brise":"Windscreen",Aucun:"None",Court:"Short",Haut:"Tall",Verre:"Glass",Clair:"Clear",Fum\u00E9:"Smoked",Feux:"Lights",\u00C9teints:"Off",Allum\u00E9s:"On","Sous la trappe":"Under the hatch",Vide:"Empty","Plateau r\xE9glable":"Adjustable tray","Plateau de sol":"Floor tray","Plateau interm\xE9diaire":"Middle shelf",Sans:"Off",Avec:"On",Contenu:"Contents","Poches de porte":"Door pockets","Sac pour animal":"Pet carrier",Caisse:"Crate",Crochets:"Hooks","Panier cargo":"Cargo bag","Panier tress\xE9":"Woven basket","Poign\xE9e passager":"Grab handle","Porte-bagages arri\xE8re":"Rear rack","Supports lat\xE9raux":"Side racks",Accessoire:"Accessory",Poncho:"Rain cover",Sacoches:"Panniers","Sac arri\xE8re":"Rear bag","Top case":"Top box"},Bt=s=>An==="en"?fb[s]??s:s;function Xc(s,e){return k((e?"Ouvrir la ":"Fermer la ")+s.toLowerCase(),(e?"Open ":"Close ")+Bt(s).toLowerCase())}var Zm={mirrors:"M6 5H3a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm12 0h3a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM6 10l3 5.5V19m9-9-3 5.5V19m-9 0h12",cockpit:"M2 9h4l3.2 6.4h5.6L18 9h4M4 9 2.8 6.5m17.2 2.5 1.2-2.5M10 5h4v6h-4zM8 19h8",meter:"M4.6 18a9 9 0 1 1 14.8 0Zm7.4-5 4-5M9 15h6M5.5 12h1m11 0h1M12 5.5v1",ride:"m2 18 7.3-12 4.1 6.7L16.3 8 22 18m-20 0h8m10 0h2M9.3 6l1-2m-3 17c10.2-.5 11.6-2.9 6.2-4.1-3-.7-1.6-1.6-.1-2.3",back:"M20 12H4M10 5.5 3.5 12l6.5 6.5",play:"M7 4.5 19.5 12 7 19.5Z",pause:"M7.8 5v14m8.4-14v14",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8.5a5 5 0 0 1 0 7M19 5.5a9.3 9.3 0 0 1 0 13",muted:"M3 9h4l5-4v14l-5-4H3Zm13.5.5 5 5m0-5-5 5",cinema:"M3 9h18v9.8a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 18.8ZM3 9l-.6-2.8a1.4 1.4 0 0 1 1.2-1.7l15-2.5a1.5 1.5 0 0 1 1.7 1.2l.6 2.6L3 9Zm3.1-5 3 3.9m3.3-4.8 3 3.7",orbit:"M15.2 12a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 1 1 6.4 0ZM17 6.7c3.4 1.1 5 2.6 5 5.3 0 3.7-5 6-10 6S2 15.7 2 12c0-3.1 3.3-5.3 9-5.8M8.2 3 11 6.2 8.2 9",profile:"M7 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM4.5 16 8 7l-.7-2H5m2.8 3h4.5l2.8 4h3.6l1-2m-11 0-1.2 3.2L9.2 16h6.3l-2-4",chase:"M5 5h14m-12 0 1 5 1.5 2h5l1.5-2 1-5M9 8h6M10 12v6a2 2 0 1 0 4 0v-6M6.5 14 4 20m13.5-6 2.5 6",zoom:"M16.5 10.1a6.4 6.4 0 1 1-12.8 0 6.4 6.4 0 1 1 12.8 0Zm-1.6 4.8 5.6 5.6M7.4 10.1h5.4M10.1 7.4v5.4",unzoom:"M16.5 10.1a6.4 6.4 0 1 1-12.8 0 6.4 6.4 0 1 1 12.8 0Zm-1.6 4.8 5.6 5.6M7.4 10.1h5.4",colors:"M4 3h7v14.5a3.5 3.5 0 0 1-7 0zM11 7l3.2-3.1 5 5L10 20M15.2 13h5.3v7.5h-13M7.5 17.5v-.1",open:"M3.3 7.8 12 12l8.7-4.2M12 12v9.2M4.6 12v5.6l7.4 3.6 7.4-3.6V12M12 4.3 4.6 7.8 1.8 5 9.2 1.6 12 4.3l2.8-2.7L22.2 5l-2.8 2.8L12 4.3ZM4.6 7.8l-2.8 3.1 7.2 3.5 3-2.4 3 2.4 7.2-3.5-2.8-3.1",gear:"M2.5 7h3m5.5 0h10.5M2.5 17H13m5.5 0h3M11 7a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 1 1 5.5 0ZM18.5 17a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 1 1 5.5 0Z",views:"M3 9V5.5A1.5 1.5 0 0 1 4.5 4H8m8 0h3.5A1.5 1.5 0 0 1 21 5.5V9m0 6v3.5a1.5 1.5 0 0 1-1.5 1.5H16m-8 0H4.5A1.5 1.5 0 0 1 3 18.5V15M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z",ar:"M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M12 5.7l5.5 3.1v6.4L12 18.3l-5.5-3.1V8.8L12 5.7Zm0 6.3 5.5-3.2M12 12 6.5 8.8M12 12v6.3",full:"M3.5 9V4.5a1 1 0 0 1 1-1H9m6 0h4.5a1 1 0 0 1 1 1V9m0 6v4.5a1 1 0 0 1-1 1H15m-6 0H4.5a1 1 0 0 1-1-1V15",shrink:"M9 3.5V8a1 1 0 0 1-1 1H3.5m17 0H16a1 1 0 0 1-1-1V3.5m0 17V16a1 1 0 0 1 1-1h4.5m-17 0H8a1 1 0 0 1 1 1v4.5",specs:"m3.05 14.7 11.6-11.6a1.4 1.4 0 0 1 2 0l4.25 4.25a1.4 1.4 0 0 1 0 2l-11.6 11.6a1.4 1.4 0 0 1-2 0L3.05 16.7a1.4 1.4 0 0 1 0-2Zm3.25-3.25 2.5 2.5m.55-5.55 1.55 1.55m1.5-4.6 2.5 2.5",reset:"M4.2 10A8.1 8.1 0 1 1 5.3 16M3.8 4.7V10h5.3",share:"M8.2 6.4 12 2.6l3.8 3.8M12 2.9v11.2M7.1 10H5.6c-1 0-1.7.7-1.7 1.7v7.4c0 1 .7 1.7 1.7 1.7h12.8c1 0 1.7-.7 1.7-1.7v-7.4c0-1-.7-1.7-1.7-1.7h-1.5",close:"m6 6 12 12M6 18 18 6",tick:"m4.5 12.4 4.8 5 10.2-11",down:"m6 9 6 6 6-6",left:"M4 5h12v14H4zm0 0 8.5 3v13L4 18.8M16 8c3.5 0 5 2.6 5 6m-2.5-2 2.5 2.5 2-2.5",right:"M5 4h13v13H5zm0 13 3 4h13l-3-4m3-10v6m-2-2 2 2 2-2",lid:"M3 12h18v7.5H3zM3 12l12-9 2 2-9 7m13-3V4m-2 2 2-2 2 2",both:"M9 12H2m3-3-3 3 3 3m10-3h7m-3-3 3 3-3 3M12 3.5v17",together:"M2 12h7m-3-3 3 3-3 3m16-3h-7m3-3-3 3 3 3M12 3.5v17",body:"M4 9.5 7.5 4H15l5.5 7.5-3 8.5H5L4 9.5ZM15 4l-3 7.5 6 7.2",seat:"M2.5 10.5c2-1.3 5.4 1.4 9.5.2 2.9-.9 6.9-2.2 9.5-1.1-.1 2-.7 3.3-2.6 4.2l-5.4 2.6H7L2.5 12Z",frame:"M2 9.7 6.8 4H13l4 5h5l-4.5 10H5zm3 1L8.3 7H12l3.4 4-2 5H6.7Z",inner:"M4 7.5 12 4l8 3.5V17l-8 3-8-3zM12 4v9l8 4m-8-4-8 4",logo:"M12 2.5 21 8v8l-9 5.5L3 16V8zm-4 12.8 3-7h2l3 7m-6.8-2.4h5.6",bands:"m7 4 3 16m4-16 3 16M6.5 10l5-.9.85 4-5 .95Zm7-.1 5-1 .9 4.2-5 1Z",loop:"M11 21 6 8a6 6 0 1 1 12 0l-5 13h-2Zm1-3L9 8a3 3 0 1 1 6 0l-3 10Z",wheel:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-5.3 0a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 1 1 7.4 0ZM6 9l2-3m8 12 2-3",cargo:"M3 8h18v12H3zm5 0V6a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2M7 8v12M17 8v12",rack:"M2 7h20M6 7l4 10h4l4-10M4 11h16",shield:"M4 6q8-5 16 0l-3 12q-5 2-10 0ZM10 7.5 8 10m6-3-5 6",tray:"M3 7h18l-2 10H5L3 7Zm6 0v5m6-5v5M4 12h16",base:"m2 12 10-5 10 5-10 5Zm1 3 9 4.5 9-4.5",bag:"M4.5 9h15l1 11h-17l1-11ZM8 10V7a4 4 0 1 1 8 0v3",light:"M14 5q-5 7 0 14c5 0 8-2 8-7s-3-7-8-7ZM2 9l6-2m-6 7 5.5-2M3 19l5.5-2",support:"M3.5 8 7 5h10l3.5 3-2 10h-13L3.5 8ZM9 5v13m6-13v13",handle:"M4 18V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v11h-3V8H7v10Z",none:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2.4-5.6L6.4 17.6",pet:"M8 11V8m4 0v3m4-3v3M6 5h11l4 7-3 7H6l-3-7Zm3 9v2m6-2v2",cargoPanel:"m4 9 4-5h7l5 8-3 8H5L4 9ZM4.5 13c6-1.7 9 4.7 14-.2M9 17h3",cutout:"M2.5 10.5c2-1.3 5.4 1.4 9.5.2 2.9-.9 6.9-2.2 9.5-1.1-.1 2-.7 3.3-2.6 4.2l-5.4 2.6H7L2.5 12ZM9 11v5m3-5v5m3-6v5",urban:"M3 15c2-5 10-7 15-2l3 3-3.5.2c-2.2-3.8-8.6-4-12-.2ZM16 4l-3.5 7M19 5l-4 7",cross:"m2 8 15 1.2L22 12l-12-.6ZM15 4l-2 4m-1 4-4 8M18 5l-2 4m-1 3-4 8",tread:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-5 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM7.5 4.4l1.5 2m4-3.3L12 6M18 5.5 16 7m5 3-2.8.8m2.5 5.2L18 15m-1 4.4-1.5-2m-4.3 3.5.8-2.7m-6 1 2-2M3 14l2.7-.8M4 8l2.4 1",tall:"M5 4q7-4 14 0l-3 16H8Zm6 2L8.5 9m6-3-5 6",short:"M4 11q8-4 16 0l-3 8H7Zm7 .8L9 14m6-2.8L11 16",adjust:"M3 7h18l-2 10H5L3 7Zm5 0v10m8-10v10m-5-5h2",pockets:"M3 5h8v13l-4 2-4-2Zm10 2h8v11l-4 2-4-2M3 10h8m2 2h8",carrier:"M3 20V9l3-4h12l3 4v11Zm4-1v-5a5 5 0 1 1 10 0v5M9 5V3h6v2",crate:"M3 7h18v13H3zm-1-3h20v3H2zM7 10v7m5-7v7m5-7v7",hooks:"M6 6h12M9 6v9a3 3 0 1 1-6 0v-1m18-8v9a3 3 0 1 1-6 0v-1",weave:"M3 9h18l-2.5 11h-13ZM8 9V7a4 4 0 1 1 8 0v2M3.5 13h17M5 16.5h14M9 9l1 11m5-11-1 11",rain:"M3 17q-2-5 4-9l2-4h5l2 5 4 2q2 2 1 6H3Zm0 3h18",cases:"M2 9h7v10H2zM15 9h7v10h-7ZM9 11V6h6v5M2 13h7m6 0h7",box:"M3 10q0-5 4-5h10q4 0 4 5l-1 8H4Zm0 1h18m-11 0v2h4v-2",image:"M3 5h18v14H3Zm0 11 5-5 4 4 3-3 6 6M16.5 8.5a.7.7 0 1 0 0 1.4.7.7 0 0 0 0-1.4Z",link:"m9 15 6-6M7.5 11 5 13.5A4 4 0 0 0 10.5 19l2.5-2.5m-2-9L13.5 5A4 4 0 0 1 19 10.5L16.5 13",download:"M12 3v11m-4-4 4 4 4-4M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",rotate:"M19 10V5l-3 3a7.5 7.5 0 1 0 2.8 8M19 10h-5",move:"M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3M2 12h20M5 9l-3 3 3 3m14-6 3 3-3 3",palette:"M12 3a9 9 0 1 0 0 18h1c2.8 0 3-2.8 2.1-4.2-.8-1.3.2-2.8 2-2.8H19q3 0 2-4.5A9.2 9.2 0 0 0 12 3ZM7 11v.6m3-4.3v.6m4-1v.6m3 2v.6"},pb={mid:"base",luggage:"cargo",ribbon:"bands",basketLogo:"logo",tint:"shield",shelf:"base",floor:"base",grab:"handle",racks:"support"};function tt(s,e=""){return`<svg class="glyph ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${Zm[pb[s]||s]||Zm.gear}"/></svg>`}var jm={panel:["body","cargoPanel","pet","frame"],saddle:["seat","cutout"],fork:["urban","cross"],tyres:["wheel","tread"],shield:["none","short","tall"],top:["none","tray","adjust"],cargo:["none","pockets","carrier","crate","hooks","bag","weave"],extra:["none","rain","cases","bag","box"]};var Td=s=>Bt(Bc[s])||"#"+s.toUpperCase(),Km=(s,e,t,n,i,r=t)=>`<button type="button" class="option" data-key="${s}" data-value="${e}" aria-pressed="${n}"
    aria-label="${t.toLowerCase().includes(r.toLowerCase())?t:r+" \xB7 "+t}"${r!==t?` data-tip="${t}"`:""}>${i}<span>${r}</span></button>`;function Jm(s,e){let t=Td(s);return`<button class="swatch" data-tone="${s}" aria-pressed="${s===e}"
    aria-label="${t}" data-tip="${t}"><i style="--tone:#${s}"></i></button>`}function Qm(s,e){let t=s[e],n=Bt(pi[e]),i=(e==="frame"?[16,17,18]:[2,3,7,9,6,12,11,10]).map(r=>lr[r][1]);return i.includes(t)||(i[i.length-1]=t),`<button class="finish-title" data-act="palette" aria-controls="drawer">
    <strong>${n}</strong><span>${Td(t)}</span>${tt("down")}
    </button><div class="palette" role="group" aria-label="${n}">
    ${i.map(r=>Jm(r,t)).join("")}
    <button class="swatch more" aria-label="${k("Toutes les teintes et les pi\xE8ces","All colours and parts")}" data-tip="${k("Nuancier","Colour palette")}" data-act="palette"><i></i></button>
    </div>`}function eg(s,e){let t=s[e],n={bands:k("Sangles","Straps"),ribbon:k("Sangle","Strap"),bag:k("Panier","Basket"),basketLogo:k("\xC9cusson","Badge"),base:k("Sol","Floor"),tray:k("Plateau","Tray")};return`<div class="zone-options" role="group" aria-label="${k("Pi\xE8ce \xE0 personnaliser","Part to customise")}">
    ${Rs(s).map(i=>Km("zone",i,Bt(pi[i]),i===e,`${tt(i)}<i style="--tone:#${s[i]}"></i>`,n[i])).join("")}
    </div><div class="palette-detail">
    <h3 class="subhead">${Bt(pi[e])}<span id="shade">${Td(t)}</span></h3>
    <div class="palette full" role="group" aria-label="${k("Nuancier","Palette")}">
    ${Nm(e).map(i=>Jm(lr[i][1],t)).join("")}</div>
    <div class="manual"><label class="free-color"><i></i>${k("Teinte libre","Custom colour")}<input type="color" value="#${t}" id="picker"></label>
    <input class="hex" id="hex" aria-label="${k("Code couleur hexad\xE9cimal","Hex colour code")}" maxlength="7" spellcheck="false" autocomplete="off" value="#${t}"></div></div>
    ${e==="body"&&s.panel===12?ig(s,"pattern"):""}`}function Ed(s){let e=s.left===100&&s.right===100&&s.lid===100;return tt(e?"together":"both")+`<span>${e?k("Tout fermer","Close all"):k("Tout ouvrir","Open all")}</span>`}function tg(s){let e=s.panel===12?["left","lid","right"]:["lid"],t={left:k("Gauche","Left"),lid:k("Trappe","Hatch"),right:k("Droite","Right")};return`<div class="switches">${e.map(n=>`<div class="joint">
    <button data-joint="${n}" aria-label="${Bt(Oi[n])}" aria-pressed="${s[n]>0}">
      ${tt(n)}${t[n]}</button><span class="percent" aria-hidden="true">${eo(s[n])}</span>
    <input type="range" id="r-${n}" aria-label="${Bt(Oi[n])} \xB7 ${k("Ouverture","Opening")}" min="0" max="100" step="1"
      value="${s[n]}" aria-valuetext="${eo(s[n])}" style="--value:${s[n]}%" data-range="${n}"></div>`).join("")}
      ${s.panel===12?`<button class="small-action" data-act="toggle-all">${Ed(s)}</button>`:`<button class="small-action" data-key="panel" data-value="12">${tt("body")}${k("Monter les portes","Fit doors")}</button>`}
    </div>`}function ng(s,e){let t=e?Es:{...is,cockpit:Es.cockpit},n=e?`<button data-act="all-views">${tt("back")}${k("Retour","Back")}</button>`:"";return`<div class="views ${e?"in-cockpit":"all-views"}">${n}${Object.entries(t).map(([i,[r]])=>{let o={"controls-left":"Gauche","controls-right":"Droite"}[i];return`<button aria-pressed="${s===i}" aria-label="${Bt(r)}" data-view="${i}"><canvas width="192" height="120" aria-hidden="true"></canvas>${Bt(o||r)}</button>`}).join("")}</div>`}function ig(s,e){if(e==="tint"&&!s.shield||e==="pattern"&&s.panel!==12||["floor","shelf","top"].includes(e)&&s.panel===21||e==="shelf"&&[32,35,36].includes(s.cargo)||e==="top"&&s.cargo===36)return"";let[t,n]=Oc[e];if(["tint","light","mirrors","floor","shelf","grab","rack","racks"].includes(e)){let l=e==="tint"?k("Verre fum\xE9","Smoked glass"):Bt(t);return`<button class="toggle" role="switch" aria-checked="${!!s[e]}" data-key="${e}" data-value="${s[e]?0:n[1][0]}">
      ${tt(e)}${l}<i></i></button>`}let i={0:e==="panel"?k("Ouvert","Open"):void 0,28:k("R\xE9glable","Adjustable"),31:k("Poches","Pockets"),32:k("Animal","Pet"),35:k("Panier","Basket"),36:k("Tress\xE9","Woven")},r=n.filter(([l])=>e!=="cargo"||yd(s,l)),o=r.length===4?4:r.length>2?3:2,a=e==="pattern"?k("Finition","Finish"):Bt(t);return`<div class="setting"><h3 class="subhead">${a}</h3><div class="options" style="--cols:${o};--tone:#${s.body}" role="group" aria-label="${a}">
    ${r.map(l=>{let[c,u]=l,h=e==="pattern"?`<i class="sample p${c}"></i>`:tt(jm[e][n.indexOf(l)]);return Km(e,c,Bt(u),s[e]===c,h,i[c])}).join("")}</div></div>`}function sg(s,e){return[["body",k("Carrosserie","Bodywork"),["panel","pattern","saddle"]],["wheel",k("Avant et roues","Front end and wheels"),["fork","tyres","shield","tint","mirrors","light"]],["inner",k("Coffre","Storage")+" \xB7 120 L",["top","floor","shelf","cargo"]],["bag",k("Bagagerie","Luggage"),["grab","rack","racks","extra"]]].map(([n,i,r],o)=>{let a="";return!o&&s.panel!==12&&(a=k("Les portes s\u2019ouvrent avec les panneaux standard.","Choose standard panels for opening doors.")),o===2&&s.panel===21&&(a=k("Les panneaux cargo remplacent les plateaux.","Cargo panels replace the trays.")),o===3&&s.extra>=39&&(a=k("Support inclus avec le bagage.","Mount included with luggage.")),`<details name="pieces" data-group="${o}" ${o===e?"open":""}><summary>${tt(n)}${i}${tt("down","chevron")}</summary>
      ${r.map(l=>ig(s,l)).join("")}${a?`<p class="muted">${a}</p>`:""}</details>`}).join("")}var rg=s=>Math.round(s*100)+" cm";function Rd(s){return s?[[k("Longueur","Length"),"x"],[k("Largeur","Width"),"z"],[k("Hauteur","Height"),"y"]].map(([e,t])=>`<div><dt>${e}</dt><dd>${Math.round(100*(s.max[t]-s.min[t]))} <small>cm</small></dd></div>`).join(""):""}var vt=(s,e)=>`<dt>${s}</dt><dd>${e}</dd>`;function og(s){let e=t=>`<summary>${t}${tt("down","chevron")}</summary>`;return`<section class="measurements">
    <h3 class="subhead">${k("Votre configuration","Your build")}</h3>
    <dl id="measurements">${Rd(s)}</dl>
    <p class="muted">${k("Encombrement estim\xE9 avec les accessoires et les portes dans leur position actuelle.","Estimated size with your accessories and current door positions.")}</p>
    </section>
    <details open>${e(k("Dimensions constructeur","Factory dimensions"))}<dl class="spec-list">
    ${vt(k("Longueur","Length"),"220 cm")+vt(k("Largeur","Width"),"72 cm")+vt(k("Hauteur hors r\xE9troviseurs","Height without mirrors"),"127 cm")+vt(k("Empattement","Wheelbase"),"152 cm")+vt(k("Hauteur de selle","Seat height"),cr(78.6)+" cm")+vt(k("Poids en ordre de marche","Kerb weight"),"\u2248 170 kg")}
    </dl></details>
    <details>${e(k("Coffre central","Central storage"))}<dl class="spec-list">
    ${vt(k("Volume","Capacity"),"120 L")+vt(Bt("Int\xE9rieur"),"58 \xD7 55 \xD7 55 cm")+vt(k("Charge utile","Payload"),"50 kg")+vt(k("Acc\xE8s","Access"),k("Deux c\xF4t\xE9s et dessus","Both sides and top"))}
    </dl></details>
    <details>${e(k("Motorisation et batterie","Motor and battery"))}<dl class="spec-list">
    ${vt(k("Cat\xE9gorie","Class"),"L3e-A1 \xB7 "+k("2 places","2 seats"))+vt(k("Puissance nominale","Rated power"),"7 kW")+vt(k("Puissance de pointe","Peak power"),"12 kW")+vt(k("Vitesse maximale","Top speed"),"100 km/h")+vt(k("Autonomie WMTC","WMTC range"),"140 km")+vt(k("Batteries","Batteries"),cr(9.2)+" kWh \xB7 96 V")+vt(k("Sous le plancher","Under the floor"),k("1 batterie fixe","1 fixed battery"))+vt(k("Sous la selle","Under the seat"),k("1 amovible","1 removable")+" \xB7 \u2248 16 kg")+vt(k("Charge domestique","Home charging"),"\u2248 6 h")+vt(k("Charge rapide, 5 \xE0 95 %","Fast charge, 5 to 95%"),"\u2248 2 h 30")}
    </dl></details>
    <details>${e(k("Ch\xE2ssis et \xE9quipement","Frame and equipment"))}<dl class="spec-list">
    ${vt(Bt("Ch\xE2ssis"),k("Aluminium moul\xE9","Cast aluminium"))+vt(k("Pneu avant","Front tyre"),"110/70-17")+vt(k("Pneu arri\xE8re","Rear tyre"),"140/80-15")+vt(k("Freins","Brakes"),k("Un disque par roue","One disc per wheel"))+vt(k("\xC9clairage","Lights"),"LED")+vt(k("Prix de d\xE9part annonc\xE9","Announced starting price"),k("8 500 \u20AC TTC","\u20AC8,500 incl. VAT"))}
    </dl></details>
    <p class="muted sources">${k("\xC9tude ind\xE9pendante \xE0 partir du mod\xE8le 3D et des donn\xE9es d\u2019ANY Mobility, d\xE9cembre 2026. Le mod\xE8le de s\xE9rie peut \xE9voluer.","Independent visualisation based on ANY Mobility\u2019s 3D model and specifications, December 2026. The production model may change.")}<br>
    <a target="_blank" rel="noopener noreferrer" href="${Fc(4)}">${k("Fiche d\u2019origine","Data sheet (FR)")} \u2197</a>
    <a target="_blank" rel="noopener noreferrer" href="https://www.rideany.com/${An}/configurator">${k("Configurateur ANY","ANY configurator")} \u2197</a></p>`}function ag(s,e,t){let{vehicle:n,current:i}=s,r=Math.cos(i.az),o=[];for(let a of e){let l=a.dataset.joint,c=a.dataset.act==="cockpit",u=c||n.joints.find(v=>v.key===l),h=c||l==="lid"||i.el<1.2&&(l==="left"?r>.3:r<-.3);if(!u||!h||!t||i[l]>.1||i.detail>.08){a.hidden=!0;continue}let d=c?new L(-.627,1.13,r>=0?.222:-.222):l==="lid"?new L(-.406,.968,.107*r):new L(-.395,.65,l==="left"?.215:-.215);n.root.localToWorld(d);let{x:f,y:p}=s.project(d);if(p<70||f<10||f>s.w-10||p>s.h-132||c&&o.some(v=>Math.hypot(f-v.x,p-v.y)<(s.w<625?32:46))){a.hidden=!0;continue}a.hidden=!1,o.push({x:f,y:p}),a.style.transform=`translate3d(${(f-23).toFixed(2)}px,${(p-23).toFixed(2)}px,0)`,a.setAttribute("aria-label",c?k("Voir le guidon","View cockpit"):Xc(Oi[l],!0))}}function Cd({min:s,max:e},t){let n=Math.sin(t)>0?1:-1,i=Math.cos(t)>0?1:-1,r=n>0?e.x:s.x,o=i>0?e.z:s.z,a=n>0?s.x:e.x,l=i>0?s.z:e.z;return[[new L(s.x,0,o+.11*i),new L(e.x,0,o+.11*i),e.x-s.x],[new L(r+.095*n,0,s.z),new L(r+.095*n,0,e.z),e.z-s.z],[new L(a-.09*n,0,o+.07*i),new L(a-.09*n,e.y,o+.07*i),e.y]]}function lg(s){return s.bounds?Cd(s.bounds,s.current.az).map(([e,t,n])=>{let i=s.project(e),r=s.project(t),o=r.x-i.x,a=r.y-i.y,l=Math.hypot(o,a);if(l<64)return"";let c=Math.atan2(a,o)*180/Math.PI,u=Math.abs(c)>90?180:0,h=l*.5;return`<g transform="translate(${i.x} ${i.y}) rotate(${c})">
      <path d="M0 -4v8M0 0H${h-27} M${h+27} 0H${l}m0 -4v8"/>
      <text transform="translate(${h} 4) rotate(${u} 0 -4)">${rg(n)}</text></g>`}).join(""):""}function xa(s,e,t){let{renderer:n,scene:i}=s;if(s.immersive)return;let r=e.getContext("2d"),o=Math.min(1,n.domElement.width/e.width,n.domElement.height/e.height),a=Math.floor(e.width*o),l=Math.floor(e.height*o),c=new ut(22,a/l,.05,30),u=t==="current"?zc(s.config):null,h=dn(t)?ma(t,s.config):null,[d,f]=h?[h.az,h.el]:u?kc[u]:(is[t]||is.main).slice(1),p=d*Math.PI/180,v=f*Math.PI/180,g=h?new L(h.fx,h.fy,h.fz):new L(-.04,t==="top"?.5:.615,0);c.position.set(Math.sin(p)*Math.cos(v),Math.sin(v),Math.cos(p)*Math.cos(v)).multiplyScalar(h?h.span*1.74:t==="top"?3.74:u?4.65:s.config.shield===9?4.3:4.14).add(g),c.lookAt(g);let x=n.getPixelRatio(),_=s.ground.plane.material.uniforms.strength,M=_.value;_.value=0,t==="current"?s.vehicle.pose(s.config):h&&s.vehicle.pose(h),n.setViewport(0,0,a/x,l/x),n.setScissor(0,0,a/x,l/x),n.setScissorTest(!0),n.render(i,c),(t==="current"||h)&&s.vehicle.pose(s.current),_.value=M,r.clearRect(0,0,e.width,e.height),r.drawImage(n.domElement,0,n.domElement.height-l,a,l,0,0,e.width,e.height),n.setScissorTest(!1),n.setViewport(0,0,s.w,s.h)}var qc=class{constructor(){this.reflection=new yt(1,1,{generateMipmaps:!0,minFilter:Mt}),this.mirror=new ut,this.mirror.layers.set(10),this.mirror.matrixAutoUpdate=this.mirror.matrixWorldAutoUpdate=!1,this.flip=new _e().makeScale(1,-1,1),this.albedo=new it({uniforms:{tone:{value:new Te}},side:ft,vertexShader:`
        varying float rise;
        void main(){
          rise=(modelMatrix*vec4(position,1.)).y;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform vec3 tone;
        varying float rise;
        void main(){
          float nearFloor=exp(-max(0.,rise)*4.6);
          gl_FragColor=vec4((.045+sqrt(tone)*.74)*nearFloor,nearFloor);
        }`}),this.albedo.onBeforeRender=(e,t,n,i,r)=>{this.albedo.uniforms.tone.value.copy(r.material.color),this.albedo.uniformsNeedUpdate=!0},this.capture=new yt(512,384,{generateMipmaps:!0,minFilter:Mt}),this.map=new yt(512,384,{depthBuffer:!1}),this.camera=new hi(-2,2,1.5,-1.5,.01,2.1),this.camera.layers.set(10),this.measure=new it({side:ft,vertexShader:`
        varying float height;
        void main(){
          vec4 pos=modelViewMatrix*vec4(position,1.);
          height=-pos.z-.025;
          gl_Position=projectionMatrix*pos;
        }`,fragmentShader:`
        varying float height;
        void main(){
          gl_FragColor=1.-smoothstep(vec4(.001,.036,.16,.53),vec4(.023,.16,.45,1.7),vec4(height));
        }`}),this.filter=new wi,this.direction=new se(1,-1),this.filter.add(new Ye(new Ei(2,2),new it({uniforms:{mask:{value:this.capture.texture},direction:{value:this.direction}},depthWrite:!1,depthTest:!1,vertexShader:`
        varying vec2 coord;
        void main() {
          coord=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:`
        varying vec2 coord;
        uniform sampler2D mask;
        uniform vec2 direction;
        vec4 blur(vec2 offset, float radius, float level) {
          vec4 sum=vec4(0.);
          for (int i=-1; i<=1; i++) {
            for (int j=-1; j<=1; j++) {
              vec2 delta=(vec2(i,j)*radius-offset)/vec2(4.,3.);
              float weight=(i==0?.5:.25)*(j==0?.5:.25);
              sum+=weight*textureLod(mask,coord+delta,level);
            }
          }
          return sum;
        }
        void main() {
          float contact=blur(direction*vec2(.003,.002),.016,1.2).r;
          float close=blur(direction*vec2(.018,.015),.061,3.05).g;
          float lower=blur(direction*vec2(.04,.048),.137,4.1).b;
          float upper=blur(direction*vec2(.105,.134),.275,5.25).a;
          float shadow=1.-(1.-contact*.99)*(1.-close*.90)*(1.-lower*.55)*(1.-upper*.42);
          gl_FragColor=vec4(0.,0.,0.,shadow);
        }`}))),this.filter.children[0].frustumCulled=!1,this.filter.children[0].layers.set(10),this.plane=new Ye(new Ei(4,3),new it({uniforms:{shade:{value:this.map.texture},gloss:{value:this.reflection.texture},size:{value:new se},strength:{value:0},softness:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 coord;
        uniform sampler2D shade;
        uniform sampler2D gloss;
        uniform vec2 size;
        uniform float strength;
        uniform float softness;
        void main(){
          float alpha=texture2D(shade,coord).a;
          vec3 color=vec3(.074,.071,.085)*alpha;
          if(strength>0.){
            vec2 uv=gl_FragCoord.xy/size;
            vec2 edge=smoothstep(vec2(.0),vec2(.105),min(coord,1.-coord));
            vec4 r=textureLod(gloss,uv,softness)*.34+textureLod(gloss,uv,softness+1.6)*.66;
            float gain=strength*edge.x*edge.y*(1.-alpha);
            color+=r.rgb*gain;
            alpha+=r.a*gain;
          }
          gl_FragColor=vec4(color/max(alpha,.0001),alpha);
        }`})),this.plane.rotation.x=-Math.PI*.5,this.plane.renderOrder=-10}reflect(e,t,n,i){let r=this.plane.material.uniforms,o=Math.abs(n.matrixWorld.elements[9]);if(r.strength.value=i?.27*(1-o)**2:0,r.strength.value<.004){r.strength.value=0;return}let{width:a,height:l}=e.domElement,c=Math.min(.38,510/Math.max(a,l)),u=this.reflection;u.setSize(Math.ceil(a*c),Math.ceil(l*c)),r.size.value.set(a,l);let h=this.mirror;h.matrixWorld.multiplyMatrices(this.flip,n.matrixWorld),h.matrixWorldInverse.copy(h.matrixWorld).invert(),h.projectionMatrix.copy(n.projectionMatrix);let d=u.height*.5*h.projectionMatrix.elements[5]/n.position.length();r.softness.value=Math.max(.5,Math.log2(.031*d));let f=e.getRenderTarget(),p=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1,e.setRenderTarget(u),t.overrideMaterial=this.albedo,e.render(t,h),t.overrideMaterial=null,e.setRenderTarget(f),e.shadowMap.needsUpdate=p}refresh(e,t,n){let{camera:i}=this,r=e.getRenderTarget(),o=e.xr.enabled;n.updateWorldMatrix(!0,!1),i.position.set(0,-.025,0).applyMatrix4(n.matrixWorld),i.up.set(0,0,1).transformDirection(n.matrixWorld),i.lookAt(new L().setFromMatrixPosition(n.matrixWorld)),e.xr.enabled=!1,e.shadowMap.needsUpdate=!1,e.setRenderTarget(this.capture),t.overrideMaterial=this.measure,e.render(t,i),t.overrideMaterial=null,e.setRenderTarget(this.map),e.render(this.filter,i),e.setRenderTarget(r),e.shadowMap.needsUpdate=!0,e.xr.enabled=o}};var mb=new hi(-1,1,1,-1,0,1),Pd=class extends qe{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},gb=new Pd,to=class{constructor(e){this._mesh=new Ye(gb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Id=10,xb=`
  varying float vCavity;
  uniform bool useProximity;
  uniform sampler2D closeDepth;
  uniform mat4 unproject;
  uniform vec2 projectionScale;
  uniform vec2 inverseSize;
  float nearby(vec3 position, vec3 norm) {
    vec2 center=gl_FragCoord.xy * inverseSize;
    vec2 meters=projectionScale / position.z;
    float noise=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    float angle=6.28318 * noise;
    vec2 direction=vec2(cos(angle), sin(angle));
    float total=0.;
    const mat2 stepAngle=mat2(-.737369, .67549, -.67549, -.737369);
    for (int i=0; i<18; i++) {
      float t=(float(i)+.5+.43*noise)/18.;
      vec2 uv=center + direction * meters * (.004+.126*t*t);
      direction=stepAngle*direction;
      float z=texture2D(closeDepth,uv).r;
      vec4 view=unproject * vec4(uv*2.-1., z*2.-1., 1.);
      vec3 delta=view.xyz / view.w + position;
      float len=max(.0001,length(delta));
      total+=max(0.,(dot(norm,delta)-.00075)/len-.06) * (1.-smoothstep(.012,.148,len));
    }
    return max(.32,1.-total*(1.55/18.));
  }
`,Yc=class{constructor(){this.depth=new it({side:ft,uniforms:{led:{value:new Te}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 led;void main(){gl_FragColor=vec4(led,1.);}"}),this.depth.onBeforeRender=(e,t,n,i,r)=>{let o=r.material;this.depth.uniforms.led.value.copy(o.emissive).multiplyScalar(Math.min(1,o.emissiveIntensity)),this.depth.uniformsNeedUpdate=!0},this.target=new yt(1,1,{depthTexture:new In(1,1),generateMipmaps:!0,minFilter:Mt}),this.glow=new to(new it({uniforms:{lamps:{value:this.target.texture},radius:{value:1}},blending:ea,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 coord;
        uniform sampler2D lamps;
        uniform float radius;
        vec3 halo(float level) {
          vec2 offset=vec2(.55*exp2(level))/vec2(textureSize(lamps,0));
          return .25*(textureLod(lamps,coord+offset,level).rgb+
                      textureLod(lamps,coord-offset,level).rgb+
                      textureLod(lamps,coord+vec2(offset.x,-offset.y),level).rgb+
                      textureLod(lamps,coord+vec2(-offset.x,offset.y),level).rgb);
        }
        void main(){
          vec3 scatter=.115*halo(radius)+.126*halo(radius+1.6)+.108*halo(radius+3.);
          gl_FragColor=vec4(scatter,0.);
        }`})),this.uniforms={useProximity:{value:!1},closeDepth:{value:this.target.depthTexture},unproject:{value:new _e},projectionScale:{value:new se},inverseSize:{value:new se}},this.installed=new WeakSet}setup(e){this.lit=!1,e.traverse(t=>{if(!t.isMesh)return;let n=t.material;if(n.emissiveIntensity>0&&n.emissive.getHex()!==0&&(this.lit=!0),n.transparent){t.layers.disable(Id);return}if(t.layers.enable(Id),this.installed.has(n))return;this.installed.add(n);let i=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-proximity",n.onBeforeCompile=(o,a)=>{i.call(n,o,a),Object.assign(o.uniforms,this.uniforms),o.vertexShader=`attribute float cavity; varying float vCavity;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCavity=cavity/63.;`),o.fragmentShader=xb+o.fragmentShader.replace("#include <aomap_fragment>",`
          #include <aomap_fragment>
          float closedIn=clamp(vCavity,0.,1.);
          float access=1.-.84*closedIn;
          reflectedLight.indirectDiffuse*=access;
          reflectedLight.indirectSpecular*=access;
          reflectedLight.directDiffuse*=1.-.46*closedIn;
          reflectedLight.directSpecular*=1.-.21*closedIn;
        `).replace("#include <opaque_fragment>",`
          if (useProximity) outgoingLight *= mix(1.,nearby(vViewPosition, normal),.83);
          #include <opaque_fragment>
        `)},n.needsUpdate=!0})}draw(e,t,n){let{target:i,uniforms:r}=this,{width:o,height:a}=e.domElement,l=Math.min(1,Math.sqrt(23e5/(o*a)));i.setSize(Math.ceil(o*l),Math.ceil(a*l)),i.texture.generateMipmaps=this.lit;let c=n.layers.mask,u=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1,n.layers.set(Id),t.overrideMaterial=this.depth,e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),t.overrideMaterial=null,n.layers.mask=c,e.shadowMap.needsUpdate=u,r.unproject.value.copy(n.projectionMatrixInverse);let h=n.projectionMatrix.elements;if(r.projectionScale.value.set(.5*h[0],.5*h[5]),r.inverseSize.value.set(1/o,1/a),r.useProximity.value=!0,e.render(t,n),r.useProximity.value=!1,this.lit){let d=e.autoClear;e.autoClear=!1,this.glow.material.uniforms.radius.value=Math.max(.7,Math.log2(Math.min(i.width,i.height)*.0034)),this.glow.render(e),e.autoClear=d}}};async function $c(s=new URL("./studio.bin?v=52ab142db2bc",import.meta.url)){let e=await fetch(s);if(!e.ok)throw new Error("Lighting probe unavailable");let t=e.body.pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(t).arrayBuffer()),i=512*256;if(n.length!==i*1.125)throw new Error("Invalid lighting probe");let r=new Uint16Array(i*4),o=Qs.toHalfFloat,a=Float32Array.from({length:256},(c,u)=>Math.pow(2,u/16-10));for(let c=0;c<i;c++){let u=i+2*((c>>11)*128+(c%512>>2)),h=n[u]/128,d=n[u+1]/128,f=(1-.2126*h-.0722*d)/.7152,p=a[n[c]];r[c*4]=o(p*h),r[c*4+1]=o(p*f),r[c*4+2]=o(p*d),r[c*4+3]=15360}let l=new ln(r,512,256,un,Ot);return l.flipY=!0,l.wrapS=Nt,l.minFilter=l.magFilter=lt,l.needsUpdate=!0,l}var{min:Ld,max:io,sin:cg,PI:ug,sqrt:vb}=Math,no=(s,e,t)=>Ld(t,io(e,s)),hg=(s,e,t)=>.2126*s+.7152*e+.0722*t,Zc=Float32Array.from({length:256},(s,e)=>e<=10?e/3294.6:((e/255+.055)/1.055)**2.4);function _b(s,e,t){let n=new Float32Array(e*t*3),i=[0,0,0],r=[0,0,0],o=0,a=0,l=0,c=0,u=0;for(let b=0;b<e*t;b++){let m=Zc[s[4*b]],y=Zc[s[4*b+1]],A=Zc[s[4*b+2]],w=hg(m,y,A),C=(Math.floor(b/e)+.5)/t,I=w**3*(1-.83*C*C),D=1+9*w**6;c+=w,u+=w*D,a+=I*(2*(b%e+.5)/e-1),l+=I*(1-C),o+=I;for(let U=0;U<3;U++){let B=Zc[s[4*b+U]];n[3*b+U]=B*D,i[U]+=B,r[U]+=B*I}}let h=c/(e*t),d=u/(e*t),f=(b,m)=>{let y=hg(...b);return b.map(A=>1+m*no((A-y)/io(y,1e-6),-.65,.65))},p=f(i,.52),v=f(r,.69),g=a/io(o,1e-5),x=l/io(o,1e-5),_=256,M=128,S=new Uint16Array(_*M*4);for(let b=0;b<M;b++){let m=ug*((b+.5)/M-.5),y=no(Math.floor(t*(.5+.58*cg(m))),0,t-1);for(let A=0;A<_;A++){let w=2*ug*((A+.5)/_-.5),C=no(Math.floor(e*(.5+.5*cg(w))),0,e-1),I=.35+.6*io(0,Math.cos(w)),D=4*(b*_+A);for(let U=0;U<3;U++){let B=n[3*(y*e+C)+U]/io(.045,d),V=I*B+(1-I)*p[U];S[D+U]=Qs.toHalfFloat(no(V,.01,64))}S[D+3]=15360}}let T=new ln(S,_,M,un,Ot);return T.flipY=!0,T.wrapS=Nt,T.minFilter=T.magFilter=lt,T.needsUpdate=!0,{probe:T,keyColor:new Te(...v),rimColor:new Te(...p),keyPosition:new L(6*g-.45,2.4+x*2.7,1.35),rimPosition:new L(-3.9*g+.4,2.75,-3.6),exposure:no(.405+1.12*vb(h),.36,1.18),direct:no(.54+Math.abs(g)*1.12+.09*d,.5,1.52)}}function dg(s,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=t.width=112,r=t.height=72,o=s.naturalWidth,a=s.naturalHeight,l=Ld(o,a*e),c=Ld(a,o/e);n.drawImage(s,(o-l)/2,(a-c)/2,l,c,0,0,i,r);let u=n.getImageData(0,0,i,r).data;return t.width=t.height=1,_b(u,i,r)}var{clamp:Zn,degToRad:mi}=As,Dd=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s)),yb=matchMedia("(prefers-reduced-motion: reduce)"),fg=new L(0,1,0);function pg(s,e,t=!1){let n=new wi,i=new Ye(new Xn(10,10,10),new it({side:Ft,depthTest:!1,depthWrite:!1,uniforms:{panorama:{value:e},captured:{value:!!e},room:{value:t}},vertexShader:`varying vec3 v;
    void main() {
      v = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,fragmentShader:`varying vec3 v;
    uniform sampler2D panorama;
    uniform bool captured;
    uniform bool room;
    float box(vec2 uv, vec2 extent, float edge) {
      vec2 d = abs(uv) - extent;
      return 1. - smoothstep(-edge, edge, max(d.x,d.y));
    }
    void main() {
      vec3 p = normalize(v);
      vec3 light = mix(vec3(.065,.067,.08), vec3(.44,.48,.54), smoothstep(.08,.98,p.y));
      light += vec3(.32,.31,.3) * smoothstep(.08, .73, -p.y);
      if (p.y > 0.) {
        vec2 uv = p.xz / p.y;
        light += vec3(3.9,3.98,4.) * box(uv-vec2(-.35,.2), vec2(1.28,.44), .22);
        light += vec3(6.,6.2,6.6) * box(uv-vec2(.1,-1.05), vec2(1.7,.1), .07);
      }
      if (p.z > 0.) {
        vec2 uv = p.xy / p.z;
        light += vec3(2.6,2.52,2.4) * box(uv-vec2(-.8,.72),vec2(.75,.33),.17);
        light += vec3(1.,1.04,1.08) * box(uv-vec2(.65,.35),vec2(.24,.62),.09);
        light += vec3(.28) * box(uv-vec2(-.1,-.38),vec2(1.9,.12),.065);
      } else {
        vec2 uv = p.xy / -p.z;
        light += vec3(3.,3.2,3.4) * box(uv-vec2(-.1,.4),vec2(1.2,.36),.2);
        light += vec3(1.8) * box(uv-vec2(-.35,-.3),vec2(.2,.48),.1);
      }
      vec2 uv = p.zy / max(.001,abs(p.x));
      light += vec3(3.5,3.46,3.42) * box(uv-vec2(.08,.37),vec2(.11,.77),.08);
      light += vec3(.9) * box(uv-vec2(-.43,.04),vec2(.2,.38),.09);
      if (captured) {
        vec2 st=vec2(atan(p.z,p.x)*.15915494+.33333, asin(clamp(p.y,-1.,1.))*.31830989+.5);
        if(room) st.x=atan(p.x,-p.z)*.15915494+.5;
        vec3 radiance = texture2D(panorama,st).rgb;
        light = mix(light,radiance,room?.85:.59);
      }
      gl_FragColor = vec4(light,1.);
    }`}));n.add(i);let r=new Ui(s),o=r.fromScene(n,t?.029:.006,.1,25,{size:t?128:256});return e?.dispose(),i.geometry.dispose(),i.material.dispose(),r.dispose(),o}var jc=class{constructor(e,t){this.canvas=e,this.aperture=t;let n=this.renderer=new Cc({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=ta,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=er,n.shadowMap.autoUpdate=!1;let i=this.scene=new wi;(this.camera=new ut(25,1,.04,100)).position.set(-2,1.3,4),this.ray=new Qo,this.vehicle=new Wc,this.occlusion=new Yc,this.anchor=new Tt,this.ground=new qc,this.anchor.add(this.vehicle.root,this.ground.plane),i.add(this.anchor),this.lighting=$c().catch(()=>null).then(l=>{this.studioHDR=pg(n,l),i.environment=this.studioHDR.texture}),i.environmentIntensity=.83;let o=new di(16775663,1.22);o.position.set(-3.3,4.5,2.5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=8,o.shadow.bias=-32e-5,o.shadow.normalBias=.002,o.shadow.intensity=.7,Object.assign(o.shadow.camera,{left:-1.55,right:1.55,top:1.55,bottom:-1.55,near:.2,far:11}),o.target.position.y=.6,this.anchor.add(o,o.target);let a=new di(15003647,1.4);a.position.set(1.2,2.4,-3.5),this.anchor.add(a),this.key=o,this.rim=a,this.target={az:mi(is.main[1]),el:mi(is.main[2]),zoom:1,px:0,py:0,left:0,right:0,lid:0,detail:0,fx:0,fy:0,fz:0,span:1},this.current={...this.target},this.pointer=new Map,this.frame=0,this.request=this.request.bind(this),this.render=this.render.bind(this),this.sizeObserver=new ResizeObserver(this.request),this.sizeObserver.observe(e),this.sizeObserver.observe(t),this.attach()}setPhoto(e){let{scene:t,renderer:n,key:i,rim:r}=this;if(this.room?.map.dispose(),this.room=null,this.photo=!!e,t.environmentRotation.y=0,e)try{let o=dg(e,this.w/this.h);o.map=pg(n,o.probe,!0),t.environment=o.map.texture,i.color.copy(o.keyColor),i.intensity=o.direct,r.color.copy(o.rimColor),r.intensity=.85,n.toneMappingExposure=o.exposure,this.room=o}catch{t.environment=this.studioHDR.texture}else t.environment=this.studioHDR.texture,i.color.set(16775663),i.intensity=1.22,i.position.set(-3.3,4.5,2.5),r.color.set(15003647),r.intensity=1.4,r.position.set(1.2,2.4,-3.5),n.toneMappingExposure=1.08,this.ground.direction.set(1,-1);n.shadowMap.needsUpdate=!0,this.request()}async setConfig(e,t=!1){let[n]=await Promise.all([this.vehicle.configure(e),this.lighting]);if(!n)return!1;this.occlusion.setup(this.vehicle.root),this.config=e;let i=this.detailKey?ma(this.detailKey,e):e;for(let r of["left","right","lid"])this.target[r]=i[r],t&&(this.current[r]=i[r]);return this.vehicle.pose(this.current),this.renderer.shadowMap.needsUpdate=!0,this.measurePending=!0,this.request(),!0}inspect(e,t,n=!1){if(!(this.photo||this.immersive||e===this.detailKey&&!dn(e))){if(e){let{az:i,el:r,...o}=ma(e,t);if(!this.detailKey){this.returnView={...this.target};for(let a of["fx","fy","fz","span"])this.current[a]=o[a]}Object.assign(this.target,o,{detail:1,az:this.current.az+Dd(this.current.az,mi(i)),el:mi(r),px:0,py:0,zoom:1})}else if(this.returnView){let{az:i,el:r,px:o,py:a,zoom:l}=this.returnView;Object.assign(this.target,{detail:0,az:this.current.az+Dd(this.current.az,i),el:r,px:o,py:a,zoom:l,left:t.left,right:t.right,lid:t.lid}),this.returnView=null}this.detailKey=e,n&&(Object.assign(this.current,this.target),this.vehicle.pose(this.current),this.renderer.shadowMap.needsUpdate=!0),this.measurePending=!0,this.request()}}view(e,t=!1){let[,n,i]=is[e],r={az:this.current.az+Dd(this.current.az,mi(n)),el:mi(i),zoom:1,px:0,py:0};this.photo&&Object.assign(r,{px:this.target.px,py:this.target.py,zoom:this.target.zoom}),Object.assign(this.target,r),t&&Object.assign(this.current,r),this.request()}request(){!this.frame&&!this.immersive&&(this.frame=requestAnimationFrame(this.render))}tick(e){let t=!this.immersive&&!this.photo;if(this.lastMode!==t||this.lastMaterials!==this.vehicle.mounted){this.lastMode=t,this.lastMaterials=this.vehicle.mounted;for(let o of this.vehicle.mounted)for(let a of o.materials)a.userData.panels&&(a.userData.panels.value=t)}let n=Zn((e-(this.timestamp??e-16))/1e3,.003,.05);this.timestamp=e;let i=!1,r=!1;for(let o of Object.keys(this.target)){let a=o==="left"||o==="right"||o==="lid",l=this.target[o]-this.current[o];l&&(a&&(r=!0),yb.matches||Math.abs(l)<(a?.05:13e-5)?this.current[o]=this.target[o]:a?this.current[o]+=Zn(l,-n*147,n*147):this.current[o]+=l*(1-Math.exp(-n*(this.pointer.size?33:11))),i=!0)}if(r&&(this.vehicle.pose(this.current),this.renderer.shadowMap.needsUpdate=!0),this.room&&this.room.yaw!==this.current.az){let o=this.room.yaw=this.current.az;this.scene.environmentRotation.y=o;let a=this.key.position.copy(this.room.keyPosition).applyAxisAngle(fg,o);this.rim.position.copy(this.room.rimPosition).applyAxisAngle(fg,o),this.ground.direction.set(-a.x/3,a.z/3),this.renderer.shadowMap.needsUpdate=!0}return this.measurePending&&!r&&this.config&&(this.bounds=this.vehicle.bounds(),this.onmeasure?.(this.bounds),this.measurePending=!1),this.renderer.shadowMap.needsUpdate&&this.anchor.visible&&this.ground.refresh(this.renderer,this.scene,this.anchor),i}fit(){let{canvas:e,camera:t,renderer:n,current:i}=this,r=e.clientWidth,o=e.clientHeight;if(r<1||o<1)return;(this.w!==r||this.h!==o||this.dpr!==devicePixelRatio)&&(this.w=r,this.h=o,this.dpr=devicePixelRatio,n.setDrawingBufferSize(r,o,Math.min(Math.max(1.45,devicePixelRatio),2.5,Math.sqrt(43e5/r/o))));let a=this.photo?e.getBoundingClientRect():this.aperture.getBoundingClientRect(),{lid:l,left:c,right:u,az:h,el:d,zoom:f}=i,p=this.config?.shield===9,v=Math.abs(Math.cos(h)),g=Math.sin(d),x=(p?1.58:1.36)+.11*(1-v)+.0013*l,_=2.24+Math.max(c,u)*.001,M=this.photo?Math.max(1.38/o,2.24/r):Math.max(x/Math.max(a.height,1),_/Math.max(a.width,1)),S=this.detailKey==="cockpit"?1.72:1.28,T=i.span/Math.max(1,Math.min(a.width*.9,a.height*S)),b=this.photo?0:i.detail,m=As.lerp(M,T,b)*o/(2*Math.tan(mi(t.fov*.5))),y=new L(-.045,(p?.71:.62)+35e-5*l,.0011*(c-u));b&&y.lerp(new L(i.fx,i.fy,i.fz),b),this.photo&&y.set(0,.63,0),t.position.set(Math.sin(h)*Math.cos(d),g,Math.cos(h)*Math.cos(d)).multiplyScalar(m).add(y),t.lookAt(y),t.aspect=r/o,t.zoom=1,t.clearViewOffset(),t.updateMatrixWorld();let A=a.left+a.width*.5+i.px*r,w=a.top+a.height*.5+i.py*o;if(this.photo)t.zoom=f*.72;else if(this.config){let C=this.projectedExtents(),I=C.maxX-C.minX,D=C.maxY-C.minY,U=this.measuring?18:r<700?11:9,B=this.measuring?1.28:Math.max(1.06,Math.min(1.56,1.04*o/r)),V=Zn(Math.min((a.width-2*U)/I,(a.height-2*U)/D),.12,B);t.zoom=f*As.lerp(V,1,b),A-=t.zoom*(C.maxX+C.minX)*(1-b)/2,w-=t.zoom*(C.maxY+C.minY)*(1-b)/2}t.setViewOffset(r,o,r*.5-A,o*.5-w,r,o),t.updateMatrixWorld()}projectedExtents(){let{w:e,h:t,camera:n}=this,i=new _e().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r=new _e,o=new L,a=1/0,l=1/0,c=-1/0,u=-1/0;function h(d,f){o.copy(d).applyMatrix4(f);let p=o.x*e*.5,v=-o.y*t*.5;a=Math.min(a,p),l=Math.min(l,v),c=Math.max(c,p),u=Math.max(u,v)}if(this.vehicle.root.traverseVisible(d=>{if(d.isMesh){r.multiplyMatrices(i,d.matrixWorld);for(let f of d.userData.sample)h(f,r)}}),this.measuring&&this.bounds)for(let[d,f]of Cd(this.bounds,this.current.az))h(d,i),h(f,i);return{minX:a,minY:l,maxX:c,maxY:u}}render(e=performance.now()){if(this.frame=0,this.immersive||this.deferStudio)return;if(this.ride){this.ride.render(e);return}let t=this.tick(e);this.fit(),this.ground.reflect(this.renderer,this.scene,this.camera,!this.photo),this.occlusion.draw(this.renderer,this.scene,this.camera),this.onframe?.(this.current,t),t&&this.request()}project(e){let t=e.clone().project(this.camera);return{x:(t.x+1)*this.w/2,y:(1-t.y)*this.h/2}}pick(e,t,n=this.camera){return this.ray.setFromCamera(new se(e/this.w*2-1,1-t/this.h*2),n),this.pickRay()}pickRay(){let e=this.ray.intersectObject(this.vehicle.root,!0);for(let{object:t,point:n}of e){if(!t.visible||t.material.name==="PLEXI_TRANSPARENT")continue;let{detail:i}=t.userData;if(!this.photo&&!this.immersive&&(!this.detailKey||dn(this.detailKey))){if(i==="Handlebar"||i==="Mirrors"||i==="Instrument"||t.name==="BaseFrame035"||t.name==="BaseFrame024"&&n.y>.92){if(!this.detailKey)return"cockpit";let o=Math.abs(n.z)<.13?"display":n.z>0?"controls-left":"controls-right";return o===this.detailKey?"cockpit":o}if(dn(this.detailKey))return null}if(this.detailKey)return t.material.userData.zone||null;for(let r=t;r;r=r.parent)if(r.userData.joint)return r.userData.joint;return t.material.userData.zone||null}return null}magnify(e,t=this.w/2,n=this.h/2){let i=this.target,r=Zn(i.zoom*e,this.photo?.15:.65,this.photo?3.5:3.25);if(this.photo||r>1){let o=1-r/i.zoom,a=this.photo?.68:Math.max(0,.42*(r-1));i.px=Zn(i.px+(t/this.w-.5-i.px)*o,-a,a),i.py=Zn(i.py+(n/this.h-.5-i.py)*o,-a,a)}else i.px=i.py=0;i.zoom=r,this.request()}attach(){let{canvas:e,pointer:t,target:n}=this,i=!1,r,o=0;e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("wheel",l=>{l.preventDefault(),this.magnify(Math.exp(-Zn(l.deltaY*(l.deltaMode?.035:.0015),-.38,.38)),l.clientX,l.clientY)},{passive:!1}),e.addEventListener("pointerdown",l=>{e.setPointerCapture(l.pointerId),t.set(l.pointerId,new se(l.clientX,l.clientY)),t.size===1?(i=!1,r=new se(l.clientX,l.clientY)):i=!0,e.dataset.cursor="grabbed",this.onhint?.(null)}),e.addEventListener("pointermove",l=>{if(!t.has(l.pointerId)){if(l.pointerType!=="mouse"||performance.now()-o<42)return;o=performance.now();let f=this.pick(l.clientX,l.clientY);e.dataset.cursor=f?"action":"",this.onhint?.(f,l.clientX,l.clientY);return}let c=new se(l.clientX,l.clientY);if(!i&&c.distanceTo(r)<5)return;i=!0;let u=t.get(l.pointerId),h=c.x-u.x,d=c.y-u.y;if(t.size>1){let f=[...t.values()].find(v=>v!==u),p=c.clone().lerp(f,.5);this.magnify(c.distanceTo(f)/Math.max(u.distanceTo(f),1),p.x,p.y),this.photo&&(n.az-=c.clone().sub(f).angle()-u.clone().sub(f).angle()),(this.photo||n.zoom>1)&&(n.px=Zn(n.px+h/this.w/2,-.68,.68),n.py=Zn(n.py+d/this.h/2,-.68,.68))}else if(this.photo!==!!(l.shiftKey||l.buttons===2))n.px=Zn(n.px+h/this.w,-.68,.68),n.py=Zn(n.py+d/this.h,-.68,.68);else{let f=4/Math.min(this.w,this.h)/Math.max(1,n.zoom*.72);n.az-=h*f,n.el=Zn(n.el+d*f*.7,mi(1.2),mi(89.9)),this.onorbit?.()}t.set(l.pointerId,c),this.request()});let a=l=>{if(t.delete(l.pointerId)){if(e.dataset.cursor="",!i&&l.type==="pointerup"&&l.button===0){let c=this.pick(l.clientX,l.clientY);c&&this.ontap?.(c)}t.size||this.request()}};for(let l of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(l,a);e.addEventListener("pointerleave",()=>this.onhint?.(null)),e.addEventListener("keydown",l=>{switch(l.key){case"ArrowLeft":n.az+=.19;break;case"ArrowRight":n.az-=.19;break;case"ArrowUp":n.el=Math.min(mi(89.9),n.el+.12);break;case"ArrowDown":n.el=Math.max(mi(1.2),n.el-.12);break;case"+":case"=":this.magnify(1.14);break;case"-":this.magnify(.88);break;case"Home":case"0":this.onhome?.(),l.preventDefault();return;default:return}this.onorbit?.(),this.request(),l.preventDefault()}),this.photo=!1}};var so=function(s,e){let i=s,r=va[e],o=null,a=0,l=null,c=[],u={},h=function(m,y){a=i*4+17,o=(function(A){let w=new Array(A);for(let C=0;C<A;C+=1){w[C]=new Array(A);for(let I=0;I<A;I+=1)w[C][I]=null}return w})(a),d(0,0),d(a-7,0),d(0,a-7),v(),p(),x(m,y),i>=7&&g(m),l==null&&(l=S(i,r,c)),_(l,y)},d=function(m,y){for(let A=-1;A<=7;A+=1)if(!(m+A<=-1||a<=m+A))for(let w=-1;w<=7;w+=1)y+w<=-1||a<=y+w||(0<=A&&A<=6&&(w==0||w==6)||0<=w&&w<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=w&&w<=4?o[m+A][y+w]=!0:o[m+A][y+w]=!1)},f=function(){let m=0,y=0;for(let A=0;A<8;A+=1){h(!0,A);let w=Ps.getLostPoint(u);(A==0||m>w)&&(m=w,y=A)}return y},p=function(){for(let m=8;m<a-8;m+=1)o[m][6]==null&&(o[m][6]=m%2==0);for(let m=8;m<a-8;m+=1)o[6][m]==null&&(o[6][m]=m%2==0)},v=function(){let m=Ps.getPatternPosition(i);for(let y=0;y<m.length;y+=1)for(let A=0;A<m.length;A+=1){let w=m[y],C=m[A];if(o[w][C]==null)for(let I=-2;I<=2;I+=1)for(let D=-2;D<=2;D+=1)I==-2||I==2||D==-2||D==2||I==0&&D==0?o[w+I][C+D]=!0:o[w+I][C+D]=!1}},g=function(m){let y=Ps.getBCHTypeNumber(i);for(let A=0;A<18;A+=1){let w=!m&&(y>>A&1)==1;o[Math.floor(A/3)][A%3+a-8-3]=w}for(let A=0;A<18;A+=1){let w=!m&&(y>>A&1)==1;o[A%3+a-8-3][Math.floor(A/3)]=w}},x=function(m,y){let A=r<<3|y,w=Ps.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let I=!m&&(w>>C&1)==1;C<6?o[C][8]=I:C<8?o[C+1][8]=I:o[a-15+C][8]=I}for(let C=0;C<15;C+=1){let I=!m&&(w>>C&1)==1;C<8?o[8][a-C-1]=I:C<9?o[8][15-C-1+1]=I:o[8][15-C-1]=I}o[a-8][8]=!m},_=function(m,y){let A=-1,w=a-1,C=7,I=0,D=Ps.getMaskFunction(y);for(let U=a-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let B=0;B<2;B+=1)if(o[w][U-B]==null){let V=!1;I<m.length&&(V=(m[I]>>>C&1)==1),D(w,U-B)&&(V=!V),o[w][U-B]=V,C-=1,C==-1&&(I+=1,C=7)}if(w+=A,w<0||a<=w){w-=A,A=-A;break}}},M=function(m,y){let A=0,w=0,C=0,I=new Array(y.length),D=new Array(y.length);for(let F=0;F<y.length;F+=1){let q=y[F].dataCount,X=y[F].totalCount-q;w=Math.max(w,q),C=Math.max(C,X),I[F]=new Array(q);for(let ke=0;ke<I[F].length;ke+=1)I[F][ke]=255&m.getBuffer()[ke+A];A+=q;let J=Ps.getErrorCorrectPolynomial(X),Me=_a(I[F],J.getLength()-1).mod(J);D[F]=new Array(J.getLength()-1);for(let ke=0;ke<D[F].length;ke+=1){let K=ke+Me.getLength()-D[F].length;D[F][ke]=K>=0?Me.getAt(K):0}}let U=0;for(let F=0;F<y.length;F+=1)U+=y[F].totalCount;let B=new Array(U),V=0;for(let F=0;F<w;F+=1)for(let q=0;q<y.length;q+=1)F<I[q].length&&(B[V]=I[q][F],V+=1);for(let F=0;F<C;F+=1)for(let q=0;q<y.length;q+=1)F<D[q].length&&(B[V]=D[q][F],V+=1);return B},S=function(m,y,A){let w=mg.getRSBlocks(m,y),C=gg();for(let D=0;D<A.length;D+=1){let U=A[D];C.put(U.getMode(),4),C.put(U.getLength(),Ps.getLengthInBits(U.getMode(),m)),U.write(C)}let I=0;for(let D=0;D<w.length;D+=1)I+=w[D].dataCount;if(C.getLengthInBits()>I*8)throw"code length overflow. ("+C.getLengthInBits()+">"+I*8+")";for(C.getLengthInBits()+4<=I*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=I*8||(C.put(236,8),C.getLengthInBits()>=I*8));)C.put(17,8);return M(C,w)};u.addData=function(m,y){y=y||"Byte";let A=null;switch(y){case"Numeric":A=Mb(m);break;case"Alphanumeric":A=bb(m);break;case"Byte":A=Sb(m);break;case"Kanji":A=wb(m);break;default:throw"mode:"+y}c.push(A),l=null},u.isDark=function(m,y){if(m<0||a<=m||y<0||a<=y)throw m+","+y;return o[m][y]},u.getModuleCount=function(){return a},u.make=function(){if(i<1){let m=1;for(;m<40;m++){let y=mg.getRSBlocks(m,r),A=gg();for(let C=0;C<c.length;C++){let I=c[C];A.put(I.getMode(),4),A.put(I.getLength(),Ps.getLengthInBits(I.getMode(),m)),I.write(A)}let w=0;for(let C=0;C<y.length;C++)w+=y[C].dataCount;if(A.getLengthInBits()<=w*8)break}i=m}h(!1,f())},u.createTableTag=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+y+"px;",A+='">',A+="<tbody>";for(let w=0;w<u.getModuleCount();w+=1){A+="<tr>";for(let C=0;C<u.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+m+"px;",A+=" height: "+m+"px;",A+=" background-color: ",A+=u.isDark(w,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},u.createSvgTag=function(m,y,A,w){let C={};typeof arguments[0]=="object"&&(C=arguments[0],m=C.cellSize,y=C.margin,A=C.alt,w=C.title),m=m||2,y=typeof y>"u"?m*4:y,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let I=u.getModuleCount()*m+y*2,D,U,B,V,F="",q;for(q="l"+m+",0 0,"+m+" -"+m+",0 0,-"+m+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=C.scalable?"":' width="'+I+'px" height="'+I+'px"',F+=' viewBox="0 0 '+I+" "+I+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=w.text||A.text?' role="img" aria-labelledby="'+T([w.id,A.id].join(" ").trim())+'"':"",F+=">",F+=w.text?'<title id="'+T(w.id)+'">'+T(w.text)+"</title>":"",F+=A.text?'<description id="'+T(A.id)+'">'+T(A.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',B=0;B<u.getModuleCount();B+=1)for(V=B*m+y,D=0;D<u.getModuleCount();D+=1)u.isDark(B,D)&&(U=D*m+y,F+="M"+U+","+V+q);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},u.createDataURL=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let A=u.getModuleCount()*m+y*2,w=y,C=A-y;return Rb(A,A,function(I,D){if(w<=I&&I<C&&w<=D&&D<C){let U=Math.floor((I-w)/m),B=Math.floor((D-w)/m);return u.isDark(B,U)?0:1}else return 1})},u.createImgTag=function(m,y,A){m=m||2,y=typeof y>"u"?m*4:y;let w=u.getModuleCount()*m+y*2,C="";return C+="<img",C+=' src="',C+=u.createDataURL(m,y),C+='"',C+=' width="',C+=w,C+='"',C+=' height="',C+=w,C+='"',A&&(C+=' alt="',C+=T(A),C+='"'),C+="/>",C};let T=function(m){let y="";for(let A=0;A<m.length;A+=1){let w=m.charAt(A);switch(w){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=w;break}}return y},b=function(m){m=typeof m>"u"?2:m;let A=u.getModuleCount()*1+m*2,w=m,C=A-m,I,D,U,B,V,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(I=0;I<A;I+=2){for(U=Math.floor((I-w)/1),B=Math.floor((I+1-w)/1),D=0;D<A;D+=1)V="\u2588",w<=D&&D<C&&w<=I&&I<C&&u.isDark(U,Math.floor((D-w)/1))&&(V=" "),w<=D&&D<C&&w<=I+1&&I+1<C&&u.isDark(B,Math.floor((D-w)/1))?V+=" ":V+="\u2588",X+=m<1&&I+1>=C?q[V]:F[V];X+=`
`}return A%2&&m>0?X.substring(0,X.length-A-1)+Array(A+1).join("\u2580"):X.substring(0,X.length-1)};return u.createASCII=function(m,y){if(m=m||1,m<2)return b(y);m-=1,y=typeof y>"u"?m*2:y;let A=u.getModuleCount()*m+y*2,w=y,C=A-y,I,D,U,B,V=Array(m+1).join("\u2588\u2588"),F=Array(m+1).join("  "),q="",X="";for(I=0;I<A;I+=1){for(U=Math.floor((I-w)/m),X="",D=0;D<A;D+=1)B=1,w<=D&&D<C&&w<=I&&I<C&&u.isDark(U,Math.floor((D-w)/m))&&(B=0),X+=B?V:F;for(U=0;U<m;U+=1)q+=X+`
`}return q.substring(0,q.length-1)},u.renderTo2dContext=function(m,y){y=y||2;let A=u.getModuleCount();for(let w=0;w<A;w++)for(let C=0;C<A;C++)m.fillStyle=u.isDark(w,C)?"black":"white",m.fillRect(C*y,w*y,y,y)},u};so.stringToBytes=function(s){let e=[];for(let t=0;t<s.length;t+=1){let n=s.charCodeAt(t);e.push(n&255)}return e};so.createStringToBytes=function(s,e){let t=(function(){let i=Tb(s),r=function(){let l=i.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=i.read();if(l==-1)break;let c=r(),u=r(),h=r(),d=String.fromCharCode(l<<8|c),f=u<<8|h;a[d]=f,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(i){let r=[];for(let o=0;o<i.length;o+=1){let a=i.charCodeAt(o);if(a<128)r.push(a);else{let l=t[i.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var fn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},va={L:1,M:0,Q:3,H:2},Cs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ps=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,i={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return i.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^n},i.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},i.getPatternPosition=function(o){return s[o-1]},i.getMaskFunction=function(o){switch(o){case Cs.PATTERN000:return function(a,l){return(a+l)%2==0};case Cs.PATTERN001:return function(a,l){return a%2==0};case Cs.PATTERN010:return function(a,l){return l%3==0};case Cs.PATTERN011:return function(a,l){return(a+l)%3==0};case Cs.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Cs.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Cs.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Cs.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},i.getErrorCorrectPolynomial=function(o){let a=_a([1],0);for(let l=0;l<o;l+=1)a=a.multiply(_a([1,Is.gexp(l)],0));return a},i.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case fn.MODE_NUMBER:return 10;case fn.MODE_ALPHA_NUM:return 9;case fn.MODE_8BIT_BYTE:return 8;case fn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case fn.MODE_NUMBER:return 12;case fn.MODE_ALPHA_NUM:return 11;case fn.MODE_8BIT_BYTE:return 16;case fn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case fn.MODE_NUMBER:return 14;case fn.MODE_ALPHA_NUM:return 13;case fn.MODE_8BIT_BYTE:return 16;case fn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},i.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let d=0;d<a;d+=1){let f=0,p=o.isDark(h,d);for(let v=-1;v<=1;v+=1)if(!(h+v<0||a<=h+v))for(let g=-1;g<=1;g+=1)d+g<0||a<=d+g||v==0&&g==0||p==o.isDark(h+v,d+g)&&(f+=1);f>5&&(l+=3+f-5)}for(let h=0;h<a-1;h+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(h,d)&&(f+=1),o.isDark(h+1,d)&&(f+=1),o.isDark(h,d+1)&&(f+=1),o.isDark(h+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let d=0;d<a-6;d+=1)o.isDark(h,d)&&!o.isDark(h,d+1)&&o.isDark(h,d+2)&&o.isDark(h,d+3)&&o.isDark(h,d+4)&&!o.isDark(h,d+5)&&o.isDark(h,d+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,h)&&!o.isDark(d+1,h)&&o.isDark(d+2,h)&&o.isDark(d+3,h)&&o.isDark(d+4,h)&&!o.isDark(d+5,h)&&o.isDark(d+6,h)&&(l+=40);let c=0;for(let h=0;h<a;h+=1)for(let d=0;d<a;d+=1)o.isDark(d,h)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},i})(),Is=(function(){let s=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)e[s[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},t})(),_a=function(s,e){if(typeof s.length>"u")throw s.length+"/"+e;let t=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+e);for(let o=0;o<s.length-i;o+=1)r[o]=s[o+i];return r})(),n={};return n.getAt=function(i){return t[i]},n.getLength=function(){return t.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<i.getLength();a+=1)r[o+a]^=Is.gexp(Is.glog(n.getAt(o))+Is.glog(i.getAt(a)));return _a(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=Is.glog(n.getAt(0))-Is.glog(i.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<i.getLength();a+=1)o[a]^=Is.gexp(Is.glog(i.getAt(a))+r);return _a(o,0).mod(i)},n},mg=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(i,r){let o={};return o.totalCount=i,o.dataCount=r,o},t={},n=function(i,r){switch(r){case va.L:return s[(i-1)*4+0];case va.M:return s[(i-1)*4+1];case va.Q:return s[(i-1)*4+2];case va.H:return s[(i-1)*4+3];default:return}};return t.getRSBlocks=function(i,r){let o=n(i,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],h=o[c*3+1],d=o[c*3+2];for(let f=0;f<u;f+=1)l.push(e(h,d))}return l},t})(),gg=function(){let s=[],e=0,t={};return t.getBuffer=function(){return s},t.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},t.put=function(n,i){for(let r=0;r<i;r+=1)t.putBit((n>>>i-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let i=Math.floor(e/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>e%8),e+=1},t},Mb=function(s){let e=fn.MODE_NUMBER,t=s,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(i(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(i(a.substring(l,l+1)),4):a.length-l==2&&o.put(i(a.substring(l,l+2)),7))};let i=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},bb=function(s){let e=fn.MODE_ALPHA_NUM,t=s,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(i(o.charAt(a))*45+i(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(i(o.charAt(a)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Sb=function(s){let e=fn.MODE_8BIT_BYTE,t=s,n=so.stringToBytes(s),i={};return i.getMode=function(){return e},i.getLength=function(r){return n.length},i.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},i},wb=function(s){let e=fn.MODE_KANJI,t=s,n=so.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(i.length/2)},r.write=function(o){let a=i,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},xg=function(){let s=[],e={};return e.writeByte=function(t){s.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,i){n=n||0,i=i||t.length;for(let r=0;r<i;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return s},e.toString=function(){let t="";t+="[";for(let n=0;n<s.length;n+=1)n>0&&(t+=","),t+=s[n];return t+="]",t},e},Ab=function(){let s=0,e=0,t=0,n="",i={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return i.writeByte=function(a){for(s=s<<8|a&255,e+=8,t+=1;e>=6;)r(s>>>e-6),e-=6},i.flush=function(){if(e>0&&(r(s<<6-e),s=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},i.toString=function(){return n},i},Tb=function(s){let e=s,t=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(t>=e.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=e.charAt(t);if(t+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),i+=6}let a=n>>>i-8&255;return i-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Eb=function(s,e){let t=s,n=e,i=new Array(s*e),r={};r.setPixel=function(c,u,h){i[u*t+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let u=2,h=a(u);c.writeByte(u);let d=0;for(;h.length-d>255;)c.writeByte(255),c.writeBytes(h,d,255),d+=255;c.writeByte(h.length-d),c.writeBytes(h,d,h.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,h=0,d=0,f={};return f.write=function(p,v){if(p>>>v)throw"length over";for(;h+v>=8;)u.writeByte(255&(p<<h|d)),v-=8-h,p>>>=8-h,d=0,h=0;d=p<<h|d,h=h+v},f.flush=function(){h>0&&u.writeByte(d)},f},a=function(c){let u=1<<c,h=(1<<c)+1,d=c+1,f=l();for(let _=0;_<u;_+=1)f.add(String.fromCharCode(_));f.add(String.fromCharCode(u)),f.add(String.fromCharCode(h));let p=xg(),v=o(p);v.write(u,d);let g=0,x=String.fromCharCode(i[g]);for(g+=1;g<i.length;){let _=String.fromCharCode(i[g]);g+=1,f.contains(x+_)?x=x+_:(v.write(f.indexOf(x),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(x+_)),x=_)}return v.write(f.indexOf(x),d),v.write(h,d),v.flush(),p.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(d){if(h.contains(d))throw"dup key:"+d;c[d]=u,u+=1},h.size=function(){return u},h.indexOf=function(d){return c[d]},h.contains=function(d){return typeof c[d]<"u"},h};return r},Rb=function(s,e,t){let n=Eb(s,e);for(let a=0;a<e;a+=1)for(let l=0;l<s;l+=1)n.setPixel(l,a,t(l,a));let i=xg();n.write(i);let r=Ab(),o=i.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},vg=so,ET=so.stringToBytes;function Cb(s,e){let t=typeof s=="string",n=e.endsWith(".png"),i=t?Om(s):s.image,r=document.createElement("canvas");r.width=i.naturalWidth||i.width,r.height=i.naturalHeight||i.height;let o=r.getContext("2d",{alpha:n});return t?o.putImageData(i,0,0):o.drawImage(i,0,0),new Promise((a,l)=>{r.toBlob(async c=>{if(!c){l(new Error("Texture indisponible"));return}try{let u=new Uint8Array(await c.arrayBuffer());a({name:e,data:u})}catch(u){l(u)}},n?"image/png":"image/jpeg",.965)}).finally(()=>{r.width=r.height=1})}function Pb(s,e,t,n){let i=s.geometry,r=i.attributes.position,o=i.attributes.normal,a=new Float32Array(r.count*3),l=new Float32Array(r.count*3),c=n||t&&i.attributes.uv?new Float32Array(r.count*2):null,u=new L,h=new Ne().getNormalMatrix(e);for(let f=0;f<r.count;f++)if(u.fromBufferAttribute(r,f).applyMatrix4(e).toArray(a,f*3),u.fromBufferAttribute(o,f).applyNormalMatrix(h).toArray(l,f*3),n){let p=a[3*f],v=a[3*f+1],g=a[3*f+2];c[2*f]=(p-g)*Math.SQRT1_2/n,c[2*f+1]=(2*v-p-g)/(Math.sqrt(6)*n)}else c&&(c[2*f]=i.attributes.uv.getX(f),c[2*f+1]=1-i.attributes.uv.getY(f));let d=i.index?new Int32Array(i.index.array):Int32Array.from({length:r.count},(f,p)=>p);if(e.determinant()<0)for(let f=0;f<d.length;f+=3){let p=d[f];d[f]=d[f+2],d[f+2]=p}return{p:a,n:l,st:c,index:d}}async function Ib(s,e){let t=s.root;t.updateWorldMatrix(!0,!0);let n=t.parent.matrixWorld.clone().invert(),i=s.joints.map(({node:u,key:h,pose:d},f)=>{let p=n.clone().multiply(u.parent.matrixWorld),g=[...new Set([0,50,100,e[h]])].map(x=>{let _=new _e().compose(u.position,d(x/100),u.scale).premultiply(p);return{percent:x,transform:_.toArray()}});return{name:"Pivot_"+f,key:h,poses:g}}),r=[],o=[],a=new Map,l=new Map,c=(u,h=!1)=>{if(!u)return null;if(!l.has(u)){let d="tex_"+l.size+(typeof u=="string"||h?".png":".jpg");l.set(u,{name:d,request:Cb(u,d)})}return l.get(u).name};return t.traverseVisible(u=>{if(!u.isMesh)return;let h=-1;for(let x=u;x&&x!==t;x=x.parent)if(x.userData.joint){h=s.joints.findIndex(_=>_.node===x);break}let d=h===-1?n:s.joints[h].node.matrixWorld.clone().invert(),f=new _e().multiplyMatrices(d,u.matrixWorld),p=u.material;if(!a.has(p)){a.set(p,o.length);let x=p.userData.finishType,_=!p.map&&!p.normalMap&&!p.roughnessMap&&{rubber:"rubber",cloth:"cloth",powder:"satin",hub:"satin",plastic:"satin"}[x],M=p.name==="Emissive"?3.8:p.name.includes("rear drl")||p.name==="Orangelight"?1.6:0;o.push({lamp:M?p.emissive.clone().multiplyScalar(M).toArray():null,windshield:p.name==="PLEXI_TRANSPARENT",color:p.color.toArray(),emission:p.emissive.clone().multiplyScalar(p.emissiveIntensity).toArray(),rough:p.roughness,metal:p.metalness,alpha:p.opacity,zone:p.userData.zone,shade:p.userData.shade??1,image:c(p.map,p.userData.coverage||p.userData.artwork),backlit:!!p.emissiveMap,surface:c(p.roughnessMap),coverage:p.userData.coverage,normal:c(p.normalMap||_,!0),period:_&&(_==="cloth"?.083:_==="rubber"?.204:.148),coat:p.clearcoat,coatRough:p.clearcoatRoughness})}let v=a.get(p),g=Pb(u,f,p.map||p.roughnessMap||p.normalMap,o[v].period);r.push({...g,material:v,pivot:h,part:u.userData.detail==="Mirrors"?"mirrors":u.userData.source})}),{locale:An,state:e,pivots:i,meshes:r,materials:o,images:await Promise.all([...l.values()].map(u=>u.request))}}async function _g(s,e,t){let n=await Ib(s,e);t.throwIfAborted();let i=new Worker(new URL("./usd.js?v=0aeb041ee53b",import.meta.url),{type:"module"});try{return await new Promise((r,o)=>{t.addEventListener("abort",()=>o(t.reason),{once:!0}),i.onmessage=({data:l})=>{l.error?o(new Error(l.error)):r(new Blob([l.bytes],{type:"model/vnd.usdz+zip"}))},i.onerror=l=>o(new Error(l.message||"\xC9chec de l\u2019export USDZ"));let a=n.meshes.flatMap(l=>[l.p.buffer,l.n.buffer,l.index.buffer,...l.st?[l.st.buffer]:[]]);i.postMessage(n,[...a,...n.images.map(l=>l.data.buffer)])})}finally{i.terminate()}}var Ls=[1,6,14,24,36,48];function Lb(s){let e=Ls[s],t=new Float32Array(Ls.at(-1)*4),n=Ui.lodToRoughness(s,Ls.length-1)**4,i=0;for(let r=0;r<e;r++){let o=(r+.5)/(e*(1+n)),a=r*2.39996323,l=2*(1-o)/(1+(n-1)*o)-1,c=Math.sqrt(Math.max(0,1-l*l));t.set([Math.cos(a)*c,Math.sin(a)*c,l,l],r*4),i+=l}for(let r=0;r<e;r++)t[4*r+3]/=i;return t}function yg(s,e){let t=new js,n=new bs(.1,10,null),i=e.mipmaps[0].width,r=new or(i,{generateMipmaps:!1,minFilter:Mt,depthBuffer:!1,colorSpace:qt,type:Ot}),o=Ls.map((h,d)=>Lb(d));r.texture.isPMREMTexture=!0,r.texture.mipmaps=Ls.map((h,d)=>({width:i>>d,height:i>>d})),n.renderTarget=r;let a={capture:{value:t},studio:{value:e},level:{value:0},count:{value:1},rays:{value:o[0]}},l=new Ye(new Xn(2,2,2),new it({uniforms:a,side:Ft,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 direction;
      uniform samplerCube capture,studio;
      uniform vec4 rays[${Ls.at(-1)}];
      uniform float level;
      uniform int count;
      void main(){
        vec3 n=normalize(direction);
        vec3 up=abs(n.y)<.999?vec3(0.,1.,0.):vec3(1.,0.,0.);
        vec3 t=normalize(cross(up,n));
        mat3 basis=mat3(t,cross(n,t),n);
        vec3 light=vec3(0.);
        for(int i=0;i<count;i++){
          vec3 rgb=max(vec3(0.),textureLod(capture,basis*rays[i].xyz,0.).rgb);
          float peak=max(rgb.r,max(rgb.g,rgb.b));
          light+=rgb*(rays[i].w*16./max(16.,peak));
        }
        // Keep a little soft fill for surfaces outside the probe's field.
        gl_FragColor=vec4(mix(textureLod(studio,n,level).rgb,light,.84),1.);
      }`}));function c(h){s.properties.get(t).__webglTexture=h;let d=s.shadowMap.needsUpdate,f=s.xr.enabled,p=s.getRenderTarget();s.shadowMap.needsUpdate=!1;try{for(let v=0;v<Ls.length;v++)a.level.value=n.activeMipmapLevel=v,a.count.value=Ls[v],a.rays.value=o[v],r.viewport.set(0,0,i>>v,i>>v),n.update(s,l)}finally{s.properties.remove(t),s.shadowMap.needsUpdate=d,s.xr.enabled=f,s.getRenderTarget()!==p&&s.setRenderTarget(p)}return r.texture}function u(){r.dispose(),l.geometry.dispose(),l.material.dispose()}return{filter:c,dispose:u}}var Mg=(s,e,t)=>Math.max(e,Math.min(t,s)),bg=(s,e,t)=>{let n=Math.max(s,e,t,1e-4);return new Te(.26+.74*s/n,.26+.74*e/n,.26+.74*t/n)};function Sg(s,e){let{key:t,rim:n,renderer:i,scene:r,anchor:o,ground:a}=e,l,c=!1,u=-1/0,h,d=[t,n].map(C=>({color:C.color.clone(),position:C.position.clone(),intensity:C.intensity})),f=r.environmentIntensity,p=r.environment,v=r.environmentRotation?.clone(),g,x=!0,_=-1/0,M=()=>{x=!0},S=new L(0,1,0),T=new L,b=new Kt;s.requestLightProbe&&(async()=>{try{let C=s.preferredReflectionFormat,I;try{I=await s.requestLightProbe(C?{reflectionFormat:C}:{})}catch(D){if(c||C!=="rgba16f"||D.name!=="NotSupportedError")return;I=await s.requestLightProbe()}if(c)return;l=I,l.addEventListener?.("reflectionchange",M)}catch{}})();function m(){g&&(r.environment=p,r.environmentRotation.copy(v),g.dispose(),g=null)}function y(C,I){if(x&&C-_>=600&&p?.isPMREMTexture){x=!1,_=C;try{let U=i.xr.getBinding?.()?.getReflectionCubeMap?.(l);U?(g??=yg(i,p),r.environment=g.filter(U)):m()}catch{l.removeEventListener?.("reflectionchange",M),m()}}g&&I&&r.environmentRotation.setFromQuaternion(b.copy(I))}function A(C,I){if(!l||I-u<125&&h===o.rotation.y)return;let D=h!==o.rotation.y;u=I,h=o.rotation.y;let U,B;try{if(U=C.getLightEstimate(l),!U)return;B=C.getPose(l.probeSpace,i.xr.getReferenceSpace())?.transform.orientation}catch{w();return}y(I,B);let V=U.sphericalHarmonicsCoefficients;if(V?.length>=3){let J=.282095*(.2126*V[0]+.7152*V[1]+.0722*V[2]);if(J>0&&Number.isFinite(J)){let pe=Mg(.24+.54*Math.sqrt(J),.24,1.05);r.environmentIntensity+=(pe-r.environmentIntensity)*.35,n.color.lerp(bg(V[0],V[1],V[2]),.4),n.intensity+=(pe-n.intensity)*.35}}let F=U.primaryLightIntensity,q=U.primaryLightDirection,X=F&&Math.max(F.x,F.y,F.z);!q||!(X>1e-4)||!Number.isFinite(X)||(T.copy(q),B&&T.applyQuaternion(b.copy(B)),T.applyAxisAngle(S,-h),T.y=Math.max(.16,T.y),T.normalize().multiplyScalar(5.5),T.y+=t.target.position.y,t.color.lerp(bg(F.x,F.y,F.z),.55),t.intensity+=(Mg(X,.28,2.4)-t.intensity)*.45,T.distanceToSquared(t.position)>.0025&&(t.position.lerp(T,D?1:.5),a.direction.set(-t.position.x/3,t.position.z/3),i.shadowMap.needsUpdate=!0))}function w(){c||(l?.removeEventListener?.("reflectionchange",M),m(),c=!0,l=null,[t,n].forEach((C,I)=>{C.color.copy(d[I].color),C.position.copy(d[I].position),C.intensity=d[I].intensity}),r.environmentIntensity=f,a.direction.set(1,-1),i.shadowMap.needsUpdate=!0)}return{update:A,dispose:w}}async function wg(s,e){let{overlay:t,modal:n}=e,{renderer:i,anchor:r,scene:o}=s,a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["local","hit-test","dom-overlay"],optionalFeatures:["light-estimation"],domOverlay:{root:t}}),l=Sg(a,s),c=t.querySelector("#space-tools"),u=new Ye(new Wo(.108,.118,64),new Sn({color:16777215,side:ft,transparent:!0,opacity:.93,toneMapped:!1}));u.rotation.x=-Math.PI*.5,u.visible=!1,o.add(u);let h,d=!1,f=!1,p=0,v=s.camera.clone(),g=new AbortController,x={signal:g.signal};function _(S){S.target.closest?.("button,input,aside,nav,#space-tools,label")&&S.preventDefault()}function M(){f||(f=!0,g.abort(),l.dispose(),h?.cancel(),i.setAnimationLoop(null),i.xr.enabled=!1,o.remove(u),u.geometry.dispose(),u.material.dispose(),r.visible=!0,r.position.set(0,0,0),r.rotation.set(0,0,0),i.shadowMap.needsUpdate=!0,c.hidden=!0,c.replaceChildren(),document.body.classList.remove("immersive","scanning","clean"),t.querySelector("#xr-quiet").textContent=k("Masquer","Hide"),s.immersive=!1,s.w=null,document.getElementById("drawer").hidden||e.panel(null),e.selectTab("colors"),s.request())}a.addEventListener("end",M,{once:!0});try{n.close(),s.frame&&cancelAnimationFrame(s.frame),s.frame=0,s.immersive=!0,s.ground.reflect(i,o,s.camera,!1),document.body.classList.add("immersive","scanning"),r.visible=!1,t.addEventListener("beforexrselect",_,x),c.hidden=!1;let S=k("Visez une zone libre au sol","Aim at a clear floor area");c.innerHTML=`<button class="small-action" id="place-now" disabled>${S}</button>
      <button class="small-action" id="move" hidden>${tt("move")}${k("D\xE9placer","Move")}</button>
      <label id="turn" hidden>${tt("rotate")}<input type="range" aria-label="Rotation" min="-180" max="180" value="0" style="--value:50%"></label>`;let T=c.querySelector("#place-now"),b=c.querySelector("#move"),m=c.querySelector("#turn"),y=m.querySelector("input"),A=()=>{if(!u.visible||d)return;d=!0,r.position.copy(u.position);let C=new L;i.xr.getCamera().getWorldPosition(C),p=Math.atan2(C.x-u.position.x,C.z-u.position.z)+.49,r.rotation.y=p,r.visible=!0,u.visible=!1,y.value="0",y.style.setProperty("--value","50%"),m.hidden=!1,b.hidden=!1,T.hidden=!0,i.shadowMap.needsUpdate=!0,document.body.classList.remove("scanning"),e.selectTab("open")};T.addEventListener("click",A,x),b.addEventListener("click",()=>{d=!1,r.visible=!1,m.hidden=!0,b.hidden=!0,T.hidden=!1,T.disabled=!0,T.textContent=S,document.body.classList.add("scanning")},x),y.addEventListener("input",()=>{r.rotation.y=p+Number(y.value)*Math.PI/180,y.style.setProperty("--value",50+Number(y.value)/3.6+"%"),i.shadowMap.needsUpdate=!0},x),i.xr.enabled=!0,i.xr.setReferenceSpaceType("local"),await i.xr.setSession(a);let w=await a.requestReferenceSpace("viewer");return h=await a.requestHitTestSource({space:w}),f?(h.cancel(),a):(a.addEventListener("select",C=>{if(!d){A();return}let I=C.frame.getPose(C.inputSource.targetRaySpace,i.xr.getReferenceSpace());if(!I)return;let D=new _e().fromArray(I.transform.matrix);s.ray.ray.origin.setFromMatrixPosition(D),s.ray.ray.direction.set(0,0,-1).transformDirection(D);let U=s.pickRay();U&&e.tap(U)},x),i.setAnimationLoop((C,I)=>{if(!(!I||f)){if(!d){let D=i.xr.getReferenceSpace(),B=I.getHitTestResults(h).map(V=>V.getPose(D)).find(V=>V&&V.transform.matrix[5]>.93);if(u.visible=!!B,B){let{x:V,y:F,z:q}=B.transform.position;u.position.set(V,F+.002,q)}T.disabled===u.visible&&(T.disabled=!u.visible,T.textContent=u.visible?k("Placer ici","Place here"):S)}d&&l.update(I,C),s.tick(C),i.render(o,v)}}),a)}catch(S){throw await a.end().catch(()=>{}),M(),S}}var Rt=s=>document.querySelector(s),Db=()=>{try{return document.createElement("a").relList.supports("ar")}catch{return!1}},Ag=()=>/iPhone|iPad|Android|Vision|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1,Tg={xr:"ar",photo:"image",copy:"link","native-share":"share",save:"download"},rs=(s,e,t="secondary")=>`<button class="${t}" data-act="${s}">${Tg[s]?tt(Tg[s]):""}${e}</button>`,Nd=()=>k("Copier le lien","Copy link");function Nb(s){let e=vg(0,"M");e.addData(s),e.make();let t=e.getModuleCount(),n=Math.max(4,Math.floor(640/(t+8))),i=document.createElement("canvas"),r=i.getContext("2d");i.width=i.height=(t+8)*n,r.fillStyle="#fff",r.fillRect(0,0,i.width,i.height),r.fillStyle="#191919";for(let o=0;o<t;o++)for(let a=0;a<t;a++)e.isDark(o,a)&&r.fillRect((a+4)*n,(o+4)*n,n,n);return i.toDataURL()}function Eg(s,e){let t=document.createElement("a"),n=URL.createObjectURL(s);t.download=e,t.href=n,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}var Kc=class{constructor(e,t){this.studio=e,this.ui=t,this.native=Db(),this.xr=!1,navigator.xr?.isSessionSupported("immersive-ar").then(n=>this.xr=n).catch(()=>{}),Rt("#photo-input").addEventListener("change",async n=>{let i=n.target.files?.[0];if(i){n.target.value="";try{await this.photo(i)}catch{t.modal.close(),t.note(k("Photo illisible. Essayez un fichier JPG ou PNG.","Could not open this photo. Try a JPG or PNG."))}}}),t.modal.addEventListener("close",()=>e.request()),window.addEventListener("pagehide",n=>{n.persisted||this.invalidate()})}invalidate(){this.pending?.abort(),this.pending=null,this.url&&URL.revokeObjectURL(this.url),this.url=null,this.export=null}async prepare(){if(this.export)return this.export;let e=this.pending=new AbortController;return this.export=_g(this.studio.vehicle,this.ui.state(),e.signal).then(t=>(e.signal.throwIfAborted(),this.url=URL.createObjectURL(t),{url:this.url,size:cr((t.size/1e6).toFixed(1))})),this.export}dialog(e,t){Rt("#modal-title").textContent=e,Rt("#modal-content").innerHTML=t,this.ui.modal.showModal(),Rt("#modal-title").focus({preventScroll:!0}),this.ui.modal.scrollTop=0,this.studio.request()}async place(){if(!this.studio.config||document.body.dataset.busy==="true")return;Rt("#drawer").hidden||this.ui.panel(null);let e=this.native,t=!Ag(),n=e&&!t?k("Visez le sol. Dans Coup d\u2019\u0153il, ouvrez le menu pour r\xE9gler les portes et les finitions.","Aim at the floor. Use the Quick Look menu to adjust the doors and finishes."):this.xr?k("Visez le sol. Vous pourrez r\xE9gler la moto une fois en place.","Aim at the floor. You can customise the bike after placing it."):t?k("Scannez avec un t\xE9l\xE9phone compatible pour voir votre LUV1 \xE0 taille r\xE9elle.","Scan with a compatible phone to see your LUV1 at full size."):k("Pour la r\xE9alit\xE9 augment\xE9e, ouvrez ce lien dans Safari sur iPhone ou dans Chrome sur un appareil compatible.","For AR, open this link in Safari on iPhone or in Chrome on a compatible device."),i=t?`<img class="qr" alt="${k("Code QR vers votre LUV1","QR code for your LUV1")}" src="${Nb(location.href)}">`:'<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>';this.dialog(k("Voir chez moi","View in AR"),`${i}<p>${n}</p>
      ${this.xr?rs("xr",k("Placer au sol","Place on floor"),"primary"):""}
      ${e?`<div id="apple"><button disabled class="primary">${k("Pr\xE9paration du mod\xE8le\u2026","Preparing model\u2026")}</button></div>`:""}
      ${rs("photo",k("Essayer sur une photo","Try on a photo"),e||this.xr?"secondary":"primary")}
      <div id="download"><button disabled class="quiet">${k("Cr\xE9ation de l\u2019USDZ\u2026","Creating USDZ\u2026")}</button></div>
      ${Ag()&&!this.xr&&!e?rs("copy",Nd(),"quiet"):""}`),t||(xa(this.studio,Rt("dialog .thumb"),"current"),this.studio.request());let r=Rt("#download"),o=Rt("#apple");try{let a=await this.prepare(),l=document.createElement("a");if(l.download="ANY-LUV1.usdz",l.href=a.url,l.className="quiet",l.innerHTML=tt("download")+k("T\xE9l\xE9charger l\u2019USDZ","Download USDZ")+" \xB7 "+a.size+k(" Mo"," MB"),r.replaceChildren(l),o){let c=document.createElement("a");c.rel="ar",c.download=l.download,c.href=a.url+"#allowsContentScaling=0",c.className="primary quick",c.setAttribute("aria-label",t?k("Ouvrir dans Coup d\u2019\u0153il","Open in Quick Look"):k("Placer \xE0 taille r\xE9elle","Place at full size"));let u=new Image(1,1);u.alt="",u.src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=",c.append(u),o.replaceChildren(c)}}catch(a){if(a.name==="AbortError")return;console.error(a),o&&(o.hidden=!0),r.innerHTML=rs("try-export",k("R\xE9essayer l\u2019export USDZ","Retry USDZ export"),"quiet")}}share(e=location.href){let t=this.studio.ride;this.dialog(t?k("Partager la balade","Share ride"):k("Partager le LUV1","Share your LUV1"),`<canvas class="thumb" width="600" height="354" aria-hidden="true"></canvas>
      <input class="link" id="permalink" type="text" readonly aria-label="${k("Lien de la configuration","Configuration link")}">
      ${rs("copy",Nd(),"primary")}
      ${navigator.share?rs("native-share",k("Partager\u2026","Share\u2026")):""}
      ${rs("save",k("Enregistrer la vue","Save image"),"quiet")}`),Rt("#permalink").value=e,Rt("#permalink").onfocus=n=>n.target.select(),t?t.capture(Rt("dialog .thumb"),!0):xa(this.studio,Rt("dialog .thumb"),"current"),this.studio.request()}async copy(e){try{await navigator.clipboard.writeText(Rt("#permalink")?.value||location.href),e.innerHTML=tt("tick")+k("Lien copi\xE9","Link copied"),setTimeout(()=>{e.isConnected&&(e.innerHTML=tt("link")+Nd())},2e3)}catch{Rt("#permalink")||this.share(),Rt("#permalink").focus(),Rt("#permalink").select()}}async photo(e){let t=URL.createObjectURL(e),n=new Image;n.src=t;try{await n.decode()}catch(o){throw URL.revokeObjectURL(t),o}this.ui.modal.close(),this.image&&URL.revokeObjectURL(this.image.src),this.image=n;let i=this.studio;i.setPhoto(n),document.body.classList.add("photo"),Rt("#backdrop").style.backgroundImage=`url("${t}")`,this.previous={...i.target},Object.assign(i.target,{px:0,py:-.05,zoom:.9,az:-.43,el:.22});let r=Rt("#space-tools");r.hidden=!1,r.innerHTML=rs("save",k("Enregistrer","Save"),"small-action")+rs("clean",k("Masquer","Hide"),"small-action"),this.ui.selectTab("views"),this.ui.note(k("Glissez pour d\xE9placer la moto. Ajustez sa taille \xE0 la main. La photo reste sur votre appareil.","Drag to move the bike. Adjust its size manually. The photo stays on your device."),4600),i.request()}poseControls(){let e=n=>Math.round(n*180/Math.PI),t=this.studio.target;return`<div class="pose">${[["az","Rotation",-180,180,e(Math.atan2(Math.sin(t.az),Math.cos(t.az)))],["el","Angle",1,89,e(t.el)],["zoom",k("Taille","Size"),15,350,Math.round(t.zoom*100)]].map(([n,i,r,o,a])=>`<label>${i}<input type="range" min="${r}" max="${o}"
      data-pose="${n}" value="${a}" style="--value:${100*(a-r)/(o-r)}%"></label>`).join("")}</div>`}changePose(e){let t=e.valueAsNumber,n=e.dataset.pose;e.style.setProperty("--value",100*(t-Number(e.min))/(e.max-e.min)+"%"),this.studio.target[n]=n==="zoom"?t/100:t*Math.PI/180,this.studio.request()}syncPose(){let e=this.studio.target;for(let t of document.querySelectorAll("[data-pose]")){let n=t.dataset.pose,i=n==="zoom"?e.zoom*100:n==="el"?e.el*180/Math.PI:Math.atan2(Math.sin(e.az),Math.cos(e.az))*180/Math.PI;t.value=String(Math.round(i)),t.style.setProperty("--value",100*(i-Number(t.min))/(t.max-t.min)+"%")}}async save(){let{studio:e,image:t}=this,n=document.createElement("canvas");if(e.ride){e.ride.capture(n);let l=await new Promise(c=>n.toBlob(c,"image/png"));l?Eg(l,k("LUV1-Balade.png","LUV1-Ride.png")):this.ui.note(k("Impossible d\u2019enregistrer cette vue.","Could not save this view."));return}let i=n.getContext("2d"),{width:r,height:o}=e.canvas;if(n.width=r,n.height=o,t){let l=Math.max(r/t.naturalWidth,o/t.naturalHeight),c=l*t.naturalWidth,u=l*t.naturalHeight;i.drawImage(t,(r-c)/2,(o-u)/2,c,u)}else{let l=i.createLinearGradient(0,0,0,o);l.addColorStop(0,"#e6e5e2"),l.addColorStop(1,"#f8f8f6"),i.fillStyle=l,i.fillRect(0,0,r,o)}e.occlusion.draw(e.renderer,e.scene,e.camera),i.drawImage(e.canvas,0,0);let a=await new Promise(l=>n.toBlob(l,"image/png"));a?Eg(a,t?k("LUV1-chez-moi.png","LUV1-at-home.png"):"LUV1.png"):this.ui.note(k("Impossible d\u2019enregistrer cette vue.","Could not save this view."))}exit(){if(this.studio.immersive){this.session?.end();return}if(!this.image)return;Rt("#drawer").hidden||this.ui.panel(null),document.body.classList.remove("photo","clean"),Rt("#backdrop").style.removeProperty("background-image"),URL.revokeObjectURL(this.image.src),this.image=null,Rt("#space-tools").hidden=!0;let e=this.studio;e.setPhoto(null);for(let t of["az","el","zoom","px","py"])e.target[t]=this.previous[t];this.ui.selectTab("colors"),e.request()}async action(e,t){switch(e){case"place":this.place();break;case"try-export":this.invalidate(),this.ui.modal.close(),this.place();break;case"share":this.share();break;case"copy":this.copy(t);break;case"native-share":try{await navigator.share({title:document.title,url:Rt("#permalink")?.value||location.href})}catch(n){n.name!=="AbortError"&&this.copy(t)}break;case"photo":Rt("#photo-input").click();break;case"save":this.save();break;case"xr-quiet":case"clean":Rt("#drawer").hidden||this.ui.panel(null),t.textContent=document.body.classList.toggle("clean")?k("R\xE9glages","Controls"):k("Masquer","Hide");break;case"exit-space":this.exit();break;case"xr":try{this.session=await wg(this.studio,this.ui)}catch(n){this.ui.modal.close(),this.ui.note(n.name==="NotAllowedError"?k("Acc\xE8s \xE0 la cam\xE9ra refus\xE9. Vous pouvez essayer sur une photo.","Camera access denied. Try a photo instead."):k("Placement indisponible. Essayez sur une photo.","AR unavailable. Try a photo instead."))}break}}};var _n=.0234375,Ns=-.76145,os=.75955,gi=6.4,tn=2*Math.PI,{floor:Ds,min:Ub,max:Rg,cos:ur,sin:jn,abs:Fd}=Math,zt=(s,e=0,t=1)=>Rg(e,Ub(t,s)),ht=(s,e,t)=>s+(e-s)*t,kt=(s,e,t)=>{let n=zt((t-s)/(e-s));return n*n*(3-2*n)},ro=s=>s-96*Ds(s/96);function as(s=47){let e=s;return()=>(e=Math.imul(e^e>>>16,569420461)+2654435769|0,(e>>>0)/4294967296)}function pn(s){let e=tn*s/96;return 1.15*jn(2*e)+.52*jn(3*e+.9)+.09*jn(6*e-.3)}function Od(s,e){let t=tn*s/96,n=Fd(e),i=.34+.29*jn(3*t+.59*e)+.27*jn(t-.91*e)+.135*ur(7*t+.22*e)+.069*jn(14*t+.57*e);return .088+kt(1.48,5.3,n)*(.18+i)+kt(4,17,n)*(.3+.59*jn(t+.36*e)+.52*ur(2*t-.18*e))}function Ud(s,e,t,n){let i=t*256,r=n*256,o=Ds(i),a=Ds(r),l=i-o,c=e+((a&255)<<8),u=e+((a+1&255)<<8),h=o&255,d=o+1&255;return ht(ht(s[c+h],s[c+d],l),ht(s[u+h],s[u+d],l),r-a)/255}function Cg(s){if(s.length!==131072)throw Error("Missing height scans");let e=new Uint8Array(4096*192*4),t=new Float32Array(4096),n=t.slice();for(let h=0;h<4096;h++){let d=h*_n,f=tn*d/96,p=.007-.024*ur(11*f)-.016*ur(7*f+.3)-.009*jn(18*f)+.01*jn(4*f),v=.12*jn(5*f)+.045*jn(9*f),g=.89+.16*ur(7*f)+.105*jn(3*f-.2);for(let x=0;x<192;x++){let _=x*_n-2.25,M=Fd(_-v),S=Fd(_),T=Ud(s,0,d/1.5,_/1.5),b=Ud(s,65536,-_/2,d/2),m=Ud(s,0,-_/7+.36,d/8),y=kt(.6,2.1,S),A=kt(g-.33,g+.53,S+.6*(m-.45)+.28*(T-.5)),w=.013*kt(.018,.28,M)-.01*kt(.57,.74,M),C=ht(p+w,.088,y)+.042*(m-.48)+(.048+.026*y)*(T-.48)+.043*(b-.42)+.008*A,I=(x*4096+h)*4;e[I]=zt(Math.round((C+.125)*816),0,255),e[I+1]=Math.round(255*A),e[I+2]=Math.round(255*b),e[I+3]=Math.round(255*m)}}function i(h,d=0){let f=h/_n,p=zt((d+4.5/2)/_n,0,192-1.001),v=Ds(f),g=Ds(p),x=v&4095,_=v+1&4095,M=g*4096*4,S=M+4096*4;return ht(ht(e[M+4*x],e[M+4*_],f-v),ht(e[S+4*x],e[S+4*_],f-v),p-g)/816-.125}for(let h=0;h<4096;h++){let d=-1;for(let f=-4;f<=4;f++){let p=(h+f)*_n,v=.52*i(p)+.24*(i(p,-.027)+i(p,.027));d=Rg(d,v-(f*_n)**2/.57)}t[h]=d-.011}let r=0,o=0,a=_n/gi;for(let h=4096*2-1;h>=0;h--){let d=h&4095;o+=a*((t[d]-r)*950-41*o),r+=o*a,n[d]=r}let l=(h,d)=>{let f=d/_n,p=Ds(f);return ht(h[p&4095],h[p+1&4095],f-p)},c=new Float64Array(4097);for(let h=1;h<=4096;h++){let d=pn(-h*_n)-pn((1-h)*_n);c[h]=c[h-1]+Math.hypot(_n,d)}function u(h){let d=ro(h)/_n,f=Ds(d);return Ds(h/96)*c[4096]+ht(c[f],c[f+1],d-f)}return{data:e,bed:i,travel:u,speedKmh(h){return 3.6*gi*(u(h+.5)-u(h-.5))},pose(h){let d=-ro(h),f=-Math.atan2(pn(d+os)-pn(d+Ns),os-Ns),p=Ns*ur(f),v=os*ur(f),g=d+p,x=d+v,_=l(t,g),M=l(t,x),S=l(n,g),T=l(n,x),b=Math.atan2(T-S,os-Ns),m=pn(d-1)+pn(d+1)-2*pn(d),y=zt(m*gi*gi/9.81,-.105,.105),A=-Math.atan2(pn(g+.1)-pn(g-.1),.2)-f;return{front:_,rear:M,frontX:p,rearX:v,pitch:b,yaw:f,lean:y,steer:A,heave:(S+T)*.5,wetFront:kt(.036,-.018,i(g)),wetRear:kt(.036,-.018,i(x))}}}}var Bd=s=>new URL("./forest/"+s+"?v=c125e4dae55f",import.meta.url),kd=s=>(s.wrapS=Nt,s.magFilter=lt,s.needsUpdate=!0,s),Pg=["soil","detail","bank","stone","bark","fern","fir","grass"],Bb=()=>{let s=as(719),e=Uint8Array.from({length:256*256*4},()=>s()*256),t=kd(new ln(e,256,256));return t.wrapT=Nt,t.minFilter=lt,t};function kb(){let t=as(932),n=new Float32Array(512*256);for(let[r,o]of[[15,.43],[43,.31],[106,.2],[274,.12]]){let a=Math.ceil(r/2),l=Float32Array.from({length:r*a},t);for(let c=0;c<256;c++){let u=c*a/256,h=Math.floor(u),d=h*r,f=(h+1)%a*r,p=kt(0,1,u-h);for(let v=0;v<512;v++){let g=v*r/512,x=Math.floor(g),_=(x+1)%r,M=kt(0,1,g-x);n[v+c*512]+=o*ht(ht(l[d+x],l[d+_],M),ht(l[f+x],l[f+_],M),p)}}}let i=kd(new ln(Uint8Array.from(n,r=>255*kt(.398,.704,r)),512,256,Xr));return i.wrapT=Nt,i.minFilter=lt,i}async function Ig(s,e){let t=new es,n=[],i=!1;async function r(a){let l=a==="horizon"?await $c(Bd("forest.bin")):await t.loadAsync(Bd(a+".webp").href);if(i){l.dispose();return}return n.push(l),a==="horizon"?l.mapping=ir:(l.wrapS=l.wrapT=Nt,l.anisotropy=a==="soil"||a==="detail"?4:2,a!=="detail"&&(l.colorSpace=ot)),l}async function o(){let a=await fetch(Bd("bed.bin"),{signal:e});if(!a.ok)throw Error("Terrain unavailable");return Cg(new Uint8Array(await a.arrayBuffer()))}try{let[a,l,...c]=await Promise.all([o(),r("horizon"),...Pg.map(r)]);if(e?.aborted)throw e.reason;let u=new Ui(s),h=u.fromEquirectangular(l);u.dispose();let d=kd(new ln(a.data,4096,192));d.minFilter=lt;let f=Bb(),p=kb();n.push(d,f,p);let v={distanceRun:{value:0},elapsed:{value:0},horizon:{value:l},roadBed:{value:d},sun:{value:new L(.66,.54,-1).normalize()},grainMap:{value:f},sunMap:{value:p},worldOffset:{value:new se},axle:{value:new se(-.76,.76)},wetness:{value:new se(1,1)},lampOn:{value:1},lug:{value:0}};return Pg.forEach((g,x)=>v[g]={value:c[x]}),{track:a,uniforms:v,environment:h,dispose(){n.forEach(g=>g.dispose()),h.dispose()}}}catch(a){throw i=!0,n.forEach(l=>l.dispose()),a}}var ya=`
  uniform sampler2D sunMap;
  uniform vec2 worldOffset;
  float canopy(vec3 point) {
    vec2 uv=point.xz-point.y*vec2(1.222222,-1.851852)+worldOffset;
    return texture2D(sunMap,uv/vec2(96.,48.)).r;
  }
`,Bi=ya+`
  uniform float distanceRun,elapsed;
  uniform sampler2D roadBed,grainMap;
  uniform vec3 sun;
  uniform vec2 axle,wetness;
  uniform float lampOn,lug;
  float lane(float x){
    float a=x*.06544984695;
    return 1.15*sin(2.*a)+.52*sin(3.*a+.9)+.09*sin(6.*a-.3);
  }
  float offsetZ(float x) {return lane(x)-lane(-distanceRun);}
  float hills(float x,float z) {
    float a=x*.06544984695,r=abs(z);
    float h=.34+.29*sin(3.*a+.59*z)+.27*sin(a-.91*z)+.135*cos(7.*a+.22*z)+.069*sin(14.*a+.57*z);
    return .088+smoothstep(1.48,5.3,r)*(.18+h)
      +smoothstep(4.,17.,r)*(.3+.59*sin(a+.36*z)+.52*cos(2.*a-.18*z));
  }
  vec4 bed(vec2 p) {
    return texture2D(roadBed,p/vec2(96.,4.5)+vec2(.5/4096.,.5+.5/192.));
  }
  float bedHeight(float v){return v*.3125-.125;}
  float noise2(vec2 uv) {return texture2D(grainMap,uv/256.).r;}
`,hr=`
  uniform sampler2D horizon;
  vec3 woodSky(vec3 ray) {
    vec2 uv=vec2(atan(ray.z,ray.x)*.159154943+.29,asin(clamp(ray.y,-1.,1.))*.318309886+.5);
    vec3 col=texture2D(horizon,uv).rgb;
    float halo=max(0.,dot(ray,sun));
    return min(col,vec3(3.2))*vec3(.8,.87,.94)+vec3(2.,1.56,1.)*pow(halo,16.);
  }
  vec3 mist(vec3 rgb,vec3 p) {
    vec3 v=p-cameraPosition;
    float d=length(v);
    float front=pow(max(0.,dot(v/d,sun)),4.);
    float factor=1.-exp(-.0023*pow(max(0.,d-2.),1.8));
    vec3 fog=vec3(.35,.461,.514)+vec3(.81,.623,.366)*front;
    return mix(rgb,fog,clamp(factor,0.,.985));
  }
`;function Lg(s){let e=new Ye(new Xn(110,110,110),new it({uniforms:s,side:Ft,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;
      }`,fragmentShader:Bi+hr+`
      varying vec3 ray;
      void main(){
        vec3 r=normalize(ray);
        float a=smoothstep(-.05,.44,r.y);
        vec3 bg=mist(vec3(0.),cameraPosition+36.*r);
        gl_FragColor=vec4(mix(bg,woodSky(r)*.75,.10+.58*a),0.);
      }`}));return e.frustumCulled=!1,e.renderOrder=10,e}var Ma=11;function Dg(s){let e=[],t=[],n=[],i=new L;for(let a of s.children){if(!a.isMesh||a.isInstancedMesh||a.material.transparent)continue;let{geometry:l,material:c,matrix:u}=a,h=l.attributes.position,d=new Uint32Array(h.count),f=new Map,p=c.emissiveIntensity>1?.8:0,v=M=>{if(d[M])return d[M]-1;i.fromBufferAttribute(h,M).applyMatrix4(u);let S=Math.round(i.x*105)+Math.round(i.y*105)*512+Math.round(i.z*105)*262144,T=f.get(S);return T===void 0&&(T=e.length/3,f.set(S,T),e.push(i.x,i.y,i.z),t.push(c.color.r+p,c.color.g+p,c.color.b+p)),d[M]=T+1,T},g=l.index?.array,x=g?.length??h.count,_=u.determinant()<0;for(let M=0;M<x;M+=3){let S=v(g?g[M]:M),T=v(g?g[M+1]:M+1),b=v(g?g[M+2]:M+2);S!==T&&T!==b&&b!==S&&n.push(S,_?b:T,_?T:b)}}if(!n.length)return;let r=new qe;r.setAttribute("position",new Pe(e,3)),r.setAttribute("color",new Pe(t,3)),r.setIndex(n),r.computeVertexNormals();let o=new Ye(r,new Sn({vertexColors:!0}));return o.layers.set(Ma),o.castShadow=!0,s.add(o),o}function Ng(s,e,t){let n=[];for(let i=t;i<s;i+=t)n.push(i),i>e&&(t=Math.min(.77,t*1.121));return[...n.map(i=>-i).reverse(),0,...n]}function zb(){let s=Ng(43,2.38,_n),e=Ng(36,.86,_n),t=[],n=[];for(let r=0;r<e.length;r++)for(let o=0;o<s.length;o++)if(t.push(s[o],0,e[r]),o>0&&r>0){let a=o+r*s.length,l=a-s.length;n.push(l-1,a-1,l,l,a-1,a)}let i=new qe;return i.setAttribute("position",new Pe(t,3)),i.setIndex(n),i}var Ug=`
  varying vec2 ground;
  varying vec3 world;
  float press(float x){
    return smoothstep(axle.x-.07,axle.x+.095,x)*.64+
           smoothstep(axle.y-.13,axle.y+.085,x)*.36;
  }
  float groove(float r){
    return smoothstep(.024,.068,r)*.017-.017+.007*exp(-1550.*(r-.082)*(r-.082));
  }
`,Vb=Bi+Ug+`
  #include <shadowmap_pars_vertex>
  void main(){
    // Snap the high-density part of the grid to the scan, so stones do not
    // slide or pulse as the camera moves over a puddle.
    float x=position.x+mod(distanceRun,.0234375);
    float z=position.z;
    ground=vec2(x-distanceRun,z);
    float r=abs(z);
    vec4 texel=bed(ground);
    float base=bedHeight(texel.r);
    float h=max(0.,base+press(x)*groove(r));
    float verge=hills(ground.x,z);
    h=mix(h,verge,smoothstep(1.34,2.24,r));
    world=vec3(x,h,z+offsetZ(ground.x));
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,Hb=Bi+hr+Ug+`
  #include <common>
  #include <shadowmap_pars_fragment>
  uniform sampler2D soil,detail,bank,mirror;
  uniform vec2 screen;
  float ellipse(vec2 p,vec2 span){
    vec2 k=p/span;
    return exp(-dot(k,k));
  }
  // Ship-shaped bow waves and finer ripples disperse behind each wheel.
  float wake(float x,float z) {
    float crest=length(vec2(x*.21,z))-.286*x;
    float decay=smoothstep(-.18,.06,x)*(1.-smoothstep(.15,2.45,x));
    return decay*exp(-14.*abs(crest-.06))*sin(crest*132.);
  }
  // Ripples stay anchored to the water after the bike has passed. Random
  // delays and paired crests keep the two jets from making a regular grid.
  vec2 impacts(vec2 p,float hub,float side){
    vec2 grid=p*4.+side;
    vec2 tile=floor(grid);
    vec4 rnd=texture2D(grainMap,(mod(tile,vec2(384.,256.))+.5)/256.);
    vec2 delta=(fract(grid)-.5-(rnd.xy-.5)*.59)*.25;
    float lag=world.x-delta.x-hub-.12-.88*rnd.z-.78*abs(p.y);
    float r=length(delta);
    float dr=r-.048*lag;
    float k=(1.-smoothstep(.025,.051,r))*(1.-smoothstep(.4,1.34,lag))*smoothstep(.0,.13,lag);
    return delta/max(.001,r)*sin(315.*dr)*exp(-2100.*dr*dr)*k*(.11+.18*rnd.w);
  }
  void main(){
    float x=world.x,r=abs(ground.y);
    vec2 p=ground;
    vec4 scan=bed(p);
    vec2 uv=vec2(p.x,-p.y)/1.5;
    vec3 a=texture2D(soil,uv).rgb;
    vec3 b=texture2D(soil,uv.yx*1.25+.36).rgb;
    vec3 normalTex=texture2D(detail,uv).rgb;
    float bedY=bedHeight(scan.r);
    float bankFade=smoothstep(1.,1.94,r);
    float grass=mix(scan.g,1.,bankFade);
    float dry=clamp(.19+bedY*5.6+.5*grass,0.,1.);
    float softness=.23+.94*canopy(world);
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      DirectionalLightShadow key=directionalLightShadows[0];
      float shadow=getShadow(directionalShadowMap[0],key.shadowMapSize,.92,key.shadowBias,13.,vDirectionalShadowCoord[0]);
      softness*=shadow;
    #endif
    float stamp=press(x);
    float grit=dot(a,vec3(.32,.54,.14));
    float ridges=fract((p.x-.48*r)*mix(24.,14.,lug));
    float tread=(1.-smoothstep(.025,.16,abs(ridges-.5)))*(1.-smoothstep(.034,.06,r));
    float grooveY=stamp*(groove(r)-tread*.004);
    float puddle=(1.-smoothstep(-.004,.003,bedY+grooveY+(grit-.065)*.068))*(1.-grass);
    float jitter=(scan.b-.45)*.059+(grit-.04)*.044;
    float wave=dot(wetness,vec2(wake(x-axle.x,r+jitter),wake(x-axle.y,r+jitter)));
    float micro=(scan.b-.4)*.025+grooveY*1.7-stamp*.002*tread;
    vec3 pos=world+vec3(0.,micro*(1.-bankFade),0.);
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    if(n.y<0.)n=-n;
    vec2 ln=normalTex.rg*2.-1.;
    n=normalize(n+vec3(ln.x,.24,-ln.y)*mix(1.3,.52,grass));
    vec3 rip=vec3(ln.x,.0,-ln.y)*.054+vec3(.024,.0,sign(p.y)*.145)*wave;
    if(puddle>.01 && x>=axle.x && x<4.2 && r<.86) {
      rip.xz+=impacts(p,axle.x,.15)+impacts(p,axle.y,.55);
    }
    vec3 normal=normalize(mix(n,normalize(vec3(0.,1.,0.)+rip),puddle));
    vec3 v=normalize(cameraPosition-world);
    vec3 reflected=reflect(-v,normal);
    vec3 halfway=normalize(sun+v);
    float fres=pow(1.-clamp(dot(normal,v),0.,1.),4.);
    float rough=mix(clamp(.10+.63*normalTex.b+.17*dry+.22*grass,.16,.9),.064,puddle);
    float facing=clamp(dot(normal,sun),0.,1.);
    vec3 mud=mix(a,b,.16+.22*scan.a)*vec3(.99,.78,.62);
    float trench=stamp*(1.-smoothstep(.043,.075,r));
    mud*=.64+.47*scan.b+.32*dry-.26*trench-.34*tread*stamp;
    vec3 litter=texture2D(bank,uv*.71875+scan.ba*.024).rgb;
    vec3 base=mix(mud,litter*vec3(.67,.79,.51),grass);
    base=mix(base,vec3(.035,.021,.011),puddle*.75);
    vec3 light=vec3(.43,.48,.54)*(.66+normal.y*.34)
        +vec3(1.4,1.16,.81)*facing*softness;
    vec3 result=base*light*(.67+.55*softness);
    // Specular lobe narrows as the water content rises.
    float alpha=max(.019,rough*rough);
    float ndh=max(0.,dot(normal,halfway));
    float div=1.+ndh*ndh*(alpha*alpha-1.);
    float spec=min(7.,.007*alpha*alpha/max(.000001,div*div));
    result+=vec3(1.3,1.04,.76)*spec*facing*softness;
    vec3 sky=woodSky(reflected);
    vec3 ambient=mix(vec3(.32,.36,.38),min(vec3(2.),sky),.83-.58*rough);
    float glaze=(.047+.55*fres)*(1.-rough)*(.33+.5*(1.-grass));
    if(puddle>.01) {
      vec2 texcoord=gl_FragCoord.xy/screen;
      vec2 offset=(mat3(viewMatrix)*rip).xy*.13;
      vec4 bike=screen.x>0.?textureLod(mirror,texcoord+offset,.61+abs(wave)*1.45):vec4(0.);
      vec3 reflection=sky*(1.-bike.a)+bike.rgb;
      ambient=mix(ambient,reflection,puddle);
      glaze=mix(glaze,.156+.68*fres,puddle);
    }
    result=mix(result,ambient,glaze);
    // Contact darkening remains centred on the two ruts through a turn.
    vec2 a0=vec2(x-axle.x,p.y),a1=vec2(x-axle.y,p.y);
    float tire=ellipse(a0,vec2(.165,.092))+ellipse(a1,vec2(.165,.092));
    float close=ellipse(a0,vec2(.31,.19))+ellipse(a1,vec2(.31,.19));
    float bodyShadow=ellipse(vec2(x+.05,p.y-.055),vec2(.94,.38));
    result*=1.-min(.978,.64*tire+.27*close+.62*bodyShadow);
    float beam=ellipse(vec2(x+2.,p.y),vec2(1.14,.45));
    result+=vec3(.094,.108,.122)*lampOn*beam*(.17+.85*facing);
    float hold=.17*(1.-grass)+.22*stamp*trench+.19*bodyShadow;
    gl_FragColor=vec4(mist(result,world),min(.79,hold+.37*close+.28*tire));
  }`;function Fg(s){let e=new yt(440,250,{generateMipmaps:!0,minFilter:Mt}),t=new se,n=new ut,i=new _e().makeScale(1,-1,1);n.layers.set(Ma),n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1;let r=new it({side:ft,vertexColors:!0,vertexShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        y=(modelMatrix*vec4(position,1.)).y;
        tone=color;
        normal3=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float y;
      varying vec3 normal3,tone;
      void main(){
        if(y<0.)discard;
        float bounce=dot(normal3,normalize(vec3(.58,.8,-1.)));
        gl_FragColor=vec4(.011+tone*(.29+.48*y+.19*bounce),1.);
      }`}),o=new Ye(zb(),new it({lights:!0,uniforms:{...wc.clone(fe.lights),...s,mirror:{value:e.texture},screen:{value:t}},vertexShader:Vb,fragmentShader:Hb}));o.frustumCulled=!1,o.receiveShadow=!0;function a(l,c,u,h,d){t.set(h,d);let f=Math.min(.44,520/Math.max(h,d));e.setSize(Math.ceil(h*f),Math.ceil(d*f)),n.matrixWorld.multiplyMatrices(i,u.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(u.projectionMatrix);let p=l.getRenderTarget(),v=l.shadowMap.needsUpdate;l.shadowMap.needsUpdate=!1,c.overrideMaterial=r,l.setRenderTarget(e),l.render(c,n),c.overrideMaterial=null,l.setRenderTarget(p),l.shadowMap.needsUpdate=v}return{road:o,reflect:a,dispose(){o.geometry.dispose(),o.material.dispose(),e.dispose(),r.dispose()}}}var{cos:ls,sin:Kn,abs:h3,pow:ba}=Math;function Jc(){let s=[],e=[],t=[];return{add(n,i,r,o,a){return e.push(o,a),s.push(n,i,r)/3-1},tri(n,i,r){t.push(n,i,r)},quad(n,i,r,o){t.push(n,i,r,r,o,n)},finish(){let n=new qe;return n.setAttribute("position",new Pe(s,3)),n.setAttribute("uv",new Pe(e,2)),n.setIndex(t),n.computeVertexNormals(),n}}}function Wb(s){let e=Jc(),t=11,n=[[-.46,.65],[.07,.426],[.8,.296],[3,.25],[7,.215],[12,.161],[19,.05]];for(let i=0;i<n.length;i++){let[r,o]=n[i];for(let a=0;a<=t;a++){let l=a/t*tn,c=o*(1+.06*ls(l*3)+.085*Kn(l*5)+.07*Kn(8*l+.22*r)),u=e.add(c*ls(l)+.0023*r*r,r,c*Kn(l)+.06*Kn(r*.4),a/t,r*.47);a&&i&&e.quad(u-t-2,u-1,u,u-t-1)}}for(let i=0;i<17;i++){let r=s()*tn,o=1.6+s()*11,a=.3+s()*.83,l=ls(r),c=Kn(r),u=.028+s()*.05,h=.0023*o*o,d=e.add(h+.1*l,o-u,.1*c,0,0),f=e.add(h+.13*l-u*c,o+u,.13*c+u*l,.07,0),p=e.add(h+.13*l+u*c,o+u,.13*c-u*l,0,.07),v=e.add(h+l*a,o+s()*.65,c*a,.05,.4);e.tri(d,f,v),e.tri(f,p,v),e.tri(p,d,v)}return e.finish()}function Og(s){let e=new $i(1,1),t=e.getAttribute("position");for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+.1*Kn(i*6+o*13)+.18*ls(o*2+4*r+i*2);t.setXYZ(n,i*a+.14*r,.53*(r*a+.32*i-.1),.83*o*a)}return e.computeVertexNormals(),e}function Xb(s){let e=Jc();for(let t=0;t<7;t++){let n=s()*tn,i=.25*s(),r=i*ls(3*n),o=i*Kn(3*n),a=.155+.139*s(),l=.096+.195*s(),c=ls(n)*a,u=Kn(n)*a,h=t%2?[.187,.741,.476,.921]:[.466,.749,.694,.863],[d,f,p,v]=h,g=e.add(r-c,-.035,o-u,d,1-v);e.add(r+c,-.035,o+u,p,1-v),e.add(r+c*.94+u*.47,l,o+u*.94-c*.47,p,1-f),e.add(r-c*.94+u*.47,l,o-u*.94-c*.47,d,1-f),e.quad(g,g+1,g+2,g+3)}return e.finish()}function qb(s){let e=Jc();for(let t=0;t<14;t++){let n=tn*(t+s()*.58)/14,i=.23+s()*.36,r=.29+.38*s(),o=ls(n),a=Kn(n),[l,c,u,h]=t%2?[.07,.229,.093,.955]:[.318,.481,.024,.77],d=.8+s()*.98;for(let f=0;f<=6;f++){let p=f/6,v=i*p,g=r*p*(1.9-p*d)-.03,x=1-ht(h,u,p),_=.056+.048*i,M=e.add(o*v-a*_,g+_*.3,a*v+o*_,l,x);e.add(o*v+a*_,g-_*.3,a*v-o*_,c,x),f&&e.quad(M-2,M-1,M+1,M)}}return e.finish()}function Bg(s){let e=Jc(),t=12;for(let n=0;n<t;n++){let i=.11+n/(t-1),r=.4*(1.12-i)+.082;for(let o=0;o<6;o++){let a=n*2.39+o*tn/6+s()*.36,l=ls(a),c=Kn(a),u=r*(.7+s()*.54),h=u*(1-i*.42),d=.12+.13*i-s()*.19,[f,p,v,g]=o%2?[.652,.961,.432,.823]:[.298,.642,.387,.786];for(let x of[-.57,.57]){let _=.32*u,M=e.add(-l*.035-c*_,i+x*_,-c*.035+l*_,f,1-g);e.add(-l*.035+c*_,i-x*_,-c*.035-l*_,p,1-g),e.add(l*h+c*_,i+d-x*_,c*h-l*_,p,1-v),e.add(l*h-c*_,i+d+x*_,c*h+l*_,f,1-v),e.quad(M,M+1,M+2,M+3)}}}return e.finish()}var kg=`
  varying vec2 tex;
  varying vec3 normal3,location;
  varying float shade,nearFade;
`,Yb=Bi+kg+`
  attribute vec4 origin;
  attribute vec4 variation;
  void main(){
    vec2 root=origin.xy;
    float d=distance(root,cameraPosition.xz);
    #if defined(GRASS) || defined(FERN)
      if(d>13. || d<.95){gl_Position=vec4(3.,3.,3.,1.);return;}
    #endif
    mat2 turn=mat2(variation.x,variation.y,-variation.y,variation.x);
    vec3 local=position*origin.w;
    local.xz=turn*local.xz;
    #if defined(PINE) || defined(FIR)
      local.y*=variation.w;
      local.xz+=local.y*vec2(.064*(variation.z-.85),.04*variation.x);
    #endif
    #if defined(GRASS) || defined(FERN)
      vec2 place=origin.xy+worldOffset;
      float wind=sin(place.x*.850848+place.y+elapsed*2.3)+.4*sin(2.421644*place.x-elapsed*3.4);
      local.x+=wind*.035*max(local.y,0.);
      local.y*=variation.w;
      local*=(1.-smoothstep(8.,13.,d))*smoothstep(.95,2.35,d);
    #endif
    #ifdef ROCK
      local.y*=variation.w;
    #endif
    // Keep a low verge along the sightline to the contact patches. Bias
    // the height, not the roots, so foreground parallax is preserved.
    #if defined(GRASS) || defined(FERN) || defined(ROCK)
      vec2 eye=cameraPosition.xz;
      float u=dot(root,eye)/max(.001,dot(eye,eye));
      float clearance=max(.012,cameraPosition.y*u-origin.z-.164);
      float corridor=(1.-smoothstep(.87,2.2,length(root-eye*u)))*smoothstep(.01,.26,u)*(1.-smoothstep(.92,1.28,u));
      float taper=clamp(clearance/(.53*origin.w*variation.w),.055,1.);
      local.y*=mix(1.,taper,corridor);
    #endif
    shade=variation.z;
    normal3=vec3(turn*normal.xz,normal.y).xzy;
    location=vec3(root.x,origin.z,root.y)+local;
    tex=uv;
    nearFade=smoothstep(.76,1.53,d);
    gl_Position=projectionMatrix*viewMatrix*vec4(location,1.);
  }`,$b=Bi+hr+kg+`
  uniform sampler2D bark,stone,fir,fern,grass;
  void main(){
    vec3 n=normalize(normal3);
    vec3 col;
    vec2 uv=location.xz+worldOffset;
    float pool=.24+.76*canopy(location);
    float l=max(.0,dot(n,sun));
    #ifdef PINE
      vec3 albedo=texture2D(bark,tex).rgb;
      float wet=smoothstep(.04,.77,location.y);
      col=albedo*vec3(.60,.71,.64)*(.19+l*1.42*pool)*(.48+.52*wet);
      col+=vec3(.014,.031,.009)*smoothstep(.59,.85,noise2(uv*5.333333))*(1.-smoothstep(.2,1.9,location.y));
    #endif
    #ifdef ROCK
      col=texture2D(stone,tex).rgb*vec3(.42,.43,.38)*(.29+pool*l);
      col+=vec3(.061)*pow(max(.0,dot(n,normalize(sun+normalize(cameraPosition-location)))),7.)*pool;
      col*=.51+.49*smoothstep(-.4,.74,n.y);
    #endif
    #if defined(GRASS) || defined(FERN) || defined(FIR)
      #ifdef GRASS
        vec4 sampleLeaf=texture2D(grass,tex,-.45);
        float straw=smoothstep(1.02,1.46,shade);
        sampleLeaf.rgb*=mix(vec3(.73,.97,.94),vec3(1.48,1.19,.86),straw);
      #elif defined(FIR)
        vec4 sampleLeaf=texture2D(fir,tex);
        sampleLeaf.rgb*=vec3(.37,.59,.56);
      #else
        vec4 sampleLeaf=texture2D(fern,tex,-.4);
        sampleLeaf.rgb*=vec3(.76,.97,1.12);
      #endif
      if(sampleLeaf.a<.32 || nearFade<.01)discard;
      float glow=max(.0,dot(normalize(location-cameraPosition),sun));
      sampleLeaf.rgb=mix(sampleLeaf.rgb,vec3(dot(sampleLeaf.rgb,vec3(.32,.54,.14))),.22);
      col=sampleLeaf.rgb*(.27+1.32*pow(glow,3.)*pool+abs(dot(n,sun))*.45);
      col*=.48+.65*pool;
    #endif
    gl_FragColor=vec4(mist(col*shade,location),0.);
  }`;function zg(s){let{uniforms:e,track:t}=s,n=as(17761),i=[],r=[],o=new Ai,a=new _e;function l(u,h,d,f){let p=new Js().copy(h);h.dispose(),p.computeBoundingBox();let{min:v,max:g}=p.boundingBox,x=Math.hypot(Math.max(-v.x,g.x),Math.max(-v.z,g.z)),_=[],M=[],S=[];for(let A=0;A<d;A++){let w=n()*96,C=n()<.5?1:-1,[I,D,U]=f(A,w),B=I*C,V=tn*n(),F=I>2.24?Od(w,B):ht(Math.max(0,t.bed(w,B)),Od(w,B),kt(1.34,2.24,I));_.push(w,B,F,D),M.push(ls(V),Kn(V),.57+n()*.74,U);let q=Math.max(1,U)*D;S.push(B+pn(w),F+v.y*q-.03,F+g.y*q+.03,D*x+.061*g.y*q+.015)}let T=new xn(new Float32Array(_.length),4).setUsage(bc),b=new xn(new Float32Array(_.length),4).setUsage(bc);p.setAttribute("origin",T),p.setAttribute("variation",b),p.instanceCount=d;let m=new Ye(p,new it({uniforms:e,side:ft,vertexShader:Yb,fragmentShader:$b,defines:{[u]:1}}));m.frustumCulled=!1,i.push(m);let y=u==="GRASS"||u==="FERN";r.push((A,w,C)=>{let I=T.array,D=b.array,U=A.position,B=0;e:for(let V=0;V<_.length;V+=4){let F=(_[V]+w+48)%96-48,q=S[V]-C;if(!(y&&(F-U.x)**2+(q-U.z)**2>169)){for(let X of o.planes){let J=X.normal;if(J.x*F+J.z*q+J.y*S[V+(J.y<0?1:2)]+X.constant<-S[V+3])continue e}I[B]=F,I[B+1]=q,I[B+2]=_[V+2],I[B+3]=_[V+3],D[B]=M[V],D[B+1]=M[V+1],D[B+2]=M[V+2],D[B+3]=M[V+3],B+=4}}if(p.instanceCount=B/4,m.visible=B!==0,B)for(let V of[T,b])V.clearUpdateRanges(),V.addUpdateRange(0,B),V.needsUpdate=!0})}l("PINE",Wb(n),572,()=>[4.95+n()*29,.31+.98*n(),1.1+n()*.8]),l("ROCK",Og(n),272,()=>{let u=1.6+ba(n(),2)*9;return[u,(.19+.95*n())*ht(.16,1,kt(3.9,5.6,u)),.6+n()]}),l("ROCK",Og(n),966,()=>[.18+n()*1.34,.009+ba(n(),2)*.072,.2+.65*n()]),l("GRASS",Xb(n),3200,(u,h)=>[1.12+.16*Kn(.39*h)+ba(n(),1.73)*4.28,.48+n()*1.21,.56+.83*n()]),l("FERN",qb(n),488,()=>[1.86+n()*4.56,.63+n()*1.19,.55+n()*.6]),l("FIR",Bg(n),214,()=>[4.4+n()*14,.5+ba(n(),1.4)*3.42,.89+n()*.64]),l("FIR",Bg(n),172,()=>[8.3+n()*18,1.4+ba(n(),1.4)*5.97,.94+n()*.55]);function c(u){o.setFromProjectionMatrix(a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let h of r)h(u,e.distanceRun.value,e.worldOffset.value.y)}return{objects:i,cull:c,dispose(){for(let u of i)u.geometry.dispose(),u.material.dispose()}}}var Vg=new L(.43,.903,0).normalize(),Zb=new L(1,0,0),jb=new Set(["BaseFrame025","BaseFrame031","BaseFrame032","BaseFrame033","BaseFrame034","BaseFrame036","BaseFrame049"]),Kb=new Map([["BaseFrame039",1],["BaseFrame040",1],["BaseFrame050",1],["BaseFrame045",0],["BaseFrame046",0],["BaseFrame047",0],["BaseFrame048",0],["BaseFrame055",0]]);function Hg(s,e){let t=s.geometry,n=t.index.array,i=t.attributes.position,r=s.matrixWorld.elements,o=[[],[]],a=e?1:0,l=c=>i.getX(c)*r[a]+i.getY(c)*r[4+a]+i.getZ(c)*r[8+a]+r[12+a]-(e||0);for(let c=0;c<n.length;c+=3){let u=n[c],h=n[c+1],d=n[c+2];o[+(l(u)+l(h)+l(d)>0)].push(u,h,d)}return o.map(c=>{let u=new qe;for(let h of Object.keys(t.attributes))u.setAttribute(h,t.attributes[h].clone());return u.setIndex(c),u})}function Jb(s,e,t,n,i){let r=e.onBeforeCompile,o=e.customProgramCacheKey(),a=n.uniforms;s.customProgramCacheKey=()=>o+"-ride-"+Number(i),s.onBeforeCompile=(l,c)=>{r.call(e,l,c),l.uniforms.studioPanels&&(l.uniforms.studioPanels={value:!1}),Object.assign(l.uniforms,{referencePose:{value:t},earth:a.soil,speck:a.grainMap,sunMap:a.sunMap,worldOffset:a.worldOffset,worn:{value:i?1:0},elapsedMud:a.elapsed});let u=`varying vec3 fixedPosition,rideWorld;
`;l.vertexShader=u+`uniform mat4 referencePose;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        fixedPosition=(referencePose*vec4(position,1.)).xyz;
        rideWorld=(modelMatrix*vec4(position,1.)).xyz;
      `),l.fragmentShader=u+ya+`
      uniform sampler2D earth,speck;
      uniform float worn,elapsedMud;
      float drops(vec2 p,float scale) {
        vec2 cell=p*scale;
        vec4 hash=texture2D(speck,(floor(cell)+.5)/256.);
        float d=distance(fract(cell)-.5,.51*(hash.rg-.5));
        float w=clamp(fwidth(d),.01,.36);
        return (1.-smoothstep(hash.b*.33-w,hash.b*.33+w,d))*smoothstep(.41,.9,hash.a);
      }
    `+l.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 p=fixedPosition;
      vec2 uvClay=p.xy+vec2(.65,.39)*p.z;
      vec2 flow=vec2(uvClay.x-.66*p.y,p.y*.95+p.z*.55);
      vec3 actual=texture2D(earth,uvClay*2.7).rgb;
      float freckles=drops(flow,44.)+.77*drops(uvClay,130.);
      float sediment=drops(uvClay,18.)+.83*drops(flow,29.);
      float field=texture2D(speck,uvClay*.071).r*.52
        +texture2D(speck,uvClay*.22).g*.32+texture2D(speck,uvClay*.53).r*.16;
      float reach=clamp(1.0-p.y*1.52,0.,1.);
      float wheelWell=1.-smoothstep(.0,.32,abs(abs(p.x)-.78));
      float guard=wheelWell*(1.-smoothstep(.34,.77,p.y))*.25;
      float density=.09+.46*reach+guard+.04*min(1.,elapsedMud*.28);
      if(worn>.5) {
        float rad=length(p.xy-vec2(p.x<0.?-.76145:.75955,.286));
        density=.075+.22*smoothstep(.094,.198,rad)+.56*smoothstep(.225,.278,rad);
      }
      float mudMask=smoothstep(.96,1.08,density+.71*field+.31*sediment);
      float stain=max(mudMask,clamp(freckles,0.,1.)*smoothstep(.13,.47,density));
      vec3 dirt=vec3(.041,.022,.009)+actual*vec3(1.24,.91,.7);
      float slick=clamp(1.-rideWorld.y*1.64,.0,.93);
      diffuseColor.rgb=mix(diffuseColor.rgb,dirt*(1.-.48*slick),stain);
      roughnessFactor=mix(roughnessFactor,.58-.32*slick+.17*(field-.5),stain);
      metalnessFactor=mix(metalnessFactor,.016,stain);
      float film=(.68+field)*stain;
      normal=normalize(normal-vec3(dFdx(film),dFdy(film),0.)*.29);
    `).replace("#include <opaque_fragment>",`
      float pool=canopy(rideWorld);
      outgoingLight*=mix(vec3(.701,.751,.82),vec3(1.205,1.128,1.012),pool);
      #include <opaque_fragment>
      if(worn>.5)gl_FragColor.a=2.;
    `)}}function Qb(s,e){let t=as(e),n=new $i(1,1),i=new Ut({roughness:.61,color:16777215});i.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=2.;`)};let r=new $s(n,i,188),o=new Et,a=new Te;for(let l=0;l<r.count;l++){let c=t()*tn,u=t()-.5,h=s-.0035-u*u*.052,d=.0025+.0078*t();o.position.set(h*Wg(c),h*zd(c),.093*u),o.rotation.set(t()*.7,u*.55,c+.2*t()),o.scale.set(d*.68,d*(1.3+1.62*t()),d*(.69+t())),o.updateMatrix(),r.setMatrixAt(l,o.matrix),r.setColorAt(l,a.set("#442f21").multiplyScalar(.42+t()*.75))}return r}function Gg(s,e){let t=s.vehicle,n=new Tt,i=new Tt,r=new Tt,o=new Tt,a=[new Tt,new Tt],l=[new Tt,new Tt],c=[],u=[],h=[],d=[Ns,os],f=.2859+t.root.position.y;e.uniforms.lampOn.value=s.config.light,e.uniforms.lug.value=+(s.config.tyres===10),n.add(i,...a),i.add(r,o),r.position.set(Ns,f,0),o.position.set(.323,f,0);for(let M=0;M<2;M++){a[M].add(l[M]);let S=Qb(f,M+81);l[M].add(S),h.push(S)}let p;function v(M,S,T,b,m=!1){let y=M.material,A=y.name==="LCD"?p=Hc(s.config.light):y.clone(),w=M.matrixWorld.clone();A!==p&&y.name!=="Rear glass"&&Jb(A,y,w,e,b),u.push(A);let C=new Ye(S,A);C.name=M.name,C.matrixAutoUpdate=!1,C.matrix.copy(w),C.receiveShadow=M.receiveShadow;let I=m||[6,7,8,9].includes(M.userData.source)&&M.name!=="CrossFork007_1"||["Handlebar","Mirrors","Instrument"].includes(M.userData.detail)||M.name==="BaseFrame035",D=T!==void 0?(b?l:a)[T]:I?r:jb.has(M.name)?o:i,U=T===void 0?D.position:new L(d[T],f,0);C.matrix.premultiply(new _e().makeTranslation(-U.x,-U.y,0)),D.add(C)}t.pose({left:0,right:0,lid:0});try{t.root.traverseVisible(M=>{if(M.isMesh)if(M.name==="BaseFrame024"||M.name==="BaseFrame052")Hg(M,M.name==="BaseFrame024"?.86:.95).forEach((S,T)=>{c.push(S),v(M,S,void 0,!1,T===1)});else if([10,11].includes(M.userData.source)||M.material.name==="Brake discs")Hg(M).forEach((S,T)=>{c.push(S),v(M,S,T,!0)});else{let S=Kb.get(M.name),T=M.name==="BaseFrame038"?1:M.name==="BaseFrame044"?0:void 0;v(M,M.geometry,S??T,S!==void 0)}})}finally{t.pose(s.current)}let g=[i,r,o,...a,...l].map(Dg).filter(Boolean);function x(M,S){let{front:T,rear:b,lean:m,yaw:y,pitch:A,heave:w,steer:C}=M;p&&ga(p,s.config.light,e.track.speedKmh(S)),n.rotation.y=y,i.rotation.set(m,0,ht((b-T)/(os-Ns),A,.59),"XZY"),i.position.y=ht((T+b)*.5,w,.59),r.quaternion.setFromAxisAngle(Vg,C/Vg.y);let I=b-i.position.y-os*zd(i.rotation.z);o.rotation.z=Math.atan2(I,os-o.position.x);let D=e.track.travel(S)/f%tn;for(let U=0;U<2;U++)a[U].quaternion.setFromAxisAngle(Zb,m),U===0&&a[U].quaternion.multiply(r.quaternion),a[U].position.set(d[U],(U?b:T)+f*Wg(m),f*zd(m)),l[U].rotation.z=D}function _(){p?.map.dispose();for(let M of c)M.dispose();for(let M of u)M.dispose();for(let M of g)M.geometry.dispose(),M.material.dispose();for(let M of h)M.dispose(),M.geometry.dispose(),M.material.dispose()}return{root:n,body:i,rollers:l,supports:a,radius:f,move:x,dispose:_}}var{sin:zd,cos:Wg}=Math;var eS=ya+`
  uniform sampler2D capture,depth;
  uniform vec4 movement;
  uniform vec2 screen;
  uniform vec3 eye,sun,hubA,hubB,spin;
  uniform mat4 velocityToScreen;
  uniform float focus,near,far,aperture,exposure;
  varying vec2 coord;
  varying vec3 ray;
  float noise(vec2 p) {return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  vec3 film(vec3 c) {
    // Smooth shoulder on the sunlit mist. Leave texture in the dark plastics.
    c=max(vec3(.0),c*exposure);
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,vec3(1.075));
    c*=vec3(1.034,1.008,.972);
    vec3 x=max(vec3(0.),c-.003);
    c=x*(2.28*x+.27)/(x*(2.11*x+1.06)+.26);
    vec3 tint=vec3(.0019,.004,.005)*exp(-c*5.2);
    return c+tint;
  }
  vec3 air(vec3 direction,float metres,float seed){
    float toward=max(.0,dot(normalize(direction),sun));
    float reach=min(23.,metres-2.);
    if(reach<=0. || toward<.06)return vec3(0.);
    // Sample the sunlit mist between the lens and the first visible surface.
    // The light shafts line up with the dappled patches on the ground.
    float light=0.;
    for(int i=0;i<8;i++){
      float t=(float(i)+.35+.3*seed)*.125;
      float beam=canopy(eye+direction*(2.+t*reach));
      light+=beam*beam;
    }
    float depth=1.-exp(-.066*reach);
    return vec3(1.,.745,.458)*(.43*toward*toward*toward)*depth*light*.125;
  }
  void main(){
    vec2 uv=coord;
    vec4 center=textureLod(capture,uv,0.);
    float z=texture2D(depth,uv).r;
    float metres=near*far/(far-z*(far-near));
    float off=clamp(1.-center.a,0.,1.);
    float blur=min(1.,abs(1.-focus/metres))*aperture*min(screen.x*1.35,screen.y);
    float radius=blur*off;
    vec4 velocity=movement*off;
    bool wheel=center.a>1.45;
    if(wheel){
      vec3 p=eye+ray*metres;
      vec3 hub=distance(p,hubA)<distance(p,hubB)?hubA:hubB;
      velocity=velocityToScreen*vec4(cross(spin,p-hub),0.);
    }
    vec2 travel=.5*(velocity.xy-(uv*2.-1.)*velocity.w)/max(.08,metres);
    float pixels=length(travel*screen);
    travel*=min(1.,screen.y*.087/max(pixels,1.));
    float seed=noise(gl_FragCoord.xy);
    vec3 color=center.rgb;
    if(pixels+radius>1.){
      // A low-discrepancy disc swept along the projected shutter interval.
      vec2 angle=vec2(cos(seed*6.283),sin(seed*6.283));
      float lod=max(0.,log2(max(.3*radius,.056*pixels)));
      float weight=.42;
      color*=weight;
      for(int i=0;i<10;i++) {
        float t=(float(i)+.5)/10.;
        vec2 shift=angle*sqrt(t)*radius/screen+travel*(fract(t*3.)-.5);
        vec4 tap=textureLod(capture,clamp(uv+shift,vec2(.001),vec2(.999)),lod);
        float k=wheel?smoothstep(1.05,1.56,tap.a):1.-smoothstep(.01,.65,tap.a-center.a);
        color+=tap.rgb*k;
        weight+=k;
        angle=mat2(-.73737,.67549,-.67549,-.73737)*angle;
      }
      color/=weight;
    }
    vec3 fine=textureLod(capture,uv,3.).rgb;
    vec3 bloom=.4*fine+.4*textureLod(capture,uv,5.).rgb+.2*textureLod(capture,uv,7.).rgb;
    color+=.135*max(vec3(0.),bloom-.38)+air(ray,metres,seed);
    vec2 loc=uv-.5;
    color*=1.-.61*dot(loc,loc);
    gl_FragColor=vec4(film(color),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=.0105*(seed-.5);
  }`,Qc=class{constructor(e,{sun:t,sunMap:n,worldOffset:i}){let r=!!e.extensions.has("EXT_color_buffer_float");this.target=new yt(1,1,{type:r?Ot:cn,depthTexture:new In(1,1),generateMipmaps:!0,minFilter:Mt,samples:2}),this.matrix=new _e,this.uniforms={capture:{value:this.target.texture},depth:{value:this.target.depthTexture},screen:{value:new se},movement:{value:new nt},focus:{value:3.8},near:{value:.04},far:{value:85},aperture:{value:.0115},exposure:{value:.874},sun:t,sunMap:n,worldOffset:i,eye:{value:new L},hubA:{value:new L},hubB:{value:new L},spin:{value:new L},velocityToScreen:{value:this.matrix},toWorld:{value:new Ne},tangent:{value:new se}},this.quad=new to(new it({uniforms:this.uniforms,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
        uniform vec2 tangent;
        uniform mat3 toWorld;
        varying vec3 ray;
        void main(){
          coord=uv;
          ray=toWorld*vec3((uv*2.-1.)*tangent,-1.);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:eS}))}shoot(e,t,n,i,r,o,a){let l=this.uniforms,{width:c,height:u}=e.domElement;this.target.setSize(c,u),l.screen.value.set(c,u),l.near.value=n.near,l.far.value=n.far,l.focus.value=i,l.eye.value.copy(n.position),l.toWorld.value.setFromMatrix4(n.matrixWorld),l.tangent.value.set(1/n.projectionMatrix.elements[0],1/n.projectionMatrix.elements[5]),a.supports[0].getWorldPosition(l.hubA.value),a.supports[1].getWorldPosition(l.hubB.value),l.spin.value.set(0,0,1).transformDirection(a.supports[0].matrixWorld).multiplyScalar(o*gi/a.radius/196);let h=-ro(r);this.matrix.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),l.movement.value.set(1,0,(pn(h+.25)-pn(h-.25))*2,0).multiplyScalar(gi*o/136).applyMatrix4(this.matrix),e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),this.quad.render(e)}dispose(){this.target.dispose(),this.quad.material.dispose(),this.quad.dispose()}};function Xg(s){let e=s.root.getObjectByName("Mirrors_mirror")?.material;if(!e)return;let t=new ut(55,2,.08,85),n=new L,i=new L(0,1,0),r=new yt(1,1,{type:Ot,generateMipmaps:!0,minFilter:Mt}),o=new _e,a={value:0};e.onBeforeCompile=c=>{c.uniforms.rearView={value:r.texture},c.uniforms.rearProjection={value:o},c.uniforms.rearStrength=a,c.uniforms.rearOrigin={value:t.position},c.fragmentShader=`
      uniform sampler2D rearView;
      uniform mat4 rearProjection;
      uniform vec3 rearOrigin;
      uniform float rearStrength;
    `+c.fragmentShader.replace("#include <opaque_fragment>",`
      if(rearStrength>0.) {
        vec3 delta=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition-rearOrigin;
        vec3 ray=transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec4 clip=rearProjection*vec4(ray+delta*.14,0.);
        vec2 st=clip.xy/max(.01,clip.w);
        float mask=1.-smoothstep(.72,.985,max(abs(st.x),abs(st.y)));
        vec3 view=textureLod(rearView,.5+.5*st,.6).rgb;
        outgoingLight=mix(outgoingLight,view*vec3(.76,.815,.87),.948*mask*rearStrength);
      }
      #include <opaque_fragment>
    `)};function l(c,u,h){if(a.value=kt(.3,.88,h),!a.value)return;let{studio:{renderer:d},scene:f,forest:p,terrain:v}=c,g=c.w<690?320:560;r.setSize(g,g/2),t.position.set(-.295,1.26+u.heave,u.lean*1.14).applyAxisAngle(i,u.yaw),n.set(1,-.054,0).applyAxisAngle(i,u.yaw).add(t.position),t.lookAt(n),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=d.getRenderTarget(),_=d.shadowMap.needsUpdate,M=v.road.material.uniforms.screen.value;s.root.visible=!1,M.set(-1,-1),d.shadowMap.needsUpdate=!1;try{p.cull(t),d.setRenderTarget(r),d.render(f,t)}finally{d.setRenderTarget(x),d.shadowMap.needsUpdate=_,s.root.visible=!0}}return{render:l,dispose:()=>r.dispose()}}var Vd=Bi+`
  const float speed=${gi.toFixed(5)};
  // Follow the point where a drop actually left the tyre. Both wheels
  // encounter the same water, a wheelbase apart. Gravity is in m/s\xB2.
  vec3 emission(float hub,float age,out float wet) {
    float x=hub+age*speed;
    float s=x-distanceRun;
    float h=bedHeight(bed(vec2(s,0.)).r);
    wet=1.-smoothstep(-.018,.034,h);
    return vec3(x,max(-.012,h-.006),offsetZ(s));
  }
  float groundLevel(vec3 p){
    float s=p.x-distanceRun;
    return max(.0,bedHeight(bed(vec2(s,p.z-offsetZ(s))).r));
  }
`,tS=Vd+`
  attribute vec4 seed,scatter;
  uniform float shutter;
  varying vec3 n,tone,point;
  varying float liquid,boost;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    float rear=step(.5,seed.y);
    float hub=mix(axle.x,axle.y,rear);
    float side=sign(scatter.z-.5);
    float life=.31+.55*scatter.y;
    float age=mod(elapsed+seed.x*life,life);
    float wet;
    vec3 origin=emission(hub,age,wet);
    float cycle=floor(elapsed/life+seed.x);
    vec3 j=fract(seed.yzx*127.258+cycle*vec3(.4761,.7837,.6491));
    float throwPower=.7+.30*wet;
    float jetWeight=smoothstep(.03,.38,wet);
    float flare=step(scatter.x,.31+wet*.38);
    float release=(.18+.74*pow(seed.z,2.1))*(.47+.53*rear);
    float travel=.285*sin(release);
    vec3 peel=vec3(speed*cos(release)*(.68+.49*j.y),
      speed*sin(release)*(.36+.51*scatter.z)*throwPower,side*(.14+1.5*j.x));
    vec3 splash=vec3(-.72+6.6*seed.z,.49+2.99*j.x*j.x,side*(.4+3.1*seed.w));
    vec3 vel=mix(peel,splash*(.56+.51*wet),flare);
    #ifdef AEROSOL
      vel=mix(splash,peel,.39)*vec3(.75,.68,.86);
      flare=1.;
    #endif
    vec3 start=mix(vec3(travel,.285*(1.-cos(release)),side*.039),
                   vec3(mix(-.11,.1,scatter.y),.011,side*.044),flare);
    float live=1.-smoothstep(life*.82,life,age);
    liquid=clamp(wet*(.25+.75*flare+.42*j.z),0.,1.);
    float power=mix(1.,.51+.55*wet,flare)*(.65+.35*rear);
    float drag=(1.-exp(-2.2*age))/2.2;
    vec3 drift=vec3((vel.x-speed)*drag,vel.y*age-4.905*age*age,vel.z*drag);
    vec3 center=origin+start+drift;
    float x=center.x-distanceRun;
    center.z+=lane(x)-lane(origin.x-distanceRun);
    float above=center.y-groundLevel(center);
    float radius=(.0017+.011*pow(scatter.w,4.8))*(1.12-.43*liquid);
    radius*=live*power*smoothstep(-.008,.012,above);
    #ifdef AEROSOL
      radius*=jetWeight;
    #endif
    // Fine droplets can almost disappear on the drier sections of the trail.
    if(scatter.w<.35)radius*=.56+.64*jetWeight;
    if(radius<.00014){
      gl_Position=vec4(3.,3.,3.,1.);
      return;
    }
    vec3 velocity=vec3(speed+(vel.x-speed)*exp(-2.2*age),vel.y-9.81*age,vel.z*exp(-2.2*age));
    float streak=(.09+shutter)*min(radius*3.,length(velocity)*.00136);
    tone=mix(vec3(.009,.004,.001),vec3(.103,.058,.027),j.z*j.z);
    boost=(.42+.69*canopy(center))*(mix(.37,1.18,seed.w)+liquid*.48);
    #ifdef FINE_SPRAY
      // Sub-pixel water beads are analytic ellipsoids. Orient their footprint
      // along the projected 3D velocity and reconstruct a normal per pixel.
      vec3 direction=mat3(viewMatrix)*normalize(velocity);
      vec2 along=normalize(direction.xy+vec2(.0001));
      vec4 view=viewMatrix*vec4(center,1.);
      disc=position.xy;
      n=vec3(along,0.);
      point=center;
      #ifdef AEROSOL
        radius*=.62+.85*seed.z;
      #endif
      view.xy+=along*disc.x*(radius+streak*length(direction.xy))+vec2(-along.y,along.x)*disc.y*radius;
      gl_Position=projectionMatrix*view;
    #else
      vec3 axis=normalize(velocity);
      vec3 across=normalize(cross(axis,vec3(.021,1.,.018)));
      vec3 up=cross(across,axis);
      mat3 align=mat3(axis,up,across);
      vec3 scale=vec3(radius+streak,radius,radius*(.69+.45*seed.z));
      vec3 local=position*scale;
      float spin=seed.w*6.28+age*(11.+36.*seed.z);
      local.yz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*local.yz;
      float rough=(1.-liquid)*.14*sin(16.*position.y+12.*position.x+seed.z*24.);
      point=center+align*local*(1.+rough);
      n=align*(local/(scale*scale));
      gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    #endif
  }`,nS=Vd+`
  varying vec3 n,tone,point;
  varying float liquid,boost;
  #ifdef FINE_SPRAY
    varying vec2 disc;
  #endif
  void main(){
    vec3 N=normalize(n),eye=normalize(cameraPosition-point);
    #ifdef FINE_SPRAY
      float r2=dot(disc,disc);
      if(r2>=1.)discard;
      vec2 v=n.xy*disc.x+vec2(-n.y,n.x)*disc.y;
      N=vec3(v,sqrt(max(.0,1.-r2)))*mat3(viewMatrix);
    #endif
    float b=clamp(dot(N,sun)*.5+.5,0.,1.);
    float rim=pow(1.-clamp(dot(eye,N),0.,1.),2.);
    float highlight=pow(max(0.,dot(N,normalize(eye+sun))),19.);
    float water=pow(liquid,1.5);
    float gleam=smoothstep(.22,.96,N.y)*(.079+.32*water);
    vec3 col=tone*(.41+1.2*b*b);
    col+=vec3(1.,.9,.76)*boost*(highlight*2.7+(.02+.14*water)*rim*b+gleam+.027*water);
    gl_FragColor=vec4(col,.98-.19*liquid);
    #ifdef AEROSOL
      float forward=pow(max(0.,dot(-eye,sun)),2.);
      col+=vec3(1.,.88,.69)*boost*(.24+.84*forward);
      gl_FragColor=vec4(col,(.17+.54*liquid)*(1.-smoothstep(.45,1.,r2)));
    #endif
  }`,iS=Vd+`
  attribute vec2 at;
  varying vec3 point;
  varying vec2 uvJet;
  varying float dirty,depth,life;
  void main(){
    float t=position.x,edge=position.y;
    float age=t*.188;
    float wet;
    float hub=mix(axle.x,axle.y,at.x);
    vec3 start=emission(hub,age,wet);
    float s=start.x-distanceRun;
    float pulse=noise2(vec2(s*5.333333,at.y*1.3));
    float wave=noise2(vec2(s*18.666667,edge*2.+at.x));
    float v=.58+.63*wet;
    float y=(.63+.82*edge+.49*pulse+.44*wave)*age*v-8.72*age*age;
    float expand=.047+age*(.31+edge*2.1)*v;
    float dist=age*speed- .132+age*(.41-3.6*edge)+.086*(wave-.5)*t;
    point=vec3(hub+dist,start.y+y+.004,offsetZ(hub+dist-distanceRun)+at.y*expand);
    point.y+=.068*(wave-.42)*t*edge;
    point.y=mix(max(.0,start.y),point.y,smoothstep(.0,.35,edge));
    point.y*=.7+.3*at.x;
    dirty=wet;
    life=t;
    depth=point.y-groundLevel(point);
    uvJet=vec2(s,edge);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,sS=Bi+hr+`
  varying vec3 point;
  varying vec2 uvJet;
  varying float dirty,depth,life;
  void main(){
    float c=noise2(uvJet*vec2(16.,6.))*.48+noise2(uvJet*vec2(48.,12.))*.33
      +.19*noise2(uvJet*80.);
    float full=c+.14*dirty-.56*uvJet.y-.25*life;
    if(depth<0. || full<.10 || dirty<.025)discard;
    vec3 N=normalize(cross(dFdx(point),dFdy(point)));
    vec3 eye=normalize(cameraPosition-point);
    vec3 ray=reflect(-eye,N);
    float sheen=pow(1.-abs(dot(N,eye)),2.);
    float rim=1.-smoothstep(.09,.17,full);
    vec3 wet=woodSky(ray);
    vec3 brown=mix(vec3(.027,.011,.005),vec3(.119,.059,.022),c);
    vec3 col=mix(brown,wet,.028+sheen*.17+rim*.062);
    col+=vec3(1.,.82,.57)*(.036*rim+.084*sheen)*(.39+.61*canopy(point));
    float alpha=smoothstep(0.,.019,depth)*(.11+.58*dirty+.23*rim)*(1.-smoothstep(.59,1.,life));
    gl_FragColor=vec4(col,alpha);
  }`;function rS(){let s=[],e=[],t=[];for(let i of[0,1])for(let r of[-1,1])for(let o=0;o<=62;o++)for(let a=0;a<=12;a++){let l=s.length/3;s.push(o/62,a/12,0),e.push(i,r),o*a&&t.push(l-14,l-13,l,l,l-1,l-14)}let n=new qe;return n.setAttribute("position",new Pe(s,3)),n.setAttribute("at",new Pe(e,2)),n.setIndex(t),n}function qg(s){let e=as(3777),t={value:1};function n(c,u,h,d={}){let f=d.FINE_SPRAY?new Ei(2,2):new $i(1,1);f.deleteAttribute("uv"),f.deleteAttribute("normal");let p=new Js,v=d.FINE_SPRAY?f:Am(f);p.copy(v),f.dispose(),f!==v&&v.dispose();let g=Float32Array.from({length:c*4},e),x=Float32Array.from({length:c*4},(_,M)=>M%4===3?u+e()*(h-u):e());return p.setAttribute("seed",new xn(g,4)),p.setAttribute("scatter",new xn(x,4)),p.instanceCount=c,new Ye(p,new it({uniforms:{...s,shutter:t},vertexShader:tS,fragmentShader:nS,defines:d,transparent:!!d.AEROSOL,depthWrite:!d.AEROSOL}))}let i=new Ye(rS(),new it({uniforms:s,vertexShader:iS,fragmentShader:sS,transparent:!0,depthWrite:!1,side:ft}));i.material.forceSinglePass=!0;let r=n(5420,0,.78,{FINE_SPRAY:1}),o=n(1110,.78,1),a=n(9200,.15,.64,{FINE_SPRAY:1,AEROSOL:1});a.renderOrder=3;let l=[r,o,i,a];for(let c of l)c.frustumCulled=!1;return{objects:l,shutter:t,dispose(){for(let c of l)c.geometry.dispose(),c.material.dispose()}}}var Yg=Math.PI/180,oS=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s)),oo=[[0,-29,9,1,0,.6],[3,-18,8,.99,0,.6],[5.6,-1,6,1.04,.02,.59],[7.3,18,8,1.12,.08,.54],[8.25,28,8,1.98,.65,.36],[9.18,38,7,2.1,.71,.34],[10.7,53,11,1.04,.02,.58],[12.1,70,19,.954,.125,.578],[14.5,103,49,.985,.18,.55],[16.4,131,31,.974,.09,.59],[18.7,155,13,.97,0,.61],[19.9,166,10,.97,0,.61],[22.8,201,7,1.02,0,.57],[25.8,258,8,1.02,-.02,.58],[28,311,12,.98,0,.61],[30,331,9,1,0,.6]],tu={side:[0,7,1,0,.59],front:[-47,7,1,0,.58],rear:[58,10,1,0,.59],wheel:[22,8,2.17,.77,.34],cockpit:[90,21.5,2,-.375,1.21]};function aS(s){let e=s%30,t=1;for(;oo[t][0]<e;)t++;let n=oo[t-1],i=oo[t],r=i[0]-n[0],o=(e-n[0])/r,a=o*o*(3-2*o);return n.slice(1).map((l,c)=>{let u=i[c+1];if(c>0)return ht(l,u,a);let h=t>1?oo[t-2]:[-2,-49],d=t<oo.length-1?oo[t+1]:[33,342],f=r*(u-h[1])/(i[0]-h[0]),p=r*(d[1]-l)/(d[0]-n[0]);return ht(l,u,a)+o*(1-o)*((1-o)*f-o*p)})}function $g(s,e){let[t,n,i,r,o]=s==="film"?aS(e):tu[s];return{az:t*Yg,el:n*Yg,zoom:i,x:r,y:o,rider:+(s==="cockpit")}}var eu=class{constructor(){this.mode="film",this.current=$g("film",0)}switchTo(e,t=!1){e!=="film"&&!Object.hasOwn(tu,e)||(this.mode=e,this.from=t?null:this.current,this.aim=this.current.az,this.transition=0)}tick(e,t){if(this.mode==="orbit")return this.current;let n=$g(this.mode,e);if(this.from){this.transition=zt(this.transition+t*1.65);let i=this.transition,r=i*i*(3-2*i);this.aim+=oS(this.aim,n.az),n.az=this.aim;for(let o of Object.keys(n))n[o]=ht(this.from[o],n[o],r);i===1&&(this.from=null)}return this.current=n,n}drag(e,t,n=1){this.from=null,this.mode="orbit";let i=this.current;i.az=(i.az-e)%tn,i.el=zt(i.el+t,-.025,1.44);let r=i.zoom;if(i.zoom=zt(i.zoom*n,.82,3.8),i.zoom<r&&r>1){let o=zt((i.zoom-1)/(r-1));i.x*=o,i.y=ht(.6,i.y,o),i.rider*=o}}};var lS=s=>new URL("./forest/"+s+".mp3?v=c125e4dae55f",import.meta.url);async function cS(s,e,t){let n=await fetch(lS(e),{signal:t});if(!n.ok)throw Error("Missing audio");return s.decodeAudioData(await n.arrayBuffer())}function Hd(s,e,t,n){let i=s.createBufferSource(),r=s.createGain(),o=s.createStereoPanner();return i.buffer=e,i.loop=!0,i.connect(r),r.connect(o),o.connect(t),r.gain.value=0,i.start(0,n),{player:i,gain:r.gain,pan:o.pan}}function Gd(s,e,t,n,i=0){let{player:r,gain:o,pan:a}=s;Math.abs(t-(s.level??-1))>.003&&(o.setTargetAtTime(t,e,.044),s.level=t),n!==s.rate&&(r.playbackRate.setTargetAtTime(n,e,.057),s.rate=n),Math.abs(i-(s.balance??-1))>.006&&(a.setTargetAtTime(i,e,.051),s.balance=i)}var ao=class{enabled=!1;async start(){if(this.enabled=!0,this.context){this.active=void 0,await this.context.resume();return}let e=this.token=new AbortController,t=this.context=new AudioContext,n=this.master=t.createGain();n.gain.value=0,n.connect(t.destination),this.loading=!0;let[i,r,o]=await Promise.all([...["rolling","water","wind"].map(a=>cS(t,a,e.signal)),t.resume()]);e.signal.aborted||(this.wheels=[0,1].map(a=>({roll:Hd(t,i,n,a*3.97),spray:Hd(t,r,n,a*2.35)})),this.breeze=Hd(t,o,n,0),this.loading=!1,this.active=void 0)}silence(){this.enabled=!1,this.listen(!1)}listen(e){let t=this.context;!t||this.loading||e===this.active||(this.active=e,clearTimeout(this.timer),e?(t.state!=="running"&&t.resume().catch(()=>{}),this.master.gain.setTargetAtTime(.77,t.currentTime,.054)):(this.master.gain.setTargetAtTime(0,t.currentTime,.014),this.timer=setTimeout(()=>{t.state==="running"&&t.suspend().catch(()=>{})},103)))}update(e){if(!this.wheels||(this.listen(this.enabled&&e.playing&&!e.suspended&&!document.hidden),!this.active))return;let{az:t,x:n,zoom:i}=e.director.current,{wetness:r}=e.world.uniforms,o=this.context.currentTime,a=e.speed**.73,l=Math.min(1,Math.max(0,i-1));for(let c=0;c<2;c++){let u=this.wheels[c],h=c?r.value.y:r.value.x,d=(c?.52:.43)*(1+(c?1:-1)*n*.72),f=Math.cos(t)*((c?.76:-.76)-n)*.51;Gd(u.roll,o,d*(1-.44*h),a*(c?1.048:1.123),f),Gd(u.spray,o,d*(.032+1.23*h*h),a*(c?1.13:1.22),f)}Gd(this.breeze,o,.249-.09*l,.82+.18*e.speed)}dispose(){clearTimeout(this.timer),this.token?.abort(),this.context?.close().catch(()=>{})}};async function Zg(s,e){let{renderer:t}=s,n=await Ig(t,e);if(e?.aborted){n.dispose();return}return new Wd(s,n)}var Wd=class{constructor(e,t){this.studio=e,this.world=t,this.scene=new wi,this.scene.environment=t.environment.texture,this.scene.environmentIntensity=.89,this.camera=new ut(28,1,.04,85),this.sky=Lg(t.uniforms),this.bike=Gg(e,t),this.rearView=Xg(this.bike),this.terrain=Fg(t.uniforms),this.forest=zg(t),this.optics=new Qc(e.renderer,t.uniforms),this.spray=qg(t.uniforms),this.scene.add(this.sky,this.terrain.road,...this.forest.objects,...this.spray.objects,this.bike.root);let n=this.key=new di(16770753,2.4);n.position.copy(t.uniforms.sun.value).multiplyScalar(5),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.layers.set(Ma),n.shadow.radius=4,n.shadow.bias=-38e-5,n.shadow.normalBias=.0023,Object.assign(n.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:10}),n.target.position.y=.6;let i=new di(14150143,1.26);i.position.set(-2.8,4,2.7),this.scene.add(n,n.target,i,new $o(13228262,12820859,.41)),this.time=0,this.playing=!0,this.speed=1,this.quality=1,this.director=new eu,this.foley=new ao,this.tall=e.config.shield===9,this.luggage=e.config.extra>=39||!!e.config.rack,this.exposure=e.renderer.toneMappingExposure,this.look=new L}fit(e=!this.playing){let{canvas:t,renderer:n}=this.studio,i=t.clientWidth,r=t.clientHeight;if(!i||!r||i===this.w&&r===this.h&&this.dpr===devicePixelRatio&&this.still===e)return;this.w=i,this.h=r,this.dpr=devicePixelRatio,this.still=e;let o=e?Math.min(2.4,Math.max(1.52,this.dpr),Math.sqrt(312e4/i/r)):Math.min(2,Math.max(1.12,this.dpr),Math.sqrt(178e4/i/r))*this.quality;n.setDrawingBufferSize(i,r,o),this.camera.aspect=i/r}frameCamera(e,t){let n=this.camera,i=this.w,r=this.h,o=this.director.tick(this.time,t),a=o.rider,l=o.az+e.yaw+a*e.steer*.35,c=o.el+a*e.pitch*.3,u=this.tall?zt(2-o.zoom):0,d=.598+.367*(1-kt(.46,1.42,i/r)),f=ht(3.82,d,a),p=1.69+.8*Math.sqrt(Math.abs(Math.cos(o.az))),v=Math.sin(c)**2,g=i>r?zt((565-r)/270):0,x=1-kt(1.11,2.08,o.zoom),_=Math.sin(o.az)**2*x,M=(this.luggage?.13:0)+.085*kt(1,1.12,o.zoom)*x,S=Math.max((p+.07*u+M)*r/i,2.05+.28*u+.92*v+.31*g+.16*_),T=4*d*Math.max(.51,.938/(i/r)*(.598/d));n.fov=2*Math.atan(ht(S,T,a)/(2*f*o.zoom))*180/Math.PI;let b=.113*_+g*(.034+.032*x),m=this.look.set(o.x,o.y+u*.11+e.heave*.55-b,a*e.lean*.94);m.applyAxisAngle(uS,e.yaw),n.position.set(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(f).add(m),n.lookAt(m),a&&n.rotateZ(-.32*a*e.lean),this.optics.uniforms.aperture.value=ht(.0115,.00175,a),n.updateProjectionMatrix(),n.updateMatrixWorld()}render(e){if(document.hidden)return;let t=this.last?zt((e-this.last)/1e3,0,.079):0;this.playing&&!this.suspended&&(this.time+=t*this.speed,this.load=(this.load??0)*.94+t*.06,this.load>.034&&this.quality>.66?(this.quality*=.83,this.load=0,this.w=null,this.clear=0):this.quality<1&&(this.clear=this.load<.02?this.clear+t:0,this.clear>5&&(this.quality=Math.min(1,this.quality+.085),this.w=null,this.clear=0))),this.last=e,this.fit(),!(!this.w||!this.h)&&(this.draw(this.suspended?0:t),!this.suspended&&(this.playing||this.director.from)&&this.studio.request())}capture(e,t=!1){let{canvas:n}=this.studio;this.fit(!this.playing||!t),this.draw(0);let i=n.width,r=n.height,o=t?Math.min(r,.75*i):r;t||(e.width=i),e.height=Math.round(e.width*o/i),e.getContext("2d").drawImage(n,0,(r-o)*.5,i,o,0,0,e.width,e.height)}draw(e){let{renderer:t,canvas:n}=this.studio,i=gi*this.time,r=this.world.track.pose(i),o=this.world.uniforms;o.distanceRun.value=ro(i),o.worldOffset.value.set(-o.distanceRun.value,pn(-o.distanceRun.value)),o.axle.value.set(r.frontX,r.rearX),o.elapsed.value=this.time,this.spray.shutter.value=this.playing?this.speed:0,o.wetness.value.set(r.wetFront,r.wetRear),this.bike.move(r,i),this.frameCamera(r,e),this.rearView?.render(this,r,this.director.current.rider),this.forest.cull(this.camera),this.foley.update(this),t.toneMappingExposure=1.1,t.shadowMap.needsUpdate=!0,this.terrain.reflect(t,this.scene,this.camera,n.width,n.height),this.optics.shoot(t,this.scene,this.camera,this.camera.position.distanceTo(this.look),i,this.playing?this.speed:0,this.bike)}dispose(){let e=this.studio;e.ride=null,e.w=null,e.renderer.toneMappingExposure=this.exposure,e.renderer.shadowMap.needsUpdate=!0,this.sky.geometry.dispose(),this.sky.material.dispose(),this.rearView?.dispose(),this.key.shadow.dispose(),this.world.dispose(),this.forest.dispose(),this.bike.dispose(),this.terrain.dispose(),this.optics.dispose(),this.spray.dispose(),this.foley.dispose(),e.request()}},uS=new L(0,1,0);function Xd(s){for(let e of["mode","lens","pose","at","rate","paused"])s.searchParams.delete(e);return s}function jg(s,{director:e,speed:t,time:n,playing:i}){let r=Xd(s).searchParams;if(r.set("mode","ride"),e.mode!=="film"&&r.set("lens",e.mode),e.mode==="orbit"){let{az:o,el:a,zoom:l,x:c,y:u,rider:h}=e.current,d=[o,a,l,c,u];h&&d.push(h),r.set("pose",d.map(f=>Number(f.toFixed(5))).join(","))}return r.set("at",String(Number((n%10800).toFixed(3)))),t!==1&&r.set("rate",String(t)),i||r.set("paused","1"),s.href}function Kg(s,e){let t=s.searchParams,n=t.get("lens"),i=Number(t.get("rate")),r=Number(t.get("at"));(i===.25||i===.5)&&(e.speed=i),t.get("paused")==="1"&&(e.playing=!1),Number.isFinite(r)&&r>0&&r<=10800&&(e.time=r);let o=e.director;if(Object.hasOwn(tu,n)&&o.switchTo(n,!0),o.tick(e.time,0),n!=="orbit")return;let a=(t.get("pose")||"").split(",").map(Number);if(a.length!==5&&a.length!==6||!a.every(Number.isFinite))return;let[l,c,u,h,d,f=0]=a,p=zt(f);o.mode="orbit",o.current={az:l%tn,el:zt(c,-.025,1.44),zoom:zt(u,.82,3.8),x:zt(h,-.1-.275*p,.78),y:zt(d,.32,.65+.61*p),rider:p}}var dt=s=>document.querySelector(s),qd=matchMedia("(prefers-reduced-motion: reduce)"),hS=()=>({film:["cinema",k("Cin\xE9ma","Cinema")],side:["profile",k("Profil","Profile")],front:["views",k("Avant","Front")],rear:["chase",k("Arri\xE8re","Rear")],wheel:["wheel",k("Roue","Wheel")],orbit:["orbit",k("Libre","Free")],cockpit:["cockpit",k("Guidon","Cockpit")]});function Jg(s){let e=new URL(location.href);s?e.searchParams.set("mode","ride"):Xd(e),history.replaceState(null,"",e)}function Sa(s,e,t){let n=dt(s);n.setAttribute("aria-label",e),n.dataset.tip=e,n.innerHTML=t}var nu=class{constructor(e,{space:t,panel:n,refresh:i,note:r}){this.studio=e,this.space=t,this.panel=n,this.refresh=i,this.note=r,this.direct=new URL(location.href).searchParams.get("mode")==="ride",this.pointers=new Map,this.attach()}async start(e=!1){let{studio:t}=this;if(this.active||!t.config||t.photo||t.immersive)return;let n=this.active=new AbortController;this.previous=document.activeElement;let i=this.previous?.matches(".ride-entry:focus-visible"),r=dt("meta[name=theme-color]");this.theme=r.content,r.content="#232820",dt("#drawer").hidden||this.panel(null),dt("#tooltip").hidden=!0,document.body.classList.remove("showcase","close-up"),document.body.classList.add("riding","preparing"),dt("#ride-tools").hidden=!1,Jg(!0),this.localise(),e?t.deferStudio=!0:i&&t.canvas.focus({preventScroll:!0});try{let o=await Zg(t,n.signal);if(!o||n.signal.aborted)return;t.ride=o,t.deferStudio=!1,o.playing=!e||!qd.matches,e?Kg(new URL(location.href),o):dn(t.detailKey)&&o.director.switchTo("cockpit",!0),document.body.classList.remove("preparing"),this.localise(),t.request()}catch(o){if(n.signal.aborted)return;console.error(o),this.exit(),this.note(k("Le chemin n\u2019a pas pu \xEAtre charg\xE9. R\xE9essayez dans un instant.","Could not load the trail. Please try again."))}}exit(){this.active?.abort(),this.active=null,this.studio.deferStudio=!1,this.studio.ride?.dispose();let{canvas:e}=this.studio;for(let t of this.pointers.keys())e.hasPointerCapture(t)&&e.releasePointerCapture(t);e.dataset.cursor="",this.pointers.clear(),dt("#ride-tools").hidden=!0,this.menu(!1),document.body.classList.remove("riding","ride-clean","preparing"),dt("meta[name=theme-color]").content=this.theme,dt("#tooltip").hidden=!0,Jg(!1),this.refresh(),this.studio.request(),this.previous?.matches(".ride-entry")?this.previous.focus({preventScroll:!0}):this.studio.canvas.focus({preventScroll:!0})}localise(){if(!this.active)return;let e=this.studio.ride;if(document.title="ANY LUV1 \xB7 "+k("Balade en for\xEAt","Forest ride"),dt("meta[name=description]").content=k("D\xE9couvrez votre ANY LUV1 en mouvement sur un chemin forestier en 3D. Changez de cam\xE9ra ou passez au ralenti.","See your ANY LUV1 in motion on a 3D forest trail. Change cameras or watch in slow motion."),this.studio.canvas.setAttribute("aria-label",k("Balade en for\xEAt. Glissez pour tourner, pincez pour zoomer. Espace pour la pause, \xC9chap pour revenir.","Forest ride. Drag to rotate and pinch to zoom. Space to pause, Escape to return.")),dt("#ride-exit").innerHTML=tt("back")+"Studio",dt("#ride-progress span").textContent=k("Pr\xE9paration de la balade","Preparing ride"),dt("#ride-tray").setAttribute("aria-label",k("Commandes de la balade","Ride controls")),!e)return;let t=document.body.classList.contains("ride-clean");Sa("#ride-play",e.playing?k("Pause","Pause"):k("Lecture","Play"),tt(e.playing?"pause":"play"));let n=cr(e.speed)+"\xD7";Sa("#ride-speed",k("Vitesse de lecture","Playback speed")+" \xB7 "+n,n);let i=e.foley.enabled;Sa("#ride-audio",i?k("Couper le son","Mute"):k("Activer le son","Enable sound"),tt(i?"sound":"muted")),dt("#ride-audio").hidden=!globalThis.AudioContext,dt("#ride-audio").setAttribute("aria-pressed",i),dt("#ride-audio").setAttribute("aria-busy",i&&!!e.foley.loading),Sa("#ride-share",k("Partager la balade","Share ride"),tt("share")),Sa("#ride-clean",t?k("Afficher les commandes","Show controls"):k("Masquer les commandes","Hide controls"),tt(t?"shrink":"full")),dt("#ride-clean").setAttribute("aria-pressed",t),this.cameraLabel()}cameraLabel(){let e=this.studio.ride.director.mode,t=hS(),[n,i]=t[e],r=dt("#ride-shot");r.innerHTML=tt(n)+"<span>"+i+"</span>"+tt("down");let o=dt("#ride-cameras");o.setAttribute("aria-label",k("Cam\xE9ra","Camera")),r.setAttribute("aria-label",k("Cam\xE9ra","Camera")+" \xB7 "+i),o.innerHTML=Object.entries(t).map(([a,[l,c]])=>`
      <button data-ride="shot" data-lens="${a}" aria-pressed="${e===a}">
        ${tt(l)}${c}${e===a?tt("tick"):""}
      </button>`).join("")}menu(e){dt("#ride-cameras").hidden=!e,dt("#ride-shot").setAttribute("aria-expanded",e)}drag(e,t,n){let i=this.studio.ride,r=i.director.mode!=="orbit";i.director.drag(e,t,n),r&&this.cameraLabel(),this.studio.request()}async enableSound(e){try{await e.foley.start()}catch{if(this.studio.ride!==e)return;e.foley.dispose(),e.foley=new ao,this.note(k("Le son est indisponible.","Sound is unavailable."))}this.studio.ride===e&&(e.foley.update(e),this.localise(),this.studio.request())}action(e,t){let n=this.studio.ride;if(!this.active)return;if(e==="exit"){this.exit();return}if(!n)return;let i=!dt("#ride-cameras").hidden;switch(this.menu(!1),e){case"play":n.playing=!n.playing,n.last=void 0;break;case"speed":n.speed=n.speed===1?.5:n.speed===.5?.25:1;break;case"sound":n.foley.enabled?n.foley.silence():this.enableSound(n);break;case"camera":this.menu(!i),i||dt("#ride-cameras [aria-pressed=true]").focus({preventScroll:!0});return;case"shot":t.dataset.lens==="orbit"?this.drag(0,0,1):n.director.switchTo(t.dataset.lens,qd.matches),dt("#ride-shot").focus({preventScroll:!0});break;case"clean":document.body.classList.toggle("ride-clean");break;case"share":n.suspended=!0,n.foley.update(n),this.space.share(jg(new URL(location.href),n)),dt("#modal").addEventListener("close",()=>{n.suspended=!1,n.last=void 0,this.studio.request()},{once:!0});return}n.foley.update(n),this.localise(),this.studio.request()}escape(){dt("#ride-cameras").hidden?document.body.classList.contains("ride-clean")?this.action("clean"):this.exit():(this.menu(!1),dt("#ride-shot").focus({preventScroll:!0}))}attach(){let{canvas:e}=this.studio,t=this.pointers,n=(r,o)=>e.addEventListener(r,a=>{this.active&&(a.stopImmediatePropagation(),this.studio.ride?o(a):r==="keydown"&&a.key==="Escape"&&this.exit())},{capture:!0,passive:!1});n("pointerdown",r=>{if(this.menu(!1),e.setPointerCapture(r.pointerId),e.dataset.cursor="grabbed",t.set(r.pointerId,{x:r.clientX,y:r.clientY,tap:t.size===0}),t.size>1)for(let o of t.values())o.tap=!1}),n("pointermove",r=>{let o=t.get(r.pointerId);if(!o)return;let a=r.clientX,l=r.clientY;if(t.size===1){if(o.tap&&Math.hypot(a-o.x,l-o.y)<4)return;o.tap=!1;let c=3.45/Math.min(e.clientWidth,e.clientHeight);this.drag((a-o.x)*c,(l-o.y)*c*.61)}else{let c=[...t.values()].find(h=>h!==o),u=Math.hypot(a-c.x,l-c.y)/Math.max(Math.hypot(o.x-c.x,o.y-c.y),1);this.drag(0,0,u)}o.x=a,o.y=l});for(let r of["pointerup","pointercancel","lostpointercapture"])n(r,o=>{r==="pointerup"&&t.get(o.pointerId)?.tap&&document.body.classList.contains("ride-clean")&&this.action("clean"),t.delete(o.pointerId),t.size||(e.dataset.cursor="")});n("pointerleave",()=>{}),n("wheel",r=>{r.preventDefault(),this.drag(0,0,Math.exp(-zt(r.deltaY*(r.deltaMode?.03:.00125),-.27,.27)))});let i=r=>{if(!(r.metaKey||r.ctrlKey||r.altKey)){switch(r.key){case"Escape":this.escape();break;case" ":r.repeat||this.action("play");break;case"ArrowLeft":this.drag(-.15,0);break;case"ArrowRight":this.drag(.15,0);break;case"ArrowUp":this.drag(0,.1);break;case"ArrowDown":this.drag(0,-.1);break;case"+":case"=":this.drag(0,0,1.14);break;case"-":this.drag(0,0,.88);break;case"0":case"Home":this.studio.ride.director.switchTo("film",qd.matches),this.cameraLabel(),this.studio.request();break;default:return}r.preventDefault()}};n("keydown",i),window.addEventListener("keydown",r=>{!this.studio.ride||r.target!==document.body||dt("#modal").open||(i(r),r.defaultPrevented&&r.stopPropagation())},!0),dt("#ride-cameras").addEventListener("keydown",r=>{let o={ArrowLeft:-1,ArrowRight:1,ArrowUp:-2,ArrowDown:2}[r.key];if(!o)return;let a=[...dt("#ride-cameras").querySelectorAll("button")];a[(a.indexOf(r.target)+o+a.length)%a.length].focus({preventScroll:!0}),r.preventDefault()}),document.addEventListener("visibilitychange",()=>{let{ride:r}=this.studio;r&&(r.last=void 0,r.foley.update(r),document.hidden||this.studio.request())})}};var Tn=s=>document.querySelector(s),lo=(s,e)=>Tn(s).setAttribute("aria-label",e),dS=()=>k("Dimensions et fiche technique","Dimensions and specifications"),Yd=()=>k("La 3D n\xE9cessite WebGL 2. Ouvrez cette page dans Safari ou Chrome avec l\u2019acc\xE9l\xE9ration graphique activ\xE9e.","This model requires WebGL 2. Open the page in Safari or Chrome with hardware acceleration enabled."),Qg=s=>({gear:k("\xC9quipement","Equipment"),palette:k("Couleurs","Colours"),specs:k("Fiche technique","Specifications")})[s];function wa(s,e,t,n=t){Tn(s).innerHTML=tt(e),Tn(s).dataset.tip=n,lo(s,t)}function $d(s){wa("#expand",s?"shrink":"full",s?k("Afficher les r\xE9glages","Show controls"):k("Agrandir la vue","Expand view")),Tn("#expand").setAttribute("aria-pressed",s)}function iu(s,e){Tn("#inspect").hidden=!s,s&&(wa("#inspect",e?"unzoom":"zoom",e?k("Vue d\u2019ensemble","Show whole bike"):k("Voir la mati\xE8re","Inspect material")),Tn("#inspect").setAttribute("aria-pressed",e))}function e0(s,e){let t={colors:k("Couleurs","Colours"),open:k("Ouvertures","Openings"),gear:k("\xC9quipement","Equipment"),views:e?"Position":k("Vues","Views")};for(let n of document.querySelectorAll("nav button")){let i=n.dataset.tab,r=t[i];n.setAttribute("aria-pressed",i===s),n.getAttribute("aria-label")!==r&&(n.setAttribute("aria-label",r),n.dataset.tip=r,n.innerHTML=tt(e&&i==="views"?"move":i)+`<span>${r}</span>`)}}function su(){document.documentElement.lang=An,document.title="ANY LUV1 \xB7 "+k("Studio 3D","3D Studio"),Tn("meta[name=description]").content=k("Studio 3D ind\xE9pendant de l\u2019ANY LUV1. Choisissez ses finitions, ouvrez le coffre et placez votre moto chez vous en r\xE9alit\xE9 augment\xE9e.","An independent ANY LUV1 3D studio. Choose the finishes, open the storage compartment and place the bike in your space using AR.");for(let s of document.querySelectorAll("[data-lang]"))s.setAttribute("aria-pressed",s.dataset.lang===An);lo(".languages",k("Langue","Language")),lo("#view",k("ANY LUV1 en 3D. Faites glisser pour tourner, pincez pour zoomer. Au clavier, utilisez les fl\xE8ches, plus, moins et la touche d\xE9but.","3D ANY LUV1. Drag to rotate and pinch to zoom. Use the arrow keys, plus, minus or Home on a keyboard.")),lo("#markers",k("Acc\xE8s directs","Quick access")),lo("#controls",k("Personnalisation","Customisation")),lo("nav",k("Configurer le LUV1","Configure the LUV1")),Tn("#loading span").textContent=k("Chargement du LUV1","Loading LUV1"),Tn("#problem p").textContent=Tn("#bottom").hidden?Yd():k("La moto n\u2019a pas pu \xEAtre charg\xE9e.","The bike could not be loaded."),Tn("[data-act=retry]").textContent=k("R\xE9essayer","Try again"),Tn("#place-button").innerHTML=tt("ar")+`<span>${k("Voir chez moi","View in AR")}</span>`;for(let s of document.querySelectorAll(".ride-entry"))s.innerHTML=tt("ride")+k("Balade","Ride"),s.setAttribute("aria-label",k("Balade en for\xEAt","Forest ride"));Tn("#exit-space").textContent=k("Quitter","Exit"),Tn("#xr-quiet").textContent=k("Masquer","Hide"),wa("#reset","reset",k("R\xE9initialiser la configuration","Reset configuration"),k("R\xE9initialiser","Reset")),$d(document.body.classList.contains("showcase")),wa("#spec-button","specs",dS(),k("Fiche technique","Specifications")),wa("#share","share",k("Partager la configuration","Share configuration"),k("Partager","Share"));for(let s of document.querySelectorAll(".close"))s.setAttribute("aria-label",k("Fermer","Close")),s.innerHTML=tt("close")}var Ge=s=>document.querySelector(s),ti=s=>[...document.querySelectorAll(s)],{body:Pt}=document,En=Ge("#drawer"),Dn=Ge("#drawer-content"),co=Ge("#choices"),s0=ti(".pin"),fS=Ge("#overlay"),cs=Ge("#modal"),ie,xi,Ke=Md(location.hash),jd=Ke,Jn="colors",yn="body",ei="main",Kd=0,ru=0,t0=0,n0=0,Zd,Fn,fr=()=>dn(ie?.detailKey),ou=Ge(".brand img");ou.onload=()=>Ge(".brand").classList.add("loaded");ou.complete&&ou.naturalWidth&&ou.onload();function au(s,e=3200){let t=Ge("#note");clearTimeout(t0),t.hidden=!1,t.textContent=s,t0=setTimeout(()=>t.hidden=!0,e)}function Qn(s,e,t){let n=Ge("#tooltip");if(!s||innerWidth<625||cs.open){n.hidden=!0;return}n.hidden=!1,n.textContent=s,n.style.left=Math.min(innerWidth-100,Math.max(100,e))+"px",n.style.top=Math.max(42,t-16)+"px"}function r0(s){let e=s.target.closest("[data-tip]");if(!e||e.matches("nav [aria-pressed=true]")||s.pointerType==="touch")return;let t=e.getBoundingClientRect();Qn(e.dataset.tip,t.x+t.width/2,t.y+9)}document.addEventListener("pointerover",r0);document.addEventListener("focusin",s=>{s.target.matches(":focus-visible")&&r0(s)});for(let s of["pointerout","focusout"])document.addEventListener(s,e=>{e.target.closest("[data-tip]")&&Qn(null)});Dn.addEventListener("scroll",()=>Qn(null),{passive:!0});function o0(s){if(!(!s||s.isConnected)){if(s.matches(".toggle")){Dn.querySelector('.toggle[data-key="'+s.dataset.key+'"]')?.focus({preventScroll:!0});return}if(s.matches(".swatch.more,.finish-title")){Ge(s.matches(".more")?".swatch.more":".finish-title")?.focus({preventScroll:!0});return}for(let e of["tone","range","act","joint","view","value"]){if(!(e in s.dataset))continue;let t=e==="value"?`[data-key="${s.dataset.key}"]`:"";(En.hidden?document:Dn).querySelector(`${e==="joint"?".joint ":""}${t}[data-${e}="${s.dataset[e]}"]:not([hidden])`)?.focus({preventScroll:!0});break}}}function Nn(){let s=document.activeElement;Rs(Ke).includes(yn)||(yn=Rs(Ke)[0]);let e=Pt.dataset.drawer==="gear"?"gear":Jn;if(e0(e,ie?.photo),!!En.hidden){if(co.classList.toggle("enter",co.dataset.kind!==Jn),co.dataset.kind=Jn,co.innerHTML=Jn==="colors"?Qm(Ke,yn):Jn==="open"?tg(Ke):ie?.photo?xi.poseControls():ng(ei,fr()),Jn==="views"&&ie?.config&&!ie.photo&&!ie.immersive){for(let t of ti("[data-view]"))xa(ie,t.firstChild,t.dataset.view);ie.request()}o0(s)}}function uo(s=!1){let e=Pt.dataset.drawer;if(!e)return;Ge("#drawer-title").textContent=Qg(e),iu(e==="palette"&&!ie?.photo&&!ie?.immersive,!!ie?.detailKey);let t=s?0:Dn.scrollTop,n=document.activeElement;if(e==="gear"&&!s&&(Kd=Number(Dn.querySelector("details[open]")?.dataset.group??-1)),e==="gear"&&(Dn.innerHTML=sg(Ke,Kd)),e==="palette"&&(Dn.innerHTML=eg(Ke,yn)),e==="specs"){let i=s?null:ti("#drawer details").map(r=>r.open);Dn.innerHTML=og(ie?.bounds),i&&ti("#drawer details").forEach((r,o)=>r.open=i[o])}Dn.scrollTop=t,o0(n)}function Un(s){s===Pt.dataset.drawer&&(s=null),fr()&&Aa(),s!=="palette"&&ie?.detailKey&&ie.inspect(null,Ke),Qn(null),s?(En.hidden&&(Zd=document.activeElement),Pt.dataset.drawer=s,En.hidden=!1,uo(!0),Ge("#drawer-title").focus({preventScroll:!0}),s==="specs"&&!ie?.photo&&dr()):(En.hidden=!0,delete Pt.dataset.drawer,Zd?.isConnected&&Zd.focus({preventScroll:!0})),Ge("#spec-button").setAttribute("aria-expanded",s==="specs"),ie&&(ie.measuring=s==="specs"&&!ie.photo),Ge("#guides").toggleAttribute("hidden",!ie?.measuring),Nn(),ie?.request()}function a0(s){if(fr()&&(s!=="views"||ie.photo)&&Aa(),s==="gear"){Un("gear");return}Jn=s,En.hidden?Nn():Un(null),ie?.request()}Dn.addEventListener("click",s=>{let e=s.target.closest("summary");e&&requestAnimationFrame(()=>{if(!e.isConnected||!e.parentElement.open)return;let t=e.getBoundingClientRect().top-Dn.getBoundingClientRect().top;Dn.scrollTop+=t})});function pS(s){if(An!==s){if($m(s),Ge("#note").hidden=!0,Ge("#a11y").textContent="",xi?.invalidate(),su(),Fn?.active){Fn.localise();return}Nn(),uo(),ie?.request()}}function l0(){let s=Pt.classList.toggle("showcase");$d(s),ie?.request()}function c0(s){let e=new URL(location.href);s?e.searchParams.set("view",s):e.searchParams.delete("view"),e.href!==location.href&&history.replaceState(null,"",e)}function lu(s,e=!1){if(!ie?.config||ie.photo||ie.immersive||!dn(s))return;En.hidden||Un(null),Qn(null);let t=!fr();if(Jn="views",ei=s,ie.inspect(s,Ke,e),c0(s),t)Nn();else for(let n of ti("[data-view]"))n.setAttribute("aria-pressed",n.dataset.view===ei);Ge("#a11y").textContent=Bt(Es[s][0])}function Aa(){ie.inspect(null,Ke),ei="main",c0(null)}function dr(){let s=fr();s&&Aa(),ie?.detailKey&&(ie.inspect(null,Ke),iu(!0,!1)),ei="main",ie?.view(ei),s&&Nn();for(let e of ti("[data-view]"))e.setAttribute("aria-pressed",e.dataset.view===ei)}function mS(s,e){Ke=Vc(Ke,{[s]:e}),jd=Ke,ie.target[s]=e,ie.current[s]=e,ie.vehicle.pose(ie.current),ie.renderer.shadowMap.needsUpdate=!0,ie.measurePending=!0,ie.request(),xi?.invalidate(),ho(!0)}function ho(s=!1){if(clearTimeout(n0),s){n0=setTimeout(ho,165);return}let e=Fm(Ke);e!==location.hash&&history.replaceState(null,"",location.pathname+location.search+e)}async function us(s,{quiet:e=!1,fromLink:t=!1}={}){if(!ie)return;let n=!ie.config,i=++ru;Ke=Vc(Ke,s),Rs(Ke).includes(yn)||(yn=Rs(Ke)[0]),ie.detailKey&&!fr()&&ie.inspect(yn,Ke),xi?.invalidate(),e||(Nn(),Pt.dataset.drawer!=="specs"&&uo()),Pt.dataset.busy="true";for(let r of ti(".ride-entry"))r.disabled=!0;Ge("#share").disabled=Ge("#place-button").disabled=!0;try{if(!await ie.setConfig(Ke,n)||i!==ru)return;if(jd=Ke,ho(e),n||t){let o=zc(Ke),a=new URL(location.href).searchParams.get("view");dn(a)?lu(a,n):o?fo(o,n):!n&&!ie.photo&&!ie.immersive&&dr()}n&&(Pt.dataset.ready="true",delete Pt.dataset.error,Ge("#problem").hidden=!0,Nn()),Jn==="views"&&Nn(),"panel"in s&&(Ge("#a11y").textContent=Ke.panel===12?k("Deux portes articul\xE9es","Two hinged doors"):k("Panneaux remplac\xE9s","Panels replaced"))}catch(r){if(i!==ru)return;console.error("Chargement du mod\xE8le",r),Ke=jd,ie.config?(au(k("Cette pi\xE8ce n\u2019a pas pu \xEAtre charg\xE9e. R\xE9essayez.","This part could not be loaded. Please try again.")),uo(),Nn()):(Pt.dataset.error="true",Ge("#problem").hidden=!1)}finally{if(i===ru){Pt.dataset.busy="false",Ge("#share").disabled=Ge("#place-button").disabled=!ie.config;for(let r of ti(".ride-entry"))r.disabled=!ie.config;ie.config&&Fn.direct&&(Fn.direct=!1,Fn.start(!0))}}}function fo(s,e=!1){if(ie.photo||ie.immersive)return;let t=ie.current.az,[n,i]=kc[s],r=n*Math.PI/180-t;Object.assign(ie.target,{az:t+Math.atan2(Math.sin(r),Math.cos(r)),el:i*Math.PI/180,zoom:1,px:0,py:0}),e&&Object.assign(ie.current,ie.target),ei="",ie.request()}function u0(s,e=!1){if(Qn(null),!ie||!Ke.panel&&s!=="lid")return;let t=Ke[s]===100?0:100;t&&e&&fo(s),us({[s]:t}),Ge("#a11y").textContent=Bt(Oi[s])+(t?k(" ouverte"," open"):k(" ferm\xE9e"," closed"))}function h0(s,e=!1){Rs(Ke).includes(s)&&(yn=s),ie?.detailKey&&ie.inspect(yn,Ke),Jn="colors",e&&Pt.dataset.drawer!=="palette"?Un("palette"):(Nn(),uo())}function i0(s){dn(s)?lu(s):s in Oi?u0(s):s in pi&&!ie.photo&&!ie.immersive&&(h0(s),!En.hidden&&Pt.dataset.drawer!=="palette"&&Un("palette"))}function d0(s,e,t){Pt.classList.contains("showcase")||(dn(s)?Qn(Bt(Es[s][0]),e,t):s in Oi?Qn(Xc(Oi[s],Ke[s]!==100),e,t):s in pi&&!ie.photo?Qn(k("Couleur","Colour")+" \xB7 "+Bt(pi[s]),e,t):Qn(null))}for(let s of s0)s.onpointerenter=()=>{let e=s.getBoundingClientRect();d0(s.dataset.joint||s.dataset.act,e.x+23,e.y+11)},s.onpointerleave=()=>Qn(null);function gS(s,e){switch(s){case"retry":location.reload();break;case"cockpit":lu("cockpit");break;case"all-views":Aa(),Nn(),Ge('[data-view="cockpit"]')?.focus({preventScroll:!0});break;case"ride":ho(),Fn.start();break;case"place":case"share":s==="place"&&fr()&&(Aa(),Nn()),ho(),xi?.action(s,e);break;case"palette":Un("palette");break;case"expand":l0();break;case"inspect":ie.inspect(ie.detailKey?null:yn,Ke),iu(!0,!!ie.detailKey);break;case"specs":Un("specs");break;case"close":Un(null);break;case"toggle-all":{let t=Ke.left===100&&Ke.right===100&&Ke.lid===100?0:100;!ie.photo&&!ie.immersive&&(t?fo("left"):dr()),us({left:t,right:t,lid:t});break}case"reset":En.hidden||Un(null),yn="body",Jn="colors",Kd=0,dr(),us(Kr);break;case"dismiss":cs.close();break;default:xi?.action(s,e)}}document.addEventListener("click",s=>{let e=s.target.closest("button");if(!e||e.disabled)return;Qn(null);let{tab:t,act:n,joint:i,tone:r,key:o,value:a,view:l,lang:c}=e.dataset;if(e.dataset.ride)Fn.action(e.dataset.ride,e);else if(c)pS(c);else if(t)a0(t);else if(i)u0(i,!e.classList.contains("pin"));else if(n)gS(n,e);else if(r)us({[yn]:r});else if(dn(l))lu(l);else if(l){ei=l,ie.view(ei);for(let u of ti("[data-view]"))u.setAttribute("aria-pressed",u.dataset.view===ei)}else if(o==="zone")h0(a);else if(o){let u=Number(a),h={[o]:u};["floor","shelf","cargo"].includes(o)&&u&&Ke.panel===12&&(h.left=100,fo("left")),o==="top"&&u&&(h.lid=100,fo("lid")),o==="panel"&&(yn="body",!ie.immersive&&!ie.photo&&dr()),o==="pattern"&&u===5&&Pt.dataset.drawer==="palette"&&Un("gear"),us(h)}});function f0(s){let e=s.target.dataset.range;if(!e||!ie||s.key==="Tab")return;let t=Math.cos(ie.target.az);(e==="right"&&t>-.25||e==="left"&&t<.25||e==="lid"&&ie.target.el<.37)&&fo(e)}co.addEventListener("pointerdown",f0);co.addEventListener("keydown",f0);document.addEventListener("input",s=>{let e=s.target;e.dataset.pose&&xi.changePose(e);let t=e.dataset.range;if(t){let n=e.valueAsNumber;Pt.dataset.busy==="true"?us({[t]:n},{quiet:!0}):mS(t,n),e.style.setProperty("--value",n+"%"),e.setAttribute("aria-valuetext",eo(n)),e.parentElement.querySelector(".percent").textContent=eo(n),e.parentElement.querySelector("button").setAttribute("aria-pressed",n>0);let i=Ge("[data-act=toggle-all]");i&&(i.innerHTML=Ed(Ke))}if(e.id==="picker"||e.id==="hex"){let n=e.value.trim().replace(/^#/,"").toLowerCase();if(!/^[\da-f]{6}$/.test(n))return;us({[yn]:n},{quiet:!0}),e.id==="picker"?Ge("#hex").value="#"+n:Ge("#picker").value="#"+n,Ge("#shade").textContent=Bt(Bc[n])||"#"+n.toUpperCase();for(let i of ti(".options"))i.style.setProperty("--tone","#"+Ke.body);for(let i of ti(".palette.full button"))i.setAttribute("aria-pressed",i.dataset.tone===n);Dn.querySelector("[data-key=zone][aria-pressed=true] i")?.style.setProperty("--tone","#"+n)}});document.addEventListener("change",s=>{(s.target.dataset.range||s.target.id==="picker"||s.target.id==="hex")&&ho(),s.target.id==="hex"&&(s.target.value="#"+Ke[yn])});document.addEventListener("keydown",s=>{if(!(s.key!=="Escape"||cs.open)){if(Fn?.active){Fn.escape();return}En.hidden?Pt.classList.contains("showcase")?l0():ie?.photo?xi.action("exit-space"):dr():Un(null)}});cs.addEventListener("click",s=>{if(s.target!==cs)return;let e=cs.getBoundingClientRect();(s.clientX<e.left||s.clientY<e.top||s.clientX>e.right||s.clientY>e.bottom)&&cs.close()});window.addEventListener("hashchange",async()=>{let s=Fn?.active;s&&Fn.exit(),await us(Md(location.hash),{fromLink:!0}),s&&Fn.start(!0)});new ResizeObserver(()=>{En.hidden||Pt.style.setProperty("--sheet",En.offsetHeight+"px")}).observe(En);new ResizeObserver(()=>{let s=Ge("#controls").offsetHeight;s>0&&Pt.style.setProperty("--controls-h",s+"px")}).observe(Ge("#controls"));function xS(){su();try{ie=new jc(Ge("#view"),Ge("#aperture")),xi=new Kc(ie,{state:()=>Ke,note:au,selectTab:a0,panel:Un,tap:i0,overlay:fS,modal:cs}),Fn=new nu(ie,{space:xi,panel:Un,note:au,refresh(){su(),Nn(),uo()}})}catch(s){console.error(s),Ge("#problem p").textContent=Yd(),Ge("#problem").hidden=!1,Pt.dataset.error="true",Ge("#bottom").hidden=!0;return}ie.ontap=i0,ie.onhome=dr,ie.onhint=d0,ie.onorbit=()=>{ei="";for(let s of ti("[data-view]"))s.setAttribute("aria-pressed","false")},ie.onmeasure=s=>{Ge("#measurements")&&(Ge("#measurements").innerHTML=Rd(s))},ie.onframe=()=>{Pt.classList.toggle("close-up",!ie.photo&&(ie.current.zoom>1.125||ie.current.detail>.16)),ie.photo&&Jn==="views"&&xi.syncPose(),ag(ie,s0,!!ie.config&&!ie.pointer.size&&!ie.photo&&En.hidden&&!cs.open&&!Pt.classList.contains("showcase")),ie.measuring&&(Ge("#guides").innerHTML=lg(ie))},Ge("#view").addEventListener("webglcontextlost",s=>{s.preventDefault(),au(k("La vue 3D est interrompue. R\xE9ouverture en cours\u2026","3D view interrupted. Reopening\u2026"))}),Ge("#view").addEventListener("webglcontextrestored",()=>location.reload()),us({})}xS();
