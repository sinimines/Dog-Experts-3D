(()=>{var Ku=0,Vc=1,$u=2;var aa=1,ju=2,ar=3,Oi=0,Jt=1,Bn=2,cs=0,or=1,lr=2,Wc=3,Xc=4,Qu=5;var hs=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,qc=204,Yc=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,co=0,ho=1,uo=2,Gs=3,fo=4,po=5,mo=6,go=7,Zo=0,_d=1,xd=2,ci=0,Zc=1,Jc=2,Kc=3,$c=4,jc=5,Qc=6,eh=7;var th=300,bi=301,Bi=302,oa=303,la=304,Vs=1e3,ii=1001,_o=1002,bt=1003,Jo=1004;var nh=1005;var Gt=1006,vd=1007;var Si=1008;var pn=1009,ih=1010,sh=1011,cr=1012,Ko=1013,Kn=1014,cn=1015,$n=1016,$o=1017,jo=1018,us=1020,rh=35902,ah=35899,oh=1021,lh=1022,Sn=1023,ri=1026,hi=1027,Qo=1028,el=1029,zi=1030,tl=1031;var nl=1033,ca=33776,ha=33777,ua=33778,da=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,fa=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,vl=37814,yl=37815,Ml=37816,bl=37817,Sl=37818,Tl=37819,wl=37820,El=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,pa=36285,Ll=36286;var Nr=2300,xo=2301,ao=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var yd=3200;var ma=0,Md=1,jn="",Ht="srgb",Ur="srgb-linear",Fr="linear",ot="srgb";var oo=7680;var bd=519,Sd=512,Td=513,wd=514,ch=515,Ed=516,Ad=517,hh=518,uh=519,dh=35044;var fh="300 es",Un=2e3,Ws=2001;function pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mp.Float16Array=Float16Array);function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=Xs("canvas");return i.style.display="block",i}var uu={},qs=null;function Or(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function Cd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Cd(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=Cd(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in uu||(uu[e]=!0,Oe(...i))}function Pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Id={[co]:co,[uo]:mo,[fo]:fo,[Gs]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Gs},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,vo=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function _p(i,e){return(i%e+e)%e}function ac(i,e,t){return(1-t)*i+t*e}function Dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let _=l*u+c*f+h*g+d*x;_<0&&(u=-u,f=-f,g=-g,x=-x,_=-_);let p=1-o;if(_<.9995){let b=Math.acos(_),v=Math.sin(b);p=Math.sin(p*b)/v,o=Math.sin(o*b)/v,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new N,du=new yn,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],_=s[3],p=s[6],b=s[1],v=s[4],S=s[7],w=s[2],y=s[5],m=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*_+o*v+l*y,r[6]=a*p+o*S+l*m,r[1]=c*x+h*b+d*w,r[4]=c*_+h*v+d*y,r[7]=c*p+h*S+d*m,r[2]=u*x+f*b+g*w,r[5]=u*_+f*v+g*y,r[8]=u*p+f*S+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ze,fu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ur]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var et=xp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Xs("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var yp=0,hc=new N,Vt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=Gt,a=Si,o=Sn,l=pn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ds(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=th;Vt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(f+1)/2,w=(p+1)/2,y=(h+u)/4,m=(d+x)/4,E=(g+_)/4;return v>S&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=y/n,r=m/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((_-g)*(_-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(_-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,_)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,bp)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ai.crossVectors(n,xn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ai.crossVectors(n,xn)),Ai.normalize(),Ca.crossVectors(xn,Ai),s[0]=Ai.x,s[4]=Ca.x,s[8]=xn.x,s[1]=Ai.y,s[5]=Ca.y,s[9]=xn.y,s[2]=Ai.z,s[6]=Ca.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],_=n[10],p=n[14],b=n[3],v=n[7],S=n[11],w=n[15],y=s[0],m=s[4],E=s[8],I=s[12],R=s[1],P=s[5],F=s[9],L=s[13],O=s[2],G=s[6],W=s[10],H=s[14],$=s[3],X=s[7],j=s[11],pe=s[15];return r[0]=a*y+o*R+l*O+c*$,r[4]=a*m+o*P+l*G+c*X,r[8]=a*E+o*F+l*W+c*j,r[12]=a*I+o*L+l*H+c*pe,r[1]=h*y+d*R+u*O+f*$,r[5]=h*m+d*P+u*G+f*X,r[9]=h*E+d*F+u*W+f*j,r[13]=h*I+d*L+u*H+f*pe,r[2]=g*y+x*R+_*O+p*$,r[6]=g*m+x*P+_*G+p*X,r[10]=g*E+x*F+_*W+p*j,r[14]=g*I+x*L+_*H+p*pe,r[3]=b*y+v*R+S*O+w*$,r[7]=b*m+v*P+S*G+w*X,r[11]=b*E+v*F+S*W+w*j,r[15]=b*I+v*L+S*H+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],_=e[11],p=e[15],b=l*f-c*u,v=o*f-c*d,S=o*u-l*d,w=a*f-c*h,y=a*u-l*h,m=a*d-o*h;return t*(x*b-_*v+p*S)-n*(g*b-_*w+p*y)+s*(g*v-x*w+p*m)-r*(g*S-x*y+_*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],_=e[14],p=e[15],b=t*o-n*a,v=t*l-s*a,S=t*c-r*a,w=n*l-s*o,y=n*c-r*o,m=s*c-r*l,E=h*x-d*g,I=h*_-u*g,R=h*p-f*g,P=d*_-u*x,F=d*p-f*x,L=u*p-f*_,O=b*L-v*F+S*P+w*R-y*I+m*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*L-l*F+c*P)*G,e[1]=(s*F-n*L-r*P)*G,e[2]=(x*m-_*y+p*w)*G,e[3]=(u*y-d*m-f*w)*G,e[4]=(l*R-a*L-c*I)*G,e[5]=(t*L-s*R+r*I)*G,e[6]=(_*S-g*m-p*v)*G,e[7]=(h*m-u*S+f*v)*G,e[8]=(a*F-o*R+c*E)*G,e[9]=(n*R-t*F-r*E)*G,e[10]=(g*y-x*S+p*b)*G,e[11]=(d*S-h*y-f*b)*G,e[12]=(o*I-a*P-l*E)*G,e[13]=(t*P-n*I+s*E)*G,e[14]=(x*v-g*w-_*b)*G,e[15]=(h*w-d*v+u*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,_=a*d,p=o*d,b=l*c,v=l*h,S=l*d,w=n.x,y=n.y,m=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+S)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(f-S)*y,s[5]=(1-(u+p))*y,s[6]=(_+b)*y,s[7]=0,s[8]=(g+v)*m,s[9]=(_-b)*m,s[10]=(1-(u+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Un)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ws)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Un)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ws)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new N,Wn=new Ye,Mp=new N(0,0,0),bp=new N(1,1,1),Ai=new N,Ca=new N,xn=new N,mu=new Ye,gu=new yn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,_u=new N,Ts=new yn,pi=new Ye,Pa=new N,Sr=new N,Tp=new N,wp=new yn,xu=new N(1,0,0),vu=new N(0,1,0),yu=new N(0,0,1),Mu={type:"added"},Ep={type:"removed"},ws={type:"childadded",child:null},uc={type:"childremoved",child:null},dc=!0,fc=!0,nn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new oi,n=new yn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ze}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Sr,Pa,this.up):pi.lookAt(Pa,Sr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(pi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),ws.child=e,this.dispatchEvent(ws),ws.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=e}};nn.DEFAULT_UP=new N(0,1,0);var Ft=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),p=this._getHandJoint(c,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=_p(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return et.workingToColorSpace(en.copy(this),e),Math.round($e(en.r*255,0,255))*65536+Math.round($e(en.g*255,0,255))*256+Math.round($e(en.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ht){et.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Qi),Xn.s===0&&(Xn.h=Qi.h),Qi.s===0&&(Qi.h=Xn.h);let n=ac(Xn.h,Qi.h,t),s=ac(Xn.s,Qi.s,t),r=ac(Xn.l,Qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Le;Le.NAMES=Nd;var zr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new N,mi=new N,mc=new N,gi=new N,Es=new N,As=new N,bu=new N,gc=new N,_c=new N,xc=new N,vc=new pt,yc=new pt,Mc=new pt,Ks=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),mi.subVectors(n,t),mc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(mi),l=qn.dot(mc),c=mi.dot(mi),h=mi.dot(mc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),mi.subVectors(e,t),qn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),As.subVectors(r,n),gc.subVectors(e,n);let l=Es.dot(gc),c=As.dot(gc);if(l<=0&&c<=0)return t.copy(n);_c.subVectors(e,s);let h=Es.dot(_c),d=As.dot(_c);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Es,a);xc.subVectors(e,r);let f=Es.dot(xc),g=As.dot(xc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(As,o);let _=h*g-f*d;if(_<=0&&d-h>=0&&f-g>=0)return bu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(bu,o);let p=1/(_+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(Es,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),La.subVectors(this.max,Tr),Rs.subVectors(e.a,Tr),Cs.subVectors(e.b,Tr),Ps.subVectors(e.c,Tr),!bc(Rp,Rs,Cs,Ps,La)))return!1;Ri.subVectors(Cs,Rs),Ci.subVectors(Ps,Cs),es.subVectors(Rs,Ps);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-es.z,es.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,es.z,0,-es.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-es.y,es.x,0];return bc(t,Rs,Cs,Ps,La)?(Da.crossVectors(Ri,Ci),t=[Da.x,Da.y,Da.z],bc(t,Rs,Cs,Ps,La)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new N,new N,new N,new N,new N,new N,new N,new N],Yn=new N,Ia=new li,Rs=new N,Cs=new N,Ps=new N,Ri=new N,Ci=new N,es=new N,Tr=new N,La=new N,Da=new N,ts=new N,Rp=[1,0,0,0,1,0,0,0,1];function bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new N,Na=new Se,Cp=0,Mt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dd(e,this.array)}};var kr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pp=new li,wr=new N,Sc=new N,yi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Sc)),this.expandByPoint(wr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,Nn=new Ye,Tc=new nn,Is=new N,vn=new li,Er=new li,ti=new N,Ua=new N,Fa=new N,Et=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pp(e)?Hr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,vn.min),Fa.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(vn.min,Er.min),Fa.addVectors(vn.max,Er.max),vn.expandByPoint(Ua),vn.expandByPoint(Fa)):(vn.expandByPoint(Er.min),vn.expandByPoint(Er.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(e,c),ti.add(Is)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,d=new N,u=new N,f=new Se,g=new Se,x=new Se,_=new N,p=new N;function b(I,R,P){c[I]=c[R]=c[P]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(F),o[I].add(_),o[R].add(_),o[P].add(_),l[I].add(p),l[R].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,R=v.length;I<R;++I){let P=v[I],F=P.start,L=P.count;for(let O=F,G=Math.min(e.count,F+L);O<G;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new N,w=new N,y=new N,m=new N;function E(I){y.fromBufferAttribute(s,I),m.copy(y);let R=o[I];S.copy(R),S.sub(y.multiplyScalar(y.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),w.crossVectors(m,R);let F=w.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),_=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Mt(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Su(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ln=new N,Gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dd(e,this.data.array)}},wc=new N,Lp=new N,Dp=new ze,Zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Np=0,Jn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=or,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls,Ar=new N,Ds=new N,Ns=new N,Us=new Se,Rr=new Se,Ud=new Ye,Oa=new N,Cr=new N,Ba=new N,Tu=new Se,Ec=new Se,wu=new Se,$s=class extends nn{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Gr(n,3,0,!1)),Ls.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;za(Oa.set(-.5,-.5,0),Ns,a,Ds,s,r),za(Cr.set(.5,-.5,0),Ns,a,Ds,s,r),za(Ba.set(.5,.5,0),Ns,a,Ds,s,r),Tu.set(0,0),Ec.set(1,0),wu.set(1,1);let o=e.ray.intersectTriangle(Oa,Cr,Ba,!1,Ar);if(o===null&&(za(Cr.set(-.5,.5,0),Ns,a,Ds,s,r),Ec.set(0,1),o=e.ray.intersectTriangle(Oa,Ba,Cr,!1,Ar),o===null))return;let l=e.ray.origin.distanceTo(Ar);l<e.near||l>e.far||t.push({distance:l,point:Ar.clone(),uv:Ks.getInterpolation(Ar,Oa,Cr,Ba,Tu,Ec,wu,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function za(i,e,t,n,s,r){Us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Us.x-s*Us.y,Rr.y=s*Us.x+r*Us.y):Rr.copy(Us),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Ud)}var xi=new N,Ac=new N,ka=new N,Ha=new N,js=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Ha.dot(this.direction),l=-Ha.dot(ka),c=Ha.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ac).addScaledVector(ka,u),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,_=t.z-a.z,p=n.x-a.x,b=n.y-a.y,v=n.z-a.z,S=Math.abs(l),w=Math.abs(c),y=Math.abs(h),m,E,I,R,P,F,L,O,G,W,H,$;if(S>=w&&S>=y?(I=l,F=d,G=g,$=p,l>=0?(m=c,E=h,R=u,P=f,L=x,O=_,W=b,H=v):(m=h,E=c,R=f,P=u,L=_,O=x,W=v,H=b)):w>=y?(I=c,F=u,G=x,$=b,c>=0?(m=h,E=l,R=f,P=d,L=_,O=g,W=v,H=p):(m=l,E=h,R=d,P=f,L=g,O=_,W=p,H=v)):(I=h,F=f,G=_,$=v,h>=0?(m=l,E=c,R=d,P=u,L=g,O=x,W=p,H=b):(m=c,E=l,R=u,P=d,L=x,O=g,W=b,H=p)),I===0)return null;let X=m/I,j=E/I,pe=1/I,ye=R-X*F,We=P-j*F,Z=L-X*G,fe=O-j*G,be=W-X*$,Pe=H-j*$,xe=be*fe-Pe*Z,Ge=ye*Pe-We*be,Ct=Z*We-fe*ye;if(s){if(xe<0||Ge<0||Ct<0)return null}else if((xe<0||Ge<0||Ct<0)&&(xe>0||Ge>0||Ct>0))return null;let Ne=xe+Ge+Ct;if(Ne===0)return null;let ht=pe*(xe*F+Ge*G+Ct*$);return(Ne>0?ht<0:ht>0)?null:this.at(ht/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new Ye,ns=new js,Ga=new yi,Au=new N,Va=new N,Wa=new N,Xa=new N,Ru=new N,Cu=new N,Pu=new N,qa=new Se,Ya=new Se,Za=new Se,Rc=new pt,Ja=new pt,Iu=new N,Ka=new N,lt=class extends nn{constructor(e=new Et,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Rc.fromBufferAttribute(a[c],t),o?Ja.addScaledVector(Rc,d):Ja.addScaledVector(Rc.sub(n),d))}n.add(Ja)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Ga.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ga,Au)===null||ns.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let _=u[g],p=a[_.materialIndex],b=Math.max(_.start,f.start),v=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let S=b,w=v;S<w;S+=3){let y=o.getX(S),m=o.getX(S+1),E=o.getX(S+2);s=$a(this,p,e,n,c,h,d,y,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let _=g,p=x;_<p;_+=3){let b=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=$a(this,a,e,n,c,h,d,b,v,S),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let _=u[g],p=a[_.materialIndex],b=Math.max(_.start,f.start),v=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let S=b,w=v;S<w;S+=3){let y=S,m=S+1,E=S+2;s=$a(this,p,e,n,c,h,d,y,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=g,p=x;_<p;_+=3){let b=_,v=_+1,S=_+2;s=$a(this,a,e,n,c,h,d,b,v,S),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Up(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Va),i.getVertexAttribute("position",l,Wa),i.getVertexAttribute("position",c,Xa);let h=Up(i,e,t,n,Va,Wa,Xa,Iu);if(h){let d=new N;Ks.getBarycoord(Iu,Va,Wa,Xa,d),s&&(i.getVertexAttribute("uv",o,qa),i.getVertexAttribute("uv",l,Ya),i.getVertexAttribute("uv",c,Za),h.uv=new Se().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z)),r&&(i.getVertexAttribute("uv1",o,qa),i.getVertexAttribute("uv1",l,Ya),i.getVertexAttribute("uv1",c,Za),h.uv1=new Se().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z)),a&&(i.getVertexAttribute("normal",o,Ru),i.getVertexAttribute("normal",l,Cu),i.getVertexAttribute("normal",c,Pu),h.normal=new N().addScaledVector(Ru,d.x).addScaledVector(Cu,d.y).addScaledVector(Pu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ks.getNormal(Va,Wa,Xa,u.normal),h.face=u,h.barycoord=d}return h}var Ii=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,h=bt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ye,Lu=new Ye,ja=[],Du=new li,Fp=new Ye,Pr=new lt,Ir=new yi,Qs=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Du.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Ir.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Lu.multiplyMatrices(n,Fs),Pr.matrixWorld=Lu,Pr.raycast(e,ja);for(let a=0,o=ja.length;a<o;a++){let l=ja[a];l.instanceId=r,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,Qo,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new yi,Op=new Se(.5,.5),Qa=new N,Li=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],_=r[10],p=r[11],b=r[12],v=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-b).normalize(),s[1].setComponents(c+a,f+h,p+g,w+b).normalize(),s[2].setComponents(c+o,f+d,p+x,w+v).normalize(),s[3].setComponents(c-o,f-d,p-x,w-v).normalize(),n)s[4].setComponents(l,u,_,S).normalize(),s[5].setComponents(c-l,f-u,p-_,w-S).normalize();else if(s[4].setComponents(c-l,f-u,p-_,w-S).normalize(),t===Un)s[5].setComponents(c+l,f+u,p+_,w+S).normalize();else if(t===Ws)s[5].setComponents(l,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Op.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new Ye,To=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wo=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new Ye,Oc=new js,eo=new yi,to=new N,er=class extends nn{constructor(e=new Et,t=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Uu.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(Uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){let _=c.getX(g);to.fromBufferAttribute(d,_),Fu(to,_,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)to.fromBufferAttribute(d,g),Fu(to,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(i,e,t,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<t){let l=new N;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wr=class extends Vt{constructor(e=[],t=bi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xr=class extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends Vt{constructor(e,t,n=Kn,s,r,a,o=bt,l=bt,c,h=ri,d=1){if(h!==ri&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qr=class extends Mi{constructor(e,t=Kn,n=bi,s,r,a=bt,o=bt,l,c=ri){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function g(x,_,p,b,v,S,w,y,m,E,I){let R=S/m,P=w/E,F=S/2,L=w/2,O=y/2,G=m+1,W=E+1,H=0,$=0,X=new N;for(let j=0;j<W;j++){let pe=j*P-L;for(let ye=0;ye<G;ye++){let We=ye*R-F;X[x]=We*b,X[_]=pe*v,X[p]=O,c.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[p]=y>0?1:-1,h.push(X.x,X.y,X.z),d.push(ye/m),d.push(1-j/E),H+=1}}for(let j=0;j<E;j++)for(let pe=0;pe<m;pe++){let ye=u+pe+G*j,We=u+pe+G*(j+1),Z=u+(pe+1)+G*(j+1),fe=u+(pe+1)+G*j;l.push(ye,We,fe),l.push(We,Z,fe),$+=6}o.addGroup(f,$,I),f+=$,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rs=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Eo=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],_=n/2,p=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function b(){let S=new N,w=new N,y=0,m=(t-e)/n;for(let E=0;E<=r;E++){let I=[],R=E/r,P=R*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,O=L*l+o,G=Math.sin(O),W=Math.cos(O);w.x=P*G,w.y=-R*n+_,w.z=P*W,d.push(w.x,w.y,w.z),S.set(G,m,W).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-R),I.push(g++)}x.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let R=x[I][E],P=x[I+1][E],F=x[I+1][E+1],L=x[I][E+1];(e>0||I!==0)&&(h.push(R,P,L),y+=3),(t>0||I!==r-1)&&(h.push(P,F,L),y+=3)}c.addGroup(p,y,0),p+=y}function v(S){let w=g,y=new Se,m=new N,E=0,I=S===!0?e:t,R=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,_*R,0),u.push(0,R,0),f.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),W=Math.sin(O);m.x=I*W,m.y=_*R,m.z=I*G,d.push(m.x,m.y,m.z),u.push(0,R,0),y.x=G*.5+.5,y.y=W*.5*R+.5,f.push(y.x,y.y),g++}for(let F=0;F<s;F++){let L=w+F,O=P+F;S===!0?h.push(O,O+1,L):h.push(O+1,O,L),E+=3}c.addGroup(p,E,S===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class i extends Eo{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ye;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends Jr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ou=new N,Bu=new N,Cc=new ph,Pc=new ph,Ic=new ph,tr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),c=Bu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),Cc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,_),Pc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,_),Ic.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,_)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Bp(i,e){let t=1-i;return t*t*e}function zp(i,e){return 2*(1-i)*i*e}function kp(i,e){return i*i*e}function Lr(i,e,t,n){return Bp(i,e)+zp(i,t)+kp(i,n)}function Hp(i,e){let t=1-i;return t*t*t*e}function Gp(i,e){let t=1-i;return 3*t*t*i*e}function Vp(i,e){return 3*(1-i)*i*i*e}function Wp(i,e){return i*i*i*e}function Dr(i,e,t,n,s){return Hp(i,e)+Gp(i,t)+Vp(i,n)+Wp(i,s)}var Ro=class extends Fn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Fn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y),Dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Fn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Fn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Fn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Fn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y),Lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(zu(o,l.x,c.x,h.x,d.x),zu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Xp=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:tr,CubicBezierCurve:Ro,CubicBezierCurve3:Co,EllipseCurve:Jr,LineCurve:Po,LineCurve3:Io,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Kr,SplineCurve:Do});var On=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],x=[],_=[];for(let p=0;p<h;p++){let b=p*u-a;for(let v=0;v<c;v++){let S=v*d-r;g.push(S,-b,0),x.push(0,0,1),_.push(v/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let v=b+c*p,S=b+c*(p+1),w=b+1+c*(p+1),y=b+1+c*p;f.push(v,S,y),f.push(S,w,y)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var as=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],g=[],x=[],_=[];for(let p=0;p<=n;p++){let b=[],v=p/n,S=a+v*o,w=e*Math.cos(S),y=Math.sqrt(e*e-w*w),m=0;p===0&&a===0?m=.5/t:p===n&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let I=E/t,R=s+I*r;d.x=-y*Math.cos(R),d.y=w,d.z=y*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),_.push(I+m,1-v),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let v=h[p][b+1],S=h[p][b],w=h[p+1][b],y=h[p+1][b+1];(p!==0||a>0)&&f.push(v,S,y),(p!==n-1||l<Math.PI)&&f.push(S,w,y)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $r=class i extends Et{constructor(e=new Kr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Se,h=new N,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function x(){for(let v=0;v<t;v++)_(v);_(r===!1?t:0),b(),p()}function _(v){h=e.getPointAt(v/t,h);let S=a.normals[v],w=a.binormals[v];for(let y=0;y<=s;y++){let m=y/s*Math.PI*2,E=Math.sin(m),I=-Math.cos(m);l.x=I*S.x+E*w.x,l.y=I*S.y+E*w.y,l.z=I*S.z+E*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let S=1;S<=s;S++){let w=(s+1)*(v-1)+(S-1),y=(s+1)*v+(S-1),m=(s+1)*v+S,E=(s+1)*(v-1)+S;g.push(w,y,E),g.push(y,m,E)}}function b(){for(let v=0;v<=t;v++)for(let S=0;S<=s;S++)c.x=v/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ku(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Fd={clone:fs,merge:sn},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ls=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uo=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-n;break;case Fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,l=2*n-t;break;case Fc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,_=x*g,p=-u*_+2*u*x-u*g,b=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*_+(1.5+f)*x+.5*g,S=f*_-f*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+b*a[c+w]+v*a[l+w]+S*a[d+w];return r}},Bo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},zo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),x=1-g;for(let _=0;_!==o;++_)r[_]=a[c+_]*x+a[l+_]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],_=a[l+g],p=f*u+g*2,b=d[p],v=d[p+1],S=e*u+g*2,w=h[S],y=h[S+1],m=Kp(n,t,b,w,s);r[g]=Od(m,x,v,y,_)}return r}};function Od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Od(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),no(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case ao:t=this.InterpolantFactoryMethodSmooth;break;case Dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;no(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;no(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=xo;var Ui=class extends bn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Nr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var Go=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="number";var Vo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends bn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Nr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new Xo,nr=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,qo=class extends nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=lo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Bs.get(a);d===void 0&&(d=[],Bs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Xs("img");function l(){h(),t&&t(this);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),lo.remove(`image:${e}`);let u=Bs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Qr=class extends nr{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new Ye,Wu=new N,Xu=new N,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},io=new N,so=new yn,ni=new N,na=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new N,qu=new Se,Yu=new Se,tn=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Yu),t.subVectors(Yu,qu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bc=class extends ta{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},ia=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sa=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends ta{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,ks=1,rr=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(zs,ks,e,t);s.layers=this.layers,this.add(s);let r=new tn(zs,ks,e,t);r.layers=this.layers,this.add(r);let a=new tn(zs,ks,e,t);a.layers=this.layers,this.add(a);let o=new tn(zs,ks,e,t);o.layers=this.layers,this.add(o);let l=new tn(zs,ks,e,t);l.layers=this.layers,this.add(l);let c=new tn(zs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",$p=new RegExp("["+gh+"]","g"),_h="[^"+gh+"]",jp="[^"+gh.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",_h),em=/(WCOD+)?/.source.replace("WCOD",jp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),im=new RegExp("^"+Qp+em+tm+nm+"$"),sm=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],kc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){let t=im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(n)||ro.includes(t.objectIndex)||ro.includes(s)||ro.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=kc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Zu=new Ye,ra=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Ju),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,n,t);return n.sort(Ju),n}};function Ju(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],e,t,!0)}}var Gc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function xh(i,e,t,n){let s=rm(n);switch(t){case oh:return i*e;case Qo:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(e,8)/4;case il:case rl:return Math.max(i,8)*Math.max(e,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:case fa:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rm(i){switch(i){case pn:case ih:return{byteLength:1,components:1};case cr:case sh:case $n:return{byteLength:2,components:1};case $o:case jo:return{byteLength:2,components:4};case Kn:case Ko:case cn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function of(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function om(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let x=u[f],_=u[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,u[f]=_)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){let _=u[g];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform float backgroundBlurriness;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,I0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,N0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:dm,alphatest_pars_fragment:fm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:_m,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Jm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:$m,lights_pars_begin:jm,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:fg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:_g,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Tg,normal_fragment_begin:wg,normal_fragment_maps:Eg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:e0,transmission_fragment:t0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:_0,equirect_frag:x0,linedashed_vert:v0,linedashed_frag:y0,meshbasic_vert:M0,meshbasic_frag:b0,meshlambert_vert:S0,meshlambert_frag:T0,meshmatcap_vert:w0,meshmatcap_frag:E0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:P0,meshphysical_vert:I0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:N0,points_vert:U0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0},xa=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:cs});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=Gt),new rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rr(1,10,null),this._boxMesh=new lt(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,e,t){return new xa(i,{minFilter:Si,generateMipmaps:e,type:$n,colorSpace:Ur,depthBuffer:t})}function dr(i,e,t){return new fn({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Jt,blending:cs,depthTest:!1,depthWrite:!1})}function zd(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H0=256,Hd=256,G0=512,Mh=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dl(6/r),16),H0),o=Math.min(2*a,Hd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bl(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Dl(s),Hd),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function V0(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},di={basic:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:sn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:sn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:sn([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:sn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:sn([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:sn([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:sn([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:sn([_e.lights,_e.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};di.physical={uniforms:sn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ul={r:0,b:0,g:0},W0=new Ye,lf=new ze;lf.set(-1,0,0,0,1,0,0,0,1);function X0(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let m=y.mapping;(m===bi||m===Bi||m===oa||m===la)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=_(w):y=e.get(y)}return y}function _(w){let y=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let E=w.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==E){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Mh(i)),m.renderTarget=g.fromTexture(y,E,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function p(w){let y=!1,m=x(w);m===null?v(a,o):m&&m.isColor&&(v(m,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,y){let m=x(y);m&&m.isCubeTexture?(c===void 0&&(c=new lt(new Di(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:fs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lf),c.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new lt(new On(2,2),new fn({name:"BackgroundMaterial",uniforms:fs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,y){w.getRGB(Ul,mh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:p,addToRenderList:b,dispose:S}}function q0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,F,L,O,G){let W=!1,H=d(P,O,L,F);r!==H&&(r=H,c(r.object)),W=f(P,O,L,G),W&&g(P,O,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(P,F,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,F,L,O){let G=O.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let H=P.isInstancedMesh===!0?P.id:0,$=W[H];$===void 0&&($={},W[H]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let j=X[G];return j===void 0&&(j=u(l()),X[G]=j),j}function u(P){let F=[],L=[],O=[];for(let G=0;G<t;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,F,L,O){let G=r.attributes,W=F.attributes,H=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let pe=G[X],ye=W[X];if(ye===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(P,F,L,O){let G={},W=F.attributes,H=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let pe=W[X];pe===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),G[X]=ye,H++}r.attributes=G,r.attributesNum=H,r.index=O}function x(){let P=r.newAttributes;for(let F=0,L=P.length;F<L;F++)P[F]=0}function _(P){p(P,0)}function p(P,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),G[P]!==F&&(i.vertexAttribDivisor(P,F),G[P]=F)}function b(){let P=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==P[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function v(P,F,L,O,G,W,H){H===!0?i.vertexAttribIPointer(P,F,L,G,W):i.vertexAttribPointer(P,F,L,O,G,W)}function S(P,F,L,O){x();let G=O.attributes,W=L.getAttributes(),H=F.defaultAttributeValues;for(let $ in W){let X=W[$];if(X.location>=0){let j=G[$];if(j===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let pe=j.normalized,ye=j.itemSize,We=e.get(j);if(We===void 0)continue;let Z=We.buffer,fe=We.type,be=We.bytesPerElement,Pe=fe===i.INT||fe===i.UNSIGNED_INT||j.gpuType===Ko;if(j.isInterleavedBufferAttribute){let xe=j.data,Ge=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ct=j.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)p(X.location+Ne,xe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)_(X.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ne=0;Ne<X.locationSize;Ne++)v(X.location+Ne,ye/X.locationSize,fe,pe,Ge*be,(Ct+ye/X.locationSize*Ne)*be,Pe)}else{if(j.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)p(X.location+xe,j.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<X.locationSize;xe++)_(X.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xe=0;xe<X.locationSize;xe++)v(X.location+xe,ye/X.locationSize,fe,pe,ye*be,ye/X.locationSize*xe*be,Pe)}}else if(H!==void 0){let pe=H[$];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(X.location,pe);break;case 3:i.vertexAttrib3fv(X.location,pe);break;case 4:i.vertexAttrib4fv(X.location,pe);break;default:i.vertexAttrib1fv(X.location,pe)}}}}b()}function w(){I();for(let P in n){let F=n[P];for(let L in F){let O=F[L];for(let G in O){let W=O[G];for(let H in W)h(W[H].object),delete W[H];delete O[G]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let L in F){let O=F[L];for(let G in O){let W=O[G];for(let H in W)h(W[H].object),delete W[H];delete O[G]}}delete n[P.id]}function m(P){for(let F in n){let L=n[F];for(let O in L){let G=L[O];if(G[P.id]===void 0)continue;let W=G[P.id];for(let H in W)h(W[H].object),delete W[H];delete G[P.id]}}}function E(P){for(let F in n){let L=n[F],O=P.isInstancedMesh===!0?P.id:0,G=L[O];if(G!==void 0){for(let W in G){let H=G[W];for(let $ in H)h(H[$].object),delete H[$];delete G[W]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:_,disableUnusedAttributes:b}}function Y0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Sn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==pn&&m!==cn&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:S,maxSamples:w,samples:y}}function J0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{let b=r?0:n,v=b*4,S=p.clippingState||null;l.value=S,S=h(g,u,v,f);for(let w=0;w!==v;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,_=null;if(x!==0){if(_=l.value,g!==!0||_===null){let p=f+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(_===null||_.length<p)&&(_=new Float32Array(p));for(let v=0,S=f;v!==x;++v,S+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(_,S),_[S+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var Gd=256,K0=3,$0=20,cf=256,hf=16,j0=3,Q0=new N,e_=new Le,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Q0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(e_));let _=new rr(n,s,h);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gd,Dl(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===Bi?this._setSize(e.image.length===0?Gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),n=Math.log2(e)-K0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=n_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function t_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cf}u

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
	`)}function n_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`)}function i_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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
	`)}function s_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===la)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new xa(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===oa||f===la,x=f===bi||f===Bi;if(g||x){let _=t.get(u),p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ur(i)),_=g?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{let b=u.image;return g&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new ur(i)),_=g?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===oa?u.mapping=bi:f===la&&(u.mapping=Bi),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function r_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let _ in x)e.update(x[_],i.ARRAY_BUFFER)}function d(g){let x=g.index,_=g.attributes.position,p=0;if(_===void 0)return;let b=x!==null?x.count:_.count-1,v=_.count>=65535?Hr:kr,S=new v(Math.ceil(b/3)*6,1),w=S.array;if(x!==null){let m=x.array;p=x.version;for(let E=0,I=0;E<b;E+=3){let R=m[E+0],P=m[E+1],F=m[E+2];w[I++]=R,w[I++]=P,w[I++]=P,w[I++]=F,w[I++]=F,w[I++]=R}}else{p=_.version;for(let m=0,E=0;m<b;m+=3){let I=m+0,R=m+1,P=m+2;w[E++]=I,w[E++]=R,w[E++]=R,w[E++]=P,w[E++]=P,w[E++]=I}}S.version=p;let y=r.get(g);y&&e.remove(y),r.set(g,S)}function u(g){let x=r.get(g);if(x){let _=g.index;_!==null&&x.version<_.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function o_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let S=o.attributes.position.count*v,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*w*4*d),m=new Br(y,S,w,d);m.type=cn,m.needsUpdate=!0;let E=v*4;for(let R=0;R<d;R++){let P=_[R],F=p[R],L=b[R],O=S*w*4*R;for(let G=0;G<P.count;G++){let W=G*E;f===!0&&(s.fromBufferAttribute(P,G),y[O+W+0]=s.x,y[O+W+1]=s.y,y[O+W+2]=s.z,y[O+W+3]=0),g===!0&&(s.fromBufferAttribute(F,G),y[O+W+4]=s.x,y[O+W+5]=s.y,y[O+W+6]=s.z,y[O+W+7]=0),x===!0&&(s.fromBufferAttribute(L,G),y[O+W+8]=s.x,y[O+W+9]=s.y,y[O+W+10]=s.z,y[O+W+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Se(S,w)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function h_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var u_={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function d_(i,e,t,n,s,r){let a=new Mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new lt(h,d),f=new sa(-1,1,1,-1,0,1),g=null,x=null,_=!1,p,b=null,v=[],S=!1,w=performance.now();this.setSize=function(y,m){a.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let E=0;E<v.length;E++){let I=v[E];I.setSize&&I.setSize(y,m)}},this.setEffects=function(y){v=y,S=v.length>0&&v[0].isRenderPass===!0;let m=a.width,E=a.height;v.length>0&&o===null&&(o=new Mn(m,E,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(m,E,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&v.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Mi(m,E),r===!0&&(c.format=hi,c.type=us)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<v.length;R++){let P=v[R];P.setSize&&P.setSize(m,E),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,m){if(_||y.toneMapping===ci&&v.length===0)return!1;if(b=m,m!==null){let E=m.width,I=m.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return S===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=ci,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=p,_=!0;let m=performance.now(),E=(m-w)/1e3;w=m;let I=a,R=o;for(let P=0;P<v.length;P++){let F=v[P];F.enabled!==!1&&(F.render(y,R,I,E),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,d.defines={},et.getTransfer(g)===ot&&(d.defines.SRGB_TRANSFER="");let P=u_[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(b),y.render(u,f),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var uf=new Vt,df=new Mi(1,1),ff=new qr(1),pf=new Br,mf=new bo,gf=new Wr,Vd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function __(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),Bt(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),Bt(t,n)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),Bt(t,n)}}function y_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Hl(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(df):r=uf,t.setTexture2D(e||r,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mf,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(ff):r=gf,t.setTextureCube(e||r,s)}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pf,s)}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return T_;case 36294:return w_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,e){i.uniform1fv(this.addr,e)}function N_(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function U_(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function F_(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function O_(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function B_(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z_(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k_(i,e){i.uniform1iv(this.addr,e)}function H_(i,e){i.uniform2iv(this.addr,e)}function G_(i,e){i.uniform3iv(this.addr,e)}function V_(i,e){i.uniform4iv(this.addr,e)}function W_(i,e){i.uniform1uiv(this.addr,e)}function X_(i,e){i.uniform2uiv(this.addr,e)}function q_(i,e){i.uniform3uiv(this.addr,e)}function Y_(i,e){i.uniform4uiv(this.addr,e)}function Z_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hl(df):a=uf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function J_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mf,r[a])}function K_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hl(ff):a=gf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pf,r[a])}function j_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return $_}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function Q_(i,e,t){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zd(t,c===void 0?new bh(o,i,e):new Sh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Th(o),Zd(t,d)),t=d}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ex=37297,tx=0;function nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kd=new ze;function ix(i){et._getMatrix(Kd,et.workingColorSpace,i);let e=`mat3( ${Kd.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(e),o)}else return r}function sx(i,e){let t=ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rx={[Zc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[$c]:"ACESFilmic",[Qc]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function ax(i,e){let t=rx[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new N;function ox(){et.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _a(i){return i!==""}function jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(ux,dx)}function dx(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(t)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(fx,px)}function px(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var mx={[aa]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function gx(i){return mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[Bi]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vx={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Mx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xx(t),d=yx(t),u=lx(t),f=cx(r),g=s.createProgram(),x,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),_.length>0&&(_+=`
`)):(x=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),_=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ci?ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=wh(a),a=jd(a,t),a=Qd(a,t),o=wh(o),o=jd(o,t),o=Qd(o,t),a=ef(a),o=ef(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=p+x+a,v=p+_+o,S=Jd(s,s.VERTEX_SHADER,b),w=Jd(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",O=P.trim(),G=F.trim(),W=L.trim(),H=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let X=$d(s,S,"vertex"),j=$d(s,w,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?Oe("WebGLProgram: Program Info Log:",O):(G===""||W==="")&&($=!1);$&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:W,prefix:_}})}s.deleteShader(S),s.deleteShader(w),m=new hr(s,g),E=hx(s,g)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,ex)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var bx=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ah(e),t.set(e,n)),n}},Ah=class{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}};function Sx(i){return i===zi||i===fa||i===pa}function Tx(i,e,t,n,s,r){let a=new Zs,o=new Eh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,E,I,R,P,F){let L=R.fog,O=P.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||G,W),$=u[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Oe("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=j!==void 0?j.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let We,Z,fe,be;if($){let ge=di[$];We=ge.vertexShader,Z=ge.fragmentShader}else{We=m.vertexShader,Z=m.fragmentShader;let ge=o.getVertexShaderStage(m),qe=o.getFragmentShaderStage(m);o.update(m,ge,qe),fe=ge.id,be=qe.id}let Pe=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Ct=P.isBatchedMesh===!0,Ne=!!m.map,ht=!!m.matcap,_t=!!H,je=_t&&H.isPMREMTexture===!0,qt=!!m.aoMap,St=!!m.lightMap,Pn=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,Hn=!!m.displacementMap,Yt=!!m.emissiveMap,_n=!!m.metalnessMap,In=!!m.roughnessMap,Ln=m.anisotropy>0,U=m.clearcoat>0,Dn=m.diffuseRoughness>0,vt=m.dispersion>0,yt=m.retroreflectivity>0,oe=m.iridescence>0,Nt=m.sheen>0,Ue=m.transmission>0,ke=Ln&&!!m.anisotropyMap,A=U&&!!m.clearcoatMap,M=U&&!!m.clearcoatNormalMap,B=U&&!!m.clearcoatRoughnessMap,Q=Dn&&!!m.diffuseRoughnessMap,K=oe&&!!m.iridescenceMap,se=oe&&!!m.iridescenceThicknessMap,le=Nt&&!!m.sheenColorMap,Y=Nt&&!!m.sheenRoughnessMap,J=!!m.specularMap,re=!!m.specularColorMap,Te=!!m.specularIntensityMap,C=Ue&&!!m.transmissionMap,q=Ue&&!!m.thicknessMap,ee=!!m.gradientMap,ie=!!m.alphaMap,ue=m.alphaTest>0,me=!!m.alphaHash,Fe=!!m.extensions,te=ci;m.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(te=i.toneMapping);let Xe=je?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:We,fragmentShader:Z,defines:m.defines,customVertexShaderID:fe,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Ct,batchingColor:Ct&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ne,matcap:ht,envMap:_t,envMapMode:_t&&H.mapping,envMapPMREM:je,envMapMaxLod:je?Xe.length-1:null,envMapSize:je?Xe[0].width:null,aoMap:qt,lightMap:St,bumpMap:Pn,normalMap:xt,displacementMap:Hn,emissiveMap:Yt,normalMapObjectSpace:xt&&m.normalMapType===Md,normalMapTangentSpace:xt&&m.normalMapType===ma,packedNormalMap:xt&&m.normalMapType===ma&&Sx(m.normalMap.format),metalnessMap:_n,roughnessMap:In,anisotropy:Ln,anisotropyMap:ke,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Dn,diffuseRoughnessMap:Q,dispersion:vt,retroreflection:yt,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:se,sheen:Nt,sheenColorMap:le,sheenRoughnessMap:Y,specularMap:J,specularColorMap:re,specularIntensityMap:Te,transmission:Ue,transmissionMap:C,thicknessMap:q,gradientMap:ee,opaque:m.transparent===!1&&m.blending===or&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:me,combine:m.combine,mapUv:Ne&&f(m.map.channel),aoMapUv:qt&&f(m.aoMap.channel),lightMapUv:St&&f(m.lightMap.channel),bumpMapUv:Pn&&f(m.bumpMap.channel),normalMapUv:xt&&f(m.normalMap.channel),displacementMapUv:Hn&&f(m.displacementMap.channel),emissiveMapUv:Yt&&f(m.emissiveMap.channel),metalnessMapUv:_n&&f(m.metalnessMap.channel),roughnessMapUv:In&&f(m.roughnessMap.channel),anisotropyMapUv:ke&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:J&&f(m.specularMap.channel),specularColorMapUv:re&&f(m.specularColorMap.channel),specularIntensityMapUv:Te&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:ie&&f(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xt||Ln),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Ne||ie),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ne&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===ot,decodeVideoTextureEmissive:Yt&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Bn,flipSided:m.side===Jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&m.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)E.push(I),E.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(_(E,m),p(E,m)),E.push(m.customProgramCacheKey),E.join()}function _(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function p(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let E=u[m.type],I;if(E){let R=di[E];I=Fd.clone(R.uniforms)}else I=m.uniforms;return I}function v(m,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new Mx(i,E,m,s),c.push(I),h.set(E,I)),I}function S(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:y}}function wx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,_,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:_,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=_,b.group=p),e++,b}function l(u,f,g,x,_,p,b){b.reversedDepth===!0&&(_=-_);let v=o(u,f,g,x,_,p);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(u,f,g,x,_,p){let b=o(u,f,g,x,_,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||Ex),n.length>1&&n.sort(f||nf),s.length>1&&s.sort(f||nf)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ax(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sf,i.set(n,[a])):s>=r.length?(a=new sf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Le};break;case"SpotLight":t={position:new N,direction:new N,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Px=0;function Ix(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lx(i){let e=new Rx,t=Cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ye,a=new Ye;function o(c){let h=0,d=0,u=0,f=0,g=0,x=0,_=0,p=0,b=0,v=0,S=0,w=0,y=0,m=0,E=0,I=0;c.sort(Ix);for(let P=0,F=c.length;P<F;P++){let L=c[P],O=L.color,G=L.intensity,W=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=H;let pe=X.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[x+ye]=X.getMatrix(ye),n.sunShadowCascade[x+ye]=X._cascadeData[ye];x+=pe,g++}n.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[_]=j,n.directionalShadowMap[_]=H,n.directionalShadowMatrix[_]=L.shadow.matrix,w++}n.directional[_]=$,_++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(O).multiplyScalar(G),$.distance=W,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[b]=$;let X=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,X.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[b]=X.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=H,m++}b++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(O).multiplyScalar(G),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=$,v++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,j=t.get(L);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=L.shadow.matrix,y++}n.point[p]=$,p++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(G),$.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[S]=$,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==_||R.pointLength!==p||R.spotLength!==b||R.rectAreaLength!==v||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==m||R.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=_,n.spot.length=b,n.rectArea.length=v,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=_,R.pointLength=p,R.spotLength=b,R.rectAreaLength=v,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=m,R.numSpotMaps=E,n.version=Px++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,_=0,p=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let S=c[b];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let w=n.hemi[_];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function rf(i){let e=new Lx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rf(i),e.set(s,[o])):r>=a.length?(o=new rf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`,Fx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ox=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],af=new Ye,ga=new N,yh=new N;function Bx(i,e,t){let n=new Li,s=new Se,r=new Se,a=new pt,o=new Uo,l=new Fo,c={},h=t.maxTextureSize,d={[Oi]:Jt,[Jt]:Oi,[Bn]:Bn},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Nx,fragmentShader:Ux}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(y,m,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;this.type===ju&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=p!==this.type;L&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=y.length;O<G;O++){let W=y[O],H=W.shadow;if(H===void 0){Oe("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ar){if(W.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mn(s.x,s.y,{format:zi,type:$n,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Mi(s.x,s.y,cn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=bt,H.map.depthTexture.magFilter=bt}else W.isPointLight?(H.map=new xa(s.x),H.map.depthTexture=new qr(s.x,Kn)):(H.map=new Mn(s.x,s.y),H.map.depthTexture=new Mi(s.x,s.y,Kn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ri,this.type===aa?(H.map.depthTexture.compareFunction=X?hh:ch,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=bt,H.map.depthTexture.magFilter=bt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,E);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let ye=0;ye<j;ye++){let We=H.getCamera(ye);if(W.isPointLight){let Z=H.camera,fe=H.matrix,be=W.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),ga.setFromMatrixPosition(W.matrixWorld),Z.position.copy(ga),yh.copy(Z.position),yh.add(Fx[ye]),Z.up.copy(Ox[ye]),Z.lookAt(yh),Z.updateMatrixWorld(),fe.makeTranslation(-ga.x,-ga.y,-ga.z),af.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(af,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(ye);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=H.getFrustum(ye),S(m,E,We,W,pe,this.type)}H.isPointLightShadow!==!0&&this.type===ar&&b(H,E),H.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(I,R,P)};function b(y,m){let E=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Mn(s.x,s.y,{format:zi,type:$n}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,E,u,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,E,f,x,null)}function v(y,m,E,I){let R=null,P=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,L=m.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[L];G===void 0&&(G=R.clone(),O[L]=G,m.addEventListener("dispose",w)),R=G}if(R.visible=m.visible,R.wireframe=m.wireframe,I===ar?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=E}return R}function S(y,m,E,I,R,P){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===ar)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let O=e.update(y),G=y.material;if(Array.isArray(G)){let W=O.groups;for(let H=0,$=W.length;H<$;H++){let X=W[H],j=G[X.materialIndex];if(j&&j.visible){let pe=v(y,j,I,P);y.onBeforeShadow(i,y,m,E,O,pe,X),i.renderBufferDirect(E,null,O,pe,y,X),y.onAfterShadow(i,y,m,E,O,pe,X)}}}else if(G.visible){let W=v(y,G,I,P);y.onBeforeShadow(i,y,m,E,O,W,null),i.renderBufferDirect(E,null,O,W,y,null),y.onAfterShadow(i,y,m,E,O,W,null)}}let L=y.children;for(let O=0,G=L.length;O<G;O++)S(L[O],m,E,I,R,P)}function w(y){y.target.removeEventListener("dispose",w);for(let E in c){let I=c[E],R=y.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function zx(i,e){function t(){let C=!1,q=new pt,ee=null,ie=new pt(0,0,0,0);return{setMask:function(ue){ee!==ue&&!C&&(i.colorMask(ue,ue,ue,ue),ee=ue)},setLocked:function(ue){C=ue},setClear:function(ue,me,Fe,te,Xe){Xe===!0&&(ue*=te,me*=te,Fe*=te),q.set(ue,me,Fe,te),ie.equals(q)===!1&&(i.clearColor(ue,me,Fe,te),ie.copy(q))},reset:function(){C=!1,ee=null,ie.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ee=null,ie=null,ue=null;return{setReversed:function(me){if(q!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),q=me;let te=ue;ue=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(me){me?xe(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!C&&(i.depthMask(me),ee=me)},setFunc:function(me){if(q&&(me=Id[me]),ie!==me){switch(me){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=me}},setLocked:function(me){C=me},setClear:function(me){ue!==me&&(ue=me,q&&(me=1-me),i.clearDepth(me))},reset:function(){C=!1,ee=null,ie=null,ue=null,q=!1}}}function s(){let C=!1,q=null,ee=null,ie=null,ue=null,me=null,Fe=null,te=null,Xe=null;return{setTest:function(Re){C||(Re?xe(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Re){q!==Re&&!C&&(i.stencilMask(Re),q=Re)},setFunc:function(Re,ge,qe){(ee!==Re||ie!==ge||ue!==qe)&&(i.stencilFunc(Re,ge,qe),ee=Re,ie=ge,ue=qe)},setOp:function(Re,ge,qe){(me!==Re||Fe!==ge||te!==qe)&&(i.stencilOp(Re,ge,qe),me=Re,Fe=ge,te=qe)},setLocked:function(Re){C=Re},setClear:function(Re){Xe!==Re&&(i.clearStencil(Re),Xe=Re)},reset:function(){C=!1,q=null,ee=null,ie=null,ue=null,me=null,Fe=null,te=null,Xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,_=!1,p=null,b=null,v=null,S=null,w=null,y=null,m=null,E=new Le(0,0,0),I=0,R=!1,P=null,F=null,L=null,O=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=$>=2);let j=null,pe={},ye=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),Z=new pt().fromArray(ye),fe=new pt().fromArray(We);function be(C,q,ee,ie){let ue=new Uint8Array(4),me=i.createTexture();i.bindTexture(C,me),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ee;Fe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return me}let Pe={};Pe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Gs),xt(!1),Hn(Vc),xe(i.CULL_FACE),St(cs);function xe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ge(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Ct(C,q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(i.bindFramebuffer(C,q),u[C]=q,!0)}function Ne(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function ht(C,q){let ee=g,ie=!1;if(C){ee=f.get(q),ee===void 0&&(ee=[],f.set(q,ee));let ue=C.textures;if(ee.length!==ue.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Fe=ue.length;me<Fe;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=ue.length,ie=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ie=!0);ie&&i.drawBuffers(ee)}function _t(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let je={[hs]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};je[nd]=i.MIN,je[id]=i.MAX;let qt={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function St(C,q,ee,ie,ue,me,Fe,te,Xe,Re){if(C===cs){_===!0&&(Ge(i.BLEND),_=!1);return}if(_===!1&&(xe(i.BLEND),_=!0),C!==Qu){if(C!==p||Re!==R){if((b!==hs||w!==hs)&&(i.blendEquation(i.FUNC_ADD),b=hs,w=hs),Re)switch(C){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}v=null,S=null,y=null,m=null,E.set(0,0,0),I=0,p=C,R=Re}return}ue=ue||q,me=me||ee,Fe=Fe||ie,(q!==b||ue!==w)&&(i.blendEquationSeparate(je[q],je[ue]),b=q,w=ue),(ee!==v||ie!==S||me!==y||Fe!==m)&&(i.blendFuncSeparate(qt[ee],qt[ie],qt[me],qt[Fe]),v=ee,S=ie,y=me,m=Fe),(te.equals(E)===!1||Xe!==I)&&(i.blendColor(te.r,te.g,te.b,Xe),E.copy(te),I=Xe),p=C,R=!1}function Pn(C,q){C.side===Bn?Ge(i.CULL_FACE):xe(i.CULL_FACE);let ee=C.side===Jt;q&&(ee=!ee),xt(ee),C.blending===or&&C.transparent===!1?St(cs):St(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ie=C.stencilWrite;o.setTest(ie),ie&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),_n(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(C){P!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),P=C)}function Hn(C){C!==Ku?(xe(i.CULL_FACE),C!==F&&(C===Vc?i.cullFace(i.BACK):C===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),F=C}function Yt(C){C!==L&&(H&&i.lineWidth(C),L=C)}function _n(C,q,ee){C?(xe(i.POLYGON_OFFSET_FILL),(O!==q||G!==ee)&&(O=q,G=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Ge(i.POLYGON_OFFSET_FILL)}function In(C){C?xe(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Ln(C){C===void 0&&(C=i.TEXTURE0+W-1),j!==C&&(i.activeTexture(C),j=C)}function U(C,q,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+W-1:ee=j);let ie=pe[ee];ie===void 0&&(ie={type:void 0,texture:void 0},pe[ee]=ie),(ie.type!==C||ie.texture!==q)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(C,q||Pe[C]),ie.type=C,ie.texture=q)}function Dn(){let C=pe[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function oe(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Q(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function se(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function le(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Y(C){fe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function J(C,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ie=ee.get(C);ie===void 0&&(ie=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,ie,ie),ee.set(C,ie))}function re(C,q,ee){let ue=c.get(q).get(C);l[ue]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,pe={},u={},l={},f=new WeakMap,g=[],x=null,_=!1,p=null,b=null,v=null,S=null,w=null,y=null,m=null,E=new Le(0,0,0),I=0,R=!1,P=null,F=null,L=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Ge,bindFramebuffer:Ct,getBoundFramebuffer:Ne,drawBuffers:ht,useProgram:_t,setBlending:St,setMaterial:Pn,setFlipSided:xt,setCullFace:Hn,setLineWidth:Yt,setPolygonOffset:_n,setScissorTest:In,activeTexture:Ln,bindTexture:U,unbindTexture:Dn,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:B,texImage3D:Q,pixelStorei:se,getParameter:K,updateUBOMapping:J,uniformBlockBinding:re,texStorage2D:A,texStorage3D:M,texSubImage2D:oe,texSubImage3D:Nt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ke,scissor:le,viewport:Y,reset:Te}}function kx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return _?new OffscreenCanvas(A,M):Xs("canvas")}function b(A,M,B){let Q=1,K=ke(A);if((K.width>B||K.height>B)&&(Q=B/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let se=Math.floor(Q*K.width),le=Math.floor(Q*K.height);u===void 0&&(u=p(se,le));let Y=M?p(se,le):u;return Y.width=se,Y.height=le,Y.getContext("2d").drawImage(A,0,0,se,le),Oe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+se+"x"+le+")."),Y}else return"data"in A&&Oe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function v(A){return A.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,B,Q,K,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;Q&&(le=e.get("EXT_texture_norm16"),le||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&le&&(Y=le.R16_EXT),B===i.SHORT&&le&&(Y=le.R16_SNORM_EXT)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),M===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&le&&(Y=le.RG16_EXT),B===i.SHORT&&le&&(Y=le.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_SHORT&&le&&(Y=le.RGB16_EXT),B===i.SHORT&&le&&(Y=le.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let J=se?Fr:et.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=J===ot?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&le&&(Y=le.RGBA16_EXT),B===i.SHORT&&le&&(Y=le.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function m(A,M){let B;return A?M===null||M===Kn||M===us?B=i.DEPTH24_STENCIL8:M===cn?B=i.DEPTH32F_STENCIL8:M===cr&&(B=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Kn||M===us?B=i.DEPTH_COMPONENT24:M===cn?B=i.DEPTH_COMPONENT32F:M===cr&&(B=i.DEPTH_COMPONENT16),B}function E(A,M){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==bt&&A.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);n.get(A).__ref=M,g.add(M),x.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function P(A){L(A.target)}function F(A){O(A.target)}function L(A){A.removeEventListener("dispose",P),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),$(A)}function G(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):L(M))}g.clear(),d.clear()}function W(A){let M=n.get(A);if(M.__webglInit===void 0)return;let B=A.source,Q=f.get(B);if(Q){let K=Q[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(A),Object.keys(Q).length===0&&f.delete(B)}n.remove(A)}function H(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let B=A.source,Q=f.get(B);delete Q[M.__cacheKey],a.memory.textures--}function $(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&L(B),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let se=0;se<M.__webglFramebuffer[K].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[K][se]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=A.textures;for(let K=0,se=Q.length;K<se;K++){let le=n.get(Q[K]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(Q[K])}n.remove(A)}let X=0;function j(){X=0}function pe(){return X}function ye(A){X=A}function We(){let A=X;return A>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function fe(A,M){let B=n.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Q=A.image;if(Q===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{St(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function be(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){St(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function Pe(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){St(B,A,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function xe(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Pn(B,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let Ge={[Vs]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Ct={[bt]:i.NEAREST,[Jo]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Ne={[Sd]:i.NEVER,[uh]:i.ALWAYS,[Td]:i.LESS,[ch]:i.LEQUAL,[wd]:i.EQUAL,[hh]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function ht(A,M){let B=M.magFilter,Q=M.minFilter;if(M.type===cn&&M.format!==ri&&M.format!==hi&&e.has("OES_texture_float_linear")===!1&&((B!==bt||Q!==bt&&Q!==Jo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=bt,Q=Q!==bt&&Q!==Gt&&M.mipmaps.length>0?Jo:bt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ge[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ge[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ge[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ct[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ct[Q]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==nh&&M.minFilter!==Si||M.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",P),I(M));let Q=M.source,K=f.get(Q);K===void 0&&(K={},f.set(Q,K));let se=Z(M);if(se!==A.__cacheKey){K[se]===void 0&&(K[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[se].usedTimes++;let le=K[A.__cacheKey];le!==void 0&&(K[A.__cacheKey].usedTimes--,le.usedTimes===0&&H(M)),A.__cacheKey=se,A.__webglTexture=K[se].texture}return B}function je(A,M,B){return Math.floor(Math.floor(A/B)/M)}function qt(A,M,B,Q){let se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,Q,M.data);else{se.sort((Te,C)=>Te.start-C.start);let le=0;for(let Te=1;Te<se.length;Te++){let C=se[le],q=se[Te],ee=C.start+C.count,ie=je(q.start,M.width,4),ue=je(C.start,M.width,4);q.start<=ee+1&&ie===ue&&je(q.start+q.count-1,M.width,4)===ie?C.count=Math.max(C.count,q.start+q.count-C.start):(++le,se[le]=q)}se.length=le+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,C=se.length;Te<C;Te++){let q=se[Te],ee=Math.floor(q.start/4),ie=Math.ceil(q.count/4),ue=ee%M.width,me=Math.floor(ee/M.width),Fe=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,ue,me,Fe,te,B,Q,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function St(A,M,B){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let K=_t(A,M),se=M.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+B);let le=n.get(se);if(se.version!==le.__version||K===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=et.getPrimaries(et.workingColorSpace),Xe=M.colorSpace===jn?null:et.getPrimaries(M.colorSpace),Re=M.colorSpace===jn||te===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=b(M.image,!1,s.maxTextureSize);J=Ue(M,J);let re=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),C=y(M.internalFormat,re,Te,M.normalized,M.colorSpace,M.isVideoTexture);ht(Q,M);let q,ee=M.mipmaps,ie=M.isVideoTexture!==!0,ue=le.__version===void 0||K===!0,me=se.dataReady,Fe=E(M,J);if(M.isDepthTexture)C=m(M.format===hi,M.type),ue&&(ie?t.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,re,Te,null));else if(M.isDataTexture)if(ee.length>0){ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)q=ee[te],ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,Te,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,re,Te,q.data);M.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(i.TEXTURE_2D,Fe,C,J.width,J.height),me&&qt(M,J,re,Te)):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,re,Te,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,ee[0].width,ee[0].height,J.depth);for(let te=0,Xe=ee.length;te<Xe;te++)if(q=ee[te],M.format!==Sn)if(re!==null)if(ie){if(me)if(M.layerUpdates.size>0){let Re=xh(q.width,q.height,M.format,M.type);for(let ge of M.layerUpdates){let qe=q.data.subarray(ge*Re/q.data.BYTES_PER_ELEMENT,(ge+1)*Re/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,q.width,q.height,1,re,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,re,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,J.depth,0,q.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,re,Te,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,J.depth,0,re,Te,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)q=ee[te],M.format!==Sn?re!==null?ie?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,q.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,Te,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,re,Te,q.data)}else if(M.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,J.width,J.height,J.depth),me)if(M.layerUpdates.size>0){let te=xh(J.width,J.height,M.format,M.type);for(let Xe of M.layerUpdates){let Re=J.data.subarray(Xe*te/J.data.BYTES_PER_ELEMENT,(Xe+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,J.width,J.height,1,re,Te,Re)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,re,Te,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,re,Te,J.data);else if(M.isData3DTexture)ie?(ue&&t.texStorage3D(i.TEXTURE_3D,Fe,C,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,re,Te,J.data)):t.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,re,Te,J.data);else if(M.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(i.TEXTURE_2D,Fe,C,J.width,J.height);else{let te=J.width,Xe=J.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,C,te,Xe,0,re,Te,null),te>>=1,Xe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),d.add(M),te.onpaint=qe=>{let Pt=qe.changedElements;for(let Gn of d)Pt.includes(Gn.image)&&(Gn.needsUpdate=!0)},te.requestPaint();return}let Xe;try{Xe=te.getElementImageDefaultSize(J)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;te.requestPaint();return}let Re=Math.ceil(Xe.width),ge=Math.ceil(Xe.height);if(Re===0||ge===0)return;(ue||A.__width!==Re||A.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Re,A.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Re,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&ue){let te=ke(ee[0]);t.texStorage2D(i.TEXTURE_2D,Fe,C,te.width,te.height)}for(let te=0,Xe=ee.length;te<Xe;te++)q=ee[te],ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,Te,q):t.texImage2D(i.TEXTURE_2D,te,C,re,Te,q);M.generateMipmaps=!1}else if(ie){if(ue){let te=ke(J);t.texStorage2D(i.TEXTURE_2D,Fe,C,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Te,J)}else t.texImage2D(i.TEXTURE_2D,0,C,re,Te,J);v(M)&&M.mipmapsAutoUpdate===!0&&S(Q),le.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Pn(A,M,B){if(M.image.length!==6)return;let Q=_t(A,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let se=n.get(K);if(K.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let le=et.getPrimaries(et.workingColorSpace),Y=M.colorSpace===jn?null:et.getPrimaries(M.colorSpace),J=M.colorSpace===jn||le===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let re=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,C=[];for(let ge=0;ge<6;ge++)!re&&!Te?C[ge]=b(M.image[ge],!0,s.maxCubemapSize):C[ge]=Te?M.image[ge].image:M.image[ge],C[ge]=Ue(M,C[ge]);let q=C[0],ee=r.convert(M.format,M.colorSpace),ie=r.convert(M.type),ue=y(M.internalFormat,ee,ie,M.normalized,M.colorSpace),me=M.isVideoTexture!==!0,Fe=se.__version===void 0||Q===!0,te=K.dataReady,Xe=E(M,q);ht(i.TEXTURE_CUBE_MAP,M);let Re;if(M.isDepthTexture){if(ue=m(M.format===hi,M.type),Fe)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,q.width,q.height,0,ee,ie,null)}else if(re){me&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ue,q.width,q.height);for(let ge=0;ge<6;ge++){Re=C[ge].mipmaps;for(let qe=0;qe<Re.length;qe++){let Pt=Re[qe];M.format!==Sn?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,0,0,Pt.width,Pt.height,ee,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,ue,Pt.width,Pt.height,0,Pt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,0,0,Pt.width,Pt.height,ee,ie,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,ue,Pt.width,Pt.height,0,ee,ie,Pt.data)}}}else{if(Re=M.mipmaps,me&&Fe){Re.length>0&&Xe++;let ge=ke(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ue,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Te){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,C[ge].width,C[ge].height,ee,ie,C[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,C[ge].width,C[ge].height,0,ee,ie,C[ge].data);for(let qe=0;qe<Re.length;qe++){let Gn=Re[qe].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,0,0,Gn.width,Gn.height,ee,ie,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,ue,Gn.width,Gn.height,0,ee,ie,Gn.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,ie,C[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,ee,ie,C[ge]);for(let qe=0;qe<Re.length;qe++){let Pt=Re[qe];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,0,0,ee,ie,Pt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,ue,ee,ie,Pt.image[ge])}}}v(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),se.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function xt(A,M,B,Q,K,se){let le=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),J=y(B.internalFormat,le,Y,B.normalized,B.colorSpace),re=n.get(M),Te=n.get(B);if(Te.__renderTarget=M,!re.__hasExternalTextures){let C=Math.max(1,M.width>>se),q=Math.max(1,M.height>>se);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,se,J,C,q,M.depth,0,le,Y,null):t.texImage2D(K,se,J,C,q,0,le,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,Te.__webglTexture,0,yt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,Te.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Hn(A,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Q=M.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,se=m(M.stencilBuffer,K),le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),se,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{let Q=M.textures;for(let K=0;K<Q.length;K++){let se=Q[K],le=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),J=y(se.internalFormat,le,Y,se.normalized,se.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),J,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(A,M,B){let Q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let se=Q?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||se.width!==M.width||se.height!==M.height)&&(se.width=M.width,se.height=M.height,M.depthTexture.needsUpdate=!0),Q?xe(M.depthTexture,0):fe(M.depthTexture,0);let le=K.__webglTexture,Y=yt(M),J=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,re=M.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ri)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,J,le,0);else if(M.depthTexture.format===hi)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(A){let M=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=Q}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)Yt(M.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Yt(M.__webglFramebuffer[0],A,0):Yt(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),Hn(M.__webglDepthbuffer[Q],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Hn(M.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function In(A,M,B){let Q=n.get(A);M!==void 0&&xt(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&_n(A)}function Ln(A){let M=A.texture,B=n.get(A),Q=n.get(M);A.addEventListener("dispose",F),I(A);let K=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[Y][J]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(le)for(let Y=0,J=K.length;Y<J;Y++){let re=n.get(K[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&oe(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let J=K[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let re=r.convert(J.format,J.colorSpace),Te=r.convert(J.type),C=y(J.internalFormat,re,Te,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=yt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Hn(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ht(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)xt(B.__webglFramebuffer[Y][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else xt(B.__webglFramebuffer[Y],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);v(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Y=0,J=K.length;Y<J;Y++){let re=K[Y],Te=n.get(re),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Te.__webglTexture),ht(C,re),xt(B.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+Y,C,0),v(re)&&S(C)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),ht(Y,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)xt(B.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,Y,J);else xt(B.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Y,0);v(M)?S(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&_n(A)}function U(A){let M=A.textures;for(let B=0,Q=M.length;B<Q;B++){let K=M[B];if(v(K)&&K.mipmapsAutoUpdate===!0){let se=w(A),le=n.get(K).__webglTexture;t.bindTexture(se,le),S(se),t.unbindTexture()}}}let Dn=[];function vt(A){if(A.samples>0){if(oe(A)===!1){let M=A.textures,B=A.width,Q=A.height,K=i.COLOR_BUFFER_BIT,se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),Y=M.length>1;if(Y)for(let re=0;re<M.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<M.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let Te=n.get(M[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,K,i.NEAREST),l===!0&&(Dn.length=0,Dn.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Dn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<M.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let Te=n.get(M[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function yt(A){return Math.min(s.maxSamples,A.samples)}function oe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Nt(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ue(A,M){let B=A.colorSpace,Q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ur&&B!==jn&&(et.getTransfer(B)===ot?(Q!==Sn||K!==pn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",B)),M}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=j,this.getTextureUnits=pe,this.setTextureUnits=ye,this.setTexture2D=fe,this.setTexture2DArray=be,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=In,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=oe,this.dispose=G}function Hx(i,e){function t(n,s=jn){let r,a=et.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===Sn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===el)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===fa||n===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===Tl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===pa||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",_=new Rh,p={},b=t.getContextAttributes(),v=null,S=null,w=[],y=[],m=new Se,E=null,I=null,R=new tn;R.viewport=new pt;let P=new tn;P.viewport=new pt;let F=[R,P],L=new Yo,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Js,w[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Js,w[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Js,w[Z]=fe),fe.getHandSpace()};function W(Z){let fe=y.indexOf(Z.inputSource);if(fe===-1)return;let be=w[fe];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<w.length;Z++){let fe=y[Z];fe!==null&&(y[Z]=null,w[Z].disconnect(fe))}O=null,G=null,_.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(v),f=null,u=null,d=null,s=null,S=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=b.stencil?hi:ri,Pe=b.stencil?us:Kn);let Ge={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Mn(u.textureWidth,u.textureHeight,{format:Sn,type:pn,depthTexture:new Mi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let fe=0;fe<Z.removed.length;fe++){let be=Z.removed[fe],Pe=y.indexOf(be);Pe>=0&&(y[Pe]=null,w[Pe].disconnect(be))}for(let fe=0;fe<Z.added.length;fe++){let be=Z.added[fe],Pe=y.indexOf(be);if(Pe===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=y.length){y.push(be),Pe=Ge;break}else if(y[Ge]===null){y[Ge]=be,Pe=Ge;break}if(Pe===-1)break}let xe=w[Pe];xe&&xe.connect(be)}}function X(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let fe=Z.near,be=Z.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(be=_.depthFar)),L.near=P.near=R.near=fe,L.far=P.far=R.far=be,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Pe=Z.parent,xe=L.cameras;X(L,Pe);for(let Ge=0;Ge<xe.length;Ge++)X(xe[Ge],Pe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,L,Pe)};function j(Z,fe,be){be===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let pe=null;function ye(Z,fe){if(h=fe.getViewerPose(c||a),g=fe,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ne=0;Ne<be.length;Ne++){let ht=be[Ne],_t=null;if(f!==null)_t=f.getViewport(ht);else{let qt=d.getViewSubImage(u,ht);_t=qt.viewport,Ne===0&&(e.setRenderTargetTextures(S,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(S))}let je=F[Ne];je===void 0&&(je=new tn,je.layers.enable(Ne),je.viewport=new pt,F[Ne]=je),je.matrix.fromArray(ht.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(ht.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(_t.x,_t.y,_t.width,_t.height),Ne===0&&(L.matrix.copy(je.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(je)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ne=d.getDepthInformation(be[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(Ne,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ne=0;Ne<be.length;Ne++){let ht=be[Ne].camera;if(ht){let _t=p[ht];_t||(_t=new Yr,p[ht]=_t);let je=d.getCameraImage(ht);_t.sourceTexture=je}}}}for(let be=0;be<w.length;be++){let Pe=y[be],xe=w[be];Pe!==null&&xe!==void 0&&xe.update(Pe,fe,c||a)}pe&&pe(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let We=new of;We.setAnimationLoop(ye),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}},Wx=new Ye,_f=new ze;_f.set(-1,0,0,0,1,0,0,0,1);function Xx(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,mh(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,b,v,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),d(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,S)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,b,v):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Jt&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Jt&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,S=b.envMapRotation;v&&(_.envMap.value=v,_.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(_f),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,b,v){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*b,_.scale.value=v*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,b){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let b=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,e,t,n){let s={},r={};function a(b,v){let S=v.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,v){let S=s[b.id];S===void 0&&(g(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",_));let w=v.program;n.updateUBOMapping(b,w);let y=e.render.frame;r[b.id]!==y&&(c(b),r[b.id]=y)}function l(b){let v=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],S=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,m=S.length;y<m;y++){let E=S[y];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)h(E[I],y,I,w);else h(E,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,v,S,w){if(u(b,v,S,w)===!0){let y=b.__offset,m=b.value;if(Array.isArray(m)){let E=0;for(let I=0;I<m.length;I++){let R=m[I],P=x(R,!0);d(R,b.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function d(b,v,S){typeof b=="number"||typeof b=="boolean"?v[S]=b:b.isMatrix3?(v[S]=b.elements[0],v[S+1]=b.elements[1],v[S+2]=b.elements[2],v[S+3]=0,v[S+4]=b.elements[3],v[S+5]=b.elements[4],v[S+6]=b.elements[5],v[S+7]=0,v[S+8]=b.elements[6],v[S+9]=b.elements[7],v[S+10]=b.elements[8],v[S+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-S),S):b.toArray(v,S)}function u(b,v,S,w){let y=b.value,m=v+"_"+S;if(Array.isArray(y)){w[m]===void 0&&(w[m]=[]);let E=w[m],I=!1;for(let R=0;R<y.length;R++)f(y[R],E,R)===!0&&(I=!0);return I}return f(y,w,m)}function f(b,v,S){if(v[S]===void 0)return typeof b=="number"||typeof b=="boolean"?v[S]=b:ArrayBuffer.isView(b)?v[S]=b.slice():v[S]=b.clone(),!0;{let w=v[S];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return v[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function g(b){let v=b.uniforms,S=0,w=16;for(let m=0,E=v.length;m<E;m++){let I=Array.isArray(v[m])?v[m]:[v[m]];for(let R=0,P=I.length;R<P;R++){let F=I[R],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(v[m])||Array.isArray(F.value),G=S;for(let H=0,$=L.length;H<$;H++){let X=L[H],j=x(X,O),pe=S%w,ye=pe%j.boundary,We=pe+ye;S+=ye,We!==0&&w-We<j.storage&&(S+=w-We),H===0&&(G=S),S+=j.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((S-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let y=S%w;return y>0&&(S+=w-y),b.__size=S,b.__cache={},this}function x(b,v){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(b){let v=b.target;v.removeEventListener("dispose",_),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Zx(){return ui===null&&(ui=new Ii(Yx,16,16,zi,$n),ui.name="DFG_LUT",ui.minFilter=Gt,ui.magFilter=Gt,ui.wrapS=ii,ui.wrapT=ii,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var zl=class{constructor(e={}){let{canvas:t=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,_=new Set([nl,tl,el]),p=new Set([pn,Kn,cr,us,$o,jo]),b=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,m=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=Ht;let W=0,H=0,$=null,X=-1,j=null,pe=new pt,ye=new pt,We=null,Z=new Le(0),fe=0,be=t.width,Pe=t.height,xe=1,Ge=null,Ct=null,Ne=new pt(0,0,be,Pe),ht=new pt(0,0,be,Pe),_t=!1,je=new Li,qt=new To,St=!1,Pn=!1,xt=new Ye,Hn=new N,Yt=new pt,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function Ln(){return $===null?xe:1}let U=n;function Dn(T,D){return t.getContext(T,D)}let vt,yt,oe,Nt,Ue,ke,A,M,B,Q,K,se,le,Y,J,re,Te,C,q,ee,ie,ue,me;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let D="webgl2";if(U=Dn(D,T),U===null)throw Dn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),De("WebGLRenderer: "+T.message),T}function Fe(){vt=new r_(U),vt.init(),ie=new Hx(U,vt),yt=new Z0(U,vt,e,ie),oe=new zx(U,vt),yt.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),G=U.createFramebuffer(),Nt=new l_(U),Ue=new wx,ke=new kx(U,vt,oe,Ue,yt,ie,Nt),A=new s_(R),M=new om(U),ue=new q0(U,M),B=new a_(U,M,Nt,ue),Q=new h_(U,B,M,ue,Nt),C=new c_(U,yt,ke),J=new J0(Ue),K=new Tx(R,A,vt,yt,ue,J),se=new Xx(R,Ue),le=new Ax,Y=new Dx(vt),Te=new X0(R,A,oe,Q,g,l),re=new Bx(R,Q,yt),me=new qx(U,Nt,yt,oe),q=new Y0(U,vt,Nt),ee=new o_(U,vt,Nt),Nt.programs=K.programs,R.capabilities=yt,R.extensions=vt,R.properties=Ue,R.renderLists=le,R.shadowMap=re,R.state=oe,R.info=Nt}x!==pn&&(I=new d_(x,t.width,t.height,o,s,r));let te=new Ch(R,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(be,Pe,!1))},this.getSize=function(T){return T.set(be,Pe)},this.setSize=function(T,D,V=!0){if(te.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=T,Pe=D,t.width=Math.floor(T*xe),t.height=Math.floor(D*xe),V===!0&&(t.style.width=T+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(be*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(T,D,V){be=T,Pe=D,xe=V,t.width=Math.floor(T*V),t.height=Math.floor(D*V),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===pn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(pe)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,D,V,z){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,D,V,z),oe.viewport(pe.copy(Ne).multiplyScalar(Ln()).round())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,D,V,z){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,D,V,z),oe.scissor(ye.copy(ht).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){oe.setScissorTest(_t=T)},this.setOpaqueSort=function(T){Ge=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,V=!0){let z=0;if(T){let k=!1;if($!==null){let ce=$.texture.format;k=_.has(ce)}if(k){let ce=$.texture.type,we=p.has(ce),he=Te.getClearColor(),ve=Te.getClearAlpha(),Ie=he.r,Be=he.g,Qe=he.b;we?(b[0]=Ie,b[1]=Be,b[2]=Qe,b[3]=ve,U.clearBufferuiv(U.COLOR,0,b)):(v[0]=Ie,v[1]=Be,v[2]=Qe,v[3]=ve,U.clearBufferiv(U.COLOR,0,v))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I!==null&&I.dispose(),Te.dispose(),le.dispose(),Y.dispose(),ke.dispose(),Ue.dispose(),A.dispose(),Q.dispose(),B.dispose(),ue.dispose(),me.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",tu),te.removeEventListener("sessionend",nu),Ki.stop()};function Xe(T){T.preventDefault(),Or("WebGLRenderer: Context Lost."),P=!0}function Re(){Or("WebGLRenderer: Context Restored."),P=!1;let T=Nt.autoReset,D=re.enabled,V=re.autoUpdate,z=re.needsUpdate,k=re.type;Fe(),Nt.autoReset=T,re.enabled=D,re.autoUpdate=V,re.needsUpdate=z,re.type=k}function ge(T){De("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let D=T.target;D.removeEventListener("dispose",qe),Pt(D)}function Pt(T){Gn(T),Ue.remove(T)}function Gn(T){let D=Ue.get(T).programs;D!==void 0&&(D.forEach(function(V){K.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,V,z,k,ce){D===null&&(D=_n);let we=k.isMesh&&k.matrixWorld.determinantAffine()<0,he=up(T,D,V,z,k);oe.setMaterial(z,we);let ve=V.index,Ie=1;if(z.wireframe===!0){if(ve=B.getWireframeAttribute(V),ve===void 0)return;Ie=2}let Be=V.drawRange,Qe=V.attributes.position,Ae=Be.start*Ie,Ke=(Be.start+Be.count)*Ie;ce!==null&&(Ae=Math.max(Ae,ce.start*Ie),Ke=Math.min(Ke,(ce.start+ce.count)*Ie)),ve!==null?(Ae=Math.max(Ae,0),Ke=Math.min(Ke,ve.count)):Qe!=null&&(Ae=Math.max(Ae,0),Ke=Math.min(Ke,Qe.count));let Tt=Ke-Ae;if(Tt<0||Tt===1/0)return;ue.setup(k,z,he,V,ve);let ft,ut=q;if(ve!==null&&(ft=M.get(ve),ut=ee,ut.setIndex(ft)),k.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*Ln()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(k.isLine){let $t=z.linewidth;$t===void 0&&($t=1),oe.setLineWidth($t*Ln()),k.isLineSegments?ut.setMode(U.LINES):k.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else k.isPoints?ut.setMode(U.POINTS):k.isSprite&&ut.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ut.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let $t=k._multiDrawStarts,Ee=k._multiDrawCounts,on=k._multiDrawCount,rt=ve?M.get(ve).bytesPerElement:1,$i=Ue.get(z).currentProgram.getUniforms();for(let jt=0;jt<on;jt++)$i.setValue(U,"_gl_DrawID",jt),ut.render($t[jt]/rt,Ee[jt])}else if(k.isInstancedMesh)ut.renderInstances(Ae,Tt,k.count);else if(V.isInstancedBufferGeometry){let $t=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,$t);ut.renderInstances(Ae,Tt,Ee)}else ut.render(Ae,Tt)};function eu(T,D,V,z){F!==null&&T.isNodeMaterial&&F.setObject(z,T),St===!0&&J.setState(T,V,!1),T.transparent===!0&&T.side===Bn&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,br(T,D,z),T.side=Oi,T.needsUpdate=!0,br(T,D,z),T.side=Bn):br(T,D,z)}this.compile=function(T,D,V=null){V===null&&(V=T),F!==null&&F.renderStart(T,D,V),y=Y.get(V),y.init(D),E.push(y),V.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),T!==V&&T.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),Pn=this.localClippingEnabled,St=J.init(this.clippingPlanes,Pn),St===!0&&J.setGlobalState(this.clippingPlanes,D),F!==null&&re.render(y.state.shadowsArray,V,D);let z=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ce=k.material;if(ce)if(Array.isArray(ce))for(let we=0;we<ce.length;we++){let he=ce[we];eu(he,V,D,k),z.add(he)}else eu(ce,V,D,k),z.add(ce)}),y=E.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(T,D,V=null){let z=this.compile(T,D,V);return new Promise(k=>{function ce(){if(z.forEach(function(we){let ve=Ue.get(we).currentProgram;(ve===void 0||ve.isReady())&&z.delete(we)}),z.size===0){k(T);return}setTimeout(ce,10)}vt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ic=null;function cp(T){ic&&ic(T)}function tu(){Ki.stop()}function nu(){Ki.start()}let Ki=new of;Ki.setAnimationLoop(cp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){ic=T,te.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},te.addEventListener("sessionstart",tu),te.addEventListener("sessionend",nu),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,D);let V=te.enabled===!0&&te.isPresenting===!0,z=I!==null&&($===null||V)&&I.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,D,$),y=Y.get(T,E.length),y.init(D),y.state.textureUnits=ke.getTextureUnits(),E.push(y),xt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?qt.setFromArrayCamera(D):je.setFromProjectionMatrix(xt,Un,D.reversedDepth),Pn=this.localClippingEnabled,St=J.init(this.clippingPlanes,Pn),w=le.get(T,m.length),w.init(),m.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&sc(we,D,-1/0,R.sortObjects)}sc(T,D,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(y.state.lightsArray),R.sortObjects===!0&&w.sort(Ge,Ct),In=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,In&&Te.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&J.beginShadows();let k=y.state.shadowsArray;if(re.render(k,T,D),St===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let we=w.opaque,he=w.transmissive;if(y.setupLights(),D.isArrayCamera){let ve=D.cameras;if(he.length>0)for(let Ie=0,Be=ve.length;Ie<Be;Ie++){let Qe=ve[Ie];su(we,he,T,Qe)}In&&Te.render(T);for(let Ie=0,Be=ve.length;Ie<Be;Ie++){let Qe=ve[Ie];iu(w,T,Qe,Qe.viewport)}}else he.length>0&&su(we,he,T,D),In&&Te.render(T),iu(w,T,D)}$!==null&&H===0&&(ke.updateMultisampleRenderTarget($),ke.updateRenderTargetMipmap($)),z&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,D),ue.resetDefaultState(),X=-1,j=null,E.pop(),E.length>0?(y=E[E.length-1],ke.setTextureUnits(y.state.textureUnits),St===!0&&J.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,F!==null&&F.renderEnd()};function sc(T,D,V,z){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let we=D.isArrayCamera?qt:je;if(!T.frustumCulled||T.intersectsFrustum(we)){z&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let he=Q.update(T),ve=T.material;ve.visible&&w.push(T,he,ve,V,Yt.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let we=D.isArrayCamera?qt:je;if(!T.frustumCulled||T.intersectsFrustum(we)){let he=Q.update(T),ve=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Yt.copy(he.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(ve)){let Ie=he.groups;for(let Be=0,Qe=Ie.length;Be<Qe;Be++){let Ae=Ie[Be],Ke=ve[Ae.materialIndex];Ke&&Ke.visible&&w.push(T,he,Ke,V,Yt.z,Ae,D)}}else ve.visible&&w.push(T,he,ve,V,Yt.z,null,D)}}}let ce=T.children;for(let we=0,he=ce.length;we<he;we++)sc(ce[we],D,V,z)}function iu(T,D,V,z){let{opaque:k,transmissive:ce,transparent:we}=T;y.setupLightsView(V),St===!0&&J.setGlobalState(R.clippingPlanes,V),z&&oe.viewport(pe.copy(z)),k.length>0&&Aa(k,D,V),ce.length>0&&Aa(ce,D,V),we.length>0&&Aa(we,D,V),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function su(T,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let Ae=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new Mn(1,1,{generateMipmaps:!0,type:Ae?$n:pn,minFilter:Si,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ce=y.state.transmissionRenderTarget[z.id],we=z.viewport||pe;ce.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor(Z),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),In&&Te.render(V);let Be=R.toneMapping;R.toneMapping=ci;let Qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),St===!0&&J.setGlobalState(R.clippingPlanes,z),Aa(T,V,z),ke.updateMultisampleRenderTarget(ce),ke.updateRenderTargetMipmap(ce),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ke=0,Tt=D.length;Ke<Tt;Ke++){let ft=D[Ke],{object:ut,geometry:$t,material:Ee,group:on}=ft;if(Ee.side===Bn&&ut.layers.test(z.layers)){let rt=Ee.side;Ee.side=Jt,Ee.needsUpdate=!0,ru(ut,V,z,$t,Ee,on),Ee.side=rt,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(ce),ke.updateRenderTargetMipmap(ce))}R.setRenderTarget(he,ve,Ie),R.setClearColor(Z,fe),Qe!==void 0&&(z.viewport=Qe),R.toneMapping=Be}function Aa(T,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ce=T.length;k<ce;k++){let we=T[k],{object:he,geometry:ve,group:Ie}=we,Be=we.material;Be.allowOverride===!0&&z!==null&&(Be=z),he.layers.test(V.layers)&&ru(he,D,V,ve,Be,Ie)}}function ru(T,D,V,z,k,ce){F!==null&&k.isNodeMaterial&&F.setObject(T,k),T.onBeforeRender(R,D,V,z,k,ce),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(R,D,V,z,T,ce),k.transparent===!0&&k.side===Bn&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,R.renderBufferDirect(V,D,z,k,T,ce),k.side=Oi,k.needsUpdate=!0,R.renderBufferDirect(V,D,z,k,T,ce),k.side=Bn):R.renderBufferDirect(V,D,z,k,T,ce),T.onAfterRender(R,D,V,z,k,ce)}function au(T){let D=0;for(let V of T)V.texture!==null&&D++;return D}function br(T,D,V){D.isScene!==!0&&(D=_n);let z=Ue.get(T),k=y.state.lights,ce=y.state.shadowsArray,we=k.state.version,he=K.getParameters(T,k.state,ce,D,V,y.state.lightProbeGridArray),ve=K.getProgramCacheKey(he),Ie=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Be=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=A.get(T.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",qe),Ie=new Map,z.programs=Ie,z.programVariants=new Map);let Qe=Ie.get(ve);if(Qe!==void 0){if(z.currentProgram===Qe&&z.lightsStateVersion===we)return lu(T,he),Qe}else he.uniforms=K.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,V,he),T.onBeforeCompile(he,R),Qe=K.acquireProgram(he,ve),Ie.set(ve,Qe),z.uniforms=he.uniforms;let Ae=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=J.uniform),lu(T,he),z.needsLights=fp(T),z.lightsStateVersion=we,z.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=au(y.state.lightProbeGridArray),z.currentProgram=Qe,z.uniformsList=null,Qe}function hp(T,D,V,z,k){let ce=Ue.get(T),we=ce.currentProgram.id+","+z+","+k,he=ce.programVariants.get(we);return he===void 0?(he=br(T,D,V),ce.programVariants.set(we,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=z,ce.toneMapping=k),he}function ou(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=hr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function lu(T,D){let V=Ue.get(T);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function up(T,D,V,z,k){D.isScene!==!0&&(D=_n),ke.resetTextureUnits();let ce=D.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,he=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:et.workingColorSpace,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ie=A.get(z.envMap||we,ve),Be=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qe=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,Tt=!!V.morphAttributes.color,ft=ci;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ft=R.toneMapping);let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$t=ut!==void 0?ut.length:0,Ee=Ue.get(z),on=y.state.lights;if(St===!0&&(Pn===!0||T!==j)){let mt=T===j&&z.id===X;J.setState(z,T,mt)}let rt=!1,$i=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==on.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Ie||z.fog===!0&&Ee.fog!==ce||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==Be||Ee.vertexTangents!==Qe||Ee.morphTargets!==Ae||Ee.morphNormals!==Ke||Ee.morphColors!==Tt||Ee.morphTargetsCount!==$t||Ee.numLightProbeGrids!==au(y.state.lightProbeGridArray)?rt=!0:(Ee.outputColorSpace!==he||Ee.toneMapping!==ft)&&($i=!0):(rt=!0,Ee.__version=z.version);let jt=Ee.currentProgram;(rt===!0||$i===!0)&&(jt=$i===!0?hp(z,D,k,he,ft):br(z,D,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,jt,Ee));let Ra=!1,Ei=!1,ji=!1,nt=jt.getUniforms(),kt=Ee.uniforms;if(oe.useProgram(jt.program)&&(Ra=!0,Ei=!0,ji=!0),z.id!==X&&(X=z.id,Ei=!0),Ra||j!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(U,"projectionMatrix",T.projectionMatrix),nt.setValue(U,"viewMatrix",T.matrixWorldInverse);let Ut=nt.map.cameraPosition;Ut!==void 0&&Ut.setValue(U,Hn.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&nt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&nt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Ei=!0,ji=!0)}if(Ee.needsLights&&(on.state.sunShadowMap.length>0&&nt.setValue(U,"sunShadowMap",on.state.sunShadowMap,ke),on.state.directionalShadowMap.length>0&&nt.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,ke),on.state.spotShadowMap.length>0&&nt.setValue(U,"spotShadowMap",on.state.spotShadowMap,ke),on.state.pointShadowMap.length>0&&nt.setValue(U,"pointShadowMap",on.state.pointShadowMap,ke)),k.isSkinnedMesh){nt.setOptional(U,k,"bindMatrix"),nt.setOptional(U,k,"bindMatrixInverse");let mt=k.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),nt.setValue(U,"boneTexture",mt.boneTexture,ke))}k.isBatchedMesh&&(nt.setOptional(U,k,"batchingTexture"),nt.setValue(U,"batchingTexture",k._matricesTexture,ke),nt.setOptional(U,k,"batchingIdTexture"),nt.setValue(U,"batchingIdTexture",k._indirectTexture,ke),nt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&nt.setValue(U,"batchingColorTexture",k._colorsTexture,ke));let Vn=V.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&C.update(k,V,jt),(Ei||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,nt.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(kt.envMapIntensity.value=D.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Zx()),Ei){if(nt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&dp(kt,ji),ce&&z.fog===!0&&se.refreshFogUniforms(kt,ce),se.refreshMaterialUniforms(kt,z,xe,Pe,y.state.transmissionRenderTarget[T.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let mt=S,Ut=0;for(let ei of y.state.lightProbeGridArray)ei.texture!==null&&(mt.textures[Ut]=ei.texture,mt.min[Ut]=ei.boundingBox.min,mt.max[Ut]=ei.boundingBox.max,mt.resolution[Ut]=ei.resolution,mt.intensity[Ut]=ei.intensity,Ut++);for(let ei in mt)mt[ei].length=Ut;kt.probesSH.value=mt.textures,kt.probesMin.value=mt.min,kt.probesMax.value=mt.max,kt.probesResolution.value=mt.resolution,kt.probesIntensity.value=mt.intensity}hr.upload(U,ou(Ee),kt,ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(hr.upload(U,ou(Ee),kt,ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&nt.setValue(U,"center",k.center),nt.setValue(U,"modelViewMatrix",k.modelViewMatrix),nt.setValue(U,"normalMatrix",k.normalMatrix),nt.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let mt=z.uniformsGroups;for(let Ut=0,ei=mt.length;Ut<ei;Ut++){let hu=mt[Ut];me.update(hu,jt),me.bind(hu,jt)}}return jt}function dp(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,D,V){let z=Ue.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=D,Ue.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let V=Ue.get(T);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,V=0){$=T,W=D,H=V;let z=null,k=!1,ce=!1;if(T){let he=Ue.get(T);if(he.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(U.FRAMEBUFFER,he.__webglFramebuffer),pe.copy(T.viewport),ye.copy(T.scissor),We=T.scissorTest,oe.viewport(pe),oe.scissor(ye),oe.setScissorTest(We),X=-1;return}else if(he.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(he.__hasExternalTextures)ke.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ce=!0);let Ie=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?z=Ie[D][V]:z=Ie[D],k=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?z=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?z=Ie[V]:z=Ie,pe.copy(T.viewport),ye.copy(T.scissor),We=T.scissorTest}else pe.copy(Ne).multiplyScalar(xe).round(),ye.copy(ht).multiplyScalar(xe).round(),We=_t;if(V!==0&&(z=L),oe.bindFramebuffer(U.FRAMEBUFFER,z)&&oe.drawBuffers(T,z),oe.viewport(pe),oe.scissor(ye),oe.setScissorTest(We),k){let he=Ue.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,he.__webglTexture,V)}else if(ce){let he=D;for(let ve=0;ve<T.textures.length;ve++){let Ie=Ue.get(T.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Ie.__webglTexture,V,he)}}else if(T!==null&&V!==0){let he=Ue.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,V)}X=-1};function cu(T){let D=Ue.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=yt.textureFormatReadable(T.format),D.__typeReadable=yt.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,V,z,k,ce,we,he=0){if(!(T&&T.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ie=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,ve);try{let Be=T.textures[he],Qe=Be.format,Ae=Be.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let Ke=cu(Be);if(Ke.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-z&&V>=0&&V<=T.height-k&&U.readPixels(D,V,z,k,ie.convert(Qe),ie.convert(Ae),ce)}finally{oe.bindFramebuffer(U.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,D,V,z,k,ce,we,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve)if(D>=0&&D<=T.width-z&&V>=0&&V<=T.height-k){let Ie=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,ve);let Be=T.textures[he],Qe=Be.format,Ae=Be.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let Ke=cu(Be);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(D,V,z,k,ie.convert(Qe),ie.convert(Ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);let ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pd(U,ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Tt),U.deleteSync(ft),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,V=0){let z=Math.pow(2,-V),k=Math.floor(T.image.width*z),ce=Math.floor(T.image.height*z),we=D!==null?D.x:0,he=D!==null?D.y:0;ke.setTexture2D(T,0),oe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,we,he,k,ce),oe.unbindTexture()},this.copyTextureToTexture=function(T,D,V=null,z=null,k=0,ce=0){let we,he,ve,Ie,Be,Qe,Ae,Ke,Tt,ft=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(V!==null)we=V.max.x-V.min.x,he=V.max.y-V.min.y,ve=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Be=V.min.y,Qe=V.isBox3?V.min.z:0;else{let nt=Math.pow(2,-k);we=Math.floor(T.width*nt),he=Math.floor(T.height*nt),T.isDataArrayTexture?ve=ft.depth:T.isData3DTexture?ve=Math.floor(ft.depth*nt):ve=1,Ie=0,Be=0,Qe=0}z!==null?(Ae=z.x,Ke=z.y,Tt=z.z):(Ae=0,Ke=0,Tt=0);let ut=ie.convert(D.format),$t=ie.convert(D.type),Ee;D.isData3DTexture?(ke.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ke.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(ke.setTexture2D(D,0),Ee=U.TEXTURE_2D),oe.activeTexture(U.TEXTURE0),oe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),oe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),oe.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let on=oe.getParameter(U.UNPACK_ROW_LENGTH),rt=oe.getParameter(U.UNPACK_IMAGE_HEIGHT),$i=oe.getParameter(U.UNPACK_SKIP_PIXELS),jt=oe.getParameter(U.UNPACK_SKIP_ROWS),Ra=oe.getParameter(U.UNPACK_SKIP_IMAGES);oe.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Be),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);let Ei=T.isDataArrayTexture||T.isData3DTexture,ji=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let nt=Ue.get(T),kt=Ue.get(D),Vn=Ue.get(nt.__renderTarget),mt=Ue.get(kt.__renderTarget);oe.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ut=0;Ut<ve;Ut++)Ei&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,k,Qe+Ut),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(D).__webglTexture,ce,Tt+Ut)),U.blitFramebuffer(Ie,Be,Ie+we,Be+he,Ae,Ke,Ae+we,Ke+he,U.DEPTH_BUFFER_BIT,U.NEAREST);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Ue.has(T)){let nt=Ue.get(T),kt=Ue.get(D);oe.bindFramebuffer(U.READ_FRAMEBUFFER,O),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Vn=0;Vn<ve;Vn++)Ei?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.__webglTexture,k,Qe+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nt.__webglTexture,k),ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,ce,Tt+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,ce),k!==0?U.blitFramebuffer(Ie,Be,Ie+we,Be+he,Ae,Ke,Ae+we,Ke+he,U.COLOR_BUFFER_BIT,U.NEAREST):ji?U.copyTexSubImage3D(Ee,ce,Ae,Ke,Tt+Vn,Ie,Be,we,he):U.copyTexSubImage2D(Ee,ce,Ae,Ke,Ie,Be,we,he);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ee,ce,Ae,Ke,Tt,we,he,ve,ut,$t,ft.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,ce,Ae,Ke,Tt,ft.width,ft.height,ve,ut,ft.data):U.texSubImage3D(Ee,ce,Ae,Ke,Tt,we,he,ve,ut,$t,ft):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,we,he,ut,$t,ft.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,ft.width,ft.height,ut,ft.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,we,he,ut,$t,ft);oe.pixelStorei(U.UNPACK_ROW_LENGTH,on),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,$i),oe.pixelStorei(U.UNPACK_SKIP_ROWS,jt),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,Ra),ce===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),oe.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var xf=i=>{let e=new Le(i);return[e.r,e.g,e.b]},hn=(i,e)=>{let t=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(e>0?s+(255-s)*e:s*(1+e))));return"#"+(1<<24|n(t>>16)<<16|n(t>>8&255)<<8|n(t&255)).toString(16).slice(1)},Jx={null:0,fabric:1,noise:2,wood:3,woodx:4,woodz:5,knit:6,leather:7},yf=1024,Mf=new Float32Array(yf*3*4),bf=new Ii(Mf,3,yf,Sn,cn),Kx=0,Ph={};function Ve(i,e=.6,t={}){let n=i+e+JSON.stringify(t);if(n in Ph)return Ph[n];let s=Kx++,r=xf(i),a=xf(t.c2||hn(i,-.32));return Mf.set([...r,Jx[t.kind||null],...a,t.scale||1,e,t.metal||0,t.emit||0,t.kind?t.bump??.3:0],s*12),bf.needsUpdate=!0,Ph[n]=s}var wt=(i,e=1.1)=>Ve(i,.92,{kind:"fabric",scale:e,c2:hn(i,-.18),bump:.5});function $x(){let e=new Uint8Array(262144),t=(o=>()=>(o=o*16807%2147483647)/2147483647)(77),n=new Float32Array(256*256),s=.5,r=0;for(let o=16;o<=128;o*=2){let l=Float32Array.from({length:o*o},t),c=256/o;for(let h=0;h<256;h++)for(let d=0;d<256;d++){let u=d/c,f=h/c,g=u|0,x=f|0,_=u-g,p=f-x;_=_*_*(3-2*_),p=p*p*(3-2*p);let b=(g+1)%o,v=(x+1)%o;n[h*256+d]+=s*((l[x*o+g]*(1-_)+l[x*o+b]*_)*(1-p)+(l[v*o+g]*(1-_)+l[v*o+b]*_)*p)}r+=s,s*=.5}for(let o=0;o<256*256;o++){let l=Math.max(0,Math.min(255,((n[o]/r-.5)*1.5+.5)*255));e.set([l,l,l,255],o*4)}let a=new Ii(e,256,256);return a.wrapS=a.wrapT=Vs,a.magFilter=Gt,a.minFilter=Si,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Ti={base:{value:new Le(1,1,1)},lamp:{value:new Le},neon:{value:new Le},tree:{value:new Le}},jx={uPal:{value:bf},uNoise:{value:$x()}};function Nh(i,e,t){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,jx,{uBase:Ti.base,uLamp:Ti.lamp,uNeon:Ti.neon,uTree:Ti.tree,uLM0:i.userData.lm0,uLM1:i.userData.lm1});let s="uniform sampler2D uPal;attribute float mi;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;varying vec3 vO;varying vec3 vON;"+(e?t?"attribute vec2 lmuv;varying vec2 vLM;":"attribute vec3 l0;attribute vec3 l1;varying vec3 vL0;varying vec3 vL1;":"");n.vertexShader=s+`
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      int pi=int(mi+.5);vA=texelFetch(uPal,ivec2(0,pi),0);vB=texelFetch(uPal,ivec2(1,pi),0);vC=texelFetch(uPal,ivec2(2,pi),0);vO=position;vON=normal;`+(e?t?"vLM=lmuv;":"vL0=l0*l0*4.;vL1=l1*l1*4.;":""));let a=`uniform sampler2D uNoise;flat varying vec4 vA;flat varying vec4 vB;flat varying vec4 vC;varying vec3 vO;varying vec3 vON;uniform vec3 uBase,uLamp,uNeon,uTree;
      ${e?t?"uniform sampler2D uLM0,uLM1;varying vec2 vLM;":"varying vec3 vL0;varying vec3 vL1;":""}
      float tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=(w.x+w.y+w.z);p/=16.;return texture2D(uNoise,p.yz+.13).r*w.x+texture2D(uNoise,p.xz+.37).r*w.y+texture2D(uNoise,p.xy).r*w.z;}
      float surf(){float k=vA.w,sc=vB.w;vec3 p=vO*sc,n=normalize(vON+1e-5);if(k<.5)return .5;if(k<2.5||k>6.5)return .47+(tri(p*1.7,n)-.47)*.55;
        if(k<5.5){vec3 q=k<3.5?vec3(p.x,p.y*.09,p.z):k<4.5?vec3(p.x*.08,p.y,p.z):vec3(p.x,p.y,p.z*.08);return .43+(tri(q*.34+.5*tri(q*.12,n),n)-.43)*.62;}
        float a=(vO.x*.9+vO.z*.35)*sc*5.+tri(p,n)*4.;return mix(.5,.5+.26*sin(a),clamp(1.6-fwidth(a),0.,1.));}`+`
`+n.fragmentShader.replace("#include <color_fragment>","float hS=surf();float isK=step(.5,vA.w);vec3 baseC=mix(vA.rgb,vB.rgb,isK*clamp((hS-.35)/.35,0.,1.));diffuseColor.rgb*=baseC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vC.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vC.y;").replace("#include <normal_fragment_maps>",`if(vC.w>.01){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);float hh=hS*vC.w*1.5;vec2 dh=vec2(dFdx(hh),dFdy(hh));float px=length(sx)+length(sy);dh*=clamp(1.2-px*1.5,0.,1.);
         vec3 gr=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-gr);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance=vA.rgb*vC.z;");e&&(a=a.replace("#include <lights_fragment_begin>",`
        vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);
        ${t?"vec3 b0=texture2D(uLM0,vLM).rgb,b1=texture2D(uLM1,vLM).rgb;b0*=b0*4.;b1*=b1*4.;":"vec3 b0=vL0,b1=vL1;"}
        vec3 bL=b0*uBase+b1.r*uLamp+b1.g*uNeon+b1.b*uTree;
        vec3 gN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));float relief=dot(normal,normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)))-dot(normalize(vNormal),normalize(mat3(viewMatrix)*vec3(-.35,-.45,.82)));bL*=clamp(1.+relief*.7,.45,1.5);
        reflectedLight.indirectDiffuse+=bL*baseC*(1.-vC.y);
        #ifdef USE_ENVMAP
        {vec3 F0=mix(vec3(.04),baseC,vC.y);float nv=clamp(dot(normal,geometryViewDir),0.,1.);vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 r=vC.x*c0+c1;float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a4+r.zw;
         reflectedLight.indirectSpecular+=getIBLRadiance(geometryViewDir,normal,vC.x)*(F0*AB.x+AB.y)*clamp(dot(bL,vec3(.5)),.0,1.4);}
        #endif`).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","").replace("#include <aomap_fragment>","")),n.fragmentShader=a},i.customProgramCacheKey=()=>"dx"+e+t,i}var Sf=Nh(new os({roughness:1}),!1,!1),Qx=Nh(new os({roughness:1}),!0,!1);function ev(i,e){let t=new os({roughness:1});return t.userData.lm0={value:i},t.userData.lm1={value:e},Nh(t,!0,!0)}async function Tf(i){let e=i.pal.map(([l,c,h,d,u,f,g,x])=>Ve(l,h,{metal:d,emit:u,kind:f,scale:g,bump:x,c2:c})),t=Uint8Array.from(atob(i.bin),l=>l.charCodeAt(0)),n=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),s=async l=>{let c=new Image;c.src=l,await c.decode();let h=new Vt(c);return h.flipY=!0,h.colorSpace=jn,h.generateMipmaps=!1,h.minFilter=h.magFilter=Gt,h.needsUpdate=!0,h},r=ev(await s(i.lm0),await s(i.lm1)),a=0,o={};for(let{n:l,v:c,i:h,lo:d,sc:u}of i.nodes){let f=m=>n.subarray(a+m*c,a+(m+1)*c),g=new Float32Array(c*3),x=new Int8Array(c*4),_=new Uint16Array(c),p=l==="shell";for(let m=0;m<3;m++){let E=f(m*2),I=f(m*2+1),R=f(6+m);for(let P=0;P<c;P++)g[P*3+m]=d[m]+(E[P]|I[P]<<8)/65535*u[m],x[P*4+m]=R[P]<<24>>24}let b=f(9);for(let m=0;m<c;m++)_[m]=e[b[m]];let v=new Et;if(v.setAttribute("position",new Mt(g,3)),v.setAttribute("normal",new Mt(x,4,!0)),v.setAttribute("mi",new Mt(_,1)),p){let m=new Uint16Array(c*2);for(let E=0;E<2;E++){let I=f(10+E*2),R=f(11+E*2);for(let P=0;P<c;P++)m[P*2+E]=I[P]|R[P]<<8}v.setAttribute("lmuv",new Mt(m,2,!0))}else for(let[m,E]of[["l0",10],["l1",13]]){let I=new Uint8Array(c*4);for(let R=0;R<3;R++){let P=f(E+R);for(let F=0;F<c;F++)I[F*4+R]=P[F]}v.setAttribute(m,new Mt(I,4,!0))}a+=16*c;let S=new Uint32Array(h),w=0;for(let m=0;m<h;m++)w+=n[a+m]|n[a+h+m]<<8|n[a+2*h+m]<<16|n[a+3*h+m]<<24,S[m]=w;a+=4*h,v.setIndex(new Mt(S,1));let y=new lt(v,p?r:Qx);y.name=l,o[l]=y}return o}var Ih=(i,e,t)=>new N(i,e,t),vf=Math.sign,Lh=Math.abs;function wf(i,e,t,n,s,r,a,o,l){let c=n.length,h=l?0:o?3:0,d=r+1+h*2,u=[],f=[];for(let b=0;b<=r;b++){let v=b/r*(l?c:c-1),S=Math.min(Math.floor(v),l?c-1:c-2);v-=S;let w=L=>n[l?(L+c)%c:Math.max(0,Math.min(c-1,L))],y=w(S-1),m=w(S),E=w(S+1),I=w(S+2),R=[];for(let L=0;L<3;L++){let O=(E[L]-y[L])*.5,G=(I[L]-m[L])*.5,W=v*v,H=W*v;R.push((2*H-3*W+1)*m[L]+(H-2*W+v)*O+(-2*H+3*W)*E[L]+(H-W)*G)}u.push(R);let P=s[l?S%c:S],F=s[l?(S+1)%c:Math.min(c-1,S+1)];f.push(P+(F-P)*v)}let g=0,x=0,_=0,p=t;for(let b=0;b<d;b++){let v=Math.max(0,Math.min(r,b-h)),S=u[l&&v===0?r-1:Math.max(0,v-1)],w=u[l&&v===r?1:Math.min(r,v+1)],y=u[v],m=w[0]-S[0],E=w[1]-S[1],I=w[2]-S[2],R=Math.hypot(m,E,I)||1;m/=R,E/=R,I/=R,b===0&&(Lh(I)<.9?(g=-E,x=m,_=0):(g=1,x=0,_=0));let P=g*m+x*E+_*I;g-=P*m,x-=P*E,_-=P*I,R=Math.hypot(g,x,_)||1,g/=R,x/=R,_/=R;let F=E*_-I*x,L=I*g-m*_,O=m*x-E*g,G=0;b<h?G=-(1-b/h):b>h+r&&(G=(b-h-r)/h);let W=G*Math.PI/2,H=f[v]*Math.max(.02,Math.cos(W)),$=f[v]*Math.sin(W),X=Math.cos(W),j=Math.sin(W);for(let pe=0;pe<a;pe++){let ye=pe/a*6.28318,We=Math.cos(ye),Z=Math.sin(ye),fe=g*We+F*Z,be=x*We+L*Z,Pe=_*We+O*Z;i[p*3]=y[0]+fe*H+m*$,i[p*3+1]=y[1]+be*H+E*$,i[p*3+2]=y[2]+Pe*H+I*$,e[p*3]=fe*X+m*j,e[p*3+1]=be*X+E*j,e[p*3+2]=Pe*X+I*j,p++}}return d*a}function Ef(i,e,t,n,s,r){let a=t+1+(r?0:s?6:0);for(let o=0;o<a-1;o++)for(let l=0;l<n;l++){let c=e+o*n+l,h=e+o*n+(l+1)%n;i.push(c,h,h+n,c,h+n,c+n)}}var Dh=class i{constructor(e=new Ye,t={P:[],N:[],M:[],I:[]}){this.M=e,this.a=t}sub(e=0,t=0,n=0,{rz:s=0,rx:r=0,ry:a=0,sc:o=1}={}){let l=this.M.clone().multiply(new Ye().makeTranslation(e,t,n)),c=new Ye;for(let[h,d]of[["makeRotationZ",s],["makeRotationX",r],["makeRotationY",a]])d&&l.multiply(c[h](d));return o!==1&&l.scale(Ih(o,o,o)),new i(l,this.a)}raw(e,t,n,s){let r=this.a,a=r.P.length/3,o=new ze().getNormalMatrix(this.M),l=Ih();for(let c=0;c<e.length;c+=3)l.set(e[c],e[c+1],e[c+2]).applyMatrix4(this.M),r.P.push(l.x,l.y,l.z),l.set(t[c],t[c+1],t[c+2]).applyMatrix3(o).normalize(),r.N.push(l.x,l.y,l.z),r.M.push(s);for(let c of n)r.I.push(a+c);return this}se(e,t,n,s,r,a,o,l=1,c=1,h=22,d=12){let u=(p,b)=>vf(Math.cos(p))*Lh(Math.cos(p))**b,f=(p,b)=>vf(Math.sin(p))*Lh(Math.sin(p))**b,g=[],x=[],_=[];for(let p=0;p<=d;p++){let b=-Math.PI/2+Math.PI*p/d,v=p%d?1:0;for(let S=0;S<h;S++){let w=6.283185*S/h;g.push(e+s*u(b,l)*u(w,c)*v,t+r*u(b,l)*f(w,c)*v,n+a*f(b,l));let y=Ih(u(b,2-l)*u(w,2-c)/s,u(b,2-l)*f(w,2-c)/r,f(b,2-l)/a).normalize();x.push(y.x,y.y,y.z)}}for(let p=0;p<d;p++)for(let b=0;b<h;b++){let v=p*h+b,S=p*h+(b+1)%h;p&&_.push(v,S,S+h),p<d-1&&_.push(v,S+h,v+h)}return this.raw(g,x,_,o)}ball(e,t,n,s,r,a=14){return this.se(e,t,n,s,s,s,r,1,1,a,Math.max(6,a>>1))}lathe(e,t,n,s,r=24,a=1){let o=[],l=[],c=[];for(let h=0;h<n.length-1;h++){let[d,u]=n[h],[f,g]=n[h+1],x=o.length/3,_=v=>{let S=n[v],w=n[v+1],y=Math.hypot(w[1]-S[1],w[0]-S[0])||1;return[(w[1]-S[1])/y,(S[0]-w[0])/y]},p=_(h),b=v=>{if(v<0||v>n.length-2)return p;let S=_(v);return S[0]*p[0]+S[1]*p[1]>.64?[S[0]+p[0],S[1]+p[1]]:p};for(let[v,S,[w,y]]of[[d,u,b(h-1)],[f,g,b(h+1)]])for(let m=0;m<r;m++){let E=6.283185*m/r;o.push(e+v*Math.cos(E),t+v*a*Math.sin(E),S),l.push(w*Math.cos(E),w*Math.sin(E)/a,y)}for(let v=0;v<r;v++){let S=x+v,w=x+(v+1)%r;c.push(S,w,w+r,S,w+r,S+r)}}for(let[h,d]of[[0,-1],[n.length-1,1]]){let[u,f]=n[h],g=o.length/3;o.push(e,t,f),l.push(0,0,d);for(let x=0;x<r;x++){let _=6.283185*x/r;o.push(e+u*Math.cos(_),t+u*a*Math.sin(_),f),l.push(0,0,d)}for(let x=0;x<r;x++){let _=g+1+x,p=g+1+(x+1)%r;d>0?c.push(g,_,p):c.push(g,p,_)}}return this.raw(o,l,c,s)}cyl(e,t,n,s,r,a,o=r,l=20){return this.lathe(e,t,[[r,n],[o,s]],a,l)}tube(e,t,n,{closed:s=!1,seg:r=0,ring:a=0,round:o=!1}={}){let l=Array.isArray(t)?t:e.map(()=>t),c=Math.max(...l);r=r||Math.max(3,(e.length-(s?0:1))*(e.length>12?1:4)),a=a||(c<.4?5:c<1?7:10);let h=[],d=[],u=[];return wf(h,d,0,e,l,r,a,o||!s,s),Ef(u,0,r,a,o||!s,s),this.raw(h,d,u,n)}limb(e,t,n){return this.tube(e,t,n,{round:!0})}torus(e,t,n,s,r,a,o="z",l=24){let c=[];for(let h=0;h<l;h++){let d=6.283185*h/l,u=s*Math.cos(d),f=s*Math.sin(d);c.push(o==="z"?[e+u,t+f,n]:o==="y"?[e+u,t,n+f]:[e,t+u,n+f])}return this.tube(c,r,a,{closed:!0,seg:l})}box(e,t,n,s,r,a,o,l=.4){let c=[(t-e)/2,(s-n)/2,(a-r)/2],h=[(e+t)/2,(n+s)/2,(r+a)/2];l=Math.min(l,.45*Math.min(...c)*2);let d=[],u=[],f=[];for(let g=0;g<3;g++)for(let x of[-1,1]){let _=(g+1)%3,p=(g+2)%3,b=d.length/3,v=[[-1,1],[-1,.4],[-1,0],[1,0],[1,.4],[1,1]];for(let[S,w]of v)for(let[y,m]of v){let E=[0,0,0];E[g]=x,E[_]=y*m,E[p]=S*w;let I=Math.hypot(...E),R=[0,0,0];for(let P=0;P<3;P++){E[P]/=I;let F=P===g?x:P===_?y:S;R[P]=h[P]+F*(c[P]-l)+E[P]*l}d.push(...R),u.push(...E)}for(let S=0;S<5;S++)for(let w=0;w<5;w++){let y=b+S*6+w,m=y+1;x>0?f.push(y,m,m+6,y,m+6,y+6):f.push(y,m+6,m,y,y+6,m+6)}}return this.raw(d,u,f,o)}geo(){let e=new Et,t=this.a;return e.setAttribute("position",new it(t.P,3)),e.setAttribute("normal",new it(t.N,3)),e.setAttribute("mi",new it(t.M,1)),e.setIndex(t.I),e}mesh(){return new lt(this.geo(),Sf)}},Tn=i=>{let e=new Dh;return i(e),e.mesh()},va=class{constructor(e,t=9,n=10){this.n=e.length,this.seg=t,this.ring=n;let s=(t+7)*n,r=[],a=[];this.per=s,e.forEach((l,c)=>{Ef(r,c*s,t,n,!0,!1);for(let h=0;h<s;h++)a.push(l)});let o=new Et;this.P=new Float32Array(s*this.n*3),this.N=new Float32Array(s*this.n*3),o.setAttribute("position",new Mt(this.P,3)),o.setAttribute("normal",new Mt(this.N,3)),o.setAttribute("mi",new it(a,1)),o.setIndex(r),this.mesh=new lt(o,Sf),this.mesh.frustumCulled=!1}set(e,t,n){wf(this.P,this.N,e*this.per,t,n,this.seg,this.ring,!0,!1)}done(){this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.normal.needsUpdate=!0}};var Uh={teams:{mgr:"#b388ff",head:"#ffd166",qc:"#6fdc8c",gs:"#4ea3f2",dog:"#f25c54",ai:"#7bdff2",rep:"#f2c14e"},agents:[{name:"Ashlyn",team:"dog",role:"Dog Expert",m:!1,skin:"#f5d0b5",hair:"#4a2c1c",coat:"#8c8e93",hat:!1,ph:1.7,glasses:!0,beard:!1,freck:!1,ear:!1,pat:0,hs:"hbun",inner:"#1e1c24",pants:"#3e5634",shoe:"#5e3c22",boots:!0,gl:"sun",glC:"#c9a25c",neck:"#f4efe2"},{name:"Teresa",nick:"Оля",team:"dog",role:"Dog Expert",m:!1,skin:"#f2d2bc",hair:"#2e1c14",coat:"#2a2830",hat:!0,ph:5.6,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"wavy"},{name:"Ave",team:"dog",role:"Dog Expert",m:!1,skin:"#f2c9ae",hair:"#7a5232",coat:"#24232a",hat:!1,ph:3.67,glasses:!1,beard:!1,freck:!1,ear:!0,pat:0,hs:"wavy",earC:"#d8dce6",lip:"#c4283a"},{name:"Lisa",team:"dog",role:"Dog Expert",m:!1,skin:"#f6d8c6",hair:"#c8562a",coat:"#2a2830",hat:!1,ph:7.3,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"wavy",neck:"#e0c070"},{name:"Daimon",team:"dog",role:"Dog Expert",m:!0,skin:"#f0c8a8",hair:"#3a2618",coat:"#2a2830",hat:!1,ph:7.38,glasses:!1,beard:"mous",freck:!1,ear:!1,pat:0,hs:"messy",inner:"#3a3844"},{name:"Dana",team:"gs",role:"General Support",m:!1,skin:"#f2cdb4",hair:"#6e4c30",coat:"#2a2830",hat:!1,ph:7.83,glasses:!1,beard:!1,freck:!1,ear:!1,pat:2,hs:"ponyF"},{name:"Fred",team:"gs",role:"General Support",m:!0,skin:"#f0c6a6",hair:"#2e2018",coat:"#2a2830",hat:!0,ph:2.59,glasses:!0,beard:!0,freck:!1,ear:!1,pat:0,hs:"short",glC:"#c8ccd4"},{name:"Dean",team:"gs",role:"General Support",m:!0,skin:"#f2c4a4",hair:"#6a4428",coat:"#3a4458",hat:!1,ph:4.81,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"quiff",inner:"#1e1d24"},{name:"Bobert",nick:"Міша",team:"qc",role:"CX",m:!0,skin:"#f2cbb0",hair:"#eeeae0",coat:"#2a2830",hat:!1,ph:6.97,glasses:!0,beard:!1,freck:!1,ear:!1,pat:0,hs:"messy",gl:"big",glC:"#c8ccd4"},{name:"Taylor",team:"qc",role:"CX",m:!0,skin:"#e8b896",hair:"#2e2016",coat:"#f0eee8",hat:!1,ph:7.53,glasses:!1,beard:!0,freck:!1,ear:!1,pat:0,hs:"fade"},{name:"Ashley",team:"qc",role:"CX Team Lead",m:!1,skin:"#f5d6c4",hair:"#4a2a1a",coat:"#eeebe4",hat:!1,ph:4.58,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"wavy"},{name:"Sophia",team:"mgr",role:"Support Manager",m:!1,skin:"#f2ccb2",hair:"#5a3a24",coat:"#eeebe4",hat:!1,ph:1.56,glasses:!1,beard:!1,freck:!1,ear:!0,pat:0,hs:"long"},{name:"Melissa",team:"mgr",role:"Support Manager",m:!1,skin:"#f4d0b8",hair:"#c87a48",coat:"#ece0d0",hat:!1,ph:4.45,glasses:!0,beard:!1,freck:!0,ear:!1,pat:2,hs:"wavy",gl:"round",glC:"#4a3a42",neck:"#c8ccd4"},{name:"April",team:"mgr",role:"Support Manager",m:!1,skin:"#f2cbb0",hair:"#6a4a30",coat:"#2a3048",hat:!1,ph:5.97,glasses:!1,beard:!1,freck:!0,ear:!1,pat:3,hs:"mid",inner:"#8a8a80"},{name:"Anna",team:"mgr",role:"Team Lead",m:!1,skin:"#f4d2bc",hair:"#b8202e",coat:"#2c3660",hat:!1,ph:7.68,glasses:!1,beard:!1,freck:!1,ear:!1,pat:1,hs:"long"},{name:"Anastasiia",team:"mgr",role:"Operations Manager",m:!1,skin:"#f2cdb6",hair:"#3a2216",coat:"#eeebe4",hat:!1,ph:.54,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"bob"},{name:"Bohdan",team:"ai",role:"AI Operations Lead",m:!0,skin:"#f4d0b8",hair:"#c9a878",coat:"#e4e4de",hat:!1,ph:.89,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"quiff",inner:"#8a4a2a"},{name:"Borys",team:"ai",role:"AI & Automations Operations Manager",m:!0,skin:"#e8bc98",hair:"#2a1a12",coat:"#2a2830",hat:!1,ph:1.38,glasses:!1,beard:!0,freck:!1,ear:!1,pat:0,hs:"manbun"},{name:"Julie",team:"rep",role:"Reputation",m:!1,skin:"#f2cdb4",hair:"#5a3a26",coat:"#2a2830",hat:!1,ph:8.21,glasses:!1,beard:!1,freck:!1,ear:!0,pat:0,hs:"long",neck:"#e0b84a",tips:"#9a6a44"},{name:"Matthew",team:"rep",role:"Reputation",m:!0,skin:"#f4d0b8",hair:"#7a5a3a",coat:"#2a2830",hat:!1,ph:4.35,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"quiff"},{name:"Sarah",team:"rep",role:"Reputation",m:!1,skin:"#f4d0b8",hair:"#8a6238",coat:"#f2efe8",hat:!1,ph:8.79,glasses:!1,beard:!1,freck:!0,ear:!1,pat:0,hs:"wavy",neck:"#c8ccd4"},{name:"Lily",team:"rep",role:"Reputation",m:!1,skin:"#f4d4c0",hair:"#b09070",coat:"#3e322c",hat:!1,ph:.25,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"wavy",inner:"#4a5068",neck:"#1a1a1a"},{name:"Rose",team:"rep",role:"Reputation",m:!1,skin:"#f4d2bc",hair:"#9a7a58",coat:"#e8e2d6",hat:!1,ph:5.88,glasses:!1,beard:!1,freck:!1,ear:!0,pat:3,hs:"long",inner:"#b8a090"},{name:"Alina",team:"head",role:"Head of Customer Support",m:!1,skin:"#f2cdb4",hair:"#6a4430",coat:"#2a2830",hat:!1,ph:8.79,glasses:!1,beard:!1,freck:!0,ear:!1,pat:0,hs:"bob"},{name:"Vitaliia",team:"head",role:"L&D Manager",m:!1,skin:"#f0c8a8",hair:"#2a1a12",coat:"#e8e6e0",hat:!1,ph:7.78,glasses:!1,beard:!1,freck:!1,ear:!1,pat:1,hs:"wavy"},{name:"Nastya",team:"head",role:"HR People Partner",m:!1,skin:"#f4d2bc",hair:"#3a2218",coat:"#1e2230",hat:!1,ph:.77,glasses:!1,beard:!1,freck:!1,ear:!1,pat:0,hs:"wavy",neck:"#e0b84a"},{name:"Daryna",team:"head",role:"HR Business Partner",m:!1,skin:"#f4d0b8",hair:"#5a3a24",coat:"#24232c",hat:!1,ph:1.24,glasses:!0,beard:!1,freck:!1,ear:!1,pat:0,hs:"curlbob",inner:"#f2efe8",gl:"thick",glC:"#8a5a34"},{name:"Courier",team:"dog",m:!0,skin:"#e8b08a",hair:"#2a1d14",coat:"#d0301f",hat:!0,pat:0,hs:"short",ph:1}]};var Af=1.15,un=(i,e,t)=>[i,-e,t],Fh=(i,e,t)=>i+(e-i)*t,Oh=(i,e,t)=>Math.max(e,Math.min(t,i)),fi=Math.PI,Rf=7,pr=()=>(Rf=Rf*16807%2147483647)/2147483647,Vl=(i,e)=>i+pr()*(e-i),ki={rest:[[-5.5,.6,1.4],[5.5,.6,1.4]],lap:[[-3.4,4,1.9],[3.4,4,1.9]],book:[[-4,5,4.2],[4,5,4.2]],cup:[[-3.4,4,1.9],[1.6,5,5]],lotus:[[-1.6,4.6,3.2],[1.6,4.6,3.2]],give:[[-2,7,6],[2,7,6]],pack:[[-2.6,6.6,3.4],[3,6,2.8]],thumb:[[-5.5,.6,1.4],[5.6,3,11.5]]};function Cf(i,e,t){let n=i.pose,s=(u,f)=>u+(f-u)*(.5+.5*Math.sin(e*13+i.ph)),r=6,a=0,o=0,l=ki.rest,c,h;if(i.legs==="sit")r=0,c=[-1,1].map(u=>[un(u*1.9,0,1),un(u*2.1,4.6,1.3),un(u*2.1,5.2,-1.4),un(u*2.1,5,-6.4)]),h=[-1,1].map(u=>un(u*2.1,6+Math.sin(e*1.3+i.ph+u)*.25,-7.6)),l=ki.lap;else if(i.legs==="lotus")r=-.6,c=[-1,1].map(u=>[un(u*2,0,1.1),un(u*5.6,1,1.2),un(u*5.4,4.2,1.2),un(u*.8,5.2,.9)]),h=[-1,1].map(u=>un(-u*1.6,5.4,1.1)),l=ki.lotus,o=-.05;else{let u=i.legs==="low"?1:0,f=-3.2*u;r=6+f,a=.42*u,u&&(l=ki.pack),c=[],h=[];for(let g of[-1,1]){let x=0,_=0;if(i.speed>1){let p=i.step+(g>0?fi:0);x=Math.sin(p)*3,_=Math.max(0,Math.cos(p))*1.7}c.push([un(g*1.9,-.4*u,7+f),un(g*1.95,x*.3+.7+u*1.6,5.2+f*.7+_*.4),un(g*2,x*.7+.8+u*.8,3.2+f*.3+_*.7),un(g*2,x,1.6+_)]),h.push(un(g*2,x+.7,1.05+_))}if(i.speed>1){r+=Math.abs(Math.cos(i.step))*.5-.25;let g=Math.sin(i.step)*3;l=[[-5.3,g,2.4],[5.3,-g,2.4]]}}if(n==="type")l=[[-2.6,8.6,7+.5*Math.sin(e*17)],[2.6,8.6,7+.5*Math.sin(e*14+2)]];else if(n==="read")l=ki.book,o=.16;else if(ki[n])l=ki[n];else if(n==="drink"){let u=.5-.5*Math.cos(Math.min(1,i.poseT/2.2)*2*fi);l=[ki.lap[0],[Fh(3,.6,u),Fh(6,4.6,u),Fh(6,11.2,u)]],o=-.18*u}else n==="pat"?l=[[-4,4,2],[10.4,2.6,4.2+.9*Math.sin(e*13)]]:n==="catch"?(l=[[-3,6.6,5+s(-.8,.8)],[3,6.6,5+s(.8,-.8)]],a=.28):n==="party"?(l=[[-6.2,1.6,14+1.4*Math.sin(e*9+i.ph)],[6.2,1.6,14+1.4*Math.sin(e*9+i.ph+2)]],r+=Math.abs(Math.sin(e*6+i.ph))*(i.legs?.8:3)):n==="angry"&&(l=[[-6,2,s(8,13)],[5,5,s(12,8)]]);i.waveT>0&&(l=[l[0],[6.8+1.4*Math.sin(e*12),2,13.2]]);let d=0;t[d++]=r,t[d++]=a,t[d++]=o;for(let u of c)for(let f of u)for(let g of f)t[d++]=g;for(let u of h)for(let f of u)t[d++]=f;for(let u of l)t[d++]=u[0],t[d++]=-u[1],t[d++]=u[2];return t}var Hi=class{constructor(e,t={}){let n=this.a={...Uh.agents.find(h=>h.name===e),...t};this.name=e,this.nick=n.nick||e,this.ph=n.ph||0,this.legs="",this.pose="rest",this.poseT=0,this.waveT=0,this.speed=0,this.step=0,this.yaw=0,this.yawTo=0,this.look=null,this.hy=this.hp=0,this.eyes="open",this.talkT=0,this.mood="";let s=Uh.teams[n.team]||"#f25c54",r=Ve(n.skin,.5,{kind:"noise",scale:.5,c2:hn(n.skin,-.05),bump:.001}),a=wt(n.coat,1.8),o=wt(n.pants||"#3a3658",2),l=Ve(n.shoe||"#2a2430",.45),c=wt(s,2.2);this.root=new Ft,this.root.scale.setScalar(Af),this.b=new Ft,this.h=new Ft,this.h.position.set(0,0,15.5),this.h.scale.setScalar(1.1),this.root.add(this.b),this.b.add(this.h),this.b.add(Tn(h=>{if(h.lathe(0,0,[[.2,-.2],[3.2,0],[4.25,.9],[4.2,3.4],[4,6.2],[3.5,8.4],[2.2,9.8],[1.5,10.2]],a,26,.74),n.inner){h.se(0,-2.35,4.6,1.5,1,4.6,wt(n.inner,2),.7,.8);for(let d of[-1,1])h.tube([[d*1.6,-3.2,.5],[d*1.7,-3.3,5],[d*1.5,-2.7,8.4]],.36,wt(hn(n.coat,.12),2))}else{h.tube([[0,-3.3,.4],[0,-3.35,4.5],[0,-2.8,8.4]],.14,Ve(hn(n.coat,-.4),.5));for(let d of[2,4.4,6.8])h.ball(.75,-3.25,d,.32,Ve(hn(n.coat,.45),.3),8)}if(n.pat===1||n.pat===3)for(let d of[2,5])h.tube(Array.from({length:24},(u,f)=>[4.33*Math.cos(f/24*6.283),4.33*.76*Math.sin(f/24*6.283),d]),.22,wt(hn(n.coat,n.pat===1?.3:-.35),2),{closed:!0});h.torus(0,0,9.8,2.35,1.05,c),h.limb([[1.6,-2.4,9.4],[1.9,-3.6,7.6],[2,-3.8,5]],[.8,1,1.05],c),h.box(1,3,-4.3,-3.4,4.2,4.7,wt(hn(s,.55),2),.1),n.neck&&h.ball(0,-3.5,8.5,.42,Ve(n.neck,.2,{metal:.8}),8),h.cyl(0,0,9.4,12.6,1.6,r)})),this.head(n,r,s,c),this.limbs=new va([a,a,o,o]),this.root.add(this.limbs.mesh),this.hands=[0,1].map(()=>{let h=Tn(d=>d.ball(0,0,0,1.25,r,12));return this.b.add(h),h}),this.feet=[0,1].map(()=>{let h=Tn(d=>{d.se(0,0,0,1.6,2.5,1.15,l,.8),n.boots&&d.cyl(0,.9,0,3,1.62,l)});return this.root.add(h),h}),this.cur=Cf(this,0,new Float32Array(39)),this.tgt=new Float32Array(39),this.items={}}head(e,t,n,s){let r=this.h,a=e.hair,o=v=>Ve(v,.42,{kind:"knit",scale:1.3,c2:hn(v,-.25),bump:.3}),l=o(a),c=e.tips?o(e.tips):l,h=e.hs||"short",d={long:9.5,wavy:9.5,mid:6.5}[h],u=d||h==="bob"||h==="curlbob",f=Ve("#2a1a1e",.12),g=Ve("#ffffff",.3,{emit:.6}),x=Ve(e.lip||(e.m?"#a85a50":"#d4606e"),.45),_=v=>{let S=Tn(v);return r.add(S),S};_(v=>{if(v.se(0,0,0,5.15,4.75,4.85,t,.92,.95,30,18),!u)for(let w of[-1,1])v.se(w*5.05,.1,-.5,.75,1,1.35,t,1,1,12,8);if(!e.m)for(let w of[-1,1])v.se(w*3.3,-3.42,-1.7,.95,.4,.55,Ve(hn(e.skin,-.02)&&"#f3a59c",.7),1,1,12,8);if(v.ball(0,-4.75,-1.1,.5,Ve(hn(e.skin,-.07),.5),10),e.freck)for(let w of[-1,1])for(let[y,m]of[[2.2,-1.5],[3,-1.2],[2.7,-2]])v.ball(w*y,-4.35+y*.13,m,.14,Ve("#bd7c5c",.8),6);if(e.beard==="mous")for(let w of[-1,1])v.sub(w*.95,-4.55,-1.85,{ry:w*.25}).se(0,0,0,1.15,.4,.45,l,1,1,12,8);else if(e.beard){v.se(0,-.55,-2.5,4.75,4.15,3,l,.9),v.se(0,-4.45,-2.5,1.5,.5,.62,Ve(hn(e.skin,-.06),.5));for(let w of[-1,1])v.sub(w,-4.5,-1.75,{ry:w*.2}).se(0,0,0,1.2,.45,.4,l,1,1,12,8)}if(e.ear)for(let w of[-1,1])v.ball(w*5.3,-.6,-2.2,.48,Ve(e.earC||"#f0c64a",.15,{metal:.9}),10);if(e.glasses){let w=Ve(e.glC||"#5a4048",.25,{metal:.7}),y=["big","thick","round"].includes(e.gl)?1.75:1.5;for(let m of[-1,1])v.torus(m*1.98,-4.95,-.15,y,e.gl==="thick"?.26:.17,w,"y",24),v.tube([[m*(1.98+y),-4.8,.2],[m*5.15,-2.4,.4],[m*5.3,.4,.2]],.15,w);v.tube([[-.5,-5,.15],[.5,-5,.15]],.16,w)}h==="fade"?v.se(0,.7,1.7,5.05,4.75,4,l):v.se(0,1.05,1.35,5.6,5,4.75,l,1,1,30,18);let S=(w,y,m,E,I,R,P,F=0)=>{let L=[],O=[];for(let G=0;G<7;G++){let W=G/6;L.push([w*(1+F*W)+R*Math.sin(W*7+P),y+R*.6*Math.cos(W*6+P),m-E*W]),O.push(I*(1-.12*W-(G===6?.5:0)))}c===l?v.tube(L,O,l,{round:!0,seg:12,ring:8}):(v.tube(L.slice(0,5),O.slice(0,5),l,{round:!0,seg:8,ring:8}),v.tube(L.slice(4),O.slice(4),c,{round:!0,seg:5,ring:8}))};if(!e.hat&&(u||["pony","ponyF","hbun","short"].includes(h)&&!e.m))for(let[w,y,m,E]of[[-2.7,2.9,2.7,.55],[.2,3.5,2.7,.1],[2.9,2.7,2.4,-.65]])v.sub(w,-3.25,y,{ry:E}).se(0,0,0,m,1.25,1.35,l,1,1,18,10);if(d)for(let w=0;w<11;w++){let y=-.35+w/10*(fi+.7);S(5*Math.cos(y),.5+4.2*Math.sin(y),1.6,d*(y>.3&&y<2.8?1:.92),1.5,h==="wavy"?.55:.12,w*1.7,.06)}else if(h==="bob")for(let w=0;w<11;w++){let y=-.45+w/10*(fi+.9);S(5*Math.cos(y),.5+4.2*Math.sin(y),1.4,5.2,1.6,.05,w,-.02)}else if(h==="curlbob")for(let w=0;w<46;w++){let y=-.45+pr()*(fi+.9),m=3.6-pr()*7.4;v.ball(5.2*Math.cos(y),.6+4.6*Math.sin(y),m,Vl(1.1,1.6),l,10)}else if(h==="pony")v.limb([[0,5.6,2.6],[0,8,1],[.4,8.2,-3],[0,7,-5.4]],[1.3,1.9,1.6,.5],l),v.torus(0,5.9,2.4,1.1,.4,s,"x",16);else if(h==="ponyF")v.limb([[3.4,3.6,-1.5],[5.4,1,-4],[4.6,-2.6,-6.4],[4.2,-3.4,-10.5]],[1.7,1.8,1.7,.6],l),v.torus(4.9,1.6,-3.6,1.5,.4,s,"z",16);else if(h==="hbun"){v.ball(0,1.4,7.6,2.5,l,16);for(let w=0;w<12;w++){let y=w/12*6.283;v.sub(1.5*Math.cos(y),1.4+1.5*Math.sin(y),7.4+Vl(-.7,1.1),{rz:y,ry:Vl(-.6,.6)}).se(0,0,0,1.6,1,.8,l,1,1,10,6)}for(let w of[-1,1])v.tube([[w*4.3,-2.6,1.8],[w*4.9,-2.7,-.8],[w*4.6,-2.7,-3.2]],[.5,.42,.12],l)}else if(h==="manbun"){v.ball(0,4.6,4.6,1.7,l);for(let w of[-2.4,0,2.4])v.sub(w,-3.2,3.6,{rx:.3}).se(0,0,0,1.6,1.2,1,l,1,1,12,8)}else if(h==="messy"){for(let w=0;w<30;w++){let y=pr()*6.283,m=pr()**.6*4.8;v.sub(m*Math.cos(y),.3+m*Math.sin(y)*.95,5.4-m*m*.12,{rz:y,ry:.7+Vl(-.5,.5)}).se(0,0,0,1.9,.8,.8,l,1,1,10,6)}for(let w of[-3,-1,1.2,3])v.sub(w,-3.7,3.2,{ry:.35*w/3+.2}).se(0,0,0,1.5,.8,1.25,l,1,1,12,8)}else if(h==="quiff")[-2.8,-1.1,.7,2.6].forEach((w,y)=>v.sub(w,-2.5,4.9+.35*(y%2),{rx:-.55,ry:.15}).se(0,0,0,1.55,2.2,1.6,l,1,1,14,8));else if(h==="fade")for(let w of[-2.2,0,2.2])v.sub(w,-2.6,4,{rx:-.2}).se(0,0,0,1.6,1.8,1,l,1,1,12,8);else if(e.m&&!e.hat)for(let w of[-2.6,-.4,1.8])v.sub(w,-3.1,3.4,{ry:.35}).se(0,0,0,1.9,1.3,1.2,l,1,1,14,8);if(e.hat){let w=wt(n,2.4);v.se(0,.5,3.3,5.95,5.6,5,w,.85,1,28,16),v.torus(0,.3,3,5.45,1.05,wt(hn(n,.35),3)),v.ball(0,.5,9,1.9,wt("#fdfaf4",3),16)}});let p=e.m?1:1.12;this.eO=_(v=>{for(let S of[-1,1])v.se(S*1.95,-4.25,-.2,.92*p,.5,1.28*p,f,1,1,16,12),v.ball(S*1.95-.34,-4.78,.35,.36,g,8),v.ball(S*1.95+.34,-4.76,-.65,.18,g,6),e.m||v.tube([[S*1.35,-4.62,.95],[S*2.2,-4.5,1.12],[S*3.15,-3.95,.8]],.13,f)}),this.eC=_(v=>{for(let S of[-1,1])v.tube([[S*1.95-1.05,-4.42,-.25],[S*1.95,-4.62,-.72],[S*1.95+1.05,-4.42,-.25]],.2,f)});let b=(v,S)=>_(w=>{for(let y of[-1,1])w.tube([[y*1.2,-4.45,v-S],[y*2.1,-4.35,v+.2],[y*3.1,-3.9,v-.15+S]],.17,Ve(hn(a,-.35),.7))});if(this.bN=b(2.3,.05),this.bA=b(1.75,.5),this.mN=_(v=>v.tube([[-1,-4.28,-2.25],[0,-4.38,-2.65],[1,-4.28,-2.25]],e.m?.2:.26,x)),this.mO=_(v=>{v.se(0,-4.3,-2.55,.95,.42,.75,Ve("#7a2c30",.5),1,1,14,8),v.se(0,-4.5,-2.9,.55,.3,.3,Ve("#e8808a",.5),1,1,10,6)}),e.gl==="sun"){let v=new Zt({color:"#f09a48",transparent:!0,opacity:.28,depthWrite:!1});for(let S of[-1,1]){let w=new lt(new rs(1.5,20),v);w.rotation.x=fi/2,w.position.set(S*1.98,-5,-.15),r.add(w)}}}hold(e){if(this.item!==e){this.item=e;for(let t in this.items)this.items[t].visible=t===e;!e||this.items[e]||(this.items[e]=Tn(t=>{if(e==="cup"||e==="paper"){let n=e==="paper";t.lathe(0,0,[[1.1,-1.6],[1.5,1.9],[1.35,1.9]],Ve("#fbf7ee",.4)),t.cyl(0,0,1.6,1.96,1.35,Ve(n?"#ffffff":"#6e432a",.3)),t.lathe(0,0,[[1.24,-.6],[1.44,.8]],Ve(n?"#c08650":"#e8414f",.7))}else if(e==="book"){let n=Ve("#efbd4a",.5,{kind:"leather",scale:9}),s=Ve("#fbf6ea",.8),r=t.sub(0,0,0,{rx:.42});for(let a of[-1,1]){let o=r.sub(0,0,0,{rz:-a*.2});o.box(Math.min(a*.1,a*5.4),Math.max(a*.1,a*5.4),-.35,.1,-3.6,3.6,n,.15),o.box(Math.min(a*.2,a*5),Math.max(a*.2,a*5),.1,.75,-3.3,3.45,s,.15)}r.cyl(0,-.2,-3.6,3.6,.45,Ve("#c8922e",.5)),r.sub(2.7,-.5,.3).se(0,0,-.5,1.1,.15,.85,Ve("#8a5a18",.5),1,1,10,6)}else if(e==="pizza"){t.box(-6,6,-6,6,-.6,1,Ve("#e9cda0",.8),.2),t.cyl(0,0,1,1.5,4.6,Ve("#f0b84a",.6));for(let[n,s]of[[1,2],[-2,1],[2,-2],[-1,-2.4]])t.cyl(n,s,1.5,1.7,.9,Ve("#c8392e",.5))}}),this.b.add(this.items[e]))}}wave(e=1.8){this.waveT=e}setPose(e,t=this.legs){this.pose!==e&&(this.poseT=0),this.pose=e,this.legs=t}place(e,t,n=0,s=this.yawTo){return this.root.position.set(e,t,n),this.yaw=this.yawTo=s,this}headPos(e=new N){return this.h.getWorldPosition(e)}update(e,t){this.poseT+=e,this.waveT-=e,this.talkT-=e,this.step+=e*(4+this.speed*.16);let n=Cf(this,t,this.tgt),s=this.cur,r=1-Math.exp(-e*(this.speed>1?22:11));for(let p=0;p<39;p++)s[p]+=(n[p]-s[p])*r;let a=(this.yawTo-this.yaw+fi)%(2*fi);a<0&&(a+=2*fi),this.yaw+=(a-fi)*(1-Math.exp(-e*7)),this.root.rotation.z=this.yaw;let o=Math.sin(t*2.2+this.ph),l=s[0]+o*.06,c=s[1],h=Math.cos(c),d=Math.sin(c);this.b.position.z=l,this.b.rotation.x=c;let u=0,f=0;if(this.look){let p=this.root.position,b=p.z+(l+15.5)*Af,v=this.look.x-p.x,S=this.look.y-p.y,w=Math.hypot(v,S),y=Math.atan2(v,-S)-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y)),Math.abs(y)<1.9&&(u=Oh(y,-1.15,1.15),f=Oh(Math.atan2(this.look.z-b,w),-.5,.5))}let g=1-Math.exp(-e*6);this.hy+=(u-this.hy)*g,this.hp+=(f-this.hp)*g;let x=this.talkT>0;this.h.rotation.set(s[2]*(this.look?.2:1)-c*.75-this.hp+(x?Math.sin(t*7)*.04:0),0,this.hy,"ZXY");let _=this.eyes==="closed"||(t*.37+this.ph)%1<.035;this.eO.visible=!_,this.eC.visible=_,this.mO.visible=this.pose==="party"||x&&Math.sin(t*19)+Math.sin(t*11.3)>-.3,this.mN.visible=!this.mO.visible,this.bA.visible=this.mood==="angry",this.bN.visible=!this.bA.visible;for(let p=0;p<2;p++){let b=p?1:-1,v=[s[33+p*3],s[34+p*3],s[35+p*3]],S=[b*3.7,.2,7.9],w=Math.hypot(v[0]-S[0],v[1]-S[1],v[2]-S[2]),y=Math.max(0,7.6-w)*.42,m=[(S[0]+v[0])/2+b*(y*.75+.35),(S[1]+v[1])/2+y*.35,(S[2]+v[2])/2-y*.55],E=Math.hypot(m[0]-v[0],m[1]-v[1],m[2]-v[2])||1,I=m.map((P,F)=>v[F]+(P-v[F])/E*.7);this.limbs.set(p,[S,m,I].map(P=>[P[0],P[1]*h-P[2]*d,P[1]*d+P[2]*h+l]),[1.55,1.4,1.25]),this.hands[p].position.set(...v);let R=3+p*12;this.limbs.set(2+p,[0,3,6,9].map(P=>[s[R+P],s[R+P+1],s[R+P+2]]),[1.9,1.75,1.6,1.4]),this.feet[p].position.set(s[27+p*3],s[28+p*3],s[29+p*3])}if(this.limbs.done(),this.item){let p=this.items[this.item],b=this.hands[0].position,v=this.hands[1].position;this.item==="cup"?p.position.set(v.x,v.y-.8,v.z):p.position.set((b.x+v.x)/2,Math.min(b.y,v.y)-.8,(b.z+v.z)/2+(this.item==="book"?1.2:.2))}}},ya=class{constructor(e,t,n){this.o=n,this.root=new Ft,this.root.scale.setScalar(n.sc||1),this.yaw=this.yawTo=0,this.state=n.first,this.speed=0,this.step=0,this.ph=pr()*6,this.S={},this.hop=0;for(let s in n.states){let r=n.states[s],a=new Ft,o=wt(e,1.6),l=wt(t,1.6);a.add(Tn(x=>{x.limb(r.body[0],r.body[1],o),r.belly&&x.limb(r.belly[0],r.belly[1],l);for(let _ of r.stripes||[])x.torus(_[0],_[1],_[2],_[3],.42,wt("#c4601c",2),"x",20)}));let[c,h,d,u]=r.head,f=Tn(x=>this.headGeo(x,u,o,l,r,n));f.position.set(c,h,d),a.add(f);let g=new va([...r.legs.map(x=>wt(x[2],1.6)),wt(r.tail[2],1.6)],6,8);a.add(g.mesh),a.visible=s===this.state,this.root.add(a),this.S[s]={g:a,h:f,L:g,d:r}}}headGeo(e,t,n,s,r,a){let o=Ve("#17110f",.12),l=a.kind==="cat";e.se(0,0,0,t,t*.95,t*.93,n),e.se(t*.82,0,-t*.24,t*a.muzzle/3,t*.52,t*.46,s),e.se(t*(.82+a.muzzle/3),0,-t*.08,t*.2,t*.24,t*.17,l?Ve("#f29aa6",.4):o,1,1,12,8);for(let c of[-1,1]){r.eye==="shut"?e.tube([[t*.8,c*t*.28,t*.12],[t*.92,c*t*.45,t*.03],[t*.76,c*t*.62,t*.12]],t*.05,o):(e.se(t*.8,c*t*.44,t*.2,t*.16,t*.15,t*.2,o,1,1,12,8),e.ball(t*.94,c*t*.44-t*.03,t*.28,t*.055,Ve("#ffffff",.3,{emit:.6}),6));let h=e.sub(-t*.05+(a.hat?t*.3:0),c*t*.66,t*.75),d=wt(a.ear,1.6);a.kind==="flop"?h.sub(0,c*t*.15,-t*.15,{rx:-c*.5}).se(0,0,-t*.35,t*.32,t*.16,t*.62,d):(h.lathe(0,0,[[t*.34,-t*.12],[t*.24,t*.28],[t*.04,t*.72]],d,12,.55),h.sub(t*.14,0,0).lathe(0,0,[[t*.2,0],[t*.02,t*.5]],wt("#f2a9b0",1.6),10,.5))}if(a.hat){let c=e.sub(-t*.22,0,t*.8,{ry:-.2,sc:.78});c.torus(0,0,0,t*.72,t*.22,wt("#faf6ee",3)),c.limb([[0,0,.3],[0,0,t*.8],[-t*.7,0,t*1.25],[-t*1.15,0,t*.95]],[t*.62,t*.45,t*.28,t*.12],wt("#d2303f",2)),c.ball(-t*1.2,0,t*.8,t*.24,wt("#faf6ee",3),12)}}set(e){this.state!==e&&(this.S[this.state].g.visible=!1,this.state=e,this.S[e].g.visible=!0)}place(e,t,n=0,s=this.yawTo){return this.root.position.set(e,t,n),this.yaw=this.yawTo=s,this}headPos(e=new N){return this.S[this.state].h.getWorldPosition(e)}update(e,t){let n=Math.atan2(Math.sin(this.yawTo-this.yaw),Math.cos(this.yawTo-this.yaw));this.yaw+=n*(1-Math.exp(-e*8)),this.root.rotation.z=this.yaw,this.hop=Math.max(0,this.hop-e),this.step+=e*(6+this.speed*.22);let{g:s,h:r,L:a,d:o}=this.S[this.state],l=this.speed>1;s.position.z=(l?Math.abs(Math.sin(this.step))*.9:0)+Math.sin(this.hop*9)**2*this.hop*6;let c=0,h=0;if(this.look&&!l){let u=this.root.position;c=Math.atan2(this.look.y-u.y,this.look.x-u.x)-this.yaw,c=Math.atan2(Math.sin(c),Math.cos(c)),c=Math.abs(c)<2.2?Oh(c,-1.1,1.1):0,h=o.eye==="shut"?0:-.22}r.rotation.z+=(c-r.rotation.z)*(1-Math.exp(-e*5)),r.rotation.y+=(h+Math.sin(t*2+this.ph)*.02-r.rotation.y)*(1-Math.exp(-e*5)),o.legs.forEach(([u,f,,g],x)=>{let _=u;if(l&&g!=null){let p=this.step+g,b=Math.sin(p)*(this.o.stride||3),v=Math.max(0,Math.cos(p))*1.6;_=u.map((S,w)=>[S[0]+b*w/(u.length-1),S[1],S[2]+v*w/(u.length-1)])}else o.anim==="paw"&&x===0?_=u.map((p,b)=>[p[0],p[1],p[2]+Math.sin(t*7)*b*.8]):o.anim==="belly"&&(_=u.map((p,b)=>[p[0]+Math.sin(t*9+x)*b*.5,p[1],p[2]]));a.set(x,_,f)});let d=Math.sin(t*(this.happy>t?16:this.o.wag||5)+this.ph)*(this.happy>t?2.2:this.o.wagA??1);a.set(o.legs.length,o.tail[0].map((u,f)=>[u[0],u[1]+d*f,u[2]]),o.tail[1]),a.done()}},zn=(i,e,t,n,s,r,a)=>[[[i,e*t,n],[i-.2,e*t,n*.5],[i,e*t,s*.9]],[s*1.25,s,s*.95],r,a],ps=[-1,1],Pf=()=>{let i="#4a362c",e="#cf8f4e",t=n=>({body:[[[-5,0,5.4],[-2,0,10],[2.4,0,15.4]],[5.2,5,4]],belly:[[[3.2,0,10],[4.4,0,15.4]],[3.1,3]],head:[5.6,0,21.6,4.9],anim:n?"paw":"",legs:[n?[[[3.6,-2.4,12.5],[7.4,-3,11.2],[11,-3.2,13.4]],[1.9,1.5,1.6],e]:[[[3.6,-2.4,12],[5,-2.4,6.4],[5.4,-2.4,1.4]],[1.9,1.5,1.45],e],[[[3.6,2.4,12],[5,2.4,6.4],[5.4,2.4,1.4]],[1.9,1.5,1.45],e],...ps.map(s=>[[[-4,s*4,5.4],[0,s*4.6,3],[1.8,s*4.4,1.3]],[3.3,2.1,1.4],e])],tail:[[[-9,0,2],[-14,0,1.8],[-17,0,2.8]],[1.7,1.9,.7],i]});return new ya(i,e,{kind:"up",ear:"#33251e",hat:!0,muzzle:2.7,sc:.95,first:"sit",stride:4.6,wag:7,states:{sit:t(!1),paw:t(!0),run:{body:[[[-10,0,11],[0,0,11.4],[9,0,12]],[3.9,4.1,4.4]],belly:[[[-7,0,9.4],[8,0,10]],[3.3,3.7]],head:[15,0,17.5,4.5],legs:[zn(-10,-1,2,9,1.35,e,0),zn(-10,1,2,9,1.35,e,.6),zn(9,-1,2,9,1.35,e,3.1),zn(9,1,2,9,1.35,e,3.7)],tail:[[[-13,0,12],[-18,0,13],[-21,0,11]],[1.5,1.8,.7],i]},belly:{body:[[[-9,0,5],[0,0,5.4],[8,0,5]],[4.4,4.8,4]],belly:[[[-7,0,7],[6,0,7]],[3.8,3.8]],head:[13.5,-1,5.6,4.2],anim:"belly",legs:[-7,6].flatMap(n=>ps.map(s=>[[[n,s*2,7.5],[n+.6,s*2.4,11.5],[n+1.8,s*2.2,13.4]],[1.7,1.3,1.2],e])),tail:[[[-12,0,4],[-15,0,2.6],[-18,0,2]],[1.6,1.3,.8],i]}}})},If=()=>{let i="#e3ac68";return new ya(i,"#f6dcb4",{kind:"flop",ear:"#b57a3e",muzzle:2.2,sc:1.05,first:"run",stride:2.8,wag:14,wagA:.9,states:{run:{body:[[[-5,0,6],[4.4,0,6.4]],[2.4,2.6]],belly:[[[-3,0,5],[4,0,5.2]],[1.9,2]],head:[8,0,10,3.3],legs:[zn(-5,-1,1.2,5,.95,i,0),zn(-5,1,1.2,5,.95,i,.7),zn(4.6,-1,1.2,5,.95,i,3.1),zn(4.6,1,1.2,5,.95,i,3.8)],tail:[[[-7,0,7],[-9.4,0,10],[-9,0,11.6]],[.9,.8,.4],i]},sit:{body:[[[-3.4,0,3],[0,0,6.4]],[3,2.5]],belly:[[[1.4,0,4],[2,0,6.6]],[1.7,1.6]],head:[3,0,10.6,3.3],legs:[...ps.map(e=>[[[1.6,e*1.3,5],[2,e*1.3,3],[2.4,e*1.3,1]],[1.1,1,.95],i]),...ps.map(e=>[[[-3,e*2.2,2.4],[-1.6,e*2.4,1.6],[-.4,e*2.4,.9]],[1.6,1.2,.95],i])],tail:[[[-6,0,1.6],[-7.6,0,2],[-9,0,2.6]],[.9,.7,.4],i]}}})},Lf=()=>{let i="#f09544",e="#fff6e8",t=[[[-7,0,7],[-9,0,10],[-8.4,0,13.4]],[.85,.8,.5],i],n=s=>({eye:s,body:[[[-5,0,3.2],[3.4,0,3.2]],[3.5,3.3]],head:[6.2,-1,6.2,3.3],legs:[[[[4.4,-2.6,.9],[5.4,-2.6,.9],[6.4,-2.6,.9]],[.9,.9,.9],e]],tail:[[[-7,-1,1.4],[-5,-3.8,1],[0,-4.2,1]],[1.1,1,.7],i],stripes:[[-4.6,0,3.2,3.35],[-2,0,3.2,3.4],[.6,0,3.2,3.3]]});return new ya(i,e,{kind:"cat",ear:i,muzzle:1.5,sc:1,first:"loaf",stride:2.4,wag:2.4,wagA:.3,states:{loaf:n("shut"),watch:n("open"),stand:{body:[[[-5,0,6],[4.6,0,6.2]],[2.5,2.6]],belly:[[[-1,0,5],[4,0,5]],[2,2.1]],head:[8,-.4,10.4,3.15],legs:[zn(-5,-1,1.3,5,.9,i,0),zn(-5,1,1.3,5,.9,i,.6),zn(4.6,-1,1.3,5,.9,i,3),zn(4.6,1,1.3,5,.9,i,3.6)],tail:t,stripes:[[-4,0,6,2.65],[-1.4,0,6.05,2.65],[1.2,0,6.1,2.65]]},butt:{eye:"shut",body:[[[-4.6,0,7.4],[0,0,5.4],[4,0,3.6]],[3,2.6,2.4]],head:[7.8,-.4,6,3.1],legs:[...ps.map(s=>[[[-5,s*1.5,6],[-4.9,s*1.5,3],[-4.8,s*1.5,1]],[1.6,1.1,.95],i]),...ps.map(s=>[[[4.6,s*1.5,2.6],[6.4,s*1.6,1.6],[8.4,s*1.7,.9]],[1.1,1,.9],e])],tail:[[[-6.6,0,9.4],[-7.4,0,13],[-6.6,0,17]],[.9,.8,.55],i],stripes:[[-4.4,0,7.3,3.05],[-2,0,6.3,2.85]]}}})},Df=()=>Tn(i=>{let e=Ve("#f7faff",.75,{kind:"noise",scale:2.5,c2:"#dfe8f8",bump:.3}),t=Ve("#1c1a20",.35),n=wt("#d2303f",2),s=Ve("#6a4426",.8);i.se(0,0,6.4,8,7.4,6.8,e),i.ball(0,0,16.4,5.6,e,24),i.ball(0,0,24.6,4.6,e,24);for(let r of ps)i.ball(r*1.6,-4.2,25.6,.62,t,10);i.limb([[0,-4.4,24.4],[.9,-8,24]],[.85,.15],Ve("#f28a2a",.5));for(let r of[-1.6,-.8,0,.8,1.6])i.ball(r,-4.5+Math.abs(r)*.12,22.9+r*r*.12,.3,t,6);for(let r of[14.6,17.4])i.ball(0,-5.5+(r-16)*.05,r,.6,t,8);i.torus(0,0,21,3.9,1.1,n),i.limb([[2.4,-3.6,20.6],[3.2,-5.2,16]],[1,1.2],n),i.cyl(0,0,28,28.7,5.4,t),i.cyl(0,0,28.7,34.6,3.7,t),i.cyl(0,0,28.8,30.2,3.85,n),i.tube([[-5,0,17],[-11,0,15]],.5,s),i.tube([[5,0,17.5],[9.4,-1,21],[11.5,-1,25]],.5,s)});var ms=(i,e,t)=>new N(i,e,t);function gs(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Xr(s);return n&&(r.colorSpace=Ht),r.anisotropy=4,r.userData={c:s},r}var Uf=gs(64,64,(i,e)=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)});function wi(i,e,t=.5){let n=new $s(new ss({map:Uf,color:i,opacity:t,transparent:!0,blending:lr,depthWrite:!1}));return n.scale.setScalar(e*2),n}var nv=["#ff4f5c","#ffd166","#7bdff2","#ff8cc4","#8fe36a"];function Ff(){let i=[],e=[],t=[],n=(d,u,f,g,x,_)=>{i.push(d,u,f);let p=new Le(g);e.push(p.r,p.g,p.b),t.push(x,i.length/3,_)},s=[],r=[[[-128,-3],[128,-3]],[[128,-3],[128,-282]],[[128,-282],[-128,-282]],[[-128,-282],[-128,-3]]];for(let[d,u]of r){let f=Math.hypot(u[0]-d[0],u[1]-d[1]),g=Math.round(f/10),x=[];for(let _=0;_<=g*2;_++){let p=_/g/2,b=84-2.6*Math.abs(Math.sin(p*g/3*Math.PI));x.push([d[0]+(u[0]-d[0])*p,d[1]+(u[1]-d[1])*p,b]),_%2&&n(...x[_].map((v,S)=>S===2?v-1.6:v),"#ffd28a",1,0)}s.push(x)}for(let d=0;d<120;d++){let u=(d+.5)/120,f=9+u*51,g=19.6*(1-u)**.95+1.2,x=d*2.399;n(66+Math.cos(x)*g,-36+Math.sin(x)*g,f,nv[d%5],1,1)}for(let d=80,u=0;d<=156;d+=8,u++)n(d-192,-11.2,(128-(34+5*Math.sin((d-74)/84*Math.PI))-3)*.865,["#ff4f5c","#ffd166","#7bdff2"][u%3],1,2);let a=new Et;a.setAttribute("position",new it(i,3)),a.setAttribute("col",new it(e,3)),a.setAttribute("a",new it(t,3));let o={t:{value:0},mode:{value:new N(0,0,0)},px:{value:900},on:{value:1}},l=new fn({uniforms:o,transparent:!0,depthWrite:!1,blending:lr,vertexShader:`attribute vec3 col;attribute vec3 a;uniform float t,px;uniform vec3 mode;varying vec3 c;varying float k;
    void main(){float md=a.z<.5?mode.x:a.z<1.5?mode.y:mode.z;float i=a.y;k=.72+.28*sin(t*2.2+i*1.7);c=col;if(md>.5&&md<1.5){k=mod(i-floor(t*12.),7.)<2.?1.15:.12;}else if(md>1.5&&md<2.5){c=vec3(1.,.72,.38);k=1.;}else if(md>2.5&&md<3.5){k=step(.1,sin(t*9.+i*2.1))*1.1+.05;}else if(md>3.5)k=0.;
     vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(px*7.5/-p.z,3.,140.);}`,fragmentShader:"varying vec3 c;varying float k;uniform float on;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=smoothstep(.2,.1,d),h=pow(1.-d,2.6);vec3 cc=pow(c,vec3(.4545));gl_FragColor=vec4((cc*h*.62+mix(cc,vec3(1.),.7)*core)*k*on,1.);}"}),c=new er(a,l);c.frustumCulled=!1;let h=Tn(d=>s.forEach(u=>d.tube(u,.22,Ve("#2a2340",.8))));return{o:c,wire:h,u:o}}var Wl=[["#ff9fd0","#ff4f9e"],["#a6ecff","#35bdf0"],["#c4f08a","#6cc832"],["#ffe2a0","#ffab33"]];function Of(){let i=new Ft,e=new Zt({color:"#fff"}),t=[],n=[];[[0,-5.6,6.6,5.2],[-9.6,3.2,2.4,3.2],[-3.7,9.4,2.5,3.5],[3.7,9.4,2.5,3.5],[9.6,3.2,2.4,3.2]].forEach(([r,a,o,l],c)=>{let h=new tr(Array.from({length:16},(u,f)=>ms(o*Math.cos(f/16*6.283),0,l*Math.sin(f/16*6.283))),!0),d=new lt(new $r(h,40,.55,7,!0),e);d.position.set(r,0,a),i.add(d),c&&n.push(d)});for(let[r,a]of[[34,.34],[17,.5]]){let o=wi("#fff",r,a);o.position.y=-1,i.add(o),t.push(o)}return i.position.set(96,-1.8,62),{g:i,m:e,hal:t,toes:n,set(r){e.color.set(Wl[r][0]),t.forEach(a=>a.material.color.set(Wl[r][1]))}}}function Bf(){let i=new Ft,e=new lt(new as(1400,32,16),new fn({side:Jt,depthWrite:!1,uniforms:{t:{value:0},au:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,au;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    void main(){vec3 n=normalize(d);float z=clamp(n.z*2.2,0.,1.);vec3 c=mix(vec3(.17,.15,.42),vec3(.016,.026,.115),pow(z,.6));vec2 uv=vec2(atan(n.y,n.x)*40.,n.z*46.);vec2 id=floor(uv),f=fract(uv)-.5;float r=h(id);vec2 o=(vec2(h(id+3.),h(id+7.))-.5)*.6;float s=step(.8,r)*smoothstep(.11,.0,length(f-o))*(.5+.5*sin(t*2.+r*60.));c+=s*vec3(.9,.95,1.)*step(.05,n.z);
     float a=atan(n.x,abs(n.y));for(int k=0;k<3;k++){float q=float(k),y=.2+q*.07+.035*sin(a*9.+t*.4+q*2.)+.02*sin(a*23.-t*.6);float b=smoothstep(0.,.02,n.z-y)*smoothstep(.17,.0,n.z-y);c+=au*b*mix(vec3(.05,.9,.45),vec3(.5,.2,.9),q*.5)*(.35+.25*sin(a*60.+t+q));}
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
     }`}));i.add(e),e.renderOrder=-2;let t=new lt(new rs(27,40),new Zt({map:gs(128,128,(b,v)=>{b.fillStyle="#fdf6dc",b.fillRect(0,0,v,v),b.fillStyle="#e6dcb4";for(let[S,w,y]of[[45,50,13],[84,78,9],[70,36,6],[40,88,7]])b.beginPath(),b.arc(S,w,y,0,7),b.fill()})}));t.position.set(-95,560,200),t.lookAt(0,-200,40),i.add(t);let n=wi("#cfd8ff",95,.5);n.position.copy(t.position),i.add(n);let s=b=>new Zt({color:b,side:Bn}),r=new lt(new On(2800,2800,60,60),new ls({color:"#6f82cf",emissive:"#27306e"}));{let b=r.geometry.attributes.position;for(let v=0;v<b.count;v++){let S=b.getX(v),w=b.getY(v),y=Math.max(Math.abs(S)-140,w>0?w-8:-w-300,0);b.setZ(v,-5+Math.min(y,420)*.06+Math.sin(S*.013+w*.008)*Math.min(y,200)*.045)}r.geometry.computeVertexNormals()}i.add(r);let a=5,o=()=>(a=a*16807%2147483647)/2147483647,l=new Zr(1,1,9,1).rotateX(Math.PI/2),c=[];for(;c.length<170;){let b=(o()-.5)*1100,v=o()*1150-680;Math.abs(b)<185&&v>-470&&v<70||v<-300&&Math.abs(b)<70||c.push([b,v,40+o()*48])}let h=new Qs(l,new ls({color:"#274a63",emissive:"#0d1c3c"}),c.length*3),d=new Qs(l,new ls({color:"#dfe8ff",emissive:"#4a558f"}),c.length*3),u=new Ye;c.forEach(([b,v,S],w)=>{let y=Math.max(Math.abs(b)-140,v>0?v-8:-v-300,0),m=-7+Math.min(y,420)*.06;for(let E=0;E<3;E++){let I=S*(.27-E*.06),R=S*.46,P=m+S*(.33+E*.23);u.compose(ms(b,v,P),new yn,ms(I,I,R)),h.setMatrixAt(w*3+E,u),u.compose(ms(b,v,P+R*.26),new yn,ms(I*.56,I*.56,R*.52)),d.setMatrixAt(w*3+E,u)}}),i.add(h,d);let f=5200,g=new Float32Array(f*3);for(let b=0;b<f*3;b++)g[b]=o();let x=new Et;x.setAttribute("position",new Mt(g,3));let _={t:{value:0},w:{value:0},px:{value:900},amount:{value:.45}},p=new er(x,new fn({uniforms:_,transparent:!0,depthWrite:!1,vertexShader:`uniform float t,w,px,amount;varying float a;void main(){vec3 q=position;float sd=fract(q.x*91.7);vec3 p=vec3(fract(q.x+t*.012*(1.+w*14.)+.01*sin(t*.7+q.y*40.)),q.y,fract(q.z-t*(.05+.03*sd)*(1.+w*2.5)));p=vec3(mix(-330.,190.,p.x),mix(-520.,190.,p.y),mix(-6.,150.,p.z));
     a=step(sd,amount+w)*.9;if(p.x>-133.&&p.x<133.&&p.y>-296.&&p.y<3.)a=0.;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=a<.01?0.:clamp(px*(.7+sd*.8)/-v.z,1.2,26.);}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.97,1.),a*smoothstep(1.,.2,d));}"}));return p.frustumCulled=!1,i.add(p),{g:i,sky:e.material.uniforms,snow:_}}function zf(){let i=new Ft,e=gs(512,446,(n,s,r)=>{n.clearRect(0,0,s,r),n.fillStyle="rgba(190,210,255,.05)",n.fillRect(0,0,s,r),n.fillStyle="rgba(255,255,255,.07)";for(let a of[40,100,330])n.beginPath(),n.moveTo(a,r),n.lineTo(a+150,0),n.lineTo(a+185,0),n.lineTo(a+35,r),n.fill();n.strokeStyle="rgba(255,255,255,.92)",n.lineCap="round";for(let[a,o,l]of[[90,85,30],[330,320,34],[160,275,26],[465,190,24]]){n.lineWidth=l*.16,n.save(),n.translate(a,o);for(let c=0;c<6;c++)n.rotate(Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-l),n.moveTo(-l*.3,-l*.85),n.lineTo(0,-l*.55),n.lineTo(l*.3,-l*.85),n.stroke();n.restore()}}),t=new lt(new On(60,45),new Zt({map:e,transparent:!0,depthWrite:!1}));return t.rotation.x=Math.PI/2,t.position.set(-76,.4,53.6),i.add(t),i}var Nf={},iv=i=>Nf[i]||(Nf[i]=i==="puff"?Uf:gs(96,96,e=>{e.font=`${/[♪z]/.test(i)?"700 70px Rubik,":"64px "}"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff",e.fillText(i,48,52)})),Xl=class{constructor(e){this.scene=e,this.L=[],this.free=[]}add(e,t,n={}){if(this.L.length>160)return;let s=this.free.pop()||new $s(new ss({transparent:!0,depthWrite:!1}));return s.material.map=iv(e),s.material.color.set(n.color||"#ffffff"),s.material.needsUpdate=!0,s.position.copy(t),s.userData={v:n.v||ms(0,0,6),life:n.life||1.6,t:0,s:n.size||5,g:n.g||0,a:n.a??1,grow:n.grow||0,sway:n.sway||0},this.scene.add(s),this.L.push(s),this.step(s,0),s}burst(e,t=["✨","⭐","❄️"],n=12){for(let s=0;s<n;s++){let r=s/n*6.28;this.add(t[s%t.length],e,{v:ms(Math.cos(r)*14,Math.sin(r)*14,16+Math.random()*14),g:34,life:1.3,size:4})}}step(e,t){let n=e.userData;n.t+=t;let s=n.t/n.life;return n.v.z-=n.g*t,e.position.addScaledVector(n.v,t),n.sway&&(e.position.x+=Math.cos(n.t*4+n.s*9)*n.sway*t),e.scale.setScalar(n.s*(1+n.grow*s)*Math.min(1,.3+s*6)),e.material.opacity=n.a*Math.min(1,(1-s)*2.4),s<1}update(e){this.L=this.L.filter(t=>this.step(t,e)?!0:(this.scene.remove(t),this.free.push(t),!1))}};var st={on:!0,ctx:null,master:null,noise:null,music:null};function zh(){if(st.ctx){st.ctx.resume();return}let i=st.ctx=new(window.AudioContext||window.webkitAudioContext);st.master=i.createGain(),st.master.gain.value=.5,st.master.connect(i.destination);let e=i.sampleRate*2,t=st.noise=i.createBuffer(1,e,i.sampleRate),n=t.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;sv()}function kf(){return st.on=!st.on,st.master&&(st.master.gain.value=st.on?.5:0),st.on}var Hf=(i,e,t,n,s)=>{i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)};function Lt(i,e,t="sine",n=.2,s=0,r=0,a){let o=st.ctx;if(!o)return;let l=o.currentTime+s,c=o.createOscillator(),h=o.createGain();c.type=t,c.frequency.setValueAtTime(i,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+e),Hf(h,l,.01,n,e),c.connect(h),h.connect(a||st.master),c.start(l),c.stop(l+e+.1)}function mn(i,e,t,n,s=1,r=0,a=0,o){let l=st.ctx;if(!l)return;let c=l.currentTime+r,h=l.createBufferSource(),d=l.createBiquadFilter(),u=l.createGain();h.buffer=st.noise,h.loop=!0,d.type=t,d.frequency.setValueAtTime(n,c),a&&d.frequency.exponentialRampToValueAtTime(a,c+i),d.Q.value=s,Hf(u,c,.005,e,i),h.connect(d),d.connect(u),u.connect(o||st.master),h.start(c,Math.random()),h.stop(c+i+.1)}function sv(){let i=st.ctx,e=i.createBufferSource(),t=i.createBiquadFilter(),n=i.createGain();e.buffer=st.noise,e.loop=!0,t.type="lowpass",t.frequency.value=420,n.gain.value=.02,e.connect(t),t.connect(n),n.connect(st.master),e.start(),st.wind=t}var Me={click(){Lt(900,.05,"square",.06)},pop(){Lt(660,.08,"triangle",.18),Lt(990,.1,"triangle",.15,.06)},hello(){Lt(523,.08,"triangle",.1),Lt(659,.12,"triangle",.1,.08)},bark(i=1){for(let e of[0,.18])Lt(520*i,.13,"sawtooth",.1,e,240*i)},chime(){[1319,1568,1976,2637].forEach((i,e)=>Lt(i,.6,"sine",.08,e*.07))},knock(){for(let i of[0,.2,.4])mn(.09,.5,"lowpass",240,1,i)},bells(){[2093,2637,2349,3136,2637,2093].forEach((i,e)=>Lt(i,.45,"sine",.05,e*.08))},swoosh(){mn(.4,.12,"bandpass",500,.8,0,1600)},psh(){mn(.5,.14,"highpass",2400,.7)},creak(){Lt(190,.5,"sawtooth",.02,0,260),mn(.5,.06,"bandpass",700,4)},thud(){mn(.12,.5,"lowpass",180)},purr(){for(let i=0;i<18;i++)mn(.05,.14,"lowpass",160,2,i*.07)},meow(){Lt(620,.18,"triangle",.1,0,880),Lt(880,.3,"triangle",.1,.17,480)},crunch(){for(let i=0;i<4;i++)mn(.05,.2,"bandpass",2200,2,i*.08)},pour(){mn(.9,.07,"bandpass",900,3,0,1700)},bubble(){for(let i=0;i<9;i++)Lt(180+Math.random()*160,.06,"sine",.1,i*.09,420)},type(){for(let i=0;i<9;i++)mn(.02,.12,"highpass",2600,1,i*.09)},scratch(){mn(.4,.35,"bandpass",2600,3,0,260)},om(){for(let i of[131,196,262])Lt(i,2.6,"sine",.08)},step(){mn(.05,.12,"lowpass",260+Math.random()*120,1)},ghu(){mn(1.6,.05,"bandpass",420,2),Lt(110,1.5,"sawtooth",.02)}},Bh=[[0,76,1],[1,76,1],[2,76,2],[4,76,1],[5,76,1],[6,76,2],[8,76,1],[9,79,1],[10,72,1.5],[11.5,74,.5],[12,76,4],[16,77,1],[17,77,1],[18,77,1.5],[19.5,77,.5],[20,77,1],[21,76,1],[22,76,1],[23,76,.5],[23.5,76,.5],[24,76,1],[25,74,1],[26,74,1],[27,76,1],[28,74,2],[30,79,2],[32,76,1],[33,76,1],[34,76,2],[36,76,1],[37,76,1],[38,76,2],[40,76,1],[41,79,1],[42,72,1.5],[43.5,74,.5],[44,76,4],[48,77,1],[49,77,1],[50,77,1],[51,77,1],[52,77,1],[53,76,1],[54,76,1],[55,76,.5],[55.5,76,.5],[56,79,1],[57,79,1],[58,77,1],[59,74,1],[60,72,4]];function ql(){let i=st.music;i&&(clearInterval(i.iv),i.bus.gain.linearRampToValueAtTime(0,st.ctx.currentTime+.2),st.music=null)}function Gf(i){ql();let e=st.ctx;if(!e)return;let t=e.createGain();t.gain.setValueAtTime(.8,e.currentTime),t.connect(st.master);let n=c=>440*2**((c-69)/12),s=e.currentTime+.1,r=0,a=0,o=i==="lofi"?60/72:.4,l=()=>{let c=e.currentTime;if(i==="lofi"){let h=[[174.6,220,261.6,329.6],[164.8,196,246.9,293.7],[146.8,174.6,220,261.6],[130.8,164.8,196,246.9]];for(;s+a*o/2<c+.6;){let d=s+a*o/2-c,u=a%8,f=h[(a>>3)%4];u===0&&f.forEach(g=>Lt(g,o*4,"triangle",.05,d,0,t)),u===4&&f.slice(1).forEach(g=>Lt(g*2,o*1.5,"sine",.025,d,0,t)),u%4===0&&Lt(120,.2,"sine",.22,d,45,t),u%2&&mn(.03,.04,"highpass",7e3,1,d,0,t),a++}}else for(;;){let d=Bh[r%Bh.length],u=s+((r/Bh.length|0)*66+d[0])*o;if(u>c+.6)break;let f=u-c,g=n(d[1]+12);Lt(g,d[2]*o+.5,"sine",.08,f,0,t),Lt(g*2.76,.25,"sine",.02,f,0,t),Lt(g/2,d[2]*o+.3,"triangle",.03,f,0,t),d[0]%2===0&&mn(.05,.03,"highpass",8e3,1,f,0,t),r++}};l(),st.music={iv:setInterval(l,150),bus:t,kind:i}}function kh({scene:i,room:e,N:t,P:n,hit:s,solidBox:r,solidDisc:a,say:o,sfx:l,FX:c,shadow:h,after:d,V:u}){}var Vf="data:image/webp;base64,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YS5pbmdyZWRpZW50LnYzZGhhc2hYIBPO0o1qAxEEIz+Ah3IytnG3FcOx4nnBXrymSxj786wCpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2gFRNWkTYXohxgUW7BS5i5zAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTAAAAAAAAAAAAAAAAGRoYXNoWCC68NfnI932rAkHZM2STgUPqGZTf4NJty39fxZ7afTCBmRuYW1lbmp1bWJmIG1hbmlmZXN0amV4Y2x1c2lvbnOBomVzdGFydBkdkGZsZW5ndGgZFocAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo3MDY4ZmI5YS1hOGQ5LTQxMzgtOTg3My02NTk4ZTViYTY2NmUvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDpmODdlZmIyYi0wNDQxLTQ5ODgtOGM4OS1jMDVhZDc0MmVmNjByY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggE87SjWoDEQQjP4CHcjK2cbcVw7HiecFevKZLGPvzrAKiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIHSAo8tjOPc2oi2C5zERVxTYMY3ONQ+ij3MJ0DruZHS2omN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIPj6JN2u7ZGKKbsKy7yahZm2BRgb96bjo9wLPYgVbE4AdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WECQ4YALMruJEZpaDk9hQEgAq4IOSUhFc71UHeHQkUfYBtE9dBJbaKX0g6SaQq6xeETuCt3Yx6CpFsJcia1XYJmrAA==";var Wf="data:image/webp;base64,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NMsPViNNDsWaAw3VrSb4wWQAv6zxmex5Ek4LLdEoUlS9GvKaGugFMEIN/0FLPhdiPTgQTgEBxQavApY2xmyfA844/mXKUeCHS51R66rn7nhND8XwfHmqwGBCJV7cZ2DOHuYF1BTsF8TAAAAAAABDMlBBfxYAAAAAFn9qdW1iAAAAHmp1bWRjMnBhABEAEIAAAKoAOJtxA2MycGEAAAAWWWp1bWIAAABHanVtZGMybWEAEQAQgAAAqgA4m3EDdXJuOmMycGE6NGE4MmVhMmUtZmI4MS00ZGRlLWE3MGYtZTBiYzkxYjlmNmNlAAAAA5RqdW1iAAAAKWp1bWRjMmFzABEAEIAAAKoAOJtxA2MycGEuYXNzZXJ0aW9ucwAAAAC5anVtYgAAAERqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmluZ3JlZGllbnQudjMAAAAAGGMyc2gUGZE9XXMos6CCWPZciPizAAAAbWNib3KjaWRjOmZvcm1hdGppbWFnZS93ZWJwamluc3RhbmNlSUR4LHhtcDppaWQ6MTAyNDIzY2EtMzNlOS00NmI5LWE5YTMtNjMxODY3ZWQ1Y2ZjbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaO6kJEU0OnaxnllqWGEnDhIAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIPpZaxW/rmdaZ9kY6AwWfkiSa24I9dUbEKCyB/I597qmpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2jXoKjKSAbU4NNueGGN/fHkAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTAAAAAAAAAAAAAAAAGRoYXNoWCBAXGdYIg5zpcm0H5lM0aiS+aGTVFterW6GJpnveveTVGRuYW1lbmp1bWJmIG1hbmlmZXN0amV4Y2x1c2lvbnOBomVzdGFydBk4rmZsZW5ndGgZFocAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo0YTgyZWEyZS1mYjgxLTRkZGUtYTcwZi1lMGJjOTFiOWY2Y2UvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo1MzRiNzI1OC1kMTQxLTRhZjAtOGRjOS0yOGY0ODcxODc0NTlyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg+llrFb+uZ1pn2RjoDBZ+SJJrbgj11RsQoLIH8jn3uqaiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIJ2YtXQsrr7FZhlhijks+hvZ568CAwLWepgEL+tMYCfxomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIOcc/QEO1/u5N4RlqyjJ8RRw+nRLOirzRRlrhAbEu6dRdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WECk9CqjYHYiw/vmLcBUN7u2Mbl6/qT5bk5MrCKNsU/P1IuNV17eootIP+2mARq8Ym6eOf1wXw63BXxYkg3o6aJZAA==";var Xf="data:image/webp;base64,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dW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYILy+ipSPoOxVtLzx/V9yZ8trPMQb0tpSaSkN9ZCTDt5QpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2iyyAe/YAi7pR00YvKabgbZAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTAAAAAAAAAAAAAAAAGRoYXNoWCD35/7m7wXBFyNl+aIgdXoE5B7NVvs+OdVUbY9rrSXIOWRuYW1lbmp1bWJmIG1hbmlmZXN0amV4Y2x1c2lvbnOBomVzdGFydBk9TGZsZW5ndGgZFocAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTowNTA2YWUxNC02YTE2LTQxY2QtODhlZS0wMjAxMzU1ZDk5MGIvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDphNDM1ZjY5Yy01M2UzLTQ3ZjAtOGRmYS0zYTMyN2Y0ZGEyYTByY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggvL6KlI+g7FW0vPH9X3Jny2s8xBvS2lJpKQ31kJMO3lCiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYILbBz18uNx7xRc7MamaOvne/gQZXio81Hm6veItLaHRComN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIHepePE0IdGfcyzRKrhcSNl2pwsQJXvQudL5C9xhcAuxdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEAk3V1pAnxvjD9hh7yobE7bkB1cmKMGFro3EWDVgHLSlWGZx+Tygpvk8flmYjj8ZySt/S6+VgfrAZc0mhBD8EeVAA==";var qf="data:image/webp;base64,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H50waP7s1+cbKBLkT+ilIv6gBzxu3SfjOCOUwPb7R0xBrpxQU+khSUjYVFJ2pvTIX1+8tSThAa9uMgoa1aX2i51wSNfZZGlOTVnk2J3kDc0LggYFd2FrWIpUmggqhNQmQiAAAAAAQzJQQX8WAAAAABZ/anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFllqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjMyNjdkMGU2LTQ5N2UtNDZhMy1iZGNhLTFiODNhMzgyYjZiMQAAAAOUanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuWp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoRA9eSaIKO81cBG4cDyqQFgAAAG1jYm9yo2lkYzpmb3JtYXRqaW1hZ2Uvd2VicGppbnN0YW5jZUlEeCx4bXA6aWlkOjkzMzZlMjk4LTI0NmQtNGQ0Yi05MmU5LWU3ZDljNDEyMjBkNmxyZWxhdGlvbnNoaXBocGFyZW50T2YAAAHianVtYgAAAEFqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmFjdGlvbnMudjIAAAAAGGMyc2i+LWYHLVtzyDUS6KzZvBTMAAABmWNib3KiZ2FjdGlvbnOComZhY3Rpb25rYzJwYS5vcGVuZWRqcGFyYW1ldGVyc6FraW5ncmVkaWVudHOBomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCCoJUQab6e4/WUYOvNfoPNkuEYNQijcOIPm7scAtMN0f6RmYWN0aW9ueB1jb20uYW50aHJvcGljLmNsYXVkZS5wcm92aWRlZGpwYXJhbWV0ZXJzoXgfY29tLmFudGhyb3BpYy5vcmlnaW4tY29uZmlkZW5jZWd1bmtub3dua2Rlc2NyaXB0aW9ueGZDbGF1ZGUgcHJvdmlkZWQgdGhpcyBmaWxlIGF0IHRoZSByZXF1ZXN0IG9mIGEgdXNlciBhbmQgbWF5IGhhdmUgY3JlYXRlZCBvciBtb2RpZmllZCB0aGUgZmlsZSBjb250ZW50cy5tc29mdHdhcmVBZ2VudKFkbmFtZWZDbGF1ZGVyYWxsQWN0aW9uc0luY2x1ZGVk9QAAAMhqdW1iAAAAQGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaGFzaC5kYXRhAAAAABhjMnNoG6Z8Pedm1Fe5QGv1IHadCgAAAIBjYm9ypWNhbGdmc2hhMjU2Y3BhZEwAAAAAAAAAAAAAAABkaGFzaFggIjrCm1Vb1mS9RLrS/EU+L7KT2Jim0JsG9RgcM0vo771kbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQZQzJmbGVuZ3RoGRaHAAACPmp1bWIAAAAnanVtZGMyY2wAEQAQgAAAqgA4m3EDYzJwYS5jbGFpbS52MgAAAAIPY2JvcqVjYWxnZnNoYTI1NmlzaWduYXR1cmV4TXNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6MzI2N2QwZTYtNDk3ZS00NmEzLWJkY2EtMWI4M2EzODJiNmIxL2MycGEuc2lnbmF0dXJlamluc3RhbmNlSUR4LHhtcDppaWQ6MjhjMDM2YzMtN2E2Mi00M2MyLWE3MmYtNmM0ZDQzNjVjMDAwcmNyZWF0ZWRfYXNzZXJ0aW9uc4OiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIKglRBpvp7j9ZRg681+g82S4Rg1CKNw4g+buxwC0w3R/omN1cmx4KnNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuYWN0aW9ucy52MmRoYXNoWCAywV91zP+beORH027m9QtoIj+RNhzocLVHkGVnEhbH96JjdXJseClzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmhhc2guZGF0YWRoYXNoWCALzCVR1qQUeGjPvqzro8kfXujrqokX8lsBhM5UZnBR2XRjbGFpbV9nZW5lcmF0b3JfaW5mb6NkbmFtZW9BbnRocm9waWMgRmlsZXNndmVyc2lvbmUxLjAuMGtzcGVjVmVyc2lvbmUyLjQuMAAAEDhqdW1iAAAAKGp1bWRjMmNzABEAEIAAAKoAOJtxA2MycGEuc2lnbmF0dXJlAAAAEAhjYm9y0oRZAhKiASYYIVkCCjCCAgYwggGNoAMCAQICFEDloAruwjnQvriD+gZCBT1nVRMAMAoGCCqGSM49BAMDMEkxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMS4wLAYDVQQDEyVBbnRocm9waWMgQ29udGVudCBDcmVkZW50aWFscyBSb290IENBMB4XDTI2MDgwNzE4NDM1NloXDTI4MDgwNjE5NDM1NlowRDEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxKTAnBgNVBAMTIEFudGhyb3BpYyBDbGF1ZGUgQ29udGVudCBTaWduaW5nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEmHoKa8tQGAUU1TS9QqU5W0Tp2N3XsvlK7BfQt6YWKwEzd2R3/dzKPEUDdCjlLjp9fT+KFjRVnuZ9v0oXvTe3k6NYMFYwDgYDVR0PAQH/BAQDAgeAMBUGA1UdJQQOMAwGCisGAQQBg+heAgEwDAYDVR0TAQH/BAIwADAfBgNVHSMEGDAWgBTOUeIEgU5kWyP448TPmj6cwddcwjAKBggqhkjOPQQDAwNnADBkAjAxcx0UngF60stVjs5G4T2eiptsBk5mf9oCtfJPAUBl8qs/PEXa8+gk1/X5QJ2DVcYCMHBfXN31YapiSqYvlIWrDVDJKOvXMl+kkz37Wt0PBI8sw486Mq6JeOhT+lRR4b1HCaFjcGFkWQ2eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9lhAj7fUAIhKxPDUuBkiuQLKw50dzx5L5yjw+blQr06pC9baacaiX9p0PCdllpsxvd5OaQvLPqvdCO11fyTMA40iDwA=";var Yf="data:image/webp;base64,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anBhcmFtZXRlcnOha2luZ3JlZGllbnRzgaJjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggW1yN3wOeMhF/vitQ5PRFFfBce8GVsBcC0gluYcJl45KkZmFjdGlvbngdY29tLmFudGhyb3BpYy5jbGF1ZGUucHJvdmlkZWRqcGFyYW1ldGVyc6F4H2NvbS5hbnRocm9waWMub3JpZ2luLWNvbmZpZGVuY2VndW5rbm93bmtkZXNjcmlwdGlvbnhmQ2xhdWRlIHByb3ZpZGVkIHRoaXMgZmlsZSBhdCB0aGUgcmVxdWVzdCBvZiBhIHVzZXIgYW5kIG1heSBoYXZlIGNyZWF0ZWQgb3IgbW9kaWZpZWQgdGhlIGZpbGUgY29udGVudHMubXNvZnR3YXJlQWdlbnShZG5hbWVmQ2xhdWRlcmFsbEFjdGlvbnNJbmNsdWRlZPUAAADIanVtYgAAAEBqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmhhc2guZGF0YQAAAAAYYzJzaJC+tYQtmaAGtgatbBfYlrEAAACAY2JvcqVjYWxnZnNoYTI1NmNwYWRMAAAAAAAAAAAAAAAAZGhhc2hYILwAd14jd6IOwj1CrwoK8kwSnCDT2Wodi7dsYkdKUAc3ZG5hbWVuanVtYmYgbWFuaWZlc3RqZXhjbHVzaW9uc4GiZXN0YXJ0GTLmZmxlbmd0aBkWhwAAAj5qdW1iAAAAJ2p1bWRjMmNsABEAEIAAAKoAOJtxA2MycGEuY2xhaW0udjIAAAACD2Nib3KlY2FsZ2ZzaGEyNTZpc2lnbmF0dXJleE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmM0MTBmYjU5LTYxZjYtNDE3ZC05ZDFhLTNkYjZjNWIyYmNhZS9jMnBhLnNpZ25hdHVyZWppbnN0YW5jZUlEeCx4bXA6aWlkOjhiMTE4ZTIzLWNjZTMtNDlmZS1hYTk0LTM5NTAxYmRmZDFlN3JjcmVhdGVkX2Fzc2VydGlvbnODomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCBbXI3fA54yEX++K1Dk9EUV8Fx7wZWwFwLSCW5hwmXjkqJjdXJseCpzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjJkaGFzaFgg9u4acH49uh7yS2pMSOg+kgP/Z2SQtTJ4CW6+7szuM7KiY3VybHgpc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5oYXNoLmRhdGFkaGFzaFggsgF9Xz3LY6xCGqE3IkR99UjkZYzSxibsziUp+t+BipB0Y2xhaW1fZ2VuZXJhdG9yX2luZm+jZG5hbWVvQW50aHJvcGljIEZpbGVzZ3ZlcnNpb25lMS4wLjBrc3BlY1ZlcnNpb25lMi40LjAAABA4anVtYgAAAChqdW1kYzJjcwARABCAAACqADibcQNjMnBhLnNpZ25hdHVyZQAAABAIY2JvctKEWQISogEmGCFZAgowggIGMIIBjaADAgECAhRA5aAK7sI50L64g/oGQgU9Z1UTADAKBggqhkjOPQQDAzBJMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEuMCwGA1UEAxMlQW50aHJvcGljIENvbnRlbnQgQ3JlZGVudGlhbHMgUm9vdCBDQTAeFw0yNjA4MDcxODQzNTZaFw0yODA4MDYxOTQzNTZaMEQxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMSkwJwYDVQQDEyBBbnRocm9waWMgQ2xhdWRlIENvbnRlbnQgU2lnbmluZzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABJh6CmvLUBgFFNU0vUKlOVtE6djd17L5SuwX0LemFisBM3dkd/3cyjxFA3Qo5S46fX0/ihY0VZ7mfb9KF703t5OjWDBWMA4GA1UdDwEB/wQEAwIHgDAVBgNVHSUEDjAMBgorBgEEAYPoXgIBMAwGA1UdEwEB/wQCMAAwHwYDVR0jBBgwFoAUzlHiBIFOZFsj+OPEz5o+nMHXXMIwCgYIKoZIzj0EAwMDZwAwZAIwMXMdFJ4BetLLVY7ORuE9noqbbAZOZn/aArXyTwFAZfKrPzxF2vPoJNf1+UCdg1XGAjBwX1zd9WGqYkqmL5SFqw1QySjr1zJfpJM9+1rdDwSPLMOPOjKuiXjoU/pUUeG9RwmhY3BhZFkNngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPZYQCPrAvvkyAa/xuy4AMt0XDXe9y7PnzIx3P2cjQ+KUKUFP+aHI9omOytR8sUF3Y2Pftt1k3VMxnnxK0IvK9hCS5sA";var At=i=>document.getElementById(i),He=(i,e,t)=>new N(i,e,t),zt=(i,e,t)=>Math.max(e,Math.min(t,i)),Xt=(i,e,t)=>i+(e-i)*t,Kl=i=>i<.5?2*i*i:1-(2-2*i)**2/2,Xh=i=>i[Math.floor(Math.random()*i.length)],Dt=Math.PI;var yr=At("c"),Zi=new zl({canvas:yr,antialias:!0,powerPreference:"high-performance"});Zi.outputColorSpace=Ht;var dt=new zr,Kt=new tn(72,1,1,2600);Kt.rotation.order="ZXY";dt.background=new Le("#0c1030");var de=0,ba=Math.min(devicePixelRatio||1,1.75),Ta=Ff(),Xi=Bf();function Kh(){let i=innerWidth,e=innerHeight;Zi.setPixelRatio(ba),Zi.setSize(i,e,!1),Kt.aspect=i/e,Kt.fov=i<e?88:zt(72+(1.78-i/e)*12,66,84),Kt.updateProjectionMatrix(),Ta.u.px.value=Xi.snow.px.value=e*ba*.69}addEventListener("resize",Kh);Kh();var Zl=[],rn=(i,e)=>Zl.push([de+i,e]),$l={};function ct(i,e,t,n=0){let s=$l[i];if(!s){let a=document.createElement("div");a.className="say hide",At("says").appendChild(a),s=$l[i]={el:a}}s.el.textContent="";let r=Ce[i];if(r instanceof Hi){let a=document.createElement("small");a.textContent=r.nick,s.el.append(a),r.talkT=Math.min(2.4,.5+e.length*.05)}s.el.append(e),s.at=t||(()=>{let a=r.headPos();return a.z+=r instanceof Hi?11:8,a}),s.until=de+(n||1.8+e.length*.055)}var Gi=He(),Zf=He();function hv(){let i=[];for(let e in $l){let t=$l[e],n=de<t.until&&Rt==="play";if(n){Gi.copy(t.at()),Zf.copy(Gi).sub(Kt.position);let s=Zf.length();if(Gi.project(Kt),n=Gi.z<1&&Math.abs(Gi.x)<1.15&&Math.abs(Gi.y)<1.3&&s<330,n){let r=t.el.offsetWidth,a=t.el.offsetHeight,o=zt((Gi.x*.5+.5)*innerWidth,r/2+8,innerWidth-r/2-8),l=zt((.5-Gi.y*.5)*innerHeight,a+16,innerHeight-90);for(let c of i)Math.abs(c.x-o)<(c.w+r)/2&&l>c.y-c.h-12&&l-a<c.y&&(l=c.y-c.h-14);l-a<4?n=!1:(i.push({x:o,y:l,w:r,h:a}),t.el.style.transform=`translate(${Math.round(o-r/2)}px,${Math.round(l-a-10)}px)`)}}t.el.classList.toggle("hide",!n)}}var Ce={},Je={},Wt=new Xl(dt),$h=[],jh=[],Rt="load",$f=[],Rn={hemi:new ea("#ffe2c8","#8a5f52",2.3),key:new sr("#ffdcb8",1.7),rim:new sr("#9aa8ff",.8),lamp:new ia("#ffb866",0,90,1.2)};Rn.hemi.position.set(0,0,1);Rn.key.position.set(-40,-90,95);Rn.rim.position.set(60,120,60);Rn.lamp.position.set(-85,-158,54);dt.add(...Object.values(Rn),Xi.g,Ta.o,Ta.wire);var ne={lamp:1,room:1,neon:0,tree:0,fairy:0,weather:0,curt:0,curtK:0,secret:0,secK:0,plant:0,cane:0,rgb:0,dog:0,tilt:[0,0],tk:[0,0],gifts:[0,0,0,0],bow:0,hc:[0,0,0,0,0],hook:0,on:{lamp:1,room:1}},an=(i,e)=>{for(let t in Je)t.startsWith(i+"-")&&(Je[t].visible=t===i+"-"+e)};function Qn(i,e,t,n){let s=Je[i];return s.geometry.translate(-e,-t,-n),s.position.set(e,t,n),s.userData.home=s.position.clone(),s}var jl=(i,e)=>(i/65)**2+((e+114)/39)**2<1?1.6:0,uv=gs(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(8,4,16,.62)"),e.addColorStop(.5,"rgba(8,4,16,.34)"),e.addColorStop(1,"rgba(8,4,16,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)});function Hh(i){let e=new lt(new On(2,2),new Zt({map:uv,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.scale.setScalar(i),dt.add(e),e}function at(i){return $h.push(i),i}var Vi=(i,e,t,n)=>{let s={x0:i,x1:e,y0:t,y1:n};return jh.push(s),s},wn=(i,e,t)=>{let n={x:i,y:e,r:t};return jh.push(n),n},ae={x:0,y:-372,z:37,yaw:0,pitch:0,vx:0,vy:0,bob:0,seat:null},jf=37,Wi=5,Yl=He(),gn={};function Qf(i,e){for(let t=0;t<3;t++){i=zt(i,-122,122),e=zt(e,-277,-8);for(let n of jh)if(!n.off)if(n.r){let s=i-n.x,r=e-n.y,a=Math.hypot(s,r)||.01,o=n.r+Wi;a<o&&(i=n.x+s/a*o,e=n.y+r/a*o)}else{let s=zt(i,n.x0,n.x1),r=zt(e,n.y0,n.y1),a=i-s,o=e-r,l=Math.hypot(a,o);if(l<Wi)if(l>.001)i=s+a/l*Wi,e=r+o/l*Wi;else{let c=[i-n.x0,n.x1-i,e-n.y0,n.y1-e],h=c.indexOf(Math.min(...c));h===0?i=n.x0-Wi:h===1?i=n.x1+Wi:h===2?e=n.y0-Wi:e=n.y1+Wi}}}return[i,e]}var xr={x:0,y:0};function dv(i){let e=(gn.KeyW||gn.ArrowUp?1:0)-(gn.KeyS||gn.ArrowDown?1:0)-xr.y,t=(gn.KeyD||gn.ArrowRight?1:0)-(gn.KeyA||gn.ArrowLeft?1:0)+xr.x,n=Math.hypot(e,t);if(n>1&&(e/=n,t/=n),ae.seat){n>.3&&ep();let u=1-Math.exp(-i*6);if(ae.seat){ae.x=Xt(ae.x,ae.seat.x,u),ae.y=Xt(ae.y,ae.seat.y,u),ae.z=Xt(ae.z,ae.seat.z,u);return}}let s=gn.ShiftLeft||gn.ShiftRight?104:62,r=Math.cos(ae.yaw),a=Math.sin(ae.yaw),o=1-Math.exp(-i*10);ae.vx=Xt(ae.vx,(t*r-e*a)*s,o),ae.vy=Xt(ae.vy,(t*a+e*r)*s,o);let l=ae.x,c=ae.y;[ae.x,ae.y]=Qf(ae.x+ae.vx*i,ae.y+ae.vy*i);let h=Math.hypot(ae.x-l,ae.y-c)/Math.max(i,.001),d=Math.floor(ae.bob/Dt);h>8&&(ae.bob+=i*h*.135,Math.floor(ae.bob/Dt)!==d&&Me.step()),ae.z=Xt(ae.z,jf+jl(ae.x,ae.y)+(h>8?Math.abs(Math.sin(ae.bob))*.9:0),1-Math.exp(-i*14))}function Gh(i,e,t,n,s){ae.seat={x:i,y:e,z:t,out:s},ae.vx=ae.vy=0,n!=null&&fv(n),Me.psh()}function ep(){let i=ae.seat.out;ae.seat=null,[ae.x,ae.y]=Qf(...i)}var vr=null,fv=i=>{vr=ae.yaw+Math.atan2(Math.sin(i-ae.yaw),Math.cos(i-ae.yaw))},pv={Ashlyn:["Привіт! Секунду, пишу в Discord 💬","Мій песик найкращий! Правда ж? 🐕","Тікет закрито ✅ Наступний!","Порада дня: більше прогулянок 🦮","Бажаю спокійних змін!"],Teresa:["Привіт! Не бачиш, де цей шкарпетковий злодій? 🧦","Стій! Віддай шкарпетку!","Майже впіймала!","Сніг! Ти бачиш, який сніг? ❄️","Обожнюю цю команду 💛"],Ave:["О, привіт! Ще одна глава… 📖","Ця книжка неймовірна!","Сідай поруч, тут тепло ☕","Ще по какао?"],Lisa:["Привіт! Куди б полетіти? ✈️","Головне — не забути паспорт!","Як думаєш, шість светрів вистачить? 🧳","Хто бачив мою шапку?"],Daimon:["Йо! 👋","Вдих… видих… і жодного дедлайну 🧘","І це, по-вашому, латте?!","З Новим роком! 🎄"]},mv=["Пиши клієнту так, ніби поруч сидить песик: лагідно й по суті 🐶","Перерва на какао — теж продуктивність ☕","Ти чудово справляєшся! 💛","Найкраща відповідь — та, після якої клієнт усміхається 🙂","Не забудь сьогодні погладити собаку 🐾","Новий рік — нові трюки, навіть для старих псів 😉","Один тікет за раз — і гора стає пагорбом ⛰️"],gv=["Тепла, затишку й котиків на колінах!","Щоб тікети закривались самі!","Багато подорожей у новому році ✈️","Здоров’я та смачного какао ☕","Щоб усі песики були щасливі 🐾","Мир, спокій і свята без дедлайнів!","Нових вершин і легких змін!"],_v=["«Пес, який знав забагато»","«Гордість і пудель»","«Сто років собачої самотності»","«Майстер і Мопсарита»","«Лабрадор у житі»","«Старий і хаскі»"],ys=["Ashlyn","Teresa","Ave","Lisa","Daimon"],qh={},gr=(i,e)=>e[(qh[i]=(qh[i]??-1)+1)%e.length],Ji=i=>Math.hypot(i.root.position.x-ae.x,i.root.position.y-ae.y),_r=i=>de<(i.eng||0),Vh=i=>Math.atan2(ae.x-i.root.position.x,-(ae.y-i.root.position.y));function xv(i){i.eng=de+4.2,qh[i.name]==null&&i.wave(),Me.hello(),ct(i.name,gr(i.name,pv[i.name]))}function _s(i,e,t,n,s){let r=i.root.position,a=e-r.x,o=t-r.y,l=Math.hypot(a,o);if(l<1.2)return i.speed=0,!0;let c=Math.min(1,n*s/l);return r.x+=a*c,r.y+=o*c,r.z=jl(r.x,r.y),i.speed=n,i.yawTo=i instanceof Hi?Math.atan2(a,-o):Math.atan2(o,a),!1}var tp={until:0},vv={Ashlyn(i,e){let t=_r(i);i.spin?(i.spin-=e,i.yaw+=e*9,i.yawTo=i.yaw,i.spin<=0&&(i.spin=0)):i.yawTo=t?Vh(i):Dt/2,i.drinkT>de?i.setPose("drink","sit"):(i.item&&(i.hold(null),Je.mug.visible=!0),i.setPose(t||i.spin?"rest":"type","sit")),Je.chair.rotation.z=i.yaw-Dt/2,ne.typing=i.pose==="type"},Ave(i){let e=_r(i);i.eyes=e||Ji(i)<34?"open":"closed",i.eyes=i.wrap>de?"closed":i.eyes,i.setPose("read","sit"),i.hold("book")},Lisa(i,e){let t=_r(i);i.yawTo=t?Vh(i):Dt/2,i.setPose(t?"rest":"pack",t?"":"low"),bv(i,e,t)},Daimon(i){let e=_r(i);i.angry=!e&&!(i.om>de)&&(de+3)%16>12.4,i.angry&&!i.said&&(i.said=1,Ji(i)<170&&ct("Daimon","І це, по-вашому, латте?!!!")),i.angry||(i.said=0),i.mood=i.angry?"angry":"",i.eyes=i.angry||e?"open":"closed",i.setPose("rest","lotus"),i.hold("paper");let t=!i.angry&&!e;i.root.position.z=1.9+(t?1+Math.sin(de*1.6)*.8:0)+(i.om>de?3.5*Math.sin((i.om-de)/3.4*Dt):0),i.aura.material.opacity=Xt(i.aura.material.opacity,i.om>de?.55:t?.2+.06*Math.sin(de*1.6):0,.06),t&&Math.random()<np*.05&&Wt.add("✨",He(48+(Math.random()-.5)*26,-180+(Math.random()-.5)*20,6),{size:2.4,v:He(0,0,9),life:2.2})},Teresa(i,e){let t=Ce.pup,n=i.s;if(i.t+=e,_r(i)&&n!=="sit"){i.speed=0,i.yawTo=Vh(i),i.setPose("rest",""),t.speed=0,t.set(n==="chase"?"sit":t.state);return}let s=r=>[50*Math.cos(r),-114+27*Math.sin(r)];if(n==="chase"){let r=(x,_)=>Math.hypot(x-ae.x,_-ae.y)<17,a=.62+.3*Math.sin(i.t*.8),[o,l]=s(i.ang+.12),[c,h]=s(i.ang+a+.14);if(r(o,l)||r(c,h)){i.speed=0,i.setPose("rest",""),t.speed=0,t.set("sit"),i.warn>de||(i.warn=de+9,ct("Teresa","Обережно, у нас тут погоня! 😅"));return}i.warn=Math.max(i.warn||0,de-1),i.ang+=e*.95;let[d,u]=s(i.ang),[f,g]=s(i.ang+a);_s(i,d,u,60,e),i.root.position.set(d,u,1.6),i.speed=46,i.setPose(a<.45?"catch":"rest",""),t.root.position.set(f,g,1.6),t.yawTo=Math.atan2(27*Math.cos(i.ang+a),-50*Math.sin(i.ang+a)),t.speed=48,t.set("run"),i.t>17&&Math.sin(i.ang+a)<-.75&&(i.s="home",i.t=0)}else if(n==="home"){t.set("run");let r=_s(t,84,-186,74,e);r&&(t.set("sit"),t.root.position.z=2.4,t.yawTo=-Dt*.62),_s(i,-30,-61,44,e)?(i.setPose("rest",""),r&&(i.s="sit",i.t=0,i.place(-30,-45,14.8,0),i.setPose("rest","sit"))):i.setPose("rest","")}else n==="sit"&&(Ce.cat.want=i.t<24,i.setPose(Ce.cat.on==="sofa"?"pat":"rest","sit"),i.t>27&&Ce.cat.on==="sill"&&(i.s="chase",i.t=0,i.ang=1.9,i.place(-16,-84,1.6,0),t.place(40,-140,1.6),t.set("run"),Me.bark(1.5)))}},np=1;function yv(i,e){let t=(r,a)=>{i.jump={t:0,dur:a,a:i.root.position.clone(),b:r}},n=He(-59,-8,32.4),s=He(-13,-42,14.6);if(i.jump){let r=i.jump;r.t+=e;let a=zt(r.t/r.dur,0,1);i.set("stand"),i.root.position.lerpVectors(r.a,r.b,Kl(a)),i.root.position.z+=Math.sin(a*Dt)*13,i.yawTo=Math.atan2(r.b.y-r.a.y,r.b.x-r.a.x),a>=1&&(i.jump=null,i.on=r.b===i.sofa?"sofa":"sill");return}i.sofa=i.sofa||s,i.on==="sill"?(i.root.position.copy(n),i.yawTo=-.35,i.set(i.wake>de?"watch":"loaf"),i.want&&Ce.Teresa.s==="sit"&&Ce.Teresa.t>1.4?t(i.sofa,.85):i.state==="loaf"&&Math.random()<e*.7&&Wt.add("z",i.headPos().add(He(2,0,4)),{size:3,v:He(2,-1,5),life:2.2})):(i.yawTo=0,i.set("butt"),Math.random()<e*1.1&&Wt.add("❤️",i.headPos().add(He(-6,0,9)),{size:3,v:He(0,0,7)}),i.want||t(n,.9))}var dn={ph:""};function Mv(i,e){let t=Je.bone;if(!dn.ph){if(!i.home){_s(i,79,-150,78,e)&&(i.home=!0,i.speed=0),i.set("run");return}i.set(i.trick>de?i.trickS:"sit"),i.speed=0,i.yawTo=Ji(i)<60?Math.atan2(ae.y-i.root.position.y,ae.x-i.root.position.x)*.5:0,Ce.Ashlyn&&Ji(i)>=60&&(i.yawTo=0);return}dn.t+=e;let n=t.userData.home,s=He(6,-122,3.4);if(dn.ph==="fly"){let r=zt(dn.t/.9,0,1);t.position.lerpVectors(n,s,r),t.position.z+=Math.sin(r*Dt)*34,t.rotation.y=r*14,r>=1&&(t.rotation.y=0,Me.thud(),dn.ph="run"),dn.t>.35&&(i.set("run"),_s(i,20,-127,96,e))}else if(dn.ph==="run")i.set("run"),_s(i,18,-126,96,e)&&(dn.ph="back",Me.bark());else if(dn.ph==="back"){i.set("run");let r=_s(i,78,-172,74,e),a=i.root.position;t.position.set(a.x+Math.cos(i.yaw)*19,a.y+Math.sin(i.yaw)*19,15),t.rotation.z=i.yaw+Dt/2,r&&(t.position.copy(n),t.rotation.z=0,dn.ph="",i.home=!1,i.happy=de+4,Me.thud(),ct("gsd","Ось! Гав! 🦴"))}}var En={n:0,t:0,fly:-1,shut:0};function bv(i,e,t){if(En.shut){de>En.shut&&(En.shut=0,En.n=0,an("case","open"),an("clothes","x"),Me.pop(),Wt.burst(He(-28,-168,12),["🧦","👕","🧣"],9),Ji(i)<170&&ct("Lisa","Ой! Вона знову відкрилась 😱"),i.eng=0);return}if(t)return;En.t+=e;let n=En.t/1.7,s=En.n%7;for(let r=0;r<7;r++)Je["cloth"+r].visible=r===s&&n>.35&&n<.85;if(n>.35&&n<.85){let r=(n-.35)/.5;Je["cloth"+s].position.set(Xt(-15,0,r),Xt(6,7,r),Xt(9,5,r)+Math.sin(r*Dt)*9)}n>=1&&(En.t=0,En.n++,En.n>7?ip(i):an("clothes","n"+En.n))}function ip(i){for(let e=0;e<7;e++)Je["cloth"+e].visible=!1;an("case","flat"),an("clothes","x"),En.shut=de+4,Me.thud(),Ji(i)<170&&ct("Lisa","Закрилась! 💪")}var mr=(i,e)=>ne[i]=(ne[i]+1)%e;function Sv(){let i=(f,g,x,_)=>(p,b)=>ct(f,p,()=>He(g,x,_),b),e=i("lamp",-85,-158,66);at({box:[-94,-76,-167,-149,54,66],also:[[-110,-104,-161,-155,0,66]],name:"Торшер",e:()=>[ne.lamp?"вимкнути":"увімкнути",()=>{ne.lamp^=1,Me.click()}],f:()=>[ne.room?"вимкнути все світло":"увімкнути світло",()=>{ne.room^=1,Me.click(),e(ne.room?"Світло є! 💡":"Вимкнули світло 🌙")}]}),at({box:[80,112,-4,0,48,76],name:"Неонова лапка",e:["змінити колір",()=>{Cn.set(mr("neon",4)),Cn.blink=de+.45,Cn.wave=de+1.6,Me.click(),ne.neon===3&&(Me.bark(),i("paw",96,-4,80)("Гав-гав! 🐾"))}]});let t=i("win",-76,-6,60);at({box:[-97,-55,-4,1,31,77],name:"Вікно",reach:110,e:["змінити погоду",()=>{mr("weather",3),[Me.click,()=>Me.swoosh(),Me.chime][ne.weather](),t(["Знову тихий сніг ❄️","Ого, хуртовина! 🌨️","Північне сяйво! ✨"][ne.weather])}]});for(let[f,g]of[[-117,-97],[-55,-35]])at({box:[f,g,-9,-2,24,80],name:"Штори",e:()=>[ne.curt?"відкрити":"закрити",()=>{ne.curt^=1,Me.swoosh(),ne.curt&&t("Затишно… 🕯️")}]});at({box:[-103,-93,-11,-3,28,40],name:"Вазонок",e:["понюхати",()=>{Me.pop(),i("vase",-98,-7,43)("Пахне мʼятою 🌿")}]}),[[-88,-58,36,71],[-122,-98,38,66]].forEach(([f,g,x,_],p)=>at({box:[126,130,f,g,x,_],name:p?"Портрет":"Картина",e:()=>p?["наступний песик",()=>{sp[1].map=Ql[mr("dog",4)],Me.click()}]:[ne.tilt[0]?"поправити":"перехилити",()=>{ne.tilt[0]^=1,Me.click(),i("pic",127,(f+g)/2,_+5)(ne.tilt[0]?"Ой, картина перекосилась 😬":"Отак краще 👌")}]}));let n=i("book",-116,-30,60);at({box:()=>[-130,-118,-57-ne.secK*34,-3-ne.secK*34,0,84],name:"Книжкова шафа",e:["витягти книжку",()=>{Me.swoosh(),n("🔖 "+gr("day",mv))}],f:()=>[ne.secret?"засунути назад":"а що за бордовою книжкою?",()=>{ne.secret^=1,Me.creak(),ne.secret&&rn(.7,()=>{Me.chime(),n("Таємна кімната… з мандаринками! 🍊")})}]}),at({box:[-146,-129,-37,-4,0,40],when:()=>ne.secK>.8,name:"Мандаринки",e:["зʼїсти одну",()=>{Me.crunch(),Wt.burst(He(-124,-20,28),["🍊"],5),n("Мм, солодка! 🍊")}]});let s=["Ешлін","Ave","Лізи","Олі","Даймона"],r=["🍬 цукерка","🦴 кісточка","💌 записка «Ти супер!»"];for(let f=0;f<5;f++){let g=104*(1-(.27+f*.13))*.865;at({box:()=>{let x=-58.4-ne.secK*34;return[-128,-120,x-3,x+1,g-8,g+2]},name:"Шкарпетка "+s[f],e:["зазирнути",()=>{Je["sock"+f].userData.w=de+1.6,Me.pop(),n("🧦 Там "+Xh(r)+"!")}]})}let a=i("sofa",-58,-30,42),o=-1;at({box:[-84,24,-50,-8,0,33],name:"Диван",e:["сісти",()=>Gh(-60,-37,31,Dt,[-60,-60])],f:["пошукати між подушками",()=>{o=(o+1)%6,Me.pop(),a("Знайшлося! "+["📺 пульт","🧦 шкарпетка","🍪 печиво","🔑 ключі","🎧 навушники","🦴 кісточка"][o])}]}),at({box:[25,47,-25,-8,0,24],name:"Програвач",e:()=>[st.music?"вимкнути музику":"увімкнути музику",()=>{if(st.music)ql(),Me.click();else{let f=gr("mus",["jingle","lofi"]);Gf(f),i("rec",36,-16,28)(f==="jingle"?"🔔 «Jingle Bells» на дзвіночках":"🎶 Лоу-фай для затишку")}}],f:["скретч!",()=>{Me.scratch(),i("rec",36,-16,28)("Вжик! 💿")}]}),at({box:[50,82,-54,-20,10,74],name:"Ялинка",e:["перемкнути вогники",()=>{mr("tree",4),Me.chime()}],f:["З Новим роком!",()=>{tp.until=de+6.5,Me.bells(),Wt.burst(He(66,-52,56),["✨","⭐","❄️","🎉"],18),ys.forEach((f,g)=>rn(.3+g*.35,()=>ct(f,["З Новим роком! 🎄","Ура, свята! 🎉","Щастя всім! 💛","Ю-ху-у! ✨","Йо-хо-хо! 🎅"][g]))),Ce.gsd.hop=Ce.pup.hop=5,Me.bark()}]}),[59.8,67.9,51.2,74.6].forEach((f,g)=>at({box:[f-4,f+4,-69,-60,0,10],when:()=>!ne.gifts[g],name:"Подарунок",e:["відкрити",()=>{ne.gifts[g]=1,an("gift"+g,"open"),Me.pop(),Me.chime(),Wt.burst(He(f,-64,11)),i("gift"+g,f,-64,18)("🎁 Від "+Xh(["Ешлін","Олі","Ave","Лізи","Даймона"])+": "+gr("wish",gv),5)}]})),at({box:[-107,-87,-81,-61,0,34],name:"Рослина",e:["полити",()=>{Me.pour();for(let f=0;f<9;f++)rn(f*.07,()=>Wt.add("💧",He(-100+Math.random()*6,-72,32),{v:He(0,0,-5),g:40,size:2.2,life:.7}));rn(.8,()=>{ne.plant<5&&(ne.plant++,an("plant","g"+ne.plant)),i("plant",-97,-71,30+ne.plant*4)(ne.plant>=5?"Розквітла! 🌸":"Росте… 🌱 "+ne.plant+"/5")})}]}),at({box:[4,24,-179,-163,0,13],name:"Пуф",e:["сісти",()=>{Gh(14,-171,27,null,[14,-188]),ne.pouf=de,i("pouf",14,-171,16)("Пшшш! 💨",1.2)}]}),[[84,-56],[118,-58],[76,-82],[118,-104],[92,-108]].forEach(([f,g],x)=>at({box:[f-9,f+9,g-7,g+7,0,10],name:"Подушка",e:["сісти",()=>Gh(f,g,26,null,[f<100?f-16:f,f<100?g-10:g-16])],f:["перевернути",()=>{ne.hc[x]^=1,an("hc"+x,ne.hc[x]?"xmas":"plain"),Me.swoosh()}]})),at({box:[95,107,-90,-76,0,32],name:"Кальян",e:()=>[ne.hook?"загасити":"розпалити",()=>{ne.hook^=1,ne.hook?Me.bubble():Me.psh(),ne.hook&&de>(Ce.Daimon.eng||0)&&rn(1.8,()=>ct("Daimon","Ану кидайте, це погано! 🚭"))}]}),at({box:[72,96,-200,-180,0,5],name:"Лежанка з кісточкою",when:()=>!dn.ph,e:["кинути кісточку",()=>{dn.ph="fly",dn.t=0,Me.swoosh(),i("bone",84,-190,12)("Апорт! 🦴",1.4),rn(.3,()=>Me.bark())}]}),at({box:[-42,-15,-175,-160,0,18],name:"Валіза Лізи",e:["допомогти закрити",()=>{En.shut||(ip(Ce.Lisa),Ce.Lisa.eng=de+3)}]});let l=i("desk",116,-152,44);at({box:[117,125,-166,-138,20,40],name:"Монітор",e:["мем дня",()=>{ne.meme=de+5,ne.mk=((ne.mk??-1)+1)%4,Me.pop(),l(["Коли закрила 100 тікетів за день 😎","«Перерва 5 хвилин»… дві години тому 😴","Я на зв’язку 24/7 🎧","Коли клієнт пише «дякую» 🥹"][ne.mk],4.5)}]}),at({box:[106,113,-161,-143,17,20],name:"Клавіатура",e:["понатискати",()=>{Me.type(),l("фівапролджє… надіслано 😅")}]}),at({box:[106,114,-178,-170,17,25],when:()=>Je.mug.visible,name:"Какао",e:["понюхати",()=>{Me.pop(),Wt.add("❤️",He(110,-174,26),{size:4}),l("Какао Ешлін. Ще тепле ☕")}]}),at({box:[109,115,-138,-131,17,29],name:"Льодяник",e:()=>[ne.cane>=4?"взяти новий":"відкусити",()=>{ne.cane>=4?(ne.cane=0,Me.chime()):(ne.cane++,Me.crunch()),an("cane","c"+ne.cane),l(ne.cane===0?"Новий льодяник! 🍭":ne.cane===4?"Лишилась тільки паличка 🥲":"Хрум! 🍬")}]}),at({box:[110,126,-178,-168,0,16],name:"Комп’ютер",e:["змінити підсвітку",()=>{mr("rgb",3),ne.rgb?Me.click():(Me.ghu(),rn(.6,()=>{Me.bark(),ct("gsd","Гав! Що це гуде?! 🐕")}))}]}),at({box:[108,124,-216,-204,0,12],name:"Ролики",e:["крутнути",()=>{ne.skate=de+1.2,Me.scratch(),i("skate",116,-210,16)("Вжжж! Покатаємось пізніше 🛼")}]}),at({box:[-133,-127,-131,-97,0,58],name:"Двері",reach:100,when:()=>!tt.on,e:["хто там?",()=>{tt.on=de,tt.kind=((tt.kind??1)+1)%2,tt.said=0,Me.knock(),i("door",-124,-114,50)("Тук-тук! 🚪",1.2)}]}),at({box:[-17,17,-287,-282,0,58],name:"Вихід",e:["вийти на вулицю",Lv]});for(let f of[[-128,128,-6,0],[-128,128,-285,-279],[-130,-124,-282,-3],[124,130,-282,-3]])at({box:[...f,80,88],name:"Гірлянда",reach:150,e:["перемкнути режим",()=>{mr("fairy",5),ne.fairy===4?Me.scratch():Me.chime(),ne.fairy===4&&ct("fairy","Ой, перегоріла! ⚡",()=>He(ae.x-Math.sin(ae.yaw)*60,ae.y+Math.cos(ae.yaw)*60,70))}]});let c=(f,g,x,_=0)=>()=>{let p=f.root.position;return[p.x-g,p.x+g,p.y-g,p.y+g,p.z-_,p.z+x]},h={Ashlyn:["хай покрутиться на кріслі",f=>{f.spin=1.4,Me.swoosh(),ct("Ashlyn","Віііі! 🌀"),rn(1.8,()=>{f.eng=0,f.drinkT=de+2.3,Je.mug.visible=!1,f.hold("cup"),rn(2.3,()=>ct("Ashlyn","Какао охололо 😤"))})}],Teresa:["допомогти ловити цуценя",f=>{Me.bark(1.5),f.s==="chase"?(f.eng=0,Ce.pup.happy=de+5,f.t=99,ct("Teresa","Ура, втекло на лежанку! Дякую 🧡")):ct("Teresa","Фух, тепер можна й кота погладити 😸")}],Ave:["що читаєш?",f=>{f.eng=de+4,Me.click(),ct("Ave","📖 "+gr("bk",_v))}],Lisa:["спитати, куди летить",f=>{f.eng=de+4;let g=gr("trip",[["🌴","На море! Там +28 🌴"],["🏔️","У Карпати, на лижі! 🏔️"],["📷","У Париж, фотографувати пуделів 📷"],["☀️","Туди, де є сонце ☀️"]]);ct("Lisa",g[1]),Wt.add(g[0],f.headPos().add(He(0,0,14)),{size:9,v:He(0,0,4),life:2.4})}],Daimon:["помедитувати разом",f=>{f.eng=0,f.om=de+3.4,Me.om(),ct("Daimon","Оммм… 🎶");for(let g=0;g<6;g++)rn(g*.3,()=>Wt.add("♪",He(36+g*5,-180,24),{size:4,color:"#bfe4ff",v:He(0,0,9),life:2}))}]};for(let f of ys){let g=Ce[f];at({who:g,box:c(g,7,["Ashlyn","Ave"].includes(f)||f==="Daimon"?27:33,6),name:g.nick,e:["поговорити",()=>xv(g)],f:()=>f==="Teresa"&&g.s!=="chase"?["спитати про кота",()=>{g.eng=de+3,ct("Teresa","Він приходить, щойно я сідаю. Щоразу! 😸")}]:[h[f][0],()=>h[f][1](g)]})}let d=(f,g,x,_,p,b)=>at({who:Ce[f],box:c(Ce[f],g,x),name:_,e:p,f:b}),u=(f,g=4)=>{for(let x=0;x<g;x++)rn(x*.22,()=>Wt.add("❤️",Ce[f].headPos().add(He((Math.random()-.5)*8,0,7)),{size:3.6,v:He(0,0,9)}));Ce[f].happy=de+3.5};d("gsd",11,29,"Вівчарка",["дай лапу!",()=>{dn.ph||(Ce.gsd.trickS="paw",Ce.gsd.trick=de+2.4,Me.bark(),u("gsd",2),ct("gsd","Лапу! 🐾"))}],["почухати пузико",()=>{dn.ph||(Ce.gsd.trickS="belly",Ce.gsd.trick=de+3.6,u("gsd",6),ct("gsd","Гав! Ще-ще-ще! 🐕"),rn(.6,()=>ct("Ashlyn","Хто тут хороший пес? 🥰")))}]),d("pup",8,14,"Цуценя",["погладити",()=>{u("pup"),Ce.pup.hop=1,Me.bark(1.6),ct("pup","Тяв! 🧦")}]),d("cat",9,13,"Котик",["погладити",()=>{u("cat"),Ce.cat.wake=de+6,Me.purr(),ct("cat",Ce.cat.on==="sofa"?"Мур-р-р… ще! 🧡":"Мур-р-р 🧡")}],["розбудити",()=>{Ce.cat.wake=de+6,Me.meow(),ct("cat","Мяу?! 🐾")}])}var tt={on:0,k:0};function Tv(i){let e=tt.on?de-tt.on:-1,t=e>.8&&e<6.4;if(tt.k=zt(tt.k+(t?2.2:-1.8)*i,0,1),Je.door.rotation.z=Kl(tt.k)*1.75,tt.snow.visible=tt.kind===0&&tt.k>.01,tt.cour.root.visible=tt.kind===1&&tt.k>.01,tt.cour.root.visible&&tt.cour.update(i,de),tt.snow.rotation.y=Math.sin(de*5)*.06,e>.8&&e<.8+i*2&&Me.creak(),e>1.5&&!tt.said){tt.said=1,Me.hello(),ct("vis",tt.kind?"Піца для Dog Experts! 🍕":"Ху-ху! З Новим роком! ⛄",()=>He(-146,-114,40),3.4);for(let n of ys)Ce[n].wave(2.2),Ce[n].lookAt=[He(-146,-114,28),de+4]}e>7.4&&(tt.on=0)}var Cn,sp=[],Ql=[],ec,qi,Sa,Wh=0;async function wv(){Object.assign(Je,await Tf(window.ROOMFPS)),delete window.ROOMFPS;let i=new Ft;dt.add(i);for(let h in Je)i.add(Je[h]),Je[h].geometry.computeBoundingSphere();an("case","open"),an("clothes","x"),an("plant","g0"),an("cane","c0"),an("monitor","on");for(let h=0;h<4;h++)an("gift"+h,"shut");for(let h=0;h<5;h++)an("hc"+h,"plain");for(let h=0;h<7;h++)Je["cloth"+h].visible=!1;Qn("door",-131.4,-97,0),Qn("fdoor",-17,-286.4,0),Qn("curtain",-116,0,0),Qn("curtainR",-36,0,0),Qn("chair",95,-150.35,0).position.x=98,Qn("pouf",14,-171.8,0),Qn("bone",84,-191,2.4),Qn("pic0",130,-73,69),Qn("pic1",130,-110,64),Qn("skates",116,-210,0);for(let h=0;h<5;h++){let d=Je["sock"+h].geometry.boundingSphere.center;Qn("sock"+h,d.x,d.y,d.z+4)}let e=(h,d,u,f)=>{let g=Je[h].geometry.attributes.l0;for(let x=0;x<g.count;x++){let _=g.array,p=x*4;_[p]=Math.max(_[p],d),_[p+1]=Math.max(_[p+1],u),_[p+2]=Math.max(_[p+2],f)}};e("bone",125,112,100),e("niche",112,90,66),e("door",74,66,66),e("fdoor",60,54,56),dt.add(Tn(h=>{let d=Ve("#4a2f22",.6,{kind:"wood",scale:9});h.box(-136,-128.5,-132,-96,-4,.55,d,.3),h.box(-18,18,-292,-283.6,-4,.55,d,.3)})),Cn=Of(),Cn.set(0),dt.add(Cn.g,zf());let t=new Qr,n=async h=>{let d=await t.loadAsync(h);return d.colorSpace=Ht,d.anisotropy=4,d},s=await n(Vf);Ql=await Promise.all([Wf,Xf,qf,Yf].map(n)),[[s,"pic0",26,31,-73,53.5],[Ql[0],"pic1",20,24,-110,52]].forEach(([h,d,u,f,g,x],_)=>{let p=sp[_]=new Zt({map:h,color:"#c9bccb"}),b=new lt(new On(u+1,f+1),p);b.rotation.set(Dt/2,-Dt/2,0,"ZXY"),b.rotation.set(0,0,0),b.quaternion.setFromRotationMatrix(new Ye().makeBasis(He(0,-1,0),He(0,0,1),He(-1,0,0))),b.position.set(-1.1,0,x-Je[d].position.z),Je[d].add(b)}),ec=gs(256,148,()=>{});let r=new lt(new On(24.4,14.2),new Zt({map:ec}));r.quaternion.setFromRotationMatrix(new Ye().makeBasis(He(Math.sin(.12),-Math.cos(.12),0),He(0,0,1),He(-Math.cos(.12),-Math.sin(.12),0))),r.position.set(119.6,-152.05,30.1),dt.add(r),qi=new lt(new Di(.5,1.1,12),new Zt),qi.position.set(110.6,-175.6,8),qi.g=wi("#fff",12,.3),qi.g.position.set(109,-175.6,8),dt.add(qi,qi.g),Sa=wi("#ff7a2a",7,0),Sa.position.set(101,-83,30.5),dt.add(Sa);let a=new lt(new as(2.1,14,10),new Zt({color:"#fff0cc"}));a.position.set(-85.7,-158,59.4),a.g=wi("#ffc27a",26,.4),a.g.position.copy(a.position),dt.add(a,a.g),Rn.bulb=a;let o=wi("#ffe07a",17,.5);o.position.set(66,-40,67.5),dt.add(o);let l=wi("#ffbe72",30,.55);l.position.set(32,-298,43),dt.add(l);for(let h of ys){let d=Ce[h]=new Hi(h);dt.add(d.root),d.sh=Hh(h==="Daimon"?13:9)}Ce.Ashlyn.place(98,-150.3,11,Dt/2).setPose("type","sit"),Ce.Ave.place(-77.3,-157.6,14.9,.3).setPose("read","sit"),Ce.Lisa.place(-51,-168,0,Dt/2).setPose("pack","low"),Ce.Daimon.place(48,-180,1.9,0).setPose("rest","lotus"),Object.assign(Ce.Teresa.place(50,-114,1.6,0),{s:"chase",t:0,ang:0}),Ce.Daimon.aura=wi("#8fcaff",32,.2),Ce.Daimon.aura.position.set(48,-180,16),dt.add(Ce.Daimon.aura),Ce.gsd=Pf().place(79,-150,0,0),Ce.gsd.home=!0,Ce.pup=If().place(60,-114,1.6,0),Ce.cat=Lf().place(-59,-8,32.4,-.35),Ce.cat.on="sill";for(let h of["gsd","pup","cat"])dt.add(Ce[h].root),Ce[h].sh=Hh(h==="gsd"?13:8);tt.snow=Df(),tt.snow.position.set(-150,-114,-2),tt.snow.rotation.set(0,0,Dt/2,"ZXY"),tt.snow.visible=!1,tt.cour=new Hi("Courier").place(-147,-114,-1,Dt/2),tt.cour.setPose("give"),tt.cour.hold("pizza"),tt.cour.root.visible=!1,dt.add(tt.snow,tt.cour.root),Vi(-81,21,-50,-6),Vi(-130,-119,-60,0),Vi(48,79,-69,-57),wn(66,-36,17),Vi(25,47,-26,0),wn(-97,-71,6),wn(-107,-158,5),wn(-79,-152,18),Vi(104,130,-184,-110),wn(98,-150,7),Vi(-41,-15,-175,-159),wn(14,-171.8,9),wn(101,-83,6),Vi(72,96,-198,-181),wn(48,-180,11),wn(116,-210,5),wn(-60,-181,6);for(let[h,d]of[[84,-56],[118,-58],[76,-82],[118,-104],[92,-108]])wn(h,d,8);for(let h of["Lisa","Teresa","gsd","pup"]){let d=wn(0,0,h==="gsd"?9:6);$f.push(()=>{let u=Ce[h].root.position;d.x=u.x,d.y=u.y,d.off=h==="Teresa"&&Ce[h].s==="sit"})}Sv(),kh({scene:dt,room:i,N:Je,P:Ce,hit:at,solidBox:Vi,solidDisc:wn,say:ct,sfx:Me,FX:Wt,shadow:Hh,after:rn,V:He}),rp(1);let c=new ur(Zi);dt.updateMatrixWorld(!0),dt.environment=c.fromScene(dt,.01,1,2600,{position:He(0,-150,40)}).texture,dt.environmentIntensity=.8;for(let h in Je)Je[h].material.needsUpdate=!0;xs.last=performance.now(),Rt="porch",nc(.016),Zi.compile(dt,Kt),At("go").disabled=!1,At("go").textContent="Зайти в будиночок"}var Jl=new Le;function rp(i){let e=ne.on,t=1;e.lamp+=(ne.lamp-e.lamp)*i,e.room+=(ne.room-e.room)*i;let n=.1+.9*e.room,s=ne.tree===3?.6+.4*Math.sin(de*9):1,r=ne.fairy===4?.35:1;if(Ti.base.value.setRGB(n,n*Xt(1,1.02,1-e.room),n*Xt(1.5,1,e.room)),Ti.lamp.value.set("#ffc27a").multiplyScalar(e.lamp*1.15),Ti.tree.value.set("#ffc676").multiplyScalar((1.15+.1*Math.sin(de*3))*s*r*(1+.5*(1-e.room))),Cn){let a=Cn.blink>de&&Math.floor(de*18)%2?.2:1,o=a*(.92+.08*Math.sin(de*3));Ti.neon.value.set(Wl[ne.neon][1]).multiplyScalar(1.5*o),Cn.hal[0].material.opacity=.34*o,Cn.hal[1].material.opacity=.5*o,Cn.toes.forEach((l,c)=>{l.position.z=[3.2,9.4,9.4,3.2][c]+(Cn.wave>de?Math.sin(de*14+c)*2*(Cn.wave-de)/1.6:0)})}Rn.hemi.intensity=Xt(.5,2.3,e.room),Rn.key.intensity=Xt(.12,1.7,e.room),Rn.rim.intensity=.8,Rn.lamp.intensity=e.lamp*190,Rn.bulb&&(Rn.bulb.g.material.opacity=.42*e.lamp,Rn.bulb.material.color.set("#6a5a4a").lerp(Jl.set("#fff0cc"),e.lamp)),dt.environmentIntensity=.8*(.3+.7*e.room)}var Jf=-1;function Ev(){let i=ne.meme>de,e=i?"m"+ne.mk:Math.floor(de*1.4);if(e===Jf)return;Jf=e;let t=ec.userData.c,n=t.getContext("2d");if(i){let s=Ql[ne.mk].image;n.fillStyle="#cfe6ff",n.fillRect(0,0,256,148),n.drawImage(s,0,s.height*.12,s.width,s.width*148/256,0,0,256,148),n.font='46px "Apple Color Emoji","Noto Color Emoji",sans-serif',n.fillText(["😎","😴","🎧","🥹"][ne.mk],190,56)}else{n.fillStyle="#2b2d42",n.fillRect(0,0,256,148),n.fillStyle="#1f2033",n.fillRect(0,0,58,148),["#ff8cc4","#7bdff2","#ffd166","#9ad14f"].forEach((r,a)=>{n.fillStyle=r,n.beginPath(),n.arc(16,20+a*28,8,0,7),n.fill(),n.fillStyle="#4a4d6e",n.fillRect(29,17+a*28,22,5)});let s=ne.typing?e:0;for(let r=0;r<5;r++){let a=r+s,o=a%3===0,l=60+a*37%90;n.fillStyle=o?"#5b7bff":"#454868",n.beginPath(),n.roundRect(o?244-l:70,10+r*27,l,20,7),n.fill(),n.fillStyle="#ffffffb0",n.fillRect((o?244-l:70)+8,18+r*27,l-16,4)}}ec.needsUpdate=!0}var vs=null,wa=!1,Yi=!1,Yh={x:0,y:0},Kf=new ra;function Av(i,e,t){let n=0,s=1e9;for(let[r,a]of[["x",0],["y",2],["z",4]]){let o=(t[a]-i[r])/(e[r]||1e-9),l=(t[a+1]-i[r])/(e[r]||1e-9);n=Math.max(n,Math.min(o,l)),s=Math.min(s,Math.max(o,l))}return n<=s?n:-1}var tc=i=>typeof i=="function"?i():i;function Rv(){Kf.setFromCamera(Yi&&!Ms?Yh:{x:0,y:0},Kt);let{origin:i,direction:e}=Kf.ray,t=null,n=1e9;for(let s of $h)if(!(s.when&&!s.when()))for(let r of[tc(s.box),...s.also||[]]){let a=s.who?1:.8,o=[r[0]-a,r[1]+a,r[2]-a,r[3]+a,r[4]-a,r[5]+a],l=Av(i,e,o);if(l>=0&&l<(s.reach||85)){let c=l-(s.who?6:(r[1]-r[0])*(r[5]-r[4])<160?5:0);c<n&&(n=c,t=s)}}return t}var Zh="";function Cv(){let i=null;Rt==="play"&&(ae.seat?i=vs||{name:"",sit:1}:i=vs);let e=i&&!i.sit?tc(i.e):null,t=i&&!i.sit?tc(i.f):null,n=i?i.name+"|"+(e&&e[0])+"|"+(t&&t[0])+!!ae.seat:"";if(n===Zh)return;Zh=n;let s=At("hint");if(s.classList.toggle("hide",!i),At("dot").classList.toggle("on",!!vs),At("tf").classList.toggle("hide",!t),!i)return;s.textContent="";let r=(a,o)=>{let l=document.createElement("span"),c=document.createElement("kbd");c.textContent=a,l.append(c,o),s.append(l)};if(i.name){let a=document.createElement("b");a.textContent=i.name,s.append(a)}e&&r(Ms?"🐾":"E",e[0]),t&&r("F",t[0]),ae.seat&&(i.sit||!t)&&r(Ms?"↑":"W","встати")}function Mr(i){if(Rt!=="play"||!vs)return;let e=tc(vs[i]);e&&e[1](),Zh="?"}var An={t:0};function Pv(){Rt==="porch"&&(zh(),Ea(),Rt="enter",An.t=0,An.y0=ae.yaw,An.p0=ae.pitch,An.k=0,At("start").classList.add("hide"),Me.knock())}function Iv(i){let e=An.t+=i,t=zt((e-.7)/.9,0,1)*(1-zt((e-3.7)/.7,0,1));Je.fdoor.rotation.z=Kl(t)*1.8,e>.7&&!An.k&&(An.k=1,Me.creak());let n=Kl(zt((e-1.1)/2.4,0,1));if(ae.x=0,ae.y=Xt(-372,-263,n),ae.z=jf+Math.abs(Math.sin(n*9))*.8,ae.yaw=Xt(An.y0,0,zt(e/1,0,1)),ae.pitch=Xt(An.p0,-.07,zt(e/1.4,0,1)),e>2.6&&An.k===1){An.k=2,Rt="enter";for(let s of ys)Ce[s].lookAt=[null,de+5]}e>3.7&&An.k===2&&(An.k=3,Me.thud(),Rt="play",document.body.classList.add("play"),ys.forEach((s,r)=>rn(.2+r*.25,()=>Ce[s].wave(1.8))),Ce.Ashlyn.eng=de+4,ct("Ashlyn","О, привіт! Заходь, заходь! 👋",null,3.6),rn(1.2,()=>{ct("Daimon","Йо! 👋",null,2.4),Me.bark(),Ce.gsd.happy=de+4,Ce.gsd.hop=1}),rn(2.4,()=>ct("Teresa","Обережно, тут погоня! 🧦",null,2.8)))}function Lv(){At("fade").classList.add("on"),Rt="fade",ql(),document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>{Rt="porch",ae.seat=null,Object.assign(ae,{x:0,y:-372,z:37,yaw:0,pitch:0,vx:0,vy:0}),document.body.classList.remove("play"),At("ttl").textContent="До зустрічі!",At("sub").textContent="Усі вже махають тобі у вікно. Можна зайти ще раз.",At("start").classList.remove("hide"),At("fade").classList.remove("on")},480)}var Ms=matchMedia("(pointer:coarse)").matches,ap=()=>{Ms=!0,Yi=!0,document.body.classList.add("touch")};Ms&&ap();function Ea(){if(!(Ms||Yi))try{let i=yr.requestPointerLock();i&&i.catch&&i.catch(e=>{e.name!=="AbortError"&&!wa&&!Ea.ok&&(Yi=!0)})}catch{Yi=!0}}document.addEventListener("pointerlockchange",()=>{wa=document.pointerLockElement===yr,wa&&(Ea.ok=!0,Yi=!1)});document.addEventListener("pointerlockerror",()=>{Ea.ok||(Yi=!0)});var Jh=(i,e,t=.0023)=>{vr=null,ae.yaw-=i*t,ae.pitch=zt(ae.pitch-e*t,-1.3,1.3)};document.addEventListener("mousemove",i=>{Yh.x=i.clientX/innerWidth*2-1,Yh.y=1-i.clientY/innerHeight*2,wa&&Rt==="play"&&Jh(zt(i.movementX,-200,200),zt(i.movementY,-200,200))});var kn=null,Qh={};yr.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"){Ms||ap(),Qh[i.pointerId]={x:i.clientX,y:i.clientY},yr.setPointerCapture(i.pointerId);return}if(Rt==="play"){if(wa){Mr(i.button===2?"f":"e");return}if(!Yi){Ea();return}kn={x:i.clientX,y:i.clientY,m:0,b:i.button}}});addEventListener("pointermove",i=>{let e=Qh[i.pointerId];if(e){Rt==="play"&&Jh(i.clientX-e.x,i.clientY-e.y,.0052),e.x=i.clientX,e.y=i.clientY;return}if(kn){let t=i.clientX-kn.x,n=i.clientY-kn.y;kn.m+=Math.abs(t)+Math.abs(n),kn.x=i.clientX,kn.y=i.clientY,kn.m>4&&Jh(-t,-n,.0034)}});var op=i=>{delete Qh[i.pointerId],kn&&(kn.m<=4&&Mr(kn.b===2?"f":"e"),kn=null)};addEventListener("pointerup",op);addEventListener("pointercancel",op);yr.addEventListener("contextmenu",i=>i.preventDefault());{let i=At("stick"),e=i.firstElementChild,t=null,n=r=>{if(r.pointerId!==t)return;let a=i.getBoundingClientRect(),o=(r.clientX-a.left-60)/45,l=(r.clientY-a.top-60)/45,c=Math.hypot(o,l);c>1&&(o/=c,l/=c),xr.x=o,xr.y=l,e.style.transform=`translate(${o*35}px,${l*35}px)`};i.addEventListener("pointerdown",r=>{t=r.pointerId,i.setPointerCapture(t),n(r)}),i.addEventListener("pointermove",n);let s=()=>{t=null,xr.x=xr.y=0,e.style.transform=""};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),At("te").addEventListener("click",()=>Mr("e")),At("tf").addEventListener("click",()=>Mr("f"))}var lp=()=>{zh(),At("snd").textContent=kf()?"🔊":"🔇"};At("snd").addEventListener("click",i=>{lp(),i.currentTarget.blur()});At("go").addEventListener("click",i=>{i.currentTarget.blur(),Pv()});addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||(/^(Arrow|Space)/.test(i.code)&&Rt==="play"&&i.preventDefault(),gn[i.code]=!0,!i.repeat&&(i.code==="KeyE"&&Mr("e"),i.code==="KeyF"&&Mr("f"),i.code==="KeyM"&&lp(),i.code==="Space"&&ae.seat&&ep()))});addEventListener("keyup",i=>{gn[i.code]=!1});addEventListener("blur",()=>{for(let i in gn)gn[i]=!1});function nc(i){de+=i,np=i*60;for(let n=Zl.length-1;n>=0;n--)de>=Zl[n][0]&&Zl.splice(n,1)[0][1]();vr!=null&&(ae.yaw+=(vr-ae.yaw)*(1-Math.exp(-i*5)),Math.abs(vr-ae.yaw)<.01&&(vr=null)),Rt==="enter"?Iv(i):Rt==="play"&&(Je.fdoor.rotation.z>0&&(Je.fdoor.rotation.z=Math.max(0,Je.fdoor.rotation.z-i*2.6)),$f.forEach(n=>n()),dv(i)),Kt.position.set(ae.x,ae.y,ae.z),Rt==="porch"?(Kt.position.x=Math.sin(de*.25)*5,Kt.rotation.set(Dt/2+.02,0,Math.sin(de*.25)*.012)):Kt.rotation.set(Dt/2+ae.pitch,0,ae.yaw),Kt.updateMatrixWorld(),Yl.copy(Kt.position);let e=Rt!=="porch";for(let n of ys){let s=Ce[n];vv[n](s,i),de<tp.until&&!["Ave"].includes(n)&&(s.setPose("party"),s.eyes="open",s.speed=0,n!=="Daimon"&&s.hold(null));let r=s.lookAt&&de<s.lookAt[1]?s.lookAt[0]||Yl:null;s.look=r||(e&&(_r(s)||Ji(s)<58&&!(n==="Daimon"&&s.eyes==="closed")&&!(n==="Ave"&&s.eyes==="closed")&&s.speed<1)?Yl:null),s.update(i,de);let a=s.root.position;s.sh.position.set(a.x,a.y-(s.legs==="sit"?4:0),n==="Ave"||n==="Teresa"&&s.s==="sit"?14.6:n==="Ashlyn"?.2:n==="Daimon"?1.2:jl(a.x,a.y)+.3)}yv(Ce.cat,i),Mv(Ce.gsd,i);for(let n of["gsd","pup","cat"]){let s=Ce[n];s.look=e&&Ji(s)<75?Yl:null,s.update(i,de);let r=s.root.position;s.sh.position.set(r.x,r.y,n==="cat"?r.z-.2:n==="pup"&&s.state==="sit"&&r.x>70?2.8:jl(r.x,r.y)+.3),s.sh.visible=!s.jump}Tv(i),Wt.update(i),rp(1-Math.exp(-i*9)),Ev(),ne.curtK+=(ne.curt-ne.curtK)*(1-Math.exp(-i*4)),Je.curtain.scale.x=Je.curtainR.scale.x=1+ne.curtK*1.3+Math.sin(de*1.1)*.008,ne.secK+=(ne.secret-ne.secK)*(1-Math.exp(-i*3.2)),Je.bookcase.position.y=-34*ne.secK;for(let n=0;n<5;n++){let s=Je["sock"+n],r=s.userData.w-de;s.position.y=s.userData.home.y-34*ne.secK,s.rotation.y=Math.sin(de*1.3+n)*.04+(r>0?Math.sin(r*13)*r*.3:0)}for(let n=0;n<2;n++)ne.tk[n]+=(ne.tilt[n]-ne.tk[n])*(1-Math.exp(-i*7)),Je["pic"+n].rotation.x=ne.tk[n]*-.16;let t=ne.pouf?de-ne.pouf:9;if(Je.pouf.scale.set(1,1,1).multiplyScalar(1),t<1.4){let n=Math.sin(t*14)*.16*(1-t/1.4);Je.pouf.scale.set(1+n,1+n,1-n)}Je.skates.rotation.z=ne.skate>de?Math.sin(de*26)*.2:0;{let n=ne.rgb===0?Jl.setHSL(de*.15%1,.95,.6):ne.rgb===1?Jl.set("#ff5a5a"):Jl.set("#7bdff2");qi.material.color.copy(n),qi.g.material.color.copy(n)}Sa.material.opacity=Xt(Sa.material.opacity,ne.hook?.75+.15*Math.sin(de*5):0,.08),Wh-=i,Wh<0&&(Wh=.32,Je.mug.visible&&Wt.add("puff",He(110,-174,24),{size:2.6,a:.2,v:He(.6,0,5),life:1.9,grow:1.6,sway:2}),ne.hook&&Wt.add("puff",He(101,-83,33),{size:4,a:.3,v:He(0,0,9),life:3,grow:3,sway:4}),st.music&&Math.random()<.6&&Wt.add("♪",He(36,-18,24),{size:4,color:Xh(["#ffd1e6","#ffe2a8","#c9e8ff"]),v:He(3,-2,9),life:2.4,sway:6}),ne.fairy===4&&Math.random()<.3&&Wt.add("✨",He(ae.x+(Math.random()-.5)*120,-6,80),{size:2,g:40,v:He(0,0,0),life:.8})),Ta.u.t.value=Xi.sky.t.value=Xi.snow.t.value=de,Ta.u.mode.value.set(ne.fairy,ne.tree,0),Xi.snow.w.value+=((ne.weather===1?1:0)-Xi.snow.w.value)*.03,Xi.sky.au.value+=((ne.weather===2?1:0)-Xi.sky.au.value)*.03,vs=Rt==="play"?Rv():null,Cv(),hv()}var Ma=0;function xs(i){if(requestAnimationFrame(xs),Rt==="load"||xs.stop)return;let e=(i-xs.last)/1e3;xs.last=i;let t=zt(e,0,.05);document.hidden||(nc(t),Zi.render(dt,Kt),Ma=e<.25?Ma*.97+e*.03:Ma,Ma>.026&&de>4&&ba>.8&&(ba=Math.max(.8,ba-.25),Ma=.016,Kh()))}window.DX={st:ne,me:ae,P:Ce,N:Je,scene:dt,cam:Kt,R:Zi,hits:$h,vis:tt,frame:xs,step:nc,get mode(){return Rt},get aim(){return vs},get T(){return de},shot(i=1,e=.033){for(let t=0;t<i;t++)nc(e);Zi.render(dt,Kt)}};wv().then(()=>{requestAnimationFrame(xs)}).catch(i=>{console.error(i),At("go").textContent="Не вдалося відкрити кімнату",At("sub").textContent="Спробуй оновити сторінку або відкрити її в новішому Chrome чи Safari."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
