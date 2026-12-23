/*! Third-party notices in /swing-licenses.txt */
var Ec=0,cl=1,Tc=2;var hl=1,Ac=2,In=3,Hn=0,Ye=1,Pn=2,Zn=0,bi=1,ul=2,fl=3,dl=4,Cc=5,ai=100,Rc=101,Ic=102,Pc=103,Lc=104,Dc=200,zc=201,Uc=202,Nc=203,$r=204,Kr=205,Fc=206,Oc=207,Bc=208,kc=209,Vc=210,Hc=211,Gc=212,Wc=213,Xc=214,Ma=0,Sa=1,ba=2,wi=3,wa=4,Ea=5,Ta=6,Aa=7,Ca=0,qc=1,Yc=2,Jn=0,Zc=1,Jc=2,$c=3,Kc=4,Qc=5,jc=6,th=7;var pl=300,Ai=301,Ci=302,Ra=303,Ia=304,ir=306,Qr=1e3,ri=1001,jr=1002,Ke=1003,eh=1004;var sr=1005;var Mn=1006,Pa=1007;var ui=1008;var Sn=1009,ml=1010,gl=1011,ss=1012,La=1013,fi=1014,bn=1015,rs=1016,Da=1017,za=1018,as=1020,xl=35902,yl=35899,_l=1021,vl=1022,hn=1023,Qi=1026,os=1027,Ua=1028,Na=1029,Ml=1030,Fa=1031;var Oa=1033,rr=33776,ar=33777,or=33778,lr=33779,Ba=35840,ka=35841,Va=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ja=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,ao=36492,oo=36494,lo=36495,co=36283,ho=36284,uo=36285,fo=36286;var Cs=2300,ta=2301,Jr=2302,el=2400,nl=2401,il=2402;var nh=3200,ih=3201;var po=0,sh=1,$n="",Xe="srgb",Ei="srgb-linear",Rs="linear",pe="srgb";var Si=7680;var sl=519,rh=512,ah=513,oh=514,Sl=515,lh=516,ch=517,hh=518,uh=519,rl=35044,bl=35048;var wl="300 es",vn=2e3,Is=2001;var Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ic=1234567,Ts=Math.PI/180,ji=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function El(i,t){return(i%t+t)%t}function yu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _u(i,t,e){return i!==t?(e-i)/(t-i):0}function As(i,t,e){return(1-e)*i+e*t}function vu(i,t,e,n){return As(i,t,1-Math.exp(-e*n))}function Mu(i,t=1){return t-Math.abs(El(i,t*2)-t)}function Su(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eu(i,t){return i+Math.random()*(t-i)}function Tu(i){return i*(.5-Math.random())}function Au(i){i!==void 0&&(ic=i);let t=ic+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(i){return i*Ts}function Ru(i){return i*ji}function Iu(i){return(i&i-1)===0&&i!==0}function Pu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Du(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),u=o((t+n)/2),p=r((t-n)/2),m=o((t-n)/2),g=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*p,l*m,a*h);break;case"YZY":i.set(l*m,a*u,l*p,a*h);break;case"ZXZ":i.set(l*p,l*m,a*u,a*h);break;case"XZX":i.set(a*u,l*x,l*g,a*h);break;case"YXY":i.set(l*g,a*u,l*x,a*h);break;case"ZYZ":i.set(l*x,l*g,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve={DEG2RAD:Ts,RAD2DEG:ji,generateUUID:ls,clamp:le,euclideanModulo:El,mapLinear:yu,inverseLerp:_u,lerp:As,damp:vu,pingpong:Mu,smoothstep:Su,smootherstep:bu,randInt:wu,randFloat:Eu,randFloatSpread:Tu,seededRandom:Au,degToRad:Cu,radToDeg:Ru,isPowerOfTwo:Iu,ceilPowerOfTwo:Pu,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Du,normalize:We,denormalize:$i},oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],u=n[s+2],p=n[s+3],m=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=m,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(p!==_||l!==m||h!==g||u!==x){let c=1-a,f=l*m+h*g+u*x+p*_,M=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let C=Math.sqrt(b),T=Math.atan2(C,f*M);c=Math.sin(c*T)/C,a=Math.sin(a*T)/C}let y=a*M;if(l=l*c+m*y,h=h*c+g*y,u=u*c+x*y,p=p*c+_*y,c===1-a){let C=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=C,h*=C,u*=C,p*=C}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o],m=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+u*p+l*g-h*m,t[e+1]=l*x+u*m+h*p-a*g,t[e+2]=h*x+u*g+a*m-l*p,t[e+3]=u*x-a*p-l*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),p=a(r/2),m=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=m*u*p+h*g*x,this._y=h*g*p-m*u*x,this._z=h*u*x+m*g*p,this._w=h*u*p-m*g*x;break;case"YXZ":this._x=m*u*p+h*g*x,this._y=h*g*p-m*u*x,this._z=h*u*x-m*g*p,this._w=h*u*p+m*g*x;break;case"ZXY":this._x=m*u*p-h*g*x,this._y=h*g*p+m*u*x,this._z=h*u*x+m*g*p,this._w=h*u*p-m*g*x;break;case"ZYX":this._x=m*u*p-h*g*x,this._y=h*g*p+m*u*x,this._z=h*u*x-m*g*p,this._w=h*u*p+m*g*x;break;case"YZX":this._x=m*u*p+h*g*x,this._y=h*g*p+m*u*x,this._z=h*u*x-m*g*p,this._w=h*u*p-m*g*x;break;case"XZY":this._x=m*u*p-h*g*x,this._y=h*g*p-m*u*x,this._z=h*u*x+m*g*p,this._w=h*u*p+m*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],p=e[10],m=n+a+p;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-n*h,this._z=r*u+o*h+n*l-s*a,this._w=o*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),p=Math.sin((1-e)*u)/h,m=Math.sin(e*u)/h;return this._w=o*p+this._w*m,this._x=n*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*h+o*p-a*u,this.y=n+l*u+a*h-r*p,this.z=s+l*p+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new $,sc=new Wn,se=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],u=n[4],p=n[7],m=n[2],g=n[5],x=n[8],_=s[0],c=s[3],f=s[6],M=s[1],b=s[4],y=s[7],C=s[2],T=s[5],D=s[8];return r[0]=o*_+a*M+l*C,r[3]=o*c+a*b+l*T,r[6]=o*f+a*y+l*D,r[1]=h*_+u*M+p*C,r[4]=h*c+u*b+p*T,r[7]=h*f+u*y+p*D,r[2]=m*_+g*M+x*C,r[5]=m*c+g*b+x*T,r[8]=m*f+g*y+x*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=u*o-a*h,m=a*l-u*r,g=h*r-o*l,x=e*p+n*m+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=p*_,t[1]=(s*h-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(n*l-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new se;function Tl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){let i=Ps("canvas");return i.style.display="block",i}var rc={};function ts(i){i in rc||(rc[i]=!0,console.warn(i))}function dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ac=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:t,whitePoint:n,transfer:Rs,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var he=zu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Ps("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uu=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nu=0,No=new $,qe=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=Mn,o=ui,a=hn,l=Sn,h=i.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ls(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=pl;qe.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],m=l[1],g=l[5],x=l[9],_=l[2],c=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(p-_)<.01&&Math.abs(x-c)<.01){if(Math.abs(u+m)<.1&&Math.abs(p+_)<.1&&Math.abs(x+c)<.1&&Math.abs(h+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(g+1)/2,C=(f+1)/2,T=(u+m)/4,D=(p+_)/4,H=(x+c)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=D/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=H/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=D/r,s=H/r),this.set(n,s,r,e),this}let M=Math.sqrt((c-x)*(c-x)+(p-_)*(p-_)+(m-u)*(m-u));return Math.abs(M)<.001&&(M=1),this.x=(c-x)/M,this.y=(p-_)/M,this.z=(m-u)/M,this.w=Math.acos((h+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new es(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Pr.subVectors(this.max,vs),Oi.subVectors(t.a,vs),Bi.subVectors(t.b,vs),ki.subVectors(t.c,vs),Qn.subVectors(Bi,Oi),jn.subVectors(ki,Bi),yi.subVectors(Oi,ki);let e=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-yi.y,yi.x,0];return!Fo(e,Oi,Bi,ki,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Oi,Bi,ki,Pr))?!1:(Lr.crossVectors(Qn,jn),e=[Lr.x,Lr.y,Lr.z],Fo(e,Oi,Bi,ki,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new $,new $,new $,new $,new $,new $,new $,new $],xn=new $,Ir=new Cn,Oi=new $,Bi=new $,ki=new $,Qn=new $,jn=new $,yi=new $,vs=new $,Pr=new $,Lr=new $,_i=new $;function Fo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),h=e.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Fu=new Cn,Ms=new $,Oo=new $,oi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Oo)),this.expandByPoint(Ms.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fn=new $,Bo=new $,Dr=new $,ti=new $,ko=new $,zr=new $,Vo=new $,sa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bo.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(Bo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dr),a=ti.dot(this.direction),l=-ti.dot(Dr),h=ti.lengthSq(),u=Math.abs(1-o*o),p,m,g,x;if(u>0)if(p=o*l-a,m=o*a-l,x=r*u,p>=0)if(m>=-x)if(m<=x){let _=1/u;p*=_,m*=_,g=p*(p+o*m+2*a)+m*(o*p+m+2*l)+h}else m=r,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*l)+h;else m=-r,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*l)+h;else m<=-x?(p=Math.max(0,-(-o*r+a)),m=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+m*(m+2*l)+h):m<=x?(p=0,m=Math.min(Math.max(-r,-l),r),g=m*(m+2*l)+h):(p=Math.max(0,-(o*r+a)),m=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+m*(m+2*l)+h);else m=o>0?-r:r,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bo).addScaledVector(Dr,m),g}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-m.z)*p,l=(t.max.z-m.z)*p):(a=(t.max.z-m.z)*p,l=(t.min.z-m.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){ko.subVectors(e,t),zr.subVectors(n,t),Vo.crossVectors(ko,zr);let o=this.direction.dot(Vo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);let l=a*this.direction.dot(zr.crossVectors(ti,zr));if(l<0)return null;let h=a*this.direction.dot(ko.cross(ti));if(h<0||l+h>o)return null;let u=-a*ti.dot(Vo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,o,a,l,h,u,p,m,g,x,_,c){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,u,p,m,g,x,_,c)}set(t,e,n,s,r,o,a,l,h,u,p,m,g,x,_,c){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=u,f[10]=p,f[14]=m,f[3]=g,f[7]=x,f[11]=_,f[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=o*u,g=o*p,x=a*u,_=a*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=g+x*h,e[5]=m-_*h,e[9]=-a*l,e[2]=_-m*h,e[6]=x+g*h,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,g=l*p,x=h*u,_=h*p;e[0]=m+_*a,e[4]=x*a-g,e[8]=o*h,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=g*a-x,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,g=l*p,x=h*u,_=h*p;e[0]=m-_*a,e[4]=-o*p,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,g=o*p,x=a*u,_=a*p;e[0]=l*u,e[4]=x*h-g,e[8]=m*h+_,e[1]=l*p,e[5]=_*h+m,e[9]=g*h-x,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,g=o*h,x=a*l,_=a*h;e[0]=l*u,e[4]=_-m*p,e[8]=x*p+g,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=g*p+x,e[10]=m-_*p}else if(t.order==="XZY"){let m=o*l,g=o*h,x=a*l,_=a*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=m*p+_,e[5]=o*u,e[9]=g*p-x,e[2]=x*p-g,e[6]=a*u,e[10]=_*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,Bu)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ei.crossVectors(n,tn),ei.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ei.crossVectors(n,tn)),ei.normalize(),Ur.crossVectors(tn,ei),s[0]=ei.x,s[4]=Ur.x,s[8]=tn.x,s[1]=ei.y,s[5]=Ur.y,s[9]=tn.y,s[2]=ei.z,s[6]=Ur.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],u=n[1],p=n[5],m=n[9],g=n[13],x=n[2],_=n[6],c=n[10],f=n[14],M=n[3],b=n[7],y=n[11],C=n[15],T=s[0],D=s[4],H=s[8],E=s[12],v=s[1],d=s[5],w=s[9],I=s[13],G=s[2],R=s[6],P=s[10],B=s[14],V=s[3],tt=s[7],W=s[11],Y=s[15];return r[0]=o*T+a*v+l*G+h*V,r[4]=o*D+a*d+l*R+h*tt,r[8]=o*H+a*w+l*P+h*W,r[12]=o*E+a*I+l*B+h*Y,r[1]=u*T+p*v+m*G+g*V,r[5]=u*D+p*d+m*R+g*tt,r[9]=u*H+p*w+m*P+g*W,r[13]=u*E+p*I+m*B+g*Y,r[2]=x*T+_*v+c*G+f*V,r[6]=x*D+_*d+c*R+f*tt,r[10]=x*H+_*w+c*P+f*W,r[14]=x*E+_*I+c*B+f*Y,r[3]=M*T+b*v+y*G+C*V,r[7]=M*D+b*d+y*R+C*tt,r[11]=M*H+b*w+y*P+C*W,r[15]=M*E+b*I+y*B+C*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],p=t[6],m=t[10],g=t[14],x=t[3],_=t[7],c=t[11],f=t[15];return x*(+r*l*p-s*h*p-r*a*m+n*h*m+s*a*g-n*l*g)+_*(+e*l*g-e*h*m+r*o*m-s*o*g+s*h*u-r*l*u)+c*(+e*h*p-e*a*g-r*o*p+n*o*g+r*a*u-n*h*u)+f*(-s*a*u-e*l*p+e*a*m+s*o*p-n*o*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=t[9],m=t[10],g=t[11],x=t[12],_=t[13],c=t[14],f=t[15],M=p*c*h-_*m*h+_*l*g-a*c*g-p*l*f+a*m*f,b=x*m*h-u*c*h-x*l*g+o*c*g+u*l*f-o*m*f,y=u*_*h-x*p*h+x*a*g-o*_*g-u*a*f+o*p*f,C=x*p*l-u*_*l-x*a*m+o*_*m+u*a*c-o*p*c,T=e*M+n*b+s*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return t[0]=M*D,t[1]=(_*m*r-p*c*r-_*s*g+n*c*g+p*s*f-n*m*f)*D,t[2]=(a*c*r-_*l*r+_*s*h-n*c*h-a*s*f+n*l*f)*D,t[3]=(p*l*r-a*m*r-p*s*h+n*m*h+a*s*g-n*l*g)*D,t[4]=b*D,t[5]=(u*c*r-x*m*r+x*s*g-e*c*g-u*s*f+e*m*f)*D,t[6]=(x*l*r-o*c*r-x*s*h+e*c*h+o*s*f-e*l*f)*D,t[7]=(o*m*r-u*l*r+u*s*h-e*m*h-o*s*g+e*l*g)*D,t[8]=y*D,t[9]=(x*p*r-u*_*r-x*n*g+e*_*g+u*n*f-e*p*f)*D,t[10]=(o*_*r-x*a*r+x*n*h-e*_*h-o*n*f+e*a*f)*D,t[11]=(u*a*r-o*p*r-u*n*h+e*p*h+o*n*g-e*a*g)*D,t[12]=C*D,t[13]=(u*_*s-x*p*s+x*n*m-e*_*m-u*n*c+e*p*c)*D,t[14]=(x*a*s-o*_*s-x*n*l+e*_*l+o*n*c-e*a*c)*D,t[15]=(o*p*s-u*a*s+u*n*l-e*p*l-o*n*m+e*a*m)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,p=a+a,m=r*h,g=r*u,x=r*p,_=o*u,c=o*p,f=a*p,M=l*h,b=l*u,y=l*p,C=n.x,T=n.y,D=n.z;return s[0]=(1-(_+f))*C,s[1]=(g+y)*C,s[2]=(x-b)*C,s[3]=0,s[4]=(g-y)*T,s[5]=(1-(m+f))*T,s[6]=(c+M)*T,s[7]=0,s[8]=(x+b)*D,s[9]=(c-M)*D,s[10]=(1-(m+_))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let h=1/r,u=1/o,p=1/a;return yn.elements[0]*=h,yn.elements[1]*=h,yn.elements[2]*=h,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=p,yn.elements[9]*=p,yn.elements[10]*=p,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vn,l=!1){let h=this.elements,u=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===vn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Is)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,l=!1){let h=this.elements,u=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),g=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===vn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Is)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=p,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=x,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new $,yn=new xe,Ou=new $(0,0,0),Bu=new $(1,1,1),ei=new $,Ur=new $,tn=new $,lc=new xe,cc=new Wn,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],p=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,hc=new $,Hi=new Wn,On=new xe,Nr=new $,Ss=new $,Vu=new $,Hu=new Wn,uc=new $(1,0,0),fc=new $(0,1,0),dc=new $(0,0,1),pc={type:"added"},Gu={type:"removed"},Gi={type:"childadded",child:null},Ho={type:"childremoved",child:null},ke=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new cn,n=new Wn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new se}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ss,Nr,this.up):On.lookAt(Nr,Ss,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(On),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),p=o(t.shapes),m=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new $(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new $,Bn=new $,Go=new $,kn=new $,Wi=new $,Xi=new $,mc=new $,Wo=new $,Xo=new $,qo=new $,Yo=new Ee,Zo=new Ee,Jo=new Ee,si=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Bn.subVectors(n,e),Go.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Bn),l=_n.dot(Go),h=Bn.dot(Bn),u=Bn.dot(Go),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let m=1/p,g=(h*l-a*u)*m,x=(o*u-a*l)*m;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yo.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yo,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector(Jo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Bn.subVectors(t,e),_n.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),_n.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Wo.subVectors(t,n);let l=Wi.dot(Wo),h=Xi.dot(Wo);if(l<=0&&h<=0)return e.copy(n);Xo.subVectors(t,s);let u=Wi.dot(Xo),p=Xi.dot(Xo);if(u>=0&&p<=u)return e.copy(s);let m=l*p-u*h;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Wi,o);qo.subVectors(t,r);let g=Wi.dot(qo),x=Xi.dot(qo);if(x>=0&&g<=x)return e.copy(r);let _=g*h-l*x;if(_<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(n).addScaledVector(Xi,a);let c=u*x-g*p;if(c<=0&&p-u>=0&&g-x>=0)return mc.subVectors(r,s),a=(p-u)/(p-u+(g-x)),e.copy(s).addScaledVector(mc,a);let f=1/(c+_+m);return o=_*f,a=m*f,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=El(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return he.workingToColorSpace(Oe.copy(this),t),Math.round(le(Oe.r*255,0,255))*65536+Math.round(le(Oe.g*255,0,255))*256+Math.round(le(Oe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let p=o-a;switch(h=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Xe){he.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Fr);let n=As(ni.h,Fr.h,e),s=As(ni.s,Fr.s,e),r=As(ni.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new re;re.NAMES=ph;var Wu=0,Xn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=bi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=Kr,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new $,Or=new oe,Xu=0,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var zs=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},qu=0,on=new xe,Ko=new ke,qi=new $,en=new Cn,bs=new Cn,Le=new $,Ve=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tl(t)?Us:zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(en.min,bs.min),en.expandByPoint(Le),Le.addVectors(en.max,bs.max),en.expandByPoint(Le)):(en.expandByPoint(bs.min),en.expandByPoint(bs.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Le.fromBufferAttribute(a,h),l&&(qi.fromBufferAttribute(t,h),Le.add(qi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let H=0;H<n.count;H++)a[H]=new $,l[H]=new $;let h=new $,u=new $,p=new $,m=new oe,g=new oe,x=new oe,_=new $,c=new $;function f(H,E,v){h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,E),p.fromBufferAttribute(n,v),m.fromBufferAttribute(r,H),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,v),u.sub(h),p.sub(h),g.sub(m),x.sub(m);let d=1/(g.x*x.y-x.x*g.y);isFinite(d)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(d),c.copy(p).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(d),a[H].add(_),a[E].add(_),a[v].add(_),l[H].add(c),l[E].add(c),l[v].add(c))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let H=0,E=M.length;H<E;++H){let v=M[H],d=v.start,w=v.count;for(let I=d,G=d+w;I<G;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new $,y=new $,C=new $,T=new $;function D(H){C.fromBufferAttribute(s,H),T.copy(C);let E=a[H];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(T,E);let d=y.dot(l[H])<0?-1:1;o.setXYZW(H,b.x,b.y,b.z,d)}for(let H=0,E=M.length;H<E;++H){let v=M[H],d=v.start,w=v.count;for(let I=d,G=d+w;I<G;I+=3)D(t.getX(I+0)),D(t.getX(I+1)),D(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,h=new $,u=new $,p=new $;if(t)for(let m=0,g=t.count;m<g;m+=3){let x=t.getX(m+0),_=t.getX(m+1),c=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,c),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,c),a.add(u),l.add(u),h.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(c,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,p=a.normalized,m=new h.constructor(l.length*u),g=0,x=0;for(let _=0,c=l.length;_<c;_++){a.isInterleavedBufferAttribute?g=l[_]*a.data.stride+a.offset:g=l[_]*u;for(let f=0;f<u;f++)m[x++]=h[g++]}return new $e(m,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,p=h.length;u<p;u++){let m=h[u],g=t(m,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,m=h.length;p<m;p++){let g=h[p];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let m=0,g=p.length;m<g;m++)u.push(p[m].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=new xe,vi=new sa,Br=new oi,xc=new $,kr=new $,Vr=new $,Hr=new $,Qo=new $,Gr=new $,yc=new $,Wr=new $,Ae=class extends ke{constructor(t=new Ve,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],p=r[l];u!==0&&(Qo.fromBufferAttribute(p,t),o?Gr.addScaledVector(Qo,u):Gr.addScaledVector(Qo.sub(e),u))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Br.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Br,xc)===null||vi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,m=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let c=m[x],f=o[c.materialIndex],M=Math.max(c.start,g.start),b=Math.min(a.count,Math.min(c.start+c.count,g.start+g.count));for(let y=M,C=b;y<C;y+=3){let T=a.getX(y),D=a.getX(y+1),H=a.getX(y+2);s=Xr(this,f,t,n,h,u,p,T,D,H),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=c.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let c=x,f=_;c<f;c+=3){let M=a.getX(c),b=a.getX(c+1),y=a.getX(c+2);s=Xr(this,o,t,n,h,u,p,M,b,y),s&&(s.faceIndex=Math.floor(c/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let c=m[x],f=o[c.materialIndex],M=Math.max(c.start,g.start),b=Math.min(l.count,Math.min(c.start+c.count,g.start+g.count));for(let y=M,C=b;y<C;y+=3){let T=y,D=y+1,H=y+2;s=Xr(this,f,t,n,h,u,p,T,D,H),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=c.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let c=x,f=_;c<f;c+=3){let M=c,b=c+1,y=c+2;s=Xr(this,o,t,n,h,u,p,M,b,y),s&&(s.faceIndex=Math.floor(c/3),e.push(s))}}}};function Yu(i,t,e,n,s,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Hn,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Wr);return h<e.near||h>e.far?null:{distance:h,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,kr),i.getVertexPosition(l,Vr),i.getVertexPosition(h,Hr);let u=Yu(i,t,e,n,kr,Vr,Hr,yc);if(u){let p=new $;si.getBarycoord(yc,kr,Vr,Hr,p),s&&(u.uv=si.getInterpolatedAttribute(s,a,l,h,p,new oe)),r&&(u.uv1=si.getInterpolatedAttribute(r,a,l,h,p,new oe)),o&&(u.normal=si.getInterpolatedAttribute(o,a,l,h,p,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c:h,normal:new $,materialIndex:0};si.getNormal(kr,Vr,Hr,m.normal),u.face=m,u.barycoord=p}return u}var Yn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],p=[],m=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(p,2));function x(_,c,f,M,b,y,C,T,D,H,E){let v=y/D,d=C/H,w=y/2,I=C/2,G=T/2,R=D+1,P=H+1,B=0,V=0,tt=new $;for(let W=0;W<P;W++){let Y=W*d-I;for(let X=0;X<R;X++){let k=X*v-w;tt[_]=k*M,tt[c]=Y*b,tt[f]=G,h.push(tt.x,tt.y,tt.z),tt[_]=0,tt[c]=0,tt[f]=T>0?1:-1,u.push(tt.x,tt.y,tt.z),p.push(X/D),p.push(1-W/H),B+=1}}for(let W=0;W<H;W++)for(let Y=0;Y<D;Y++){let X=m+Y+R*W,k=m+Y+R*(W+1),Z=m+(Y+1)+R*(W+1),et=m+(Y+1)+R*W;l.push(X,k,et),l.push(k,Z,et),V+=6}a.addGroup(g,V,E),g+=V,m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let s in n)t[s]=n[s]}return t}function Zu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var mh={clone:Ri,merge:He},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=Zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ns=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new $,_c=new oe,vc=new oe,Be=class extends Ns{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,_c,vc),e.subVectors(vc,_c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yi=-90,Zi=1,ra=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Yi,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Yi,Zi,t,e);r.layers=this.layers,this.add(r);let o=new Be(Yi,Zi,t,e);o.layers=this.layers,this.add(o);let a=new Be(Yi,Zi,t,e);a.layers=this.layers,this.add(a);let l=new Be(Yi,Zi,t,e);l.layers=this.layers,this.add(l);let h=new Be(Yi,Zi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,m,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fs=class extends qe{constructor(t=[],e=Ai,n,s,r,o,a,l,h,u){super(t,e,n,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},aa=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Zn});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Mn),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ln=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let c=e.getJointPose(_,n),f=this._getHandJoint(h,_);c!==null&&(f.matrix.fromArray(c.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=c.radius),f.visible=c!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],m=u.position.distanceTo(p.position),g=.02,x=.005;h.inputState.pinching&&m>g+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Os=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bs=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var oa=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Ke,u=Ke,p,m){super(null,o,a,l,h,u,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new xe,Mc=new xe,qr=[],Sc=new Cn,Qu=new xe,ws=new Ae,Es=new oi,Vs=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Sc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Sc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Es.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Mc.multiplyMatrices(n,Ji),ws.matrixWorld=Mc,ws.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){let l=qr[o];l.instanceId=r,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Ua,bn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jo=new $,ju=new $,tf=new se,Tn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jo.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tf.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new oi,ef=new oe(.5,.5),Yr=new $,is=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],p=r[5],m=r[6],g=r[7],x=r[8],_=r[9],c=r[10],f=r[11],M=r[12],b=r[13],y=r[14],C=r[15];if(s[0].setComponents(h-o,g-u,f-x,C-M).normalize(),s[1].setComponents(h+o,g+u,f+x,C+M).normalize(),s[2].setComponents(h+a,g+p,f+_,C+b).normalize(),s[3].setComponents(h-a,g-p,f-_,C-b).normalize(),n)s[4].setComponents(l,m,c,y).normalize(),s[5].setComponents(h-l,g-m,f-c,C-y).normalize();else if(s[4].setComponents(h-l,g-m,f-c,C-y).normalize(),e===vn)s[5].setComponents(h+l,g+m,f+c,C+y).normalize();else if(e===Is)s[5].setComponents(l,m,c,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);let e=ef.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends qe{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends qe{constructor(t,e,n=fi,s,r,o,a=Ke,l=Ke,h,u=Qi,p=1){if(u!==Qi&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,o,a,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ws=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Xs=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new $,u=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,m=3;p<=e;p++,m+=3){let g=n+p/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],m=[],g=[],x=0,_=[],c=n/2,f=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(m,3)),this.setAttribute("uv",new de(g,2));function M(){let y=new $,C=new $,T=0,D=(e-t)/n;for(let H=0;H<=r;H++){let E=[],v=H/r,d=v*(e-t)+t;for(let w=0;w<=s;w++){let I=w/s,G=I*l+a,R=Math.sin(G),P=Math.cos(G);C.x=d*R,C.y=-v*n+c,C.z=d*P,p.push(C.x,C.y,C.z),y.set(R,D,P).normalize(),m.push(y.x,y.y,y.z),g.push(I,1-v),E.push(x++)}_.push(E)}for(let H=0;H<s;H++)for(let E=0;E<r;E++){let v=_[E][H],d=_[E+1][H],w=_[E+1][H+1],I=_[E][H+1];(t>0||E!==0)&&(u.push(v,d,I),T+=3),(e>0||E!==r-1)&&(u.push(d,w,I),T+=3)}h.addGroup(f,T,0),f+=T}function b(y){let C=x,T=new oe,D=new $,H=0,E=y===!0?t:e,v=y===!0?1:-1;for(let w=1;w<=s;w++)p.push(0,c*v,0),m.push(0,v,0),g.push(.5,.5),x++;let d=x;for(let w=0;w<=s;w++){let G=w/s*l+a,R=Math.cos(G),P=Math.sin(G);D.x=E*P,D.y=c*v,D.z=E*R,p.push(D.x,D.y,D.z),m.push(0,v,0),T.x=R*.5+.5,T.y=P*.5*v+.5,g.push(T.x,T.y),x++}for(let w=0;w<s;w++){let I=C+w,G=d+w;y===!0?u.push(G,G+1,I):u.push(G+1,G,I),H+=3}h.addGroup(f,H,y===!0?1:2),f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qs=class i extends li{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new $,y=new $,C=new $;for(let T=0;T<e.length;T+=3)g(e[T+0],b),g(e[T+1],y),g(e[T+2],C),l(b,y,C,M)}function l(M,b,y,C){let T=C+1,D=[];for(let H=0;H<=T;H++){D[H]=[];let E=M.clone().lerp(y,H/T),v=b.clone().lerp(y,H/T),d=T-H;for(let w=0;w<=d;w++)w===0&&H===T?D[H][w]=E:D[H][w]=E.clone().lerp(v,w/d)}for(let H=0;H<T;H++)for(let E=0;E<2*(T-H)-1;E++){let v=Math.floor(E/2);E%2===0?(m(D[H][v+1]),m(D[H+1][v]),m(D[H][v])):(m(D[H][v+1]),m(D[H+1][v+1]),m(D[H+1][v]))}}function h(M){let b=new $;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let M=new $;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=c(M)/2/Math.PI+.5,C=f(M)/Math.PI+.5;o.push(y,1-C)}x(),p()}function p(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],C=o[M+4],T=Math.max(b,y,C),D=Math.min(b,y,C);T>.9&&D<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function g(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function x(){let M=new $,b=new $,y=new $,C=new $,T=new oe,D=new oe,H=new oe;for(let E=0,v=0;E<r.length;E+=9,v+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),T.set(o[v+0],o[v+1]),D.set(o[v+2],o[v+3]),H.set(o[v+4],o[v+5]),C.copy(M).add(b).add(y).divideScalar(3);let d=c(C);_(T,v+0,M,d),_(D,v+2,b,d),_(H,v+4,y,d)}}function _(M,b,y,C){C<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=C/2/Math.PI+.5)}function c(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ys=class i extends la{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Zs=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,p=t/a,m=e/l,g=[],x=[],_=[],c=[];for(let f=0;f<u;f++){let M=f*m-o;for(let b=0;b<h;b++){let y=b*p-r;x.push(y,-M,0),_.push(0,0,1),c.push(b/a),c.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let b=M+h*f,y=M+h*(f+1),C=M+1+h*(f+1),T=M+1+h*f;g.push(b,y,T),g.push(y,C,T)}this.setIndex(g),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,u=[],p=new $,m=new $,g=[],x=[],_=[],c=[];for(let f=0;f<=n;f++){let M=[],b=f/n,y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;p.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),p.y=t*Math.cos(o+b*a),p.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),x.push(p.x,p.y,p.z),m.copy(p).normalize(),_.push(m.x,m.y,m.z),c.push(T+y,1-b),M.push(h++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){let b=u[f][M+1],y=u[f][M],C=u[f+1][M],T=u[f+1][M+1];(f!==0||o>0)&&g.push(b,y,T),(f!==n-1||l<Math.PI)&&g.push(y,C,T)}this.setIndex(g),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],u=new $,p=new $,m=new $;for(let g=0;g<=n;g++)for(let x=0;x<=s;x++){let _=x/s*r,c=g/n*Math.PI*2;p.x=(t+e*Math.cos(c))*Math.cos(_),p.y=(t+e*Math.cos(c))*Math.sin(_),p.z=e*Math.sin(c),a.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(p,u).normalize(),l.push(m.x,m.y,m.z),h.push(x/s),h.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,c=(s+1)*(g-1)+x-1,f=(s+1)*(g-1)+x,M=(s+1)*g+x;o.push(_,c,M),o.push(c,f,M)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ks=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rn=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nl:r=t,a=2*e-n;break;case il:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:o=t,l=2*n-e;break;case il:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),_=x*x,c=_*x,f=-m*c+2*m*_-m*x,M=(1+m)*c+(-1.5-2*m)*_+(-.5+m)*x+1,b=(-1-g)*c+(1.5+g)*_+.5*x,y=g*c-g*_;for(let C=0;C!==a;++C)r[C]=f*o[u+C]+M*o[h+C]+b*o[l+C]+y*o[p+C];return r}},fa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(n-e)/(s-e),p=1-u;for(let m=0;m!==a;++m)r[m]=o[h+m]*p+o[l+m]*u;return r}},da=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nf(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*n,m=p-n,g=p+n;for(let x=0;x!==n;++x){let _=e[p+x];if(_!==e[m+x]||_!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,m=o*n;for(let g=0;g!==n;++g)e[m+g]=e[p+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ta;var ci=class extends sn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Cs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Wn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Qs=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends sn{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Cs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,m=h.length;p<m;p+=2){let g=h[p],x=h[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gh=new ya,_a=class{constructor(t){this.manager=t!==void 0?t:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},tr=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tl=new xe,bc=new $,wc=new $,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var er=class extends Ns{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ol=class extends al{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var va=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cl="\\[\\]\\.:\\/",sf=new RegExp("["+Cl+"]","g"),Rl="[^"+Cl+"]",rf="[^"+Cl.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",Rl),of=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),hf=new RegExp("^"+af+of+lf+cf+"$"),uf=["material","materials","bones","map"],ll=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ll;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y0=new Float32Array(1);function Il(i,t,e,n){let s=ff(n);switch(e){case _l:return i*t;case Ua:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case vl:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case co:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ff(i){switch(i){case Sn:case ml:return{byteLength:1,components:1};case ss:case gl:case rs:return{byteLength:2,components:1};case Da:case za:return{byteLength:2,components:4};case fi:case La:case bn:return{byteLength:4,components:1};case xl:case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pf(i){let t=new WeakMap;function e(a,l){let h=a.array,u=a.usage,p=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,u),a.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,h){let u=l.array,p=l.updateRanges;if(i.bindBuffer(h,a),p.length===0)i.bufferSubData(h,0,u);else{p.sort((g,x)=>g.start-x.start);let m=0;for(let g=1;g<p.length;g++){let x=p[m],_=p[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,p[m]=_)}p.length=m+1;for(let g=0,x=p.length;g<x;g++){let _=p[g];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Of=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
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
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,od=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,md=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,Ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`#ifdef USE_MORPHTARGETS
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
#endif`,Pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,jd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,Up=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Np=`#define PHONG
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
}`,Fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,kp=`#define TOON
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
}`,Vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:xf,alphamap_pars_fragment:yf,alphatest_fragment:_f,alphatest_pars_fragment:vf,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:bf,batching_vertex:wf,begin_vertex:Ef,beginnormal_vertex:Tf,bsdfs:Af,iridescence_fragment:Cf,bumpmap_pars_fragment:Rf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Pf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:zf,color_pars_fragment:Uf,color_pars_vertex:Nf,color_vertex:Ff,common:Of,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Hf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Jf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:od,envmap_vertex:Kf,fog_vertex:Qf,fog_pars_vertex:jf,fog_fragment:td,fog_pars_fragment:ed,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:ud,lights_physical_fragment:fd,lights_physical_pars_fragment:dd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:yd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:vd,map_fragment:Md,map_pars_fragment:Sd,map_particle_fragment:bd,map_particle_pars_fragment:wd,metalnessmap_fragment:Ed,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ad,morphcolor_vertex:Cd,morphnormal_vertex:Rd,morphtarget_pars_vertex:Id,morphtarget_vertex:Pd,normal_fragment_begin:Ld,normal_fragment_maps:Dd,normal_pars_fragment:zd,normal_pars_vertex:Ud,normal_vertex:Nd,normalmap_pars_fragment:Fd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Vd,opaque_fragment:Hd,packing:Gd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Yd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:Kd,shadowmap_vertex:Qd,shadowmask_pars_fragment:jd,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:op,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:fp,worldpos_vertex:dp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:xp,cube_vert:yp,cube_frag:_p,depth_vert:vp,depth_frag:Mp,distanceRGBA_vert:Sp,distanceRGBA_frag:bp,equirect_vert:wp,equirect_frag:Ep,linedashed_vert:Tp,linedashed_frag:Ap,meshbasic_vert:Cp,meshbasic_frag:Rp,meshlambert_vert:Ip,meshlambert_frag:Pp,meshmatcap_vert:Lp,meshmatcap_frag:Dp,meshnormal_vert:zp,meshnormal_frag:Up,meshphong_vert:Np,meshphong_frag:Fp,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:kp,meshtoon_frag:Vp,points_vert:Hp,points_frag:Gp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ln={basic:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:He([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:He([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:He([kt.points,kt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:He([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:He([kt.common,kt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:He([kt.sprite,kt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:He([kt.common,kt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:He([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ln.physical={uniforms:He([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var mo={r:0,b:0,g:0},Ii=new cn,Zp=new xe;function Jp(i,t,e,n,s,r,o){let a=new re(0),l=r===!0?0:1,h,u,p=null,m=0,g=null;function x(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function _(b){let y=!1,C=x(b);C===null?f(a,l):C&&C.isColor&&(f(C,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function c(b,y){let C=x(y);C&&(C.isCubeTexture||C.mapping===ir)?(u===void 0&&(u=new Ae(new Yn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ri(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,D,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ii.copy(y.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Ii)),u.material.toneMapped=he.getTransfer(C.colorSpace)!==pe,(p!==C||m!==C.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,p=C,m=C.version,g=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new Ae(new Zs(2,2),new nn({name:"BackgroundMaterial",uniforms:Ri(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=he.getTransfer(C.colorSpace)!==pe,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||m!==C.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=C,m=C.version,g=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function f(b,y){b.getRGB(mo,Al(i)),n.buffers.color.setClear(mo.r,mo.g,mo.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:_,addToRenderList:c,dispose:M}}function $p(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(v,d,w,I,G){let R=!1,P=p(I,w,d);r!==P&&(r=P,h(r.object)),R=g(v,I,w,G),R&&x(v,I,w,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,y(v,d,w,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function p(v,d,w){let I=w.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let R=G[d.id];R===void 0&&(R={},G[d.id]=R);let P=R[I];return P===void 0&&(P=m(l()),R[I]=P),P}function m(v){let d=[],w=[],I=[];for(let G=0;G<e;G++)d[G]=0,w[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:d,enabledAttributes:w,attributeDivisors:I,object:v,attributes:{},index:null}}function g(v,d,w,I){let G=r.attributes,R=d.attributes,P=0,B=w.getAttributes();for(let V in B)if(B[V].location>=0){let W=G[V],Y=R[V];if(Y===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function x(v,d,w,I){let G={},R=d.attributes,P=0,B=w.getAttributes();for(let V in B)if(B[V].location>=0){let W=R[V];W===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),G[V]=Y,P++}r.attributes=G,r.attributesNum=P,r.index=I}function _(){let v=r.newAttributes;for(let d=0,w=v.length;d<w;d++)v[d]=0}function c(v){f(v,0)}function f(v,d){let w=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;w[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),G[v]!==d&&(i.vertexAttribDivisor(v,d),G[v]=d)}function M(){let v=r.newAttributes,d=r.enabledAttributes;for(let w=0,I=d.length;w<I;w++)d[w]!==v[w]&&(i.disableVertexAttribArray(w),d[w]=0)}function b(v,d,w,I,G,R,P){P===!0?i.vertexAttribIPointer(v,d,w,G,R):i.vertexAttribPointer(v,d,w,I,G,R)}function y(v,d,w,I){_();let G=I.attributes,R=w.getAttributes(),P=d.defaultAttributeValues;for(let B in R){let V=R[B];if(V.location>=0){let tt=G[B];if(tt===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),tt!==void 0){let W=tt.normalized,Y=tt.itemSize,X=t.get(tt);if(X===void 0)continue;let k=X.buffer,Z=X.type,et=X.bytesPerElement,A=Z===i.INT||Z===i.UNSIGNED_INT||tt.gpuType===La;if(tt.isInterleavedBufferAttribute){let N=tt.data,Q=N.stride,ut=tt.offset;if(N.isInstancedInterleavedBuffer){for(let lt=0;lt<V.locationSize;lt++)f(V.location+lt,N.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let lt=0;lt<V.locationSize;lt++)c(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let lt=0;lt<V.locationSize;lt++)b(V.location+lt,Y/V.locationSize,Z,W,Q*et,(ut+Y/V.locationSize*lt)*et,A)}else{if(tt.isInstancedBufferAttribute){for(let N=0;N<V.locationSize;N++)f(V.location+N,tt.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let N=0;N<V.locationSize;N++)c(V.location+N);i.bindBuffer(i.ARRAY_BUFFER,k);for(let N=0;N<V.locationSize;N++)b(V.location+N,Y/V.locationSize,Z,W,Y*et,Y/V.locationSize*N*et,A)}}else if(P!==void 0){let W=P[B];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(V.location,W);break;case 3:i.vertexAttrib3fv(V.location,W);break;case 4:i.vertexAttrib4fv(V.location,W);break;default:i.vertexAttrib1fv(V.location,W)}}}}M()}function C(){H();for(let v in n){let d=n[v];for(let w in d){let I=d[w];for(let G in I)u(I[G].object),delete I[G];delete d[w]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let d=n[v.id];for(let w in d){let I=d[w];for(let G in I)u(I[G].object),delete I[G];delete d[w]}delete n[v.id]}function D(v){for(let d in n){let w=n[d];if(w[v.id]===void 0)continue;let I=w[v.id];for(let G in I)u(I[G].object),delete I[G];delete w[v.id]}}function H(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:c,disableUnusedAttributes:M}}function Kp(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,p){p!==0&&(i.drawArraysInstanced(n,h,u,p),e.update(u,n,p))}function a(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,p);let g=0;for(let x=0;x<p;x++)g+=u[x];e.update(g,n,1)}function l(h,u,p,m){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<h.length;x++)o(h[x],u[x],m[x]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,u,0,m,0,p);let x=0;for(let _=0;_<p;_++)x+=u[_]*m[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==hn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let H=D===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Sn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==bn&&!H)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let p=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),c=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:c,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function jp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let g=p.length!==0||m||n!==0||s;return s=m,n=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=u(p,m,0)},this.setState=function(p,m,g){let x=p.clippingPlanes,_=p.clipIntersection,c=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!c)r?u(null):h();else{let M=r?0:n,b=M*4,y=f.clippingState||null;l.value=y,y=u(x,m,b,g);for(let C=0;C!==b;++C)y[C]=e[C];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,m,g,x){let _=p!==null?p.length:0,c=null;if(_!==0){if(c=l.value,x!==!0||c===null){let f=g+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(c===null||c.length<f)&&(c=new Float32Array(f));for(let b=0,y=g;b!==_;++b,y+=4)o.copy(p[b]).applyMatrix4(M,a),o.normal.toArray(c,y),c[y+3]=o.constant}l.value=c,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,c}}function tm(i){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=Ai:a===Ia&&(o.mapping=Ci),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Ia)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new aa(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hs=4,xh=[.125,.215,.35,.446,.526,.582],Di=20,Pl=new er,yh=new re,Ll=null,Dl=0,zl=0,Ul=!1,Li=(1+Math.sqrt(5))/2,cs=1/Li,_h=[new $(-Li,cs,0),new $(Li,cs,0),new $(-cs,0,Li),new $(cs,0,Li),new $(0,Li,-cs),new $(0,Li,cs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],em=new $,yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=em}=r;Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ll,Dl,zl),this._renderer.xr.enabled=Ul,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:rs,format:hn,colorSpace:Ei,depthBuffer:!1},s=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=im(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,s,r){let l=new Be(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,g=p.toneMapping;p.getClearColor(yh),p.toneMapping=Jn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let _=new qn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),c=new Ae(new Yn,_),f=!1,M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(yh),f=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,h[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let C=this._cubeSize;go(s,y*C,b>2?C:0,C,C),p.setRenderTarget(s),f&&p.render(c,l),p.render(t,l)}c.geometry.dispose(),c.material.dispose(),p.toneMapping=g,p.autoClear=m,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ai||t.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_h[(s-r-1)%_h.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Ae(this._lodPlanes[s],h),m=h.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Di-1),_=r/x,c=isFinite(r)?1+Math.floor(u*_):Di;c>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Di}`);let f=[],M=0;for(let D=0;D<Di;++D){let H=D/_,E=Math.exp(-H*H/2);f.push(E),D===0?M+=E:D<c&&(M+=2*E)}for(let D=0;D<f.length;D++)f[D]=f[D]/M;m.envMap.value=t.texture,m.samples.value=c,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=x,m.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-hs?s-b+hs:0),T=4*(this._cubeSize-y);go(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(p,Pl)}};function nm(i){let t=[],e=[],n=[],s=i,r=i-hs+1+xh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-hs?l=xh[o-i+hs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),u=-h,p=1+h,m=[u,u,p,u,p,p,u,u,p,p,u,p],g=6,x=6,_=3,c=2,f=1,M=new Float32Array(_*x*g),b=new Float32Array(c*x*g),y=new Float32Array(f*x*g);for(let T=0;T<g;T++){let D=T%3*2/3-1,H=T>2?0:-1,E=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];M.set(E,_*x*T),b.set(m,c*x*T);let v=[T,T,T,T,T,T];y.set(v,f*x*T)}let C=new Ve;C.setAttribute("position",new $e(M,_)),C.setAttribute("uv",new $e(b,c)),C.setAttribute("faceIndex",new $e(y,f)),t.push(C),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(i,t,e){let n=new An(i,t,e);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function im(i,t,e){let n=new Float32Array(Di),s=new $(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Mh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Sh(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ra||l===Ia,u=l===Ai||l===Ci;if(h||u){let p=t.get(a),m=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new yo(i)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let g=a.image;return h&&g&&g.height>0||u&&g&&s(g)?(e===null&&(e=new yo(i)),p=h?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function am(i,t,e,n){let s={},r=new WeakMap;function o(p){let m=p.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(p,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(p){let m=p.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function h(p){let m=[],g=p.index,x=p.attributes.position,_=0;if(g!==null){let M=g.array;_=g.version;for(let b=0,y=M.length;b<y;b+=3){let C=M[b+0],T=M[b+1],D=M[b+2];m.push(C,T,T,D,D,C)}}else if(x!==void 0){let M=x.array;_=x.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let C=b+0,T=b+1,D=b+2;m.push(C,T,T,D,D,C)}}else return;let c=new(Tl(m)?Us:zs)(m,1);c.version=_;let f=r.get(p);f&&t.remove(f),r.set(p,c)}function u(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function om(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,g){i.drawElements(n,g,r,m*o),e.update(g,n,1)}function h(m,g,x){x!==0&&(i.drawElementsInstanced(n,g,r,m*o,x),e.update(g,n,x))}function u(m,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,m,0,x);let c=0;for(let f=0;f<x;f++)c+=g[f];e.update(c,n,1)}function p(m,g,x,_){if(x===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let f=0;f<m.length;f++)h(m[f]/o,g[f],_[f]);else{c.multiDrawElementsInstancedWEBGL(n,g,0,r,m,0,_,0,x);let f=0;for(let M=0;M<x;M++)f+=g[M]*_[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function lm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==p){let E=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;g===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*p),D=new Ls(T,y,C,p);D.type=bn,D.needsUpdate=!0;let H=b*4;for(let v=0;v<p;v++){let d=c[v],w=f[v],I=M[v],G=y*C*4*v;for(let R=0;R<d.count;R++){let P=R*H;g===!0&&(s.fromBufferAttribute(d,R),T[G+P+0]=s.x,T[G+P+1]=s.y,T[G+P+2]=s.z,T[G+P+3]=0),x===!0&&(s.fromBufferAttribute(w,R),T[G+P+4]=s.x,T[G+P+5]=s.y,T[G+P+6]=s.z,T[G+P+7]=0),_===!0&&(s.fromBufferAttribute(I,R),T[G+P+8]=s.x,T[G+P+9]=s.y,T[G+P+10]=s.z,T[G+P+11]=I.itemSize===4?s.w:1)}}m={count:p,texture:D,size:new oe(y,C)},n.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function hm(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return p}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Vh=new qe,bh=new Gs(1,1),Hh=new Ls,Gh=new ia,Wh=new Fs,wh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Ch=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Ie(e,n)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Ie(e,n)}}function xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),Ie(e,n)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=Sl,r=bh):r=Vh,e.setTexture2D(t||r,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gh,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wh,s)}function Rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function Im(i){switch(i){case 5126:return um;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return _m;case 35668:case 35672:return vm;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(i,t){i.uniform1fv(this.addr,t)}function Lm(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Um(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fm(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Om(i,t){i.uniform1iv(this.addr,t)}function Bm(i,t){i.uniform2iv(this.addr,t)}function km(i,t){i.uniform3iv(this.addr,t)}function Vm(i,t){i.uniform4iv(this.addr,t)}function Hm(i,t){i.uniform1uiv(this.addr,t)}function Gm(i,t){i.uniform2uiv(this.addr,t)}function Wm(i,t){i.uniform3uiv(this.addr,t)}function Xm(i,t){i.uniform4uiv(this.addr,t)}function qm(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vh,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gh,r[o])}function Zm(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wh,r[o])}function Jm(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hh,r[o])}function $m(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return zm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return km;case 35669:case 35673:return Vm;case 5125:return Hm;case 36294:return Gm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}var Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}},Ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}},Bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){let n=i.name,s=n.length;for(Nl.lastIndex=0;;){let r=Nl.exec(n),o=Nl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Rh(e,h===void 0?new Fl(a,i,t):new Ol(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Bl(a),Rh(e,p)),e=p}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Km(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ih(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qm=37297,jm=0;function tg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ph=new se;function eg(i){he._getMatrix(Ph,he.workingColorSpace,i);let t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Rs:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(t),a)}else return r}function ng(i,t){let e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,t){let e;switch(t){case Zc:e="Linear";break;case Jc:e="Reinhard";break;case $c:e="Cineon";break;case Kc:e="ACESFilmic";break;case jc:e="AgX";break;case th:e="Neutral";break;case Qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new $;function sg(){he.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function Dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(lg,hg)}var cg=new Map;function hg(i,t){let e=ae[t];if(e===void 0){let n=cg.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(ug,fg)}function fg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ci&&(t="ENVMAP_MODE_REFRACTION"),t}function gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ca:t="ENVMAP_BLENDING_MULTIPLY";break;case qc:t="ENVMAP_BLENDING_MIX";break;case Yc:t="ENVMAP_BLENDING_ADD";break}return t}function xg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dg(e),h=pg(e),u=mg(e),p=gg(e),m=xg(e),g=rg(e),x=ag(r),_=s.createProgram(),c,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),c.length>0&&(c+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),f.length>0&&(f+=`
`)):(c=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),f=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Jn?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=kl(o),o=Dh(o,e),o=zh(o,e),a=kl(a),a=Dh(a,e),a=zh(a,e),o=Uh(o),a=Uh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,c=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,f=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=M+c+o,y=M+f+a,C=Ih(s,s.VERTEX_SHADER,b),T=Ih(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(d){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(T)||"",R=w.trim(),P=I.trim(),B=G.trim(),V=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{let W=Lh(s,C,"vertex"),Y=Lh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+d.name+`
Material Type: `+d.type+`

Program Info Log: `+R+`
`+W+`
`+Y)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(P===""||B==="")&&(tt=!1);tt&&(d.diagnostics={runnable:V,programLog:R,vertexShader:{log:P,prefix:c},fragmentShader:{log:B,prefix:f}})}s.deleteShader(C),s.deleteShader(T),H=new us(s,_),E=og(s,_)}let H;this.getUniforms=function(){return H===void 0&&D(this),H};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Qm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}var _g=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hl(t),e.set(t,n)),n}},Hl=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,o){let a=new Ds,l=new Vl,h=new Set,u=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return h.add(E),E===0?"uv":`uv${E}`}function c(E,v,d,w,I){let G=w.fog,R=I.geometry,P=E.isMeshStandardMaterial?w.environment:null,B=(E.isMeshStandardMaterial?e:t).get(E.envMap||P),V=B&&B.mapping===ir?B.image.height:null,tt=x[E.type];E.precision!==null&&(g=s.getMaxPrecision(E.precision),g!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));let W=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=W!==void 0?W.length:0,X=0;R.morphAttributes.position!==void 0&&(X=1),R.morphAttributes.normal!==void 0&&(X=2),R.morphAttributes.color!==void 0&&(X=3);let k,Z,et,A;if(tt){let Ht=Ln[tt];k=Ht.vertexShader,Z=Ht.fragmentShader}else k=E.vertexShader,Z=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),A=l.getFragmentShaderID(E);let N=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ut=I.isInstancedMesh===!0,lt=I.isBatchedMesh===!0,pt=!!E.map,_t=!!E.matcap,L=!!B,nt=!!E.aoMap,Mt=!!E.lightMap,F=!!E.bumpMap,q=!!E.normalMap,J=!!E.displacementMap,ot=!!E.emissiveMap,j=!!E.metalnessMap,yt=!!E.roughnessMap,mt=E.anisotropy>0,z=E.clearcoat>0,S=E.dispersion>0,O=E.iridescence>0,st=E.sheen>0,ct=E.transmission>0,ft=mt&&!!E.anisotropyMap,Ft=z&&!!E.clearcoatMap,Et=z&&!!E.clearcoatNormalMap,zt=z&&!!E.clearcoatRoughnessMap,It=O&&!!E.iridescenceMap,bt=O&&!!E.iridescenceThicknessMap,Rt=st&&!!E.sheenColorMap,Lt=st&&!!E.sheenRoughnessMap,Gt=!!E.specularMap,Ut=!!E.specularColorMap,Kt=!!E.specularIntensityMap,it=ct&&!!E.transmissionMap,vt=ct&&!!E.thicknessMap,Tt=!!E.gradientMap,Ot=!!E.alphaMap,At=E.alphaTest>0,wt=!!E.alphaHash,Xt=!!E.extensions,Qt=Jn;E.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let ue={shaderID:tt,shaderType:E.type,shaderName:E.name,vertexShader:k,fragmentShader:Z,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:A,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:lt,batchingColor:lt&&I._colorsTexture!==null,instancing:ut,instancingColor:ut&&I.instanceColor!==null,instancingMorph:ut&&I.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ei,alphaToCoverage:!!E.alphaToCoverage,map:pt,matcap:_t,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:V,aoMap:nt,lightMap:Mt,bumpMap:F,normalMap:q,displacementMap:m&&J,emissiveMap:ot,normalMapObjectSpace:q&&E.normalMapType===sh,normalMapTangentSpace:q&&E.normalMapType===po,metalnessMap:j,roughnessMap:yt,anisotropy:mt,anisotropyMap:ft,clearcoat:z,clearcoatMap:Ft,clearcoatNormalMap:Et,clearcoatRoughnessMap:zt,dispersion:S,iridescence:O,iridescenceMap:It,iridescenceThicknessMap:bt,sheen:st,sheenColorMap:Rt,sheenRoughnessMap:Lt,specularMap:Gt,specularColorMap:Ut,specularIntensityMap:Kt,transmission:ct,transmissionMap:it,thicknessMap:vt,gradientMap:Tt,opaque:E.transparent===!1&&E.blending===bi&&E.alphaToCoverage===!1,alphaMap:Ot,alphaTest:At,alphaHash:wt,combine:E.combine,mapUv:pt&&_(E.map.channel),aoMapUv:nt&&_(E.aoMap.channel),lightMapUv:Mt&&_(E.lightMap.channel),bumpMapUv:F&&_(E.bumpMap.channel),normalMapUv:q&&_(E.normalMap.channel),displacementMapUv:J&&_(E.displacementMap.channel),emissiveMapUv:ot&&_(E.emissiveMap.channel),metalnessMapUv:j&&_(E.metalnessMap.channel),roughnessMapUv:yt&&_(E.roughnessMap.channel),anisotropyMapUv:ft&&_(E.anisotropyMap.channel),clearcoatMapUv:Ft&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(E.sheenRoughnessMap.channel),specularMapUv:Gt&&_(E.specularMap.channel),specularColorMapUv:Ut&&_(E.specularColorMap.channel),specularIntensityMapUv:Kt&&_(E.specularIntensityMap.channel),transmissionMapUv:it&&_(E.transmissionMap.channel),thicknessMapUv:vt&&_(E.thicknessMap.channel),alphaMapUv:Ot&&_(E.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(q||mt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(pt||Ot),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Q,skinning:I.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&d.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:pt&&E.map.isVideoTexture===!0&&he.getTransfer(E.map.colorSpace)===pe,decodeVideoTextureEmissive:ot&&E.emissiveMap.isVideoTexture===!0&&he.getTransfer(E.emissiveMap.colorSpace)===pe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pn,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&E.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ue.vertexUv1s=h.has(1),ue.vertexUv2s=h.has(2),ue.vertexUv3s=h.has(3),h.clear(),ue}function f(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let d in E.defines)v.push(d),v.push(E.defines[d]);return E.isRawShaderMaterial===!1&&(M(v,E),b(v,E),v.push(i.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function M(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let v=x[E.type],d;if(v){let w=Ln[v];d=mh.clone(w.uniforms)}else d=E.uniforms;return d}function C(E,v){let d;for(let w=0,I=u.length;w<I;w++){let G=u[w];if(G.cacheKey===v){d=G,++d.usedTimes;break}}return d===void 0&&(d=new yg(i,v,E,r),u.push(d)),d}function T(E){if(--E.usedTimes===0){let v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function D(E){l.remove(E)}function H(){l.dispose()}return{getParameters:c,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:D,programs:u,dispose:H}}function Mg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,m,g,x,_,c){let f=i[t];return f===void 0?(f={id:p.id,object:p,geometry:m,material:g,groupOrder:x,renderOrder:p.renderOrder,z:_,group:c},i[t]=f):(f.id=p.id,f.object=p,f.geometry=m,f.material=g,f.groupOrder=x,f.renderOrder=p.renderOrder,f.z=_,f.group=c),t++,f}function a(p,m,g,x,_,c){let f=o(p,m,g,x,_,c);g.transmission>0?n.push(f):g.transparent===!0?s.push(f):e.push(f)}function l(p,m,g,x,_,c){let f=o(p,m,g,x,_,c);g.transmission>0?n.unshift(f):g.transparent===!0?s.unshift(f):e.unshift(f)}function h(p,m){e.length>1&&e.sort(p||Sg),n.length>1&&n.sort(m||Fh),s.length>1&&s.sort(m||Fh)}function u(){for(let p=t,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function bg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Oh,i.set(n,[o])):s>=r.length?(o=new Oh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new re};break;case"SpotLight":e={position:new $,direction:new $,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tg=0;function Ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){let t=new wg,e=Eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new $);let s=new $,r=new xe,o=new xe;function a(h){let u=0,p=0,m=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let g=0,x=0,_=0,c=0,f=0,M=0,b=0,y=0,C=0,T=0,D=0;h.sort(Ag);for(let E=0,v=h.length;E<v;E++){let d=h[E],w=d.color,I=d.intensity,G=d.distance,R=d.shadow&&d.shadow.map?d.shadow.map.texture:null;if(d.isAmbientLight)u+=w.r*I,p+=w.g*I,m+=w.b*I;else if(d.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(d.sh.coefficients[P],I);D++}else if(d.isDirectionalLight){let P=t.get(d);if(P.color.copy(d.color).multiplyScalar(d.intensity),d.castShadow){let B=d.shadow,V=e.get(d);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=R,n.directionalShadowMatrix[g]=d.shadow.matrix,M++}n.directional[g]=P,g++}else if(d.isSpotLight){let P=t.get(d);P.position.setFromMatrixPosition(d.matrixWorld),P.color.copy(w).multiplyScalar(I),P.distance=G,P.coneCos=Math.cos(d.angle),P.penumbraCos=Math.cos(d.angle*(1-d.penumbra)),P.decay=d.decay,n.spot[_]=P;let B=d.shadow;if(d.map&&(n.spotLightMap[C]=d.map,C++,B.updateMatrices(d),d.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,d.castShadow){let V=e.get(d);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=R,y++}_++}else if(d.isRectAreaLight){let P=t.get(d);P.color.copy(w).multiplyScalar(I),P.halfWidth.set(d.width*.5,0,0),P.halfHeight.set(0,d.height*.5,0),n.rectArea[c]=P,c++}else if(d.isPointLight){let P=t.get(d);if(P.color.copy(d.color).multiplyScalar(d.intensity),P.distance=d.distance,P.decay=d.decay,d.castShadow){let B=d.shadow,V=e.get(d);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=R,n.pointShadowMatrix[x]=d.shadow.matrix,b++}n.point[x]=P,x++}else if(d.isHemisphereLight){let P=t.get(d);P.skyColor.copy(d.color).multiplyScalar(I),P.groundColor.copy(d.groundColor).multiplyScalar(I),n.hemi[f]=P,f++}}c>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=m;let H=n.hash;(H.directionalLength!==g||H.pointLength!==x||H.spotLength!==_||H.rectAreaLength!==c||H.hemiLength!==f||H.numDirectionalShadows!==M||H.numPointShadows!==b||H.numSpotShadows!==y||H.numSpotMaps!==C||H.numLightProbes!==D)&&(n.directional.length=g,n.spot.length=_,n.rectArea.length=c,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,H.directionalLength=g,H.pointLength=x,H.spotLength=_,H.rectAreaLength=c,H.hemiLength=f,H.numDirectionalShadows=M,H.numPointShadows=b,H.numSpotShadows=y,H.numSpotMaps=C,H.numLightProbes=D,n.version=Tg++)}function l(h,u){let p=0,m=0,g=0,x=0,_=0,c=u.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){let b=h[f];if(b.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(c),p++}else if(b.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(c),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(c),g++}else if(b.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(c),o.identity(),r.copy(b.matrixWorld),r.premultiply(c),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(c),m++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(c),_++}}}return{setup:a,setupView:l,state:n}}function Bh(i){let t=new Cg(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Rg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bh(i),t.set(s,[a])):r>=o.length?(a=new Bh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lg(i,t,e){let n=new is,s=new oe,r=new oe,o=new Ee,a=new ca({depthPacking:ih}),l=new ha,h={},u=e.maxTextureSize,p={[Hn]:Ye,[Ye]:Hn,[Pn]:Pn},m=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Ig,fragmentShader:Pg}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ve;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(x,m),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let f=this.type;this.render=function(T,D,H){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||T.length===0)return;let E=i.getRenderTarget(),v=i.getActiveCubeFace(),d=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Zn),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let I=f!==In&&this.type===In,G=f===In&&this.type!==In;for(let R=0,P=T.length;R<P;R++){let B=T[R],V=B.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let tt=V.getFrameExtents();if(s.multiply(tt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y)),V.map===null||I===!0||G===!0){let Y=this.type!==In?{minFilter:Ke,magFilter:Ke}:{};V.map!==null&&V.map.dispose(),V.map=new An(s.x,s.y,Y),V.map.texture.name=B.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let W=V.getViewportCount();for(let Y=0;Y<W;Y++){let X=V.getViewport(Y);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),w.viewport(o),V.updateMatrices(B,Y),n=V.getFrustum(),y(D,H,V.camera,B,this.type)}V.isPointLightShadow!==!0&&this.type===In&&M(V,H),V.needsUpdate=!1}f=this.type,c.needsUpdate=!1,i.setRenderTarget(E,v,d)};function M(T,D){let H=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new An(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,H,m,_,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,H,g,_,null)}function b(T,D,H,E){let v=null,d=H.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(d!==void 0)v=d;else if(v=H.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let w=v.uuid,I=D.uuid,G=h[w];G===void 0&&(G={},h[w]=G);let R=G[I];R===void 0&&(R=v.clone(),G[I]=R,D.addEventListener("dispose",C)),v=R}if(v.visible=D.visible,v.wireframe=D.wireframe,E===In?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:p[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,H.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let w=i.properties.get(v);w.light=H}return v}function y(T,D,H,E,v){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===In)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld);let I=t.update(T),G=T.material;if(Array.isArray(G)){let R=I.groups;for(let P=0,B=R.length;P<B;P++){let V=R[P],tt=G[V.materialIndex];if(tt&&tt.visible){let W=b(T,tt,E,v);T.onBeforeShadow(i,T,D,H,I,W,V),i.renderBufferDirect(H,null,I,W,T,V),T.onAfterShadow(i,T,D,H,I,W,V)}}}else if(G.visible){let R=b(T,G,E,v);T.onBeforeShadow(i,T,D,H,I,R,null),i.renderBufferDirect(H,null,I,R,T,null),T.onAfterShadow(i,T,D,H,I,R,null)}}let w=T.children;for(let I=0,G=w.length;I<G;I++)y(w[I],D,H,E,v)}function C(T){T.target.removeEventListener("dispose",C);for(let H in h){let E=h[H],v=T.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var Dg={[Ma]:Sa,[ba]:Ta,[wa]:Aa,[wi]:Ea,[Sa]:Ma,[Ta]:ba,[Aa]:wa,[Ea]:wi};function zg(i,t){function e(){let it=!1,vt=new Ee,Tt=null,Ot=new Ee(0,0,0,0);return{setMask:function(At){Tt!==At&&!it&&(i.colorMask(At,At,At,At),Tt=At)},setLocked:function(At){it=At},setClear:function(At,wt,Xt,Qt,ue){ue===!0&&(At*=Qt,wt*=Qt,Xt*=Qt),vt.set(At,wt,Xt,Qt),Ot.equals(vt)===!1&&(i.clearColor(At,wt,Xt,Qt),Ot.copy(vt))},reset:function(){it=!1,Tt=null,Ot.set(-1,0,0,0)}}}function n(){let it=!1,vt=!1,Tt=null,Ot=null,At=null;return{setReversed:function(wt){if(vt!==wt){let Xt=t.get("EXT_clip_control");wt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),vt=wt;let Qt=At;At=null,this.setClear(Qt)}},getReversed:function(){return vt},setTest:function(wt){wt?N(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(wt){Tt!==wt&&!it&&(i.depthMask(wt),Tt=wt)},setFunc:function(wt){if(vt&&(wt=Dg[wt]),Ot!==wt){switch(wt){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=wt}},setLocked:function(wt){it=wt},setClear:function(wt){At!==wt&&(vt&&(wt=1-wt),i.clearDepth(wt),At=wt)},reset:function(){it=!1,Tt=null,Ot=null,At=null,vt=!1}}}function s(){let it=!1,vt=null,Tt=null,Ot=null,At=null,wt=null,Xt=null,Qt=null,ue=null;return{setTest:function(Ht){it||(Ht?N(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Ht){vt!==Ht&&!it&&(i.stencilMask(Ht),vt=Ht)},setFunc:function(Ht,an,ze){(Tt!==Ht||Ot!==an||At!==ze)&&(i.stencilFunc(Ht,an,ze),Tt=Ht,Ot=an,At=ze)},setOp:function(Ht,an,ze){(wt!==Ht||Xt!==an||Qt!==ze)&&(i.stencilOp(Ht,an,ze),wt=Ht,Xt=an,Qt=ze)},setLocked:function(Ht){it=Ht},setClear:function(Ht){ue!==Ht&&(i.clearStencil(Ht),ue=Ht)},reset:function(){it=!1,vt=null,Tt=null,Ot=null,At=null,wt=null,Xt=null,Qt=null,ue=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,u={},p={},m=new WeakMap,g=[],x=null,_=!1,c=null,f=null,M=null,b=null,y=null,C=null,T=null,D=new re(0,0,0),H=0,E=!1,v=null,d=null,w=null,I=null,G=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=B>=2);let tt=null,W={},Y=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),k=new Ee().fromArray(Y),Z=new Ee().fromArray(X);function et(it,vt,Tt,Ot){let At=new Uint8Array(4),wt=i.createTexture();i.bindTexture(it,wt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Tt;Xt++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(vt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return wt}let A={};A[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(wi),F(!1),q(cl),N(i.CULL_FACE),nt(Zn);function N(it){u[it]!==!0&&(i.enable(it),u[it]=!0)}function Q(it){u[it]!==!1&&(i.disable(it),u[it]=!1)}function ut(it,vt){return p[it]!==vt?(i.bindFramebuffer(it,vt),p[it]=vt,it===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=vt),it===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function lt(it,vt){let Tt=g,Ot=!1;if(it){Tt=m.get(vt),Tt===void 0&&(Tt=[],m.set(vt,Tt));let At=it.textures;if(Tt.length!==At.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Xt=At.length;wt<Xt;wt++)Tt[wt]=i.COLOR_ATTACHMENT0+wt;Tt.length=At.length,Ot=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(Tt)}function pt(it){return x!==it?(i.useProgram(it),x=it,!0):!1}let _t={[ai]:i.FUNC_ADD,[Rc]:i.FUNC_SUBTRACT,[Ic]:i.FUNC_REVERSE_SUBTRACT};_t[Pc]=i.MIN,_t[Lc]=i.MAX;let L={[Dc]:i.ZERO,[zc]:i.ONE,[Uc]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[Vc]:i.SRC_ALPHA_SATURATE,[Bc]:i.DST_COLOR,[Fc]:i.DST_ALPHA,[Nc]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Oc]:i.ONE_MINUS_DST_ALPHA,[Hc]:i.CONSTANT_COLOR,[Gc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(it,vt,Tt,Ot,At,wt,Xt,Qt,ue,Ht){if(it===Zn){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(N(i.BLEND),_=!0),it!==Cc){if(it!==c||Ht!==E){if((f!==ai||y!==ai)&&(i.blendEquation(i.FUNC_ADD),f=ai,y=ai),Ht)switch(it){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}M=null,b=null,C=null,T=null,D.set(0,0,0),H=0,c=it,E=Ht}return}At=At||vt,wt=wt||Tt,Xt=Xt||Ot,(vt!==f||At!==y)&&(i.blendEquationSeparate(_t[vt],_t[At]),f=vt,y=At),(Tt!==M||Ot!==b||wt!==C||Xt!==T)&&(i.blendFuncSeparate(L[Tt],L[Ot],L[wt],L[Xt]),M=Tt,b=Ot,C=wt,T=Xt),(Qt.equals(D)===!1||ue!==H)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ue),D.copy(Qt),H=ue),c=it,E=!1}function Mt(it,vt){it.side===Pn?Q(i.CULL_FACE):N(i.CULL_FACE);let Tt=it.side===Ye;vt&&(Tt=!Tt),F(Tt),it.blending===bi&&it.transparent===!1?nt(Zn):nt(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let Ot=it.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),ot(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function F(it){v!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),v=it)}function q(it){it!==Ec?(N(i.CULL_FACE),it!==d&&(it===cl?i.cullFace(i.BACK):it===Tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),d=it}function J(it){it!==w&&(P&&i.lineWidth(it),w=it)}function ot(it,vt,Tt){it?(N(i.POLYGON_OFFSET_FILL),(I!==vt||G!==Tt)&&(i.polygonOffset(vt,Tt),I=vt,G=Tt)):Q(i.POLYGON_OFFSET_FILL)}function j(it){it?N(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function yt(it){it===void 0&&(it=i.TEXTURE0+R-1),tt!==it&&(i.activeTexture(it),tt=it)}function mt(it,vt,Tt){Tt===void 0&&(tt===null?Tt=i.TEXTURE0+R-1:Tt=tt);let Ot=W[Tt];Ot===void 0&&(Ot={type:void 0,texture:void 0},W[Tt]=Ot),(Ot.type!==it||Ot.texture!==vt)&&(tt!==Tt&&(i.activeTexture(Tt),tt=Tt),i.bindTexture(it,vt||A[it]),Ot.type=it,Ot.texture=vt)}function z(){let it=W[tt];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function st(){try{i.texSubImage2D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ct(){try{i.texSubImage3D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Et(){try{i.texStorage2D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function zt(){try{i.texStorage3D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function It(){try{i.texImage2D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function bt(){try{i.texImage3D(...arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Rt(it){k.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),k.copy(it))}function Lt(it){Z.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),Z.copy(it))}function Gt(it,vt){let Tt=h.get(vt);Tt===void 0&&(Tt=new WeakMap,h.set(vt,Tt));let Ot=Tt.get(it);Ot===void 0&&(Ot=i.getUniformBlockIndex(vt,it.name),Tt.set(it,Ot))}function Ut(it,vt){let Ot=h.get(vt).get(it);l.get(vt)!==Ot&&(i.uniformBlockBinding(vt,Ot,it.__bindingPointIndex),l.set(vt,Ot))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},tt=null,W={},p={},m=new WeakMap,g=[],x=null,_=!1,c=null,f=null,M=null,b=null,y=null,C=null,T=null,D=new re(0,0,0),H=0,E=!1,v=null,d=null,w=null,I=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:Q,bindFramebuffer:ut,drawBuffers:lt,useProgram:pt,setBlending:nt,setMaterial:Mt,setFlipSided:F,setCullFace:q,setLineWidth:J,setPolygonOffset:ot,setScissorTest:j,activeTexture:yt,bindTexture:mt,unbindTexture:z,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:It,texImage3D:bt,updateUBOMapping:Gt,uniformBlockBinding:Ut,texStorage2D:Et,texStorage3D:zt,texSubImage2D:st,texSubImage3D:ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ft,scissor:Rt,viewport:Lt,reset:Kt}}function Ug(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new oe,u=new WeakMap,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,S){return g?new OffscreenCanvas(z,S):Ps("canvas")}function _(z,S,O){let st=1,ct=mt(z);if((ct.width>O||ct.height>O)&&(st=O/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ft=Math.floor(st*ct.width),Ft=Math.floor(st*ct.height);p===void 0&&(p=x(ft,Ft));let Et=S?x(ft,Ft):p;return Et.width=ft,Et.height=Ft,Et.getContext("2d").drawImage(z,0,0,ft,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+ft+"x"+Ft+")."),Et}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),z;return z}function c(z){return z.generateMipmaps}function f(z){i.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,S,O,st,ct=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ft=S;if(S===i.RED&&(O===i.FLOAT&&(ft=i.R32F),O===i.HALF_FLOAT&&(ft=i.R16F),O===i.UNSIGNED_BYTE&&(ft=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ft=i.R8UI),O===i.UNSIGNED_SHORT&&(ft=i.R16UI),O===i.UNSIGNED_INT&&(ft=i.R32UI),O===i.BYTE&&(ft=i.R8I),O===i.SHORT&&(ft=i.R16I),O===i.INT&&(ft=i.R32I)),S===i.RG&&(O===i.FLOAT&&(ft=i.RG32F),O===i.HALF_FLOAT&&(ft=i.RG16F),O===i.UNSIGNED_BYTE&&(ft=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ft=i.RG8UI),O===i.UNSIGNED_SHORT&&(ft=i.RG16UI),O===i.UNSIGNED_INT&&(ft=i.RG32UI),O===i.BYTE&&(ft=i.RG8I),O===i.SHORT&&(ft=i.RG16I),O===i.INT&&(ft=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),O===i.UNSIGNED_INT&&(ft=i.RGB32UI),O===i.BYTE&&(ft=i.RGB8I),O===i.SHORT&&(ft=i.RGB16I),O===i.INT&&(ft=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),O===i.UNSIGNED_INT&&(ft=i.RGBA32UI),O===i.BYTE&&(ft=i.RGBA8I),O===i.SHORT&&(ft=i.RGBA16I),O===i.INT&&(ft=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),S===i.RGBA){let Ft=ct?Rs:he.getTransfer(st);O===i.FLOAT&&(ft=i.RGBA32F),O===i.HALF_FLOAT&&(ft=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ft=Ft===pe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function y(z,S){let O;return z?S===null||S===fi||S===as?O=i.DEPTH24_STENCIL8:S===bn?O=i.DEPTH32F_STENCIL8:S===ss&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fi||S===as?O=i.DEPTH_COMPONENT24:S===bn?O=i.DEPTH_COMPONENT32F:S===ss&&(O=i.DEPTH_COMPONENT16),O}function C(z,S){return c(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ke&&z.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function T(z){let S=z.target;S.removeEventListener("dispose",T),H(S),S.isVideoTexture&&u.delete(S)}function D(z){let S=z.target;S.removeEventListener("dispose",D),v(S)}function H(z){let S=n.get(z);if(S.__webglInit===void 0)return;let O=z.source,st=m.get(O);if(st){let ct=st[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(z),Object.keys(st).length===0&&m.delete(O)}n.remove(z)}function E(z){let S=n.get(z);i.deleteTexture(S.__webglTexture);let O=z.source,st=m.get(O);delete st[S.__cacheKey],o.memory.textures--}function v(z){let S=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ct=0;ct<S.__webglFramebuffer[st].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[st][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=z.textures;for(let st=0,ct=O.length;st<ct;st++){let ft=n.get(O[st]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(O[st])}n.remove(z)}let d=0;function w(){d=0}function I(){let z=d;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),d+=1,z}function G(z){let S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function R(z,S){let O=n.get(z);if(z.isVideoTexture&&j(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&O.__version!==z.version){let st=z.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(O,z,S);return}}else z.isExternalTexture&&(O.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function P(z,S){let O=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&O.__version!==z.version){A(O,z,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function B(z,S){let O=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&O.__version!==z.version){A(O,z,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function V(z,S){let O=n.get(z);if(z.version>0&&O.__version!==z.version){N(O,z,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let tt={[Qr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},W={[Ke]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Y={[rh]:i.NEVER,[uh]:i.ALWAYS,[ah]:i.LESS,[Sl]:i.LEQUAL,[oh]:i.EQUAL,[hh]:i.GEQUAL,[lh]:i.GREATER,[ch]:i.NOTEQUAL};function X(z,S){if(S.type===bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Mn||S.magFilter===Pa||S.magFilter===sr||S.magFilter===ui||S.minFilter===Mn||S.minFilter===Pa||S.minFilter===sr||S.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,tt[S.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,W[S.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ke||S.minFilter!==sr&&S.minFilter!==ui||S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function k(z,S){let O=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",T));let st=S.source,ct=m.get(st);ct===void 0&&(ct={},m.set(st,ct));let ft=G(S);if(ft!==z.__cacheKey){ct[ft]===void 0&&(ct[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ct[ft].usedTimes++;let Ft=ct[z.__cacheKey];Ft!==void 0&&(ct[z.__cacheKey].usedTimes--,Ft.usedTimes===0&&E(S)),z.__cacheKey=ft,z.__webglTexture=ct[ft].texture}return O}function Z(z,S,O){return Math.floor(Math.floor(z/O)/S)}function et(z,S,O,st){let ft=z.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,st,S.data);else{ft.sort((bt,Rt)=>bt.start-Rt.start);let Ft=0;for(let bt=1;bt<ft.length;bt++){let Rt=ft[Ft],Lt=ft[bt],Gt=Rt.start+Rt.count,Ut=Z(Lt.start,S.width,4),Kt=Z(Rt.start,S.width,4);Lt.start<=Gt+1&&Ut===Kt&&Z(Lt.start+Lt.count-1,S.width,4)===Ut?Rt.count=Math.max(Rt.count,Lt.start+Lt.count-Rt.start):(++Ft,ft[Ft]=Lt)}ft.length=Ft+1;let Et=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let bt=0,Rt=ft.length;bt<Rt;bt++){let Lt=ft[bt],Gt=Math.floor(Lt.start/4),Ut=Math.ceil(Lt.count/4),Kt=Gt%S.width,it=Math.floor(Gt/S.width),vt=Ut,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,it),e.texSubImage2D(i.TEXTURE_2D,0,Kt,it,vt,Tt,O,st,S.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function A(z,S,O){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let ct=k(z,S),ft=S.source;e.bindTexture(st,z.__webglTexture,i.TEXTURE0+O);let Ft=n.get(ft);if(ft.version!==Ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+O);let Et=he.getPrimaries(he.workingColorSpace),zt=S.colorSpace===$n?null:he.getPrimaries(S.colorSpace),It=S.colorSpace===$n||Et===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let bt=_(S.image,!1,s.maxTextureSize);bt=yt(S,bt);let Rt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Gt=b(S.internalFormat,Rt,Lt,S.colorSpace,S.isVideoTexture);X(st,S);let Ut,Kt=S.mipmaps,it=S.isVideoTexture!==!0,vt=Ft.__version===void 0||ct===!0,Tt=ft.dataReady,Ot=C(S,bt);if(S.isDepthTexture)Gt=y(S.format===os,S.type),vt&&(it?e.texStorage2D(i.TEXTURE_2D,1,Gt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,bt.width,bt.height,0,Rt,Lt,null));else if(S.isDataTexture)if(Kt.length>0){it&&vt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Kt[0].width,Kt[0].height);for(let At=0,wt=Kt.length;At<wt;At++)Ut=Kt[At],it?Tt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Ut.width,Ut.height,Rt,Lt,Ut.data):e.texImage2D(i.TEXTURE_2D,At,Gt,Ut.width,Ut.height,0,Rt,Lt,Ut.data);S.generateMipmaps=!1}else it?(vt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,bt.width,bt.height),Tt&&et(S,bt,Rt,Lt)):e.texImage2D(i.TEXTURE_2D,0,Gt,bt.width,bt.height,0,Rt,Lt,bt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Gt,Kt[0].width,Kt[0].height,bt.depth);for(let At=0,wt=Kt.length;At<wt;At++)if(Ut=Kt[At],S.format!==hn)if(Rt!==null)if(it){if(Tt)if(S.layerUpdates.size>0){let Xt=Il(Ut.width,Ut.height,S.format,S.type);for(let Qt of S.layerUpdates){let ue=Ut.data.subarray(Qt*Xt/Ut.data.BYTES_PER_ELEMENT,(Qt+1)*Xt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Qt,Ut.width,Ut.height,1,Rt,ue)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Ut.width,Ut.height,bt.depth,Rt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,Gt,Ut.width,Ut.height,bt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Ut.width,Ut.height,bt.depth,Rt,Lt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,Gt,Ut.width,Ut.height,bt.depth,0,Rt,Lt,Ut.data)}else{it&&vt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Kt[0].width,Kt[0].height);for(let At=0,wt=Kt.length;At<wt;At++)Ut=Kt[At],S.format!==hn?Rt!==null?it?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,Ut.width,Ut.height,Rt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,At,Gt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Tt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Ut.width,Ut.height,Rt,Lt,Ut.data):e.texImage2D(i.TEXTURE_2D,At,Gt,Ut.width,Ut.height,0,Rt,Lt,Ut.data)}else if(S.isDataArrayTexture)if(it){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Gt,bt.width,bt.height,bt.depth),Tt)if(S.layerUpdates.size>0){let At=Il(bt.width,bt.height,S.format,S.type);for(let wt of S.layerUpdates){let Xt=bt.data.subarray(wt*At/bt.data.BYTES_PER_ELEMENT,(wt+1)*At/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,bt.width,bt.height,1,Rt,Lt,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Rt,Lt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,bt.width,bt.height,bt.depth,0,Rt,Lt,bt.data);else if(S.isData3DTexture)it?(vt&&e.texStorage3D(i.TEXTURE_3D,Ot,Gt,bt.width,bt.height,bt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Rt,Lt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,bt.width,bt.height,bt.depth,0,Rt,Lt,bt.data);else if(S.isFramebufferTexture){if(vt)if(it)e.texStorage2D(i.TEXTURE_2D,Ot,Gt,bt.width,bt.height);else{let At=bt.width,wt=bt.height;for(let Xt=0;Xt<Ot;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Gt,At,wt,0,Rt,Lt,null),At>>=1,wt>>=1}}else if(Kt.length>0){if(it&&vt){let At=mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Gt,At.width,At.height)}for(let At=0,wt=Kt.length;At<wt;At++)Ut=Kt[At],it?Tt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Rt,Lt,Ut):e.texImage2D(i.TEXTURE_2D,At,Gt,Rt,Lt,Ut);S.generateMipmaps=!1}else if(it){if(vt){let At=mt(bt);e.texStorage2D(i.TEXTURE_2D,Ot,Gt,At.width,At.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Lt,bt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Rt,Lt,bt);c(S)&&f(st),Ft.__version=ft.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function N(z,S,O){if(S.image.length!==6)return;let st=k(z,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+O);let ft=n.get(ct);if(ct.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+O);let Ft=he.getPrimaries(he.workingColorSpace),Et=S.colorSpace===$n?null:he.getPrimaries(S.colorSpace),zt=S.colorSpace===$n||Ft===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,Rt=[];for(let wt=0;wt<6;wt++)!It&&!bt?Rt[wt]=_(S.image[wt],!0,s.maxCubemapSize):Rt[wt]=bt?S.image[wt].image:S.image[wt],Rt[wt]=yt(S,Rt[wt]);let Lt=Rt[0],Gt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),Kt=b(S.internalFormat,Gt,Ut,S.colorSpace),it=S.isVideoTexture!==!0,vt=ft.__version===void 0||st===!0,Tt=ct.dataReady,Ot=C(S,Lt);X(i.TEXTURE_CUBE_MAP,S);let At;if(It){it&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Kt,Lt.width,Lt.height);for(let wt=0;wt<6;wt++){At=Rt[wt].mipmaps;for(let Xt=0;Xt<At.length;Xt++){let Qt=At[Xt];S.format!==hn?Gt!==null?it?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt,0,0,Qt.width,Qt.height,Gt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt,Kt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt,0,0,Qt.width,Qt.height,Gt,Ut,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt,Kt,Qt.width,Qt.height,0,Gt,Ut,Qt.data)}}}else{if(At=S.mipmaps,it&&vt){At.length>0&&Ot++;let wt=mt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Kt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(bt){it?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Rt[wt].width,Rt[wt].height,Gt,Ut,Rt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Rt[wt].width,Rt[wt].height,0,Gt,Ut,Rt[wt].data);for(let Xt=0;Xt<At.length;Xt++){let ue=At[Xt].image[wt].image;it?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt+1,0,0,ue.width,ue.height,Gt,Ut,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt+1,Kt,ue.width,ue.height,0,Gt,Ut,ue.data)}}else{it?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Gt,Ut,Rt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Gt,Ut,Rt[wt]);for(let Xt=0;Xt<At.length;Xt++){let Qt=At[Xt];it?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt+1,0,0,Gt,Ut,Qt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Xt+1,Kt,Gt,Ut,Qt.image[wt])}}}c(S)&&f(i.TEXTURE_CUBE_MAP),ft.__version=ct.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Q(z,S,O,st,ct,ft){let Ft=r.convert(O.format,O.colorSpace),Et=r.convert(O.type),zt=b(O.internalFormat,Ft,Et,O.colorSpace),It=n.get(S),bt=n.get(O);if(bt.__renderTarget=S,!It.__hasExternalTextures){let Rt=Math.max(1,S.width>>ft),Lt=Math.max(1,S.height>>ft);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ft,zt,Rt,Lt,S.depth,0,Ft,Et,null):e.texImage2D(ct,ft,zt,Rt,Lt,0,Ft,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ct,bt.__webglTexture,0,J(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ct,bt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(z,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,z),S.depthBuffer){let st=S.depthTexture,ct=st&&st.isDepthTexture?st.type:null,ft=y(S.stencilBuffer,ct),Ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=J(S);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ft,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,z)}else{let st=S.textures;for(let ct=0;ct<st.length;ct++){let ft=st[ct],Ft=r.convert(ft.format,ft.colorSpace),Et=r.convert(ft.type),zt=b(ft.internalFormat,Ft,Et,ft.colorSpace),It=J(S);O&&ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,zt,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,zt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,zt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(z,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),R(S.depthTexture,0);let ct=st.__webglTexture,ft=J(S);if(S.depthTexture.format===Qi)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===os)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function pt(z){let S=n.get(z),O=z.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==z.depthTexture){let st=z.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=st}if(z.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let st=z.texture.mipmaps;st&&st.length>0?lt(S.__webglFramebuffer[0],z):lt(S.__webglFramebuffer,z)}else if(O){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[st],z,!1);else{let ct=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}}else{let st=z.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,z,!1);else{let ct=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(z,S,O){let st=n.get(z);S!==void 0&&Q(st.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&pt(z)}function L(z){let S=z.texture,O=n.get(z),st=n.get(S);z.addEventListener("dispose",D);let ct=z.textures,ft=z.isWebGLCubeRenderTarget===!0,Ft=ct.length>1;if(Ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,o.memory.textures++),ft){O.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[Et]=[];for(let zt=0;zt<S.mipmaps.length;zt++)O.__webglFramebuffer[Et][zt]=i.createFramebuffer()}else O.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)O.__webglFramebuffer[Et]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let Et=0,zt=ct.length;Et<zt;Et++){let It=n.get(ct[Et]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&ot(z)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Et=0;Et<ct.length;Et++){let zt=ct[Et];O.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Et]);let It=r.convert(zt.format,zt.colorSpace),bt=r.convert(zt.type),Rt=b(zt.internalFormat,It,bt,zt.colorSpace,z.isXRRenderTarget===!0),Lt=J(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Rt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,O.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(O.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),X(i.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let zt=0;zt<S.mipmaps.length;zt++)Q(O.__webglFramebuffer[Et][zt],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,zt);else Q(O.__webglFramebuffer[Et],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);c(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Et=0,zt=ct.length;Et<zt;Et++){let It=ct[Et],bt=n.get(It),Rt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Rt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,bt.__webglTexture),X(Rt,It),Q(O.__webglFramebuffer,z,It,i.COLOR_ATTACHMENT0+Et,Rt,0),c(It)&&f(Rt)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Et=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,st.__webglTexture),X(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let zt=0;zt<S.mipmaps.length;zt++)Q(O.__webglFramebuffer[zt],z,S,i.COLOR_ATTACHMENT0,Et,zt);else Q(O.__webglFramebuffer,z,S,i.COLOR_ATTACHMENT0,Et,0);c(S)&&f(Et),e.unbindTexture()}z.depthBuffer&&pt(z)}function nt(z){let S=z.textures;for(let O=0,st=S.length;O<st;O++){let ct=S[O];if(c(ct)){let ft=M(z),Ft=n.get(ct).__webglTexture;e.bindTexture(ft,Ft),f(ft),e.unbindTexture()}}}let Mt=[],F=[];function q(z){if(z.samples>0){if(ot(z)===!1){let S=z.textures,O=z.width,st=z.height,ct=i.COLOR_BUFFER_BIT,ft=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(z),Et=S.length>1;if(Et)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let zt=z.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let It=0;It<S.length;It++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let bt=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,O,st,0,0,O,st,ct,i.NEAREST),l===!0&&(Mt.length=0,F.length=0,Mt.push(i.COLOR_ATTACHMENT0+It),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Mt.push(ft),F.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let bt=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let S=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function J(z){return Math.min(s.maxSamples,z.samples)}function ot(z){let S=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function j(z){let S=o.render.frame;u.get(z)!==S&&(u.set(z,S),z.update())}function yt(z,S){let O=z.colorSpace,st=z.format,ct=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||O!==Ei&&O!==$n&&(he.getTransfer(O)===pe?(st!==hn||ct!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function mt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=R,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=V,this.rebindTextures=_t,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ot}function Ng(i,t){function e(n,s=$n){let r,o=he.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ml)return i.BYTE;if(n===gl)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===vl)return i.RGB;if(n===hn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,p=null,m=null,g=null,x=null,_=typeof XRWebGLBinding<"u",c=new Gl,f={},M=e.getContextAttributes(),b=null,y=null,C=[],T=[],D=new oe,H=null,E=new Be;E.viewport=new Ee;let v=new Be;v.viewport=new Ee;let d=[E,v],w=new va,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let N=C[A];return N===void 0&&(N=new ns,C[A]=N),N.getTargetRaySpace()},this.getControllerGrip=function(A){let N=C[A];return N===void 0&&(N=new ns,C[A]=N),N.getGripSpace()},this.getHand=function(A){let N=C[A];return N===void 0&&(N=new ns,C[A]=N),N.getHandSpace()};function R(A){let N=T.indexOf(A.inputSource);if(N===-1)return;let Q=C[N];Q!==void 0&&(Q.update(A.inputSource,A.frame,h||o),Q.dispatchEvent({type:A.type,data:A.inputSource}))}function P(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let A=0;A<C.length;A++){let N=T[A];N!==null&&(T[A]=null,C[A].disconnect(N))}I=null,G=null,c.reset();for(let A in f)delete f[A];t.setRenderTarget(b),g=null,m=null,p=null,s=null,y=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(H),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await e.makeXRCompatible(),H=t.getPixelRatio(),t.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ut=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=M.stencil?os:Qi,ut=M.stencil?as:fi);let pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(pt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new An(m.textureWidth,m.textureHeight,{format:hn,type:Sn,depthTexture:new Gs(m.textureWidth,m.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new An(g.framebufferWidth,g.framebufferHeight,{format:hn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function B(A){for(let N=0;N<A.removed.length;N++){let Q=A.removed[N],ut=T.indexOf(Q);ut>=0&&(T[ut]=null,C[ut].disconnect(Q))}for(let N=0;N<A.added.length;N++){let Q=A.added[N],ut=T.indexOf(Q);if(ut===-1){for(let pt=0;pt<C.length;pt++)if(pt>=T.length){T.push(Q),ut=pt;break}else if(T[pt]===null){T[pt]=Q,ut=pt;break}if(ut===-1)break}let lt=C[ut];lt&&lt.connect(Q)}}let V=new $,tt=new $;function W(A,N,Q){V.setFromMatrixPosition(N.matrixWorld),tt.setFromMatrixPosition(Q.matrixWorld);let ut=V.distanceTo(tt),lt=N.projectionMatrix.elements,pt=Q.projectionMatrix.elements,_t=lt[14]/(lt[10]-1),L=lt[14]/(lt[10]+1),nt=(lt[9]+1)/lt[5],Mt=(lt[9]-1)/lt[5],F=(lt[8]-1)/lt[0],q=(pt[8]+1)/pt[0],J=_t*F,ot=_t*q,j=ut/(-F+q),yt=j*-F;if(N.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(yt),A.translateZ(j),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),lt[10]===-1)A.projectionMatrix.copy(N.projectionMatrix),A.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let mt=_t+j,z=L+j,S=J-yt,O=ot+(ut-yt),st=nt*L/z*mt,ct=Mt*L/z*mt;A.projectionMatrix.makePerspective(S,O,st,ct,mt,z),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function Y(A,N){N===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(N.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let N=A.near,Q=A.far;c.texture!==null&&(c.depthNear>0&&(N=c.depthNear),c.depthFar>0&&(Q=c.depthFar)),w.near=v.near=E.near=N,w.far=v.far=E.far=Q,(I!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,G=w.far),w.layers.mask=A.layers.mask|6,E.layers.mask=w.layers.mask&3,v.layers.mask=w.layers.mask&5;let ut=A.parent,lt=w.cameras;Y(w,ut);for(let pt=0;pt<lt.length;pt++)Y(lt[pt],ut);lt.length===2?W(w,E,v):w.projectionMatrix.copy(E.projectionMatrix),X(A,w,ut)};function X(A,N,Q){Q===null?A.matrix.copy(N.matrixWorld):(A.matrix.copy(Q.matrixWorld),A.matrix.invert(),A.matrix.multiply(N.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(N.projectionMatrix),A.projectionMatrixInverse.copy(N.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=ji*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(A){l=A,m!==null&&(m.fixedFoveation=A),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=A)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(w)},this.getCameraTexture=function(A){return f[A]};let k=null;function Z(A,N){if(u=N.getViewerPose(h||o),x=N,u!==null){let Q=u.views;g!==null&&(t.setRenderTargetFramebuffer(y,g.framebuffer),t.setRenderTarget(y));let ut=!1;Q.length!==w.cameras.length&&(w.cameras.length=0,ut=!0);for(let L=0;L<Q.length;L++){let nt=Q[L],Mt=null;if(g!==null)Mt=g.getViewport(nt);else{let q=p.getViewSubImage(m,nt);Mt=q.viewport,L===0&&(t.setRenderTargetTextures(y,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(y))}let F=d[L];F===void 0&&(F=new Be,F.layers.enable(L),F.viewport=new Ee,d[L]=F),F.matrix.fromArray(nt.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(nt.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),L===0&&(w.matrix.copy(F.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ut===!0&&w.cameras.push(F)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let L=p.getDepthInformation(Q[0]);L&&L.isValid&&L.texture&&c.init(L,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),p=n.getBinding();for(let L=0;L<Q.length;L++){let nt=Q[L].camera;if(nt){let Mt=f[nt];Mt||(Mt=new Ws,f[nt]=Mt);let F=p.getCameraImage(nt);Mt.sourceTexture=F}}}}for(let Q=0;Q<C.length;Q++){let ut=T[Q],lt=C[Q];ut!==null&&lt!==void 0&&lt.update(ut,N,h||o)}k&&k(A,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),x=null}let et=new kh;et.setAnimationLoop(Z),this.setAnimationLoop=function(A){k=A},this.dispose=function(){}}},Pi=new cn,Bg=new xe;function kg(i,t){function e(c,f){c.matrixAutoUpdate===!0&&c.updateMatrix(),f.value.copy(c.matrix)}function n(c,f){f.color.getRGB(c.fogColor.value,Al(i)),f.isFog?(c.fogNear.value=f.near,c.fogFar.value=f.far):f.isFogExp2&&(c.fogDensity.value=f.density)}function s(c,f,M,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(c,f):f.isMeshToonMaterial?(r(c,f),p(c,f)):f.isMeshPhongMaterial?(r(c,f),u(c,f)):f.isMeshStandardMaterial?(r(c,f),m(c,f),f.isMeshPhysicalMaterial&&g(c,f,y)):f.isMeshMatcapMaterial?(r(c,f),x(c,f)):f.isMeshDepthMaterial?r(c,f):f.isMeshDistanceMaterial?(r(c,f),_(c,f)):f.isMeshNormalMaterial?r(c,f):f.isLineBasicMaterial?(o(c,f),f.isLineDashedMaterial&&a(c,f)):f.isPointsMaterial?l(c,f,M,b):f.isSpriteMaterial?h(c,f):f.isShadowMaterial?(c.color.value.copy(f.color),c.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(c,f){c.opacity.value=f.opacity,f.color&&c.diffuse.value.copy(f.color),f.emissive&&c.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(c.map.value=f.map,e(f.map,c.mapTransform)),f.alphaMap&&(c.alphaMap.value=f.alphaMap,e(f.alphaMap,c.alphaMapTransform)),f.bumpMap&&(c.bumpMap.value=f.bumpMap,e(f.bumpMap,c.bumpMapTransform),c.bumpScale.value=f.bumpScale,f.side===Ye&&(c.bumpScale.value*=-1)),f.normalMap&&(c.normalMap.value=f.normalMap,e(f.normalMap,c.normalMapTransform),c.normalScale.value.copy(f.normalScale),f.side===Ye&&c.normalScale.value.negate()),f.displacementMap&&(c.displacementMap.value=f.displacementMap,e(f.displacementMap,c.displacementMapTransform),c.displacementScale.value=f.displacementScale,c.displacementBias.value=f.displacementBias),f.emissiveMap&&(c.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,c.emissiveMapTransform)),f.specularMap&&(c.specularMap.value=f.specularMap,e(f.specularMap,c.specularMapTransform)),f.alphaTest>0&&(c.alphaTest.value=f.alphaTest);let M=t.get(f),b=M.envMap,y=M.envMapRotation;b&&(c.envMap.value=b,Pi.copy(y),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),c.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Pi)),c.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=f.reflectivity,c.ior.value=f.ior,c.refractionRatio.value=f.refractionRatio),f.lightMap&&(c.lightMap.value=f.lightMap,c.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,c.lightMapTransform)),f.aoMap&&(c.aoMap.value=f.aoMap,c.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,c.aoMapTransform))}function o(c,f){c.diffuse.value.copy(f.color),c.opacity.value=f.opacity,f.map&&(c.map.value=f.map,e(f.map,c.mapTransform))}function a(c,f){c.dashSize.value=f.dashSize,c.totalSize.value=f.dashSize+f.gapSize,c.scale.value=f.scale}function l(c,f,M,b){c.diffuse.value.copy(f.color),c.opacity.value=f.opacity,c.size.value=f.size*M,c.scale.value=b*.5,f.map&&(c.map.value=f.map,e(f.map,c.uvTransform)),f.alphaMap&&(c.alphaMap.value=f.alphaMap,e(f.alphaMap,c.alphaMapTransform)),f.alphaTest>0&&(c.alphaTest.value=f.alphaTest)}function h(c,f){c.diffuse.value.copy(f.color),c.opacity.value=f.opacity,c.rotation.value=f.rotation,f.map&&(c.map.value=f.map,e(f.map,c.mapTransform)),f.alphaMap&&(c.alphaMap.value=f.alphaMap,e(f.alphaMap,c.alphaMapTransform)),f.alphaTest>0&&(c.alphaTest.value=f.alphaTest)}function u(c,f){c.specular.value.copy(f.specular),c.shininess.value=Math.max(f.shininess,1e-4)}function p(c,f){f.gradientMap&&(c.gradientMap.value=f.gradientMap)}function m(c,f){c.metalness.value=f.metalness,f.metalnessMap&&(c.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,c.metalnessMapTransform)),c.roughness.value=f.roughness,f.roughnessMap&&(c.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,c.roughnessMapTransform)),f.envMap&&(c.envMapIntensity.value=f.envMapIntensity)}function g(c,f,M){c.ior.value=f.ior,f.sheen>0&&(c.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),c.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(c.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,c.sheenColorMapTransform)),f.sheenRoughnessMap&&(c.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,c.sheenRoughnessMapTransform))),f.clearcoat>0&&(c.clearcoat.value=f.clearcoat,c.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(c.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,c.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(c.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&c.clearcoatNormalScale.value.negate())),f.dispersion>0&&(c.dispersion.value=f.dispersion),f.iridescence>0&&(c.iridescence.value=f.iridescence,c.iridescenceIOR.value=f.iridescenceIOR,c.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(c.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,c.iridescenceMapTransform)),f.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),f.transmission>0&&(c.transmission.value=f.transmission,c.transmissionSamplerMap.value=M.texture,c.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(c.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,c.transmissionMapTransform)),c.thickness.value=f.thickness,f.thicknessMap&&(c.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=f.attenuationDistance,c.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(c.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(c.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=f.specularIntensity,c.specularColor.value.copy(f.specularColor),f.specularColorMap&&(c.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,c.specularColorMapTransform)),f.specularIntensityMap&&(c.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,c.specularIntensityMapTransform))}function x(c,f){f.matcap&&(c.matcap.value=f.matcap)}function _(c,f){let M=t.get(f).light;c.referencePosition.value.setFromMatrixPosition(M.matrixWorld),c.nearDistance.value=M.shadow.camera.near,c.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function h(M,b){let y=s[M.id];y===void 0&&(x(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",c));let C=b.program;n.updateUBOMapping(M,C);let T=t.render.frame;r[M.id]!==T&&(m(M),r[M.id]=T)}function u(M){let b=p();M.__bindingPointIndex=b;let y=i.createBuffer(),C=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function p(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){let b=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,D=y.length;T<D;T++){let H=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,v=H.length;E<v;E++){let d=H[E];if(g(d,T,E,C)===!0){let w=d.__offset,I=Array.isArray(d.value)?d.value:[d.value],G=0;for(let R=0;R<I.length;R++){let P=I[R],B=_(P);typeof P=="number"||typeof P=="boolean"?(d.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,w+G,d.__data)):P.isMatrix3?(d.__data[0]=P.elements[0],d.__data[1]=P.elements[1],d.__data[2]=P.elements[2],d.__data[3]=0,d.__data[4]=P.elements[3],d.__data[5]=P.elements[4],d.__data[6]=P.elements[5],d.__data[7]=0,d.__data[8]=P.elements[6],d.__data[9]=P.elements[7],d.__data[10]=P.elements[8],d.__data[11]=0):(P.toArray(d.__data,G),G+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,d.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(M,b,y,C){let T=M.value,D=b+"_"+y;if(C[D]===void 0)return typeof T=="number"||typeof T=="boolean"?C[D]=T:C[D]=T.clone(),!0;{let H=C[D];if(typeof T=="number"||typeof T=="boolean"){if(H!==T)return C[D]=T,!0}else if(H.equals(T)===!1)return H.copy(T),!0}return!1}function x(M){let b=M.uniforms,y=0,C=16;for(let D=0,H=b.length;D<H;D++){let E=Array.isArray(b[D])?b[D]:[b[D]];for(let v=0,d=E.length;v<d;v++){let w=E[v],I=Array.isArray(w.value)?w.value:[w.value];for(let G=0,R=I.length;G<R;G++){let P=I[G],B=_(P),V=y%C,tt=V%B.boundary,W=V+tt;y+=tt,W!==0&&C-W<B.storage&&(y+=C-W),w.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=y,y+=B.storage}}}let T=y%C;return T>0&&(y+=C-T),M.__size=y,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function c(M){let b=M.target;b.removeEventListener("dispose",c);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}var _o=class{constructor(t={}){let{canvas:e=fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=new Uint32Array(4),_=new Int32Array(4),c=null,f=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Xe;let T=0,D=0,H=null,E=-1,v=null,d=new Ee,w=new Ee,I=null,G=new re(0),R=0,P=e.width,B=e.height,V=1,tt=null,W=null,Y=new Ee(0,0,P,B),X=new Ee(0,0,P,B),k=!1,Z=new is,et=!1,A=!1,N=new xe,Q=new $,ut=new Ee,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function _t(){return H===null?V:1}let L=n;function nt(U,ht){return e.getContext(U,ht)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){let ht="webgl2";if(L=nt(ht,U),L===null)throw nt(ht)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Mt,F,q,J,ot,j,yt,mt,z,S,O,st,ct,ft,Ft,Et,zt,It,bt,Rt,Lt,Gt,Ut,Kt;function it(){Mt=new rm(L),Mt.init(),Gt=new Ng(L,Mt),F=new Qp(L,Mt,t,Gt),q=new zg(L,Mt),F.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),J=new lm(L),ot=new Mg,j=new Ug(L,Mt,q,ot,F,Gt,J),yt=new tm(y),mt=new sm(y),z=new pf(L),Ut=new $p(L,z),S=new am(L,z,J,Ut),O=new hm(L,S,z,J),bt=new cm(L,F,j),Et=new jp(ot),st=new vg(y,yt,mt,Mt,F,Ut,Et),ct=new kg(y,ot),ft=new bg,Ft=new Rg(Mt),It=new Jp(y,yt,mt,q,O,g,l),zt=new Lg(y,O,F),Kt=new Vg(L,J,F,q),Rt=new Kp(L,Mt,J),Lt=new om(L,Mt,J),J.programs=st.programs,y.capabilities=F,y.extensions=Mt,y.properties=ot,y.renderLists=ft,y.shadowMap=zt,y.state=q,y.info=J}it();let vt=new Wl(y,L);this.xr=vt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let U=Mt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Mt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(U){U!==void 0&&(V=U,this.setSize(P,B,!1))},this.getSize=function(U){return U.set(P,B)},this.setSize=function(U,ht,gt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=U,B=ht,e.width=Math.floor(U*V),e.height=Math.floor(ht*V),gt===!0&&(e.style.width=U+"px",e.style.height=ht+"px"),this.setViewport(0,0,U,ht)},this.getDrawingBufferSize=function(U){return U.set(P*V,B*V).floor()},this.setDrawingBufferSize=function(U,ht,gt){P=U,B=ht,V=gt,e.width=Math.floor(U*gt),e.height=Math.floor(ht*gt),this.setViewport(0,0,U,ht)},this.getCurrentViewport=function(U){return U.copy(d)},this.getViewport=function(U){return U.copy(Y)},this.setViewport=function(U,ht,gt,xt){U.isVector4?Y.set(U.x,U.y,U.z,U.w):Y.set(U,ht,gt,xt),q.viewport(d.copy(Y).multiplyScalar(V).round())},this.getScissor=function(U){return U.copy(X)},this.setScissor=function(U,ht,gt,xt){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,ht,gt,xt),q.scissor(w.copy(X).multiplyScalar(V).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(U){q.setScissorTest(k=U)},this.setOpaqueSort=function(U){tt=U},this.setTransparentSort=function(U){W=U},this.getClearColor=function(U){return U.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(U=!0,ht=!0,gt=!0){let xt=0;if(U){let dt=!1;if(H!==null){let Nt=H.texture.format;dt=Nt===Oa||Nt===Fa||Nt===Na}if(dt){let Nt=H.texture.type,Vt=Nt===Sn||Nt===fi||Nt===ss||Nt===as||Nt===Da||Nt===za,Zt=It.getClearColor(),qt=It.getClearAlpha(),K=Zt.r,at=Zt.g,rt=Zt.b;Vt?(x[0]=K,x[1]=at,x[2]=rt,x[3]=qt,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=K,_[1]=at,_[2]=rt,_[3]=qt,L.clearBufferiv(L.COLOR,0,_))}else xt|=L.COLOR_BUFFER_BIT}ht&&(xt|=L.DEPTH_BUFFER_BIT),gt&&(xt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),It.dispose(),ft.dispose(),Ft.dispose(),ot.dispose(),yt.dispose(),mt.dispose(),O.dispose(),Ut.dispose(),Kt.dispose(),st.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",ze),vt.removeEventListener("sessionend",En),pn.stop()};function Tt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let U=J.autoReset,ht=zt.enabled,gt=zt.autoUpdate,xt=zt.needsUpdate,dt=zt.type;it(),J.autoReset=U,zt.enabled=ht,zt.autoUpdate=gt,zt.needsUpdate=xt,zt.type=dt}function At(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function wt(U){let ht=U.target;ht.removeEventListener("dispose",wt),Xt(ht)}function Xt(U){Qt(U),ot.remove(U)}function Qt(U){let ht=ot.get(U).programs;ht!==void 0&&(ht.forEach(function(gt){st.releaseProgram(gt)}),U.isShaderMaterial&&st.releaseShaderCache(U))}this.renderBufferDirect=function(U,ht,gt,xt,dt,Nt){ht===null&&(ht=lt);let Vt=dt.isMesh&&dt.matrixWorld.determinant()<0,Zt=Co(U,ht,gt,xt,dt);q.setMaterial(xt,Vt);let qt=gt.index,K=1;if(xt.wireframe===!0){if(qt=S.getWireframeAttribute(gt),qt===void 0)return;K=2}let at=gt.drawRange,rt=gt.attributes.position,St=at.start*K,Ct=(at.start+at.count)*K;Nt!==null&&(St=Math.max(St,Nt.start*K),Ct=Math.min(Ct,(Nt.start+Nt.count)*K)),qt!==null?(St=Math.max(St,0),Ct=Math.min(Ct,qt.count)):rt!=null&&(St=Math.max(St,0),Ct=Math.min(Ct,rt.count));let Bt=Ct-St;if(Bt<0||Bt===1/0)return;Ut.setup(dt,xt,Zt,gt,qt);let Pt,$t=Rt;if(qt!==null&&(Pt=z.get(qt),$t=Lt,$t.setIndex(Pt)),dt.isMesh)xt.wireframe===!0?(q.setLineWidth(xt.wireframeLinewidth*_t()),$t.setMode(L.LINES)):$t.setMode(L.TRIANGLES);else if(dt.isLine){let Dt=xt.linewidth;Dt===void 0&&(Dt=1),q.setLineWidth(Dt*_t()),dt.isLineSegments?$t.setMode(L.LINES):dt.isLineLoop?$t.setMode(L.LINE_LOOP):$t.setMode(L.LINE_STRIP)}else dt.isPoints?$t.setMode(L.POINTS):dt.isSprite&&$t.setMode(L.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$t.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))$t.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let Dt=dt._multiDrawStarts,Wt=dt._multiDrawCounts,Yt=dt._multiDrawCount,ee=qt?z.get(qt).bytesPerElement:1,Jt=ot.get(xt).currentProgram.getUniforms();for(let ne=0;ne<Yt;ne++)Jt.setValue(L,"_gl_DrawID",ne),$t.render(Dt[ne]/ee,Wt[ne])}else if(dt.isInstancedMesh)$t.renderInstances(St,Bt,dt.count);else if(gt.isInstancedBufferGeometry){let Dt=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Wt=Math.min(gt.instanceCount,Dt);$t.renderInstances(St,Bt,Wt)}else $t.render(St,Bt)};function ue(U,ht,gt){U.transparent===!0&&U.side===Pn&&U.forceSinglePass===!1?(U.side=Ye,U.needsUpdate=!0,Un(U,ht,gt),U.side=Hn,U.needsUpdate=!0,Un(U,ht,gt),U.side=Pn):Un(U,ht,gt)}this.compile=function(U,ht,gt=null){gt===null&&(gt=U),f=Ft.get(gt),f.init(ht),b.push(f),gt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ht.layers)&&(f.pushLight(dt),dt.castShadow&&f.pushShadow(dt))}),U!==gt&&U.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ht.layers)&&(f.pushLight(dt),dt.castShadow&&f.pushShadow(dt))}),f.setupLights();let xt=new Set;return U.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Nt=dt.material;if(Nt)if(Array.isArray(Nt))for(let Vt=0;Vt<Nt.length;Vt++){let Zt=Nt[Vt];ue(Zt,gt,dt),xt.add(Zt)}else ue(Nt,gt,dt),xt.add(Nt)}),f=b.pop(),xt},this.compileAsync=function(U,ht,gt=null){let xt=this.compile(U,ht,gt);return new Promise(dt=>{function Nt(){if(xt.forEach(function(Vt){ot.get(Vt).currentProgram.isReady()&&xt.delete(Vt)}),xt.size===0){dt(U);return}setTimeout(Nt,10)}Mt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Ht=null;function an(U){Ht&&Ht(U)}function ze(){pn.stop()}function En(){pn.start()}let pn=new kh;pn.setAnimationLoop(an),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(U){Ht=U,vt.setAnimationLoop(U),U===null?pn.stop():pn.start()},vt.addEventListener("sessionstart",ze),vt.addEventListener("sessionend",En),this.render=function(U,ht){if(ht!==void 0&&ht.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(ht),ht=vt.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,ht,H),f=Ft.get(U,b.length),f.init(ht),b.push(f),N.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),Z.setFromProjectionMatrix(N,vn,ht.reversedDepth),A=this.localClippingEnabled,et=Et.init(this.clippingPlanes,A),c=ft.get(U,M.length),c.init(),M.push(c),vt.enabled===!0&&vt.isPresenting===!0){let Nt=y.xr.getDepthSensingMesh();Nt!==null&&mn(Nt,ht,-1/0,y.sortObjects)}mn(U,ht,0,y.sortObjects),c.finish(),y.sortObjects===!0&&c.sort(tt,W),pt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,pt&&It.addToRenderList(c,U),this.info.render.frame++,et===!0&&Et.beginShadows();let gt=f.state.shadowsArray;zt.render(gt,U,ht),et===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let xt=c.opaque,dt=c.transmissive;if(f.setupLights(),ht.isArrayCamera){let Nt=ht.cameras;if(dt.length>0)for(let Vt=0,Zt=Nt.length;Vt<Zt;Vt++){let qt=Nt[Vt];wr(xt,dt,U,qt)}pt&&It.render(U);for(let Vt=0,Zt=Nt.length;Vt<Zt;Vt++){let qt=Nt[Vt];br(c,U,qt,qt.viewport)}}else dt.length>0&&wr(xt,dt,U,ht),pt&&It.render(U),br(c,U,ht);H!==null&&D===0&&(j.updateMultisampleRenderTarget(H),j.updateRenderTargetMipmap(H)),U.isScene===!0&&U.onAfterRender(y,U,ht),Ut.resetDefaultState(),E=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],et===!0&&Et.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?c=M[M.length-1]:c=null};function mn(U,ht,gt,xt){if(U.visible===!1)return;if(U.layers.test(ht.layers)){if(U.isGroup)gt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ht);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Z.intersectsSprite(U)){xt&&ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(N);let Vt=O.update(U),Zt=U.material;Zt.visible&&c.push(U,Vt,Zt,gt,ut.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Z.intersectsObject(U))){let Vt=O.update(U),Zt=U.material;if(xt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ut.copy(U.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ut.copy(Vt.boundingSphere.center)),ut.applyMatrix4(U.matrixWorld).applyMatrix4(N)),Array.isArray(Zt)){let qt=Vt.groups;for(let K=0,at=qt.length;K<at;K++){let rt=qt[K],St=Zt[rt.materialIndex];St&&St.visible&&c.push(U,Vt,St,gt,ut.z,rt)}}else Zt.visible&&c.push(U,Vt,Zt,gt,ut.z,null)}}let Nt=U.children;for(let Vt=0,Zt=Nt.length;Vt<Zt;Vt++)mn(Nt[Vt],ht,gt,xt)}function br(U,ht,gt,xt){let dt=U.opaque,Nt=U.transmissive,Vt=U.transparent;f.setupLightsView(gt),et===!0&&Et.setGlobalState(y.clippingPlanes,gt),xt&&q.viewport(d.copy(xt)),dt.length>0&&gn(dt,ht,gt),Nt.length>0&&gn(Nt,ht,gt),Vt.length>0&&gn(Vt,ht,gt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function wr(U,ht,gt,xt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xt.id]===void 0&&(f.state.transmissionRenderTarget[xt.id]=new An(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?rs:Sn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Nt=f.state.transmissionRenderTarget[xt.id],Vt=xt.viewport||d;Nt.setSize(Vt.z*y.transmissionResolutionScale,Vt.w*y.transmissionResolutionScale);let Zt=y.getRenderTarget(),qt=y.getActiveCubeFace(),K=y.getActiveMipmapLevel();y.setRenderTarget(Nt),y.getClearColor(G),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear(),pt&&It.render(gt);let at=y.toneMapping;y.toneMapping=Jn;let rt=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),f.setupLightsView(xt),et===!0&&Et.setGlobalState(y.clippingPlanes,xt),gn(U,gt,xt),j.updateMultisampleRenderTarget(Nt),j.updateRenderTargetMipmap(Nt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Ct=0,Bt=ht.length;Ct<Bt;Ct++){let Pt=ht[Ct],$t=Pt.object,Dt=Pt.geometry,Wt=Pt.material,Yt=Pt.group;if(Wt.side===Pn&&$t.layers.test(xt.layers)){let ee=Wt.side;Wt.side=Ye,Wt.needsUpdate=!0,Er($t,gt,xt,Dt,Wt,Yt),Wt.side=ee,Wt.needsUpdate=!0,St=!0}}St===!0&&(j.updateMultisampleRenderTarget(Nt),j.updateRenderTargetMipmap(Nt))}y.setRenderTarget(Zt,qt,K),y.setClearColor(G,R),rt!==void 0&&(xt.viewport=rt),y.toneMapping=at}function gn(U,ht,gt){let xt=ht.isScene===!0?ht.overrideMaterial:null;for(let dt=0,Nt=U.length;dt<Nt;dt++){let Vt=U[dt],Zt=Vt.object,qt=Vt.geometry,K=Vt.group,at=Vt.material;at.allowOverride===!0&&xt!==null&&(at=xt),Zt.layers.test(gt.layers)&&Er(Zt,ht,gt,qt,at,K)}}function Er(U,ht,gt,xt,dt,Nt){U.onBeforeRender(y,ht,gt,xt,dt,Nt),U.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),dt.onBeforeRender(y,ht,gt,xt,U,Nt),dt.transparent===!0&&dt.side===Pn&&dt.forceSinglePass===!1?(dt.side=Ye,dt.needsUpdate=!0,y.renderBufferDirect(gt,ht,xt,dt,U,Nt),dt.side=Hn,dt.needsUpdate=!0,y.renderBufferDirect(gt,ht,xt,dt,U,Nt),dt.side=Pn):y.renderBufferDirect(gt,ht,xt,dt,U,Nt),U.onAfterRender(y,ht,gt,xt,dt,Nt)}function Un(U,ht,gt){ht.isScene!==!0&&(ht=lt);let xt=ot.get(U),dt=f.state.lights,Nt=f.state.shadowsArray,Vt=dt.state.version,Zt=st.getParameters(U,dt.state,Nt,ht,gt),qt=st.getProgramCacheKey(Zt),K=xt.programs;xt.environment=U.isMeshStandardMaterial?ht.environment:null,xt.fog=ht.fog,xt.envMap=(U.isMeshStandardMaterial?mt:yt).get(U.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&U.envMap===null?ht.environmentRotation:U.envMapRotation,K===void 0&&(U.addEventListener("dispose",wt),K=new Map,xt.programs=K);let at=K.get(qt);if(at!==void 0){if(xt.currentProgram===at&&xt.lightsStateVersion===Vt)return Tr(U,Zt),at}else Zt.uniforms=st.getUniforms(U),U.onBeforeCompile(Zt,y),at=st.acquireProgram(Zt,qt),K.set(qt,at),xt.uniforms=Zt.uniforms;let rt=xt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(rt.clippingPlanes=Et.uniform),Tr(U,Zt),xt.needsLights=Io(U),xt.lightsStateVersion=Vt,xt.needsLights&&(rt.ambientLightColor.value=dt.state.ambient,rt.lightProbe.value=dt.state.probe,rt.directionalLights.value=dt.state.directional,rt.directionalLightShadows.value=dt.state.directionalShadow,rt.spotLights.value=dt.state.spot,rt.spotLightShadows.value=dt.state.spotShadow,rt.rectAreaLights.value=dt.state.rectArea,rt.ltc_1.value=dt.state.rectAreaLTC1,rt.ltc_2.value=dt.state.rectAreaLTC2,rt.pointLights.value=dt.state.point,rt.pointLightShadows.value=dt.state.pointShadow,rt.hemisphereLights.value=dt.state.hemi,rt.directionalShadowMap.value=dt.state.directionalShadowMap,rt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,rt.spotShadowMap.value=dt.state.spotShadowMap,rt.spotLightMatrix.value=dt.state.spotLightMatrix,rt.spotLightMap.value=dt.state.spotLightMap,rt.pointShadowMap.value=dt.state.pointShadowMap,rt.pointShadowMatrix.value=dt.state.pointShadowMatrix),xt.currentProgram=at,xt.uniformsList=null,at}function ys(U){if(U.uniformsList===null){let ht=U.currentProgram.getUniforms();U.uniformsList=us.seqWithValue(ht.seq,U.uniforms)}return U.uniformsList}function Tr(U,ht){let gt=ot.get(U);gt.outputColorSpace=ht.outputColorSpace,gt.batching=ht.batching,gt.batchingColor=ht.batchingColor,gt.instancing=ht.instancing,gt.instancingColor=ht.instancingColor,gt.instancingMorph=ht.instancingMorph,gt.skinning=ht.skinning,gt.morphTargets=ht.morphTargets,gt.morphNormals=ht.morphNormals,gt.morphColors=ht.morphColors,gt.morphTargetsCount=ht.morphTargetsCount,gt.numClippingPlanes=ht.numClippingPlanes,gt.numIntersection=ht.numClipIntersection,gt.vertexAlphas=ht.vertexAlphas,gt.vertexTangents=ht.vertexTangents,gt.toneMapping=ht.toneMapping}function Co(U,ht,gt,xt,dt){ht.isScene!==!0&&(ht=lt),j.resetTextureUnits();let Nt=ht.fog,Vt=xt.isMeshStandardMaterial?ht.environment:null,Zt=H===null?y.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ei,qt=(xt.isMeshStandardMaterial?mt:yt).get(xt.envMap||Vt),K=xt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,at=!!gt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),rt=!!gt.morphAttributes.position,St=!!gt.morphAttributes.normal,Ct=!!gt.morphAttributes.color,Bt=Jn;xt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let Pt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,$t=Pt!==void 0?Pt.length:0,Dt=ot.get(xt),Wt=f.state.lights;if(et===!0&&(A===!0||U!==v)){let be=U===v&&xt.id===E;Et.setState(xt,U,be)}let Yt=!1;xt.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Wt.state.version||Dt.outputColorSpace!==Zt||dt.isBatchedMesh&&Dt.batching===!1||!dt.isBatchedMesh&&Dt.batching===!0||dt.isBatchedMesh&&Dt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Dt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Dt.instancing===!1||!dt.isInstancedMesh&&Dt.instancing===!0||dt.isSkinnedMesh&&Dt.skinning===!1||!dt.isSkinnedMesh&&Dt.skinning===!0||dt.isInstancedMesh&&Dt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Dt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Dt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Dt.instancingMorph===!1&&dt.morphTexture!==null||Dt.envMap!==qt||xt.fog===!0&&Dt.fog!==Nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Et.numPlanes||Dt.numIntersection!==Et.numIntersection)||Dt.vertexAlphas!==K||Dt.vertexTangents!==at||Dt.morphTargets!==rt||Dt.morphNormals!==St||Dt.morphColors!==Ct||Dt.toneMapping!==Bt||Dt.morphTargetsCount!==$t)&&(Yt=!0):(Yt=!0,Dt.__version=xt.version);let ee=Dt.currentProgram;Yt===!0&&(ee=Un(xt,ht,dt));let Jt=!1,ne=!1,ie=!1,te=ee.getUniforms(),jt=Dt.uniforms;if(q.useProgram(ee.program)&&(Jt=!0,ne=!0,ie=!0),xt.id!==E&&(E=xt.id,ne=!0),Jt||v!==U){q.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),te.setValue(L,"projectionMatrix",U.projectionMatrix),te.setValue(L,"viewMatrix",U.matrixWorldInverse);let we=te.map.cameraPosition;we!==void 0&&we.setValue(L,Q.setFromMatrixPosition(U.matrixWorld)),F.logarithmicDepthBuffer&&te.setValue(L,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&te.setValue(L,"isOrthographic",U.isOrthographicCamera===!0),v!==U&&(v=U,ne=!0,ie=!0)}if(dt.isSkinnedMesh){te.setOptional(L,dt,"bindMatrix"),te.setOptional(L,dt,"bindMatrixInverse");let be=dt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),te.setValue(L,"boneTexture",be.boneTexture,j))}dt.isBatchedMesh&&(te.setOptional(L,dt,"batchingTexture"),te.setValue(L,"batchingTexture",dt._matricesTexture,j),te.setOptional(L,dt,"batchingIdTexture"),te.setValue(L,"batchingIdTexture",dt._indirectTexture,j),te.setOptional(L,dt,"batchingColorTexture"),dt._colorsTexture!==null&&te.setValue(L,"batchingColorTexture",dt._colorsTexture,j));let fe=gt.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0)&&bt.update(dt,gt,ee),(ne||Dt.receiveShadow!==dt.receiveShadow)&&(Dt.receiveShadow=dt.receiveShadow,te.setValue(L,"receiveShadow",dt.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(jt.envMap.value=qt,jt.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&ht.environment!==null&&(jt.envMapIntensity.value=ht.environmentIntensity),ne&&(te.setValue(L,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Ro(jt,ie),Nt&&xt.fog===!0&&ct.refreshFogUniforms(jt,Nt),ct.refreshMaterialUniforms(jt,xt,V,B,f.state.transmissionRenderTarget[U.id]),us.upload(L,ys(Dt),jt,j)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(us.upload(L,ys(Dt),jt,j),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&te.setValue(L,"center",dt.center),te.setValue(L,"modelViewMatrix",dt.modelViewMatrix),te.setValue(L,"normalMatrix",dt.normalMatrix),te.setValue(L,"modelMatrix",dt.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){let be=xt.uniformsGroups;for(let we=0,De=be.length;we<De;we++){let Se=be[we];Kt.update(Se,ee),Kt.bind(Se,ee)}}return ee}function Ro(U,ht){U.ambientLightColor.needsUpdate=ht,U.lightProbe.needsUpdate=ht,U.directionalLights.needsUpdate=ht,U.directionalLightShadows.needsUpdate=ht,U.pointLights.needsUpdate=ht,U.pointLightShadows.needsUpdate=ht,U.spotLights.needsUpdate=ht,U.spotLightShadows.needsUpdate=ht,U.rectAreaLights.needsUpdate=ht,U.hemisphereLights.needsUpdate=ht}function Io(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(U,ht,gt){let xt=ot.get(U);xt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),ot.get(U.texture).__webglTexture=ht,ot.get(U.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:gt,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ht){let gt=ot.get(U);gt.__webglFramebuffer=ht,gt.__useDefaultFramebuffer=ht===void 0};let Po=L.createFramebuffer();this.setRenderTarget=function(U,ht=0,gt=0){H=U,T=ht,D=gt;let xt=!0,dt=null,Nt=!1,Vt=!1;if(U){let qt=ot.get(U);if(qt.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(L.FRAMEBUFFER,null),xt=!1;else if(qt.__webglFramebuffer===void 0)j.setupRenderTarget(U);else if(qt.__hasExternalTextures)j.rebindTextures(U,ot.get(U.texture).__webglTexture,ot.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let rt=U.depthTexture;if(qt.__boundDepthTexture!==rt){if(rt!==null&&ot.has(rt)&&(U.width!==rt.image.width||U.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(U)}}let K=U.texture;(K.isData3DTexture||K.isDataArrayTexture||K.isCompressedArrayTexture)&&(Vt=!0);let at=ot.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(at[ht])?dt=at[ht][gt]:dt=at[ht],Nt=!0):U.samples>0&&j.useMultisampledRTT(U)===!1?dt=ot.get(U).__webglMultisampledFramebuffer:Array.isArray(at)?dt=at[gt]:dt=at,d.copy(U.viewport),w.copy(U.scissor),I=U.scissorTest}else d.copy(Y).multiplyScalar(V).floor(),w.copy(X).multiplyScalar(V).floor(),I=k;if(gt!==0&&(dt=Po),q.bindFramebuffer(L.FRAMEBUFFER,dt)&&xt&&q.drawBuffers(U,dt),q.viewport(d),q.scissor(w),q.setScissorTest(I),Nt){let qt=ot.get(U.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+ht,qt.__webglTexture,gt)}else if(Vt){let qt=ht;for(let K=0;K<U.textures.length;K++){let at=ot.get(U.textures[K]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+K,at.__webglTexture,gt,qt)}}else if(U!==null&&gt!==0){let qt=ot.get(U.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,gt)}E=-1},this.readRenderTargetPixels=function(U,ht,gt,xt,dt,Nt,Vt,Zt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ot.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt){q.bindFramebuffer(L.FRAMEBUFFER,qt);try{let K=U.textures[Zt],at=K.format,rt=K.type;if(!F.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=U.width-xt&&gt>=0&&gt<=U.height-dt&&(U.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Zt),L.readPixels(ht,gt,xt,dt,Gt.convert(at),Gt.convert(rt),Nt))}finally{let K=H!==null?ot.get(H).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(U,ht,gt,xt,dt,Nt,Vt,Zt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ot.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt)if(ht>=0&&ht<=U.width-xt&&gt>=0&&gt<=U.height-dt){q.bindFramebuffer(L.FRAMEBUFFER,qt);let K=U.textures[Zt],at=K.format,rt=K.type;if(!F.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,St),L.bufferData(L.PIXEL_PACK_BUFFER,Nt.byteLength,L.STREAM_READ),U.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Zt),L.readPixels(ht,gt,xt,dt,Gt.convert(at),Gt.convert(rt),0);let Ct=H!==null?ot.get(H).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,Ct);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dh(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,St),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Nt),L.deleteBuffer(St),L.deleteSync(Bt),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ht=null,gt=0){let xt=Math.pow(2,-gt),dt=Math.floor(U.image.width*xt),Nt=Math.floor(U.image.height*xt),Vt=ht!==null?ht.x:0,Zt=ht!==null?ht.y:0;j.setTexture2D(U,0),L.copyTexSubImage2D(L.TEXTURE_2D,gt,0,0,Vt,Zt,dt,Nt),q.unbindTexture()};let Ni=L.createFramebuffer(),Ar=L.createFramebuffer();this.copyTextureToTexture=function(U,ht,gt=null,xt=null,dt=0,Nt=null){Nt===null&&(dt!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Nt=dt,dt=0):Nt=0);let Vt,Zt,qt,K,at,rt,St,Ct,Bt,Pt=U.isCompressedTexture?U.mipmaps[Nt]:U.image;if(gt!==null)Vt=gt.max.x-gt.min.x,Zt=gt.max.y-gt.min.y,qt=gt.isBox3?gt.max.z-gt.min.z:1,K=gt.min.x,at=gt.min.y,rt=gt.isBox3?gt.min.z:0;else{let fe=Math.pow(2,-dt);Vt=Math.floor(Pt.width*fe),Zt=Math.floor(Pt.height*fe),U.isDataArrayTexture?qt=Pt.depth:U.isData3DTexture?qt=Math.floor(Pt.depth*fe):qt=1,K=0,at=0,rt=0}xt!==null?(St=xt.x,Ct=xt.y,Bt=xt.z):(St=0,Ct=0,Bt=0);let $t=Gt.convert(ht.format),Dt=Gt.convert(ht.type),Wt;ht.isData3DTexture?(j.setTexture3D(ht,0),Wt=L.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(j.setTexture2DArray(ht,0),Wt=L.TEXTURE_2D_ARRAY):(j.setTexture2D(ht,0),Wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ht.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ht.unpackAlignment);let Yt=L.getParameter(L.UNPACK_ROW_LENGTH),ee=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Jt=L.getParameter(L.UNPACK_SKIP_PIXELS),ne=L.getParameter(L.UNPACK_SKIP_ROWS),ie=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,K),L.pixelStorei(L.UNPACK_SKIP_ROWS,at),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rt);let te=U.isDataArrayTexture||U.isData3DTexture,jt=ht.isDataArrayTexture||ht.isData3DTexture;if(U.isDepthTexture){let fe=ot.get(U),be=ot.get(ht),we=ot.get(fe.__renderTarget),De=ot.get(be.__renderTarget);q.bindFramebuffer(L.READ_FRAMEBUFFER,we.__webglFramebuffer),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Se=0;Se<qt;Se++)te&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(U).__webglTexture,dt,rt+Se),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(ht).__webglTexture,Nt,Bt+Se)),L.blitFramebuffer(K,at,Vt,Zt,St,Ct,Vt,Zt,L.DEPTH_BUFFER_BIT,L.NEAREST);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(dt!==0||U.isRenderTargetTexture||ot.has(U)){let fe=ot.get(U),be=ot.get(ht);q.bindFramebuffer(L.READ_FRAMEBUFFER,Ni),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ar);for(let we=0;we<qt;we++)te?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.__webglTexture,dt,rt+we):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,dt),jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,Nt,Bt+we):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,Nt),dt!==0?L.blitFramebuffer(K,at,Vt,Zt,St,Ct,Vt,Zt,L.COLOR_BUFFER_BIT,L.NEAREST):jt?L.copyTexSubImage3D(Wt,Nt,St,Ct,Bt+we,K,at,Vt,Zt):L.copyTexSubImage2D(Wt,Nt,St,Ct,K,at,Vt,Zt);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else jt?U.isDataTexture||U.isData3DTexture?L.texSubImage3D(Wt,Nt,St,Ct,Bt,Vt,Zt,qt,$t,Dt,Pt.data):ht.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,Nt,St,Ct,Bt,Vt,Zt,qt,$t,Pt.data):L.texSubImage3D(Wt,Nt,St,Ct,Bt,Vt,Zt,qt,$t,Dt,Pt):U.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Nt,St,Ct,Vt,Zt,$t,Dt,Pt.data):U.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Nt,St,Ct,Pt.width,Pt.height,$t,Pt.data):L.texSubImage2D(L.TEXTURE_2D,Nt,St,Ct,Vt,Zt,$t,Dt,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Yt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ie),Nt===0&&ht.generateMipmaps&&L.generateMipmap(Wt),q.unbindTexture()},this.initRenderTarget=function(U){ot.get(U).__webglFramebuffer===void 0&&j.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?j.setTextureCube(U,0):U.isData3DTexture?j.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?j.setTexture2DArray(U,0):j.setTexture2D(U,0),q.unbindTexture()},this.resetState=function(){T=0,D=0,H=null,q.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var un=.5666666666666667,mi=16.75,So=21.25,ur=.23,zi=-1,ql=0,Ui=1,Xh=1/Math.sqrt(1+un*un),Ge=(i,t,e)=>Math.min(Math.max(i,t),e),di=i=>Math.floor(i/12);function hr(i,t,e,n){i.x=t.x,i.y=t.y,i.z=t.z,i.h=t.h,i.r=t.r||0,i.w=t.w??2*i.r,i.d=t.d??2*i.r,i.yaw=t.yaw||0,i.tag=t.tag==="casing"?"trim":t.tag,i.grip=!!t.grip,i.roof=t.roof!==!1,i.camera=t.camera!==!1,i.player=t.player!==!1,i.vx=t.vx||0,i.vy=t.vy||0,i.vz=t.vz||0,i.omega=t.omega||0,i.portal=t.portal||0,i.id=e,i.dynamic=n,i.cos=i.yaw?Math.cos(i.yaw):1,i.sin=i.yaw?Math.sin(i.yaw):0;let s=Math.abs(i.cos),r=Math.abs(i.sin),o=i.r||(s*i.w+r*i.d)*.5,a=i.r||(r*i.w+s*i.d)*.5;if(i.minX=i.x-o,i.maxX=i.x+o,i.minY=i.y-i.h*.5,i.maxY=i.y+i.h*.5,i.minZ=i.z-a,i.maxZ=i.z+a,i.stairs=i.tag==="stairs",i.stairs&&(i.minY=-2.55-ur),i.slope=t.slope||0,i.slope){let l=Math.abs(i.slope)*i.d*.5;i.maxY+=l,i.minY-=l}return i.stamp=0,i}function fr(i,t,e){if(i.slope){let n=(t-i.x)*i.sin+(e-i.z)*i.cos;return i.y+i.h*.5+i.slope*Ge(n,-i.d*.5,i.d*.5)}return i.stairs?Ge((mi-t)*un,-2.55,0):i.maxY}function Gg(i,t,e){return i?.slope?e.set(i.slope*i.sin,0,i.slope*i.cos):i?.stairs&&t>mi&&t<So?e.set(-un,0,0):null}function Yl(i,t,e,n=0){if(i.slope){let s=(t-i.x)*i.sin+(e-i.z)*i.cos-Math.sign(i.slope)*n;return i.y-i.h*.5+i.slope*Ge(s,-i.d*.5,i.d*.5)}return i.stairs?fr(i,t+n,e)-ur:i.minY}function Zl(i,t,e,n){let s=i.cos,r=i.sin,o=(t-i.x)*s-(e-i.z)*r,a=(t-i.x)*r+(e-i.z)*s,l=i.r?0:i.w*.5,h=i.r?0:i.d*.5,u=n+(i.r||0),p=Math.abs(o)-l,m=Math.abs(a)-h;if(p>=u-1e-9||m>=u-1e-9)return null;let g=o<0?-1:1,x=a<0?-1:1;if(p<=0||m<=0)return p>m?{nx:s*g,nz:-r*g,depth:u-p}:{nx:r*x,nz:s*x,depth:u-m};let _=Math.sqrt(p*p+m*m);return _>=u-1e-9?null:{nx:(s*g*p+r*x*m)/_,nz:(s*x*m-r*g*p)/_,depth:u-_}}function ds(i,t,e,n,s,r,o,a,l,h,u=ql){let p=i.cos,m=i.sin,g=(t.x-i.x)*p-(t.z-i.z)*m,x=(t.x-i.x)*m+(t.z-i.z)*p,_=e*p-s*m,c=e*m+s*p,f=i.r?0:i.w*.5,M=i.r?0:i.d*.5,b=r+(i.r||0),y=f+b,C=M+b,T=i.stairs?ur:i.h,D=(u===zi?i.maxY-T:i.minY)-o,H=u===Ui?i.minY+T:i.maxY,E=-1/0,v=-1/0,d=-1/0,w=-1/0,I=1/0,G=0;if(Math.abs(_)<1e-9){if(Math.abs(g)>=y-1e-9)return null}else{let W=_>0?-y:y;E=(W-g)/_,I=(-W-g)/_}if(Math.abs(c)<1e-9){if(Math.abs(x)>=C-1e-9)return null}else{let W=c>0?-C:C;d=(W-x)/c,I=Math.min(I,(-W-x)/c)}if(Math.abs(n)<1e-9){if(t.y<=D+1e-9||t.y>=H-1e-9)return null}else v=((n>0?D:H)-t.y)/n,I=Math.min(I,((n>0?H:D)-t.y)/n);if(i.stairs||i.slope){let W=i.stairs?t.y+(t.x-mi)*un:t.y-i.y-i.h*.5-i.slope*x;G=i.stairs?n+e*un:n-i.slope*c;let Y=u===zi?-1/0:-T-o-r*(i.stairs?un:Math.abs(i.slope)),X=u===Ui?1/0:0;if(Math.abs(G)<1e-9){if(W<=Y+1e-9||W>=X-1e-9)return null}else w=((G>0?Y:X)-W)/G,I=Math.min(I,((G>0?X:Y)-W)/G)}let R=Math.max(E,d,v,w),P=Math.max(a,R);if(P>l+1e-9||P>=I-1e-9)return null;let B=0,V=0,tt=0;if(b>0){let W=g+_*P,Y=x+c*P,X=W-Ge(W,-f,f),k=Y-Ge(Y,-M,M),Z=X*X+k*k-b*b;if(Z>=-1e-9*b){let et=X*_+k*c;if(et>=-1e-9*b)return null;if(Z>0&&(i.r||X&&k)){let A=_*_+c*c,N=et*et-A*Z;if(N<=A*b*1e-9)return null;let Q=Z/(-et+Math.sqrt(N));if(P+=Q,P>l+1e-9||P>=I-1e-9)return null;X+=_*Q,k+=c*Q}B=X/b,V=k/b}}if(h)return!0;if(!B&&!V){if(R<a-1e-9)return null;if(R===v)tt=n>0?-1:1;else if(R===w){if(tt=G>0?-1:1,i.stairs)return{t:Math.min(P,l),nx:un*tt*Xh,ny:tt*Xh,nz:0};tt/=Math.sqrt(1+i.slope*i.slope),V=-i.slope*tt}else R===E?B=_>0?-1:1:V=c>0?-1:1}return{t:Math.min(P,l),nx:B*p+V*m,ny:tt,nz:V*p-B*m}}function Wg(i,t,e,n,s){let r=e.x-t.x,o=e.y-t.y,a=e.z-t.z;if(!i.stairs&&!i.slope)return ds(i,t,r,o,a,n,s,0,1,!1);if(t.y<fr(i,t.x,t.z)-1e-9&&t.y+s>Yl(i,t.x,t.z,n)+1e-9&&Zl(i,t.x,t.z,n))return null;let l=null;for(let h=zi;h<=Ui;++h){let u=ds(i,t,r,o,a,n,s,0,1,!1,h);u&&(!l||u.t<l.t)&&(l=u)}return l}function Mo(i,t,e,n,s,r,o,a=ql){let l=i.cos,h=i.sin,u=(t.x-i.x)*l-(t.z-i.z)*h,p=(t.x-i.x)*h+(t.z-i.z)*l,m=e*l-s*h,g=e*h+s*l,x=i.w*.5,_=i.d*.5,c=0,f=0;for(let M=0;M<20;++M){let b=u+m*c,y=p+g*c,C=t.y+n*c,T,D,H=C-Ge(C,i.minY,i.maxY);if(i.r){let d=Math.sqrt(b*b+y*y),w=d>i.r?1-i.r/d:0;T=b*w,D=y*w}else if(i.slope){let d=Ge(y,-_,_),w=i.y+i.slope*d;if(T=b-Ge(b,-x,x),D=y-d,H=C-Ge(C,w-i.h*.5,w+i.h*.5),H!==0){let I=C-i.y-(H>0?i.h:-i.h)*.5,G=Ge((y+i.slope*I)/(1+i.slope*i.slope),-_,_);D=y-G,H=I-i.slope*G}}else if(i.stairs){let d=b+i.x,w=a===zi?i.minX:a===Ui?So:mi,I=a===zi?mi:a===Ui?i.maxX:So,G=Ge(d,w,I),R=fr(i,G);if(T=d-G,D=y-Ge(y,-_,_),H=C-Ge(C,R-ur,R),a===ql&&H!==0){let P=H<0?C+ur:C,B=Ge((d-mi-P*un)/(1+un*un),0,So-mi);T=d-mi-B,H=P+B*un}}else T=b-Ge(b,-x,x),D=y-Ge(y,-_,_);let E=Math.sqrt(T*T+H*H+D*D),v=-(T*m+H*n+D*g);if(r===0&&E<=1e-9)return c;if(c===0&&(!i.player||i.dynamic&&E>1e-9)&&v<=1e-9)return o;if(E<r-1e-9*.5)return f;if(v<=0||(E>r&&(f=c+(E-r)*E/v),c+=(E-r+1e-9)*E/v,c>=o))return o}return f}var pi=64,Xg=48,qg=64;function Yg(i){if(i.length<=Xg)return{collect:(l,h,u,p,m)=>m(i)};let t=new Map,e=[];i.forEach((l,h)=>{if(![l.minX,l.maxX,l.minZ,l.maxZ].every(Number.isFinite)){e.push(h);return}let u=Math.floor(l.minX/pi),p=Math.floor(l.maxX/pi),m=Math.floor(l.minZ/pi),g=Math.floor(l.maxZ/pi);if((p-u+1)*(g-m+1)>4096){e.push(h);return}for(let x=m;x<=g;++x)for(let _=u;_<=p;++_){let c=x*65536+_,f=t.get(c);f||t.set(c,f=[]),f.push(h)}});let n=new Int32Array(i.length),s=[],r=[],o=0;function a(l,h,u,p,m){let g=Math.floor(l/pi),x=Math.floor(u/pi),_=Math.floor(h/pi),c=Math.floor(p/pi);if(!((x-g+1)*(c-_+1)<=qg))return m(i);++o===2147483647&&(n.fill(0),o=1),s.length=0;for(let f of e)n[f]=o,s.push(f);for(let f=_;f<=c;++f)for(let M=g;M<=x;++M){let b=t.get(f*65536+M);if(b)for(let y of b)n[y]!==o&&(n[y]=o,s.push(y))}s.sort((f,M)=>f-M),r.length=s.length;for(let f=0;f<s.length;++f)r[f]=i[s[f]];m(r),r.length=0}return{collect:a}}function qh(i,t){let e=i.shapes.map((R,P)=>hr({},R,P,!1)),n=new Map,s=[],r=[];for(let R of e){let P=di(R.minX),B=di(R.maxX),V=di(R.minZ),tt=di(R.maxZ);if((B-P+1)*(tt-V+1)>96){s.push(R);continue}for(let W=V;W<=tt;++W)for(let Y=P;Y<=B;++Y){let X=W*4096+Y,k=n.get(X);k||n.set(X,k=[]),k.push(R)}}let o=Yg(s),a=32,l=64,h=a/2,u=new Map,p=[],m=new Int32Array(l*l),g=R=>Math.floor(R/a),x=(R,P)=>(R&l-1)+l*(P&l-1),_=new Int32Array(0),c=1/0,f=-1/0,M,b=0,y=0,C=0;function T(R,P,B){if(M=P,!i.movers)return;p.length=0,m.fill(-1),c=1/0,f=-1/0,b=y=0,++C;let V=i.movers(R,P),tt=0,W=0;for(let Y of V)Y.id==null&&++tt;r.length=V.length,_.length<r.length&&(_=new Int32Array(r.length*2));for(let Y=0;Y<V.length;++Y){let X=V[Y],k=X.id==null?W++:tt+X.id,Z=u.get(k);if(Z||u.set(k,Z={}),X.tag==="tram"&&B&&Z.frame===C-1){let{x:et,y:A,z:N}=Z;hr(Z,X,e.length+k,!0),Z.vx=(Z.x-et)/B,Z.vy=(Z.y-A)/B,Z.vz=(Z.z-N)/B}else hr(Z,X,e.length+k,!0);if(Z.tag==="tram"&&(Z.frame=C),r[Y]=Z,b=Math.max(b,Math.abs(Z.vx),Math.abs(Z.vz)),y=Math.max(y,Math.abs(Z.vy)),c=Math.min(c,Z.minY),f=Math.max(f,Z.maxY),Z.maxX-Z.minX>a||Z.maxZ-Z.minZ>a)p.push(Z);else{let et=x(g(Z.x),g(Z.z));_[Y]=m[et],m[et]=Y}}}let D=0;function H(R,P,B,V,tt=[],W=-1/0,Y=1/0,X=0,k=X){B<R&&([R,B]=[B,R]),V<P&&([P,V]=[V,P]),++D,tt.length=0;function Z(pt){pt.minX<=B&&pt.maxX>=R&&pt.minZ<=V&&pt.maxZ>=P&&pt.minY<=Y&&pt.maxY>=W&&tt.push(pt)}function et(pt){for(let _t of pt)_t.stamp!==D&&(_t.stamp=D,Z(_t))}let A=di(R),N=di(B),Q=di(P),ut=di(V);if((N-A+1)*(ut-Q+1)<=e.length){for(let pt=Q;pt<=ut;++pt)for(let _t=A;_t<=N;++_t){let L=n.get(pt*4096+_t);L&&et(L)}o.collect(R,P,B,V,et)}else et(e);if(i.streamed?.query(R,P,B,V,et,W,Y),W-=y*k,Y+=y*k,r.length&&W<=f&&Y>=c){let pt=b*X;R-=pt,B+=pt,P-=pt,V+=pt;let _t=g(R-h),L=g(B+h),nt=g(P-h),Mt=g(V+h);if(L-_t<l&&Mt-nt<l){for(let F=nt;F<=Mt;++F)for(let q=_t;q<=L;++q)for(let J=m[x(q,F)];J!==-1;J=_[J])Z(r[J]);for(let F of p)Z(F)}else for(let F of r)Z(F)}return tt}let E=[],v={};function d(R,P,B=.2,V=!0,tt=0){let W=P.x-R.x,Y=P.y-R.y,X=P.z-R.z,k=Math.min(R.y,P.y)-B,Z=Math.max(R.y,P.y)+B,et=1;H(Math.min(R.x,P.x)-B,Math.min(R.z,P.z)-B,Math.max(R.x,P.x)+B,Math.max(R.z,P.z)+B,E,k,Z,tt);for(let A of E)if(!(!A.camera||!V&&A.tag==="trim")){if(!A.player&&V){let N=tt>0,Q=N?R:M,ut=N?.64:1.72,lt=N?-.67:.47;if(Q.y+ut>Yl(A,Q.x,Q.z)&&Q.y+lt<fr(A,Q.x,Q.z)&&Zl(A,Q.x,Q.z,.36))continue}if(A.dynamic&&tt&&(A.vx||A.vy||A.vz)?(v.x=R.x-tt*A.vx,v.z=R.z-tt*A.vz,v.y=R.y-tt*A.vy,et=Mo(A,v,W,Y,X,B,et)):et=Mo(A,R,W,Y,X,B,et),A.stairs&&(et=Mo(A,R,W,Y,X,B,et,zi),et=Mo(A,R,W,Y,X,B,et,Ui)),!et)return 0}return et*Math.sqrt(W*W+Y*Y+X*X)}let w=[],I=0;function G(R,P,B=-1){let V=P.x-R.x,tt=P.y-R.y,W=P.z-R.z,Y=.02/Math.sqrt(V*V+tt*tt+W*W);if(Y>=.5)return!1;let X=Math.min(R.x,P.x),k=Math.max(R.x,P.x),Z=Math.min(R.y,P.y),et=Math.max(R.y,P.y),A=Math.min(R.z,P.z),N=Math.max(R.z,P.z);for(let Q of w)if(!(Q.id===B||Q.minY>et||Q.maxY<Z||Q.minX>k||Q.maxX<X||Q.minZ>N||Q.maxZ<A)&&ds(Q,R,V,tt,W,0,0,Y,1-Y,!0))return!0;for(let Q of H(X,A,k,N,E,Z,et))if(!(Q.id===B||Q.tag==="trim"||!Q.camera&&!Q.player)){if(ds(Q,R,V,tt,W,0,0,Y,1-Y,!0))return Q.dynamic||(w[I]=Q,I=(I+1)%12),!0;if(Q.stairs&&(ds(Q,R,V,tt,W,0,0,Y,1-Y,!0,zi)||ds(Q,R,V,tt,W,0,0,Y,1-Y,!0,Ui)))return!0}return!1}return T(0,t),{update:T,query:H,top:fr,grade:Gg,bottom:Yl,overlap:Zl,sweep:Wg,cast:d,occluded:G}}var ce=.35,rn=1.69,Zh=.235,me=1e-4,xi=-19.2,gi=-22.2,Zg={s:null,y:xi,vx:0,vz:0},Jl=i=>i?.tag==="parapet"?.54:i?.tag==="pier"?.41:i?.tag==="crane"?.47:i?.tag==="skylight"||i?.tag==="prop"?.43:Zh,Yh=i=>i?.slope&&(i.tag==="building"||i.tag==="skylight")&&Math.abs(i.slope)<=1.9;function Jh(i,t=null,e=null,n=null){let s=new $,r=new $,o=[],a=[],l=[],h=null;function u(){h=null}function p(d,w,I){if(d.slope&&(d.tag==="bridge"||Yh(d))){let G=(w-d.x)*d.sin+(I-d.z)*d.cos,R=d.tag==="bridge"?.75:1.85,P=(w-d.x)*d.cos-(I-d.z)*d.sin,B=d.tag==="bridge"?0:Math.abs(P)-d.w*.5;return Math.max(d.minY,i.top(d,w,I)-R*Math.max(0,B,Math.abs(G)-d.d*.5))}return i.top(d,w,I)}function m(d,w,I,G){let R=I.x-w.x,P=I.y-w.y,B=I.z-w.z,V=G?.t||0,tt=w.x+V*R,W=w.z+V*B,Y=p(d,tt,W);if(G&&w.y+V*P<=Y+1e-7)return G;if(!G&&(w.y<Y-me||w.y>=i.top(d,tt,W)||!i.overlap(d,tt,W,ce))||I.y>p(d,I.x,I.z))return null;let X=V,k=1;if(!R&&!B)k=Math.max(0,(Y-w.y)/P);else for(let Z=0;Z<15;++Z){let et=(X+k)/2;w.y+et*P<=p(d,w.x+et*R,w.z+et*B)?k=et:X=et}return i.overlap(d,w.x+k*R,w.z+k*B,ce)?{t:k,nx:0,ny:1,nz:0}:null}function g(d,w,I,G=1/0,R=ce){let P=w>=xi&&w-G<=xi&&!t?.(d,I)?Zg:null;for(let B of i.query(d-R,I-R,d+R,I+R,o,w-G,w)){if(B.player===!1)continue;let V=p(B,d,I);V>w||V<w-G||P&&V<=P.y||!i.overlap(B,d,I,R)||(P={s:B,y:V,vx:B.vx+B.omega*(I-B.z),vz:B.vz-B.omega*(d-B.x)})}return P}function x(d,w,I,G=me){for(let R of i.query(d-ce,I-ce,d+ce,I+ce,a,w,w+rn))if(!(R.player===!1||w+rn<=i.bottom(R,d,I,ce)+me||w>=p(R,d,I)-me)&&i.overlap(R,d,I,ce-G))return!1;return!0}function _(d){let w;for(let I=0;I<6;++I){w=!1;for(let G of i.query(d.x-ce,d.z-ce,d.x+ce,d.z+ce,a,d.y,d.y+rn)){if(G.player===!1)continue;let R=d.y+rn-i.bottom(G,d.x,d.z,ce);if(R<=me)continue;let P=p(G,d.x,d.z)-d.y;if(P<=me)continue;let B=i.overlap(G,d.x,d.z,ce);!B||B.depth<=me||(P<B.depth&&P<=R?d.y+=P:R<B.depth?d.y-=R:(d.x+=B.nx*(B.depth+me),d.z+=B.nz*(B.depth+me)),w=!0)}if(!w)break}return d.y<xi&&!t?.(d.x,d.z)&&(d.y=xi),!w||x(d.x,d.y,d.z)}function c(d,w,I,G){for(let R of i.query(w-ce,G-ce,w+ce,G+ce,a,I,I+rn)){if(R.tag!=="tram"||!R.player)continue;let P=i.overlap(R,w,G,ce);if(!P)continue;let B=i.bottom(R,w,G,ce)-rn,V=w+P.nx*(P.depth+me),tt=G+P.nz*(P.depth+me),W=P.depth<ce&&g(V,I+.58,tt,.58);if(W&&W.y-I<=I-B&&x(V,W.y,tt))d.set(V,W.y,tt);else if(B<=I&&I-B<.58&&x(w,B,G))d.set(w,B,G);else if(P.depth<ce){for(let Y of[0,.1,-.1,.23,-.23,ce,-ce])if(r.set(V+P.nz*Y,I,tt-P.nx*Y),x(r.x,I,r.z))return d.copy(r)}return}}function f(d,w){let I=i.overlap(w,d.x,d.z,ce);return!I||I.depth>=.11||(r.set(d.x+I.nx*(I.depth+me),d.y+.08,d.z+I.nz*(I.depth+me)),_(r),Math.hypot(d.x-r.x,d.z-r.z)>.15||!x(r.x,d.y,r.z)||!x(r.x,d.y+me*3,r.z))?!1:(d.x=r.x,d.z=r.z,!0)}function M(d,w){return d.y>w.y&&(d.w===w.w||d.d===w.d)&&d.h===w.h&&d.yaw===w.yaw&&d.grip&&w.grip&&d.roof&&w.roof&&!d.dynamic&&!w.dynamic}function b(d,w,I,G){if(d.tag!=="stoop"&&(d.tag!=="prop"||d.slope))return null;let R=g(w.x-I*.001,w.y+1.45,w.z-G*.001,1.45);return R?.s?.tag===d.tag&&(d.tag==="stoop"||R.s.slope||M(R.s,d))&&R.y>p(d,w.x,w.z)+me?R.y:null}function y(d,w,I,G,R,P=!1){let B=d.x,V=d.y,tt=d.z,W=B,Y=tt,X=Zh,k=G?.s;if(k?.slope&&(k.tag==="building"||k.tag==="skylight")){let nt=k.slope*(w.x*k.sin+w.z*k.cos),Mt=p(k,d.x+w.x*I,d.z+w.z*I),F=Math.max(Math.abs(nt)*I,Math.abs(d.y-Mt));F>.53&&(w.x*=.53/F,w.z*=.53/F),X=Math.min(.59,Math.max(.29,F+me))}let Z=I,et=null,A=null,N=!1,Q=null,ut=0,lt=!1;for(let nt=0;nt<6&&Z>1e-7;++nt){s.copy(d).addScaledVector(w,Z);let Mt=ce+Z*26,F=i.query(Math.min(d.x,s.x)-Mt,Math.min(d.z,s.z)-Mt,Math.max(d.x,s.x)+Mt,Math.max(d.z,s.z)+Mt,l,Math.min(d.y,s.y),Math.max(d.y,s.y)+rn,0,Z),q=null,J=null;for(let st of F){if(st.player===!1)continue;if(r.copy(d),st.dynamic&&(r.x+=(st.vx||0)*Z,r.y+=st.vy*Z,r.z+=(st.vz||0)*Z,st.omega)){let ft=r.x-st.x,Ft=r.z-st.z,Et=st.omega*Z,zt=Math.cos(Et),It=Math.sin(Et);r.x=st.x+ft*zt+Ft*It,r.z=st.z+Ft*zt-ft*It}if((st.stairs||st.slope)&&(G||lt)&&(r.y>=i.top(st,r.x,r.z)-X||(G?.s?.slope||Yh(st))&&d.y>=p(st,r.x,r.z)-X&&d.y>=p(st,s.x,s.z)-X))continue;let ct=i.sweep(st,r,s,ce,rn);st.slope&&(s.y<r.y&&!ct||s.y<=r.y&&ct?.ny>0)&&(ct=m(st,r,s,ct)),!(!ct||q&&ct.t>=q.t)&&((G||lt)&&q&&st.tag==="prop"&&!J.slope&&J.tag==="prop"&&!ct.ny&&!q.ny&&q.t-ct.t<1e-8&&(st.slope||M(st,J))&&ct.nx*q.nx+ct.nz*q.nz>.999||(q=ct,J=st))}if(!q){d.copy(s);break}let{t:ot,nx:j,ny:yt,nz:mt}=q;d.lerp(s,ot),Z*=1-ot;let z=d.x+J.vx*Z,S=d.z+J.vz*Z,O=J.vy*Z;if(yt>0){if(J.slope&&(J.tag==="building"||J.tag==="skylight")&&w.y>0){let st=-(j*w.x+mt*w.z)/yt;if(st>w.y){w.x*=.98*w.y/st,w.z*=.98*w.y/st;continue}}d.y=p(J,z,S)-O,W=d.x,Y=d.z,ut=Math.max(ut,J.vy-w.y),lt=!0,w.y=J.vy}else if(yt<0){if(P&&!lt&&w.y>0&&J.tag==="bridge"&&f(d,J))continue;let st=(J.vx-w.x)*j+(J.vz-w.z)*mt;if((G||lt||yt>-.77)&&st>0&&j*j+mt*mt>1e-6){let ct=st/(j*j+mt*mt);w.x+=j*ct,w.z+=mt*ct,w.y=Math.min(w.y,J.vy)}else d.y=i.bottom(J,z,S,ce)-rn-O,w.y=J.vy+Math.min(0,st/yt);N=!0,Q=J}else{let st=p(J,z,S)-O-d.y,ct=G?.s?.tag==="fixture"&&G.s.r&&G.s.h<.6&&J.tag==="fixture";if((G||lt)&&st>0&&st<(ct?.39:Math.max(X,Jl(J)))&&J.tag!=="rail"&&x(d.x,d.y+st+O,d.z)&&b(J,d,j,mt)==null&&(J.tag!=="parapet"||x(d.x-.001*j,d.y+st,d.z-.001*mt))){if(G&&J.tag==="skylight"&&d.y+st-G.y>Jl(J)||G&&J.tag==="building"&&!J.slope&&d.y+st-G.y>Math.max(X,.53))break;if(J.tag==="building"&&J.slope&&k?.slope){let It=p(J,s.x,s.z)-d.y;It>X&&(Z*=(X-st)/(It-st))}d.y+=st,w.y=J.vy,W=d.x,Y=d.z;continue}let ft=J.vx+J.omega*(d.z-J.z),Ft=J.vz-J.omega*(d.x-J.x),Et=(ft-w.x)*j+(Ft-w.z)*mt;if(x(d.x+j*me,d.y,d.z+mt*me,1e-9)&&(d.x+=j*me,d.z+=mt*me),w.x+=j*Et,w.z+=mt*Et,J.tag==="vessel"&&d.y<=gi&&j*ft>.1&&e?.(d,J)){let It=i.query(d.x-16,d.z-16,d.x+16,d.z+16,o,d.y,d.y+rn),{side:bt}=D(d,J,It,R,!0);w.z=bt*Math.max(bt*w.z,10.8)}let zt=J.r>0&&J.r<.5&&!G&&!lt;if(R&&!J.dynamic&&!zt&&Et>(G?Math.max(1.1,I*96):1.1)){let It=-R.x*j-R.z*mt;if(It>.71){let bt=Math.max(0,1-(It-.71)*5);w.x*=bt,w.z*=bt}}et&&!et.s.dynamic&&!J.dynamic&&(et.nx*w.x+et.nz*w.z<-1e-6&&(w.x=w.z=0),G&&w.x*w.x+w.z*w.z<1e-12&&(A=et.speed<Et?et:{s:J,nx:j,nz:mt,speed:Et})),(!et||et.speed<Et)&&(et={s:J,nx:j,nz:mt,speed:Et})}}d.y<=xi&&!t?.(d.x,d.z)&&(ut=Math.max(ut,-w.y),lt=!0,d.y=xi,w.y=Math.max(0,w.y));let pt=G||lt,_t=X+Math.max(Jl(G?.s),X)+.015,L=pt&&g(d.x,d.y+X,d.z,_t);if(L){let nt=L.s;if(L.y>d.y+me&&(nt?.slope||nt?.stairs)&&!nt.dynamic&&!x(d.x,L.y,d.z)){let Mt=d.x-W,F=d.z-Y,q=nt.stairs?1:nt.sin,J=nt.stairs?0:nt.cos,ot=(Mt*q+F*J)*(nt.stairs?-1:nt.slope)>0,j=ot?q:J,yt=ot?J:-q,mt=Mt*j+F*yt,z=w.x*j+w.z*yt;d.x-=mt*j,d.z-=mt*yt,w.x-=z*j,w.z-=z*yt;let S=g(d.x,d.y+me,d.z,_t);S&&x(d.x,S.y,d.z)?d.y=S.y:(d.x=W,d.z=Y,w.x=w.z=0),N=!0}else d.y=L.y}if(_(d)||(x(B,V,tt)?(d.set(B,V,tt),w.set(0,0,0),N=!0):c(d,B,V,tt)),L=(pt||w.y<=0)&&g(d.x,d.y+me,d.z,me*2),L&&!pt&&w.y>(L.s?.vy||0)&&(L=null),L){d.y=L.y;let nt=L.s?.vy||0;ut=Math.max(ut,nt-w.y),w.y=nt}return h&&(w.y<=0||R||G||N?h=null:et?.s.tag==="vessel"&&et.s.maxY-d.y<2.5&&(h.z?w.z=h.z:w.x=h.x)),{support:L,impact:ut,side:et,head:N,corner:A,ceiling:Q}}function C(d,w,I,G){let R=1/0;for(let P=1;P<=5;++P){let B=P*.08,V=d.x+w.x*B,tt=d.z+w.z*B,W=d.y+w.y*B-.5*I*B*B;if(w.y>I*B)continue;let Y=Math.max(1,(I*B-w.y)*.08),X=g(V,W+Y,tt,Y+me);if(t&&W<=gi&&W+Y>=gi&&(!X||X.y<gi)){let k=w.y*w.y+2*I*(d.y-gi),Z=k<0?-1:(w.y+Math.sqrt(k))/I;if(Z>=0&&t(d.x+w.x*Z,d.z+w.z*Z))return G&&(G.wetTouch=!0),Z}if(n&&W<=n.level&&d.y>n.level&&X?.y<n.level&&n.at(V,tt))return G&&(G.wetTouch=!0),(w.y+Math.sqrt(w.y*w.y+2*I*(d.y-n.level)))/I;if(!(!X||X.y<W)){R=Math.max(0,(w.y+Math.sqrt(Math.max(0,w.y*w.y+2*I*(d.y-X.y))))/I);break}}return R}function T(d,w,I,G,R){for(let P of i.query(d.x-12,d.z-12,d.x+12,d.z+12,l,d.y,d.y+5)){if(!P.dynamic||!P.player||P.tag==="vessel"||P.tag==="tram"||P.tag!=="car"&&!P.vx&&!P.vz)continue;let B=P.maxY-d.y+.58;if(B<1||B>5)continue;let V=Math.sqrt(2*I*B),tt=V/I-.13;s.set(d.x+(w.x-P.vx)*tt,d.y,d.z+(w.z-P.vz)*tt);let W=i.sweep(P,d,s,ce,rn);if(!W){if(!R||P.tag!=="car"||P.omega||B>=2.65)continue;let k=i.overlap(P,d.x,d.z,ce);if(!k||k.depth>.25)continue;let{nx:Z,nz:et,depth:A}=k,N=P.vx*Z+P.vz*et;if(N<1||w.x*Z+w.z*et<.8*N||R.x*Z+R.z*et>-.85)continue;let Q=d.x+Z*(A+me),ut=d.z+et*(A+me),lt=B+.65;if(x(Q,d.y,ut)&&x(Q,d.y+B*.5,ut)&&x(Q,d.y+B,ut)&&x(Q,d.y+lt,ut))return Math.sqrt(2*I*lt);continue}let Y=P.vx*W.nx+P.vz*W.nz,X=G&&P.tag==="car"&&B<2.65&&Y>=0&&G.x*W.nx+G.z*W.nz<-.85&&w.x*W.nx+w.z*W.nz<-2.4;if((Y>1.5||X)&&x(d.x,d.y+B*.5,d.z)&&x(d.x,d.y+B,d.z))return V}return 0}function D(d,w,I,G,R=!1){let P=d.z,B=d.z,V=0;for(let W of I)W.tag!=="vessel"||!W.player||W.vx!==w.vx||R&&(W.minZ>w.maxZ+ce||W.maxZ<w.minZ-ce)||(V=Math.max(V,w.vx>0?d.x-W.minX:W.maxX-d.x),P=Math.min(P,W.minZ),B=Math.max(B,W.maxZ));let tt=Math.sign(d.z-(P+B)*.5)||Math.sign(G?.z||1);return{low:P,high:B,side:tt,stern:V}}function H(d,w,I,G,R){if(!t||d.y<gi)return 0;let P=i.query(d.x-16,d.z-16,d.x+16,d.z+16,l,gi-1,d.y+8),{side:B,low:V,high:tt,stern:W}=D(d,I,P,R),Y=Math.min(tt-d.z,d.z-V),X=W<Y?[0,B,-B]:[B,0,-B];for(let Z of X){let et=(Z>0?tt-d.z:Z<0?d.z-V:W)+1.25;for(let A of[10.8,14,6.25,4.4]){let N=(A+Math.sqrt(A*A+2*G*(d.y-gi)))/G,Q=Math.max(et*G/(2*(A-.45)),4.4);if(Q>13)continue;let ut=Z*Q,lt=Z?[.65*I.vx,I.vx,0]:[I.vx-Math.sign(I.vx)*Q];t:for(let pt of lt)if(t(d.x+pt*N,d.z+ut*N)){for(let _t of P)if(_t.player){r.copy(d),r.x+=_t.vx/60;for(let L=1;L<=12;++L){let nt=N*L/12,Mt=nt*(1-.0125*nt);if(s.set(d.x+_t.vx*(1/60-nt)+pt*Mt,d.y+(A-.3-G*nt*.5)*nt,d.z+ut*Mt-_t.vz*nt),i.sweep(_t,r,s,ce,rn))continue t;r.copy(s)}}return w.set(pt,A,ut),A}}}if(!t(d.x,d.z+B*10))return 0;let k=10.8;for(let Z of P){let et=i.bottom(Z,d.x+Z.vx/60,d.z,ce)-d.y-rn;et<=0||!Z.player||!i.overlap(Z,d.x+Z.vx/60,d.z,ce)||(k=Math.min(k,.1+Math.sqrt(2*G*et)))}if(W<Y+.65&&k>6.95){let Z=-Math.sign(I.vx);return k<8&&x(d.x+Z*.14,d.y,d.z)?(w.set(I.vx+Z*6,0,0),0):(w.set(I.vx+Z*8,k,0),k)}return k<8&&x(d.x,d.y,d.z+B*.14)?(w.set(I.vx,0,B*6),0):(w.set(I.vx,k,B*9.5),w.y)}function E(d,w,I,G,R){if(I.dynamic&&I.tag==="car"&&I.portal){let W=I.portal*3.2-((d.x-I.x)*I.cos-(d.z-I.z)*I.sin),Y=d.x+I.vx*.57+I.cos*W,X=d.z+I.vz*.57-I.sin*W,k=g(Y,d.y+.1,X,5);if(!k||k.s?.dynamic||!x(Y,k.y,X))return 0;let Z=(3.8+Math.sqrt(3.8*3.8+2*G*(d.y-k.y)))/G,et=W/(Z+.11);return w.set(I.vx+I.cos*et,3.8,I.vz-I.sin*et),3.8}if(I.dynamic&&I.tag==="vessel"){let tt=H(d,w,I,G,R);return h=tt?w.clone():null,tt}let P=Math.abs(I.vx)>Math.abs(I.vz),B=Math.sign(P?I.vx:I.vz),V=8.4;for(let tt of[B,-B]){let W=P?d.x+B*4:I.x-tt*(I.w/2+1.26),Y=P?I.z+tt*(I.d/2+1.26):d.z+B*4,X=g(W,d.y+.1,Y,5);if(!X||X.s?.dynamic||!x(W,X.y,Y))continue;let k=(V+Math.sqrt(V*V+2*G*(d.y-X.y)))/G;if(x((d.x+W)*.5,d.y+V*V/(2*G),(d.z+Y)*.5))return w.set((W-d.x)/k,V,(Y-d.z)/k),V}return 0}return{reset:u,move:y,below:g,clear:x,stackTop:b,separate:_,touchdown:C,hurdle:T,dismount:E,street:(d,w)=>t?.(d,w)?-1/0:xi}}function $h(i){let t=[],e=[],n=0,s=0,r=0;function o(c){n=c.x,s=c.y,r=c.z,e.length=0;for(let f of i.query(n-1.35,r-1.35,n+1.35,r+1.35,t,s-.4,s+2.6)){if(!f.player||f.stairs||f.slope)continue;let M=n-f.x,b=r-f.z;e.push({s:f,u:M*f.cos-b*f.sin,v:M*f.sin+b*f.cos,floor:f.maxY<=s+.05,ceiling:f.minY>=s+1.69-.05})}}let a={u:0,y:0,v:0,side:0,size:0},l=0,h=0;function u(c,f,M,b){let y=Math.hypot(f,M,b),C=c===h?y*.45:y;C>=l||(l=C,a.u=f,a.y=M,a.v=b,a.side=c,a.size=y)}function p(c,f,M,b,y,C,T){for(let D of[1,-1]){let H=D*C,E=f+(H-f)/Math.max(b,1e-4),v=f+(H-f)/Math.max(y,1e-4),d=D>0?Math.max(E,v):Math.min(E,v);T(c+D,d-M+D*.001)}}function m(c,f,M,b,y,C=0){let{s:T,floor:D,ceiling:H}=c,E=T.maxY+y-M-(D?.02:0),v=M+y-T.minY;if(E<=0||v<=0)return!1;let d=f-T.x,w=b-T.z,I=d*T.cos-w*T.sin,G=d*T.sin+w*T.cos,R=!D&&!H,P=R?c.u:I,B=R?c.v:G,V=I-P,tt=G-B;if(l=1/0,h=C,T.r){let W=T.r+y,Y=V*V+tt*tt,X=Y>1e-9?Math.min(1,Math.max(0,-(P*V+B*tt)/Y)):1,k=P+V*X,Z=B+tt*X,et=Math.hypot(k,Z);if(et>=W)return!1;if(et>1e-4){let A=(W+.001-et)/(et*Math.max(X,.05));u(1,k*A,0,Z*A)}if(R){let A=P*V+B*tt,N=A*A-Y*(P*P+B*B-W*W),Q=N>0&&Y>1e-9?Math.max(0,(-A-Math.sqrt(N))/Y-.002):1;u(2,V*(Q-1),0,tt*(Q-1))}}else{let W=T.w*.5+y,Y=T.d*.5+y;if(R){let X=-1/0,k=1,Z=0;if(Math.abs(V)<1e-9){if(Math.abs(P)>=W)return!1}else{let et=(V>0?-W-P:W-P)/V;et>X&&(X=et,Z=1),k=Math.min(k,(V>0?W-P:-W-P)/V)}if(Math.abs(tt)<1e-9){if(Math.abs(B)>=Y)return!1}else{let et=(tt>0?-Y-B:Y-B)/tt;et>X&&(X=et,Z=2),k=Math.min(k,(tt>0?Y-B:-Y-B)/tt)}if(k<=0||X>=k)return!1;if(X<=0){let et=P<0?-1:1,A=B<0?-1:1;u(4+et,et*(W+.001)-I,0,0),u(7+A,0,0,A*(Y+.001)-G)}else if(Z===1){let et=V>0?-1:1;u(4+et,et*(W+.001)-I,0,0),p(7,B,G,X,k,Y,(A,N)=>u(A,0,0,N))}else{let et=tt>0?-1:1;u(7+et,0,0,et*(Y+.001)-G),p(4,P,I,X,k,W,(A,N)=>u(A,N,0,0))}}else{if(Math.abs(I)>=W||Math.abs(G)>=Y)return!1;let X=I<0?-1:1,k=G<0?-1:1;u(4+X,X*(W+.001)-I,0,0),u(7+k,0,0,k*(Y+.001)-G)}}return l===1/0?!1:(H||u(9,0,E+.001,0),!D&&T.minY>s+.25&&u(10,0,-v-.001,0),!0)}function g(c,f){let M=Math.min(s+1.69-.02,Math.max(s+.02,c.y)),b=1;for(let{s:y,u:C,v:T,floor:D,ceiling:H}of e){if(D||H||M>=y.maxY+f||M<=y.minY-f)continue;let E=c.x-y.x,v=c.z-y.z,d=E*y.cos-v*y.sin-C,w=E*y.sin+v*y.cos-T;if(y.r){let B=d*d+w*w,V=C*d+T*w,tt=C*C+T*T-(y.r+f)**2,W=V*V-B*tt;B>1e-9&&V<0&&W>0&&(b=Math.min(b,Math.max(0,(-V-Math.sqrt(W))/B)));continue}let I=y.w*.5+f,G=y.d*.5+f,R=0,P=1;if(Math.abs(d)>1e-9)R=Math.max(R,(d>0?-I-C:I-C)/d),P=Math.min(P,(d>0?I-C:-I-C)/d);else if(Math.abs(C)>=I)continue;if(Math.abs(w)>1e-9)R=Math.max(R,(w>0?-G-T:G-T)/w),P=Math.min(P,(w>0?G-T:-G-T)/w);else if(Math.abs(T)>=G)continue;R<P&&(b=Math.min(b,R))}b>=1||(b=Math.max(0,b-.003),c.x=n+(c.x-n)*b,c.z=r+(c.z-r)*b)}function x(c,f,M){let b=!1;for(let y=0;y<6;++y){let C=0,T=null,D=0,H=0,E=0,v=0;for(let d of e)!m(d,c.x,c.y,c.z,f,M?.get(d.s.id))||a.size<=C||(C=a.size,T=d.s,D=a.u,H=a.y,E=a.v,v=a.side);if(!T)return b;M?.set(T.id,v),b=!0,c.x+=D*T.cos+E*T.sin,c.y+=H,c.z+=E*T.cos-D*T.sin}return _(c,f)>0&&g(c,f),b}function _(c,f){let M=0;for(let b of e)m(b,c.x,c.y,c.z,f)&&(M=Math.max(M,a.size));return M}return{gather:o,confine:x,depth:_,solids:e}}var{clamp:Kh}=ve,dr=i=>!i.dynamic&&i.grip&&i.player&&(!i.r||i.r>=2)&&i.h>=2.5&&(i.tag==="building"||i.tag==="bridgewall"||i.tag==="pier"&&Math.min(i.w,i.d)>=2.5&&i.h>6);function Qh(i,t,e,n,s,r){let o=new $,a=new $,l=new $,h=new $,u=[],p,m,g,x,_,c,f;function M(){p=null,s.ascent=null,s.hoist=null,s.holdDist=0}function b(){M(),m=g=x=_=c=null}function y(){g=p,M()}function C(){if(!p)return;let R=i.overlap(p,e.x,e.z,.86);R&&(s.holdDist=.86-R.depth)}function T(R){if(!m)return;let P=i.overlap(m,e.x,e.z,.42),B=R.dot(o);!P||e.y>=i.top(m,e.x,e.z)||B<=-.71||B>=0||P.nx*o.x+P.nz*o.z<.99?m=null:R.addScaledVector(o,-B).normalize()}function D(R){return i.query(Math.min(e.x,R.x)-.36,Math.min(e.z,R.z)-.36,Math.max(e.x,R.x)+.36,Math.max(e.z,R.z)+.36,u,Math.min(e.y,R.y),Math.max(e.y,R.y)+1.69)}function H(R,P){let V=P*.8;a.copy(e).addScaledVector(R,V),a.y+=.8*(n.y-7*.8);let tt=0,W=0,Y=0;for(let X of D(a)){if(X.dynamic||!X.player||X.r||X.tag!=="building"&&X.tag!=="platform")continue;let{cos:k,sin:Z}=X,et=Math.abs(R.x*k-R.z*Z)<.34,A=et?k:Z,N=et?-Z:k,Q=R.x*A+R.z*N;if(Math.abs(Q)>.34)continue;let ut=Math.sign(Q),lt=((X.x-e.x)*A+(X.z-e.z)*N)*ut-(et?X.w:X.d)*.5;if(lt<0)continue;let pt=i.sweep(X,e,a,.35,1.69);if(!pt||pt.ny>0)continue;let _t=Math.abs(Q)-Math.max(0,lt-1.5)/V;_t>tt&&(tt=_t,W=A*ut,Y=N*ut)}return tt?(R.x-=W*tt,R.z-=Y*tt,R.normalize(),!0):!1}function E(R,P,B){if(x&&(_!==s.anchor||h.dot(R)>-.71)&&(x=null),x)return!1;let V=Math.hypot(n.x,n.z),tt=.52,W=R.dot(n);if(V<12||W<V*.75)return!1;let Y=B>.05&&V>55&&s.catchAge<5&&W>.94*V&&H(R,V),X=n.y<-55&&V>21;l.copy(e).addScaledVector(n,tt),Y&&(l.x=e.x+R.x*V*tt,l.z=e.z+R.z*V*tt),X&&(l.y=e.y);let k,Z;for(let et of D(l)){if(!dr(et))continue;let A=i.sweep(et,e,l,.35,1.69);if(!A||A.ny||k&&k.t<=A.t||R.x*A.nx+R.z*A.nz>-.79)continue;let N=e.x+(l.x-e.x)*A.t-A.nx*.35,Q=e.z+(l.z-e.z)*A.t-A.nz*.35,ut=i.top(et,N,Q);ut<e.y+(X?5:9)||(a.set(N,Math.min(ut-.08,e.y+(P?57:44)),Q),k=A,Z=et)}return!k||k.t<(X?.16:.36)||!r.hoist(a,R)?!1:(h.set(k.nx,0,k.nz),x=Z,_=s.anchor,!0)}function v(R,P){if(!x||_!==s.anchor)return;let B=Math.hypot(n.x,n.z),V=(e.x-_.x)*h.x+(e.z-_.z)*h.z-.35;if(V<0||e.y>i.top(x,_.x,_.z)||h.dot(R)>-.71){x=null;return}let tt=Math.sqrt(Math.max(0,188*V))+3.2;if(B<tt||R.dot(n)<B*.75)return;let W=s.catchAge<.5?260:139,Y=Math.max(tt,B-W*P)/B;n.x*=Y,n.z*=Y}function d(){return!!x&&_===s.anchor}function w(R){let P=i.overlap(p,e.x,e.z,.86);if(!P)return!1;let B=.86-P.depth;a.set(e.x-P.nx*B,e.y,e.z-P.nz*B);let V=Math.min(i.top(p,a.x,a.z)-.08,e.y+(R?51:39));return V<e.y+5?!1:(a.y=V,r.hoist(a)?!0:(a.y=Math.min(V-1,e.y+14),a.y>=e.y+5&&r.hoist(a)))}function I(R,P,B,V=!1){if(!R)return!1;let{s:tt,nx:W,nz:Y,speed:X}=R;if(!dr(tt)||e.y>=i.top(tt,e.x,e.z)||e.y+.85<i.bottom(tt,e.x,e.z)||tt===g)return!1;let k=i.overlap(tt,e.x,e.z,.41);if(!k||k.nx*W+k.nz*Y<.99)return!1;if(o.set(W,0,Y),o.dot(P)>-.71)return m=tt,!1;m=null,p=tt,s.ascent=o,s.hoist=0,s.holdDist=.41-k.depth;let Z=V?Kh(.9*X+.55*n.y,12,40):Kh(.8*X+.55*n.y,9,B?38:30),et=i.top(tt,e.x,e.z)-e.y,A=et<5.2?Math.sqrt(47*(et+.54)):0;return n.set(0,n.y<-25?n.y:Math.max(n.y,Z,A),0),f=!1,!V&&(x!==p||_!==s.anchor)&&(r.release(),w(B)),x=null,!0}function G(R,P,B,V=!1){if(c=null,!p)return!1;let tt=i.overlap(p,e.x,e.z,.86),W=i.top(p,e.x,e.z);if(!tt||e.y+.85<i.bottom(p,e.x,e.z)||e.y>=W||o.dot(R)>-.71||tt.nx*o.x+tt.nz*o.z<.99){m=p,M(),r.release(),T(R);let et=Math.min(20,Math.abs(n.y)*.64);return n.x=R.x*et,n.z=R.z*et,n.y*=.83,!1}if(V){if(n.y<1.5){let et=W-e.y;if(et<5.2&&!f)f=!0,n.y=Math.sqrt(47*(et+.54));else return c=p,M(),!1}}else if(!s.anchor&&!w(P)&&n.y<1)return y(),!1;s.hoist+=B;let Y=0,X=Math.min(Math.max(3.5,n.y*.18),W+.1-e.y),k=Math.ceil(X/1.45);for(let et=1;et<=k;++et){let A=e.y+X*et/k;for(;Y<tt.depth&&!t.clear(e.x+o.x*Y,A,e.z+o.z*Y);)Y+=.045}Y>tt.depth&&(Y=0);let Z=Math.min(Math.max(3.7,n.y*.22),Y/B);return n.x=o.x*Z,n.z=o.z*Z,!0}return{enter:I,guide:G,clear:b,align:T,block:y,measure:C,approach:E,aiming:d,ramp:v,skim:H,get spent(){return c}}}function jh(i,t,e){let n=new $,s=new $,r=new $,o=[],a=14.7,l,h;function u(){l=null}function p(g){u(),n.copy(t).addScaledVector(g,6);let x=1/0,_=-1/0,c=1/0,f=1/0,M=0,b=i.query(Math.min(t.x,n.x)-.35,Math.min(t.z,n.z)-.35,Math.max(t.x,n.x)+.35,Math.max(t.z,n.z)+.35,o,t.y,t.y+4.4);for(let y of b){if(!y.player||y.dynamic||y.tag!=="awning"&&y.tag!=="building"&&y.tag!=="pier"&&y.tag!=="crane")continue;let C=i.sweep(y,t,n,.35,4.4);!C||C.nx*g.x+C.nz*g.z>-.83||(y.tag!=="awning"?(y.grip&&y.minY>=t.y+1.69&&y.minY<t.y+4.2&&C.t*6<f&&(f=C.t*6,M=y.maxY-t.y<4.4?y.maxY+.08:y.minY-.54),y.grip&&y.maxY>t.y+5&&y.minY<=t.y+1&&(c=Math.min(c,C.t*6))):y.minY>t.y+1.9&&y.maxY<t.y+4.4&&(x=Math.min(x,C.t*6),_=Math.max(_,y.maxY)))}return f<2&&f<x&&f<=c?(s.copy(t),r.copy(g),h=M,l=Math.max(0,f-.035),!0):x<.2||x>3.9||c<x||c>x+1.8?!1:(s.copy(t),r.copy(g),h=_+.08,l=x-.065,!0)}function m(g,x){if(l===null)return;if(e.y<=0||t.y>=h||g.dot(r)<.83)return u();let _=(e.y-Math.sqrt(Math.max(0,e.y*e.y-2*x*(h-t.y))))/x+.02,c=l-((t.x-s.x)*r.x+(t.z-s.z)*r.z),f=e.x*r.x+e.z*r.z;if(f>0&&f*_>c){let M=Math.max(0,c)/(f*_);e.x*=M,e.z*=M}}return{clear:u,start:p,rise:m,speed:a}}var Qe=i=>i*i,pr=(i,t)=>Math.max(-t,Math.min(t,i));function tu(i){let t=[],e=[],n=[],s=new $,r=new $,o=new $,a=new $,l=new $,h=(p,m)=>!i.occluded(p,m);function u(p,m,g,x,_,c=!1,f=0){let{x:M,y:b,z:y}=p,C=Math.hypot(g.x,g.z),T=Math.min(50,C),D=Math.min(1,Math.max(0,(C-51)/11))*Math.min(1,Math.max(0,(g.y+36)/19)),H=Math.min(1,Math.max(0,(-g.y-37)/30))*Math.min(1,Math.max(0,(f-32)/50)),E=Math.hypot(m.x,m.z),v=E>.001?m.x/E:0,d=E>.001?m.z/E:-1,w=pr(m.y+.07,.85),I=19+.5*T-5*w+(c?3:0),G=6+.04*T-2*w,R=31+.2*T+18*w+(c?5:0),P=94+T*.36,B=Math.max(-15,b+5);s.copy(p).addScaledVector(g,.21),s.y-=.5,n.length=0;function V(A){r.copy(p),a.copy(g);let N=.19,Q=N*(T<20?10:5),ut=0,lt=!1;for(let _t=0;_t<7;++_t){l.subVectors(A,r);let L=l.length();if((L<3||v*l.x+d*l.z<-8)&&(lt=!0),a.y-=23.5*N,!lt){l.multiplyScalar(1/L),a.x+=Q*v,a.z+=Q*d;let nt=a.dot(l),Mt=Math.min(1,Math.max(0,l.y*2))*10,F=(a.lengthSq()-nt**2)*N*.5/L,q=Math.min(_t===0?12:30,Math.max(0,Mt+F-nt));a.addScaledVector(l,q)}if(o.copy(r).addScaledVector(a,N),i.cast(r,o,.33,!1)<r.distanceTo(o)-.001)return ut+15*(1-.114*_t);!lt&&(_t===1||_t===3)&&!h(o,A)&&(ut+=_t===1?3:1.5,lt=!0),r.copy(o)}let pt=(r.x-M)*v+(r.z-y)*d;return ut+Qe(Math.max(0,T*.96-pt)/18)+Qe(Math.max(0,b-r.y)/7)}function tt(A,N,Q,ut){var J;let lt=A-M,pt=N-b,_t=Q-y,L=lt*v+_t*d,nt=lt*d-_t*v,Mt=Qe(lt)+Qe(pt)+Qe(_t);if(L<-9||N<B||Mt<49||Mt>Qe(P)||D&&pt<D*Math.max(12,Math.abs(nt)*.49)||H&&(pt<Math.max(20,Math.abs(nt)*.65)*H||L<7*H))return;let F=ut+Qe((L-I)/14)+Qe((Math.abs(nt)-G)/11)+Qe((pt-R)/22)+Qe(Math.max(0,24-pt)/9)+Qe(Math.max(0,7-L)/6)+Qe(Math.max(0,5-Math.abs(nt))/4)+Qe(Math.max(0,Math.sqrt(lt*lt+_t*_t)-pt*1.1)/16)+(nt*_<0?.35:0),q=e[J=n.length]??(e[J]={point:new $,cost:0});q.point.set(A,N,Q),x&&(F+=3*Math.max(0,1-q.point.distanceToSquared(x)/144)),q.cost=F,n.push(q)}function W(A,N,Q,ut){let lt=Math.min(.08,A.h*.25),pt=i.bottom(A,N,Q),_t=i.top(A,N,Q)-lt,L=Math.min(_t,Math.max(pt+lt,b+R));tt(N,L,Q,ut),_t>L+1&&_t-b<P&&tt(N,_t,Q,ut),L>b+10&&pt<b+6&&tt(N,b+6,Q,ut)}function Y(A,N,Q,ut,lt){let pt=A.x+N*ut,_t=A.z+Q*ut,L=(M-pt)*N+(y-_t)*Q;if(L<=0||L>P)return;let nt=-Q,Mt=N,F=(M-pt)*nt+(y-_t)*Mt,q=v*nt+d*Mt,J=-(v*N+d*Q),ot=J>0&&Math.abs(F+L*q/J)<lt+.5,j=(Qe(Math.max(0,J))*1.4+(ot?2.8:0))*Math.min(1,A.h/5,Math.max(0,A.maxY-b)/9),yt=Math.max(0,lt-.04),mt=F+q*I,z=G*J,S=pr(mt+z,yt),O=pr(mt-z,yt);function st(ct){W(A,pt+ct*nt,_t+ct*Mt,j)}if(st(S),Math.abs(O-S)>.1&&st(O),x&&lt>6){let ct=(x.x-pt)*nt+(x.z-_t)*Mt;Math.min(Math.abs(S-ct),Math.abs(O-ct))<12&&(Math.abs(ct-12)<=yt&&st(ct-12),Math.abs(ct+12)<=yt&&st(ct+12))}Math.min(S,O)>-yt+1&&st(-yt),Math.max(S,O)<yt-1&&st(yt)}function X(A){let N=M-A.x,Q=y-A.z,ut=Math.hypot(N,Q);if(ut<=A.r)return;let lt=N/ut,pt=Q/ut,_t=.6+.4*A.r/ut,L=A.r*Math.sqrt(1-_t*_t),nt=A.r*_t;W(A,A.x+lt*A.r,A.z+pt*A.r,0),W(A,A.x+lt*nt-pt*L,A.z+pt*nt+lt*L,0),W(A,A.x+lt*nt+pt*L,A.z+pt*nt-lt*L,0)}for(let A of i.query(M-P,y-P,M+P,y+P,t)){if(!A.grip||A.dynamic||A.maxY<B||A.minY>b+P)continue;let{cos:N,sin:Q}=A,ut=A.w*.5,lt=A.d*.5;if(A.r?X(A):(Y(A,N,-Q,ut,lt),Y(A,-N,Q,ut,lt),Y(A,Q,N,lt,ut),Y(A,-Q,-N,lt,ut)),b<A.minY||A.slope)for(let pt of[-G,G]){let _t=M+v*I+d*pt-A.x,L=y+d*I-v*pt-A.z;if(A.r){let nt=A.r/Math.max(A.r,Math.hypot(_t,L));tt(A.x+nt*_t,A.minY,A.z+nt*L,0)}else{let nt=pr(N*_t-Q*L,ut),Mt=pr(Q*_t+N*L,lt),F=A.x+N*nt+Q*Mt,q=A.z-Q*nt+N*Mt;tt(F,i.bottom(A,F,q),q,0)}}}n.sort((A,N)=>A.cost-N.cost);let k=1/0,Z=null,et=0;for(let A of n){let{point:N,cost:Q}=A;if(Q>=k)break;if(h(p,N)&&(h(s,N)||(Q+=5),!(Q>=k)&&(Q+=V(N),Q<k&&(k=Q,Z=N),++et>=14)))break}return Z&&Z.clone()}return{pick:u,clear:h}}var{clamp:Dn,smoothstep:Me}=ve;function eu(i,t,e,n,s){let{pick:r,clear:o}=tu(i),a=new $,l=new $,h=new $,u=new $,p=new $,m=new $,g=0,x,_,c=1,f=0,M=0,b=0,y,C,T=0,D=!1;function H(){m.set(0,0,0),_=null,c=1,f=0}function E(){M=b=s.releaseRise=0}function v(Y=0){E(),s.anchor&&(_=s.anchor,c=-s.hand),Y<=.31&&m.set(0,0,0),f=Y,s.hand=0,s.tension=0,s.anchor=null,g=T=0}function d(Y,X,k,Z){if(f-=Y,f>0&&m.lengthSq()>0&&m.dot(X)<.72&&(f=0),f>0)return!1;m.set(0,0,0),a.copy(e).y+=1.28;let et=Dn(k,-.93,.93);p.copy(X).multiplyScalar(Math.cos(et)).y=-Math.sin(et);let A=r(a,p,n,_,c,Z,s.clearance);return A?(E(),D=!1,u.copy(X),l.subVectors(A,a),x=l.length(),s.hand=l.x*u.z-l.z*u.x>0?1:-1,s.anchor=A,w(),!0):(f=.065,!1)}function w(){let Y=n.length();g=Me(Y,51,80),n.y<-49&&g>0&&s.catchAge>.68&&(s.catchSpeed=Y,s.catchAge=0)}function I(Y,X){return a.copy(e).y+=1.28,o(a,Y)?(v(),X&&u.copy(X),s.anchor=Y.clone(),s.hand=c,x=a.distanceTo(Y),n.y<-29&&w(),!0):!1}function G(Y,X){let k=n.length(),Z=Math.hypot(n.x,n.z),et=Math.atan2(n.y,Z),A=Me(s.age,.102,.285)*Me(Math.max(s.tension,T),.08,.54)*Me(k,13,31)*Me(Z,8,19),N=A*Me(et,-.22,.195),Q=Me(et,.02,X?.2:.34)*(1-.45*Me(et,.8,1.2)),ut=A*Q*(X?1:.55),lt=Me(k,57,97),pt=X?.99-.246*lt:.82-.24*lt,_t=X?1:Me(k,24,40),L=X?Me(et,.16,.42):0,nt=_t*N*Dn((pt-et)*.8,0,(X?.04+.29*L:.09+.135*lt)+.028*lt),Mt=ut*(X?(2+.1*Math.min(k,60))*(1-.6*L):2.5+.075*Math.min(k,60))*(1-lt),F=X&&nt>0&&Z>=3;!F&&Mt>0&&k>1&&n.multiplyScalar(1+Mt/k);let q=(k+Mt)*Math.sin(et+nt),J=(k+Mt)*Math.cos(et+nt),ot=s.age;if(v(X?0:P(Y,q,J/Math.max(.001,Z))),N>0&&(s.releaseRise=Math.max(0,q)),ot>.3||A>0){s.releaseQuality=ut,s.releaseAge=0;let j=(ut-.42)*.46;s.flow=j>0?Math.max(s.flow,Math.min(X?1:.35,s.flow+j)):Math.max(0,s.flow+j)}M=nt,b=F?Math.max(0,Mt):0,y=.145+.032*lt,C=0}function R(Y){if(!M)return 0;let X=1-C/y;C=Math.min(y,C+Y);let k=1-C/y,Z=(X*X-k*k)*1.5-.5*(X*X*X-k*k*k),et=M*Z,A=n.length(),N=0;b&&A>1&&(N=b*Z*Math.hypot(n.x,n.z)/A,n.multiplyScalar(1+b*Z/A)),C===y&&(M=b=0);let Q=Math.hypot(n.x,n.z);if(Q<3)return M=b=0,N;let ut=Math.cos(et),lt=Math.sin(et),pt=Math.max(0,ut-lt*n.y/Q);return n.set(n.x*pt,n.y*ut+Q*lt,n.z*pt),N}function P(Y,X,k){if(s.age<.22||u.dot(Y)<.4)return .12;m.copy(Y);let Z=Dn((X+8)/23.5,.22,1.2+.19*Me(n.length(),55,90)),et=Z+.32,A=Math.ceil(et/.09),N=Z;for(let Q=2;Q<=A;++Q){let ut=Q*et/A,lt=e.x+ut*n.x*k,pt=e.z+ut*n.z*k,_t=e.y+ut*(X-11.75*ut),L=t.below(lt,_t+9,pt,24,1.35),nt=_t-(L?.y??-22.2);if(nt<15&&!(ut<.55&&X>15&&nt>3)){let Mt=Math.max(.135,ut-.5);if(N=Math.min(N,Mt+(Z-Mt)*Me(nt,4,15)),N<=.135)break}}return N}function B(){return a.copy(e).y+=1.28,o(a,s.anchor)}function V(Y,X,k,Z,et,A,N){let{anchor:Q,age:ut}=s;a.copy(e).y+=1.28,l.subVectors(Q,a);let lt=l.dot(u),pt=l.length();if(pt<4||l.y<.95||!o(a,Q))return!1;let _t=Math.hypot(n.x,n.z),L=A||N;if(N&&!A&&(ut>.23&&k>.6&&u.dot(X)<-.25||ut>.35&&(lt<-Dn(.43*_t,8,19)||ut>3.4||n.dot(u)<0&&ut>1)))return!1;!L&&!D&&ut>.35&&n.dot(u)<0&&(D=!0);let nt=L?1:D?0:1-Me(-lt/pt,.38,.7);l.multiplyScalar(1/pt);let Mt=s.clearance/Math.max(1,-n.y),F=g*(1-Me(Mt,.08,.34)),q=Me(ut+.055*F,.066-.056*g,.18-.092*g);h.copy(u).lerp(X,k),h.addScaledVector(l,-h.dot(l)),h.multiplyScalar(1/Math.max(.48,h.length())),h.y<0&&(h.y*=.3);let J=L?(Z?5.8:3.4)+14*(1-Me(_t,15,Z?43:36)):(Z?5:3.4)+15*(1-Me(_t,13,Z?38:34));if(!A)if(D){let vt=n.dot(h);n.addScaledVector(h,Math.sign(vt)*2.4*Me(Math.abs(vt),1,6)*q*Y)}else n.addScaledVector(h,J*nt*q*Y);let ot=.52,j=t.below(e.x+ot*n.x,e.y+10,e.z+ot*n.z),yt=t.below(e.x,e.y+1,e.z),mt=Math.max(j?.y??-20,yt?.y??-20),S=Dn((mt+(L?7:4.6)-e.y-n.y*ot)/5,0,1),O=0;for(let vt=2;vt<=4&&O<1;++vt){let Tt=.23*vt,Ot=e.y+Tt*(n.y-7*Tt),At=t.below(e.x+Tt*n.x,Ot+13,e.z+Tt*n.z,25,1.2);At&&(O=Math.max(O,1-Me(Ot-At.y,1,5)))}let st=Me(l.y,.08,.58),ct=n.dot(l);if(!L){let vt=n.length(),Tt=Math.sqrt(Math.max(0,vt*vt-ct*ct)),Ot=Me(Tt,.42*vt,.7*vt)*(1-S)*(1-O)*(1-g);if(ct>0&&vt>6&&Ot>0&&n.y<.25*vt&&lt>0){let wt=(1-Math.exp(-Y*9))*Ot*q;n.addScaledVector(l,-ct*wt),n.multiplyScalar(vt/Math.max(1,n.length()))}let At=n.y<0?.6+.25*tt():-.16*Me(n.y,0,9);n.y-=23.5*At*nt*q*Y*(1-S)}let ft=L?(Z?19:11)-Dn(et,-.82,.84)*6+Math.max(0,-et)*6:(Z?3.4:1.8)+Math.max(0,-et)*13,Ft=Math.max(ft+(31-ft)*S,38*O),Et=L?(Z?34:25)*q:Ft*st*Me(lt,-12,5)*q;x=Math.max(3,pt-.75,Math.min(x,pt)-Et*Y);let zt=n.dot(l),It=Math.max(0,n.lengthSq()-zt*zt),bt=Math.sqrt(Math.max(0,x*x-It*Y*Y)),Rt=Math.min(Z?175:150,84+It/pt),Lt=n.y<0?Math.min(1400,n.y*n.y/Math.max(4,s.clearance-7)):0,Gt=Rt+g*(Math.max(260+It/pt,Lt)-Rt),Ut=Dn((pt-bt)/Y-zt,0,Y*Gt)*q,Kt=-Ut*(2*zt+Ut);if(n.addScaledVector(l,Ut),g&&Kt>0&&n.y<0&&!A&&!N){h.copy(u).lerp(X,k),h.addScaledVector(l,-h.dot(l)).normalize();let vt=n.dot(h),Tt=Math.sqrt(vt*vt+Kt*g*.93)-Math.abs(vt),Ot=Math.max(5,Math.min(14,n.length()*.16));t.clear(e.x+h.x*Ot,e.y+n.y*.1,e.z+h.z*Ot)&&n.addScaledVector(h,Math.min(Tt,Y*(340+450*F)))}if(!A&&k>.05){let vt=X.x*n.z-X.z*n.x,Tt=Math.max(0,n.dot(X))*(L?.18:.05)+.35;if(Math.abs(vt)>Tt){h.set(-X.z,0,X.x),h.addScaledVector(l,-h.dot(l));let Ot=(Dn(vt,-Tt,Tt)-vt)/Math.max(.06,h.lengthSq()),At=Me(n.dot(X)/Math.max(1,Math.hypot(n.x,n.z)),.72,.96),wt=(L?150+g*230:38+112*At+g*230)*Y;n.addScaledVector(h,Dn(Ot,-wt,wt)*k)}}let it=Dn((Ut/Y+Et)*.022,0,1);return s.tension+=(it-s.tension)*(1-Math.exp(-Y*14)),T=Math.max(s.tension,T-Y*1.4),!0}let tt=()=>s.flow||0;return{reset:H,attach:d,swing:V,release:v,hoist:I,visible:B,launch:G,follow:R,cancel:E,returning:Y=>!!s.anchor&&n.x*u.x+n.z*u.z<0&&Y.dot(u)>0}}var{clamp:bo,smoothstep:mr}=ve,gr=.38;function nu(i,t,e,n,s,r){let o=new $,a=new $,l=new $,h=new $,u=new $,p,m,g,x,_,c,f,M=0,b,y,C,T,D,H=new $,E=new $,v=[];function d(){_=x=b=T=D=p=m=null,y=!1}function w(F,q){b&&q.dot(E)>-.15&&(b=null),_&&(F||q.lengthSq()<.08||!i.overlap(_,e.x,e.z,.92))&&(_=null)}let I=F=>F?.tag==="platform"&&F.player&&F.roof&&!F.grip&&!F.dynamic&&!F.r&&!F.slope&&F.h>=.18&&F.h<=.5&&Math.min(F.w,F.d)<=1.32&&Math.max(F.w,F.d)>=2.5;function G(F){return(F.tag==="freight"||F.tag==="prop"||F.tag==="stoop")&&!F.slope&&Math.min(F.w,F.d)>=.75&&F.maxY-e.y<=1.45&&F.minY<=e.y+.12}function R(F,q,J,ot){let j=F.s.maxY<q.s.maxY?F:q;if(!G(j.s))return null;let yt=j===F?q:F,mt=Math.min(0,yt.nx*J.x+yt.nz*J.z);return ot.set(J.x-yt.nx*mt,0,J.z-yt.nz*mt),j.s.tag==="stoop"&&ot.lengthSq()>.0225&&ot.normalize(),j.s.tag==="freight"&&j.s.h<=1.2&&ot.lengthSq()>.36&&(ot.x-=.1*j.nx,ot.z-=.1*j.nz,ot.normalize()),ot.x*j.nx+ot.z*j.nz<-.54?j:null}function P(F,q,J,ot,j,yt=!1){if(!F||F.speed<.1)return!1;let{nx:mt,nz:z,speed:S}=F,{s:O}=F;if(ot&&T&&O.tag==="parapet"&&Math.abs(O.minY-D.maxY)<.003&&t.below(e.x,e.y+.01,e.z,.02)?.s===T){let it=i.overlap(D,e.x,e.z,.36);it&&it.nx*mt+it.nz*z>.999&&(O=D)}if(ot&&O.tag==="parapet"&&O.minY>e.y&&O.minY-e.y<=1.69){let it=t.below(e.x,e.y+.01,e.z,.02)?.s,vt=t.below(e.x-.003*mt,O.minY+.003,e.z-.003*z,.006)?.s,Tt=I(it)&&mt*q.x+z*q.z<-.94;if(vt?.tag==="building"&&(Tt||j&&it?.tag==="parapet"&&O.minY-e.y<=1.22)){let Ot=i.overlap(vt,e.x,e.z,.36);Ot&&Ot.nx*mt+Ot.nz*z>.999&&(O=vt)}}if(n.y<-25&&!J)return!1;let st=i.top(O,e.x,e.z),ct=st-e.y;if(O.dynamic||ct<=0)return!1;let ft=Math.min(O.w,O.d),Ft=Math.max(O.w,O.d),Et=e.y+.85<i.bottom(O,e.x,e.z);if(Et){if(!j||O.tag!=="prop"||O.slope||ft<.75||Ft<2.5||O.minY>e.y+1.69||ct>2.5||mt*q.x+z*q.z>-.94)return!1;let it=t.below(e.x,e.y+.01,e.z,.02,.08)?.s;if(it?.tag!=="prop"||it.dynamic||it.slope||!it.roof||it.h>1.45)return!1}let zt=yt&&O.tag==="parked"&&O.roof&&!O.slope&&!O.r&&O.h<=1&&ft<=2&&q.lengthSq()>=.64&&mt*q.x+z*q.z<=-.69,bt=(O.tag==="duct"||O.tag==="condenser")&&(yt||j)&&O.roof&&!O.slope&&!O.r&&ft>=.3&&ct<=1.45&&O.minY<=e.y+.12,Rt=zt||bt||G(O)&&(j||ot&&Math.hypot(n.x,n.z)<.5&&mt*q.x+z*q.z<-.9&&t.stackTop(O,e,mt,z)!=null),Lt=Et||(yt||j)&&ot&&O.tag==="prop"&&!O.slope&&ft>=2.1&&Ft>=2.5&&O.h>1.45&&O.minY<=e.y+.12,Gt=ot&&O.tag==="building"&&!O.slope&&O.h<2.5&&(ft>=2.5||j&&ft>=1.65&&Ft>=4),Ut=(Gt||Lt)&&ct<=1.22;if(!Rt){if(O.r||!O.grip||!O.roof)return!1;let it=j&&O.tag==="bridge"&&O.h>=3.5&&ft>=.18&&Ft<.65,vt=j&&O.tag==="glasshouse"&&O.h>=2;if(O.tag!=="building"&&O.tag!=="bridgewall"&&!it&&!vt&&!Lt||!Ut&&!vt&&!Lt&&O.h<2.5&&!(j&&Gt&&O.minY<=e.y+.12))return!1;let Tt=ft>=1.65&&Ft>=4,Ot=j&&ft>=1.3&&Ft>=2.5;if(!it&&!Lt&&O.tag!=="bridgewall"&&ft<2.5&&!Tt&&!Ot){if(!F.pilaster||O.slope||ft<1||O.h<4||mt*q.x+z*q.z>-.9)return!1;l.copy(e).y=st+.14;for(let At of i.query(e.x-.35,e.z-.35,e.x+.35,e.z+.35,v,e.y,l.y+1.69))if(At!==O&&At.player&&i.sweep(At,e,l,.35,1.69))return!1}}if(!J&&(j&&b===O&&x&&!i.overlap(x,e.x,e.z,.85)&&(b=null),b===O||_===O||mt*q.x+z*q.z>(F.braced?-.42:-.54)||b&&mt*E.x+z*E.z>.99&&i.overlap(b,e.x,e.z,.92)))return!1;let Kt=Math.max(Math.abs(mt*O.cos-z*O.sin),Math.abs(mt*O.sin+z*O.cos))<.999;return Kt&&!j||!ot&&S<.54*Math.hypot(n.x,n.z)||(g=ot&&ct>3.5&&!t.clear(e.x,e.y+1.85,e.z),g&&(!j||O.tag!=="building"||O.slope||mt*q.x+z*q.z>-.96||!i.query(e.x-.35,e.z-.35,e.x+.35,e.z+.35,v,e.y+3.1,e.y+3.54).some(vt=>{if(!I(vt)||vt.minY<e.y+3.1||vt.minY-O.minY>=4.6)return!1;let Tt=i.overlap(vt,e.x,e.z,.35);return Tt&&Tt.nx*mt+Tt.nz*z<-.999})))||(zt||bt?h.copy(q).normalize().negate():h.set(mt,0,z),j&&O.tag==="freight"&&O.h<=1.2&&Kt&&h.addScaledVector(q,-2.2).normalize(),!i.overlap(O,e.x,e.z,.41))?!1:(_=O,m=null,u.set(-z,0,mt),M=bo(n.dot(u),-6,6),f=bo(6.5+.31*S+.23*n.y,7,14),y=Rt||Ut,C=Kt||j&&(ft<1.65||F.braced),y&&!V(bt)?(_=null,!1):(p=yt&&!C&&!y&&O.tag==="building"&&!O.slope&&!O.yaw&&e.y-O.minY<.4&&h.dot(q)<-.994&&Math.abs(M)<.7&&pt(),s.ironwork=!!p,s.wall=h,y||(n.copy(u).multiplyScalar(M).y=f),!0))}function B(F){let q=Math.max(0,F-.17)/(gr-.17);return l.lerpVectors(o,a,y&&_?.tag==="parked"?q*q*(2-q):mr(F,.17,.345)),l.y=o.y+(c-o.y)*mr(F,0,.17)-(c-a.y)*mr(F,.32,gr),l}function V(F=!1){let q=i.top(_,e.x,e.z);if(s.lip?.rail){let J=s.lip.rail;return J.maxY-e.y>1.22?!1:(o.copy(e),W(J.maxY,l.subVectors(e,J).dot(h),J))}if(_.tag==="awning"){let J=s.lip?.tread;return!J||J.y-e.y>1.35?!1:(o.copy(e),W(J.y,s.lip.travel,J.s))}return _.tag==="parked"?(o.copy(e),W(q,1.15,_)||W(q,1.38,_)||W(q,.78,_)):(y&&(q=t.stackTop(_,e,h.x,h.z)??q),q-e.y>(y?1.45:1.22)||q-e.y<-.22?!1:(o.copy(e),F?W(q,1.14,_)||W(q,.8,_)||W(q,.55,_):y?W(q,1.14)||W(q,.75)||W(q,.46):W(q,1.19)||W(q,.84)||W(q,.54)))}function tt(F,q){if(!F||F.s.tag!=="pier"||F.s.dynamic)return!1;let J=i.top(F.s,e.x,e.z);return J-e.y>1.36||J-e.y<0||J>(s.water??-22.2)+.48||(y=!1,h.set(F.nx,0,F.nz),h.dot(q)>-.42)||(o.copy(e),f=6.4,!W(J,.61)&&!W(J,.84))?!1:(_=F.s,s.wall=h,!0)}function W(F,q,J){let ot=J?.tag==="parked";a.copy(e).addScaledVector(h,-q);let j=ot?t.below(a.x,F+.7,a.z,.73,.21):t.below(a.x,F+.55,a.z,.62,.08);if(y&&!ot&&(_.tag==="stoop"||j?.s?.tag==="prop"&&j.s.slope)&&(j=t.below(a.x,F+.55,a.z,.62)),y&&_.tag==="building"&&j?.s===_){let yt=t.below(a.x,F+.55,a.z,.62);yt?.s?.tag==="skylight"&&(j=yt)}if(!j||j.s?.dynamic||J&&!ot&&(j.s!==J||!i.overlap(J,a.x,a.z,0))||ot&&(j.s?.tag!=="parked"||j.y-e.y>1.67))return!1;if(ot&&j.s===J){a.y=F,l.copy(e).setY(F);for(let yt of i.query(e.x-2,e.z-2,e.x+2,e.z+2,v,F,F+1.69))if(yt!==J&&yt.tag==="parked"&&i.sweep(yt,l,a,.35,1.69))return!1}a.y=j.y,c=Math.max(F,j.y)+.14;for(let yt=0;yt<=5;++yt){l.lerpVectors(o,a,yt/5);let mt=t.below(l.x,F+.61,l.z,1);mt&&(c=Math.max(c,mt.y+.08))}for(let yt=1;yt<=18;++yt)if(B(yt*gr/18),!t.clear(l.x,l.y,l.z))return!1;return s.rail=J?.tag==="handrail",s.rimDrop=J?.tag==="awning"?j.y-i.top(_,e.x,e.z):0,s.crest=c-a.y,s.rise=a.y-o.y,n.set(0,f,0),!0}function Y(F){let q=Math.min(gr,s.age);B(q),n.subVectors(l,e).multiplyScalar(1/F);let J=t.move(e,n,F,!1);return q<gr?null:J.support||!1}function X(){let F=i.top(_,e.x,e.z),q=null,J=F+.04;for(let ot of i.query(e.x-1,e.z-1,e.x+1,e.z+1,v)){if(ot===_||ot.dynamic||!ot.player||ot.r||ot.tag!=="building"&&ot.tag!=="bridgewall"&&ot.tag!=="parapet"||i.bottom(ot,e.x,e.z)>F+.06||i.top(ot,e.x,e.z)<=J)continue;let j=i.overlap(ot,e.x,e.z,.85);j&&j.nx*h.x+j.nz*h.z>.99&&(J=i.top(ot,e.x,e.z),q=ot)}return q?(_=q,!0):!1}function k(F,q){if(b||t.clear(e.x,e.y+1.85,e.z))return!1;let J=i.query(e.x-1.5,e.z-1.5,e.x+1.5,e.z+1.5,v,e.y,e.y+12);for(let ot of J){if(ot.tag!=="building"||ot.slope||ot.dynamic||!ot.player||!ot.grip||!ot.roof||ot.r||ot.minY>e.y||ot.maxY<e.y+7)continue;let j=i.overlap(ot,e.x,e.z,.351);if(!j||j.nx*F.x+j.nz*F.z>-.98)continue;let{nx:yt,nz:mt}=j,z,S,O=j.depth-.351;for(let bt=0;bt<3;++bt){let Rt=J.find(Lt=>Lt.tag==="awning"&&Lt.player&&!Lt.dynamic&&Lt.roof&&!Lt.grip&&Lt.slope<0&&Lt.h===.075&&Lt.sin*yt+Lt.cos*mt>.999999&&Math.abs((Lt.x-e.x)*mt-(Lt.z-e.z)*yt)+.48<=Lt.w*.5&&Math.abs((Lt.x-e.x)*yt+(Lt.z-e.z)*mt-Lt.d*.5-O)<(S?.001:.1)&&(!S||Math.abs(Lt.maxY-S.minY-S.h)<.001));if(!Rt)break;z??(z=Rt),S=Rt,O=(S.x-e.x)*yt+(S.z-e.z)*mt+S.d*.5}if(!S||O<.5||O>1.1)continue;let st=S.minY-.17-e.y;if(st<=1.71)continue;let ct=Math.sqrt(2*(st-1.71)/q),ft=O+.3501,Ft=ft/ct;if(ct<=.19||ct>.39||Ft>5.2)continue;let Et=e.x+yt*ft,zt=e.z+mt*ft,It=t.below(e.x,e.y+4.4,e.z,2,.08);if(!(It?.s!==z||It.y-S.minY>1)&&(l.set(Et,e.y,zt),o.set(e.x,It.y,e.z),a.copy(o).y+=6,!(!t.clear(Et,S.minY-1.5,zt)||!t.clear(Et,S.minY,zt)||!t.clear(e.x,It.y,e.z)||J.some(bt=>bt.player&&(i.sweep(bt,e,l,.35,st)||i.sweep(bt,o,a,.35,1.69))))))return h.set(yt,0,mt),u.set(-mt,0,yt),_=D=ot,T=S,M=0,f=7.8,C=y=!1,m=p=null,s.ironwork=!1,s.lip={time:0,flight:ct,above:st,edge:-O,shelf:.245,fringe:.17,tread:It,travel:ft},n.copy(h).multiplyScalar(Ft).y=q*ct,!0}return!1}function Z(){return!!s.lip?.tread||s.mode==="vault"&&_?.tag==="awning"}function et(F,q){if(s.lip?.shelf&&!s.lip.tread||s.mode==="vault"&&_?.tag==="platform")return F.dot(h)<-.72;if(!q&&!s.wall||F.lengthSq()<.8)return!1;let J=i.query(e.x-1.68,e.z-1.68,e.x+1.68,e.z+1.68,v,e.y,e.y+3*1.69);for(let ot of J)if(!(!I(ot)||ot.minY<e.y+1.69||!i.overlap(ot,e.x,e.z,.35)))for(let j of J){if(j.tag!=="building"||j.dynamic||!j.player||!j.grip||!j.roof||j.slope||j===b||j.minY>e.y+.1||j.maxY<ot.minY)continue;let yt=i.overlap(j,e.x,e.z,1.68);if(!yt||F.x*yt.nx+F.z*yt.nz>-.94)continue;let mt=Math.min(ot.w,ot.d),z=(ot.x-e.x)*yt.nx+(ot.z-e.z)*yt.nz+1.68-yt.depth,S=(ot.x-e.x)*yt.nz-(ot.z-e.z)*yt.nx,O=ot.minY-j.minY>=4.6?0:.48;if(Math.abs(z-mt*.5)<.01&&Math.abs(S)+O<=Math.max(ot.w,ot.d)*.5)return!0}return!1}function A(F,q,J,ot,j){let yt=q.dot(u);if(ot>5.2||Math.abs(yt)>.5&&Math.abs(M-6*yt)*J>.25)return!1;let mt=t.below(e.x,e.y,e.z,3);if(!mt)return!1;let z=Math.sqrt(2*(l.y-mt.y)/j);if(o.copy(l).addScaledVector(h,ot*z).addScaledVector(u,M*z),!t.clear(o.x,mt.y,o.z)){let S=t.below(o.x,l.y,o.z,l.y-mt.y,.08);if(S?.s?.tag!=="prop"||S.s.dynamic||S.s.slope||S.y-mt.y>1||S.s.minY>mt.y+.12)return!1;let O=Math.sqrt(2*(l.y-S.y)/j);if(o.copy(l).addScaledVector(h,ot*O).addScaledVector(u,M*O),!i.overlap(S.s,o.x,o.z,.15)||!t.clear(o.x,S.y,o.z))return!1}if(l.addScaledVector(h,-.84),!t.clear(l.x,F.maxY+.14,l.z)||t.below(l.x,F.maxY+.01,l.z,.02,.08)?.s!==F)return!1;for(let S=1;S<=2;++S){if(l.addScaledVector(u,M*.22),t.clear(l.x,F.maxY+1.69*S,l.z))continue;if(S!==2||Math.abs(yt)>=.2||h.dot(q)>-.94)return!1;let O=i.query(l.x-1.6,l.z-1.6,l.x+1.6,l.z+1.6,[],F.maxY+2*1.69,F.maxY+6.5),st=O.find(ct=>I(ct)&&ct.minY>=F.maxY+4.25&&ct.minY<=F.maxY+3*1.69&&ct.minY<=_.maxY&&i.overlap(ct,l.x,l.z,.35));return!st||!t.clear(l.x,st.minY-1.69,l.z)?!1:O.some(ct=>ct.tag==="handrail"&&ct.player&&ct.roof&&!ct.dynamic&&ct.minY>st.maxY&&ct.maxY-st.maxY<=1&&Math.abs(o.subVectors(l,ct).dot(u))<=ct.d*.5&&Math.abs(o.subVectors(e,ct).dot(h)+.78)<=.04)}return!0}function N(F,q,J){for(let ot of i.query(e.x-1.4,e.z-1.4,e.x+1.4,e.z+1.4,v,e.y+3.5,e.y+6.5)){if(ot.tag!=="handrail"||ot.dynamic||!ot.player||!ot.roof)continue;let j=l.subVectors(e,ot).dot(u),yt=.5*ot.d-Math.abs(j);if(yt<0||yt>.84||Math.abs(l.dot(h)+.78)>.04)continue;let mt=Math.sign(j),z=Math.max(F,(ot.maxY-e.y-4.1)/J),S=(yt-.72)/z;S<0||mt*q>0?M=mt*bo(S,-3,Math.abs(q)*6):M=bo(M,-1.2,1.2);return}}function Q(F){for(let q of i.query(l.x-.5,l.z-.5,l.x+.5,l.z+.5,[],F.maxY,F.maxY+1)){if(q.tag!=="handrail"||q.dynamic||!q.player||!q.roof||Math.abs(o.subVectors(e,q).dot(u))+.64>q.d*.5)continue;let J=i.overlap(q,l.x,l.z,.4);if(!J||J.nx*h.x+J.nz*h.z<.999)continue;let ot=o.subVectors(l,q).dot(h);if(o.copy(l).addScaledVector(h,-ot),!!t.clear(o.x,q.maxY+.14,o.z)&&(o.copy(l).addScaledVector(h,-.84),!(!t.clear(o.x,F.maxY,o.z)||t.below(o.x,F.maxY+.01,o.z,.02,.08)?.s!==F||!t.clear(l.x,q.maxY+.14,l.z)||!t.clear(o.x,q.maxY+.14,o.z))))return q}}function ut(F,q,J,ot){if(s.age<(g?.09:.15)||_.tag!=="building"||_.slope||ot.depth<.49||h.dot(q)>-.72||Math.abs(M)>5)return!1;for(let j of i.query(e.x-.35,e.z-.35,e.x+.35,e.z+.35,v,e.y+1.69,e.y+2.63)){if(j===_||j.dynamic||!j.player||!j.roof||j.r||j.slope||j.minY>_.maxY)continue;let yt=j.tag==="platform"&&!j.grip&&j.h>=.18&&j.h<=.5&&j.minY>_.minY,mt=yt&&j.minY-_.minY>=4.6;if(mt&&(h.dot(q)>-.94||Math.abs(M)>1.2)||!yt&&(j.tag!=="building"||j.h<2.5||!j.grip||s.age<.19||h.dot(q)>-.82||Math.abs(M)>1.2))continue;let z=j.minY-e.y-1.71;if(z<.35||z>.92)continue;let S=Math.abs(j.cos*h.x-j.sin*h.z),O=Math.abs(j.sin*h.x+j.cos*h.z);if(Math.max(S,O)<.99999999)continue;let st=S>.5?j.w:j.d,ct=S>.5?j.d:j.w,ft=l.subVectors(j,e).dot(h)+st*.5,Ft=ft+.85-ot.depth;if(Ft<.5||Ft>(yt?1.32:1.25)||Ft>st+1e-4)continue;let Et=Math.sqrt(2*z/J),zt=Math.floor(Et/F)*F;if(yt&&ft+.3501>zt*5.2&&(zt=Et),zt<.17)continue;let It=mt?0:M,bt=l.dot(u)-It*zt;if(Math.abs(bt)+.48>ct*.5||(l.copy(e).addScaledVector(h,ft+.3501).addScaledVector(u,It*zt),l.y+=z,!t.clear(e.x,l.y+.02,e.z)||!t.clear(l.x,l.y,l.z)||!t.clear(l.x,l.y+1.69,l.z)))continue;let Rt=(ft+.3501)/zt,Lt=mt&&Rt<=5.2&&Q(j);if(!(yt&&(ct<2.5||(mt?!Lt:!A(j,q,zt,Rt,J)))))return M=It,D=_,T=j,s.lip={time:0,flight:zt,above:j.minY-e.y,edge:-ft,shelf:yt?j.h:0},Lt&&(s.lip.rail=Lt),s.wall=null,n.copy(u).multiplyScalar(M).addScaledVector(h,Rt),n.y=z/zt+J*zt*.5,!0}return!1}function lt(F,q){let J=s.lip,ot=Math.min(F,J.flight-J.time);n.y-=q*ot*.5;let{head:j,side:yt,support:mt}=t.move(e,n,ot,!1);if(n.y-=q*ot*.5,J.time+=ot,J.edge+=ot*n.dot(h),J.above=T.minY-e.y-(J.fringe||0),!j&&!yt&&!mt){if(J.time<J.flight-1e-6)return!0;let z=i.overlap(T,e.x,e.z,.36);if(z&&z.nx*h.x+z.nz*h.z>.999&&J.above>=1.69&&J.above<=1.73)return _=T,J.shelf&&(M=0),s.wall=h,n.copy(u).multiplyScalar(M),!0}return b=_,x=null,E.copy(h),!1}function pt(){for(let F of i.query(e.x-1,e.z-1,e.x+1,e.z+1,v,e.y+3.7,e.y+4.6)){if(F.tag!=="landing"||!F.player||!F.grip||F.dynamic||F.slope||F.yaw||F.h!==.14||(h.x?F.w:F.d)!==1||(h.x?F.d:F.w)!==3)continue;let q=l.subVectors(F,e).dot(u);if(Math.abs(q)>=2.08||Math.abs(l.dot(h)-.22)>.01)continue;let J=q-(q<0?-1:1)*2.18,ot=l.copy(e).addScaledVector(u,J),j=i.overlap(_,ot.x,ot.z,.36);if(!j||j.nx*h.x+j.nz*h.z<.999)continue;for(let mt of i.query(e.x-2.8,e.z-2.8,e.x+2.8,e.z+2.8,[],e.y,F.minY))if(mt!==_&&mt.player&&i.sweep(mt,e,ot,.35,F.maxY-e.y-.82)||mt.tag==="trim"&&!mt.player&&mt.h>.28&&(h.x?mt.w:mt.d)>=.38&&(i.overlap(mt,e.x,e.z,.56)||i.sweep(mt,e,ot,.56,F.minY-e.y)))return null;for(let mt=e.y;mt<_.maxY;mt+=1.4)if(!t.clear(ot.x,mt,ot.z))return null;m=F;let yt=Math.abs(J);return{reach:J,to:ot.dot(u),span:Math.max(Math.sqrt(yt*.17),yt*.37)}}}function _t(F,q,J,ot){if(p){s.age<=F&&(p.span=Math.ceil(p.span/F)*F);let{reach:j,span:yt}=p;if(Math.abs(J)>.13)p=null;else if(s.age-F>=yt-1e-6)p=null,M=0;else{let mt=mr(s.age-F,0,yt);M=j*(mr(s.age,0,yt)-mt)/F;let z=Math.max(0,m.maxY-2.8-e.y);return Math.min(ot,z/F,Math.max(n.y-36*F,z/Math.max(F,yt-s.age+F)))}}if(s.ironwork&&Math.abs(J)<.13&&(M=0),!m&&(Math.abs(J)<.5||M*J<.8))return ot;for(let j of i.query(e.x-1,e.z-1,e.x+1,e.z+1,v,e.y-1.2,e.y+3.4)){if(j.tag!=="landing"||!j.player||!j.grip||j.dynamic||j.slope||j.h>.18||m&&(m.x!==j.x||m.z!==j.z))continue;let yt=Math.abs(j.cos*h.x-j.sin*h.z);if(yt>.001&&yt<.999999)continue;let mt=yt>.5?j.w:j.d,z=yt>.5?j.d:j.w;if(mt>1.2||z<2||z>3.5)continue;let S=l.subVectors(j,e).dot(h)+.85-q.depth-.5*mt;if(S<-.01||S>.12)continue;let O=l.dot(u),st=Math.abs(O)-.5*z-.58,ct=j.maxY-2.74-e.y;if(ct>=-1e-4&&j.maxY-_.minY<5){if(st>0&&(O*M<=0||st>=Math.abs(M)*.12))continue;let ft=Math.max(0,ct),Ft=Math.min(Math.sqrt(120*ft),ft/F);Ft<ot&&(m=j,ot=Ft)}else if(m&&st>=-.25&&O*M>0){let ft=Math.max(0,st);M=Math.sign(M)*Math.min(Math.abs(M),Math.sqrt(90*ft),ft/F)}}return m?Math.min(ot,n.y+60*F):ot}function L(F,q,J){let ot=i.top(_,e.x,e.z);if(e.y>=ot)return!1;let j=i.overlap(_,e.x,e.z,.85);if(!j)return!1;let yt=Math.min(.94,ot+.1-e.y),mt=0;for(;mt<j.depth&&!t.clear(e.x+h.x*mt,e.y+yt,e.z+h.z*mt);)mt+=.04;if(mt>j.depth){if(J&&!s.lip&&ut(F,q,J,j))return lt(F,J);mt=0}if(!mt&&j.depth<.499){let Kt=Math.min(.5-j.depth,6*F);t.clear(e.x-h.x*Kt,e.y,e.z-h.z*Kt)&&t.clear(e.x-h.x*Kt,e.y+yt,e.z-h.z*Kt)&&(mt=-Kt)}let z=_.tag==="bridgewall"&&Math.max(_.w,_.d)<=1.25,S=_.tag==="bay"&&!C?H:u,O=q.dot(S),ct=z&&Math.abs(O)<.11||C&&Math.abs(O)<.82||s.lip?.shelf?0:O*6;M+=(ct-M)*(1-Math.exp(-F*5));let ft=7.8+(f-7.8)*Math.exp(-s.age*1.18);J&&!s.lip&&_.tag==="building"&&!_.slope&&j.depth>.49&&(Math.abs(O)<.2&&h.dot(q)<-.94&&N(F,O,ft),ft=_t(F,j,O,ft)),n.copy(S).multiplyScalar(M).addScaledVector(h,Math.min(4,mt/F)),n.y=ft,s.lip&&(s.lip.time+=F,n.y=Math.min(n.y,62*(s.lip.time-s.lip.flight))),r(e,n,F,!1,q);let Ft=e.y,Et=m&&e.dot(u),{head:zt,side:It,ceiling:bt}=t.move(e,n,F,!1,null,_.tag==="bridge");s.lip&&(s.lip.above=_.minY-e.y-(s.lip.fringe||0),s.lip.above<-.2&&(s.lip=null));let Rt=It?.s;_.tag==="building"&&j.depth<.14&&!s.lip&&Rt?.tag==="bay"&&Rt.grip&&Rt.roof&&Rt.r&&!Rt.dynamic&&Rt.maxY>e.y+1.69&&It.nx*h.x+It.nz*h.z>.5&&q.dot(h)<-.54&&It.nx*q.x+It.nz*q.z<-.54&&(_=Rt,H.copy(u),C=!1);let Lt=i.overlap(_,e.x,e.z,.86),Gt=_.tag==="bridge"&&C&&Lt&&Lt.nx*h.x+Lt.nz*h.z>.94&&Lt.nx*q.x+Lt.nz*q.z<-.54;if(Lt&&(_.tag==="bay"||Gt)&&(h.set(Lt.nx,0,Lt.nz),u.set(-h.z,0,h.x),h.dot(q)<-.995&&(C=!0)),!Lt||Lt.nx*h.x+Lt.nz*h.z<.99)return!1;let Ut=m&&ft<=.1&&Lt.depth>.49&&Math.abs(O)>.13&&Math.abs(e.dot(u)-Et)>1e-6;return!zt&&(e.y>Ft+F*.1||Ut)&&(e.y<i.top(_,e.x,e.z)||X())?!0:(b=_,x=bt&&!bt.dynamic?bt:null,E.copy(h),!1)}function nt(F,q,J){if(p&&s.ironCast){let mt=p.to-e.dot(u);if(Math.abs(mt)>.04){let z=Math.ceil(Math.max(.065,Math.abs(mt)/(q?12:10))/J)*J;return n.copy(h).multiplyScalar(2).addScaledVector(u,mt/z),{span:z,rise:m.maxY-e.y-2.48}}}let ot=F.dot(u),j=q?21:16,yt=Math.max(2,F.dot(h)*j);n.copy(h).multiplyScalar(yt).addScaledVector(u,ot*j)}function Mt(F){b=_,x=null,E.copy(h);let q=Math.max(0,F.dot(h));n.copy(h).multiplyScalar(10+5*q).addScaledVector(u,F.dot(u)*9+M*.6),n.y=12.4}return{normal:h,reset:d,canvas:k,covering:Z,shelter:et,cornerStep:R,approach:w,launch:nt,mount:tt,catchWall:P,canVault:V,ascend:L,cross:lt,rebound:Mt,vault:Y,short:()=>y,curved:()=>_?.tag==="bay"}}var{clamp:$l}=ve,Kl=-22.2,xr=.72;function iu(i,t,e,n,s,r){let o=new $,a=Kl,l,h,u;s.splashPoint=new $,s.splashVelocity=new $;function p(){if(i(e.x,e.z))a=Kl;else if(r&&e.y>r.floor&&r.at(e.x,e.z))a=r.level;else return!1;return!0}function m(){let M=p();s.water=M?a:null,s.immersion=M?Math.max(0,a-e.y):0}function g(){if(s.splashPoint.set(0,0,0),s.splashVelocity.set(0,0,0),s.splashAge=1/0,s.splash=0,s.skim=!1,u=h=0,l=xr,!(!p()||e.y>a)&&(e.y=t.below(e.x,a,e.z,xr)?.y??a-xr,!t.clear(e.x,e.y,e.z))){let M=t.below(e.x,a+5,e.z,5);M&&t.clear(e.x,M.y,e.z)?e.y=M.y:e.y=t.below(e.x,1e4,e.z)?.y??e.y}}function x(){return n.y<=0&&p()&&e.y<=a}function _(M,b){let y=Math.hypot(n.x,n.z),C=Math.max(0,-n.y,a===Kl?0:b),T=!M&&y>19&&C<Math.min(20,y*.56)&&s.splashAge>1.35&&t.clear(e.x,a,e.z),D=Math.min(1/60,(a-e.y)/Math.max(.01,C));return s.splashPoint.copy(e).addScaledVector(n,-D).y=a,s.splashVelocity.copy(n),s.splash=C,s.splashAge=0,s.skim=T,T?(n.x*=.86,n.z*=.86,n.y=$l(y*.15+C*.13,4.4,9.5),e.y=a,!0):(l=$l(a-e.y,0,.34),t.clear(e.x,a-l,e.z)?e.y=a-l:l=a-e.y,h=$l((C-6)*.042,0,1.31),u=0,n.multiplyScalar(.7),!1)}function c(){return t.clear(e.x,a+.22,e.z)}function f(M,b,y,C,T){u+=M;let D=xr+Math.exp(-u*5.5)*((l-xr)*Math.cos(u*10)+h*Math.sin(u*10)),H=y.walk?2.2:y.run?8.4:4.8;o.copy(b).multiplyScalar(H);let E=b.lengthSq()<.01?3.3:o.dot(n)<0?7.4:5.6;return n.lerp(o,1-Math.exp(-E*M)),n.y=(a-D-e.y)/M,C(e,n,M,!1,T),t.move(e,n,M,!1,T)}return{observe:m,reset:g,contact:x,enter:_,launchClear:c,swim:f}}var Jg=[-120,-42,35,109,183,257,331,405,479,553];var _r=i=>82*i-29;var $g={avenues:Array.from({length:24},(i,t)=>_r(t-11)),crossings:[...Jg,...Array.from({length:9},(i,t)=>627+74*t)],left:-992,right:1016,bottom:1280};var yr=-6,wo=10,je={west:yr,east:wo,north:17,south:22,heights:{west:yr,east:-1},downtown:{west:0,east:wo},park:{west:4,east:6,north:18,south:21},avenues:Array.from({length:wo-yr+2},(i,t)=>_r(yr+t)),crossings:Array.from({length:6},(i,t)=>1293+74*t),left:_r(yr-1),right:_r(wo+2),top:1280,bottom:1724};var Ql={west:-11,east:je.west-1,north:je.north,south:je.south,avenues:Array.from({length:je.west+11},(i,t)=>_r(-11+t)),crossings:je.crossings,left:$g.left,top:je.top,bottom:je.bottom};var Q_={west:Ql.west,east:je.east,north:je.north,south:je.south,bottom:je.bottom};function su({expanded:i,borough:t,crossing:e,edges:n}){let s=e||t?953:i?380:219,r=e||t?1218:i?553:260,o=n??[["x",24-s,1],["x",s,-1],["z",e?-1272:-134,1],["z",r,-1]],a=t&&!n?{west:Ql.avenues[0]+1,east:je.avenues.at(-1)-1,end:je.crossings.at(-1)-1}:null,l=["z",a?.end,-1],h=[["x",a?.west,1],["x",a?.east,-1],o[2],l],u=[o[0],o[1],o[2],l],p=o;function m(c){if(!a)return;let f=Math.max(a.west-c.x,c.x-a.east);f<0?p=c.z>r?h:u:p=c.z-r>f?h:o}function g(c,f){return m(c),p.some(([M,b,y])=>{let C=M==="x"?f.vx:f.vz;return C*y<-1.5&&(c[M]+C*1.55-b)*y<0})}function x(c,f){m(c);for(let[M,b,y]of p)if((c[M]-b)*y<8&&f[M]*y<-.23)return!0;return!1}function _(c,f,M,b,y){m(c);for(let[C,T,D]of p){let H=(c[C]-T)*D,E=Math.max(0,H);if(H<0&&e&&C==="x"&&c.z<-135&&c.z>-662){let I=Math.min(5,-H*3);f.x=D*Math.max(f.x*D,I);continue}let v=-f[C]*D;if(v<=0)continue;let d=b?Math.sqrt(108*E):E/M,w=Math.min(v,d,E/M);if(w<v&&y[C]*D<-.23){let I=w/v;f.x*=I,f.z*=I}else f[C]=-D*w}c.y>480&&f.y>0&&(f.y-=M*(c.y-480)*3)}return{leaving:g,wind:_,boundary:x}}var{clamp:ps,smoothstep:Kg}=ve,ye={time:.3,wait:.85,charges:2,reach:72,floor:36,gain:6,cap:66,surge:.32,fall:.6,near:9,far:64,above:17,below:30,window:.3,late:.2,brisk:30},Qg=new Set(["ground","sidewalk","paving","park","yard","awning","canopy","parked","threshold","stoop","step","tread","stairs","trim","casing","chair","seat","bench","table","planter","basket","case","cargo","tripod","telescope","freight","vessel","ship","barge","buoy","spar"]);function ru(i,t,e,n,s){let r=new $,o=new $,a=new $,l=new $,h=[],u=new $,p=new $,m=ye.charges,g=0,x=0,_=0,c=0,f=1,M=1/0,b=0,y=0,C=0,T=null,D=0;function H(){m=ye.charges,g=y=0,M=1/0,T=null}function E(){m=ye.charges}function v(X){g-=X,y-=X}let d=()=>g<=0&&m>0;function w(X,k,Z){let et=t.below(X,k+.4,Z,.8);return!!et&&Math.abs(et.y-k)<.05&&t.clear(X,k,Z)}function I(X,k,Z,et,A){let{cos:N,sin:Q}=X;if(X.r){let ut=Math.max(0,X.r-.42),lt=k-X.x,pt=Z-X.z,_t=Math.hypot(lt,pt);u.set(X.x+lt/_t*ut,0,X.z+pt/_t*ut)}else{let ut=Math.max(0,X.w*.5-.42),lt=Math.max(0,X.d*.5-.42),pt=(k-X.x)*N-(Z-X.z)*Q,_t=(k-X.x)*Q+(Z-X.z)*N,L=et*N-A*Q,nt=et*Q+A*N,Mt=Math.max(0,-(pt*L+_t*nt)),F=-1/0;Math.abs(L)>1e-6&&(F=Math.max(F,((L>0?-ut:ut)-pt)/L)),Math.abs(nt)>1e-6&&(F=Math.max(F,((nt>0?-lt:lt)-_t)/nt)),F>0&&Math.abs(pt+L*F)<=ut+1e-6&&Math.abs(_t+nt*F)<=lt+1e-6&&(Mt=F);let q=ps(pt+L*Mt,-ut,ut),J=ps(_t+nt*Mt,-lt,lt);u.set(X.x+q*N+J*Q,0,X.z-q*Q+J*N)}return u.y=i.top(X,u.x,u.z),u}function G(X,k){let{x:Z,y:et,z:A}=e,N=X.x,Q=X.z,ut=ye.far,lt=Z+N*ut,pt=A+Q*ut,_t=1/0;T=null;for(let L of i.query(Math.min(Z,lt)-14,Math.min(A,pt)-14,Math.max(Z,lt)+14,Math.max(A,pt)+14,h,et-ye.below,et+ye.above)){if(L.dynamic||!L.player||!L.roof||L.slope||L.stairs||Qg.has(L.tag)||L.maxY<-12.5||L.maxY>et+ye.above||L.maxY<et-ye.below)continue;let nt=Math.min(L.w,L.d);if(nt<.8&&Math.max(L.w,L.d)<1.6&&L.h<2.4)continue;let Mt=I(L,Z,A,N,Q),F=Mt.x-Z,q=Mt.z-A,J=F*N+q*Q,ot=Math.abs(F*Q-q*N);if(J<ye.near||J>ut||ot>1.4+.06*J)continue;let j=Mt.y-et;if(j>4+.55*J||j<-(6+.9*J)||k&&j<-(4+.12*J))continue;let yt=ot*.5+J*.08+Math.abs(j+4)*.11+(nt<.8?-1.5:0);yt>=_t||!w(Mt.x,Mt.y,Mt.z)||t.clear(Mt.x-N*1.5,Mt.y+.1,Mt.z-Q*1.5)&&(r.set(Z,et+1.28,A),a.set(Mt.x,Mt.y+1.2,Mt.z),!i.occluded(r,a)&&(_t=yt,l.copy(Mt),T=L))}return T}function R(X){--m,g=ye.wait,x=0,M=1/0,f=-f;let k=Math.hypot(n.x,n.z),Z=k>1?(n.x*X.x+n.z*X.z)/k:1;if(o.set(X.x,0,X.z).normalize(),D=k,G(o,k>ye.brisk))return a.subVectors(l,e),b=a.length(),c=ps(Math.max(n.length(),40)+8,48,78),C=b/c,s.anchor=l.clone(),s.hand=f,"point";let et=Math.hypot(k*(.75+.25*Math.max(0,Z)),ye.fall*Math.max(0,-n.y));_=ps(Math.max(ye.floor,et)+ye.gain,0,ye.cap),r.copy(e).y+=1.28,a.copy(r).addScaledVector(o,ye.reach),a.y+=7;let A=i.cast(r,a,.1,!1),N=r.distanceTo(a);return b=Math.min(A,N),a.sub(r).multiplyScalar(b/N).add(r),s.anchor=a.clone(),s.hand=f,"zip"}function P(X){x+=X;let k=1-Math.exp(-X*26),Z=_*(1+ye.surge*Math.sin(Math.PI*Math.min(1,x/ye.time)));return n.x+=(o.x*Z-n.x)*k,n.z+=(o.z*Z-n.z)*k,n.y+=ps(2.5-n.y,-X*240,X*300),r.copy(e).y+=1.28,x<ye.time&&(b>=ye.reach||r.distanceTo(s.anchor)>7)}function B(X,k){x+=X,k&&x>.09&&(M=x),a.subVectors(l,e);let Z=Math.hypot(a.x,a.z);a.y+=Math.min(Z*.5,1.3+.5*Math.max(0,a.y));let et=a.length();return et<=c*X*1.05||x>C+.5?!1:(n.copy(a).multiplyScalar(c/et),!0)}function V(){return M===1/0?0:1-.5*Kg(x-M,.1,ye.window)}let tt=()=>M!==1/0&&x-M<=ye.window;function W(){return p.copy(e),e.copy(l),t.clear(e.x,e.y,e.z)?(y=ye.late,!0):(e.copy(p),!1)}function Y(X,k){let Z=ps(Math.max(c*(.35+.3*k)+10+14*k,D*(.9+.25*k)),26,70);return n.set(X.x*Z,13+11*k,X.z*Z),y=0,M=1/0,m=ye.charges,g=Math.min(g,.35),Z}return{reset:H,restore:E,tick:v,ready:d,start:R,pull:P,travel:B,timing:V,armed:tt,arrive:W,launch:Y,get late(){return y>0},get point(){return l},get age(){return x}}}var{clamp:vr,smoothstep:au}=ve,Ze={ask:.9,hold:.07,speed:15,reach:34,far:62,tight:6.5,wide:15,reel:24,turn:3.3,gain:.04,scan:.07},jg=[[1,1],[1,-1],[-1,1],[-1,-1]],t0=i=>!i.dynamic&&i.grip&&i.player&&!i.r&&!i.slope&&i.h>=4&&Math.min(i.w,i.d)>=2&&(i.tag==="building"||i.tag==="bridgewall"||i.tag==="pier");function ou(i,t,e,n,s){let r=new $,o=new $,a=new $,l=new $,h=[],u=[],p=()=>({solid:null,anchor:new $,radius:0,reach:0}),m=p(),g=p(),x=p(),{anchor:_}=m,c,f,M,b,y=0,C,T=0,D,H,E=0,v=1;function d(){y=T=0,m.solid=null}function w(W,Y,X){for(let k of i.query(W-X,Y-X,W+X,Y+X,u,e.y,e.y+1.8))if(!(k.player===!1||k.dynamic)&&!(i.top(k,W,Y)<=e.y+.05||i.bottom(k,W,Y,X)>=e.y+1.8)&&i.overlap(k,W,Y,X))return!1;return!0}function I(W,Y,X,k,Z,et,A){let N=Math.atan2(Z*et,-Z*A);for(let lt=1;lt<=4;++lt){let pt=N-Z*lt*Math.PI/8,_t=Y+Math.cos(pt)*k,L=X+Math.sin(pt)*k;if(!w(_t,L,.75)||(a.set(_t,e.y+1.28,L),i.occluded(a,r,W.id)))return!1}let Q=Z*A,ut=-Z*et;for(let lt=1;lt<=3;++lt)if(!w(Y+et*k+Q*lt*5.5,X+A*k+ut*lt*5.5,2.4))return!1;return!0}function G(W,Y,X,k,Z){let et=Math.min(Ze.reach,8+k*.75),A=Math.min(Ze.far,et+k*.7),N=1/0;Z.solid=null;let Q=W*X,ut=-W*Y;for(let lt of i.query(e.x-A,e.z-A,e.x+A,e.z+A,h,e.y-1,e.y+3)){if(!t0(lt)||lt.minY>e.y+.4||lt.maxY<e.y+2.6)continue;let{cos:pt,sin:_t}=lt;for(let[L,nt]of jg){let Mt=L*lt.w*.5,F=nt*lt.d*.5,q=lt.x+Mt*pt+F*_t,J=lt.z-Mt*_t+F*pt,ot=q-e.x,j=J-e.z,yt=ot*Y+j*X,mt=ot*Q+j*ut;if(yt<-3||yt>A||mt<3.2||mt>27||(lt.x-q)*Q+(lt.z-J)*ut<0)continue;let S=Math.abs(yt-4)*.7+Math.abs(mt-10)*.5;if(S>=N||(r.set(q,vr(e.y+1.28+mt*.14,lt.minY+.3,lt.maxY-.15),J),o.copy(e).y+=1.28,i.occluded(o,r,lt.id)))continue;let O=vr(mt,Ze.tight,Ze.wide),st=4;for(;st&&!I(lt,q,J,O,W,Y,X);)O+=3,--st;st&&(N=S,Z.solid=lt,Z.reach=yt,Z.radius=O,Z.anchor.copy(r))}}return Z.solid?Z.reach<=et?1:-1:0}function R(W,Y){let X=Math.hypot(n.x,n.z);if(!Y||X<Ze.speed){s.cornerLeft=s.cornerRight=null,E=0,v=1;return}if(E-=W,E>0)return;E=Ze.scan,v=-v;let k=v>0?g:x,Z=G(v,n.x/X,n.z/X,X,k);v>0?s.cornerLeft=Z?k.anchor:null:s.cornerRight=Z?k.anchor:null}function P(W,Y){let X=Math.hypot(n.x,n.z);if(T-=W,X<Ze.speed)return y=0;let k=(n.x*Y.x+n.z*Y.z)/X;return Math.acos(vr(k,-1,1))<Ze.ask?y=0:(y+=W,y>=Ze.hold?Math.sign(Y.x*n.z-Y.z*n.x)||1:0)}function B(W,Y=!1){let X=Math.hypot(n.x,n.z);if(X<Ze.speed)return!1;let k=n.x/X,Z=n.z/X,et=G(W,k,Z,X,m);if(et<=0)return y=Ze.hold-.06,T=et?.1:0,m.solid=null,!1;if(T=0,c=W,f=M=b=y=0,C=X,D=Y,H=!1,D){let{cos:A,sin:N}=m.solid,Q=W*Z,ut=-W*k,lt=A*Q-N*ut,pt=N*Q+A*ut;Math.abs(lt)>.9?l.set(Math.sign(lt)*A,0,-Math.sign(lt)*N):Math.abs(pt)>.9?l.set(Math.sign(pt)*N,0,Math.sign(pt)*A):Math.abs(Q)>.85?l.set(Math.sign(Q),0,0):Math.abs(ut)>.85?l.set(0,0,Math.sign(ut)):l.set(Q,0,ut)}return!0}function V(W,Y,X){let{solid:k,radius:Z}=m;if(!X||!k)return!1;b+=W,o.copy(e).y+=1.28;let et=_.x-e.x,A=_.z-e.z,N=Math.hypot(et,A);if(N<2||b>2.2||i.occluded(o,_,k.id)||Math.hypot(n.x,n.z)<6)return!1;let ut=et/N,lt=A/N,pt=Math.atan2(n.x,n.z),_t=n.x*ut+n.z*lt,L=vr((N-Z)*4,0,Ze.reel);(_t<L||N<Z*1.2)&&(n.x+=ut*(L-_t),n.z+=lt*(L-_t));let nt=Math.hypot(n.x,n.z);nt>1&&(n.x*=C/nt,n.z*=C/nt);let Mt=Math.atan2(n.x,n.z);M+=Math.atan2(Math.sin(Mt-pt),Math.cos(Mt-pt)),f=Math.abs(M),n.y+=(2-n.y)*(1-Math.exp(-W*5));let F=vr(C*C/Math.max(Z,N)/170,0,1)*au(b,0,.12);s.tension+=(F-s.tension)*(1-Math.exp(-W*14));let q=D?l:Y,J=c*Math.atan2(q.x*n.z-q.z*n.x,n.x*q.x+n.z*q.z);return D?(H=J<.07,!H&&f<Ze.turn):!(f>.35&&J<.17)&&f<Ze.turn}function tt(){let W=1+Ze.gain*au(f,.5,1.4);if(H){let Y=Math.hypot(n.x,n.z)*W;n.x=l.x*Y,n.z=l.z*Y}else n.x*=W,n.z*=W;return n.y=Math.max(n.y,4),m.solid=null,f}return{reset:d,wants:P,start:B,swing:V,release:tt,scout:R,anchor:_,exit:l,get coming(){return T>0},get side(){return c},get turned(){return f},get thrown(){return D},get made(){return H}}}var e0={zip:"air",point:"air",launch:"jump",corner:"swing",skid:"land",roll:"land",wallrun:"air"},lu=i=>e0[i];var{clamp:jl}=ve,wn={least:4,keep:8,swing:30,time:3,sink:3,clear:1,reach:.62};function cu(i,t,e,n,s,r){let o=new $,a=new $,l=[],h=null,u=null,p=0,m=0,g=0,x=0,_=0,c=!1,f=(v,d,w)=>!v.r&&!v.slope&&Math.max(Math.abs(d*v.cos-w*v.sin),Math.abs(d*v.sin+w*v.cos))>.999;function M(v,d,w){let I=i.overlap(v,d,w,wn.reach);return!!I&&I.nx*o.x+I.nz*o.z>.99}function b(v,d,w){if(M(v,d,w))return v;for(let I of i.query(d-1,w-1,d+1,w+1,l,e.y+.3,e.y+1.4))if(I!==v&&I!==u&&dr(I)&&!I.r&&!I.slope&&M(I,d,w)&&i.top(I,d,w)-e.y>1.7&&e.y+.85>=i.bottom(I,d,w))return I;return null}function y(v,d,w,I,G){if(!v)return!1;let{s:R,nx:P,nz:B}=v;if(R===u||!dr(R)||!f(R,P,B)||I>wn.swing||n.y<-25)return!1;let V=n.z*P-n.x*B;if(Math.abs(V)<wn.least)return!1;let tt=Math.sign(V),W=w?0:-(d.x*P+d.z*B);if(W>.77||W<(G?.2:-.1)||!w&&(d.z*P-d.x*B)*tt<-.1||i.top(R,e.x,e.z)-e.y<(G?6:3)||e.y+.85<i.bottom(R,e.x,e.z))return!1;o.set(P,0,B);let Y=Math.max(2.5,.3*Math.abs(V));return!M(R,e.x,e.z)||!b(R,e.x-B*tt*Y,e.z+P*tt*Y)?!1:(h=R,u=null,a.set(-B*tt,0,P*tt),p=jl(Math.max(Math.abs(V),.85*I),wn.keep,wn.swing),m=g=x=_=0,c=!w,n.copy(a).multiplyScalar(p).y=G?0:jl(n.y,-2*wn.sink,9),s.runWall=o,!0)}function C(v,d,w){let I=w?0:-d.dot(o);return w||(c=!0),x=w&&c?x+v:0,g=I>.8?g+v:0,_=!w&&d.dot(a)<-.6?_+v:0,I<-.3||_>.15?"away":x>.15?"hop":g>.1?"climb":null}function T(v){m+=v,p=Math.max(wn.keep,p-(1+.05*p)*v);let d=t.below(e.x,e.y,e.z,wn.clear+1.5),w=d?e.y-d.y-wn.clear:1/0;n.y=Math.max(w<0?Math.min(2.2,-4*w):-Math.min(wn.sink,4*w),n.y-.15*r*v),n.x=a.x*p-o.x,n.z=a.z*p-o.z;let{support:I,impact:G}=t.move(e,n,v,!1,null,!1),R=n.x*a.x+n.z*a.z;if(n.x=a.x*R,n.z=a.z*R,I)return{support:I,impact:G};if(m>wn.time)return"over";let P=R<.6*p?null:b(h,e.x,e.z);return!P||e.y>=i.top(P,e.x,e.z)||e.y+.85<i.bottom(P,e.x,e.z)?!1:(h=P,!0)}function D(v){if(h){if(v==="kick"||v==="hop"){let d=v==="kick";n.copy(a).multiplyScalar(p).addScaledVector(o,d?10:6),n.y=jl(n.y,0,d?4:2)+(d?14:8)}else v==="away"&&n.addScaledVector(o,4);u=v==="climb"?null:h,h=null,s.runWall=null}}function H(v){v!==u&&(u=null)}function E(){h=u=null,s.runWall=null}return{start:y,wants:C,run:T,leave:D,rest:H,clear:E,normal:o,along:a,get on(){return!!h},get face(){return h},get pace(){return p}}}var fn=23.5,{clamp:dn}=ve,hu=new $(-1.5,0,13.5),Te=i=>Math.hypot(i.x,i.z),Eo=i=>i==="ground"||i==="land",Mr=i=>i.walk?2.55:i.run?17.4:7.6,n0=35,i0=25,uu=12.5,s0=24,r0=.38,a0=.66,o0=9,l0=17,c0=13,h0=.8,To={wait:.3,most:1.5,every:.05,settle:.6},fu=i=>Math.atan2(Math.sin(i),Math.cos(i));function du(i){let t=qh(i,hu),e=i.crossing?i.waterAt||((K,at)=>at<-135&&at>-662):null,{wind:n,leaving:s,boundary:r}=su(i),o=Jh(t,e,s,i.pond),a=new $,l=new $,h=new $,u=new $,p=new $,m=[],g={y:0,grade:null,stairs:!1},x=new $,_=new $,c={mode:"ground",age:0,velocity:l,hand:0,anchor:null,wall:null,support:null,grade:null,sample:null,impact:0,tension:0,dive:!1,touchdown:1/0,rise:0,crest:0,boundary:!1,ascent:null,hoist:null,holdDist:0,releaseRise:0,move:null,moveAge:0,flow:0,releaseQuality:0,releaseAge:1/0,hang:0,speed:0,swivel:0,cornerLeft:null,cornerRight:null,runWall:null},f={position:a,velocity:l,yaw:Math.PI,runSpeed:0,action:c,reset:an,step:Zt,cast:t.cast,geo:t,street:o.street,limits:$h(t)},M=e&&iu(e,o,a,l,c,i.pond),b=jh(t,a,l),y=eu(t,o,a,l,c),C=Qh(t,o,a,l,c,y),T=nu(t,o,a,l,c,n),D=ru(t,o,a,l,c),H=ou(t,o,a,l,c),E=cu(t,o,a,l,c,fn),v=new $,d=new $,w=new $,I=new $,G=new $,R=new $,P=new $,B=new $,V=new $,tt=new $,W=new $,Y,X,k,Z,et,A,N,Q,ut,lt,pt,_t,L,nt,Mt,F,q,J,ot,j,yt,mt,z,S,O,st,ct,ft,Ft,Et,zt,It,bt,Rt,Lt,Gt,Ut,Kt,it,vt,Tt,Ot,At,wt,Xt;function Qt(K){if(c.move===K)return;c.move=K,c.moveAge=0;let at=K&&lu(K);at&&at!==c.mode&&!(Eo(at)&&Eo(c.mode))&&(c.mode=at,c.age=0)}function ue(){S&&(S=null,c.anchor=null,c.hand=0,c.tension=0)}function Ht(K){c.move=null,L=null,A=!1,K!=="jump"&&(Y=X=null),K!=="wall"&&(c.lip=null),K!=="wall"&&K!=="vault"&&(c.wall=c.ironwork=null),K!=="land"&&K!=="swim"&&(c.impact=0),K!=="vault"&&(c.rise=c.crest=0),c.mode=K,c.age=0}function an(K=hu,at=Math.PI,rt=0){Array.isArray(K)?a.fromArray(K):a.copy(K),l.set(0,0,0),f.yaw=at,f.runSpeed=Mt=F=J=yt=mt=0,ut=0,lt=pt=z=!1,q=100,k=Z=null,et=0,P.set(0,0,0),ot=j=N=O=ft=Ft=Tt=!1,Ot=At=wt=Xt=0,It=bt=Rt=Ut=c.swivel=vt=0,Gt=it=null,S=null,st=1/0,ct=zt=0,Et=a.y,D.reset(),H.reset(),c.move=null,c.moveAge=0,c.impactSpeed=c.landSpeed=0,c.cornerLeft=c.cornerRight=null,o.reset(),t.update(rt,a),M?.reset(),o.separate(a),o.clear(a.x,a.y,a.z)||(a.y=o.below(a.x,1e4,a.z)?.y??a.y),nt=o.below(a.x,a.y+.055,a.z,.11),nt&&(a.y=nt.y,l.set(nt.vx,nt.s?.vy||0,nt.vz)),y.release(),y.reset(),b.clear(),C.clear(),E.clear(),T.reset();let St=M?.contact();St&&(nt=null,l.set(0,0,0)),Ht(St?"swim":nt?"ground":"air"),Q=a.y,c.ironCast=null,c.drop=c.catchSpeed=0,c.flow=c.releaseQuality=c.hang=0,c.releaseAge=1/0,c.catchAge=1/0,c.clearance=nt||St?0:150,c.impact=0,c.wetTouch=!1,M?.observe(),gn(),c.dive=c.boundary=c.windup=!1,c.touchdown=1/0}function ze(K,at,rt){if(Math.abs(K)+Math.abs(at)<.02)return;let St=Math.atan2(K,at)-f.yaw,Ct=Math.atan2(Math.sin(St),Math.cos(St));f.yaw+=dn(Ct*(1-Math.exp(-23*rt)),-14*rt,14*rt)}function En(K){l.y=K,z=!1,P.copy(l),nt=null,Mt=F=q=0,Ht("jump")}function pn(K,at){let rt=nt?.vx||0,St=nt?.vz||0,Ct=Math.hypot(l.x-rt,l.z-St),Bt=Te(v)>.05,Pt=K?at?25:19:Bt?at?19:12.5:Ct;if(K||Bt){let Dt=Math.max(Ct,Pt);K&&Ct>10&&(l.x-rt)*d.x+(l.z-St)*d.z>Ct*.75?(l.x=rt+(l.x-rt)*Dt/Ct,l.z=St+(l.z-St)*Dt/Ct):(l.x=rt+d.x*Dt,l.z=St+d.z*Dt)}En((K?at?22:18:Bt?at?24.5:21:18.5)+(nt?.s?.vy||0))}function mn(K,at=!1,rt=!1,St=v,Ct=!1){return pt||J>0||!T.catchWall(K,St,F>0,at,rt,Ct)?!1:(y.release(),nt=null,ut=yt=Mt=F=0,f.yaw=Math.atan2(-c.wall.x,-c.wall.z),T.short()||T.canVault()?Ht("vault"):Ht("wall"),!0)}function br(K,at){let rt=o.below(K,a.y+1,at,2,.055);return rt?(g.y=rt.y,g.grade=t.grade(rt.s,K,p),g.stairs=!!rt.s?.stairs,g):null}function wr(){for(let K of t.query(a.x-.62,a.z-.62,a.x+.62,a.z+.62,m,a.y-1,a.y+1))if(K.player&&(K.slope||K.stairs)&&Math.abs(t.top(K,a.x,a.z)-a.y)<1&&t.overlap(K,a.x,a.z,.62))return!0;return!1}function gn(){let K=nt?.s;if((K?.tag==="bridge"||K?.tag==="handrail")&&K.w<.68&&K.d>2.1&&!K.r){let at=(K.x-a.x)*K.cos-(K.z-a.z)*K.sin,rt=(a.x-K.x)*K.sin+(a.z-K.z)*K.cos;c.beam=x.set(K.cos*at,0,-K.sin*at),c.beamAxis=_.set(K.sin,0,K.cos),c.beamRadius=K.w*.5,c.beamJoint=(rt<0?-1:1)*(K.d*.5-.004-Math.abs(rt))}else c.beam=c.beamAxis=null,c.beamRadius=0,c.beamJoint=null;c.grade=t.grade(K,a.x,u),c.sample=nt&&(c.grade||wr())?br:null,K?.dynamic?(c.support=h.set(nt.vx,K.vy,nt.vz),B.set(K.x,K.yaw,K.z)):c.support=null}function Er(K){let at=nt.s,rt=at.x-B.x,St=at.z-B.z;if(rt*rt+St*St>(K*30)**2)return;let Ct=at.yaw-B.y,Bt=Ct-Math.round(Ct/(Math.PI/2))*(Math.PI/2),Pt=Math.cos(Bt)-1,$t=Math.sin(Bt),Dt=a.x-B.x,Wt=a.z-B.z,Yt=(rt+Dt*Pt+Wt*$t)/K,ee=(St+Wt*Pt-Dt*$t)/K;l.x+=Yt-nt.vx,l.z+=ee-nt.vz,nt.vx=Yt,nt.vz=ee}function Un(K){return K.y===1&&!K.x&&!K.walk&&!K.jump&&!K.dive&&!K.dx&&!K.dy&&et<=0&&!c.boundary}function ys(K,at){let rt=d.x,St=d.z;if(!Un(K)||nt.s?.dynamic||a.y>=0||Math.max(Math.abs(rt),Math.abs(St))<.994)return;let Ct=a.y+(at?13:1.69);for(let Bt of t.query(a.x-5,a.z-5,a.x+5,a.z+5,m,a.y-.01,Ct)){if(Bt.tag!=="rail"||Bt.roof||Bt.dynamic||!Bt.player||Bt.h<4||Bt.yaw||Math.max(Bt.w,Bt.d)>1.2)continue;let Pt=m.find(jt=>jt.tag==="prop"&&jt.x===Bt.x&&jt.z===Bt.z&&jt.player&&!jt.dynamic);if(!Pt)continue;let $t=Bt.x-a.x,Dt=Bt.z-a.z;if(at){if(nt.s!==Pt||!m.some(Ue=>Ue.tag==="rail"&&Ue.roof&&Ue.player&&Ue.minY>a.y+3&&t.overlap(Ue,Bt.x+rt*2,Bt.z+St*2,.01)))continue;let jt=t.overlap(Bt,a.x,a.z,.36);if(!jt||jt.nx*rt+jt.nz*St>-.994)continue;let fe=jt.nz*$t-jt.nx*Dt,be=(Math.abs(jt.nz)*Bt.w+Math.abs(jt.nx)*Bt.d)*.5,we=(Math.sign(fe)||1)*(be+.37)-fe,De=a.x-we*jt.nz,Se=a.z+we*jt.nx;o.clear(De,a.y,Se)&&(X=new $(De,0,Se));return}let Wt=$t*rt+Dt*St,Yt=$t*St-Dt*rt;if(Wt<1.2||Wt>4.45||l.dot(d)<.87*Te(l))continue;let ee=(Math.abs(St)*Pt.w+Math.abs(rt)*Pt.d)*.5,Jt=(Math.abs(rt)*Pt.w+Math.abs(St)*Pt.d)*.5,ne=ee+.38-Math.abs(Yt),ie=ne/Math.max(.03,Wt-Jt-.35);if(ne<.03||ie>.48||ne<.31&&Math.abs(l.x*St-l.z*rt)<.02||m.some(jt=>jt!==Bt&&jt!==Pt&&!jt.dynamic&&jt.player&&jt.maxY>a.y+.235&&t.overlap(jt,Bt.x-rt*1.7,Bt.z-St*1.7,2.65)))continue;let te=Math.sign(Yt)||1;if(o.clear(Bt.x-St*te*(ee+.39),a.y,Bt.z+rt*te*(ee+.39))){R.set(rt-St*te*ie,0,St+rt*te*ie).setLength(Mr(K));return}}}function Tr({s:K,nx:at,nz:rt},St){let Ct=-at*d.x-rt*d.z,Bt=Math.abs(at*K.cos-rt*K.sin);if(Ct<=.968||K.r||Bt>1e-6&&Bt<.999999)return 0;let Pt=Bt>.5?K.d:K.w,$t=v.x*rt-v.z*at,Dt=Pt*.5-Math.sign($t)*((a.x-K.x)*rt-(a.z-K.z)*at);if(Pt<.7||Dt<=.24)return 0;let Wt=ve.smoothstep(Ct,.968,.995)*ve.smoothstep(Dt,.24,.6)*(1-ve.smoothstep(Math.abs(St.x||0)/Math.max(.05,Te(v)),0,.18)),Yt=Math.abs($t)*Mr(St),ee=Yt-Wt*Math.max(0,Yt-.4),Jt=dn(l.x*rt-l.z*at,-Yt,Yt);if(!Wt||Yt<=.4||Math.abs(Jt)<=ee)return 0;let ne=(Jt-dn(Jt,-ee,ee))*ve.smoothstep(_t,.15,.3);return l.x-=rt*ne,l.z+=at*ne,Wt}function Co(K,at,rt){let St=nt.s?.dynamic&&nt.s.tag==="car"?nt:null;if(St&&Er(K),R.copy(v).multiplyScalar(Mr(at)),at.glide&&c.mode==="ground"){I.set(-Math.sin(f.yaw),0,-Math.cos(f.yaw));let De=Se=>{let Ue=o.below(a.x+I.x*Se,a.y+1,a.z+I.z*Se,2,.055);return Ue&&Math.abs(Ue.y-a.y)<.12};De(.45)&&De(.9)&&R.addScaledVector(I,at.glide)}c.mode==="ground"&&(at.run||at.grip)&&ys(at,!1);let Ct=l.x-nt.vx,Bt=l.z-nt.vz,Pt=Math.hypot(Ct,Bt),$t=Pt>.1?Math.max(0,(R.x*Ct+R.z*Bt)/Pt):0;R.x+=nt.vx-l.x,R.z+=nt.vz-l.z;let Dt=.35-c.age;if(ft&&!rt&&!St){let De=ct-$t;ct>s0&&De>6?Qt("roll"):ct>uu&&De>5&&Qt("skid")}else!c.move&&c.mode==="ground"&&!St&&!rt&&Te(v)<.05&&Pt>uu&&!at.walk&&(ct=Pt,Qt("skid"));if(ft=!1,(c.move==="roll"||c.move==="skid")&&(rt||Pt-$t<.6||Pt<1?c.move=null:Ro(K,Ct,Bt,Pt,$t)),c.move)R.set(0,0,0);else if(c.mode==="land"&&Dt>0)R.multiplyScalar(rt?0:Math.min(1,1.4*K/Dt));else{let De=(l.x-nt.vx)*R.x+(l.z-nt.vz)*R.z<0,Se=at.walk?28:at.run?94:56,Ue=Math.max(44,Math.min(146,8.3*Pt));R.clampLength(0,K*(De?Math.max(Ue,Se):Se))}l.add(R),l.y=nt.s?.vy||0,n(a,l,K,!1,d);let Wt=nt.s?.tag==="parapet",Yt=nt.s?.tag==="duct"||nt.s?.tag==="condenser"||nt.s?.tag==="parked",ee=o.move(a,l,K,nt,Te(v)>.05?d:null);nt=ee.support,St&&nt?.s===St.s&&(nt.vx=St.vx,nt.vz=St.vz);let{side:Jt,corner:ne}=ee,ie=!at.walk&&!at.dive&&c.mode==="ground"&&nt&&!nt.s?.dynamic;if(E.rest(Jt?.s),ie&&Jt&&!ne&&!rt&&!at.grip&&!N&&!pt&&!at.jump&&F<=0&&J<=0&&Te(v)>.3&&E.start(Jt,d,!1,Pt,!0)){nt=null,ut=yt=Mt=0,Ht("air"),Qt("wallrun");return}let te=ie&&c.age>=.25&&Jt&&!ne&&!N&&!pt&&!at.jump&&!at.grip&&at.y>0&&et<=0?Jt.s:null;_t=te&&te===L?_t+K:0,L=te;let jt=_t>.15?Tr(Jt,at):0,fe=ne&&T.cornerStep(Jt,ne,v,R),be=Jt&&Jt.nx*v.x+Jt.nz*v.z<-.54,we=ne?.s.tag==="building"&&(Jt.s.tag==="building"||Jt.s.tag==="prop")&&ne.nx*v.x+ne.nz*v.z<-.42;if(Jt&&(be||we||fe===Jt||fe?.s.tag==="freight")&&!rt&&!pt){ut=c.mode==="ground"&&nt&&Te(l)<.18+.27*jt?ut+K:0,yt=be?yt+K:0;let Se=ut>=.17,Ue=!at.dive&&yt>=.1,_s=ie&&Jt.s.tag==="parked"&&nt.s?.tag==="parked"&&Jt.speed>1.1;if(Se&&ne?.s.tag==="building"&&Jt.s.tag==="building"&&Math.abs(ne.nx*Jt.nx+ne.nz*Jt.nz)<.01&&(Jt.pilaster=!0),(Se||Ue||_s)&&be&&mn(Jt,!0,Se,v,ie)||Se&&fe&&mn(fe,!0,!0,R)||Se&&we&&mn({...ne,braced:!0},!0,!0,v,ie)){lt=!!at.dive;return}}else ut=yt=0;nt?(!Wt&&nt.s?.tag==="parapet"&&!at.run&&l.multiplyScalar(.36),f.runSpeed=Math.hypot(l.x-nt.vx,l.z-nt.vz),c.mode==="land"&&Dt<=0&&!c.move&&Ht("ground")):Wt&&at.run&&Te(l)>4&&v.lengthSq()>.25?En(5.3):(Ht("air"),A=Yt)}function Ro(K,at,rt,St,Ct){let Pt=c.move==="roll"?a0*(1+.3*ve.smoothstep(ct,30,60)):r0,$t=Math.min(1,St/ct),Dt=ct/Pt*(.55+.9*$t),Wt=at/St,Yt=rt/St;if(!Ct){let ie=ct*Pt*($t/.9-.679*Math.log(1+1.636*$t));if(!o.below(a.x+Wt*(ie+.5),a.y+.6,a.z+Yt*(ie+.5),3.2)){let te=ie;for(let jt=4;jt>0;--jt){let fe=ie*jt/5;o.below(a.x+Wt*fe,a.y+.6,a.z+Yt*fe,3.2)||(te=fe)}Dt=Math.min(150,Math.max(Dt,St*St/(2*Math.max(.3,te-.5))))}}let ee=Math.max(Ct,St-Dt*K),Jt=1,ne=0;if(Ct>0){let ie=Math.atan2(d.x*rt-d.z*at,d.x*at+d.z*rt),te=dn(ie,-1.7*K,1.7*K);Jt=Math.cos(te),ne=Math.sin(te)}l.x=nt.vx+(Wt*Jt+Yt*ne)*ee,l.z=nt.vz+(Yt*Jt-Wt*ne)*ee}function Io(K,at,rt,St,Ct,Bt){if(at<.04)return;let Pt=Te(l);if(!rt&&!c.anchor&&l.y<-15&&c.clearance>58&&c.drop>5&&Pt>3&&l.dot(d)>Pt*.9){let Jt=dn((St?26:21)-Pt,0,K*16*at);l.x+=Jt*l.x/Pt,l.z+=Jt*l.z/Pt,l.y=-Math.sqrt(Math.max(0,l.y*l.y-Jt*(2*Pt+Jt))),Pt+=Jt}let Dt=!St&&!rt&&c.releaseRise>0&&Pt>55&&c.catchAge<5&&l.dot(d)>Pt*.94&&C.skim(d,Pt),Wt=l.x*d.x+l.z*d.z;if(c.anchor){if(y.returning(d))return;if(Pt>2){let Jt=Math.atan2(d.x*l.z-d.z*l.x,Wt),ne=1.05+.75*c.tension+1.4*ve.smoothstep(-Wt/Pt,0,.6),ie=dn(Jt*6,-ne,ne)*at*K,te=Math.cos(ie),jt=Math.sin(ie);if(l.set(l.x*te+l.z*jt,l.y,l.z*te-l.x*jt),Pt<(Ct?28:22)){let fe=Math.min((Ct?28:22)-Pt,K*14*at);l.x+=fe*l.x/Pt,l.z+=fe*l.z/Pt}return}R.copy(d).multiplyScalar(Math.max(22,Pt)),R.x-=l.x,R.z-=l.z,R.clampLength(0,K*at*(Wt<=0?112:32)),l.add(R);return}let Yt=ve.smoothstep(Pt,o0,l0);if(Yt>0&&Pt>.5){let Jt=Math.atan2(d.x*l.z-d.z*l.x,Wt),ne=Math.min(h0,c0/Pt)*at*Yt*K,ie=Dt?dn(Jt*7,-2.4,2.4)*at*K:dn(Jt,-ne,ne),te=Math.cos(ie),jt=Math.sin(ie);l.set(l.x*te+l.z*jt,l.y,l.z*te-l.x*jt)}if(Yt<1){let Jt=Math.max(St?22:rt?21:Bt,Pt);R.copy(d).multiplyScalar(Jt),R.x-=l.x,R.z-=l.z,R.clampLength(0,K*at*(1-Yt)*(St&&Wt<=0?112:Wt<0||St?32:19)),l.add(R)}let ee=St?22:rt?21:Bt;if(Yt>0&&Wt>.7*Pt&&Pt<ee){let Jt=Math.min(ee-Pt,K*19*at*Yt);l.x+=Jt*l.x/Pt,l.z+=Jt*l.z/Pt}}function Po(K,at,rt,St){if(E.on)return U(K,at,rt);if(S==="corner")return dt(K,at,rt);if(S)return gt(K,rt);let{dive:Ct}=at;if(Ot=0,wt-=K,Xt>0){Xt-=K;let Ne=-d.dot(E.normal);rt||Ct||c.anchor?Xt=0:Ne>0&&(d.addScaledVector(E.normal,Ne),d.lengthSq()<.09&&d.copy(E.along),d.normalize())}let Bt=l.length(),Pt=Te(l),$t=Te(v),Dt=rt&&(at.locked||at.aim)?1:$t;if(z&&q<.155&&l.y>0&&P.dot(d)>0&&(l.x=P.x,l.z=P.z),Tt&&(rt||Ct||F>0||!c.ascent||v.dot(W)<-.2)&&(Tt=!1,rt||C.clear(),F>0&&!rt&&(l.y=Math.max(6,l.y+6),F=0)),(c.anchor||c.ascent)&&!Tt&&(!rt||F>0)){let Ne=!Ct&&!c.boundary&&!c.ascent&&!C.aiming()&&(at.gripUp||!at.grip||F>0);C.clear(),F>0&&(l.y=Math.max(6,l.y+6),l.addScaledVector(d,2),F=0),mt=rt?.31:0,Ne?y.launch(d,!0):y.release(),Ht("air")}c.mode==="jump"&&c.age>=.32&&Ht("air"),(!rt&&!Tt||F>0)&&C.clear();let Wt=Tt?C.guide(W,!1,K,!0):rt&&C.guide(d,at.run,K);if(Tt&&!Wt){Tt=!1;let Ne=C.spent;if(Ne&&mn({s:Ne,nx:-W.x,nz:-W.z,speed:1},!1,!1,v.lengthSq()>.05?v:W)){Ot=1.1;return}wt=.3}!Wt&&rt&&C.align(d),Wt&&c.anchor&&c.mode!=="swing"&&Ht("swing"),!c.anchor&&c.mode==="swing"&&Ht("air");let Yt=rt&&!Wt&&!c.ascent&&!C.aiming()&&!Y&&q>.2&&mt<=0&&!y.returning(d),ee=Yt?H.wants(K,d):(H.reset(),0),Jt=Yt&&It&&Rt<=0;if(Jt&&(ee=It,Rt=To.every),ee&&H.start(ee,!!Jt))return It=0,Gt=null,C.clear(),y.release(),c.anchor=H.anchor,c.hand=H.side,S="corner",Qt("corner"),D.restore(),dt(K,at,rt);H.coming?(d.set(l.x,0,l.z).normalize(),It&&xt(Gt??(Gt=Lt),K)):Gt=null,c.ironCast&&(!Un(at)||d.dot(c.ironCast)>-.98)&&(Y=c.ironCast=null),Y&&q>Y.span+1e-4&&(Y=null);let ne=rt&&mt<=0&&!Wt&&!Y&&q>=.1;ne&&C.approach(d,at.run,Dt)&&Ht("swing"),ne&&!c.anchor&&(G.set(l.x,0,l.z).normalize(),Dt>.05||Te(l)<3?G.copy(d):G.lerp(d,.28).normalize(),y.attach(K,G,St,at.run)&&(Ht("swing"),D.restore()));let ie=!c.anchor&&!Ct&&c.releaseAge<2.4?c.releaseQuality*(1-ve.smoothstep(Math.abs(l.y),1.5,7.5)):0;c.hang=ie;let te=Ct?fn*2.15:fn*(1-.5*ie),jt=!c.anchor&&!Wt&&l.y<-29,fe=Ct?108:105,be=jt?dn((l.y*l.y-900)/(fe*fe-900),0,1):0;l.y-=K*te*(1-be),A&&(rt||Ct||!o.below(a.x,a.y,a.z,1.5,.02))&&(A=!1),Wt||Io(K,Dt,Ct,rt,at.run,A?Mr(at):12),c.anchor&&!y.swing(K,d,Dt,at.run,St,Wt,C.aiming())&&(Wt||C.aiming()?y.release(.12):y.launch(d,!1),Ht("air"));let we=0;if(Ct?y.cancel():we=y.follow(K),Ct){(q>=.09||Te(P)<5)&&(l.y-=dn(l.y+4,0,K*190));let Ne=Math.exp(-1.1*(1-$t)*K);l.x*=Ne,l.z*=Ne}l.multiplyScalar(1-K*.025);let De=Ct?57:n0+i0*c.flow+(rt&&at.run?4:0),Se=c.catchAge<5&&Bt>55?2.4:8,Ue=Te(l),_s=Math.max(De,(c.anchor?Bt:Pt)-Se*K)+we;if(Ue>_s&&(l.x*=_s/Ue,l.z*=_s/Ue),l.clampLength(0,114),C.ramp(d,K),b.rise(d,fn),n(a,l,K,!0,d),X&&(q>.101||!Un(at)||!rt||c.anchor||l.y<12?X=null:(R.subVectors(X,a).setY(0).multiplyScalar(1/Math.max(K,.11-q)).clampLength(0,l.y*.51),l.x=R.x,l.z=R.z)),Y){let Ne=4.01*(q-K*.5)/Y.span;l.x=P.x-c.ironCast.x*Ne,l.z=P.z-c.ironCast.z*Ne}let Lo=Te(l),{support:Cr,side:Je,impact:nc,head:Rr}=o.move(a,l,K,!1,Dt>.05?d:null,rt);if((X||Y&&Je&&!rt)&&(l.x=l.z=0),z=!!Je&&Je.s.maxY-a.y<1.2,(Je||Rr)&&y.cancel(),rt&&Rr&&(N=!0,V.copy(a),tt.copy(d),Wt&&C.block(),mt=.48,y.release(),Ht("air")),rt&&mt<=0&&!Rr&&!Cr&&!Wt){let Ne=c.anchor;C.enter(Je,d,at.run)&&(Ne!==c.anchor||!Ne)&&Ht(c.anchor?"swing":"air")}else if(!rt&&!Ct&&!Rr&&!Cr&&!Wt&&!Ar(Je,Lo)){if(wt>0&&Je&&v.lengthSq()<.01&&mn(Je,!1,!1,W.set(-Je.nx,0,-Je.nz))){wt=0,Ot=1.1;return}if(Je&&!Tt&&!c.anchor&&!at.grip&&!N&&!pt&&J<=0&&F<=0&&Je.speed<.7*Lo&&E.start(Je,d,v.lengthSq()<.0025,Lo,!1)){Mt=0,Ht("air"),Qt("wallrun"),c.touchdown=st=1/0;return}}if(c.anchor&&!y.visible()&&(y.release(.13),Ht("air")),M?.contact()){C.clear(),M.enter(Ct,nc)?c.anchor||Ht("air"):(y.release(),Ht("swim"),c.impact=c.splash,f.runSpeed=Te(l));return}Cr?Ni(Cr,nc):(Tt||rt||N||Ct||!mn(Je))&&(c.dive=!!Ct,c.touchdown=st=o.touchdown(a,l,te,c))}function Ni(K,at){N&&Math.abs(K.y-Et)>1&&(N=!1,mt=0),C.clear(),y.release(),ue(),nt=K,Xt=0,Ht("land"),c.impact=at,f.runSpeed=ct=Math.hypot(l.x-nt.vx,l.z-nt.vz),c.landSpeed=ct,c.impactSpeed=Math.hypot(ct,at),ft=!0,st=1/0,D.restore()}function Ar(K,at){return!K||N||c.anchor||K.speed<12||K.speed<.7*at||(W.set(-K.nx,0,-K.nz),v.dot(W)<-.2||!C.enter(K,W,!1,!0))?!1:(Tt=!0,c.mode!=="air"&&Ht("air"),!0)}function U(K,at,rt){c.touchdown=st=1/0;let St=v.lengthSq()<.0025,Ct=E.wants(K,d,St);if(F>0?Ct="kick":(rt||at.dive)&&(Ct="away"),Ct==="climb"){let{face:Bt,normal:Pt}=E;if(mn({s:Bt,nx:Pt.x,nz:Pt.z,speed:Te(l)},!1,!1,d)){E.leave("climb");return}Ct=null}if(!Ct){let Bt=E.run(K);if(Bt===!0&&!M?.contact())return;if(Bt==="over"&&!M?.contact())Ct="hop";else{E.leave(),Bt?.support?Ni(Bt.support,Bt.impact):(Ht("air"),J=.2);return}}if(E.leave(Ct),J=.25,Ct==="away"){pt=!!at.dive,Ht("air");return}F=0,D.restore(),En(l.y),Xt=Ct==="kick"?.5:.35}function ht(K){D.launch(d,K),En(l.y),Qt("launch"),c.releaseQuality=K,c.releaseAge=0,c.releaseRise=l.y,c.flow=Math.min(1,c.flow+.25*K)}function gt(K,at){let rt=c.move==="point",St=rt?D.travel(K,O):D.pull(K);n(a,l,K,!0,d);let Ct=Te(l),{support:Bt,side:Pt,impact:$t,head:Dt}=o.move(a,l,K,!1,null,!1);if(c.touchdown=st=1/0,M?.contact()){ue(),Ht("air");return}if(rt&&!St){if(ue(),!D.arrive()||(nt=o.below(a.x,a.y+.055,a.z,.11),!nt))return Ht("air");if(a.y=nt.y,D.armed())return ht(D.timing());if(Te(v)>.3||at)return ht(.2);l.set(nt.vx,nt.s?.vy||0,nt.vz),Ht("land"),c.impact=5,c.landSpeed=c.impactSpeed=0,D.restore();return}if(Bt)return Ni(Bt,$t);if(rt&&St&&(Pt||Dt)){if(At+=K,Pt&&!Dt&&(a.y+=7*K),At<.22)return}else At=0;(!St||Pt||Dt)&&(At=0,ue(),Ht("air"),rt||(c.releaseQuality=.45,c.releaseAge=0),!Dt&&!at&&Ar(Pt,Ct))}function xt(K,at){let rt=fu(K-Lt);return c.swivel=dn(rt*12*at,-6*at,6*at)-vt,rt}function dt(K,at,rt){let St=rt&&!at.dive&&H.swing(K,d,!0);H.thrown&&xt(Math.atan2(-l.x,-l.z),K),l.y-=K*fn*.25,n(a,l,K,!0,d);let{support:Ct,side:Bt,impact:Pt,head:$t}=o.move(a,l,K,!1,null,!0);if(c.touchdown=st=1/0,Ct)return Ni(Ct,Pt);if(St&&!Bt&&!$t)return;H.made&&(Ut=To.settle,Kt=Math.atan2(-H.exit.x,-H.exit.z));let Dt=H.release();ue(),Ht("air"),mt=.12,!Bt&&!$t&&Dt>.5&&(c.releaseQuality=.55,c.releaseAge=0,c.flow=Math.min(1,c.flow+.1))}function Nt(K,at,rt){if(T.short()&&(at||F>0))l.set(0,0,0),pn(at,rt.run),J=.16;else if(T.short()&&v.dot(c.wall)>.2)l.set(0,Math.min(0,l.y),0),Ht("air"),J=.12;else if(at){c.mode==="wall"&&c.ironwork&&Un(rt)&&v.dot(c.wall)<-.98&&(c.ironCast=c.wall),Y=T.launch(d,rt.run,K);let St=rt.run?22:18;En(Y?Math.min(St,Y.rise/Y.span+fn*(Y.span+K)*.5):St),J=.33}else if(F>0)T.rebound(d),En(18.5),J=.33;else if(rt.dive&&!lt)pt=!0,l.y=-5,Ht("air"),J=.22;else if(c.mode==="vault"&&(!T.covering()||v.dot(c.wall)<=-.18)){let St=T.vault(K);if(St===null)return;nt=St,l.set(0,0,0),St&&T.short()&&(l.copy(v).multiplyScalar(Mr(rt)*.82),f.runSpeed=Te(l)),St&&T.covering()&&(yt=.1),Ht(St?"ground":"air")}else Ot>0&&c.mode==="wall"&&v.lengthSq()<.01?(Ot-=K,l.set(0,0,0)):v.dot(c.wall)>-.18?(T.covering()&&(l.x=l.z=0),l.y=Math.min(l.y,0),Ht("air"),J=.12):T.canVault()?Ht("vault"):T.ascend(K,v,rt.dive?0:fn)||(Ht("air"),J=.19)}function Vt(K,at,rt,St){if((F>0||rt&&(St||c.age>=.18))&&M.launchClear()){pn(rt,at.run),l.y=Math.max(l.y,16.3),ze(l.x,l.z,K);return}let Ct=M.swim(K,v,at,n,d);T.mount(Ct.side,v)?(Ht("vault"),f.yaw=Math.atan2(-c.wall.x,-c.wall.z)):Ct.support&&Ct.support.y>(c.water??-22.2)?(nt=Ct.support,Ht("ground")):(f.runSpeed=Te(l),ze(l.x,l.z,K))}function Zt(K,at,rt={},St=0,Ct=0){if(at>0){if(M&&(c.splashAge+=at,c.wetTouch=!1),c.catchAge+=at,c.releaseAge+=at,qt(K,at,rt,St,Ct),H.scout(at,!nt&&!c.wall&&!S&&c.mode!=="swim"),nt||c.wall||c.mode==="swim"?c.flow=Math.max(0,c.flow-at*1.6):!c.anchor&&c.releaseAge>3.2&&(c.flow=Math.max(0,c.flow-at*.22)),c.speed=Eo(c.mode)||c.mode==="swim"?f.runSpeed:l.length(),!c.ascent&&c.mode!=="jump"&&(c.ironCast=null),nt||c.mode==="swim"||c.wall)Q=a.y,c.clearance=0;else{Q=l.y>0?a.y:Math.max(Q,a.y);let Bt=o.below(a.x,a.y+.03,a.z,151),Pt=l.y<0?o.below(a.x+l.x*.22,a.y+.03,a.z+l.z*.22,151):null;c.clearance=dn(a.y-Math.max(Bt?.y??-22.2,Pt?.y??-22.2),0,150)}c.windup=!!rt.run&&!rt.x&&!rt.y&&!rt.walk&&!rt.dive&&!rt.grip&&c.mode==="ground"&&!f.runSpeed&&nt?.s?.tag==="building"&&nt.s.roof&&!c.support&&!c.sample,c.drop=Q-a.y,M?.observe()}}function qt(K,at,rt,St,Ct){if(rt.dive||(lt=!1,(nt||rt.grip||rt.jumpDown)&&(pt=!1)),nt&&(Et=nt.y),t.update(K,a,at),nt?.s?.tag==="tram"&&(l.x+=nt.s.vx-nt.vx,l.z+=nt.s.vz-nt.vz,nt.vx=nt.s.vx,nt.vz=nt.s.vz),f.runSpeed=0,c.age+=at,c.touchdown=1/0,c.dive=!1,J-=at,mt-=at,q+=at,F-=at,Mt=nt?.11:Mt-at,et=k!==null&&(St!==k||rt.locked&&Ct!==Z)?.14:et-at,k=St,Z=Ct,Lt=St,vt=it===null?0:fu(Lt-it)-c.swivel,it=Lt,c.swivel=0,rt.whip?Ft||(Ft=!0,It=-rt.whip,bt=Rt=Ut=0,Gt=null):Ft=!1,It&&(bt+=at,Rt-=at,(bt>To.most||bt>To.wait&&!H.coming)&&(It=0)),Ut>0){Ut-=at;let ie=xt(Kt,at);rt.whip?Ut=Math.max(Ut,at):Math.abs(ie)<.03&&(Ut=0)}let Pt=rt.x||0,$t=rt.y||0;w.set(-Math.sin(St),0,-Math.cos(St)),v.set(-w.z*Pt+w.x*$t,0,w.x*Pt+w.z*$t).clampLength(0,1),d.copy(v.lengthSq()>.0025?v:w).normalize(),c.boundary=r(a,d);let Dt=!!(rt.grip||rt.gripDown)&&!rt.gripUp&&!rt.dive&&!c.boundary,Wt=rt.gripDown||Dt&&!j,Yt=Dt&&!nt?.s?.dynamic&&T.shelter(v,!!nt);zt=N&&nt&&Te(l)<.5?zt+at:0,N&&(!Dt||Wt||Yt||zt>.7||d.dot(tt)<.95||Math.hypot(a.x-V.x,a.z-V.z)>1.1)&&(N=!1,mt=0);let ee=Dt&&!N&&!Yt&&(Wt||!T.covering());if(Wt&&!c.anchor&&(mt=0,y.release()),O=!!(rt.jumpDown||rt.jump&&!ot),O&&(F=.14),ot=!!rt.jump,D.tick(at),c.moveAge+=at,j=Dt,(c.anchor||c.mode==="swim")&&E.rest(),c.mode==="swim"){Vt(at,rt,ee,Wt),gn();return}if(c.lip&&!c.wall){let ie=c.lip.rail&&!v.lengthSq();if(!ee&&!rt.dive&&(ie||v.dot(T.normal)<-.18)){(!T.cross(at,fn)||ie&&c.wall)&&(Ht("air"),J=.19),gn();return}c.lip.tread&&v.dot(T.normal)<=0&&(l.x=l.z=0),Ht("air"),J=.19,pt=!!rt.dive}if(c.wall){Nt(at,ee,rt),c.wall&&T.curved()&&ze(-c.wall.x,-c.wall.z,at),gn();return}T.approach(nt,v);let Jt=ee&&nt&&o.clear(a.x,a.y+.6,a.z);if(nt&&!nt.s?.dynamic&&(ut>=.17||Jt&&Te(l)<=.18)&&F<=0&&!N&&!rt.dive&&J<=0&&T.canvas(v,fn)){nt=null,ut=yt=Mt=0,f.yaw=Math.atan2(-T.normal.x,-T.normal.z),Ht("wall"),T.cross(at,fn)||Ht("air"),gn();return}let ne=!nt&&c.move==="launch"&&c.moveAge<ye.late&&c.releaseQuality<.5;if(O&&(ne||nt&&D.late&&!nt.s?.dynamic))F=0,ht(.5);else if(Mt>0&&F>0||Jt&&(Wt||c.mode!=="land"||c.age>=.1)){let ie=nt&&(ee||v.lengthSq()>.1)&&b.start(d);ee&&nt?.s?.tag==="prop"&&ys(rt,!0),pn(ee,rt.run),ie&&(l.y=Math.max(l.y,b.speed))}else if(nt&&i.movers&&(a.y<0||nt.s?.tag==="bridge"||nt.s?.portal)){let ie=nt.s,te=c.mode==="ground"&&!rt.dive&&!ee&&v.lengthSq()>.36?d:null,jt=ie?.dynamic&&(ie.portal||s(a,ie))?o.dismount(a,l,ie,fn,d):o.hurdle(a,l,fn,rt.walk?null:te,ie?.dynamic?null:te);jt&&En(jt)}if(O&&!nt&&Mt<=0&&!S&&!c.anchor&&!c.ascent&&!c.lip&&!E.on&&q>.22&&st>.2&&D.ready()){F=0,C.clear(),y.release(),Y=X=null;let ie=D.start(d);S=ie,Qt(ie)}Eo(c.mode)?(Co(at,rt,ee),c.wall||ze(v.x,v.z,at)):(Po(at,rt,ee,Ct),c.ascent?(C.measure(),f.yaw=Math.atan2(-c.ascent.x,-c.ascent.z)):!c.wall&&!c.ironCast&&ze(l.x,l.z,at)),gn()}return an(),f}function tc(i){return Math.floor(Date.parse(i+"T00:00Z")/864e5)}var gs=1/90,zn=(i,t,e)=>Math.min(e,Math.max(t,i));function ge(i){let t=Math.imul(i^27185,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function ec(i,t,e){let n=e*4967+i*511+t*107,s=30+ge(n)*11,r=32+ge(n+2)*10,o=80+ge(n+5)*86+(Math.abs(t)>1?ge(n+7)*56:0);return{x:Math.sign(t)*(42+(Math.abs(t)-1)*64),z:-i*62,y:o/2-19.2,h:o,w:s,d:r,key:n,tag:"building",grip:!0}}function pu(i){let t=new Map,e={x:0,z:8,y:17.4,w:28,h:73.2,d:22,tag:"building",grip:!0,key:9},n=0,r=du({shapes:[e],edges:[["x",-321,1],["x",321,-1],["z",-1e9,1],["z",430,-1]],streamed:{query(o,a,l,h,u){for(let p=Math.ceil((-h-25)/62);p<=Math.floor((-a+25)/62);p++){let m=t.get(p);if(!m){m=[];for(let g=-5;g<=5;g++)g&&m.push(hr({},ec(p,g,i),++n,!1));t.set(p,m)}u(m)}}}});return r.reset([0,54,0]),{motor:r,rows:t,start:e}}function mu(i,t,e){let n=i.action;return t?(n.anchor&&n.anchor.z>i.position.z+9&&n.age>.43&&(i.free=e+.52),e>=(i.free||0)):!1}function gu(i,t,e,n){let s=i.position,r=i.velocity;Math.abs(s.x)>15&&(s.x=zn(s.x,-15,15),s.x*r.x>0&&(r.x=0)),r.x+=(t*24-r.x-s.x*.92)*Math.min(1,n*8),e&&s.z<-3&&s.y>0&&(r.z=Math.min(-24,r.z)),s.y>64&&(r.y=Math.min(r.y,Math.max(-16,(76-s.y)*1.7))),s.y<22&&e&&s.z<-3&&(r.y=Math.max(r.y,Math.min(13,(22-s.y)*2)))}function u0(i,t=14){let{motor:e}=pu(i),n={y:1,x:0,grip:!0,run:!0},s=[],r=56+ge(i)*22;for(let o=0;o<4050&&s.length<t;o++){e.step(o*gs,gs,{...n,grip:mu(e,!0,o*gs)}),gu(e,0,!0,gs);let{x:a,y:l,z:h}=e.position;-h>=r&&(s.push({x:zn(a+(ge(i+s.length*21+2)-.5)*(s.length?21:6),-10,10),y:l+1+(ge(i+s.length*13)-.5)*(s.length?15:6),z:h}),r+=78+ge(i+s.length*3)*38)}return s}var ms=new Map;function f0(i,t){let e=t+":"+i;return ms.has(e)||(ms.size>=6&&ms.delete(ms.keys().next().value),ms.set(e,u0(i,t==="roam"?1:t==="daily"?7:14))),ms.get(e).map(n=>({...n}))}function d0(i,t,e=0,n=0){let s=i==="daily"?tc(t):i==="roam"?77:314,{motor:r,rows:o,start:a}=pu(s),l=f0(s,i);if(l.length<(i==="roam"?1:7))throw Error("Route not ready");let h=i==="roam"?[l[0],{x:0,y:48,z:-225},{x:138,y:42,z:-155},{x:-101,y:29,z:-155},{x:-135,y:64,z:93}]:l,u={motor:r,kind:i,day:t,level:i==="roam"?0:e,seed:s,start:a,rows:o,targets:h,practice:n,t:0,clock:0,score:0,chain:0,maxChain:0,speed:0,dist:0,marks:[],splits:[],found:[],catches:0,end:"",yaw:0,miss:0,inARow:0,just:0,events:[]},p=r.position,m=r.velocity,g=r.action;u.previous=p.clone();let x=(T,D="info")=>{u.events.push({msg:T,type:D})},_=0,c=!1,f=!1,M=0,b=!1;function y(T){let D=h[T-1];r.reset([0,D?Math.max(25,D.y-1):54,D?D.z:0]),u.previous.copy(p),r.free=0,D&&m.set(0,1,-33),u.yaw=0,u.chain=_=0,c=f=!1}n&&(y(n-1),M=n-1);function C(T){if(u.end)return;let D=gs;u.t+=D,u.clock+=D,u.just=Math.max(0,u.just-D);let H=T.x||0,E=T.y??0;i!=="roam"&&(E=1,!H&&Math.abs(p.x)>14&&(H=-Math.sign(p.x)*.3),Math.abs(p.x)>15&&Math.sign(H)===Math.sign(p.x)&&(H=0),Math.abs(p.x)>17&&(H=-Math.sign(p.x)*.6));let v=!!T.grip;u.previous.copy(p);let d=p.z,w=i==="roam"?v:mu(r,v,u.t-D);r.step(u.t,D,{...T,x:H,y:E,grip:w,run:!0},u.yaw),i!=="roam"&&gu(r,H,v,D),g.anchor&&!f&&(u.catches++,u.catches===1&&x("Caught! Release on the rise","catch")),c&&!v&&f&&m.y>2&&(u.chain++,u.maxChain=Math.max(u.chain,u.maxChain),u.score+=25*u.chain,x("Lift!  +"+25*u.chain,"lift")),c=v,f=!!g.anchor,i==="roam"?u.dist+=Math.hypot(m.x,m.z)*D:u.dist=Math.max(u.dist,-p.z),u.speed=Math.max(u.speed,Math.hypot(m.x,m.z));let I=Math.round(-p.z/62);if(o.size>25)for(let P of o.keys())Math.abs(P-I)>10&&o.delete(P);if(i==="roam"){for(let[P,B]of h.entries())if(!u.found.includes(P)&&Math.hypot(B.x-p.x,B.z-p.z,B.y-p.y-1)<16){let V=["Launch Alley","Twin Beacons","Solar Loft","Lantern Lane","The Lookout"];if(u.found.push(P),u.score+=100,x(V[P]+" \xB7 "+u.found.length+" / 5","star"),u.found.length===5){let tt=u.clock<=90;tt&&(u.score+=500),u.end=tt?"Express delivery!":"All sparks found"}}return}let G=u.marks.length+M,R=h[G];if(R&&p.z<=R.z&&d>R.z){let P=Math.hypot(p.x-R.x,p.y+1-R.y),B=e?9:16,V=P>B?0:P<B*.34?3:P<B*.72?2:1;if(u.marks.push(V),u.splits.push(Math.round(u.clock*100)/100),u.just=.65,V){u.inARow=0,u.chain++,u.maxChain=Math.max(u.maxChain,u.chain);let tt=V*100+10*u.chain;u.score+=tt,x((V===3?"Bullseye!":V===2?"Nice line!":"Edge save!")+" +"+tt,"star")}else{u.miss++,u.inARow++,u.chain=0;let tt=Math.abs(p.x-R.x)>B?"Steer toward the ring":p.y<R.y?"Low! Release later":"High! Tap dive";e&&i==="endless"&&u.inARow>=3&&(u.end="Three misses"),x(e&&i==="endless"?u.inARow+"/3 \xB7 "+tt:tt,"miss")}if((n||i==="daily"&&u.marks.length===7)&&(u.end=n?"Ring practice":"Daily complete"),i==="endless"){u.marks.length>12&&(u.marks.shift(),u.splits.shift(),h.shift());let tt=h.at(-1),W=Math.round(-tt.z);h.push({x:ge(W)*14-7,y:42+ge(W+3)*28,z:tt.z-85-ge(W+9)*34})}}p.y<-18.9?(_+=D,b||(x("Hold swing to climb back","miss"),b=!0,u.chain=0),_>(e?1.4:3)&&(i==="endless"?u.end="Street landing":u.end||(y(u.marks.length+M),u.clock+=3,u.miss++,x("Back on course  +3s","miss")))):(_=0,b=!1)}return Object.assign(u,{step:C,next:()=>h[u.marks.length+M]})}var xs=(i,t,e)=>new $(i,t,e),Pe=1055024,Ao=965044,Kn=16760612,Sr=16136226;function p0(){let i=new ln,t=new ln,e=[],n=[];i.add(t);let s=new Map;function r(m,g,x,_,c,f,M,b,y=0){s.has(g)||s.set(g,new Rn({color:g,flatShading:!0}));let C=y===1?new Js(.5,10,8):y===2?new li(.46,.36,1,8):new Yn,T=new Ae(C,s.get(g));return T.position.set(x,_,c),T.scale.set(f,M,b),m.add(T),T}function o(m,g,x,_){let c=new ln;return c.position.set(g,x,_),m.add(c),c}r(t,Pe,0,0,0,.4,.28,.28,1),r(t,Ao,0,.31,0,.56,.59,.37,2),r(t,541531,0,.079,0,.45,.086,.3,2),r(t,Pe,0,.055,.14,.39,.11,.11),r(t,Kn,.12,.05,.21,.1,.09,.04),r(t,Pe,0,.35,.137,.31,.39,.075,1);for(let[m,g,x,_,c]of[[.03,.437,.076,.143,-.57],[0,.36,.155,.056,.06],[-.026,.295,.064,.156,-.55]])r(t,16774839,m,g,.183,x,_,.027).rotation.z=c;let a=o(t,0,.643,0);r(a,11359531,0,.135,0,.325,.415,.339,1),r(a,Pe,0,.201,0,.371,.141,.37,1),r(a,Kn,0,.18,-.136,.342,.119,.115,1);for(let m=0;m<17;m++)r(a,m%4?Pe:3090765,Math.sin(2.4*m)*.146,.307+ge(m)*.089,Math.cos(2.4*m)*.124,.164,.17,.184,1);r(a,Pe,0,.275,.061,.367,.27,.294,1),r(t,Sr,0,.605,0,.442,.16,.391,1);let l=o(t,.08,.61,.17);for(let m=0;m<8;m++)r(l,Sr,0,0,.087,.169-m*.009,.042,.196),n.push(l),l=o(l,0,0,.17);for(let m of[-1,1]){let g=o(t,m*.244,.518,0);r(g,Ao,0,-.143,0,.185,.367,.207,2),r(g,Pe,0,-.282,0,.167,.078,.175,2);let x=o(g,0,-.323,0);r(x,10438697,0,-.136,0,.118,.313,.12,2),r(x,Kn,0,-.24,0,.152,.098,.141,2);let _=r(x,Pe,0,-.343,0,.152,.21,.174,1),c=o(t,m*.129,.008,0);r(c,2171709,0,-.203,0,.228,.433,.252,2),r(c,3750230,m*.088,-.2,.018,.082,.185,.18);let f=o(c,0,-.414,0);r(f,Pe,0,-.206,0,.162,.425,.186,2),r(f,1813417,0,-.374,-.05,.165,.162,.311),r(f,Kn,0,-.449,-.063,.178,.064,.334),e.push({arm:g,elbow:x,fist:_,leg:c,knee:f,s:m})}let h=new Rn({flatShading:!0,vertexColors:!0}),u=[];i.traverse(m=>{m.isGroup&&u.push(m)});for(let m of u){let g=m.children.filter(f=>f.isMesh&&!e.some(M=>M.fist===f));if(g.length<2)continue;let x=[],_=[];for(let f of g){f.updateMatrix();let M=f.geometry.toNonIndexed().applyMatrix4(f.matrix),b=M.getAttribute("position"),y=f.material.color;for(let C=0;C<b.count;C++)x.push(b.getX(C),b.getY(C),b.getZ(C)),_.push(y.r,y.g,y.b);m.remove(f),M.dispose(),f.geometry.dispose()}let c=new Ve;c.setAttribute("position",new de(x,3)),c.setAttribute("color",new de(_,3)),c.computeVertexNormals(),m.add(new Ae(c,h))}let p=xs();return{root:i,pose(m,g,x){let{action:_,velocity:c}=m.motor,f=m.idle||["ground","land"].includes(_.mode),M=m.idle||m.t,b=m.idle?0:Math.sin(M*16),y=zn(c.x/28,-1,1);i.position.copy(x),m.idle&&(i.rotation.y=0);let C=Math.atan2(-c.x,-c.z);i.rotation.y+=Math.atan2(Math.sin(C-i.rotation.y),Math.cos(C-i.rotation.y))*(c.length()>2?1-Math.exp(-g*10):0),t.position.y=.91+(f?.04*Math.abs(b):.025*Math.sin(M*5));let T=f?-.26:_.dive?-1.31:_.anchor?-.26:zn(-.78+c.y*.022,-1.22,.31);t.rotation.x+=(T-t.rotation.x)*(1-Math.exp(-g*15)),t.rotation.z=-y*.38+(_.anchor?.16*_.hand:0),a.rotation.x=-t.rotation.x*.76,a.rotation.y=Math.sin(M*2.5)*.17-y*.26+(m.idle?1.05*Math.sin(M*1.65):0);for(let D=0;D<n.length;D++)n[D].rotation.x=(D?0:-.2-t.rotation.x)+Math.sin(M*13-D*.8)*.14,n[D].rotation.y=(D?0:.48)+.135*Math.cos(M*10-D);for(let{arm:D,elbow:H,leg:E,knee:v,s:d}of e){let w=_.anchor&&d===(_.hand<0?-1:1),I=(G,R,P)=>G.rotation[R]+=(P-G.rotation[R])*(1-Math.exp(-g*18));I(D,"z",d*(f?.18:w?2.91:_.dive?.3:1.2+.24*Math.sin(M*4+d))),I(D,"x",f?-b*d*.75:w?-.45:-.36+d*.44),I(H,"x",w?.09:f?1.1:.5),I(E,"x",f?b*d*.94:_.dive?.98:d===1?-.2:1.03+.2*Math.sin(M*4)),I(E,"z",d*(f?.075:.27)),I(v,"x",f?-.6+.55*b*d:_.dive?-.13:d===1?-1.22:-.52)}return e[_.hand<0?0:1].fist.getWorldPosition(p)}}}function xu(i,t=256,e=512){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Hs(n);return s.colorSpace=Xe,s}function m0(i){return xu((t,e,n)=>{let s=["#d05645","#655d95","#ea9b5f","#448991","#f7c094","#a85068"];t.fillStyle=s[i],t.fillRect(0,0,e,n);for(let o=0;o<85;o++)t.fillStyle="rgba(29,26,60,.06)",t.fillRect(ge(o)*e,ge(o+5)*n,16,52);let r=i%2===1;for(let o=14;o<502;o+=32){t.fillStyle="#141b351f",t.fillRect(0,o+23,e,5),o%96===14&&(t.fillStyle="#292545",t.fillRect(0,o-8,e,3));for(let a=10;a<245;a+=r?39:30){let l=r?31:19;t.fillStyle="#201d37",t.fillRect(a,o,l,22),t.fillStyle=ge(a*o+i)>.84?"#ffe5a0":i%2?"#366184":"#424269",t.fillRect(a+2,o+4,l-4,15),t.fillStyle="#fbce99",t.fillRect(a-2,o+21,l+3,2),t.fillStyle="#24213d",t.fillRect(a+l*.5,o+1,2,19)}}t.strokeStyle="#191934",t.lineWidth=7,t.strokeRect(0,0,e,n)})}function g0(){let i=[],t=[];for(let r=0;r<46;r++){let o=r*Math.PI*2/46+ge(r+73)*.069,a=1.49,l=.66+ge(r+51)*.32,h=.003+ge(r+38)*.01;for(let[u,p,m]of[[o,l,0],[o-h,a,1],[o+h,a,1]])i.push(Math.cos(u)*p,Math.sin(u)*p,0),t.push(m)}let e=new Ve;e.setAttribute("position",new de(i,3)),e.setAttribute("fade",new de(t,1));let n=new nn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"attribute float fade; varying float edge; void main(){edge=fade; gl_Position=vec4(position,1.0);}",fragmentShader:"varying float edge; uniform float strength; void main(){gl_FragColor=vec4(1.0,0.98,0.86,strength*edge);}"}),s=new Ae(e,n);return s.frustumCulled=!1,s.renderOrder=50,s}function x0(i){let t=new _o({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(1);let e=new Bs,n=new Be(63,1,.09,920),s=xu((k,Z,et)=>{let A=k.createLinearGradient(0,0,0,et);for(let[N,Q]of[[0,"#4884cf"],[.34,"#fd847d"],[.59,"#ffd287"],[1,"#fff1c0"]])A.addColorStop(N,Q);k.fillStyle=A,k.fillRect(0,0,Z,et),k.fillStyle="#fffcd1",k.beginPath(),k.arc(.62*Z,et*.343,et*.132,0,Math.PI*2),k.fill();for(let N=0;N<56;N++)k.fillStyle=N%2?"#ffb38b":"#ffde9a",k.beginPath(),k.ellipse(Z*ge(N),et*ge(77+N)*.51,Z*(.01+ge(N+7)*.135),1+ge(12*N)*5,-.035,0,Math.PI*2),k.fill()},1536,864);e.background=s,e.fog=new Os(16760723,.00395),e.add(new tr(16774363,11909359,1.94));let r=new nr(16771003,2.2);r.position.set(4,5,-2),e.add(r);let o=p0(),a=g0(),l=matchMedia("(prefers-reduced-motion: reduce)");e.add(o.root,a);let h=new Ae(new Xs(.54,20),new qn({color:1382187,transparent:!0,opacity:.65}));h.rotation.x=-Math.PI/2,e.add(h);let u=new Yn,p=new xe,m=new re,g=[],x=(k,Z,et)=>{let A=new Vs(k,Z,et);return A.count=0,A.frustumCulled=!1,A.instanceMatrix.setUsage(bl),e.add(A),g.push(A),A},_=x(u,new Rn,3500),c=x(new li(.5,.5,1,9),new Rn,180),f=x(new qs(.5,1,9),new Rn,180),M=Array.from({length:6},(k,Z)=>x(u,new Rn({map:m0(Z)}),340)),b=(k,Z,et,A,N,Q,ut=16777215,lt=_)=>{p.makeScale(A,N,Q),p.setPosition(k,Z,et);let pt=lt.count++;lt.setMatrixAt(pt,p),lt.setColorAt(pt,m.setHex(ut))};function y(k,Z,et){let{x:A,y:N,z:Q,h:ut,w:lt,d:pt}=k,_t=N+ut/2,L=Z===4&&Math.abs(et)===1,nt=Z===2&&et===3,Mt=Z===2&&et===-2,F=Z===-1&&et===-2;if(!L&&!nt&&!Mt&&!F)return;let q=L?Ao:nt?Kn:Mt?Sr:10185471;for(let J=1;J<5;J++)b(A,_t-J*12,Q,lt+.6,1.8,pt+.6,q);if(L||F)b(A,_t+14,Q,5,27,5,Pe,c),b(A,_t+27,Q,15,6,15,q,c),b(A,_t+34,Q,17,9,17,Pe,f);else if(nt)for(let J=-1;J<=1;J++)b(A+J*9,_t+5,Q,7,3,24,Kn);else for(let J=-2;J<=2;J++)b(A+J*5,_t+5,Q-pt*.4,4,9,4,Sr,c)}function C(k){let{x:Z,y:et,z:A,w:N,h:Q,d:ut,key:lt}=k,pt=et+Q/2;if(b(Z,et,A,N,Q,ut,16777215,M[Math.floor(ge(lt+18)*6)]),!Z){b(Z,pt-.19,A,N,.37,ut,6050663);for(let _t=-3;_t<=3;_t++)b(_t*4,pt+.002,A,.041,.004,ut,Pe);for(let _t=0;_t<5;_t++)b(0,pt+.004,_t*4-2,N,.004,.05,Pe);for(let _t of[-1,1])b(_t*12,pt+.7,A,1,1.4,ut,Pe),b(_t*5,pt+.02,0,1,.025,5,Kn),b(_t*9,pt+1.5,5,3,3,4,5851492);return}b(Z,pt,A,N+1,1.2,ut+1,3550282),b(Z,pt+.63,A,N-1,.5,ut-1,15248246),b(Z+N*.17,pt+2.1,A-4,N*.36,3.2,7,7556949),b(Z+N*.17,pt+3.78,A-4,N*.38,.25,7.2,2696249),ge(lt+24)>.55?(b(Z-6,pt+4,A+5,3,8,3,Pe),b(Z-6,pt+10,A+5,7,7,7,11883313,c),b(Z-6,pt+14.65,A+5,8,3,8,Pe,f)):ge(lt+26)>.4&&b(Z-7,pt+8,A+6,.42,16,.42,Pe)}function T(k,Z){for(let A of g)A.count=0;let et=-62*Z;b(0,-19.9,et,1600,1.4,1600,4339798),Math.abs(Z)<13&&C(k.start);for(let A=Z-(k.kind==="roam"?10:1);A<=Z+11;A++)if(!(A<-7)){for(let N=-8;N<=8;N++)if(N){let Q=ec(A,N,k.seed);Math.abs(N)<6?(C(Q),k.kind==="roam"&&y(Q,A,N)):b(Q.x,Q.y,Q.z,Q.w,Q.h,Q.d,16777215,M[(A+17+Math.abs(N))%6]),b(Q.x,-19,-62*A,49,1,49,11567224)}for(let N=-2;N<=2;N++)if(b(0,-19.11,-A*62+11*N,.33,.08,5,Kn),Math.abs(N)==1&&b(N*15,-19.12,-A*62,.25,.09,48,16773070),N!==0){let Q=N*5,ut=-A*62+ge(A*49+N)*42;b(Q,-18.28,ut,2,1.38,4.4,N===1?Sr:N===-1?Kn:Ao),b(Q,-17.47,ut,1.85,.67,2.66,Pe)}}for(let A of g)A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}let D=Array.from({length:5},()=>{let k=new ln;for(let[Z,et,A]of[[1,.063,2630211],[1,.052,16759313],[1,.022,16776928]]){let N=new Ae(new $s(Z,et,8,56),new qn({color:A}));N.position.z=k.children.length*.036,k.add(N)}return e.add(k),k}),H=Array.from({length:5},()=>{let k=new Ae(new Ys(2.9),new Ks({color:654293,emissive:36759,flatShading:!0}));return e.add(k),k}),E=new Ae(new li(.022,.016,1,6),new qn({color:Pe}));e.add(E);let v=xs(0,1,0),d=xs(),w=xs(),I=xs(),G=xs(),R,P,B=0,V=0,tt=1,W=!0,Y=typeof ResizeObserver=="function"?new ResizeObserver(()=>{W=!0}):null;Y?.observe(i);function X(k,Z,et=1){let{position:A,action:N,velocity:Q}=k.motor;et<1&&k.previous.distanceToSquared(A)<25?G.lerpVectors(k.previous,A,et):G.copy(A);let ut=Math.round(-G.z/62);if(P!==k&&(W=!0),(ut!==R||P!==k)&&(T(k,ut),R=ut,P=k),W||!Y){if(B=i.clientWidth,V=i.clientHeight,!B||!V)return;let F=Math.min(1.7,devicePixelRatio,Math.sqrt(112e4/(B*V)))*tt,q=Math.round(B*F),J=Math.round(V*F);(i.width!==q||i.height!==J)&&t.setSize(q,J,!1),n.aspect=B/V,n.updateProjectionMatrix(),W=!1}h.visible=G.y<=55&&G.y>=54&&Math.abs(G.x)<13&&G.z>=-3&&G.z<18,h.position.set(G.x,54.024,G.z);let lt=o.pose(k,Z,G);E.visible=!!N.anchor,N.anchor&&(I.subVectors(N.anchor,lt),E.scale.y=I.length(),E.position.copy(lt).lerp(N.anchor,.5),E.quaternion.setFromUnitVectors(v,I.normalize()));let pt=k.kind==="roam",_t=k.level?9:16;for(let F=0;F<5;F++){let q=D[F],J=pt?k.targets[F]:k.targets[k.marks.length+(k.practice?k.practice-1:0)+F];q.visible=!!J&&(!pt||!k.found.includes(F))&&(!k.practice||F===0)&&!(k.kind==="daily"&&k.marks.length+F>=7);let ot=H[F];ot.visible=q.visible&&pt,q.visible&&(q.scale.setScalar(pt?12:_t),q.position.copy(J),pt?(ot.position.copy(J),ot.rotation.y=k.t*2,q.rotation.y=k.yaw):q.rotation.y=0)}let L=n.aspect<1?7.4:5.45,nt=k.yaw,Mt=zn(-Q.y*.042,-.9,1.7);if(d.copy(G),d.y+=1.25,w.set(Math.sin(nt)*L,1.38+Mt,Math.cos(nt)*L).add(d),pt){let F=w.distanceTo(d),q=k.motor.cast(d,w,.22);q<F&&w.lerp(d,zn(1-(q-.1)/F,0,.95))}n.position.copy(w),d.x-=Math.sin(nt)*7,d.z-=Math.cos(nt)*7,d.y+=.78-Mt*.79,n.lookAt(d),l.matches||n.rotateZ(zn(-Q.x*.003,-.075,.075)),a.material.uniforms.strength.value=l.matches||k.idle||k.end?0:zn((N.speed-37)*.016,0,.5),t.render(e,n)}return{draw:X,dispose(){Y?.disconnect(),t.dispose()},quality(k){let Z=zn(tt+k,.66,1);Math.abs(tt-Z)>.01&&(tt=Z,W=!0)}}}export{gs as STEP,x0 as createScene,d0 as makeRun};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
